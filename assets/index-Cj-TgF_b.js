(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))r(o);new MutationObserver(o=>{for(const a of o)if(a.type==="childList")for(const c of a.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&r(c)}).observe(document,{childList:!0,subtree:!0});function t(o){const a={};return o.integrity&&(a.integrity=o.integrity),o.referrerPolicy&&(a.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?a.credentials="include":o.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function r(o){if(o.ep)return;o.ep=!0;const a=t(o);fetch(o.href,a)}})();function Zy(i){return i&&i.__esModule&&Object.prototype.hasOwnProperty.call(i,"default")?i.default:i}var sf={exports:{}},da={},of={exports:{}},Dt={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ig;function Qy(){if(ig)return Dt;ig=1;var i=Symbol.for("react.element"),e=Symbol.for("react.portal"),t=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),o=Symbol.for("react.profiler"),a=Symbol.for("react.provider"),c=Symbol.for("react.context"),u=Symbol.for("react.forward_ref"),d=Symbol.for("react.suspense"),h=Symbol.for("react.memo"),p=Symbol.for("react.lazy"),v=Symbol.iterator;function g(B){return B===null||typeof B!="object"?null:(B=v&&B[v]||B["@@iterator"],typeof B=="function"?B:null)}var y={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},M=Object.assign,E={};function S(B,se,Ue){this.props=B,this.context=se,this.refs=E,this.updater=Ue||y}S.prototype.isReactComponent={},S.prototype.setState=function(B,se){if(typeof B!="object"&&typeof B!="function"&&B!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,B,se,"setState")},S.prototype.forceUpdate=function(B){this.updater.enqueueForceUpdate(this,B,"forceUpdate")};function _(){}_.prototype=S.prototype;function T(B,se,Ue){this.props=B,this.context=se,this.refs=E,this.updater=Ue||y}var A=T.prototype=new _;A.constructor=T,M(A,S.prototype),A.isPureReactComponent=!0;var C=Array.isArray,z=Object.prototype.hasOwnProperty,F={current:null},I={key:!0,ref:!0,__self:!0,__source:!0};function k(B,se,Ue){var ne,ye={},Ae=null,ge=null;if(se!=null)for(ne in se.ref!==void 0&&(ge=se.ref),se.key!==void 0&&(Ae=""+se.key),se)z.call(se,ne)&&!I.hasOwnProperty(ne)&&(ye[ne]=se[ne]);var he=arguments.length-2;if(he===1)ye.children=Ue;else if(1<he){for(var Je=Array(he),ze=0;ze<he;ze++)Je[ze]=arguments[ze+2];ye.children=Je}if(B&&B.defaultProps)for(ne in he=B.defaultProps,he)ye[ne]===void 0&&(ye[ne]=he[ne]);return{$$typeof:i,type:B,key:Ae,ref:ge,props:ye,_owner:F.current}}function b(B,se){return{$$typeof:i,type:B.type,key:se,ref:B.ref,props:B.props,_owner:B._owner}}function w(B){return typeof B=="object"&&B!==null&&B.$$typeof===i}function L(B){var se={"=":"=0",":":"=2"};return"$"+B.replace(/[=:]/g,function(Ue){return se[Ue]})}var W=/\/+/g;function H(B,se){return typeof B=="object"&&B!==null&&B.key!=null?L(""+B.key):se.toString(36)}function j(B,se,Ue,ne,ye){var Ae=typeof B;(Ae==="undefined"||Ae==="boolean")&&(B=null);var ge=!1;if(B===null)ge=!0;else switch(Ae){case"string":case"number":ge=!0;break;case"object":switch(B.$$typeof){case i:case e:ge=!0}}if(ge)return ge=B,ye=ye(ge),B=ne===""?"."+H(ge,0):ne,C(ye)?(Ue="",B!=null&&(Ue=B.replace(W,"$&/")+"/"),j(ye,se,Ue,"",function(ze){return ze})):ye!=null&&(w(ye)&&(ye=b(ye,Ue+(!ye.key||ge&&ge.key===ye.key?"":(""+ye.key).replace(W,"$&/")+"/")+B)),se.push(ye)),1;if(ge=0,ne=ne===""?".":ne+":",C(B))for(var he=0;he<B.length;he++){Ae=B[he];var Je=ne+H(Ae,he);ge+=j(Ae,se,Ue,Je,ye)}else if(Je=g(B),typeof Je=="function")for(B=Je.call(B),he=0;!(Ae=B.next()).done;)Ae=Ae.value,Je=ne+H(Ae,he++),ge+=j(Ae,se,Ue,Je,ye);else if(Ae==="object")throw se=String(B),Error("Objects are not valid as a React child (found: "+(se==="[object Object]"?"object with keys {"+Object.keys(B).join(", ")+"}":se)+"). If you meant to render a collection of children, use an array instead.");return ge}function le(B,se,Ue){if(B==null)return B;var ne=[],ye=0;return j(B,ne,"","",function(Ae){return se.call(Ue,Ae,ye++)}),ne}function Q(B){if(B._status===-1){var se=B._result;se=se(),se.then(function(Ue){(B._status===0||B._status===-1)&&(B._status=1,B._result=Ue)},function(Ue){(B._status===0||B._status===-1)&&(B._status=2,B._result=Ue)}),B._status===-1&&(B._status=0,B._result=se)}if(B._status===1)return B._result.default;throw B._result}var J={current:null},V={transition:null},oe={ReactCurrentDispatcher:J,ReactCurrentBatchConfig:V,ReactCurrentOwner:F};function te(){throw Error("act(...) is not supported in production builds of React.")}return Dt.Children={map:le,forEach:function(B,se,Ue){le(B,function(){se.apply(this,arguments)},Ue)},count:function(B){var se=0;return le(B,function(){se++}),se},toArray:function(B){return le(B,function(se){return se})||[]},only:function(B){if(!w(B))throw Error("React.Children.only expected to receive a single React element child.");return B}},Dt.Component=S,Dt.Fragment=t,Dt.Profiler=o,Dt.PureComponent=T,Dt.StrictMode=r,Dt.Suspense=d,Dt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=oe,Dt.act=te,Dt.cloneElement=function(B,se,Ue){if(B==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+B+".");var ne=M({},B.props),ye=B.key,Ae=B.ref,ge=B._owner;if(se!=null){if(se.ref!==void 0&&(Ae=se.ref,ge=F.current),se.key!==void 0&&(ye=""+se.key),B.type&&B.type.defaultProps)var he=B.type.defaultProps;for(Je in se)z.call(se,Je)&&!I.hasOwnProperty(Je)&&(ne[Je]=se[Je]===void 0&&he!==void 0?he[Je]:se[Je])}var Je=arguments.length-2;if(Je===1)ne.children=Ue;else if(1<Je){he=Array(Je);for(var ze=0;ze<Je;ze++)he[ze]=arguments[ze+2];ne.children=he}return{$$typeof:i,type:B.type,key:ye,ref:Ae,props:ne,_owner:ge}},Dt.createContext=function(B){return B={$$typeof:c,_currentValue:B,_currentValue2:B,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},B.Provider={$$typeof:a,_context:B},B.Consumer=B},Dt.createElement=k,Dt.createFactory=function(B){var se=k.bind(null,B);return se.type=B,se},Dt.createRef=function(){return{current:null}},Dt.forwardRef=function(B){return{$$typeof:u,render:B}},Dt.isValidElement=w,Dt.lazy=function(B){return{$$typeof:p,_payload:{_status:-1,_result:B},_init:Q}},Dt.memo=function(B,se){return{$$typeof:h,type:B,compare:se===void 0?null:se}},Dt.startTransition=function(B){var se=V.transition;V.transition={};try{B()}finally{V.transition=se}},Dt.unstable_act=te,Dt.useCallback=function(B,se){return J.current.useCallback(B,se)},Dt.useContext=function(B){return J.current.useContext(B)},Dt.useDebugValue=function(){},Dt.useDeferredValue=function(B){return J.current.useDeferredValue(B)},Dt.useEffect=function(B,se){return J.current.useEffect(B,se)},Dt.useId=function(){return J.current.useId()},Dt.useImperativeHandle=function(B,se,Ue){return J.current.useImperativeHandle(B,se,Ue)},Dt.useInsertionEffect=function(B,se){return J.current.useInsertionEffect(B,se)},Dt.useLayoutEffect=function(B,se){return J.current.useLayoutEffect(B,se)},Dt.useMemo=function(B,se){return J.current.useMemo(B,se)},Dt.useReducer=function(B,se,Ue){return J.current.useReducer(B,se,Ue)},Dt.useRef=function(B){return J.current.useRef(B)},Dt.useState=function(B){return J.current.useState(B)},Dt.useSyncExternalStore=function(B,se,Ue){return J.current.useSyncExternalStore(B,se,Ue)},Dt.useTransition=function(){return J.current.useTransition()},Dt.version="18.3.1",Dt}var rg;function xh(){return rg||(rg=1,of.exports=Qy()),of.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var sg;function ex(){if(sg)return da;sg=1;var i=xh(),e=Symbol.for("react.element"),t=Symbol.for("react.fragment"),r=Object.prototype.hasOwnProperty,o=i.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,a={key:!0,ref:!0,__self:!0,__source:!0};function c(u,d,h){var p,v={},g=null,y=null;h!==void 0&&(g=""+h),d.key!==void 0&&(g=""+d.key),d.ref!==void 0&&(y=d.ref);for(p in d)r.call(d,p)&&!a.hasOwnProperty(p)&&(v[p]=d[p]);if(u&&u.defaultProps)for(p in d=u.defaultProps,d)v[p]===void 0&&(v[p]=d[p]);return{$$typeof:e,type:u,key:g,ref:y,props:v,_owner:o.current}}return da.Fragment=t,da.jsx=c,da.jsxs=c,da}var og;function tx(){return og||(og=1,sf.exports=ex()),sf.exports}var D=tx(),Qe=xh(),Fl={},af={exports:{}},ni={},lf={exports:{}},cf={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ag;function nx(){return ag||(ag=1,(function(i){function e(V,oe){var te=V.length;V.push(oe);e:for(;0<te;){var B=te-1>>>1,se=V[B];if(0<o(se,oe))V[B]=oe,V[te]=se,te=B;else break e}}function t(V){return V.length===0?null:V[0]}function r(V){if(V.length===0)return null;var oe=V[0],te=V.pop();if(te!==oe){V[0]=te;e:for(var B=0,se=V.length,Ue=se>>>1;B<Ue;){var ne=2*(B+1)-1,ye=V[ne],Ae=ne+1,ge=V[Ae];if(0>o(ye,te))Ae<se&&0>o(ge,ye)?(V[B]=ge,V[Ae]=te,B=Ae):(V[B]=ye,V[ne]=te,B=ne);else if(Ae<se&&0>o(ge,te))V[B]=ge,V[Ae]=te,B=Ae;else break e}}return oe}function o(V,oe){var te=V.sortIndex-oe.sortIndex;return te!==0?te:V.id-oe.id}if(typeof performance=="object"&&typeof performance.now=="function"){var a=performance;i.unstable_now=function(){return a.now()}}else{var c=Date,u=c.now();i.unstable_now=function(){return c.now()-u}}var d=[],h=[],p=1,v=null,g=3,y=!1,M=!1,E=!1,S=typeof setTimeout=="function"?setTimeout:null,_=typeof clearTimeout=="function"?clearTimeout:null,T=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function A(V){for(var oe=t(h);oe!==null;){if(oe.callback===null)r(h);else if(oe.startTime<=V)r(h),oe.sortIndex=oe.expirationTime,e(d,oe);else break;oe=t(h)}}function C(V){if(E=!1,A(V),!M)if(t(d)!==null)M=!0,Q(z);else{var oe=t(h);oe!==null&&J(C,oe.startTime-V)}}function z(V,oe){M=!1,E&&(E=!1,_(k),k=-1),y=!0;var te=g;try{for(A(oe),v=t(d);v!==null&&(!(v.expirationTime>oe)||V&&!L());){var B=v.callback;if(typeof B=="function"){v.callback=null,g=v.priorityLevel;var se=B(v.expirationTime<=oe);oe=i.unstable_now(),typeof se=="function"?v.callback=se:v===t(d)&&r(d),A(oe)}else r(d);v=t(d)}if(v!==null)var Ue=!0;else{var ne=t(h);ne!==null&&J(C,ne.startTime-oe),Ue=!1}return Ue}finally{v=null,g=te,y=!1}}var F=!1,I=null,k=-1,b=5,w=-1;function L(){return!(i.unstable_now()-w<b)}function W(){if(I!==null){var V=i.unstable_now();w=V;var oe=!0;try{oe=I(!0,V)}finally{oe?H():(F=!1,I=null)}}else F=!1}var H;if(typeof T=="function")H=function(){T(W)};else if(typeof MessageChannel<"u"){var j=new MessageChannel,le=j.port2;j.port1.onmessage=W,H=function(){le.postMessage(null)}}else H=function(){S(W,0)};function Q(V){I=V,F||(F=!0,H())}function J(V,oe){k=S(function(){V(i.unstable_now())},oe)}i.unstable_IdlePriority=5,i.unstable_ImmediatePriority=1,i.unstable_LowPriority=4,i.unstable_NormalPriority=3,i.unstable_Profiling=null,i.unstable_UserBlockingPriority=2,i.unstable_cancelCallback=function(V){V.callback=null},i.unstable_continueExecution=function(){M||y||(M=!0,Q(z))},i.unstable_forceFrameRate=function(V){0>V||125<V?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):b=0<V?Math.floor(1e3/V):5},i.unstable_getCurrentPriorityLevel=function(){return g},i.unstable_getFirstCallbackNode=function(){return t(d)},i.unstable_next=function(V){switch(g){case 1:case 2:case 3:var oe=3;break;default:oe=g}var te=g;g=oe;try{return V()}finally{g=te}},i.unstable_pauseExecution=function(){},i.unstable_requestPaint=function(){},i.unstable_runWithPriority=function(V,oe){switch(V){case 1:case 2:case 3:case 4:case 5:break;default:V=3}var te=g;g=V;try{return oe()}finally{g=te}},i.unstable_scheduleCallback=function(V,oe,te){var B=i.unstable_now();switch(typeof te=="object"&&te!==null?(te=te.delay,te=typeof te=="number"&&0<te?B+te:B):te=B,V){case 1:var se=-1;break;case 2:se=250;break;case 5:se=1073741823;break;case 4:se=1e4;break;default:se=5e3}return se=te+se,V={id:p++,callback:oe,priorityLevel:V,startTime:te,expirationTime:se,sortIndex:-1},te>B?(V.sortIndex=te,e(h,V),t(d)===null&&V===t(h)&&(E?(_(k),k=-1):E=!0,J(C,te-B))):(V.sortIndex=se,e(d,V),M||y||(M=!0,Q(z))),V},i.unstable_shouldYield=L,i.unstable_wrapCallback=function(V){var oe=g;return function(){var te=g;g=oe;try{return V.apply(this,arguments)}finally{g=te}}}})(cf)),cf}var lg;function ix(){return lg||(lg=1,lf.exports=nx()),lf.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var cg;function rx(){if(cg)return ni;cg=1;var i=xh(),e=ix();function t(n){for(var s="https://reactjs.org/docs/error-decoder.html?invariant="+n,l=1;l<arguments.length;l++)s+="&args[]="+encodeURIComponent(arguments[l]);return"Minified React error #"+n+"; visit "+s+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var r=new Set,o={};function a(n,s){c(n,s),c(n+"Capture",s)}function c(n,s){for(o[n]=s,n=0;n<s.length;n++)r.add(s[n])}var u=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),d=Object.prototype.hasOwnProperty,h=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,p={},v={};function g(n){return d.call(v,n)?!0:d.call(p,n)?!1:h.test(n)?v[n]=!0:(p[n]=!0,!1)}function y(n,s,l,f){if(l!==null&&l.type===0)return!1;switch(typeof s){case"function":case"symbol":return!0;case"boolean":return f?!1:l!==null?!l.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function M(n,s,l,f){if(s===null||typeof s>"u"||y(n,s,l,f))return!0;if(f)return!1;if(l!==null)switch(l.type){case 3:return!s;case 4:return s===!1;case 5:return isNaN(s);case 6:return isNaN(s)||1>s}return!1}function E(n,s,l,f,m,x,R){this.acceptsBooleans=s===2||s===3||s===4,this.attributeName=f,this.attributeNamespace=m,this.mustUseProperty=l,this.propertyName=n,this.type=s,this.sanitizeURL=x,this.removeEmptyString=R}var S={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){S[n]=new E(n,0,!1,n,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var s=n[0];S[s]=new E(s,1,!1,n[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(n){S[n]=new E(n,2,!1,n.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){S[n]=new E(n,2,!1,n,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){S[n]=new E(n,3,!1,n.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(n){S[n]=new E(n,3,!0,n,null,!1,!1)}),["capture","download"].forEach(function(n){S[n]=new E(n,4,!1,n,null,!1,!1)}),["cols","rows","size","span"].forEach(function(n){S[n]=new E(n,6,!1,n,null,!1,!1)}),["rowSpan","start"].forEach(function(n){S[n]=new E(n,5,!1,n.toLowerCase(),null,!1,!1)});var _=/[\-:]([a-z])/g;function T(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var s=n.replace(_,T);S[s]=new E(s,1,!1,n,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var s=n.replace(_,T);S[s]=new E(s,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(n){var s=n.replace(_,T);S[s]=new E(s,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(n){S[n]=new E(n,1,!1,n.toLowerCase(),null,!1,!1)}),S.xlinkHref=new E("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(n){S[n]=new E(n,1,!1,n.toLowerCase(),null,!0,!0)});function A(n,s,l,f){var m=S.hasOwnProperty(s)?S[s]:null;(m!==null?m.type!==0:f||!(2<s.length)||s[0]!=="o"&&s[0]!=="O"||s[1]!=="n"&&s[1]!=="N")&&(M(s,l,m,f)&&(l=null),f||m===null?g(s)&&(l===null?n.removeAttribute(s):n.setAttribute(s,""+l)):m.mustUseProperty?n[m.propertyName]=l===null?m.type===3?!1:"":l:(s=m.attributeName,f=m.attributeNamespace,l===null?n.removeAttribute(s):(m=m.type,l=m===3||m===4&&l===!0?"":""+l,f?n.setAttributeNS(f,s,l):n.setAttribute(s,l))))}var C=i.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,z=Symbol.for("react.element"),F=Symbol.for("react.portal"),I=Symbol.for("react.fragment"),k=Symbol.for("react.strict_mode"),b=Symbol.for("react.profiler"),w=Symbol.for("react.provider"),L=Symbol.for("react.context"),W=Symbol.for("react.forward_ref"),H=Symbol.for("react.suspense"),j=Symbol.for("react.suspense_list"),le=Symbol.for("react.memo"),Q=Symbol.for("react.lazy"),J=Symbol.for("react.offscreen"),V=Symbol.iterator;function oe(n){return n===null||typeof n!="object"?null:(n=V&&n[V]||n["@@iterator"],typeof n=="function"?n:null)}var te=Object.assign,B;function se(n){if(B===void 0)try{throw Error()}catch(l){var s=l.stack.trim().match(/\n( *(at )?)/);B=s&&s[1]||""}return`
`+B+n}var Ue=!1;function ne(n,s){if(!n||Ue)return"";Ue=!0;var l=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(s)if(s=function(){throw Error()},Object.defineProperty(s.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(s,[])}catch(fe){var f=fe}Reflect.construct(n,[],s)}else{try{s.call()}catch(fe){f=fe}n.call(s.prototype)}else{try{throw Error()}catch(fe){f=fe}n()}}catch(fe){if(fe&&f&&typeof fe.stack=="string"){for(var m=fe.stack.split(`
`),x=f.stack.split(`
`),R=m.length-1,G=x.length-1;1<=R&&0<=G&&m[R]!==x[G];)G--;for(;1<=R&&0<=G;R--,G--)if(m[R]!==x[G]){if(R!==1||G!==1)do if(R--,G--,0>G||m[R]!==x[G]){var X=`
`+m[R].replace(" at new "," at ");return n.displayName&&X.includes("<anonymous>")&&(X=X.replace("<anonymous>",n.displayName)),X}while(1<=R&&0<=G);break}}}finally{Ue=!1,Error.prepareStackTrace=l}return(n=n?n.displayName||n.name:"")?se(n):""}function ye(n){switch(n.tag){case 5:return se(n.type);case 16:return se("Lazy");case 13:return se("Suspense");case 19:return se("SuspenseList");case 0:case 2:case 15:return n=ne(n.type,!1),n;case 11:return n=ne(n.type.render,!1),n;case 1:return n=ne(n.type,!0),n;default:return""}}function Ae(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case I:return"Fragment";case F:return"Portal";case b:return"Profiler";case k:return"StrictMode";case H:return"Suspense";case j:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case L:return(n.displayName||"Context")+".Consumer";case w:return(n._context.displayName||"Context")+".Provider";case W:var s=n.render;return n=n.displayName,n||(n=s.displayName||s.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case le:return s=n.displayName||null,s!==null?s:Ae(n.type)||"Memo";case Q:s=n._payload,n=n._init;try{return Ae(n(s))}catch{}}return null}function ge(n){var s=n.type;switch(n.tag){case 24:return"Cache";case 9:return(s.displayName||"Context")+".Consumer";case 10:return(s._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=s.render,n=n.displayName||n.name||"",s.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return s;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Ae(s);case 8:return s===k?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof s=="function")return s.displayName||s.name||null;if(typeof s=="string")return s}return null}function he(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function Je(n){var s=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(s==="checkbox"||s==="radio")}function ze(n){var s=Je(n)?"checked":"value",l=Object.getOwnPropertyDescriptor(n.constructor.prototype,s),f=""+n[s];if(!n.hasOwnProperty(s)&&typeof l<"u"&&typeof l.get=="function"&&typeof l.set=="function"){var m=l.get,x=l.set;return Object.defineProperty(n,s,{configurable:!0,get:function(){return m.call(this)},set:function(R){f=""+R,x.call(this,R)}}),Object.defineProperty(n,s,{enumerable:l.enumerable}),{getValue:function(){return f},setValue:function(R){f=""+R},stopTracking:function(){n._valueTracker=null,delete n[s]}}}}function at(n){n._valueTracker||(n._valueTracker=ze(n))}function Se(n){if(!n)return!1;var s=n._valueTracker;if(!s)return!0;var l=s.getValue(),f="";return n&&(f=Je(n)?n.checked?"true":"false":n.value),n=f,n!==l?(s.setValue(n),!0):!1}function _e(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function O(n,s){var l=s.checked;return te({},s,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:l??n._wrapperState.initialChecked})}function Ee(n,s){var l=s.defaultValue==null?"":s.defaultValue,f=s.checked!=null?s.checked:s.defaultChecked;l=he(s.value!=null?s.value:l),n._wrapperState={initialChecked:f,initialValue:l,controlled:s.type==="checkbox"||s.type==="radio"?s.checked!=null:s.value!=null}}function Te(n,s){s=s.checked,s!=null&&A(n,"checked",s,!1)}function je(n,s){Te(n,s);var l=he(s.value),f=s.type;if(l!=null)f==="number"?(l===0&&n.value===""||n.value!=l)&&(n.value=""+l):n.value!==""+l&&(n.value=""+l);else if(f==="submit"||f==="reset"){n.removeAttribute("value");return}s.hasOwnProperty("value")?lt(n,s.type,l):s.hasOwnProperty("defaultValue")&&lt(n,s.type,he(s.defaultValue)),s.checked==null&&s.defaultChecked!=null&&(n.defaultChecked=!!s.defaultChecked)}function De(n,s,l){if(s.hasOwnProperty("value")||s.hasOwnProperty("defaultValue")){var f=s.type;if(!(f!=="submit"&&f!=="reset"||s.value!==void 0&&s.value!==null))return;s=""+n._wrapperState.initialValue,l||s===n.value||(n.value=s),n.defaultValue=s}l=n.name,l!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,l!==""&&(n.name=l)}function lt(n,s,l){(s!=="number"||_e(n.ownerDocument)!==n)&&(l==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+l&&(n.defaultValue=""+l))}var Ce=Array.isArray;function U(n,s,l,f){if(n=n.options,s){s={};for(var m=0;m<l.length;m++)s["$"+l[m]]=!0;for(l=0;l<n.length;l++)m=s.hasOwnProperty("$"+n[l].value),n[l].selected!==m&&(n[l].selected=m),m&&f&&(n[l].defaultSelected=!0)}else{for(l=""+he(l),s=null,m=0;m<n.length;m++){if(n[m].value===l){n[m].selected=!0,f&&(n[m].defaultSelected=!0);return}s!==null||n[m].disabled||(s=n[m])}s!==null&&(s.selected=!0)}}function P(n,s){if(s.dangerouslySetInnerHTML!=null)throw Error(t(91));return te({},s,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function ie(n,s){var l=s.value;if(l==null){if(l=s.children,s=s.defaultValue,l!=null){if(s!=null)throw Error(t(92));if(Ce(l)){if(1<l.length)throw Error(t(93));l=l[0]}s=l}s==null&&(s=""),l=s}n._wrapperState={initialValue:he(l)}}function ve(n,s){var l=he(s.value),f=he(s.defaultValue);l!=null&&(l=""+l,l!==n.value&&(n.value=l),s.defaultValue==null&&n.defaultValue!==l&&(n.defaultValue=l)),f!=null&&(n.defaultValue=""+f)}function Me(n){var s=n.textContent;s===n._wrapperState.initialValue&&s!==""&&s!==null&&(n.value=s)}function pe(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Ye(n,s){return n==null||n==="http://www.w3.org/1999/xhtml"?pe(s):n==="http://www.w3.org/2000/svg"&&s==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var me,Le=(function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(s,l,f,m){MSApp.execUnsafeLocalFunction(function(){return n(s,l,f,m)})}:n})(function(n,s){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=s;else{for(me=me||document.createElement("div"),me.innerHTML="<svg>"+s.valueOf().toString()+"</svg>",s=me.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;s.firstChild;)n.appendChild(s.firstChild)}});function mt(n,s){if(s){var l=n.firstChild;if(l&&l===n.lastChild&&l.nodeType===3){l.nodeValue=s;return}}n.textContent=s}var Re={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},$e=["Webkit","ms","Moz","O"];Object.keys(Re).forEach(function(n){$e.forEach(function(s){s=s+n.charAt(0).toUpperCase()+n.substring(1),Re[s]=Re[n]})});function rt(n,s,l){return s==null||typeof s=="boolean"||s===""?"":l||typeof s!="number"||s===0||Re.hasOwnProperty(n)&&Re[n]?(""+s).trim():s+"px"}function Ze(n,s){n=n.style;for(var l in s)if(s.hasOwnProperty(l)){var f=l.indexOf("--")===0,m=rt(l,s[l],f);l==="float"&&(l="cssFloat"),f?n.setProperty(l,m):n[l]=m}}var ke=te({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function gt(n,s){if(s){if(ke[n]&&(s.children!=null||s.dangerouslySetInnerHTML!=null))throw Error(t(137,n));if(s.dangerouslySetInnerHTML!=null){if(s.children!=null)throw Error(t(60));if(typeof s.dangerouslySetInnerHTML!="object"||!("__html"in s.dangerouslySetInnerHTML))throw Error(t(61))}if(s.style!=null&&typeof s.style!="object")throw Error(t(62))}}function vt(n,s){if(n.indexOf("-")===-1)return typeof s.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Lt=null;function Y(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var Fe=null,de=null,xe=null;function Ve(n){if(n=Jo(n)){if(typeof Fe!="function")throw Error(t(280));var s=n.stateNode;s&&(s=Ja(s),Fe(n.stateNode,n.type,s))}}function He(n){de?xe?xe.push(n):xe=[n]:de=n}function ft(){if(de){var n=de,s=xe;if(xe=de=null,Ve(n),s)for(n=0;n<s.length;n++)Ve(s[n])}}function Bt(n,s){return n(s)}function Ct(){}var Nt=!1;function fn(n,s,l){if(Nt)return n(s,l);Nt=!0;try{return Bt(n,s,l)}finally{Nt=!1,(de!==null||xe!==null)&&(Ct(),ft())}}function dn(n,s){var l=n.stateNode;if(l===null)return null;var f=Ja(l);if(f===null)return null;l=f[s];e:switch(s){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(f=!f.disabled)||(n=n.type,f=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!f;break e;default:n=!1}if(n)return null;if(l&&typeof l!="function")throw Error(t(231,s,typeof l));return l}var pi=!1;if(u)try{var gn={};Object.defineProperty(gn,"passive",{get:function(){pi=!0}}),window.addEventListener("test",gn,gn),window.removeEventListener("test",gn,gn)}catch{pi=!1}function Rn(n,s,l,f,m,x,R,G,X){var fe=Array.prototype.slice.call(arguments,3);try{s.apply(l,fe)}catch(Ne){this.onError(Ne)}}var Hn=!1,Mn=null,Yn=!1,$n=null,mi={onError:function(n){Hn=!0,Mn=n}};function st(n,s,l,f,m,x,R,G,X){Hn=!1,Mn=null,Rn.apply(mi,arguments)}function pt(n,s,l,f,m,x,R,G,X){if(st.apply(this,arguments),Hn){if(Hn){var fe=Mn;Hn=!1,Mn=null}else throw Error(t(198));Yn||(Yn=!0,$n=fe)}}function Mt(n){var s=n,l=n;if(n.alternate)for(;s.return;)s=s.return;else{n=s;do s=n,(s.flags&4098)!==0&&(l=s.return),n=s.return;while(n)}return s.tag===3?l:null}function ht(n){if(n.tag===13){var s=n.memoizedState;if(s===null&&(n=n.alternate,n!==null&&(s=n.memoizedState)),s!==null)return s.dehydrated}return null}function Et(n){if(Mt(n)!==n)throw Error(t(188))}function Xt(n){var s=n.alternate;if(!s){if(s=Mt(n),s===null)throw Error(t(188));return s!==n?null:n}for(var l=n,f=s;;){var m=l.return;if(m===null)break;var x=m.alternate;if(x===null){if(f=m.return,f!==null){l=f;continue}break}if(m.child===x.child){for(x=m.child;x;){if(x===l)return Et(m),n;if(x===f)return Et(m),s;x=x.sibling}throw Error(t(188))}if(l.return!==f.return)l=m,f=x;else{for(var R=!1,G=m.child;G;){if(G===l){R=!0,l=m,f=x;break}if(G===f){R=!0,f=m,l=x;break}G=G.sibling}if(!R){for(G=x.child;G;){if(G===l){R=!0,l=x,f=m;break}if(G===f){R=!0,f=x,l=m;break}G=G.sibling}if(!R)throw Error(t(189))}}if(l.alternate!==f)throw Error(t(190))}if(l.tag!==3)throw Error(t(188));return l.stateNode.current===l?n:s}function rn(n){return n=Xt(n),n!==null?vn(n):null}function vn(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var s=vn(n);if(s!==null)return s;n=n.sibling}return null}var sn=e.unstable_scheduleCallback,N=e.unstable_cancelCallback,K=e.unstable_shouldYield,ce=e.unstable_requestPaint,ee=e.unstable_now,Z=e.unstable_getCurrentPriorityLevel,Pe=e.unstable_ImmediatePriority,Be=e.unstable_UserBlockingPriority,Ge=e.unstable_NormalPriority,Ke=e.unstable_LowPriority,dt=e.unstable_IdlePriority,ue=null,we=null;function et(n){if(we&&typeof we.onCommitFiberRoot=="function")try{we.onCommitFiberRoot(ue,n,void 0,(n.current.flags&128)===128)}catch{}}var Xe=Math.clz32?Math.clz32:St,It=Math.log,bt=Math.LN2;function St(n){return n>>>=0,n===0?32:31-(It(n)/bt|0)|0}var ot=64,wt=4194304;function Tt(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function cn(n,s){var l=n.pendingLanes;if(l===0)return 0;var f=0,m=n.suspendedLanes,x=n.pingedLanes,R=l&268435455;if(R!==0){var G=R&~m;G!==0?f=Tt(G):(x&=R,x!==0&&(f=Tt(x)))}else R=l&~m,R!==0?f=Tt(R):x!==0&&(f=Tt(x));if(f===0)return 0;if(s!==0&&s!==f&&(s&m)===0&&(m=f&-f,x=s&-s,m>=x||m===16&&(x&4194240)!==0))return s;if((f&4)!==0&&(f|=l&16),s=n.entangledLanes,s!==0)for(n=n.entanglements,s&=f;0<s;)l=31-Xe(s),m=1<<l,f|=n[l],s&=~m;return f}function gi(n,s){switch(n){case 1:case 2:case 4:return s+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return s+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function bn(n,s){for(var l=n.suspendedLanes,f=n.pingedLanes,m=n.expirationTimes,x=n.pendingLanes;0<x;){var R=31-Xe(x),G=1<<R,X=m[R];X===-1?((G&l)===0||(G&f)!==0)&&(m[R]=gi(G,s)):X<=s&&(n.expiredLanes|=G),x&=~G}}function Pn(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function Ht(){var n=ot;return ot<<=1,(ot&4194240)===0&&(ot=64),n}function Wt(n){for(var s=[],l=0;31>l;l++)s.push(n);return s}function qt(n,s,l){n.pendingLanes|=s,s!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,s=31-Xe(s),n[s]=l}function At(n,s){var l=n.pendingLanes&~s;n.pendingLanes=s,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=s,n.mutableReadLanes&=s,n.entangledLanes&=s,s=n.entanglements;var f=n.eventTimes;for(n=n.expirationTimes;0<l;){var m=31-Xe(l),x=1<<m;s[m]=0,f[m]=-1,n[m]=-1,l&=~x}}function Yt(n,s){var l=n.entangledLanes|=s;for(n=n.entanglements;l;){var f=31-Xe(l),m=1<<f;m&s|n[f]&s&&(n[f]|=s),l&=~m}}var Ot=0;function Kn(n){return n&=-n,1<n?4<n?(n&268435455)!==0?16:536870912:4:1}var Ua,Bi,bs,Ps,Ns,Zr=!1,Fa=[],mr=null,gr=null,vr=null,Uo=new Map,Fo=new Map,_r=[],x_="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function zh(n,s){switch(n){case"focusin":case"focusout":mr=null;break;case"dragenter":case"dragleave":gr=null;break;case"mouseover":case"mouseout":vr=null;break;case"pointerover":case"pointerout":Uo.delete(s.pointerId);break;case"gotpointercapture":case"lostpointercapture":Fo.delete(s.pointerId)}}function Oo(n,s,l,f,m,x){return n===null||n.nativeEvent!==x?(n={blockedOn:s,domEventName:l,eventSystemFlags:f,nativeEvent:x,targetContainers:[m]},s!==null&&(s=Jo(s),s!==null&&Bi(s)),n):(n.eventSystemFlags|=f,s=n.targetContainers,m!==null&&s.indexOf(m)===-1&&s.push(m),n)}function S_(n,s,l,f,m){switch(s){case"focusin":return mr=Oo(mr,n,s,l,f,m),!0;case"dragenter":return gr=Oo(gr,n,s,l,f,m),!0;case"mouseover":return vr=Oo(vr,n,s,l,f,m),!0;case"pointerover":var x=m.pointerId;return Uo.set(x,Oo(Uo.get(x)||null,n,s,l,f,m)),!0;case"gotpointercapture":return x=m.pointerId,Fo.set(x,Oo(Fo.get(x)||null,n,s,l,f,m)),!0}return!1}function Vh(n){var s=Qr(n.target);if(s!==null){var l=Mt(s);if(l!==null){if(s=l.tag,s===13){if(s=ht(l),s!==null){n.blockedOn=s,Ns(n.priority,function(){bs(l)});return}}else if(s===3&&l.stateNode.current.memoizedState.isDehydrated){n.blockedOn=l.tag===3?l.stateNode.containerInfo:null;return}}}n.blockedOn=null}function Oa(n){if(n.blockedOn!==null)return!1;for(var s=n.targetContainers;0<s.length;){var l=Nc(n.domEventName,n.eventSystemFlags,s[0],n.nativeEvent);if(l===null){l=n.nativeEvent;var f=new l.constructor(l.type,l);Lt=f,l.target.dispatchEvent(f),Lt=null}else return s=Jo(l),s!==null&&Bi(s),n.blockedOn=l,!1;s.shift()}return!0}function Hh(n,s,l){Oa(n)&&l.delete(s)}function M_(){Zr=!1,mr!==null&&Oa(mr)&&(mr=null),gr!==null&&Oa(gr)&&(gr=null),vr!==null&&Oa(vr)&&(vr=null),Uo.forEach(Hh),Fo.forEach(Hh)}function ko(n,s){n.blockedOn===s&&(n.blockedOn=null,Zr||(Zr=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,M_)))}function Bo(n){function s(m){return ko(m,n)}if(0<Fa.length){ko(Fa[0],n);for(var l=1;l<Fa.length;l++){var f=Fa[l];f.blockedOn===n&&(f.blockedOn=null)}}for(mr!==null&&ko(mr,n),gr!==null&&ko(gr,n),vr!==null&&ko(vr,n),Uo.forEach(s),Fo.forEach(s),l=0;l<_r.length;l++)f=_r[l],f.blockedOn===n&&(f.blockedOn=null);for(;0<_r.length&&(l=_r[0],l.blockedOn===null);)Vh(l),l.blockedOn===null&&_r.shift()}var Ls=C.ReactCurrentBatchConfig,ka=!0;function E_(n,s,l,f){var m=Ot,x=Ls.transition;Ls.transition=null;try{Ot=1,Pc(n,s,l,f)}finally{Ot=m,Ls.transition=x}}function w_(n,s,l,f){var m=Ot,x=Ls.transition;Ls.transition=null;try{Ot=4,Pc(n,s,l,f)}finally{Ot=m,Ls.transition=x}}function Pc(n,s,l,f){if(ka){var m=Nc(n,s,l,f);if(m===null)Yc(n,s,f,Ba,l),zh(n,f);else if(S_(m,n,s,l,f))f.stopPropagation();else if(zh(n,f),s&4&&-1<x_.indexOf(n)){for(;m!==null;){var x=Jo(m);if(x!==null&&Ua(x),x=Nc(n,s,l,f),x===null&&Yc(n,s,f,Ba,l),x===m)break;m=x}m!==null&&f.stopPropagation()}else Yc(n,s,f,null,l)}}var Ba=null;function Nc(n,s,l,f){if(Ba=null,n=Y(f),n=Qr(n),n!==null)if(s=Mt(n),s===null)n=null;else if(l=s.tag,l===13){if(n=ht(s),n!==null)return n;n=null}else if(l===3){if(s.stateNode.current.memoizedState.isDehydrated)return s.tag===3?s.stateNode.containerInfo:null;n=null}else s!==n&&(n=null);return Ba=n,null}function Gh(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Z()){case Pe:return 1;case Be:return 4;case Ge:case Ke:return 16;case dt:return 536870912;default:return 16}default:return 16}}var yr=null,Lc=null,za=null;function Wh(){if(za)return za;var n,s=Lc,l=s.length,f,m="value"in yr?yr.value:yr.textContent,x=m.length;for(n=0;n<l&&s[n]===m[n];n++);var R=l-n;for(f=1;f<=R&&s[l-f]===m[x-f];f++);return za=m.slice(n,1<f?1-f:void 0)}function Va(n){var s=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&s===13&&(n=13)):n=s,n===10&&(n=13),32<=n||n===13?n:0}function Ha(){return!0}function jh(){return!1}function oi(n){function s(l,f,m,x,R){this._reactName=l,this._targetInst=m,this.type=f,this.nativeEvent=x,this.target=R,this.currentTarget=null;for(var G in n)n.hasOwnProperty(G)&&(l=n[G],this[G]=l?l(x):x[G]);return this.isDefaultPrevented=(x.defaultPrevented!=null?x.defaultPrevented:x.returnValue===!1)?Ha:jh,this.isPropagationStopped=jh,this}return te(s.prototype,{preventDefault:function(){this.defaultPrevented=!0;var l=this.nativeEvent;l&&(l.preventDefault?l.preventDefault():typeof l.returnValue!="unknown"&&(l.returnValue=!1),this.isDefaultPrevented=Ha)},stopPropagation:function(){var l=this.nativeEvent;l&&(l.stopPropagation?l.stopPropagation():typeof l.cancelBubble!="unknown"&&(l.cancelBubble=!0),this.isPropagationStopped=Ha)},persist:function(){},isPersistent:Ha}),s}var Is={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Ic=oi(Is),zo=te({},Is,{view:0,detail:0}),T_=oi(zo),Dc,Uc,Vo,Ga=te({},zo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Oc,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==Vo&&(Vo&&n.type==="mousemove"?(Dc=n.screenX-Vo.screenX,Uc=n.screenY-Vo.screenY):Uc=Dc=0,Vo=n),Dc)},movementY:function(n){return"movementY"in n?n.movementY:Uc}}),Xh=oi(Ga),C_=te({},Ga,{dataTransfer:0}),A_=oi(C_),R_=te({},zo,{relatedTarget:0}),Fc=oi(R_),b_=te({},Is,{animationName:0,elapsedTime:0,pseudoElement:0}),P_=oi(b_),N_=te({},Is,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),L_=oi(N_),I_=te({},Is,{data:0}),qh=oi(I_),D_={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},U_={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},F_={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function O_(n){var s=this.nativeEvent;return s.getModifierState?s.getModifierState(n):(n=F_[n])?!!s[n]:!1}function Oc(){return O_}var k_=te({},zo,{key:function(n){if(n.key){var s=D_[n.key]||n.key;if(s!=="Unidentified")return s}return n.type==="keypress"?(n=Va(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?U_[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Oc,charCode:function(n){return n.type==="keypress"?Va(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?Va(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),B_=oi(k_),z_=te({},Ga,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Yh=oi(z_),V_=te({},zo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Oc}),H_=oi(V_),G_=te({},Is,{propertyName:0,elapsedTime:0,pseudoElement:0}),W_=oi(G_),j_=te({},Ga,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),X_=oi(j_),q_=[9,13,27,32],kc=u&&"CompositionEvent"in window,Ho=null;u&&"documentMode"in document&&(Ho=document.documentMode);var Y_=u&&"TextEvent"in window&&!Ho,$h=u&&(!kc||Ho&&8<Ho&&11>=Ho),Kh=" ",Jh=!1;function Zh(n,s){switch(n){case"keyup":return q_.indexOf(s.keyCode)!==-1;case"keydown":return s.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Qh(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var Ds=!1;function $_(n,s){switch(n){case"compositionend":return Qh(s);case"keypress":return s.which!==32?null:(Jh=!0,Kh);case"textInput":return n=s.data,n===Kh&&Jh?null:n;default:return null}}function K_(n,s){if(Ds)return n==="compositionend"||!kc&&Zh(n,s)?(n=Wh(),za=Lc=yr=null,Ds=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(s.ctrlKey||s.altKey||s.metaKey)||s.ctrlKey&&s.altKey){if(s.char&&1<s.char.length)return s.char;if(s.which)return String.fromCharCode(s.which)}return null;case"compositionend":return $h&&s.locale!=="ko"?null:s.data;default:return null}}var J_={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function ep(n){var s=n&&n.nodeName&&n.nodeName.toLowerCase();return s==="input"?!!J_[n.type]:s==="textarea"}function tp(n,s,l,f){He(f),s=Ya(s,"onChange"),0<s.length&&(l=new Ic("onChange","change",null,l,f),n.push({event:l,listeners:s}))}var Go=null,Wo=null;function Z_(n){yp(n,0)}function Wa(n){var s=Bs(n);if(Se(s))return n}function Q_(n,s){if(n==="change")return s}var np=!1;if(u){var Bc;if(u){var zc="oninput"in document;if(!zc){var ip=document.createElement("div");ip.setAttribute("oninput","return;"),zc=typeof ip.oninput=="function"}Bc=zc}else Bc=!1;np=Bc&&(!document.documentMode||9<document.documentMode)}function rp(){Go&&(Go.detachEvent("onpropertychange",sp),Wo=Go=null)}function sp(n){if(n.propertyName==="value"&&Wa(Wo)){var s=[];tp(s,Wo,n,Y(n)),fn(Z_,s)}}function ey(n,s,l){n==="focusin"?(rp(),Go=s,Wo=l,Go.attachEvent("onpropertychange",sp)):n==="focusout"&&rp()}function ty(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return Wa(Wo)}function ny(n,s){if(n==="click")return Wa(s)}function iy(n,s){if(n==="input"||n==="change")return Wa(s)}function ry(n,s){return n===s&&(n!==0||1/n===1/s)||n!==n&&s!==s}var Ti=typeof Object.is=="function"?Object.is:ry;function jo(n,s){if(Ti(n,s))return!0;if(typeof n!="object"||n===null||typeof s!="object"||s===null)return!1;var l=Object.keys(n),f=Object.keys(s);if(l.length!==f.length)return!1;for(f=0;f<l.length;f++){var m=l[f];if(!d.call(s,m)||!Ti(n[m],s[m]))return!1}return!0}function op(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function ap(n,s){var l=op(n);n=0;for(var f;l;){if(l.nodeType===3){if(f=n+l.textContent.length,n<=s&&f>=s)return{node:l,offset:s-n};n=f}e:{for(;l;){if(l.nextSibling){l=l.nextSibling;break e}l=l.parentNode}l=void 0}l=op(l)}}function lp(n,s){return n&&s?n===s?!0:n&&n.nodeType===3?!1:s&&s.nodeType===3?lp(n,s.parentNode):"contains"in n?n.contains(s):n.compareDocumentPosition?!!(n.compareDocumentPosition(s)&16):!1:!1}function cp(){for(var n=window,s=_e();s instanceof n.HTMLIFrameElement;){try{var l=typeof s.contentWindow.location.href=="string"}catch{l=!1}if(l)n=s.contentWindow;else break;s=_e(n.document)}return s}function Vc(n){var s=n&&n.nodeName&&n.nodeName.toLowerCase();return s&&(s==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||s==="textarea"||n.contentEditable==="true")}function sy(n){var s=cp(),l=n.focusedElem,f=n.selectionRange;if(s!==l&&l&&l.ownerDocument&&lp(l.ownerDocument.documentElement,l)){if(f!==null&&Vc(l)){if(s=f.start,n=f.end,n===void 0&&(n=s),"selectionStart"in l)l.selectionStart=s,l.selectionEnd=Math.min(n,l.value.length);else if(n=(s=l.ownerDocument||document)&&s.defaultView||window,n.getSelection){n=n.getSelection();var m=l.textContent.length,x=Math.min(f.start,m);f=f.end===void 0?x:Math.min(f.end,m),!n.extend&&x>f&&(m=f,f=x,x=m),m=ap(l,x);var R=ap(l,f);m&&R&&(n.rangeCount!==1||n.anchorNode!==m.node||n.anchorOffset!==m.offset||n.focusNode!==R.node||n.focusOffset!==R.offset)&&(s=s.createRange(),s.setStart(m.node,m.offset),n.removeAllRanges(),x>f?(n.addRange(s),n.extend(R.node,R.offset)):(s.setEnd(R.node,R.offset),n.addRange(s)))}}for(s=[],n=l;n=n.parentNode;)n.nodeType===1&&s.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof l.focus=="function"&&l.focus(),l=0;l<s.length;l++)n=s[l],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var oy=u&&"documentMode"in document&&11>=document.documentMode,Us=null,Hc=null,Xo=null,Gc=!1;function up(n,s,l){var f=l.window===l?l.document:l.nodeType===9?l:l.ownerDocument;Gc||Us==null||Us!==_e(f)||(f=Us,"selectionStart"in f&&Vc(f)?f={start:f.selectionStart,end:f.selectionEnd}:(f=(f.ownerDocument&&f.ownerDocument.defaultView||window).getSelection(),f={anchorNode:f.anchorNode,anchorOffset:f.anchorOffset,focusNode:f.focusNode,focusOffset:f.focusOffset}),Xo&&jo(Xo,f)||(Xo=f,f=Ya(Hc,"onSelect"),0<f.length&&(s=new Ic("onSelect","select",null,s,l),n.push({event:s,listeners:f}),s.target=Us)))}function ja(n,s){var l={};return l[n.toLowerCase()]=s.toLowerCase(),l["Webkit"+n]="webkit"+s,l["Moz"+n]="moz"+s,l}var Fs={animationend:ja("Animation","AnimationEnd"),animationiteration:ja("Animation","AnimationIteration"),animationstart:ja("Animation","AnimationStart"),transitionend:ja("Transition","TransitionEnd")},Wc={},fp={};u&&(fp=document.createElement("div").style,"AnimationEvent"in window||(delete Fs.animationend.animation,delete Fs.animationiteration.animation,delete Fs.animationstart.animation),"TransitionEvent"in window||delete Fs.transitionend.transition);function Xa(n){if(Wc[n])return Wc[n];if(!Fs[n])return n;var s=Fs[n],l;for(l in s)if(s.hasOwnProperty(l)&&l in fp)return Wc[n]=s[l];return n}var dp=Xa("animationend"),hp=Xa("animationiteration"),pp=Xa("animationstart"),mp=Xa("transitionend"),gp=new Map,vp="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function xr(n,s){gp.set(n,s),a(s,[n])}for(var jc=0;jc<vp.length;jc++){var Xc=vp[jc],ay=Xc.toLowerCase(),ly=Xc[0].toUpperCase()+Xc.slice(1);xr(ay,"on"+ly)}xr(dp,"onAnimationEnd"),xr(hp,"onAnimationIteration"),xr(pp,"onAnimationStart"),xr("dblclick","onDoubleClick"),xr("focusin","onFocus"),xr("focusout","onBlur"),xr(mp,"onTransitionEnd"),c("onMouseEnter",["mouseout","mouseover"]),c("onMouseLeave",["mouseout","mouseover"]),c("onPointerEnter",["pointerout","pointerover"]),c("onPointerLeave",["pointerout","pointerover"]),a("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),a("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),a("onBeforeInput",["compositionend","keypress","textInput","paste"]),a("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),a("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),a("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var qo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),cy=new Set("cancel close invalid load scroll toggle".split(" ").concat(qo));function _p(n,s,l){var f=n.type||"unknown-event";n.currentTarget=l,pt(f,s,void 0,n),n.currentTarget=null}function yp(n,s){s=(s&4)!==0;for(var l=0;l<n.length;l++){var f=n[l],m=f.event;f=f.listeners;e:{var x=void 0;if(s)for(var R=f.length-1;0<=R;R--){var G=f[R],X=G.instance,fe=G.currentTarget;if(G=G.listener,X!==x&&m.isPropagationStopped())break e;_p(m,G,fe),x=X}else for(R=0;R<f.length;R++){if(G=f[R],X=G.instance,fe=G.currentTarget,G=G.listener,X!==x&&m.isPropagationStopped())break e;_p(m,G,fe),x=X}}}if(Yn)throw n=$n,Yn=!1,$n=null,n}function Kt(n,s){var l=s[eu];l===void 0&&(l=s[eu]=new Set);var f=n+"__bubble";l.has(f)||(xp(s,n,2,!1),l.add(f))}function qc(n,s,l){var f=0;s&&(f|=4),xp(l,n,f,s)}var qa="_reactListening"+Math.random().toString(36).slice(2);function Yo(n){if(!n[qa]){n[qa]=!0,r.forEach(function(l){l!=="selectionchange"&&(cy.has(l)||qc(l,!1,n),qc(l,!0,n))});var s=n.nodeType===9?n:n.ownerDocument;s===null||s[qa]||(s[qa]=!0,qc("selectionchange",!1,s))}}function xp(n,s,l,f){switch(Gh(s)){case 1:var m=E_;break;case 4:m=w_;break;default:m=Pc}l=m.bind(null,s,l,n),m=void 0,!pi||s!=="touchstart"&&s!=="touchmove"&&s!=="wheel"||(m=!0),f?m!==void 0?n.addEventListener(s,l,{capture:!0,passive:m}):n.addEventListener(s,l,!0):m!==void 0?n.addEventListener(s,l,{passive:m}):n.addEventListener(s,l,!1)}function Yc(n,s,l,f,m){var x=f;if((s&1)===0&&(s&2)===0&&f!==null)e:for(;;){if(f===null)return;var R=f.tag;if(R===3||R===4){var G=f.stateNode.containerInfo;if(G===m||G.nodeType===8&&G.parentNode===m)break;if(R===4)for(R=f.return;R!==null;){var X=R.tag;if((X===3||X===4)&&(X=R.stateNode.containerInfo,X===m||X.nodeType===8&&X.parentNode===m))return;R=R.return}for(;G!==null;){if(R=Qr(G),R===null)return;if(X=R.tag,X===5||X===6){f=x=R;continue e}G=G.parentNode}}f=f.return}fn(function(){var fe=x,Ne=Y(l),Ie=[];e:{var be=gp.get(n);if(be!==void 0){var tt=Ic,it=n;switch(n){case"keypress":if(Va(l)===0)break e;case"keydown":case"keyup":tt=B_;break;case"focusin":it="focus",tt=Fc;break;case"focusout":it="blur",tt=Fc;break;case"beforeblur":case"afterblur":tt=Fc;break;case"click":if(l.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":tt=Xh;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":tt=A_;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":tt=H_;break;case dp:case hp:case pp:tt=P_;break;case mp:tt=W_;break;case"scroll":tt=T_;break;case"wheel":tt=X_;break;case"copy":case"cut":case"paste":tt=L_;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":tt=Yh}var ct=(s&4)!==0,un=!ct&&n==="scroll",re=ct?be!==null?be+"Capture":null:be;ct=[];for(var $=fe,ae;$!==null;){ae=$;var Oe=ae.stateNode;if(ae.tag===5&&Oe!==null&&(ae=Oe,re!==null&&(Oe=dn($,re),Oe!=null&&ct.push($o($,Oe,ae)))),un)break;$=$.return}0<ct.length&&(be=new tt(be,it,null,l,Ne),Ie.push({event:be,listeners:ct}))}}if((s&7)===0){e:{if(be=n==="mouseover"||n==="pointerover",tt=n==="mouseout"||n==="pointerout",be&&l!==Lt&&(it=l.relatedTarget||l.fromElement)&&(Qr(it)||it[Yi]))break e;if((tt||be)&&(be=Ne.window===Ne?Ne:(be=Ne.ownerDocument)?be.defaultView||be.parentWindow:window,tt?(it=l.relatedTarget||l.toElement,tt=fe,it=it?Qr(it):null,it!==null&&(un=Mt(it),it!==un||it.tag!==5&&it.tag!==6)&&(it=null)):(tt=null,it=fe),tt!==it)){if(ct=Xh,Oe="onMouseLeave",re="onMouseEnter",$="mouse",(n==="pointerout"||n==="pointerover")&&(ct=Yh,Oe="onPointerLeave",re="onPointerEnter",$="pointer"),un=tt==null?be:Bs(tt),ae=it==null?be:Bs(it),be=new ct(Oe,$+"leave",tt,l,Ne),be.target=un,be.relatedTarget=ae,Oe=null,Qr(Ne)===fe&&(ct=new ct(re,$+"enter",it,l,Ne),ct.target=ae,ct.relatedTarget=un,Oe=ct),un=Oe,tt&&it)t:{for(ct=tt,re=it,$=0,ae=ct;ae;ae=Os(ae))$++;for(ae=0,Oe=re;Oe;Oe=Os(Oe))ae++;for(;0<$-ae;)ct=Os(ct),$--;for(;0<ae-$;)re=Os(re),ae--;for(;$--;){if(ct===re||re!==null&&ct===re.alternate)break t;ct=Os(ct),re=Os(re)}ct=null}else ct=null;tt!==null&&Sp(Ie,be,tt,ct,!1),it!==null&&un!==null&&Sp(Ie,un,it,ct,!0)}}e:{if(be=fe?Bs(fe):window,tt=be.nodeName&&be.nodeName.toLowerCase(),tt==="select"||tt==="input"&&be.type==="file")var ut=Q_;else if(ep(be))if(np)ut=iy;else{ut=ty;var _t=ey}else(tt=be.nodeName)&&tt.toLowerCase()==="input"&&(be.type==="checkbox"||be.type==="radio")&&(ut=ny);if(ut&&(ut=ut(n,fe))){tp(Ie,ut,l,Ne);break e}_t&&_t(n,be,fe),n==="focusout"&&(_t=be._wrapperState)&&_t.controlled&&be.type==="number"&&lt(be,"number",be.value)}switch(_t=fe?Bs(fe):window,n){case"focusin":(ep(_t)||_t.contentEditable==="true")&&(Us=_t,Hc=fe,Xo=null);break;case"focusout":Xo=Hc=Us=null;break;case"mousedown":Gc=!0;break;case"contextmenu":case"mouseup":case"dragend":Gc=!1,up(Ie,l,Ne);break;case"selectionchange":if(oy)break;case"keydown":case"keyup":up(Ie,l,Ne)}var yt;if(kc)e:{switch(n){case"compositionstart":var xt="onCompositionStart";break e;case"compositionend":xt="onCompositionEnd";break e;case"compositionupdate":xt="onCompositionUpdate";break e}xt=void 0}else Ds?Zh(n,l)&&(xt="onCompositionEnd"):n==="keydown"&&l.keyCode===229&&(xt="onCompositionStart");xt&&($h&&l.locale!=="ko"&&(Ds||xt!=="onCompositionStart"?xt==="onCompositionEnd"&&Ds&&(yt=Wh()):(yr=Ne,Lc="value"in yr?yr.value:yr.textContent,Ds=!0)),_t=Ya(fe,xt),0<_t.length&&(xt=new qh(xt,n,null,l,Ne),Ie.push({event:xt,listeners:_t}),yt?xt.data=yt:(yt=Qh(l),yt!==null&&(xt.data=yt)))),(yt=Y_?$_(n,l):K_(n,l))&&(fe=Ya(fe,"onBeforeInput"),0<fe.length&&(Ne=new qh("onBeforeInput","beforeinput",null,l,Ne),Ie.push({event:Ne,listeners:fe}),Ne.data=yt))}yp(Ie,s)})}function $o(n,s,l){return{instance:n,listener:s,currentTarget:l}}function Ya(n,s){for(var l=s+"Capture",f=[];n!==null;){var m=n,x=m.stateNode;m.tag===5&&x!==null&&(m=x,x=dn(n,l),x!=null&&f.unshift($o(n,x,m)),x=dn(n,s),x!=null&&f.push($o(n,x,m))),n=n.return}return f}function Os(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function Sp(n,s,l,f,m){for(var x=s._reactName,R=[];l!==null&&l!==f;){var G=l,X=G.alternate,fe=G.stateNode;if(X!==null&&X===f)break;G.tag===5&&fe!==null&&(G=fe,m?(X=dn(l,x),X!=null&&R.unshift($o(l,X,G))):m||(X=dn(l,x),X!=null&&R.push($o(l,X,G)))),l=l.return}R.length!==0&&n.push({event:s,listeners:R})}var uy=/\r\n?/g,fy=/\u0000|\uFFFD/g;function Mp(n){return(typeof n=="string"?n:""+n).replace(uy,`
`).replace(fy,"")}function $a(n,s,l){if(s=Mp(s),Mp(n)!==s&&l)throw Error(t(425))}function Ka(){}var $c=null,Kc=null;function Jc(n,s){return n==="textarea"||n==="noscript"||typeof s.children=="string"||typeof s.children=="number"||typeof s.dangerouslySetInnerHTML=="object"&&s.dangerouslySetInnerHTML!==null&&s.dangerouslySetInnerHTML.__html!=null}var Zc=typeof setTimeout=="function"?setTimeout:void 0,dy=typeof clearTimeout=="function"?clearTimeout:void 0,Ep=typeof Promise=="function"?Promise:void 0,hy=typeof queueMicrotask=="function"?queueMicrotask:typeof Ep<"u"?function(n){return Ep.resolve(null).then(n).catch(py)}:Zc;function py(n){setTimeout(function(){throw n})}function Qc(n,s){var l=s,f=0;do{var m=l.nextSibling;if(n.removeChild(l),m&&m.nodeType===8)if(l=m.data,l==="/$"){if(f===0){n.removeChild(m),Bo(s);return}f--}else l!=="$"&&l!=="$?"&&l!=="$!"||f++;l=m}while(l);Bo(s)}function Sr(n){for(;n!=null;n=n.nextSibling){var s=n.nodeType;if(s===1||s===3)break;if(s===8){if(s=n.data,s==="$"||s==="$!"||s==="$?")break;if(s==="/$")return null}}return n}function wp(n){n=n.previousSibling;for(var s=0;n;){if(n.nodeType===8){var l=n.data;if(l==="$"||l==="$!"||l==="$?"){if(s===0)return n;s--}else l==="/$"&&s++}n=n.previousSibling}return null}var ks=Math.random().toString(36).slice(2),zi="__reactFiber$"+ks,Ko="__reactProps$"+ks,Yi="__reactContainer$"+ks,eu="__reactEvents$"+ks,my="__reactListeners$"+ks,gy="__reactHandles$"+ks;function Qr(n){var s=n[zi];if(s)return s;for(var l=n.parentNode;l;){if(s=l[Yi]||l[zi]){if(l=s.alternate,s.child!==null||l!==null&&l.child!==null)for(n=wp(n);n!==null;){if(l=n[zi])return l;n=wp(n)}return s}n=l,l=n.parentNode}return null}function Jo(n){return n=n[zi]||n[Yi],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function Bs(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(t(33))}function Ja(n){return n[Ko]||null}var tu=[],zs=-1;function Mr(n){return{current:n}}function Jt(n){0>zs||(n.current=tu[zs],tu[zs]=null,zs--)}function $t(n,s){zs++,tu[zs]=n.current,n.current=s}var Er={},Dn=Mr(Er),Jn=Mr(!1),es=Er;function Vs(n,s){var l=n.type.contextTypes;if(!l)return Er;var f=n.stateNode;if(f&&f.__reactInternalMemoizedUnmaskedChildContext===s)return f.__reactInternalMemoizedMaskedChildContext;var m={},x;for(x in l)m[x]=s[x];return f&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=s,n.__reactInternalMemoizedMaskedChildContext=m),m}function Zn(n){return n=n.childContextTypes,n!=null}function Za(){Jt(Jn),Jt(Dn)}function Tp(n,s,l){if(Dn.current!==Er)throw Error(t(168));$t(Dn,s),$t(Jn,l)}function Cp(n,s,l){var f=n.stateNode;if(s=s.childContextTypes,typeof f.getChildContext!="function")return l;f=f.getChildContext();for(var m in f)if(!(m in s))throw Error(t(108,ge(n)||"Unknown",m));return te({},l,f)}function Qa(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||Er,es=Dn.current,$t(Dn,n),$t(Jn,Jn.current),!0}function Ap(n,s,l){var f=n.stateNode;if(!f)throw Error(t(169));l?(n=Cp(n,s,es),f.__reactInternalMemoizedMergedChildContext=n,Jt(Jn),Jt(Dn),$t(Dn,n)):Jt(Jn),$t(Jn,l)}var $i=null,el=!1,nu=!1;function Rp(n){$i===null?$i=[n]:$i.push(n)}function vy(n){el=!0,Rp(n)}function wr(){if(!nu&&$i!==null){nu=!0;var n=0,s=Ot;try{var l=$i;for(Ot=1;n<l.length;n++){var f=l[n];do f=f(!0);while(f!==null)}$i=null,el=!1}catch(m){throw $i!==null&&($i=$i.slice(n+1)),sn(Pe,wr),m}finally{Ot=s,nu=!1}}return null}var Hs=[],Gs=0,tl=null,nl=0,vi=[],_i=0,ts=null,Ki=1,Ji="";function ns(n,s){Hs[Gs++]=nl,Hs[Gs++]=tl,tl=n,nl=s}function bp(n,s,l){vi[_i++]=Ki,vi[_i++]=Ji,vi[_i++]=ts,ts=n;var f=Ki;n=Ji;var m=32-Xe(f)-1;f&=~(1<<m),l+=1;var x=32-Xe(s)+m;if(30<x){var R=m-m%5;x=(f&(1<<R)-1).toString(32),f>>=R,m-=R,Ki=1<<32-Xe(s)+m|l<<m|f,Ji=x+n}else Ki=1<<x|l<<m|f,Ji=n}function iu(n){n.return!==null&&(ns(n,1),bp(n,1,0))}function ru(n){for(;n===tl;)tl=Hs[--Gs],Hs[Gs]=null,nl=Hs[--Gs],Hs[Gs]=null;for(;n===ts;)ts=vi[--_i],vi[_i]=null,Ji=vi[--_i],vi[_i]=null,Ki=vi[--_i],vi[_i]=null}var ai=null,li=null,Qt=!1,Ci=null;function Pp(n,s){var l=Mi(5,null,null,0);l.elementType="DELETED",l.stateNode=s,l.return=n,s=n.deletions,s===null?(n.deletions=[l],n.flags|=16):s.push(l)}function Np(n,s){switch(n.tag){case 5:var l=n.type;return s=s.nodeType!==1||l.toLowerCase()!==s.nodeName.toLowerCase()?null:s,s!==null?(n.stateNode=s,ai=n,li=Sr(s.firstChild),!0):!1;case 6:return s=n.pendingProps===""||s.nodeType!==3?null:s,s!==null?(n.stateNode=s,ai=n,li=null,!0):!1;case 13:return s=s.nodeType!==8?null:s,s!==null?(l=ts!==null?{id:Ki,overflow:Ji}:null,n.memoizedState={dehydrated:s,treeContext:l,retryLane:1073741824},l=Mi(18,null,null,0),l.stateNode=s,l.return=n,n.child=l,ai=n,li=null,!0):!1;default:return!1}}function su(n){return(n.mode&1)!==0&&(n.flags&128)===0}function ou(n){if(Qt){var s=li;if(s){var l=s;if(!Np(n,s)){if(su(n))throw Error(t(418));s=Sr(l.nextSibling);var f=ai;s&&Np(n,s)?Pp(f,l):(n.flags=n.flags&-4097|2,Qt=!1,ai=n)}}else{if(su(n))throw Error(t(418));n.flags=n.flags&-4097|2,Qt=!1,ai=n}}}function Lp(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;ai=n}function il(n){if(n!==ai)return!1;if(!Qt)return Lp(n),Qt=!0,!1;var s;if((s=n.tag!==3)&&!(s=n.tag!==5)&&(s=n.type,s=s!=="head"&&s!=="body"&&!Jc(n.type,n.memoizedProps)),s&&(s=li)){if(su(n))throw Ip(),Error(t(418));for(;s;)Pp(n,s),s=Sr(s.nextSibling)}if(Lp(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(t(317));e:{for(n=n.nextSibling,s=0;n;){if(n.nodeType===8){var l=n.data;if(l==="/$"){if(s===0){li=Sr(n.nextSibling);break e}s--}else l!=="$"&&l!=="$!"&&l!=="$?"||s++}n=n.nextSibling}li=null}}else li=ai?Sr(n.stateNode.nextSibling):null;return!0}function Ip(){for(var n=li;n;)n=Sr(n.nextSibling)}function Ws(){li=ai=null,Qt=!1}function au(n){Ci===null?Ci=[n]:Ci.push(n)}var _y=C.ReactCurrentBatchConfig;function Zo(n,s,l){if(n=l.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(l._owner){if(l=l._owner,l){if(l.tag!==1)throw Error(t(309));var f=l.stateNode}if(!f)throw Error(t(147,n));var m=f,x=""+n;return s!==null&&s.ref!==null&&typeof s.ref=="function"&&s.ref._stringRef===x?s.ref:(s=function(R){var G=m.refs;R===null?delete G[x]:G[x]=R},s._stringRef=x,s)}if(typeof n!="string")throw Error(t(284));if(!l._owner)throw Error(t(290,n))}return n}function rl(n,s){throw n=Object.prototype.toString.call(s),Error(t(31,n==="[object Object]"?"object with keys {"+Object.keys(s).join(", ")+"}":n))}function Dp(n){var s=n._init;return s(n._payload)}function Up(n){function s(re,$){if(n){var ae=re.deletions;ae===null?(re.deletions=[$],re.flags|=16):ae.push($)}}function l(re,$){if(!n)return null;for(;$!==null;)s(re,$),$=$.sibling;return null}function f(re,$){for(re=new Map;$!==null;)$.key!==null?re.set($.key,$):re.set($.index,$),$=$.sibling;return re}function m(re,$){return re=Lr(re,$),re.index=0,re.sibling=null,re}function x(re,$,ae){return re.index=ae,n?(ae=re.alternate,ae!==null?(ae=ae.index,ae<$?(re.flags|=2,$):ae):(re.flags|=2,$)):(re.flags|=1048576,$)}function R(re){return n&&re.alternate===null&&(re.flags|=2),re}function G(re,$,ae,Oe){return $===null||$.tag!==6?($=Zu(ae,re.mode,Oe),$.return=re,$):($=m($,ae),$.return=re,$)}function X(re,$,ae,Oe){var ut=ae.type;return ut===I?Ne(re,$,ae.props.children,Oe,ae.key):$!==null&&($.elementType===ut||typeof ut=="object"&&ut!==null&&ut.$$typeof===Q&&Dp(ut)===$.type)?(Oe=m($,ae.props),Oe.ref=Zo(re,$,ae),Oe.return=re,Oe):(Oe=Rl(ae.type,ae.key,ae.props,null,re.mode,Oe),Oe.ref=Zo(re,$,ae),Oe.return=re,Oe)}function fe(re,$,ae,Oe){return $===null||$.tag!==4||$.stateNode.containerInfo!==ae.containerInfo||$.stateNode.implementation!==ae.implementation?($=Qu(ae,re.mode,Oe),$.return=re,$):($=m($,ae.children||[]),$.return=re,$)}function Ne(re,$,ae,Oe,ut){return $===null||$.tag!==7?($=us(ae,re.mode,Oe,ut),$.return=re,$):($=m($,ae),$.return=re,$)}function Ie(re,$,ae){if(typeof $=="string"&&$!==""||typeof $=="number")return $=Zu(""+$,re.mode,ae),$.return=re,$;if(typeof $=="object"&&$!==null){switch($.$$typeof){case z:return ae=Rl($.type,$.key,$.props,null,re.mode,ae),ae.ref=Zo(re,null,$),ae.return=re,ae;case F:return $=Qu($,re.mode,ae),$.return=re,$;case Q:var Oe=$._init;return Ie(re,Oe($._payload),ae)}if(Ce($)||oe($))return $=us($,re.mode,ae,null),$.return=re,$;rl(re,$)}return null}function be(re,$,ae,Oe){var ut=$!==null?$.key:null;if(typeof ae=="string"&&ae!==""||typeof ae=="number")return ut!==null?null:G(re,$,""+ae,Oe);if(typeof ae=="object"&&ae!==null){switch(ae.$$typeof){case z:return ae.key===ut?X(re,$,ae,Oe):null;case F:return ae.key===ut?fe(re,$,ae,Oe):null;case Q:return ut=ae._init,be(re,$,ut(ae._payload),Oe)}if(Ce(ae)||oe(ae))return ut!==null?null:Ne(re,$,ae,Oe,null);rl(re,ae)}return null}function tt(re,$,ae,Oe,ut){if(typeof Oe=="string"&&Oe!==""||typeof Oe=="number")return re=re.get(ae)||null,G($,re,""+Oe,ut);if(typeof Oe=="object"&&Oe!==null){switch(Oe.$$typeof){case z:return re=re.get(Oe.key===null?ae:Oe.key)||null,X($,re,Oe,ut);case F:return re=re.get(Oe.key===null?ae:Oe.key)||null,fe($,re,Oe,ut);case Q:var _t=Oe._init;return tt(re,$,ae,_t(Oe._payload),ut)}if(Ce(Oe)||oe(Oe))return re=re.get(ae)||null,Ne($,re,Oe,ut,null);rl($,Oe)}return null}function it(re,$,ae,Oe){for(var ut=null,_t=null,yt=$,xt=$=0,Tn=null;yt!==null&&xt<ae.length;xt++){yt.index>xt?(Tn=yt,yt=null):Tn=yt.sibling;var zt=be(re,yt,ae[xt],Oe);if(zt===null){yt===null&&(yt=Tn);break}n&&yt&&zt.alternate===null&&s(re,yt),$=x(zt,$,xt),_t===null?ut=zt:_t.sibling=zt,_t=zt,yt=Tn}if(xt===ae.length)return l(re,yt),Qt&&ns(re,xt),ut;if(yt===null){for(;xt<ae.length;xt++)yt=Ie(re,ae[xt],Oe),yt!==null&&($=x(yt,$,xt),_t===null?ut=yt:_t.sibling=yt,_t=yt);return Qt&&ns(re,xt),ut}for(yt=f(re,yt);xt<ae.length;xt++)Tn=tt(yt,re,xt,ae[xt],Oe),Tn!==null&&(n&&Tn.alternate!==null&&yt.delete(Tn.key===null?xt:Tn.key),$=x(Tn,$,xt),_t===null?ut=Tn:_t.sibling=Tn,_t=Tn);return n&&yt.forEach(function(Ir){return s(re,Ir)}),Qt&&ns(re,xt),ut}function ct(re,$,ae,Oe){var ut=oe(ae);if(typeof ut!="function")throw Error(t(150));if(ae=ut.call(ae),ae==null)throw Error(t(151));for(var _t=ut=null,yt=$,xt=$=0,Tn=null,zt=ae.next();yt!==null&&!zt.done;xt++,zt=ae.next()){yt.index>xt?(Tn=yt,yt=null):Tn=yt.sibling;var Ir=be(re,yt,zt.value,Oe);if(Ir===null){yt===null&&(yt=Tn);break}n&&yt&&Ir.alternate===null&&s(re,yt),$=x(Ir,$,xt),_t===null?ut=Ir:_t.sibling=Ir,_t=Ir,yt=Tn}if(zt.done)return l(re,yt),Qt&&ns(re,xt),ut;if(yt===null){for(;!zt.done;xt++,zt=ae.next())zt=Ie(re,zt.value,Oe),zt!==null&&($=x(zt,$,xt),_t===null?ut=zt:_t.sibling=zt,_t=zt);return Qt&&ns(re,xt),ut}for(yt=f(re,yt);!zt.done;xt++,zt=ae.next())zt=tt(yt,re,xt,zt.value,Oe),zt!==null&&(n&&zt.alternate!==null&&yt.delete(zt.key===null?xt:zt.key),$=x(zt,$,xt),_t===null?ut=zt:_t.sibling=zt,_t=zt);return n&&yt.forEach(function(Jy){return s(re,Jy)}),Qt&&ns(re,xt),ut}function un(re,$,ae,Oe){if(typeof ae=="object"&&ae!==null&&ae.type===I&&ae.key===null&&(ae=ae.props.children),typeof ae=="object"&&ae!==null){switch(ae.$$typeof){case z:e:{for(var ut=ae.key,_t=$;_t!==null;){if(_t.key===ut){if(ut=ae.type,ut===I){if(_t.tag===7){l(re,_t.sibling),$=m(_t,ae.props.children),$.return=re,re=$;break e}}else if(_t.elementType===ut||typeof ut=="object"&&ut!==null&&ut.$$typeof===Q&&Dp(ut)===_t.type){l(re,_t.sibling),$=m(_t,ae.props),$.ref=Zo(re,_t,ae),$.return=re,re=$;break e}l(re,_t);break}else s(re,_t);_t=_t.sibling}ae.type===I?($=us(ae.props.children,re.mode,Oe,ae.key),$.return=re,re=$):(Oe=Rl(ae.type,ae.key,ae.props,null,re.mode,Oe),Oe.ref=Zo(re,$,ae),Oe.return=re,re=Oe)}return R(re);case F:e:{for(_t=ae.key;$!==null;){if($.key===_t)if($.tag===4&&$.stateNode.containerInfo===ae.containerInfo&&$.stateNode.implementation===ae.implementation){l(re,$.sibling),$=m($,ae.children||[]),$.return=re,re=$;break e}else{l(re,$);break}else s(re,$);$=$.sibling}$=Qu(ae,re.mode,Oe),$.return=re,re=$}return R(re);case Q:return _t=ae._init,un(re,$,_t(ae._payload),Oe)}if(Ce(ae))return it(re,$,ae,Oe);if(oe(ae))return ct(re,$,ae,Oe);rl(re,ae)}return typeof ae=="string"&&ae!==""||typeof ae=="number"?(ae=""+ae,$!==null&&$.tag===6?(l(re,$.sibling),$=m($,ae),$.return=re,re=$):(l(re,$),$=Zu(ae,re.mode,Oe),$.return=re,re=$),R(re)):l(re,$)}return un}var js=Up(!0),Fp=Up(!1),sl=Mr(null),ol=null,Xs=null,lu=null;function cu(){lu=Xs=ol=null}function uu(n){var s=sl.current;Jt(sl),n._currentValue=s}function fu(n,s,l){for(;n!==null;){var f=n.alternate;if((n.childLanes&s)!==s?(n.childLanes|=s,f!==null&&(f.childLanes|=s)):f!==null&&(f.childLanes&s)!==s&&(f.childLanes|=s),n===l)break;n=n.return}}function qs(n,s){ol=n,lu=Xs=null,n=n.dependencies,n!==null&&n.firstContext!==null&&((n.lanes&s)!==0&&(Qn=!0),n.firstContext=null)}function yi(n){var s=n._currentValue;if(lu!==n)if(n={context:n,memoizedValue:s,next:null},Xs===null){if(ol===null)throw Error(t(308));Xs=n,ol.dependencies={lanes:0,firstContext:n}}else Xs=Xs.next=n;return s}var is=null;function du(n){is===null?is=[n]:is.push(n)}function Op(n,s,l,f){var m=s.interleaved;return m===null?(l.next=l,du(s)):(l.next=m.next,m.next=l),s.interleaved=l,Zi(n,f)}function Zi(n,s){n.lanes|=s;var l=n.alternate;for(l!==null&&(l.lanes|=s),l=n,n=n.return;n!==null;)n.childLanes|=s,l=n.alternate,l!==null&&(l.childLanes|=s),l=n,n=n.return;return l.tag===3?l.stateNode:null}var Tr=!1;function hu(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function kp(n,s){n=n.updateQueue,s.updateQueue===n&&(s.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function Qi(n,s){return{eventTime:n,lane:s,tag:0,payload:null,callback:null,next:null}}function Cr(n,s,l){var f=n.updateQueue;if(f===null)return null;if(f=f.shared,(kt&2)!==0){var m=f.pending;return m===null?s.next=s:(s.next=m.next,m.next=s),f.pending=s,Zi(n,l)}return m=f.interleaved,m===null?(s.next=s,du(f)):(s.next=m.next,m.next=s),f.interleaved=s,Zi(n,l)}function al(n,s,l){if(s=s.updateQueue,s!==null&&(s=s.shared,(l&4194240)!==0)){var f=s.lanes;f&=n.pendingLanes,l|=f,s.lanes=l,Yt(n,l)}}function Bp(n,s){var l=n.updateQueue,f=n.alternate;if(f!==null&&(f=f.updateQueue,l===f)){var m=null,x=null;if(l=l.firstBaseUpdate,l!==null){do{var R={eventTime:l.eventTime,lane:l.lane,tag:l.tag,payload:l.payload,callback:l.callback,next:null};x===null?m=x=R:x=x.next=R,l=l.next}while(l!==null);x===null?m=x=s:x=x.next=s}else m=x=s;l={baseState:f.baseState,firstBaseUpdate:m,lastBaseUpdate:x,shared:f.shared,effects:f.effects},n.updateQueue=l;return}n=l.lastBaseUpdate,n===null?l.firstBaseUpdate=s:n.next=s,l.lastBaseUpdate=s}function ll(n,s,l,f){var m=n.updateQueue;Tr=!1;var x=m.firstBaseUpdate,R=m.lastBaseUpdate,G=m.shared.pending;if(G!==null){m.shared.pending=null;var X=G,fe=X.next;X.next=null,R===null?x=fe:R.next=fe,R=X;var Ne=n.alternate;Ne!==null&&(Ne=Ne.updateQueue,G=Ne.lastBaseUpdate,G!==R&&(G===null?Ne.firstBaseUpdate=fe:G.next=fe,Ne.lastBaseUpdate=X))}if(x!==null){var Ie=m.baseState;R=0,Ne=fe=X=null,G=x;do{var be=G.lane,tt=G.eventTime;if((f&be)===be){Ne!==null&&(Ne=Ne.next={eventTime:tt,lane:0,tag:G.tag,payload:G.payload,callback:G.callback,next:null});e:{var it=n,ct=G;switch(be=s,tt=l,ct.tag){case 1:if(it=ct.payload,typeof it=="function"){Ie=it.call(tt,Ie,be);break e}Ie=it;break e;case 3:it.flags=it.flags&-65537|128;case 0:if(it=ct.payload,be=typeof it=="function"?it.call(tt,Ie,be):it,be==null)break e;Ie=te({},Ie,be);break e;case 2:Tr=!0}}G.callback!==null&&G.lane!==0&&(n.flags|=64,be=m.effects,be===null?m.effects=[G]:be.push(G))}else tt={eventTime:tt,lane:be,tag:G.tag,payload:G.payload,callback:G.callback,next:null},Ne===null?(fe=Ne=tt,X=Ie):Ne=Ne.next=tt,R|=be;if(G=G.next,G===null){if(G=m.shared.pending,G===null)break;be=G,G=be.next,be.next=null,m.lastBaseUpdate=be,m.shared.pending=null}}while(!0);if(Ne===null&&(X=Ie),m.baseState=X,m.firstBaseUpdate=fe,m.lastBaseUpdate=Ne,s=m.shared.interleaved,s!==null){m=s;do R|=m.lane,m=m.next;while(m!==s)}else x===null&&(m.shared.lanes=0);os|=R,n.lanes=R,n.memoizedState=Ie}}function zp(n,s,l){if(n=s.effects,s.effects=null,n!==null)for(s=0;s<n.length;s++){var f=n[s],m=f.callback;if(m!==null){if(f.callback=null,f=l,typeof m!="function")throw Error(t(191,m));m.call(f)}}}var Qo={},Vi=Mr(Qo),ea=Mr(Qo),ta=Mr(Qo);function rs(n){if(n===Qo)throw Error(t(174));return n}function pu(n,s){switch($t(ta,s),$t(ea,n),$t(Vi,Qo),n=s.nodeType,n){case 9:case 11:s=(s=s.documentElement)?s.namespaceURI:Ye(null,"");break;default:n=n===8?s.parentNode:s,s=n.namespaceURI||null,n=n.tagName,s=Ye(s,n)}Jt(Vi),$t(Vi,s)}function Ys(){Jt(Vi),Jt(ea),Jt(ta)}function Vp(n){rs(ta.current);var s=rs(Vi.current),l=Ye(s,n.type);s!==l&&($t(ea,n),$t(Vi,l))}function mu(n){ea.current===n&&(Jt(Vi),Jt(ea))}var en=Mr(0);function cl(n){for(var s=n;s!==null;){if(s.tag===13){var l=s.memoizedState;if(l!==null&&(l=l.dehydrated,l===null||l.data==="$?"||l.data==="$!"))return s}else if(s.tag===19&&s.memoizedProps.revealOrder!==void 0){if((s.flags&128)!==0)return s}else if(s.child!==null){s.child.return=s,s=s.child;continue}if(s===n)break;for(;s.sibling===null;){if(s.return===null||s.return===n)return null;s=s.return}s.sibling.return=s.return,s=s.sibling}return null}var gu=[];function vu(){for(var n=0;n<gu.length;n++)gu[n]._workInProgressVersionPrimary=null;gu.length=0}var ul=C.ReactCurrentDispatcher,_u=C.ReactCurrentBatchConfig,ss=0,tn=null,_n=null,En=null,fl=!1,na=!1,ia=0,yy=0;function Un(){throw Error(t(321))}function yu(n,s){if(s===null)return!1;for(var l=0;l<s.length&&l<n.length;l++)if(!Ti(n[l],s[l]))return!1;return!0}function xu(n,s,l,f,m,x){if(ss=x,tn=s,s.memoizedState=null,s.updateQueue=null,s.lanes=0,ul.current=n===null||n.memoizedState===null?Ey:wy,n=l(f,m),na){x=0;do{if(na=!1,ia=0,25<=x)throw Error(t(301));x+=1,En=_n=null,s.updateQueue=null,ul.current=Ty,n=l(f,m)}while(na)}if(ul.current=pl,s=_n!==null&&_n.next!==null,ss=0,En=_n=tn=null,fl=!1,s)throw Error(t(300));return n}function Su(){var n=ia!==0;return ia=0,n}function Hi(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return En===null?tn.memoizedState=En=n:En=En.next=n,En}function xi(){if(_n===null){var n=tn.alternate;n=n!==null?n.memoizedState:null}else n=_n.next;var s=En===null?tn.memoizedState:En.next;if(s!==null)En=s,_n=n;else{if(n===null)throw Error(t(310));_n=n,n={memoizedState:_n.memoizedState,baseState:_n.baseState,baseQueue:_n.baseQueue,queue:_n.queue,next:null},En===null?tn.memoizedState=En=n:En=En.next=n}return En}function ra(n,s){return typeof s=="function"?s(n):s}function Mu(n){var s=xi(),l=s.queue;if(l===null)throw Error(t(311));l.lastRenderedReducer=n;var f=_n,m=f.baseQueue,x=l.pending;if(x!==null){if(m!==null){var R=m.next;m.next=x.next,x.next=R}f.baseQueue=m=x,l.pending=null}if(m!==null){x=m.next,f=f.baseState;var G=R=null,X=null,fe=x;do{var Ne=fe.lane;if((ss&Ne)===Ne)X!==null&&(X=X.next={lane:0,action:fe.action,hasEagerState:fe.hasEagerState,eagerState:fe.eagerState,next:null}),f=fe.hasEagerState?fe.eagerState:n(f,fe.action);else{var Ie={lane:Ne,action:fe.action,hasEagerState:fe.hasEagerState,eagerState:fe.eagerState,next:null};X===null?(G=X=Ie,R=f):X=X.next=Ie,tn.lanes|=Ne,os|=Ne}fe=fe.next}while(fe!==null&&fe!==x);X===null?R=f:X.next=G,Ti(f,s.memoizedState)||(Qn=!0),s.memoizedState=f,s.baseState=R,s.baseQueue=X,l.lastRenderedState=f}if(n=l.interleaved,n!==null){m=n;do x=m.lane,tn.lanes|=x,os|=x,m=m.next;while(m!==n)}else m===null&&(l.lanes=0);return[s.memoizedState,l.dispatch]}function Eu(n){var s=xi(),l=s.queue;if(l===null)throw Error(t(311));l.lastRenderedReducer=n;var f=l.dispatch,m=l.pending,x=s.memoizedState;if(m!==null){l.pending=null;var R=m=m.next;do x=n(x,R.action),R=R.next;while(R!==m);Ti(x,s.memoizedState)||(Qn=!0),s.memoizedState=x,s.baseQueue===null&&(s.baseState=x),l.lastRenderedState=x}return[x,f]}function Hp(){}function Gp(n,s){var l=tn,f=xi(),m=s(),x=!Ti(f.memoizedState,m);if(x&&(f.memoizedState=m,Qn=!0),f=f.queue,wu(Xp.bind(null,l,f,n),[n]),f.getSnapshot!==s||x||En!==null&&En.memoizedState.tag&1){if(l.flags|=2048,sa(9,jp.bind(null,l,f,m,s),void 0,null),wn===null)throw Error(t(349));(ss&30)!==0||Wp(l,s,m)}return m}function Wp(n,s,l){n.flags|=16384,n={getSnapshot:s,value:l},s=tn.updateQueue,s===null?(s={lastEffect:null,stores:null},tn.updateQueue=s,s.stores=[n]):(l=s.stores,l===null?s.stores=[n]:l.push(n))}function jp(n,s,l,f){s.value=l,s.getSnapshot=f,qp(s)&&Yp(n)}function Xp(n,s,l){return l(function(){qp(s)&&Yp(n)})}function qp(n){var s=n.getSnapshot;n=n.value;try{var l=s();return!Ti(n,l)}catch{return!0}}function Yp(n){var s=Zi(n,1);s!==null&&Pi(s,n,1,-1)}function $p(n){var s=Hi();return typeof n=="function"&&(n=n()),s.memoizedState=s.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:ra,lastRenderedState:n},s.queue=n,n=n.dispatch=My.bind(null,tn,n),[s.memoizedState,n]}function sa(n,s,l,f){return n={tag:n,create:s,destroy:l,deps:f,next:null},s=tn.updateQueue,s===null?(s={lastEffect:null,stores:null},tn.updateQueue=s,s.lastEffect=n.next=n):(l=s.lastEffect,l===null?s.lastEffect=n.next=n:(f=l.next,l.next=n,n.next=f,s.lastEffect=n)),n}function Kp(){return xi().memoizedState}function dl(n,s,l,f){var m=Hi();tn.flags|=n,m.memoizedState=sa(1|s,l,void 0,f===void 0?null:f)}function hl(n,s,l,f){var m=xi();f=f===void 0?null:f;var x=void 0;if(_n!==null){var R=_n.memoizedState;if(x=R.destroy,f!==null&&yu(f,R.deps)){m.memoizedState=sa(s,l,x,f);return}}tn.flags|=n,m.memoizedState=sa(1|s,l,x,f)}function Jp(n,s){return dl(8390656,8,n,s)}function wu(n,s){return hl(2048,8,n,s)}function Zp(n,s){return hl(4,2,n,s)}function Qp(n,s){return hl(4,4,n,s)}function em(n,s){if(typeof s=="function")return n=n(),s(n),function(){s(null)};if(s!=null)return n=n(),s.current=n,function(){s.current=null}}function tm(n,s,l){return l=l!=null?l.concat([n]):null,hl(4,4,em.bind(null,s,n),l)}function Tu(){}function nm(n,s){var l=xi();s=s===void 0?null:s;var f=l.memoizedState;return f!==null&&s!==null&&yu(s,f[1])?f[0]:(l.memoizedState=[n,s],n)}function im(n,s){var l=xi();s=s===void 0?null:s;var f=l.memoizedState;return f!==null&&s!==null&&yu(s,f[1])?f[0]:(n=n(),l.memoizedState=[n,s],n)}function rm(n,s,l){return(ss&21)===0?(n.baseState&&(n.baseState=!1,Qn=!0),n.memoizedState=l):(Ti(l,s)||(l=Ht(),tn.lanes|=l,os|=l,n.baseState=!0),s)}function xy(n,s){var l=Ot;Ot=l!==0&&4>l?l:4,n(!0);var f=_u.transition;_u.transition={};try{n(!1),s()}finally{Ot=l,_u.transition=f}}function sm(){return xi().memoizedState}function Sy(n,s,l){var f=Pr(n);if(l={lane:f,action:l,hasEagerState:!1,eagerState:null,next:null},om(n))am(s,l);else if(l=Op(n,s,l,f),l!==null){var m=Wn();Pi(l,n,f,m),lm(l,s,f)}}function My(n,s,l){var f=Pr(n),m={lane:f,action:l,hasEagerState:!1,eagerState:null,next:null};if(om(n))am(s,m);else{var x=n.alternate;if(n.lanes===0&&(x===null||x.lanes===0)&&(x=s.lastRenderedReducer,x!==null))try{var R=s.lastRenderedState,G=x(R,l);if(m.hasEagerState=!0,m.eagerState=G,Ti(G,R)){var X=s.interleaved;X===null?(m.next=m,du(s)):(m.next=X.next,X.next=m),s.interleaved=m;return}}catch{}finally{}l=Op(n,s,m,f),l!==null&&(m=Wn(),Pi(l,n,f,m),lm(l,s,f))}}function om(n){var s=n.alternate;return n===tn||s!==null&&s===tn}function am(n,s){na=fl=!0;var l=n.pending;l===null?s.next=s:(s.next=l.next,l.next=s),n.pending=s}function lm(n,s,l){if((l&4194240)!==0){var f=s.lanes;f&=n.pendingLanes,l|=f,s.lanes=l,Yt(n,l)}}var pl={readContext:yi,useCallback:Un,useContext:Un,useEffect:Un,useImperativeHandle:Un,useInsertionEffect:Un,useLayoutEffect:Un,useMemo:Un,useReducer:Un,useRef:Un,useState:Un,useDebugValue:Un,useDeferredValue:Un,useTransition:Un,useMutableSource:Un,useSyncExternalStore:Un,useId:Un,unstable_isNewReconciler:!1},Ey={readContext:yi,useCallback:function(n,s){return Hi().memoizedState=[n,s===void 0?null:s],n},useContext:yi,useEffect:Jp,useImperativeHandle:function(n,s,l){return l=l!=null?l.concat([n]):null,dl(4194308,4,em.bind(null,s,n),l)},useLayoutEffect:function(n,s){return dl(4194308,4,n,s)},useInsertionEffect:function(n,s){return dl(4,2,n,s)},useMemo:function(n,s){var l=Hi();return s=s===void 0?null:s,n=n(),l.memoizedState=[n,s],n},useReducer:function(n,s,l){var f=Hi();return s=l!==void 0?l(s):s,f.memoizedState=f.baseState=s,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:s},f.queue=n,n=n.dispatch=Sy.bind(null,tn,n),[f.memoizedState,n]},useRef:function(n){var s=Hi();return n={current:n},s.memoizedState=n},useState:$p,useDebugValue:Tu,useDeferredValue:function(n){return Hi().memoizedState=n},useTransition:function(){var n=$p(!1),s=n[0];return n=xy.bind(null,n[1]),Hi().memoizedState=n,[s,n]},useMutableSource:function(){},useSyncExternalStore:function(n,s,l){var f=tn,m=Hi();if(Qt){if(l===void 0)throw Error(t(407));l=l()}else{if(l=s(),wn===null)throw Error(t(349));(ss&30)!==0||Wp(f,s,l)}m.memoizedState=l;var x={value:l,getSnapshot:s};return m.queue=x,Jp(Xp.bind(null,f,x,n),[n]),f.flags|=2048,sa(9,jp.bind(null,f,x,l,s),void 0,null),l},useId:function(){var n=Hi(),s=wn.identifierPrefix;if(Qt){var l=Ji,f=Ki;l=(f&~(1<<32-Xe(f)-1)).toString(32)+l,s=":"+s+"R"+l,l=ia++,0<l&&(s+="H"+l.toString(32)),s+=":"}else l=yy++,s=":"+s+"r"+l.toString(32)+":";return n.memoizedState=s},unstable_isNewReconciler:!1},wy={readContext:yi,useCallback:nm,useContext:yi,useEffect:wu,useImperativeHandle:tm,useInsertionEffect:Zp,useLayoutEffect:Qp,useMemo:im,useReducer:Mu,useRef:Kp,useState:function(){return Mu(ra)},useDebugValue:Tu,useDeferredValue:function(n){var s=xi();return rm(s,_n.memoizedState,n)},useTransition:function(){var n=Mu(ra)[0],s=xi().memoizedState;return[n,s]},useMutableSource:Hp,useSyncExternalStore:Gp,useId:sm,unstable_isNewReconciler:!1},Ty={readContext:yi,useCallback:nm,useContext:yi,useEffect:wu,useImperativeHandle:tm,useInsertionEffect:Zp,useLayoutEffect:Qp,useMemo:im,useReducer:Eu,useRef:Kp,useState:function(){return Eu(ra)},useDebugValue:Tu,useDeferredValue:function(n){var s=xi();return _n===null?s.memoizedState=n:rm(s,_n.memoizedState,n)},useTransition:function(){var n=Eu(ra)[0],s=xi().memoizedState;return[n,s]},useMutableSource:Hp,useSyncExternalStore:Gp,useId:sm,unstable_isNewReconciler:!1};function Ai(n,s){if(n&&n.defaultProps){s=te({},s),n=n.defaultProps;for(var l in n)s[l]===void 0&&(s[l]=n[l]);return s}return s}function Cu(n,s,l,f){s=n.memoizedState,l=l(f,s),l=l==null?s:te({},s,l),n.memoizedState=l,n.lanes===0&&(n.updateQueue.baseState=l)}var ml={isMounted:function(n){return(n=n._reactInternals)?Mt(n)===n:!1},enqueueSetState:function(n,s,l){n=n._reactInternals;var f=Wn(),m=Pr(n),x=Qi(f,m);x.payload=s,l!=null&&(x.callback=l),s=Cr(n,x,m),s!==null&&(Pi(s,n,m,f),al(s,n,m))},enqueueReplaceState:function(n,s,l){n=n._reactInternals;var f=Wn(),m=Pr(n),x=Qi(f,m);x.tag=1,x.payload=s,l!=null&&(x.callback=l),s=Cr(n,x,m),s!==null&&(Pi(s,n,m,f),al(s,n,m))},enqueueForceUpdate:function(n,s){n=n._reactInternals;var l=Wn(),f=Pr(n),m=Qi(l,f);m.tag=2,s!=null&&(m.callback=s),s=Cr(n,m,f),s!==null&&(Pi(s,n,f,l),al(s,n,f))}};function cm(n,s,l,f,m,x,R){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(f,x,R):s.prototype&&s.prototype.isPureReactComponent?!jo(l,f)||!jo(m,x):!0}function um(n,s,l){var f=!1,m=Er,x=s.contextType;return typeof x=="object"&&x!==null?x=yi(x):(m=Zn(s)?es:Dn.current,f=s.contextTypes,x=(f=f!=null)?Vs(n,m):Er),s=new s(l,x),n.memoizedState=s.state!==null&&s.state!==void 0?s.state:null,s.updater=ml,n.stateNode=s,s._reactInternals=n,f&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=m,n.__reactInternalMemoizedMaskedChildContext=x),s}function fm(n,s,l,f){n=s.state,typeof s.componentWillReceiveProps=="function"&&s.componentWillReceiveProps(l,f),typeof s.UNSAFE_componentWillReceiveProps=="function"&&s.UNSAFE_componentWillReceiveProps(l,f),s.state!==n&&ml.enqueueReplaceState(s,s.state,null)}function Au(n,s,l,f){var m=n.stateNode;m.props=l,m.state=n.memoizedState,m.refs={},hu(n);var x=s.contextType;typeof x=="object"&&x!==null?m.context=yi(x):(x=Zn(s)?es:Dn.current,m.context=Vs(n,x)),m.state=n.memoizedState,x=s.getDerivedStateFromProps,typeof x=="function"&&(Cu(n,s,x,l),m.state=n.memoizedState),typeof s.getDerivedStateFromProps=="function"||typeof m.getSnapshotBeforeUpdate=="function"||typeof m.UNSAFE_componentWillMount!="function"&&typeof m.componentWillMount!="function"||(s=m.state,typeof m.componentWillMount=="function"&&m.componentWillMount(),typeof m.UNSAFE_componentWillMount=="function"&&m.UNSAFE_componentWillMount(),s!==m.state&&ml.enqueueReplaceState(m,m.state,null),ll(n,l,m,f),m.state=n.memoizedState),typeof m.componentDidMount=="function"&&(n.flags|=4194308)}function $s(n,s){try{var l="",f=s;do l+=ye(f),f=f.return;while(f);var m=l}catch(x){m=`
Error generating stack: `+x.message+`
`+x.stack}return{value:n,source:s,stack:m,digest:null}}function Ru(n,s,l){return{value:n,source:null,stack:l??null,digest:s??null}}function bu(n,s){try{console.error(s.value)}catch(l){setTimeout(function(){throw l})}}var Cy=typeof WeakMap=="function"?WeakMap:Map;function dm(n,s,l){l=Qi(-1,l),l.tag=3,l.payload={element:null};var f=s.value;return l.callback=function(){Ml||(Ml=!0,Wu=f),bu(n,s)},l}function hm(n,s,l){l=Qi(-1,l),l.tag=3;var f=n.type.getDerivedStateFromError;if(typeof f=="function"){var m=s.value;l.payload=function(){return f(m)},l.callback=function(){bu(n,s)}}var x=n.stateNode;return x!==null&&typeof x.componentDidCatch=="function"&&(l.callback=function(){bu(n,s),typeof f!="function"&&(Rr===null?Rr=new Set([this]):Rr.add(this));var R=s.stack;this.componentDidCatch(s.value,{componentStack:R!==null?R:""})}),l}function pm(n,s,l){var f=n.pingCache;if(f===null){f=n.pingCache=new Cy;var m=new Set;f.set(s,m)}else m=f.get(s),m===void 0&&(m=new Set,f.set(s,m));m.has(l)||(m.add(l),n=zy.bind(null,n,s,l),s.then(n,n))}function mm(n){do{var s;if((s=n.tag===13)&&(s=n.memoizedState,s=s!==null?s.dehydrated!==null:!0),s)return n;n=n.return}while(n!==null);return null}function gm(n,s,l,f,m){return(n.mode&1)===0?(n===s?n.flags|=65536:(n.flags|=128,l.flags|=131072,l.flags&=-52805,l.tag===1&&(l.alternate===null?l.tag=17:(s=Qi(-1,1),s.tag=2,Cr(l,s,1))),l.lanes|=1),n):(n.flags|=65536,n.lanes=m,n)}var Ay=C.ReactCurrentOwner,Qn=!1;function Gn(n,s,l,f){s.child=n===null?Fp(s,null,l,f):js(s,n.child,l,f)}function vm(n,s,l,f,m){l=l.render;var x=s.ref;return qs(s,m),f=xu(n,s,l,f,x,m),l=Su(),n!==null&&!Qn?(s.updateQueue=n.updateQueue,s.flags&=-2053,n.lanes&=~m,er(n,s,m)):(Qt&&l&&iu(s),s.flags|=1,Gn(n,s,f,m),s.child)}function _m(n,s,l,f,m){if(n===null){var x=l.type;return typeof x=="function"&&!Ju(x)&&x.defaultProps===void 0&&l.compare===null&&l.defaultProps===void 0?(s.tag=15,s.type=x,ym(n,s,x,f,m)):(n=Rl(l.type,null,f,s,s.mode,m),n.ref=s.ref,n.return=s,s.child=n)}if(x=n.child,(n.lanes&m)===0){var R=x.memoizedProps;if(l=l.compare,l=l!==null?l:jo,l(R,f)&&n.ref===s.ref)return er(n,s,m)}return s.flags|=1,n=Lr(x,f),n.ref=s.ref,n.return=s,s.child=n}function ym(n,s,l,f,m){if(n!==null){var x=n.memoizedProps;if(jo(x,f)&&n.ref===s.ref)if(Qn=!1,s.pendingProps=f=x,(n.lanes&m)!==0)(n.flags&131072)!==0&&(Qn=!0);else return s.lanes=n.lanes,er(n,s,m)}return Pu(n,s,l,f,m)}function xm(n,s,l){var f=s.pendingProps,m=f.children,x=n!==null?n.memoizedState:null;if(f.mode==="hidden")if((s.mode&1)===0)s.memoizedState={baseLanes:0,cachePool:null,transitions:null},$t(Js,ci),ci|=l;else{if((l&1073741824)===0)return n=x!==null?x.baseLanes|l:l,s.lanes=s.childLanes=1073741824,s.memoizedState={baseLanes:n,cachePool:null,transitions:null},s.updateQueue=null,$t(Js,ci),ci|=n,null;s.memoizedState={baseLanes:0,cachePool:null,transitions:null},f=x!==null?x.baseLanes:l,$t(Js,ci),ci|=f}else x!==null?(f=x.baseLanes|l,s.memoizedState=null):f=l,$t(Js,ci),ci|=f;return Gn(n,s,m,l),s.child}function Sm(n,s){var l=s.ref;(n===null&&l!==null||n!==null&&n.ref!==l)&&(s.flags|=512,s.flags|=2097152)}function Pu(n,s,l,f,m){var x=Zn(l)?es:Dn.current;return x=Vs(s,x),qs(s,m),l=xu(n,s,l,f,x,m),f=Su(),n!==null&&!Qn?(s.updateQueue=n.updateQueue,s.flags&=-2053,n.lanes&=~m,er(n,s,m)):(Qt&&f&&iu(s),s.flags|=1,Gn(n,s,l,m),s.child)}function Mm(n,s,l,f,m){if(Zn(l)){var x=!0;Qa(s)}else x=!1;if(qs(s,m),s.stateNode===null)vl(n,s),um(s,l,f),Au(s,l,f,m),f=!0;else if(n===null){var R=s.stateNode,G=s.memoizedProps;R.props=G;var X=R.context,fe=l.contextType;typeof fe=="object"&&fe!==null?fe=yi(fe):(fe=Zn(l)?es:Dn.current,fe=Vs(s,fe));var Ne=l.getDerivedStateFromProps,Ie=typeof Ne=="function"||typeof R.getSnapshotBeforeUpdate=="function";Ie||typeof R.UNSAFE_componentWillReceiveProps!="function"&&typeof R.componentWillReceiveProps!="function"||(G!==f||X!==fe)&&fm(s,R,f,fe),Tr=!1;var be=s.memoizedState;R.state=be,ll(s,f,R,m),X=s.memoizedState,G!==f||be!==X||Jn.current||Tr?(typeof Ne=="function"&&(Cu(s,l,Ne,f),X=s.memoizedState),(G=Tr||cm(s,l,G,f,be,X,fe))?(Ie||typeof R.UNSAFE_componentWillMount!="function"&&typeof R.componentWillMount!="function"||(typeof R.componentWillMount=="function"&&R.componentWillMount(),typeof R.UNSAFE_componentWillMount=="function"&&R.UNSAFE_componentWillMount()),typeof R.componentDidMount=="function"&&(s.flags|=4194308)):(typeof R.componentDidMount=="function"&&(s.flags|=4194308),s.memoizedProps=f,s.memoizedState=X),R.props=f,R.state=X,R.context=fe,f=G):(typeof R.componentDidMount=="function"&&(s.flags|=4194308),f=!1)}else{R=s.stateNode,kp(n,s),G=s.memoizedProps,fe=s.type===s.elementType?G:Ai(s.type,G),R.props=fe,Ie=s.pendingProps,be=R.context,X=l.contextType,typeof X=="object"&&X!==null?X=yi(X):(X=Zn(l)?es:Dn.current,X=Vs(s,X));var tt=l.getDerivedStateFromProps;(Ne=typeof tt=="function"||typeof R.getSnapshotBeforeUpdate=="function")||typeof R.UNSAFE_componentWillReceiveProps!="function"&&typeof R.componentWillReceiveProps!="function"||(G!==Ie||be!==X)&&fm(s,R,f,X),Tr=!1,be=s.memoizedState,R.state=be,ll(s,f,R,m);var it=s.memoizedState;G!==Ie||be!==it||Jn.current||Tr?(typeof tt=="function"&&(Cu(s,l,tt,f),it=s.memoizedState),(fe=Tr||cm(s,l,fe,f,be,it,X)||!1)?(Ne||typeof R.UNSAFE_componentWillUpdate!="function"&&typeof R.componentWillUpdate!="function"||(typeof R.componentWillUpdate=="function"&&R.componentWillUpdate(f,it,X),typeof R.UNSAFE_componentWillUpdate=="function"&&R.UNSAFE_componentWillUpdate(f,it,X)),typeof R.componentDidUpdate=="function"&&(s.flags|=4),typeof R.getSnapshotBeforeUpdate=="function"&&(s.flags|=1024)):(typeof R.componentDidUpdate!="function"||G===n.memoizedProps&&be===n.memoizedState||(s.flags|=4),typeof R.getSnapshotBeforeUpdate!="function"||G===n.memoizedProps&&be===n.memoizedState||(s.flags|=1024),s.memoizedProps=f,s.memoizedState=it),R.props=f,R.state=it,R.context=X,f=fe):(typeof R.componentDidUpdate!="function"||G===n.memoizedProps&&be===n.memoizedState||(s.flags|=4),typeof R.getSnapshotBeforeUpdate!="function"||G===n.memoizedProps&&be===n.memoizedState||(s.flags|=1024),f=!1)}return Nu(n,s,l,f,x,m)}function Nu(n,s,l,f,m,x){Sm(n,s);var R=(s.flags&128)!==0;if(!f&&!R)return m&&Ap(s,l,!1),er(n,s,x);f=s.stateNode,Ay.current=s;var G=R&&typeof l.getDerivedStateFromError!="function"?null:f.render();return s.flags|=1,n!==null&&R?(s.child=js(s,n.child,null,x),s.child=js(s,null,G,x)):Gn(n,s,G,x),s.memoizedState=f.state,m&&Ap(s,l,!0),s.child}function Em(n){var s=n.stateNode;s.pendingContext?Tp(n,s.pendingContext,s.pendingContext!==s.context):s.context&&Tp(n,s.context,!1),pu(n,s.containerInfo)}function wm(n,s,l,f,m){return Ws(),au(m),s.flags|=256,Gn(n,s,l,f),s.child}var Lu={dehydrated:null,treeContext:null,retryLane:0};function Iu(n){return{baseLanes:n,cachePool:null,transitions:null}}function Tm(n,s,l){var f=s.pendingProps,m=en.current,x=!1,R=(s.flags&128)!==0,G;if((G=R)||(G=n!==null&&n.memoizedState===null?!1:(m&2)!==0),G?(x=!0,s.flags&=-129):(n===null||n.memoizedState!==null)&&(m|=1),$t(en,m&1),n===null)return ou(s),n=s.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?((s.mode&1)===0?s.lanes=1:n.data==="$!"?s.lanes=8:s.lanes=1073741824,null):(R=f.children,n=f.fallback,x?(f=s.mode,x=s.child,R={mode:"hidden",children:R},(f&1)===0&&x!==null?(x.childLanes=0,x.pendingProps=R):x=bl(R,f,0,null),n=us(n,f,l,null),x.return=s,n.return=s,x.sibling=n,s.child=x,s.child.memoizedState=Iu(l),s.memoizedState=Lu,n):Du(s,R));if(m=n.memoizedState,m!==null&&(G=m.dehydrated,G!==null))return Ry(n,s,R,f,G,m,l);if(x){x=f.fallback,R=s.mode,m=n.child,G=m.sibling;var X={mode:"hidden",children:f.children};return(R&1)===0&&s.child!==m?(f=s.child,f.childLanes=0,f.pendingProps=X,s.deletions=null):(f=Lr(m,X),f.subtreeFlags=m.subtreeFlags&14680064),G!==null?x=Lr(G,x):(x=us(x,R,l,null),x.flags|=2),x.return=s,f.return=s,f.sibling=x,s.child=f,f=x,x=s.child,R=n.child.memoizedState,R=R===null?Iu(l):{baseLanes:R.baseLanes|l,cachePool:null,transitions:R.transitions},x.memoizedState=R,x.childLanes=n.childLanes&~l,s.memoizedState=Lu,f}return x=n.child,n=x.sibling,f=Lr(x,{mode:"visible",children:f.children}),(s.mode&1)===0&&(f.lanes=l),f.return=s,f.sibling=null,n!==null&&(l=s.deletions,l===null?(s.deletions=[n],s.flags|=16):l.push(n)),s.child=f,s.memoizedState=null,f}function Du(n,s){return s=bl({mode:"visible",children:s},n.mode,0,null),s.return=n,n.child=s}function gl(n,s,l,f){return f!==null&&au(f),js(s,n.child,null,l),n=Du(s,s.pendingProps.children),n.flags|=2,s.memoizedState=null,n}function Ry(n,s,l,f,m,x,R){if(l)return s.flags&256?(s.flags&=-257,f=Ru(Error(t(422))),gl(n,s,R,f)):s.memoizedState!==null?(s.child=n.child,s.flags|=128,null):(x=f.fallback,m=s.mode,f=bl({mode:"visible",children:f.children},m,0,null),x=us(x,m,R,null),x.flags|=2,f.return=s,x.return=s,f.sibling=x,s.child=f,(s.mode&1)!==0&&js(s,n.child,null,R),s.child.memoizedState=Iu(R),s.memoizedState=Lu,x);if((s.mode&1)===0)return gl(n,s,R,null);if(m.data==="$!"){if(f=m.nextSibling&&m.nextSibling.dataset,f)var G=f.dgst;return f=G,x=Error(t(419)),f=Ru(x,f,void 0),gl(n,s,R,f)}if(G=(R&n.childLanes)!==0,Qn||G){if(f=wn,f!==null){switch(R&-R){case 4:m=2;break;case 16:m=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:m=32;break;case 536870912:m=268435456;break;default:m=0}m=(m&(f.suspendedLanes|R))!==0?0:m,m!==0&&m!==x.retryLane&&(x.retryLane=m,Zi(n,m),Pi(f,n,m,-1))}return Ku(),f=Ru(Error(t(421))),gl(n,s,R,f)}return m.data==="$?"?(s.flags|=128,s.child=n.child,s=Vy.bind(null,n),m._reactRetry=s,null):(n=x.treeContext,li=Sr(m.nextSibling),ai=s,Qt=!0,Ci=null,n!==null&&(vi[_i++]=Ki,vi[_i++]=Ji,vi[_i++]=ts,Ki=n.id,Ji=n.overflow,ts=s),s=Du(s,f.children),s.flags|=4096,s)}function Cm(n,s,l){n.lanes|=s;var f=n.alternate;f!==null&&(f.lanes|=s),fu(n.return,s,l)}function Uu(n,s,l,f,m){var x=n.memoizedState;x===null?n.memoizedState={isBackwards:s,rendering:null,renderingStartTime:0,last:f,tail:l,tailMode:m}:(x.isBackwards=s,x.rendering=null,x.renderingStartTime=0,x.last=f,x.tail=l,x.tailMode=m)}function Am(n,s,l){var f=s.pendingProps,m=f.revealOrder,x=f.tail;if(Gn(n,s,f.children,l),f=en.current,(f&2)!==0)f=f&1|2,s.flags|=128;else{if(n!==null&&(n.flags&128)!==0)e:for(n=s.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&Cm(n,l,s);else if(n.tag===19)Cm(n,l,s);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===s)break e;for(;n.sibling===null;){if(n.return===null||n.return===s)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}f&=1}if($t(en,f),(s.mode&1)===0)s.memoizedState=null;else switch(m){case"forwards":for(l=s.child,m=null;l!==null;)n=l.alternate,n!==null&&cl(n)===null&&(m=l),l=l.sibling;l=m,l===null?(m=s.child,s.child=null):(m=l.sibling,l.sibling=null),Uu(s,!1,m,l,x);break;case"backwards":for(l=null,m=s.child,s.child=null;m!==null;){if(n=m.alternate,n!==null&&cl(n)===null){s.child=m;break}n=m.sibling,m.sibling=l,l=m,m=n}Uu(s,!0,l,null,x);break;case"together":Uu(s,!1,null,null,void 0);break;default:s.memoizedState=null}return s.child}function vl(n,s){(s.mode&1)===0&&n!==null&&(n.alternate=null,s.alternate=null,s.flags|=2)}function er(n,s,l){if(n!==null&&(s.dependencies=n.dependencies),os|=s.lanes,(l&s.childLanes)===0)return null;if(n!==null&&s.child!==n.child)throw Error(t(153));if(s.child!==null){for(n=s.child,l=Lr(n,n.pendingProps),s.child=l,l.return=s;n.sibling!==null;)n=n.sibling,l=l.sibling=Lr(n,n.pendingProps),l.return=s;l.sibling=null}return s.child}function by(n,s,l){switch(s.tag){case 3:Em(s),Ws();break;case 5:Vp(s);break;case 1:Zn(s.type)&&Qa(s);break;case 4:pu(s,s.stateNode.containerInfo);break;case 10:var f=s.type._context,m=s.memoizedProps.value;$t(sl,f._currentValue),f._currentValue=m;break;case 13:if(f=s.memoizedState,f!==null)return f.dehydrated!==null?($t(en,en.current&1),s.flags|=128,null):(l&s.child.childLanes)!==0?Tm(n,s,l):($t(en,en.current&1),n=er(n,s,l),n!==null?n.sibling:null);$t(en,en.current&1);break;case 19:if(f=(l&s.childLanes)!==0,(n.flags&128)!==0){if(f)return Am(n,s,l);s.flags|=128}if(m=s.memoizedState,m!==null&&(m.rendering=null,m.tail=null,m.lastEffect=null),$t(en,en.current),f)break;return null;case 22:case 23:return s.lanes=0,xm(n,s,l)}return er(n,s,l)}var Rm,Fu,bm,Pm;Rm=function(n,s){for(var l=s.child;l!==null;){if(l.tag===5||l.tag===6)n.appendChild(l.stateNode);else if(l.tag!==4&&l.child!==null){l.child.return=l,l=l.child;continue}if(l===s)break;for(;l.sibling===null;){if(l.return===null||l.return===s)return;l=l.return}l.sibling.return=l.return,l=l.sibling}},Fu=function(){},bm=function(n,s,l,f){var m=n.memoizedProps;if(m!==f){n=s.stateNode,rs(Vi.current);var x=null;switch(l){case"input":m=O(n,m),f=O(n,f),x=[];break;case"select":m=te({},m,{value:void 0}),f=te({},f,{value:void 0}),x=[];break;case"textarea":m=P(n,m),f=P(n,f),x=[];break;default:typeof m.onClick!="function"&&typeof f.onClick=="function"&&(n.onclick=Ka)}gt(l,f);var R;l=null;for(fe in m)if(!f.hasOwnProperty(fe)&&m.hasOwnProperty(fe)&&m[fe]!=null)if(fe==="style"){var G=m[fe];for(R in G)G.hasOwnProperty(R)&&(l||(l={}),l[R]="")}else fe!=="dangerouslySetInnerHTML"&&fe!=="children"&&fe!=="suppressContentEditableWarning"&&fe!=="suppressHydrationWarning"&&fe!=="autoFocus"&&(o.hasOwnProperty(fe)?x||(x=[]):(x=x||[]).push(fe,null));for(fe in f){var X=f[fe];if(G=m!=null?m[fe]:void 0,f.hasOwnProperty(fe)&&X!==G&&(X!=null||G!=null))if(fe==="style")if(G){for(R in G)!G.hasOwnProperty(R)||X&&X.hasOwnProperty(R)||(l||(l={}),l[R]="");for(R in X)X.hasOwnProperty(R)&&G[R]!==X[R]&&(l||(l={}),l[R]=X[R])}else l||(x||(x=[]),x.push(fe,l)),l=X;else fe==="dangerouslySetInnerHTML"?(X=X?X.__html:void 0,G=G?G.__html:void 0,X!=null&&G!==X&&(x=x||[]).push(fe,X)):fe==="children"?typeof X!="string"&&typeof X!="number"||(x=x||[]).push(fe,""+X):fe!=="suppressContentEditableWarning"&&fe!=="suppressHydrationWarning"&&(o.hasOwnProperty(fe)?(X!=null&&fe==="onScroll"&&Kt("scroll",n),x||G===X||(x=[])):(x=x||[]).push(fe,X))}l&&(x=x||[]).push("style",l);var fe=x;(s.updateQueue=fe)&&(s.flags|=4)}},Pm=function(n,s,l,f){l!==f&&(s.flags|=4)};function oa(n,s){if(!Qt)switch(n.tailMode){case"hidden":s=n.tail;for(var l=null;s!==null;)s.alternate!==null&&(l=s),s=s.sibling;l===null?n.tail=null:l.sibling=null;break;case"collapsed":l=n.tail;for(var f=null;l!==null;)l.alternate!==null&&(f=l),l=l.sibling;f===null?s||n.tail===null?n.tail=null:n.tail.sibling=null:f.sibling=null}}function Fn(n){var s=n.alternate!==null&&n.alternate.child===n.child,l=0,f=0;if(s)for(var m=n.child;m!==null;)l|=m.lanes|m.childLanes,f|=m.subtreeFlags&14680064,f|=m.flags&14680064,m.return=n,m=m.sibling;else for(m=n.child;m!==null;)l|=m.lanes|m.childLanes,f|=m.subtreeFlags,f|=m.flags,m.return=n,m=m.sibling;return n.subtreeFlags|=f,n.childLanes=l,s}function Py(n,s,l){var f=s.pendingProps;switch(ru(s),s.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Fn(s),null;case 1:return Zn(s.type)&&Za(),Fn(s),null;case 3:return f=s.stateNode,Ys(),Jt(Jn),Jt(Dn),vu(),f.pendingContext&&(f.context=f.pendingContext,f.pendingContext=null),(n===null||n.child===null)&&(il(s)?s.flags|=4:n===null||n.memoizedState.isDehydrated&&(s.flags&256)===0||(s.flags|=1024,Ci!==null&&(qu(Ci),Ci=null))),Fu(n,s),Fn(s),null;case 5:mu(s);var m=rs(ta.current);if(l=s.type,n!==null&&s.stateNode!=null)bm(n,s,l,f,m),n.ref!==s.ref&&(s.flags|=512,s.flags|=2097152);else{if(!f){if(s.stateNode===null)throw Error(t(166));return Fn(s),null}if(n=rs(Vi.current),il(s)){f=s.stateNode,l=s.type;var x=s.memoizedProps;switch(f[zi]=s,f[Ko]=x,n=(s.mode&1)!==0,l){case"dialog":Kt("cancel",f),Kt("close",f);break;case"iframe":case"object":case"embed":Kt("load",f);break;case"video":case"audio":for(m=0;m<qo.length;m++)Kt(qo[m],f);break;case"source":Kt("error",f);break;case"img":case"image":case"link":Kt("error",f),Kt("load",f);break;case"details":Kt("toggle",f);break;case"input":Ee(f,x),Kt("invalid",f);break;case"select":f._wrapperState={wasMultiple:!!x.multiple},Kt("invalid",f);break;case"textarea":ie(f,x),Kt("invalid",f)}gt(l,x),m=null;for(var R in x)if(x.hasOwnProperty(R)){var G=x[R];R==="children"?typeof G=="string"?f.textContent!==G&&(x.suppressHydrationWarning!==!0&&$a(f.textContent,G,n),m=["children",G]):typeof G=="number"&&f.textContent!==""+G&&(x.suppressHydrationWarning!==!0&&$a(f.textContent,G,n),m=["children",""+G]):o.hasOwnProperty(R)&&G!=null&&R==="onScroll"&&Kt("scroll",f)}switch(l){case"input":at(f),De(f,x,!0);break;case"textarea":at(f),Me(f);break;case"select":case"option":break;default:typeof x.onClick=="function"&&(f.onclick=Ka)}f=m,s.updateQueue=f,f!==null&&(s.flags|=4)}else{R=m.nodeType===9?m:m.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=pe(l)),n==="http://www.w3.org/1999/xhtml"?l==="script"?(n=R.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof f.is=="string"?n=R.createElement(l,{is:f.is}):(n=R.createElement(l),l==="select"&&(R=n,f.multiple?R.multiple=!0:f.size&&(R.size=f.size))):n=R.createElementNS(n,l),n[zi]=s,n[Ko]=f,Rm(n,s,!1,!1),s.stateNode=n;e:{switch(R=vt(l,f),l){case"dialog":Kt("cancel",n),Kt("close",n),m=f;break;case"iframe":case"object":case"embed":Kt("load",n),m=f;break;case"video":case"audio":for(m=0;m<qo.length;m++)Kt(qo[m],n);m=f;break;case"source":Kt("error",n),m=f;break;case"img":case"image":case"link":Kt("error",n),Kt("load",n),m=f;break;case"details":Kt("toggle",n),m=f;break;case"input":Ee(n,f),m=O(n,f),Kt("invalid",n);break;case"option":m=f;break;case"select":n._wrapperState={wasMultiple:!!f.multiple},m=te({},f,{value:void 0}),Kt("invalid",n);break;case"textarea":ie(n,f),m=P(n,f),Kt("invalid",n);break;default:m=f}gt(l,m),G=m;for(x in G)if(G.hasOwnProperty(x)){var X=G[x];x==="style"?Ze(n,X):x==="dangerouslySetInnerHTML"?(X=X?X.__html:void 0,X!=null&&Le(n,X)):x==="children"?typeof X=="string"?(l!=="textarea"||X!=="")&&mt(n,X):typeof X=="number"&&mt(n,""+X):x!=="suppressContentEditableWarning"&&x!=="suppressHydrationWarning"&&x!=="autoFocus"&&(o.hasOwnProperty(x)?X!=null&&x==="onScroll"&&Kt("scroll",n):X!=null&&A(n,x,X,R))}switch(l){case"input":at(n),De(n,f,!1);break;case"textarea":at(n),Me(n);break;case"option":f.value!=null&&n.setAttribute("value",""+he(f.value));break;case"select":n.multiple=!!f.multiple,x=f.value,x!=null?U(n,!!f.multiple,x,!1):f.defaultValue!=null&&U(n,!!f.multiple,f.defaultValue,!0);break;default:typeof m.onClick=="function"&&(n.onclick=Ka)}switch(l){case"button":case"input":case"select":case"textarea":f=!!f.autoFocus;break e;case"img":f=!0;break e;default:f=!1}}f&&(s.flags|=4)}s.ref!==null&&(s.flags|=512,s.flags|=2097152)}return Fn(s),null;case 6:if(n&&s.stateNode!=null)Pm(n,s,n.memoizedProps,f);else{if(typeof f!="string"&&s.stateNode===null)throw Error(t(166));if(l=rs(ta.current),rs(Vi.current),il(s)){if(f=s.stateNode,l=s.memoizedProps,f[zi]=s,(x=f.nodeValue!==l)&&(n=ai,n!==null))switch(n.tag){case 3:$a(f.nodeValue,l,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&$a(f.nodeValue,l,(n.mode&1)!==0)}x&&(s.flags|=4)}else f=(l.nodeType===9?l:l.ownerDocument).createTextNode(f),f[zi]=s,s.stateNode=f}return Fn(s),null;case 13:if(Jt(en),f=s.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(Qt&&li!==null&&(s.mode&1)!==0&&(s.flags&128)===0)Ip(),Ws(),s.flags|=98560,x=!1;else if(x=il(s),f!==null&&f.dehydrated!==null){if(n===null){if(!x)throw Error(t(318));if(x=s.memoizedState,x=x!==null?x.dehydrated:null,!x)throw Error(t(317));x[zi]=s}else Ws(),(s.flags&128)===0&&(s.memoizedState=null),s.flags|=4;Fn(s),x=!1}else Ci!==null&&(qu(Ci),Ci=null),x=!0;if(!x)return s.flags&65536?s:null}return(s.flags&128)!==0?(s.lanes=l,s):(f=f!==null,f!==(n!==null&&n.memoizedState!==null)&&f&&(s.child.flags|=8192,(s.mode&1)!==0&&(n===null||(en.current&1)!==0?yn===0&&(yn=3):Ku())),s.updateQueue!==null&&(s.flags|=4),Fn(s),null);case 4:return Ys(),Fu(n,s),n===null&&Yo(s.stateNode.containerInfo),Fn(s),null;case 10:return uu(s.type._context),Fn(s),null;case 17:return Zn(s.type)&&Za(),Fn(s),null;case 19:if(Jt(en),x=s.memoizedState,x===null)return Fn(s),null;if(f=(s.flags&128)!==0,R=x.rendering,R===null)if(f)oa(x,!1);else{if(yn!==0||n!==null&&(n.flags&128)!==0)for(n=s.child;n!==null;){if(R=cl(n),R!==null){for(s.flags|=128,oa(x,!1),f=R.updateQueue,f!==null&&(s.updateQueue=f,s.flags|=4),s.subtreeFlags=0,f=l,l=s.child;l!==null;)x=l,n=f,x.flags&=14680066,R=x.alternate,R===null?(x.childLanes=0,x.lanes=n,x.child=null,x.subtreeFlags=0,x.memoizedProps=null,x.memoizedState=null,x.updateQueue=null,x.dependencies=null,x.stateNode=null):(x.childLanes=R.childLanes,x.lanes=R.lanes,x.child=R.child,x.subtreeFlags=0,x.deletions=null,x.memoizedProps=R.memoizedProps,x.memoizedState=R.memoizedState,x.updateQueue=R.updateQueue,x.type=R.type,n=R.dependencies,x.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),l=l.sibling;return $t(en,en.current&1|2),s.child}n=n.sibling}x.tail!==null&&ee()>Zs&&(s.flags|=128,f=!0,oa(x,!1),s.lanes=4194304)}else{if(!f)if(n=cl(R),n!==null){if(s.flags|=128,f=!0,l=n.updateQueue,l!==null&&(s.updateQueue=l,s.flags|=4),oa(x,!0),x.tail===null&&x.tailMode==="hidden"&&!R.alternate&&!Qt)return Fn(s),null}else 2*ee()-x.renderingStartTime>Zs&&l!==1073741824&&(s.flags|=128,f=!0,oa(x,!1),s.lanes=4194304);x.isBackwards?(R.sibling=s.child,s.child=R):(l=x.last,l!==null?l.sibling=R:s.child=R,x.last=R)}return x.tail!==null?(s=x.tail,x.rendering=s,x.tail=s.sibling,x.renderingStartTime=ee(),s.sibling=null,l=en.current,$t(en,f?l&1|2:l&1),s):(Fn(s),null);case 22:case 23:return $u(),f=s.memoizedState!==null,n!==null&&n.memoizedState!==null!==f&&(s.flags|=8192),f&&(s.mode&1)!==0?(ci&1073741824)!==0&&(Fn(s),s.subtreeFlags&6&&(s.flags|=8192)):Fn(s),null;case 24:return null;case 25:return null}throw Error(t(156,s.tag))}function Ny(n,s){switch(ru(s),s.tag){case 1:return Zn(s.type)&&Za(),n=s.flags,n&65536?(s.flags=n&-65537|128,s):null;case 3:return Ys(),Jt(Jn),Jt(Dn),vu(),n=s.flags,(n&65536)!==0&&(n&128)===0?(s.flags=n&-65537|128,s):null;case 5:return mu(s),null;case 13:if(Jt(en),n=s.memoizedState,n!==null&&n.dehydrated!==null){if(s.alternate===null)throw Error(t(340));Ws()}return n=s.flags,n&65536?(s.flags=n&-65537|128,s):null;case 19:return Jt(en),null;case 4:return Ys(),null;case 10:return uu(s.type._context),null;case 22:case 23:return $u(),null;case 24:return null;default:return null}}var _l=!1,On=!1,Ly=typeof WeakSet=="function"?WeakSet:Set,nt=null;function Ks(n,s){var l=n.ref;if(l!==null)if(typeof l=="function")try{l(null)}catch(f){on(n,s,f)}else l.current=null}function Ou(n,s,l){try{l()}catch(f){on(n,s,f)}}var Nm=!1;function Iy(n,s){if($c=ka,n=cp(),Vc(n)){if("selectionStart"in n)var l={start:n.selectionStart,end:n.selectionEnd};else e:{l=(l=n.ownerDocument)&&l.defaultView||window;var f=l.getSelection&&l.getSelection();if(f&&f.rangeCount!==0){l=f.anchorNode;var m=f.anchorOffset,x=f.focusNode;f=f.focusOffset;try{l.nodeType,x.nodeType}catch{l=null;break e}var R=0,G=-1,X=-1,fe=0,Ne=0,Ie=n,be=null;t:for(;;){for(var tt;Ie!==l||m!==0&&Ie.nodeType!==3||(G=R+m),Ie!==x||f!==0&&Ie.nodeType!==3||(X=R+f),Ie.nodeType===3&&(R+=Ie.nodeValue.length),(tt=Ie.firstChild)!==null;)be=Ie,Ie=tt;for(;;){if(Ie===n)break t;if(be===l&&++fe===m&&(G=R),be===x&&++Ne===f&&(X=R),(tt=Ie.nextSibling)!==null)break;Ie=be,be=Ie.parentNode}Ie=tt}l=G===-1||X===-1?null:{start:G,end:X}}else l=null}l=l||{start:0,end:0}}else l=null;for(Kc={focusedElem:n,selectionRange:l},ka=!1,nt=s;nt!==null;)if(s=nt,n=s.child,(s.subtreeFlags&1028)!==0&&n!==null)n.return=s,nt=n;else for(;nt!==null;){s=nt;try{var it=s.alternate;if((s.flags&1024)!==0)switch(s.tag){case 0:case 11:case 15:break;case 1:if(it!==null){var ct=it.memoizedProps,un=it.memoizedState,re=s.stateNode,$=re.getSnapshotBeforeUpdate(s.elementType===s.type?ct:Ai(s.type,ct),un);re.__reactInternalSnapshotBeforeUpdate=$}break;case 3:var ae=s.stateNode.containerInfo;ae.nodeType===1?ae.textContent="":ae.nodeType===9&&ae.documentElement&&ae.removeChild(ae.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(t(163))}}catch(Oe){on(s,s.return,Oe)}if(n=s.sibling,n!==null){n.return=s.return,nt=n;break}nt=s.return}return it=Nm,Nm=!1,it}function aa(n,s,l){var f=s.updateQueue;if(f=f!==null?f.lastEffect:null,f!==null){var m=f=f.next;do{if((m.tag&n)===n){var x=m.destroy;m.destroy=void 0,x!==void 0&&Ou(s,l,x)}m=m.next}while(m!==f)}}function yl(n,s){if(s=s.updateQueue,s=s!==null?s.lastEffect:null,s!==null){var l=s=s.next;do{if((l.tag&n)===n){var f=l.create;l.destroy=f()}l=l.next}while(l!==s)}}function ku(n){var s=n.ref;if(s!==null){var l=n.stateNode;switch(n.tag){case 5:n=l;break;default:n=l}typeof s=="function"?s(n):s.current=n}}function Lm(n){var s=n.alternate;s!==null&&(n.alternate=null,Lm(s)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(s=n.stateNode,s!==null&&(delete s[zi],delete s[Ko],delete s[eu],delete s[my],delete s[gy])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function Im(n){return n.tag===5||n.tag===3||n.tag===4}function Dm(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||Im(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function Bu(n,s,l){var f=n.tag;if(f===5||f===6)n=n.stateNode,s?l.nodeType===8?l.parentNode.insertBefore(n,s):l.insertBefore(n,s):(l.nodeType===8?(s=l.parentNode,s.insertBefore(n,l)):(s=l,s.appendChild(n)),l=l._reactRootContainer,l!=null||s.onclick!==null||(s.onclick=Ka));else if(f!==4&&(n=n.child,n!==null))for(Bu(n,s,l),n=n.sibling;n!==null;)Bu(n,s,l),n=n.sibling}function zu(n,s,l){var f=n.tag;if(f===5||f===6)n=n.stateNode,s?l.insertBefore(n,s):l.appendChild(n);else if(f!==4&&(n=n.child,n!==null))for(zu(n,s,l),n=n.sibling;n!==null;)zu(n,s,l),n=n.sibling}var Nn=null,Ri=!1;function Ar(n,s,l){for(l=l.child;l!==null;)Um(n,s,l),l=l.sibling}function Um(n,s,l){if(we&&typeof we.onCommitFiberUnmount=="function")try{we.onCommitFiberUnmount(ue,l)}catch{}switch(l.tag){case 5:On||Ks(l,s);case 6:var f=Nn,m=Ri;Nn=null,Ar(n,s,l),Nn=f,Ri=m,Nn!==null&&(Ri?(n=Nn,l=l.stateNode,n.nodeType===8?n.parentNode.removeChild(l):n.removeChild(l)):Nn.removeChild(l.stateNode));break;case 18:Nn!==null&&(Ri?(n=Nn,l=l.stateNode,n.nodeType===8?Qc(n.parentNode,l):n.nodeType===1&&Qc(n,l),Bo(n)):Qc(Nn,l.stateNode));break;case 4:f=Nn,m=Ri,Nn=l.stateNode.containerInfo,Ri=!0,Ar(n,s,l),Nn=f,Ri=m;break;case 0:case 11:case 14:case 15:if(!On&&(f=l.updateQueue,f!==null&&(f=f.lastEffect,f!==null))){m=f=f.next;do{var x=m,R=x.destroy;x=x.tag,R!==void 0&&((x&2)!==0||(x&4)!==0)&&Ou(l,s,R),m=m.next}while(m!==f)}Ar(n,s,l);break;case 1:if(!On&&(Ks(l,s),f=l.stateNode,typeof f.componentWillUnmount=="function"))try{f.props=l.memoizedProps,f.state=l.memoizedState,f.componentWillUnmount()}catch(G){on(l,s,G)}Ar(n,s,l);break;case 21:Ar(n,s,l);break;case 22:l.mode&1?(On=(f=On)||l.memoizedState!==null,Ar(n,s,l),On=f):Ar(n,s,l);break;default:Ar(n,s,l)}}function Fm(n){var s=n.updateQueue;if(s!==null){n.updateQueue=null;var l=n.stateNode;l===null&&(l=n.stateNode=new Ly),s.forEach(function(f){var m=Hy.bind(null,n,f);l.has(f)||(l.add(f),f.then(m,m))})}}function bi(n,s){var l=s.deletions;if(l!==null)for(var f=0;f<l.length;f++){var m=l[f];try{var x=n,R=s,G=R;e:for(;G!==null;){switch(G.tag){case 5:Nn=G.stateNode,Ri=!1;break e;case 3:Nn=G.stateNode.containerInfo,Ri=!0;break e;case 4:Nn=G.stateNode.containerInfo,Ri=!0;break e}G=G.return}if(Nn===null)throw Error(t(160));Um(x,R,m),Nn=null,Ri=!1;var X=m.alternate;X!==null&&(X.return=null),m.return=null}catch(fe){on(m,s,fe)}}if(s.subtreeFlags&12854)for(s=s.child;s!==null;)Om(s,n),s=s.sibling}function Om(n,s){var l=n.alternate,f=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(bi(s,n),Gi(n),f&4){try{aa(3,n,n.return),yl(3,n)}catch(ct){on(n,n.return,ct)}try{aa(5,n,n.return)}catch(ct){on(n,n.return,ct)}}break;case 1:bi(s,n),Gi(n),f&512&&l!==null&&Ks(l,l.return);break;case 5:if(bi(s,n),Gi(n),f&512&&l!==null&&Ks(l,l.return),n.flags&32){var m=n.stateNode;try{mt(m,"")}catch(ct){on(n,n.return,ct)}}if(f&4&&(m=n.stateNode,m!=null)){var x=n.memoizedProps,R=l!==null?l.memoizedProps:x,G=n.type,X=n.updateQueue;if(n.updateQueue=null,X!==null)try{G==="input"&&x.type==="radio"&&x.name!=null&&Te(m,x),vt(G,R);var fe=vt(G,x);for(R=0;R<X.length;R+=2){var Ne=X[R],Ie=X[R+1];Ne==="style"?Ze(m,Ie):Ne==="dangerouslySetInnerHTML"?Le(m,Ie):Ne==="children"?mt(m,Ie):A(m,Ne,Ie,fe)}switch(G){case"input":je(m,x);break;case"textarea":ve(m,x);break;case"select":var be=m._wrapperState.wasMultiple;m._wrapperState.wasMultiple=!!x.multiple;var tt=x.value;tt!=null?U(m,!!x.multiple,tt,!1):be!==!!x.multiple&&(x.defaultValue!=null?U(m,!!x.multiple,x.defaultValue,!0):U(m,!!x.multiple,x.multiple?[]:"",!1))}m[Ko]=x}catch(ct){on(n,n.return,ct)}}break;case 6:if(bi(s,n),Gi(n),f&4){if(n.stateNode===null)throw Error(t(162));m=n.stateNode,x=n.memoizedProps;try{m.nodeValue=x}catch(ct){on(n,n.return,ct)}}break;case 3:if(bi(s,n),Gi(n),f&4&&l!==null&&l.memoizedState.isDehydrated)try{Bo(s.containerInfo)}catch(ct){on(n,n.return,ct)}break;case 4:bi(s,n),Gi(n);break;case 13:bi(s,n),Gi(n),m=n.child,m.flags&8192&&(x=m.memoizedState!==null,m.stateNode.isHidden=x,!x||m.alternate!==null&&m.alternate.memoizedState!==null||(Gu=ee())),f&4&&Fm(n);break;case 22:if(Ne=l!==null&&l.memoizedState!==null,n.mode&1?(On=(fe=On)||Ne,bi(s,n),On=fe):bi(s,n),Gi(n),f&8192){if(fe=n.memoizedState!==null,(n.stateNode.isHidden=fe)&&!Ne&&(n.mode&1)!==0)for(nt=n,Ne=n.child;Ne!==null;){for(Ie=nt=Ne;nt!==null;){switch(be=nt,tt=be.child,be.tag){case 0:case 11:case 14:case 15:aa(4,be,be.return);break;case 1:Ks(be,be.return);var it=be.stateNode;if(typeof it.componentWillUnmount=="function"){f=be,l=be.return;try{s=f,it.props=s.memoizedProps,it.state=s.memoizedState,it.componentWillUnmount()}catch(ct){on(f,l,ct)}}break;case 5:Ks(be,be.return);break;case 22:if(be.memoizedState!==null){zm(Ie);continue}}tt!==null?(tt.return=be,nt=tt):zm(Ie)}Ne=Ne.sibling}e:for(Ne=null,Ie=n;;){if(Ie.tag===5){if(Ne===null){Ne=Ie;try{m=Ie.stateNode,fe?(x=m.style,typeof x.setProperty=="function"?x.setProperty("display","none","important"):x.display="none"):(G=Ie.stateNode,X=Ie.memoizedProps.style,R=X!=null&&X.hasOwnProperty("display")?X.display:null,G.style.display=rt("display",R))}catch(ct){on(n,n.return,ct)}}}else if(Ie.tag===6){if(Ne===null)try{Ie.stateNode.nodeValue=fe?"":Ie.memoizedProps}catch(ct){on(n,n.return,ct)}}else if((Ie.tag!==22&&Ie.tag!==23||Ie.memoizedState===null||Ie===n)&&Ie.child!==null){Ie.child.return=Ie,Ie=Ie.child;continue}if(Ie===n)break e;for(;Ie.sibling===null;){if(Ie.return===null||Ie.return===n)break e;Ne===Ie&&(Ne=null),Ie=Ie.return}Ne===Ie&&(Ne=null),Ie.sibling.return=Ie.return,Ie=Ie.sibling}}break;case 19:bi(s,n),Gi(n),f&4&&Fm(n);break;case 21:break;default:bi(s,n),Gi(n)}}function Gi(n){var s=n.flags;if(s&2){try{e:{for(var l=n.return;l!==null;){if(Im(l)){var f=l;break e}l=l.return}throw Error(t(160))}switch(f.tag){case 5:var m=f.stateNode;f.flags&32&&(mt(m,""),f.flags&=-33);var x=Dm(n);zu(n,x,m);break;case 3:case 4:var R=f.stateNode.containerInfo,G=Dm(n);Bu(n,G,R);break;default:throw Error(t(161))}}catch(X){on(n,n.return,X)}n.flags&=-3}s&4096&&(n.flags&=-4097)}function Dy(n,s,l){nt=n,km(n)}function km(n,s,l){for(var f=(n.mode&1)!==0;nt!==null;){var m=nt,x=m.child;if(m.tag===22&&f){var R=m.memoizedState!==null||_l;if(!R){var G=m.alternate,X=G!==null&&G.memoizedState!==null||On;G=_l;var fe=On;if(_l=R,(On=X)&&!fe)for(nt=m;nt!==null;)R=nt,X=R.child,R.tag===22&&R.memoizedState!==null?Vm(m):X!==null?(X.return=R,nt=X):Vm(m);for(;x!==null;)nt=x,km(x),x=x.sibling;nt=m,_l=G,On=fe}Bm(n)}else(m.subtreeFlags&8772)!==0&&x!==null?(x.return=m,nt=x):Bm(n)}}function Bm(n){for(;nt!==null;){var s=nt;if((s.flags&8772)!==0){var l=s.alternate;try{if((s.flags&8772)!==0)switch(s.tag){case 0:case 11:case 15:On||yl(5,s);break;case 1:var f=s.stateNode;if(s.flags&4&&!On)if(l===null)f.componentDidMount();else{var m=s.elementType===s.type?l.memoizedProps:Ai(s.type,l.memoizedProps);f.componentDidUpdate(m,l.memoizedState,f.__reactInternalSnapshotBeforeUpdate)}var x=s.updateQueue;x!==null&&zp(s,x,f);break;case 3:var R=s.updateQueue;if(R!==null){if(l=null,s.child!==null)switch(s.child.tag){case 5:l=s.child.stateNode;break;case 1:l=s.child.stateNode}zp(s,R,l)}break;case 5:var G=s.stateNode;if(l===null&&s.flags&4){l=G;var X=s.memoizedProps;switch(s.type){case"button":case"input":case"select":case"textarea":X.autoFocus&&l.focus();break;case"img":X.src&&(l.src=X.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(s.memoizedState===null){var fe=s.alternate;if(fe!==null){var Ne=fe.memoizedState;if(Ne!==null){var Ie=Ne.dehydrated;Ie!==null&&Bo(Ie)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(t(163))}On||s.flags&512&&ku(s)}catch(be){on(s,s.return,be)}}if(s===n){nt=null;break}if(l=s.sibling,l!==null){l.return=s.return,nt=l;break}nt=s.return}}function zm(n){for(;nt!==null;){var s=nt;if(s===n){nt=null;break}var l=s.sibling;if(l!==null){l.return=s.return,nt=l;break}nt=s.return}}function Vm(n){for(;nt!==null;){var s=nt;try{switch(s.tag){case 0:case 11:case 15:var l=s.return;try{yl(4,s)}catch(X){on(s,l,X)}break;case 1:var f=s.stateNode;if(typeof f.componentDidMount=="function"){var m=s.return;try{f.componentDidMount()}catch(X){on(s,m,X)}}var x=s.return;try{ku(s)}catch(X){on(s,x,X)}break;case 5:var R=s.return;try{ku(s)}catch(X){on(s,R,X)}}}catch(X){on(s,s.return,X)}if(s===n){nt=null;break}var G=s.sibling;if(G!==null){G.return=s.return,nt=G;break}nt=s.return}}var Uy=Math.ceil,xl=C.ReactCurrentDispatcher,Vu=C.ReactCurrentOwner,Si=C.ReactCurrentBatchConfig,kt=0,wn=null,hn=null,Ln=0,ci=0,Js=Mr(0),yn=0,la=null,os=0,Sl=0,Hu=0,ca=null,ei=null,Gu=0,Zs=1/0,tr=null,Ml=!1,Wu=null,Rr=null,El=!1,br=null,wl=0,ua=0,ju=null,Tl=-1,Cl=0;function Wn(){return(kt&6)!==0?ee():Tl!==-1?Tl:Tl=ee()}function Pr(n){return(n.mode&1)===0?1:(kt&2)!==0&&Ln!==0?Ln&-Ln:_y.transition!==null?(Cl===0&&(Cl=Ht()),Cl):(n=Ot,n!==0||(n=window.event,n=n===void 0?16:Gh(n.type)),n)}function Pi(n,s,l,f){if(50<ua)throw ua=0,ju=null,Error(t(185));qt(n,l,f),((kt&2)===0||n!==wn)&&(n===wn&&((kt&2)===0&&(Sl|=l),yn===4&&Nr(n,Ln)),ti(n,f),l===1&&kt===0&&(s.mode&1)===0&&(Zs=ee()+500,el&&wr()))}function ti(n,s){var l=n.callbackNode;bn(n,s);var f=cn(n,n===wn?Ln:0);if(f===0)l!==null&&N(l),n.callbackNode=null,n.callbackPriority=0;else if(s=f&-f,n.callbackPriority!==s){if(l!=null&&N(l),s===1)n.tag===0?vy(Gm.bind(null,n)):Rp(Gm.bind(null,n)),hy(function(){(kt&6)===0&&wr()}),l=null;else{switch(Kn(f)){case 1:l=Pe;break;case 4:l=Be;break;case 16:l=Ge;break;case 536870912:l=dt;break;default:l=Ge}l=Jm(l,Hm.bind(null,n))}n.callbackPriority=s,n.callbackNode=l}}function Hm(n,s){if(Tl=-1,Cl=0,(kt&6)!==0)throw Error(t(327));var l=n.callbackNode;if(Qs()&&n.callbackNode!==l)return null;var f=cn(n,n===wn?Ln:0);if(f===0)return null;if((f&30)!==0||(f&n.expiredLanes)!==0||s)s=Al(n,f);else{s=f;var m=kt;kt|=2;var x=jm();(wn!==n||Ln!==s)&&(tr=null,Zs=ee()+500,ls(n,s));do try{ky();break}catch(G){Wm(n,G)}while(!0);cu(),xl.current=x,kt=m,hn!==null?s=0:(wn=null,Ln=0,s=yn)}if(s!==0){if(s===2&&(m=Pn(n),m!==0&&(f=m,s=Xu(n,m))),s===1)throw l=la,ls(n,0),Nr(n,f),ti(n,ee()),l;if(s===6)Nr(n,f);else{if(m=n.current.alternate,(f&30)===0&&!Fy(m)&&(s=Al(n,f),s===2&&(x=Pn(n),x!==0&&(f=x,s=Xu(n,x))),s===1))throw l=la,ls(n,0),Nr(n,f),ti(n,ee()),l;switch(n.finishedWork=m,n.finishedLanes=f,s){case 0:case 1:throw Error(t(345));case 2:cs(n,ei,tr);break;case 3:if(Nr(n,f),(f&130023424)===f&&(s=Gu+500-ee(),10<s)){if(cn(n,0)!==0)break;if(m=n.suspendedLanes,(m&f)!==f){Wn(),n.pingedLanes|=n.suspendedLanes&m;break}n.timeoutHandle=Zc(cs.bind(null,n,ei,tr),s);break}cs(n,ei,tr);break;case 4:if(Nr(n,f),(f&4194240)===f)break;for(s=n.eventTimes,m=-1;0<f;){var R=31-Xe(f);x=1<<R,R=s[R],R>m&&(m=R),f&=~x}if(f=m,f=ee()-f,f=(120>f?120:480>f?480:1080>f?1080:1920>f?1920:3e3>f?3e3:4320>f?4320:1960*Uy(f/1960))-f,10<f){n.timeoutHandle=Zc(cs.bind(null,n,ei,tr),f);break}cs(n,ei,tr);break;case 5:cs(n,ei,tr);break;default:throw Error(t(329))}}}return ti(n,ee()),n.callbackNode===l?Hm.bind(null,n):null}function Xu(n,s){var l=ca;return n.current.memoizedState.isDehydrated&&(ls(n,s).flags|=256),n=Al(n,s),n!==2&&(s=ei,ei=l,s!==null&&qu(s)),n}function qu(n){ei===null?ei=n:ei.push.apply(ei,n)}function Fy(n){for(var s=n;;){if(s.flags&16384){var l=s.updateQueue;if(l!==null&&(l=l.stores,l!==null))for(var f=0;f<l.length;f++){var m=l[f],x=m.getSnapshot;m=m.value;try{if(!Ti(x(),m))return!1}catch{return!1}}}if(l=s.child,s.subtreeFlags&16384&&l!==null)l.return=s,s=l;else{if(s===n)break;for(;s.sibling===null;){if(s.return===null||s.return===n)return!0;s=s.return}s.sibling.return=s.return,s=s.sibling}}return!0}function Nr(n,s){for(s&=~Hu,s&=~Sl,n.suspendedLanes|=s,n.pingedLanes&=~s,n=n.expirationTimes;0<s;){var l=31-Xe(s),f=1<<l;n[l]=-1,s&=~f}}function Gm(n){if((kt&6)!==0)throw Error(t(327));Qs();var s=cn(n,0);if((s&1)===0)return ti(n,ee()),null;var l=Al(n,s);if(n.tag!==0&&l===2){var f=Pn(n);f!==0&&(s=f,l=Xu(n,f))}if(l===1)throw l=la,ls(n,0),Nr(n,s),ti(n,ee()),l;if(l===6)throw Error(t(345));return n.finishedWork=n.current.alternate,n.finishedLanes=s,cs(n,ei,tr),ti(n,ee()),null}function Yu(n,s){var l=kt;kt|=1;try{return n(s)}finally{kt=l,kt===0&&(Zs=ee()+500,el&&wr())}}function as(n){br!==null&&br.tag===0&&(kt&6)===0&&Qs();var s=kt;kt|=1;var l=Si.transition,f=Ot;try{if(Si.transition=null,Ot=1,n)return n()}finally{Ot=f,Si.transition=l,kt=s,(kt&6)===0&&wr()}}function $u(){ci=Js.current,Jt(Js)}function ls(n,s){n.finishedWork=null,n.finishedLanes=0;var l=n.timeoutHandle;if(l!==-1&&(n.timeoutHandle=-1,dy(l)),hn!==null)for(l=hn.return;l!==null;){var f=l;switch(ru(f),f.tag){case 1:f=f.type.childContextTypes,f!=null&&Za();break;case 3:Ys(),Jt(Jn),Jt(Dn),vu();break;case 5:mu(f);break;case 4:Ys();break;case 13:Jt(en);break;case 19:Jt(en);break;case 10:uu(f.type._context);break;case 22:case 23:$u()}l=l.return}if(wn=n,hn=n=Lr(n.current,null),Ln=ci=s,yn=0,la=null,Hu=Sl=os=0,ei=ca=null,is!==null){for(s=0;s<is.length;s++)if(l=is[s],f=l.interleaved,f!==null){l.interleaved=null;var m=f.next,x=l.pending;if(x!==null){var R=x.next;x.next=m,f.next=R}l.pending=f}is=null}return n}function Wm(n,s){do{var l=hn;try{if(cu(),ul.current=pl,fl){for(var f=tn.memoizedState;f!==null;){var m=f.queue;m!==null&&(m.pending=null),f=f.next}fl=!1}if(ss=0,En=_n=tn=null,na=!1,ia=0,Vu.current=null,l===null||l.return===null){yn=1,la=s,hn=null;break}e:{var x=n,R=l.return,G=l,X=s;if(s=Ln,G.flags|=32768,X!==null&&typeof X=="object"&&typeof X.then=="function"){var fe=X,Ne=G,Ie=Ne.tag;if((Ne.mode&1)===0&&(Ie===0||Ie===11||Ie===15)){var be=Ne.alternate;be?(Ne.updateQueue=be.updateQueue,Ne.memoizedState=be.memoizedState,Ne.lanes=be.lanes):(Ne.updateQueue=null,Ne.memoizedState=null)}var tt=mm(R);if(tt!==null){tt.flags&=-257,gm(tt,R,G,x,s),tt.mode&1&&pm(x,fe,s),s=tt,X=fe;var it=s.updateQueue;if(it===null){var ct=new Set;ct.add(X),s.updateQueue=ct}else it.add(X);break e}else{if((s&1)===0){pm(x,fe,s),Ku();break e}X=Error(t(426))}}else if(Qt&&G.mode&1){var un=mm(R);if(un!==null){(un.flags&65536)===0&&(un.flags|=256),gm(un,R,G,x,s),au($s(X,G));break e}}x=X=$s(X,G),yn!==4&&(yn=2),ca===null?ca=[x]:ca.push(x),x=R;do{switch(x.tag){case 3:x.flags|=65536,s&=-s,x.lanes|=s;var re=dm(x,X,s);Bp(x,re);break e;case 1:G=X;var $=x.type,ae=x.stateNode;if((x.flags&128)===0&&(typeof $.getDerivedStateFromError=="function"||ae!==null&&typeof ae.componentDidCatch=="function"&&(Rr===null||!Rr.has(ae)))){x.flags|=65536,s&=-s,x.lanes|=s;var Oe=hm(x,G,s);Bp(x,Oe);break e}}x=x.return}while(x!==null)}qm(l)}catch(ut){s=ut,hn===l&&l!==null&&(hn=l=l.return);continue}break}while(!0)}function jm(){var n=xl.current;return xl.current=pl,n===null?pl:n}function Ku(){(yn===0||yn===3||yn===2)&&(yn=4),wn===null||(os&268435455)===0&&(Sl&268435455)===0||Nr(wn,Ln)}function Al(n,s){var l=kt;kt|=2;var f=jm();(wn!==n||Ln!==s)&&(tr=null,ls(n,s));do try{Oy();break}catch(m){Wm(n,m)}while(!0);if(cu(),kt=l,xl.current=f,hn!==null)throw Error(t(261));return wn=null,Ln=0,yn}function Oy(){for(;hn!==null;)Xm(hn)}function ky(){for(;hn!==null&&!K();)Xm(hn)}function Xm(n){var s=Km(n.alternate,n,ci);n.memoizedProps=n.pendingProps,s===null?qm(n):hn=s,Vu.current=null}function qm(n){var s=n;do{var l=s.alternate;if(n=s.return,(s.flags&32768)===0){if(l=Py(l,s,ci),l!==null){hn=l;return}}else{if(l=Ny(l,s),l!==null){l.flags&=32767,hn=l;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{yn=6,hn=null;return}}if(s=s.sibling,s!==null){hn=s;return}hn=s=n}while(s!==null);yn===0&&(yn=5)}function cs(n,s,l){var f=Ot,m=Si.transition;try{Si.transition=null,Ot=1,By(n,s,l,f)}finally{Si.transition=m,Ot=f}return null}function By(n,s,l,f){do Qs();while(br!==null);if((kt&6)!==0)throw Error(t(327));l=n.finishedWork;var m=n.finishedLanes;if(l===null)return null;if(n.finishedWork=null,n.finishedLanes=0,l===n.current)throw Error(t(177));n.callbackNode=null,n.callbackPriority=0;var x=l.lanes|l.childLanes;if(At(n,x),n===wn&&(hn=wn=null,Ln=0),(l.subtreeFlags&2064)===0&&(l.flags&2064)===0||El||(El=!0,Jm(Ge,function(){return Qs(),null})),x=(l.flags&15990)!==0,(l.subtreeFlags&15990)!==0||x){x=Si.transition,Si.transition=null;var R=Ot;Ot=1;var G=kt;kt|=4,Vu.current=null,Iy(n,l),Om(l,n),sy(Kc),ka=!!$c,Kc=$c=null,n.current=l,Dy(l),ce(),kt=G,Ot=R,Si.transition=x}else n.current=l;if(El&&(El=!1,br=n,wl=m),x=n.pendingLanes,x===0&&(Rr=null),et(l.stateNode),ti(n,ee()),s!==null)for(f=n.onRecoverableError,l=0;l<s.length;l++)m=s[l],f(m.value,{componentStack:m.stack,digest:m.digest});if(Ml)throw Ml=!1,n=Wu,Wu=null,n;return(wl&1)!==0&&n.tag!==0&&Qs(),x=n.pendingLanes,(x&1)!==0?n===ju?ua++:(ua=0,ju=n):ua=0,wr(),null}function Qs(){if(br!==null){var n=Kn(wl),s=Si.transition,l=Ot;try{if(Si.transition=null,Ot=16>n?16:n,br===null)var f=!1;else{if(n=br,br=null,wl=0,(kt&6)!==0)throw Error(t(331));var m=kt;for(kt|=4,nt=n.current;nt!==null;){var x=nt,R=x.child;if((nt.flags&16)!==0){var G=x.deletions;if(G!==null){for(var X=0;X<G.length;X++){var fe=G[X];for(nt=fe;nt!==null;){var Ne=nt;switch(Ne.tag){case 0:case 11:case 15:aa(8,Ne,x)}var Ie=Ne.child;if(Ie!==null)Ie.return=Ne,nt=Ie;else for(;nt!==null;){Ne=nt;var be=Ne.sibling,tt=Ne.return;if(Lm(Ne),Ne===fe){nt=null;break}if(be!==null){be.return=tt,nt=be;break}nt=tt}}}var it=x.alternate;if(it!==null){var ct=it.child;if(ct!==null){it.child=null;do{var un=ct.sibling;ct.sibling=null,ct=un}while(ct!==null)}}nt=x}}if((x.subtreeFlags&2064)!==0&&R!==null)R.return=x,nt=R;else e:for(;nt!==null;){if(x=nt,(x.flags&2048)!==0)switch(x.tag){case 0:case 11:case 15:aa(9,x,x.return)}var re=x.sibling;if(re!==null){re.return=x.return,nt=re;break e}nt=x.return}}var $=n.current;for(nt=$;nt!==null;){R=nt;var ae=R.child;if((R.subtreeFlags&2064)!==0&&ae!==null)ae.return=R,nt=ae;else e:for(R=$;nt!==null;){if(G=nt,(G.flags&2048)!==0)try{switch(G.tag){case 0:case 11:case 15:yl(9,G)}}catch(ut){on(G,G.return,ut)}if(G===R){nt=null;break e}var Oe=G.sibling;if(Oe!==null){Oe.return=G.return,nt=Oe;break e}nt=G.return}}if(kt=m,wr(),we&&typeof we.onPostCommitFiberRoot=="function")try{we.onPostCommitFiberRoot(ue,n)}catch{}f=!0}return f}finally{Ot=l,Si.transition=s}}return!1}function Ym(n,s,l){s=$s(l,s),s=dm(n,s,1),n=Cr(n,s,1),s=Wn(),n!==null&&(qt(n,1,s),ti(n,s))}function on(n,s,l){if(n.tag===3)Ym(n,n,l);else for(;s!==null;){if(s.tag===3){Ym(s,n,l);break}else if(s.tag===1){var f=s.stateNode;if(typeof s.type.getDerivedStateFromError=="function"||typeof f.componentDidCatch=="function"&&(Rr===null||!Rr.has(f))){n=$s(l,n),n=hm(s,n,1),s=Cr(s,n,1),n=Wn(),s!==null&&(qt(s,1,n),ti(s,n));break}}s=s.return}}function zy(n,s,l){var f=n.pingCache;f!==null&&f.delete(s),s=Wn(),n.pingedLanes|=n.suspendedLanes&l,wn===n&&(Ln&l)===l&&(yn===4||yn===3&&(Ln&130023424)===Ln&&500>ee()-Gu?ls(n,0):Hu|=l),ti(n,s)}function $m(n,s){s===0&&((n.mode&1)===0?s=1:(s=wt,wt<<=1,(wt&130023424)===0&&(wt=4194304)));var l=Wn();n=Zi(n,s),n!==null&&(qt(n,s,l),ti(n,l))}function Vy(n){var s=n.memoizedState,l=0;s!==null&&(l=s.retryLane),$m(n,l)}function Hy(n,s){var l=0;switch(n.tag){case 13:var f=n.stateNode,m=n.memoizedState;m!==null&&(l=m.retryLane);break;case 19:f=n.stateNode;break;default:throw Error(t(314))}f!==null&&f.delete(s),$m(n,l)}var Km;Km=function(n,s,l){if(n!==null)if(n.memoizedProps!==s.pendingProps||Jn.current)Qn=!0;else{if((n.lanes&l)===0&&(s.flags&128)===0)return Qn=!1,by(n,s,l);Qn=(n.flags&131072)!==0}else Qn=!1,Qt&&(s.flags&1048576)!==0&&bp(s,nl,s.index);switch(s.lanes=0,s.tag){case 2:var f=s.type;vl(n,s),n=s.pendingProps;var m=Vs(s,Dn.current);qs(s,l),m=xu(null,s,f,n,m,l);var x=Su();return s.flags|=1,typeof m=="object"&&m!==null&&typeof m.render=="function"&&m.$$typeof===void 0?(s.tag=1,s.memoizedState=null,s.updateQueue=null,Zn(f)?(x=!0,Qa(s)):x=!1,s.memoizedState=m.state!==null&&m.state!==void 0?m.state:null,hu(s),m.updater=ml,s.stateNode=m,m._reactInternals=s,Au(s,f,n,l),s=Nu(null,s,f,!0,x,l)):(s.tag=0,Qt&&x&&iu(s),Gn(null,s,m,l),s=s.child),s;case 16:f=s.elementType;e:{switch(vl(n,s),n=s.pendingProps,m=f._init,f=m(f._payload),s.type=f,m=s.tag=Wy(f),n=Ai(f,n),m){case 0:s=Pu(null,s,f,n,l);break e;case 1:s=Mm(null,s,f,n,l);break e;case 11:s=vm(null,s,f,n,l);break e;case 14:s=_m(null,s,f,Ai(f.type,n),l);break e}throw Error(t(306,f,""))}return s;case 0:return f=s.type,m=s.pendingProps,m=s.elementType===f?m:Ai(f,m),Pu(n,s,f,m,l);case 1:return f=s.type,m=s.pendingProps,m=s.elementType===f?m:Ai(f,m),Mm(n,s,f,m,l);case 3:e:{if(Em(s),n===null)throw Error(t(387));f=s.pendingProps,x=s.memoizedState,m=x.element,kp(n,s),ll(s,f,null,l);var R=s.memoizedState;if(f=R.element,x.isDehydrated)if(x={element:f,isDehydrated:!1,cache:R.cache,pendingSuspenseBoundaries:R.pendingSuspenseBoundaries,transitions:R.transitions},s.updateQueue.baseState=x,s.memoizedState=x,s.flags&256){m=$s(Error(t(423)),s),s=wm(n,s,f,l,m);break e}else if(f!==m){m=$s(Error(t(424)),s),s=wm(n,s,f,l,m);break e}else for(li=Sr(s.stateNode.containerInfo.firstChild),ai=s,Qt=!0,Ci=null,l=Fp(s,null,f,l),s.child=l;l;)l.flags=l.flags&-3|4096,l=l.sibling;else{if(Ws(),f===m){s=er(n,s,l);break e}Gn(n,s,f,l)}s=s.child}return s;case 5:return Vp(s),n===null&&ou(s),f=s.type,m=s.pendingProps,x=n!==null?n.memoizedProps:null,R=m.children,Jc(f,m)?R=null:x!==null&&Jc(f,x)&&(s.flags|=32),Sm(n,s),Gn(n,s,R,l),s.child;case 6:return n===null&&ou(s),null;case 13:return Tm(n,s,l);case 4:return pu(s,s.stateNode.containerInfo),f=s.pendingProps,n===null?s.child=js(s,null,f,l):Gn(n,s,f,l),s.child;case 11:return f=s.type,m=s.pendingProps,m=s.elementType===f?m:Ai(f,m),vm(n,s,f,m,l);case 7:return Gn(n,s,s.pendingProps,l),s.child;case 8:return Gn(n,s,s.pendingProps.children,l),s.child;case 12:return Gn(n,s,s.pendingProps.children,l),s.child;case 10:e:{if(f=s.type._context,m=s.pendingProps,x=s.memoizedProps,R=m.value,$t(sl,f._currentValue),f._currentValue=R,x!==null)if(Ti(x.value,R)){if(x.children===m.children&&!Jn.current){s=er(n,s,l);break e}}else for(x=s.child,x!==null&&(x.return=s);x!==null;){var G=x.dependencies;if(G!==null){R=x.child;for(var X=G.firstContext;X!==null;){if(X.context===f){if(x.tag===1){X=Qi(-1,l&-l),X.tag=2;var fe=x.updateQueue;if(fe!==null){fe=fe.shared;var Ne=fe.pending;Ne===null?X.next=X:(X.next=Ne.next,Ne.next=X),fe.pending=X}}x.lanes|=l,X=x.alternate,X!==null&&(X.lanes|=l),fu(x.return,l,s),G.lanes|=l;break}X=X.next}}else if(x.tag===10)R=x.type===s.type?null:x.child;else if(x.tag===18){if(R=x.return,R===null)throw Error(t(341));R.lanes|=l,G=R.alternate,G!==null&&(G.lanes|=l),fu(R,l,s),R=x.sibling}else R=x.child;if(R!==null)R.return=x;else for(R=x;R!==null;){if(R===s){R=null;break}if(x=R.sibling,x!==null){x.return=R.return,R=x;break}R=R.return}x=R}Gn(n,s,m.children,l),s=s.child}return s;case 9:return m=s.type,f=s.pendingProps.children,qs(s,l),m=yi(m),f=f(m),s.flags|=1,Gn(n,s,f,l),s.child;case 14:return f=s.type,m=Ai(f,s.pendingProps),m=Ai(f.type,m),_m(n,s,f,m,l);case 15:return ym(n,s,s.type,s.pendingProps,l);case 17:return f=s.type,m=s.pendingProps,m=s.elementType===f?m:Ai(f,m),vl(n,s),s.tag=1,Zn(f)?(n=!0,Qa(s)):n=!1,qs(s,l),um(s,f,m),Au(s,f,m,l),Nu(null,s,f,!0,n,l);case 19:return Am(n,s,l);case 22:return xm(n,s,l)}throw Error(t(156,s.tag))};function Jm(n,s){return sn(n,s)}function Gy(n,s,l,f){this.tag=n,this.key=l,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=s,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=f,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Mi(n,s,l,f){return new Gy(n,s,l,f)}function Ju(n){return n=n.prototype,!(!n||!n.isReactComponent)}function Wy(n){if(typeof n=="function")return Ju(n)?1:0;if(n!=null){if(n=n.$$typeof,n===W)return 11;if(n===le)return 14}return 2}function Lr(n,s){var l=n.alternate;return l===null?(l=Mi(n.tag,s,n.key,n.mode),l.elementType=n.elementType,l.type=n.type,l.stateNode=n.stateNode,l.alternate=n,n.alternate=l):(l.pendingProps=s,l.type=n.type,l.flags=0,l.subtreeFlags=0,l.deletions=null),l.flags=n.flags&14680064,l.childLanes=n.childLanes,l.lanes=n.lanes,l.child=n.child,l.memoizedProps=n.memoizedProps,l.memoizedState=n.memoizedState,l.updateQueue=n.updateQueue,s=n.dependencies,l.dependencies=s===null?null:{lanes:s.lanes,firstContext:s.firstContext},l.sibling=n.sibling,l.index=n.index,l.ref=n.ref,l}function Rl(n,s,l,f,m,x){var R=2;if(f=n,typeof n=="function")Ju(n)&&(R=1);else if(typeof n=="string")R=5;else e:switch(n){case I:return us(l.children,m,x,s);case k:R=8,m|=8;break;case b:return n=Mi(12,l,s,m|2),n.elementType=b,n.lanes=x,n;case H:return n=Mi(13,l,s,m),n.elementType=H,n.lanes=x,n;case j:return n=Mi(19,l,s,m),n.elementType=j,n.lanes=x,n;case J:return bl(l,m,x,s);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case w:R=10;break e;case L:R=9;break e;case W:R=11;break e;case le:R=14;break e;case Q:R=16,f=null;break e}throw Error(t(130,n==null?n:typeof n,""))}return s=Mi(R,l,s,m),s.elementType=n,s.type=f,s.lanes=x,s}function us(n,s,l,f){return n=Mi(7,n,f,s),n.lanes=l,n}function bl(n,s,l,f){return n=Mi(22,n,f,s),n.elementType=J,n.lanes=l,n.stateNode={isHidden:!1},n}function Zu(n,s,l){return n=Mi(6,n,null,s),n.lanes=l,n}function Qu(n,s,l){return s=Mi(4,n.children!==null?n.children:[],n.key,s),s.lanes=l,s.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},s}function jy(n,s,l,f,m){this.tag=s,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Wt(0),this.expirationTimes=Wt(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Wt(0),this.identifierPrefix=f,this.onRecoverableError=m,this.mutableSourceEagerHydrationData=null}function ef(n,s,l,f,m,x,R,G,X){return n=new jy(n,s,l,G,X),s===1?(s=1,x===!0&&(s|=8)):s=0,x=Mi(3,null,null,s),n.current=x,x.stateNode=n,x.memoizedState={element:f,isDehydrated:l,cache:null,transitions:null,pendingSuspenseBoundaries:null},hu(x),n}function Xy(n,s,l){var f=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:F,key:f==null?null:""+f,children:n,containerInfo:s,implementation:l}}function Zm(n){if(!n)return Er;n=n._reactInternals;e:{if(Mt(n)!==n||n.tag!==1)throw Error(t(170));var s=n;do{switch(s.tag){case 3:s=s.stateNode.context;break e;case 1:if(Zn(s.type)){s=s.stateNode.__reactInternalMemoizedMergedChildContext;break e}}s=s.return}while(s!==null);throw Error(t(171))}if(n.tag===1){var l=n.type;if(Zn(l))return Cp(n,l,s)}return s}function Qm(n,s,l,f,m,x,R,G,X){return n=ef(l,f,!0,n,m,x,R,G,X),n.context=Zm(null),l=n.current,f=Wn(),m=Pr(l),x=Qi(f,m),x.callback=s??null,Cr(l,x,m),n.current.lanes=m,qt(n,m,f),ti(n,f),n}function Pl(n,s,l,f){var m=s.current,x=Wn(),R=Pr(m);return l=Zm(l),s.context===null?s.context=l:s.pendingContext=l,s=Qi(x,R),s.payload={element:n},f=f===void 0?null:f,f!==null&&(s.callback=f),n=Cr(m,s,R),n!==null&&(Pi(n,m,R,x),al(n,m,R)),R}function Nl(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function eg(n,s){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var l=n.retryLane;n.retryLane=l!==0&&l<s?l:s}}function tf(n,s){eg(n,s),(n=n.alternate)&&eg(n,s)}function qy(){return null}var tg=typeof reportError=="function"?reportError:function(n){console.error(n)};function nf(n){this._internalRoot=n}Ll.prototype.render=nf.prototype.render=function(n){var s=this._internalRoot;if(s===null)throw Error(t(409));Pl(n,s,null,null)},Ll.prototype.unmount=nf.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var s=n.containerInfo;as(function(){Pl(null,n,null,null)}),s[Yi]=null}};function Ll(n){this._internalRoot=n}Ll.prototype.unstable_scheduleHydration=function(n){if(n){var s=Ps();n={blockedOn:null,target:n,priority:s};for(var l=0;l<_r.length&&s!==0&&s<_r[l].priority;l++);_r.splice(l,0,n),l===0&&Vh(n)}};function rf(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function Il(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function ng(){}function Yy(n,s,l,f,m){if(m){if(typeof f=="function"){var x=f;f=function(){var fe=Nl(R);x.call(fe)}}var R=Qm(s,f,n,0,null,!1,!1,"",ng);return n._reactRootContainer=R,n[Yi]=R.current,Yo(n.nodeType===8?n.parentNode:n),as(),R}for(;m=n.lastChild;)n.removeChild(m);if(typeof f=="function"){var G=f;f=function(){var fe=Nl(X);G.call(fe)}}var X=ef(n,0,!1,null,null,!1,!1,"",ng);return n._reactRootContainer=X,n[Yi]=X.current,Yo(n.nodeType===8?n.parentNode:n),as(function(){Pl(s,X,l,f)}),X}function Dl(n,s,l,f,m){var x=l._reactRootContainer;if(x){var R=x;if(typeof m=="function"){var G=m;m=function(){var X=Nl(R);G.call(X)}}Pl(s,R,n,m)}else R=Yy(l,s,n,m,f);return Nl(R)}Ua=function(n){switch(n.tag){case 3:var s=n.stateNode;if(s.current.memoizedState.isDehydrated){var l=Tt(s.pendingLanes);l!==0&&(Yt(s,l|1),ti(s,ee()),(kt&6)===0&&(Zs=ee()+500,wr()))}break;case 13:as(function(){var f=Zi(n,1);if(f!==null){var m=Wn();Pi(f,n,1,m)}}),tf(n,1)}},Bi=function(n){if(n.tag===13){var s=Zi(n,134217728);if(s!==null){var l=Wn();Pi(s,n,134217728,l)}tf(n,134217728)}},bs=function(n){if(n.tag===13){var s=Pr(n),l=Zi(n,s);if(l!==null){var f=Wn();Pi(l,n,s,f)}tf(n,s)}},Ps=function(){return Ot},Ns=function(n,s){var l=Ot;try{return Ot=n,s()}finally{Ot=l}},Fe=function(n,s,l){switch(s){case"input":if(je(n,l),s=l.name,l.type==="radio"&&s!=null){for(l=n;l.parentNode;)l=l.parentNode;for(l=l.querySelectorAll("input[name="+JSON.stringify(""+s)+'][type="radio"]'),s=0;s<l.length;s++){var f=l[s];if(f!==n&&f.form===n.form){var m=Ja(f);if(!m)throw Error(t(90));Se(f),je(f,m)}}}break;case"textarea":ve(n,l);break;case"select":s=l.value,s!=null&&U(n,!!l.multiple,s,!1)}},Bt=Yu,Ct=as;var $y={usingClientEntryPoint:!1,Events:[Jo,Bs,Ja,He,ft,Yu]},fa={findFiberByHostInstance:Qr,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Ky={bundleType:fa.bundleType,version:fa.version,rendererPackageName:fa.rendererPackageName,rendererConfig:fa.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:C.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=rn(n),n===null?null:n.stateNode},findFiberByHostInstance:fa.findFiberByHostInstance||qy,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Ul=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Ul.isDisabled&&Ul.supportsFiber)try{ue=Ul.inject(Ky),we=Ul}catch{}}return ni.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=$y,ni.createPortal=function(n,s){var l=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!rf(s))throw Error(t(200));return Xy(n,s,null,l)},ni.createRoot=function(n,s){if(!rf(n))throw Error(t(299));var l=!1,f="",m=tg;return s!=null&&(s.unstable_strictMode===!0&&(l=!0),s.identifierPrefix!==void 0&&(f=s.identifierPrefix),s.onRecoverableError!==void 0&&(m=s.onRecoverableError)),s=ef(n,1,!1,null,null,l,!1,f,m),n[Yi]=s.current,Yo(n.nodeType===8?n.parentNode:n),new nf(s)},ni.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var s=n._reactInternals;if(s===void 0)throw typeof n.render=="function"?Error(t(188)):(n=Object.keys(n).join(","),Error(t(268,n)));return n=rn(s),n=n===null?null:n.stateNode,n},ni.flushSync=function(n){return as(n)},ni.hydrate=function(n,s,l){if(!Il(s))throw Error(t(200));return Dl(null,n,s,!0,l)},ni.hydrateRoot=function(n,s,l){if(!rf(n))throw Error(t(405));var f=l!=null&&l.hydratedSources||null,m=!1,x="",R=tg;if(l!=null&&(l.unstable_strictMode===!0&&(m=!0),l.identifierPrefix!==void 0&&(x=l.identifierPrefix),l.onRecoverableError!==void 0&&(R=l.onRecoverableError)),s=Qm(s,null,n,1,l??null,m,!1,x,R),n[Yi]=s.current,Yo(n),f)for(n=0;n<f.length;n++)l=f[n],m=l._getVersion,m=m(l._source),s.mutableSourceEagerHydrationData==null?s.mutableSourceEagerHydrationData=[l,m]:s.mutableSourceEagerHydrationData.push(l,m);return new Ll(s)},ni.render=function(n,s,l){if(!Il(s))throw Error(t(200));return Dl(null,n,s,!1,l)},ni.unmountComponentAtNode=function(n){if(!Il(n))throw Error(t(40));return n._reactRootContainer?(as(function(){Dl(null,null,n,!1,function(){n._reactRootContainer=null,n[Yi]=null})}),!0):!1},ni.unstable_batchedUpdates=Yu,ni.unstable_renderSubtreeIntoContainer=function(n,s,l,f){if(!Il(l))throw Error(t(200));if(n==null||n._reactInternals===void 0)throw Error(t(38));return Dl(n,s,l,!1,f)},ni.version="18.3.1-next-f1338f8080-20240426",ni}var ug;function sx(){if(ug)return af.exports;ug=1;function i(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(i)}catch(e){console.error(e)}}return i(),af.exports=rx(),af.exports}var fg;function ox(){if(fg)return Fl;fg=1;var i=sx();return Fl.createRoot=i.createRoot,Fl.hydrateRoot=i.hydrateRoot,Fl}var ax=ox();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Sh="174",lx=0,dg=1,cx=2,fv=1,ux=2,cr=3,$r=0,si=1,Di=2,jr=0,So=1,hg=2,pg=3,mg=4,fx=5,Ss=100,dx=101,hx=102,px=103,mx=104,gx=200,vx=201,_x=202,yx=203,Ed=204,wd=205,xx=206,Sx=207,Mx=208,Ex=209,wx=210,Tx=211,Cx=212,Ax=213,Rx=214,Td=0,Cd=1,Ad=2,To=3,Rd=4,bd=5,Pd=6,Nd=7,dv=0,bx=1,Px=2,Xr=0,Nx=1,Lx=2,Ix=3,Dx=4,Ux=5,Fx=6,hv=7,pv=300,Co=301,Ao=302,Ld=303,Id=304,Tc=306,Kr=1e3,Gr=1001,Dd=1002,di=1003,Ox=1004,Ol=1005,Fi=1006,uf=1007,Wr=1008,hr=1009,mv=1010,gv=1011,Ca=1012,Mh=1013,Es=1014,ur=1015,Pa=1016,Eh=1017,wh=1018,Ro=1020,vv=35902,_v=1021,yv=1022,Oi=1023,xv=1024,Sv=1025,Mo=1026,bo=1027,Mv=1028,Th=1029,Ev=1030,Ch=1031,Ah=1033,uc=33776,fc=33777,dc=33778,hc=33779,Ud=35840,Fd=35841,Od=35842,kd=35843,Bd=36196,zd=37492,Vd=37496,Hd=37808,Gd=37809,Wd=37810,jd=37811,Xd=37812,qd=37813,Yd=37814,$d=37815,Kd=37816,Jd=37817,Zd=37818,Qd=37819,eh=37820,th=37821,pc=36492,nh=36494,ih=36495,wv=36283,rh=36284,sh=36285,oh=36286,kx=3200,Bx=3201,Tv=0,zx=1,Hr="",Xn="srgb",Po="srgb-linear",xc="linear",jt="srgb",eo=7680,gg=519,Vx=512,Hx=513,Gx=514,Cv=515,Wx=516,jx=517,Xx=518,qx=519,vg=35044,_g="300 es",fr=2e3,Sc=2001;class Lo{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(t)===-1&&r[e].push(t)}hasEventListener(e,t){const r=this._listeners;return r===void 0?!1:r[e]!==void 0&&r[e].indexOf(t)!==-1}removeEventListener(e,t){const r=this._listeners;if(r===void 0)return;const o=r[e];if(o!==void 0){const a=o.indexOf(t);a!==-1&&o.splice(a,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const r=t[e.type];if(r!==void 0){e.target=this;const o=r.slice(0);for(let a=0,c=o.length;a<c;a++)o[a].call(this,e);e.target=null}}}const kn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ff=Math.PI/180,ah=180/Math.PI;function Io(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(kn[i&255]+kn[i>>8&255]+kn[i>>16&255]+kn[i>>24&255]+"-"+kn[e&255]+kn[e>>8&255]+"-"+kn[e>>16&15|64]+kn[e>>24&255]+"-"+kn[t&63|128]+kn[t>>8&255]+"-"+kn[t>>16&255]+kn[t>>24&255]+kn[r&255]+kn[r>>8&255]+kn[r>>16&255]+kn[r>>24&255]).toLowerCase()}function Ut(i,e,t){return Math.max(e,Math.min(t,i))}function Yx(i,e){return(i%e+e)%e}function df(i,e,t){return(1-t)*i+t*e}function ha(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ii(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class We{constructor(e=0,t=0){We.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,r=this.y,o=e.elements;return this.x=o[0]*t+o[3]*r+o[6],this.y=o[1]*t+o[4]*r+o[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ut(this.x,e.x,t.x),this.y=Ut(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ut(this.x,e,t),this.y=Ut(this.y,e,t),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Ut(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const r=this.dot(e)/t;return Math.acos(Ut(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,r=this.y-e.y;return t*t+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const r=Math.cos(t),o=Math.sin(t),a=this.x-e.x,c=this.y-e.y;return this.x=a*r-c*o+e.x,this.y=a*o+c*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Rt{constructor(e,t,r,o,a,c,u,d,h){Rt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,r,o,a,c,u,d,h)}set(e,t,r,o,a,c,u,d,h){const p=this.elements;return p[0]=e,p[1]=o,p[2]=u,p[3]=t,p[4]=a,p[5]=d,p[6]=r,p[7]=c,p[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],this}extractBasis(e,t,r){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const r=e.elements,o=t.elements,a=this.elements,c=r[0],u=r[3],d=r[6],h=r[1],p=r[4],v=r[7],g=r[2],y=r[5],M=r[8],E=o[0],S=o[3],_=o[6],T=o[1],A=o[4],C=o[7],z=o[2],F=o[5],I=o[8];return a[0]=c*E+u*T+d*z,a[3]=c*S+u*A+d*F,a[6]=c*_+u*C+d*I,a[1]=h*E+p*T+v*z,a[4]=h*S+p*A+v*F,a[7]=h*_+p*C+v*I,a[2]=g*E+y*T+M*z,a[5]=g*S+y*A+M*F,a[8]=g*_+y*C+M*I,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],r=e[1],o=e[2],a=e[3],c=e[4],u=e[5],d=e[6],h=e[7],p=e[8];return t*c*p-t*u*h-r*a*p+r*u*d+o*a*h-o*c*d}invert(){const e=this.elements,t=e[0],r=e[1],o=e[2],a=e[3],c=e[4],u=e[5],d=e[6],h=e[7],p=e[8],v=p*c-u*h,g=u*d-p*a,y=h*a-c*d,M=t*v+r*g+o*y;if(M===0)return this.set(0,0,0,0,0,0,0,0,0);const E=1/M;return e[0]=v*E,e[1]=(o*h-p*r)*E,e[2]=(u*r-o*c)*E,e[3]=g*E,e[4]=(p*t-o*d)*E,e[5]=(o*a-u*t)*E,e[6]=y*E,e[7]=(r*d-h*t)*E,e[8]=(c*t-r*a)*E,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,r,o,a,c,u){const d=Math.cos(a),h=Math.sin(a);return this.set(r*d,r*h,-r*(d*c+h*u)+c+e,-o*h,o*d,-o*(-h*c+d*u)+u+t,0,0,1),this}scale(e,t){return this.premultiply(hf.makeScale(e,t)),this}rotate(e){return this.premultiply(hf.makeRotation(-e)),this}translate(e,t){return this.premultiply(hf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,r,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,r=e.elements;for(let o=0;o<9;o++)if(t[o]!==r[o])return!1;return!0}fromArray(e,t=0){for(let r=0;r<9;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){const r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const hf=new Rt;function Av(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Mc(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function $x(){const i=Mc("canvas");return i.style.display="block",i}const yg={};function _s(i){i in yg||(yg[i]=!0,console.warn(i))}function Kx(i,e,t){return new Promise(function(r,o){function a(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:o();break;case i.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:r()}}setTimeout(a,t)})}function Jx(i){const e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Zx(i){const e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const xg=new Rt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Sg=new Rt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Qx(){const i={enabled:!0,workingColorSpace:Po,spaces:{},convert:function(o,a,c){return this.enabled===!1||a===c||!a||!c||(this.spaces[a].transfer===jt&&(o.r=dr(o.r),o.g=dr(o.g),o.b=dr(o.b)),this.spaces[a].primaries!==this.spaces[c].primaries&&(o.applyMatrix3(this.spaces[a].toXYZ),o.applyMatrix3(this.spaces[c].fromXYZ)),this.spaces[c].transfer===jt&&(o.r=Eo(o.r),o.g=Eo(o.g),o.b=Eo(o.b))),o},fromWorkingColorSpace:function(o,a){return this.convert(o,this.workingColorSpace,a)},toWorkingColorSpace:function(o,a){return this.convert(o,a,this.workingColorSpace)},getPrimaries:function(o){return this.spaces[o].primaries},getTransfer:function(o){return o===Hr?xc:this.spaces[o].transfer},getLuminanceCoefficients:function(o,a=this.workingColorSpace){return o.fromArray(this.spaces[a].luminanceCoefficients)},define:function(o){Object.assign(this.spaces,o)},_getMatrix:function(o,a,c){return o.copy(this.spaces[a].toXYZ).multiply(this.spaces[c].fromXYZ)},_getDrawingBufferColorSpace:function(o){return this.spaces[o].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(o=this.workingColorSpace){return this.spaces[o].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],r=[.3127,.329];return i.define({[Po]:{primaries:e,whitePoint:r,transfer:xc,toXYZ:xg,fromXYZ:Sg,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Xn},outputColorSpaceConfig:{drawingBufferColorSpace:Xn}},[Xn]:{primaries:e,whitePoint:r,transfer:jt,toXYZ:xg,fromXYZ:Sg,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Xn}}}),i}const Vt=Qx();function dr(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Eo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let to;class eS{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{to===void 0&&(to=Mc("canvas")),to.width=e.width,to.height=e.height;const r=to.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),t=to}return t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Mc("canvas");t.width=e.width,t.height=e.height;const r=t.getContext("2d");r.drawImage(e,0,0,e.width,e.height);const o=r.getImageData(0,0,e.width,e.height),a=o.data;for(let c=0;c<a.length;c++)a[c]=dr(a[c]/255)*255;return r.putImageData(o,0,0),t}else if(e.data){const t=e.data.slice(0);for(let r=0;r<t.length;r++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[r]=Math.floor(dr(t[r]/255)*255):t[r]=dr(t[r]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let tS=0;class Rh{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:tS++}),this.uuid=Io(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const r={uuid:this.uuid,url:""},o=this.data;if(o!==null){let a;if(Array.isArray(o)){a=[];for(let c=0,u=o.length;c<u;c++)o[c].isDataTexture?a.push(pf(o[c].image)):a.push(pf(o[c]))}else a=pf(o);r.url=a}return t||(e.images[this.uuid]=r),r}}function pf(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?eS.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let nS=0;class zn extends Lo{constructor(e=zn.DEFAULT_IMAGE,t=zn.DEFAULT_MAPPING,r=Gr,o=Gr,a=Fi,c=Wr,u=Oi,d=hr,h=zn.DEFAULT_ANISOTROPY,p=Hr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:nS++}),this.uuid=Io(),this.name="",this.source=new Rh(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=r,this.wrapT=o,this.magFilter=a,this.minFilter=c,this.anisotropy=h,this.format=u,this.internalFormat=null,this.type=d,this.offset=new We(0,0),this.repeat=new We(1,1),this.center=new We(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Rt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const r={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),t||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==pv)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Kr:e.x=e.x-Math.floor(e.x);break;case Gr:e.x=e.x<0?0:1;break;case Dd:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Kr:e.y=e.y-Math.floor(e.y);break;case Gr:e.y=e.y<0?0:1;break;case Dd:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}zn.DEFAULT_IMAGE=null;zn.DEFAULT_MAPPING=pv;zn.DEFAULT_ANISOTROPY=1;class ln{constructor(e=0,t=0,r=0,o=1){ln.prototype.isVector4=!0,this.x=e,this.y=t,this.z=r,this.w=o}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,r,o){return this.x=e,this.y=t,this.z=r,this.w=o,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,r=this.y,o=this.z,a=this.w,c=e.elements;return this.x=c[0]*t+c[4]*r+c[8]*o+c[12]*a,this.y=c[1]*t+c[5]*r+c[9]*o+c[13]*a,this.z=c[2]*t+c[6]*r+c[10]*o+c[14]*a,this.w=c[3]*t+c[7]*r+c[11]*o+c[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,r,o,a;const d=e.elements,h=d[0],p=d[4],v=d[8],g=d[1],y=d[5],M=d[9],E=d[2],S=d[6],_=d[10];if(Math.abs(p-g)<.01&&Math.abs(v-E)<.01&&Math.abs(M-S)<.01){if(Math.abs(p+g)<.1&&Math.abs(v+E)<.1&&Math.abs(M+S)<.1&&Math.abs(h+y+_-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const A=(h+1)/2,C=(y+1)/2,z=(_+1)/2,F=(p+g)/4,I=(v+E)/4,k=(M+S)/4;return A>C&&A>z?A<.01?(r=0,o=.707106781,a=.707106781):(r=Math.sqrt(A),o=F/r,a=I/r):C>z?C<.01?(r=.707106781,o=0,a=.707106781):(o=Math.sqrt(C),r=F/o,a=k/o):z<.01?(r=.707106781,o=.707106781,a=0):(a=Math.sqrt(z),r=I/a,o=k/a),this.set(r,o,a,t),this}let T=Math.sqrt((S-M)*(S-M)+(v-E)*(v-E)+(g-p)*(g-p));return Math.abs(T)<.001&&(T=1),this.x=(S-M)/T,this.y=(v-E)/T,this.z=(g-p)/T,this.w=Math.acos((h+y+_-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ut(this.x,e.x,t.x),this.y=Ut(this.y,e.y,t.y),this.z=Ut(this.z,e.z,t.z),this.w=Ut(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ut(this.x,e,t),this.y=Ut(this.y,e,t),this.z=Ut(this.z,e,t),this.w=Ut(this.w,e,t),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Ut(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this.w=e.w+(t.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class iS extends Lo{constructor(e=1,t=1,r={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new ln(0,0,e,t),this.scissorTest=!1,this.viewport=new ln(0,0,e,t);const o={width:e,height:t,depth:1};r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Fi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},r);const a=new zn(o,r.mapping,r.wrapS,r.wrapT,r.magFilter,r.minFilter,r.format,r.type,r.anisotropy,r.colorSpace);a.flipY=!1,a.generateMipmaps=r.generateMipmaps,a.internalFormat=r.internalFormat,this.textures=[];const c=r.count;for(let u=0;u<c;u++)this.textures[u]=a.clone(),this.textures[u].isRenderTargetTexture=!0,this.textures[u].renderTarget=this;this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=r.depthTexture,this.samples=r.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,r=1){if(this.width!==e||this.height!==t||this.depth!==r){this.width=e,this.height=t,this.depth=r;for(let o=0,a=this.textures.length;o<a;o++)this.textures[o].image.width=e,this.textures[o].image.height=t,this.textures[o].image.depth=r;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,r=e.textures.length;t<r;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const o=Object.assign({},e.textures[t].image);this.textures[t].source=new Rh(o)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ws extends iS{constructor(e=1,t=1,r={}){super(e,t,r),this.isWebGLRenderTarget=!0}}class Rv extends zn{constructor(e=null,t=1,r=1,o=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:r,depth:o},this.magFilter=di,this.minFilter=di,this.wrapR=Gr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class rS extends zn{constructor(e=null,t=1,r=1,o=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:r,depth:o},this.magFilter=di,this.minFilter=di,this.wrapR=Gr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class pr{constructor(e=0,t=0,r=0,o=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=r,this._w=o}static slerpFlat(e,t,r,o,a,c,u){let d=r[o+0],h=r[o+1],p=r[o+2],v=r[o+3];const g=a[c+0],y=a[c+1],M=a[c+2],E=a[c+3];if(u===0){e[t+0]=d,e[t+1]=h,e[t+2]=p,e[t+3]=v;return}if(u===1){e[t+0]=g,e[t+1]=y,e[t+2]=M,e[t+3]=E;return}if(v!==E||d!==g||h!==y||p!==M){let S=1-u;const _=d*g+h*y+p*M+v*E,T=_>=0?1:-1,A=1-_*_;if(A>Number.EPSILON){const z=Math.sqrt(A),F=Math.atan2(z,_*T);S=Math.sin(S*F)/z,u=Math.sin(u*F)/z}const C=u*T;if(d=d*S+g*C,h=h*S+y*C,p=p*S+M*C,v=v*S+E*C,S===1-u){const z=1/Math.sqrt(d*d+h*h+p*p+v*v);d*=z,h*=z,p*=z,v*=z}}e[t]=d,e[t+1]=h,e[t+2]=p,e[t+3]=v}static multiplyQuaternionsFlat(e,t,r,o,a,c){const u=r[o],d=r[o+1],h=r[o+2],p=r[o+3],v=a[c],g=a[c+1],y=a[c+2],M=a[c+3];return e[t]=u*M+p*v+d*y-h*g,e[t+1]=d*M+p*g+h*v-u*y,e[t+2]=h*M+p*y+u*g-d*v,e[t+3]=p*M-u*v-d*g-h*y,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,r,o){return this._x=e,this._y=t,this._z=r,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const r=e._x,o=e._y,a=e._z,c=e._order,u=Math.cos,d=Math.sin,h=u(r/2),p=u(o/2),v=u(a/2),g=d(r/2),y=d(o/2),M=d(a/2);switch(c){case"XYZ":this._x=g*p*v+h*y*M,this._y=h*y*v-g*p*M,this._z=h*p*M+g*y*v,this._w=h*p*v-g*y*M;break;case"YXZ":this._x=g*p*v+h*y*M,this._y=h*y*v-g*p*M,this._z=h*p*M-g*y*v,this._w=h*p*v+g*y*M;break;case"ZXY":this._x=g*p*v-h*y*M,this._y=h*y*v+g*p*M,this._z=h*p*M+g*y*v,this._w=h*p*v-g*y*M;break;case"ZYX":this._x=g*p*v-h*y*M,this._y=h*y*v+g*p*M,this._z=h*p*M-g*y*v,this._w=h*p*v+g*y*M;break;case"YZX":this._x=g*p*v+h*y*M,this._y=h*y*v+g*p*M,this._z=h*p*M-g*y*v,this._w=h*p*v-g*y*M;break;case"XZY":this._x=g*p*v-h*y*M,this._y=h*y*v-g*p*M,this._z=h*p*M+g*y*v,this._w=h*p*v+g*y*M;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+c)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const r=t/2,o=Math.sin(r);return this._x=e.x*o,this._y=e.y*o,this._z=e.z*o,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,r=t[0],o=t[4],a=t[8],c=t[1],u=t[5],d=t[9],h=t[2],p=t[6],v=t[10],g=r+u+v;if(g>0){const y=.5/Math.sqrt(g+1);this._w=.25/y,this._x=(p-d)*y,this._y=(a-h)*y,this._z=(c-o)*y}else if(r>u&&r>v){const y=2*Math.sqrt(1+r-u-v);this._w=(p-d)/y,this._x=.25*y,this._y=(o+c)/y,this._z=(a+h)/y}else if(u>v){const y=2*Math.sqrt(1+u-r-v);this._w=(a-h)/y,this._x=(o+c)/y,this._y=.25*y,this._z=(d+p)/y}else{const y=2*Math.sqrt(1+v-r-u);this._w=(c-o)/y,this._x=(a+h)/y,this._y=(d+p)/y,this._z=.25*y}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let r=e.dot(t)+1;return r<Number.EPSILON?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ut(this.dot(e),-1,1)))}rotateTowards(e,t){const r=this.angleTo(e);if(r===0)return this;const o=Math.min(1,t/r);return this.slerp(e,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const r=e._x,o=e._y,a=e._z,c=e._w,u=t._x,d=t._y,h=t._z,p=t._w;return this._x=r*p+c*u+o*h-a*d,this._y=o*p+c*d+a*u-r*h,this._z=a*p+c*h+r*d-o*u,this._w=c*p-r*u-o*d-a*h,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const r=this._x,o=this._y,a=this._z,c=this._w;let u=c*e._w+r*e._x+o*e._y+a*e._z;if(u<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,u=-u):this.copy(e),u>=1)return this._w=c,this._x=r,this._y=o,this._z=a,this;const d=1-u*u;if(d<=Number.EPSILON){const y=1-t;return this._w=y*c+t*this._w,this._x=y*r+t*this._x,this._y=y*o+t*this._y,this._z=y*a+t*this._z,this.normalize(),this}const h=Math.sqrt(d),p=Math.atan2(h,u),v=Math.sin((1-t)*p)/h,g=Math.sin(t*p)/h;return this._w=c*v+this._w*g,this._x=r*v+this._x*g,this._y=o*v+this._y*g,this._z=a*v+this._z*g,this._onChangeCallback(),this}slerpQuaternions(e,t,r){return this.copy(e).slerp(t,r)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),r=Math.random(),o=Math.sqrt(1-r),a=Math.sqrt(r);return this.set(o*Math.sin(e),o*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class q{constructor(e=0,t=0,r=0){q.prototype.isVector3=!0,this.x=e,this.y=t,this.z=r}set(e,t,r){return r===void 0&&(r=this.z),this.x=e,this.y=t,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Mg.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Mg.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,r=this.y,o=this.z,a=e.elements;return this.x=a[0]*t+a[3]*r+a[6]*o,this.y=a[1]*t+a[4]*r+a[7]*o,this.z=a[2]*t+a[5]*r+a[8]*o,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,r=this.y,o=this.z,a=e.elements,c=1/(a[3]*t+a[7]*r+a[11]*o+a[15]);return this.x=(a[0]*t+a[4]*r+a[8]*o+a[12])*c,this.y=(a[1]*t+a[5]*r+a[9]*o+a[13])*c,this.z=(a[2]*t+a[6]*r+a[10]*o+a[14])*c,this}applyQuaternion(e){const t=this.x,r=this.y,o=this.z,a=e.x,c=e.y,u=e.z,d=e.w,h=2*(c*o-u*r),p=2*(u*t-a*o),v=2*(a*r-c*t);return this.x=t+d*h+c*v-u*p,this.y=r+d*p+u*h-a*v,this.z=o+d*v+a*p-c*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,r=this.y,o=this.z,a=e.elements;return this.x=a[0]*t+a[4]*r+a[8]*o,this.y=a[1]*t+a[5]*r+a[9]*o,this.z=a[2]*t+a[6]*r+a[10]*o,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ut(this.x,e.x,t.x),this.y=Ut(this.y,e.y,t.y),this.z=Ut(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ut(this.x,e,t),this.y=Ut(this.y,e,t),this.z=Ut(this.z,e,t),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Ut(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const r=e.x,o=e.y,a=e.z,c=t.x,u=t.y,d=t.z;return this.x=o*d-a*u,this.y=a*c-r*d,this.z=r*u-o*c,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const r=e.dot(this)/t;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return mf.copy(this).projectOnVector(e),this.sub(mf)}reflect(e){return this.sub(mf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const r=this.dot(e)/t;return Math.acos(Ut(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,r=this.y-e.y,o=this.z-e.z;return t*t+r*r+o*o}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,r){const o=Math.sin(t)*e;return this.x=o*Math.sin(r),this.y=Math.cos(t)*e,this.z=o*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,r){return this.x=e*Math.sin(t),this.y=r,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),o=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=r,this.z=o,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,r=Math.sqrt(1-t*t);return this.x=r*Math.cos(e),this.y=t,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const mf=new q,Mg=new pr;class Na{constructor(e=new q(1/0,1/0,1/0),t=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t+=3)this.expandByPoint(Ni.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,r=e.count;t<r;t++)this.expandByPoint(Ni.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const r=Ni.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const r=e.geometry;if(r!==void 0){const a=r.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let c=0,u=a.count;c<u;c++)e.isMesh===!0?e.getVertexPosition(c,Ni):Ni.fromBufferAttribute(a,c),Ni.applyMatrix4(e.matrixWorld),this.expandByPoint(Ni);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),kl.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),kl.copy(r.boundingBox)),kl.applyMatrix4(e.matrixWorld),this.union(kl)}const o=e.children;for(let a=0,c=o.length;a<c;a++)this.expandByObject(o[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ni),Ni.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,r;return e.normal.x>0?(t=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),t<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(pa),Bl.subVectors(this.max,pa),no.subVectors(e.a,pa),io.subVectors(e.b,pa),ro.subVectors(e.c,pa),Dr.subVectors(io,no),Ur.subVectors(ro,io),fs.subVectors(no,ro);let t=[0,-Dr.z,Dr.y,0,-Ur.z,Ur.y,0,-fs.z,fs.y,Dr.z,0,-Dr.x,Ur.z,0,-Ur.x,fs.z,0,-fs.x,-Dr.y,Dr.x,0,-Ur.y,Ur.x,0,-fs.y,fs.x,0];return!gf(t,no,io,ro,Bl)||(t=[1,0,0,0,1,0,0,0,1],!gf(t,no,io,ro,Bl))?!1:(zl.crossVectors(Dr,Ur),t=[zl.x,zl.y,zl.z],gf(t,no,io,ro,Bl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ni).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ni).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(nr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),nr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),nr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),nr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),nr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),nr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),nr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),nr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(nr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const nr=[new q,new q,new q,new q,new q,new q,new q,new q],Ni=new q,kl=new Na,no=new q,io=new q,ro=new q,Dr=new q,Ur=new q,fs=new q,pa=new q,Bl=new q,zl=new q,ds=new q;function gf(i,e,t,r,o){for(let a=0,c=i.length-3;a<=c;a+=3){ds.fromArray(i,a);const u=o.x*Math.abs(ds.x)+o.y*Math.abs(ds.y)+o.z*Math.abs(ds.z),d=e.dot(ds),h=t.dot(ds),p=r.dot(ds);if(Math.max(-Math.max(d,h,p),Math.min(d,h,p))>u)return!1}return!0}const sS=new Na,ma=new q,vf=new q;class bh{constructor(e=new q,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const r=this.center;t!==void 0?r.copy(t):sS.setFromPoints(e).getCenter(r);let o=0;for(let a=0,c=e.length;a<c;a++)o=Math.max(o,r.distanceToSquared(e[a]));return this.radius=Math.sqrt(o),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const r=this.center.distanceToSquared(e);return t.copy(e),r>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ma.subVectors(e,this.center);const t=ma.lengthSq();if(t>this.radius*this.radius){const r=Math.sqrt(t),o=(r-this.radius)*.5;this.center.addScaledVector(ma,o/r),this.radius+=o}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(vf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ma.copy(e.center).add(vf)),this.expandByPoint(ma.copy(e.center).sub(vf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const ir=new q,_f=new q,Vl=new q,Fr=new q,yf=new q,Hl=new q,xf=new q;class bv{constructor(e=new q,t=new q(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ir)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const r=t.dot(this.direction);return r<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=ir.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ir.copy(this.origin).addScaledVector(this.direction,t),ir.distanceToSquared(e))}distanceSqToSegment(e,t,r,o){_f.copy(e).add(t).multiplyScalar(.5),Vl.copy(t).sub(e).normalize(),Fr.copy(this.origin).sub(_f);const a=e.distanceTo(t)*.5,c=-this.direction.dot(Vl),u=Fr.dot(this.direction),d=-Fr.dot(Vl),h=Fr.lengthSq(),p=Math.abs(1-c*c);let v,g,y,M;if(p>0)if(v=c*d-u,g=c*u-d,M=a*p,v>=0)if(g>=-M)if(g<=M){const E=1/p;v*=E,g*=E,y=v*(v+c*g+2*u)+g*(c*v+g+2*d)+h}else g=a,v=Math.max(0,-(c*g+u)),y=-v*v+g*(g+2*d)+h;else g=-a,v=Math.max(0,-(c*g+u)),y=-v*v+g*(g+2*d)+h;else g<=-M?(v=Math.max(0,-(-c*a+u)),g=v>0?-a:Math.min(Math.max(-a,-d),a),y=-v*v+g*(g+2*d)+h):g<=M?(v=0,g=Math.min(Math.max(-a,-d),a),y=g*(g+2*d)+h):(v=Math.max(0,-(c*a+u)),g=v>0?a:Math.min(Math.max(-a,-d),a),y=-v*v+g*(g+2*d)+h);else g=c>0?-a:a,v=Math.max(0,-(c*g+u)),y=-v*v+g*(g+2*d)+h;return r&&r.copy(this.origin).addScaledVector(this.direction,v),o&&o.copy(_f).addScaledVector(Vl,g),y}intersectSphere(e,t){ir.subVectors(e.center,this.origin);const r=ir.dot(this.direction),o=ir.dot(ir)-r*r,a=e.radius*e.radius;if(o>a)return null;const c=Math.sqrt(a-o),u=r-c,d=r+c;return d<0?null:u<0?this.at(d,t):this.at(u,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(e.normal)+e.constant)/t;return r>=0?r:null}intersectPlane(e,t){const r=this.distanceToPlane(e);return r===null?null:this.at(r,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let r,o,a,c,u,d;const h=1/this.direction.x,p=1/this.direction.y,v=1/this.direction.z,g=this.origin;return h>=0?(r=(e.min.x-g.x)*h,o=(e.max.x-g.x)*h):(r=(e.max.x-g.x)*h,o=(e.min.x-g.x)*h),p>=0?(a=(e.min.y-g.y)*p,c=(e.max.y-g.y)*p):(a=(e.max.y-g.y)*p,c=(e.min.y-g.y)*p),r>c||a>o||((a>r||isNaN(r))&&(r=a),(c<o||isNaN(o))&&(o=c),v>=0?(u=(e.min.z-g.z)*v,d=(e.max.z-g.z)*v):(u=(e.max.z-g.z)*v,d=(e.min.z-g.z)*v),r>d||u>o)||((u>r||r!==r)&&(r=u),(d<o||o!==o)&&(o=d),o<0)?null:this.at(r>=0?r:o,t)}intersectsBox(e){return this.intersectBox(e,ir)!==null}intersectTriangle(e,t,r,o,a){yf.subVectors(t,e),Hl.subVectors(r,e),xf.crossVectors(yf,Hl);let c=this.direction.dot(xf),u;if(c>0){if(o)return null;u=1}else if(c<0)u=-1,c=-c;else return null;Fr.subVectors(this.origin,e);const d=u*this.direction.dot(Hl.crossVectors(Fr,Hl));if(d<0)return null;const h=u*this.direction.dot(yf.cross(Fr));if(h<0||d+h>c)return null;const p=-u*Fr.dot(xf);return p<0?null:this.at(p/c,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Zt{constructor(e,t,r,o,a,c,u,d,h,p,v,g,y,M,E,S){Zt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,r,o,a,c,u,d,h,p,v,g,y,M,E,S)}set(e,t,r,o,a,c,u,d,h,p,v,g,y,M,E,S){const _=this.elements;return _[0]=e,_[4]=t,_[8]=r,_[12]=o,_[1]=a,_[5]=c,_[9]=u,_[13]=d,_[2]=h,_[6]=p,_[10]=v,_[14]=g,_[3]=y,_[7]=M,_[11]=E,_[15]=S,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Zt().fromArray(this.elements)}copy(e){const t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],t[9]=r[9],t[10]=r[10],t[11]=r[11],t[12]=r[12],t[13]=r[13],t[14]=r[14],t[15]=r[15],this}copyPosition(e){const t=this.elements,r=e.elements;return t[12]=r[12],t[13]=r[13],t[14]=r[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,r){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(e,t,r){return this.set(e.x,t.x,r.x,0,e.y,t.y,r.y,0,e.z,t.z,r.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,r=e.elements,o=1/so.setFromMatrixColumn(e,0).length(),a=1/so.setFromMatrixColumn(e,1).length(),c=1/so.setFromMatrixColumn(e,2).length();return t[0]=r[0]*o,t[1]=r[1]*o,t[2]=r[2]*o,t[3]=0,t[4]=r[4]*a,t[5]=r[5]*a,t[6]=r[6]*a,t[7]=0,t[8]=r[8]*c,t[9]=r[9]*c,t[10]=r[10]*c,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,r=e.x,o=e.y,a=e.z,c=Math.cos(r),u=Math.sin(r),d=Math.cos(o),h=Math.sin(o),p=Math.cos(a),v=Math.sin(a);if(e.order==="XYZ"){const g=c*p,y=c*v,M=u*p,E=u*v;t[0]=d*p,t[4]=-d*v,t[8]=h,t[1]=y+M*h,t[5]=g-E*h,t[9]=-u*d,t[2]=E-g*h,t[6]=M+y*h,t[10]=c*d}else if(e.order==="YXZ"){const g=d*p,y=d*v,M=h*p,E=h*v;t[0]=g+E*u,t[4]=M*u-y,t[8]=c*h,t[1]=c*v,t[5]=c*p,t[9]=-u,t[2]=y*u-M,t[6]=E+g*u,t[10]=c*d}else if(e.order==="ZXY"){const g=d*p,y=d*v,M=h*p,E=h*v;t[0]=g-E*u,t[4]=-c*v,t[8]=M+y*u,t[1]=y+M*u,t[5]=c*p,t[9]=E-g*u,t[2]=-c*h,t[6]=u,t[10]=c*d}else if(e.order==="ZYX"){const g=c*p,y=c*v,M=u*p,E=u*v;t[0]=d*p,t[4]=M*h-y,t[8]=g*h+E,t[1]=d*v,t[5]=E*h+g,t[9]=y*h-M,t[2]=-h,t[6]=u*d,t[10]=c*d}else if(e.order==="YZX"){const g=c*d,y=c*h,M=u*d,E=u*h;t[0]=d*p,t[4]=E-g*v,t[8]=M*v+y,t[1]=v,t[5]=c*p,t[9]=-u*p,t[2]=-h*p,t[6]=y*v+M,t[10]=g-E*v}else if(e.order==="XZY"){const g=c*d,y=c*h,M=u*d,E=u*h;t[0]=d*p,t[4]=-v,t[8]=h*p,t[1]=g*v+E,t[5]=c*p,t[9]=y*v-M,t[2]=M*v-y,t[6]=u*p,t[10]=E*v+g}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(oS,e,aS)}lookAt(e,t,r){const o=this.elements;return ui.subVectors(e,t),ui.lengthSq()===0&&(ui.z=1),ui.normalize(),Or.crossVectors(r,ui),Or.lengthSq()===0&&(Math.abs(r.z)===1?ui.x+=1e-4:ui.z+=1e-4,ui.normalize(),Or.crossVectors(r,ui)),Or.normalize(),Gl.crossVectors(ui,Or),o[0]=Or.x,o[4]=Gl.x,o[8]=ui.x,o[1]=Or.y,o[5]=Gl.y,o[9]=ui.y,o[2]=Or.z,o[6]=Gl.z,o[10]=ui.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const r=e.elements,o=t.elements,a=this.elements,c=r[0],u=r[4],d=r[8],h=r[12],p=r[1],v=r[5],g=r[9],y=r[13],M=r[2],E=r[6],S=r[10],_=r[14],T=r[3],A=r[7],C=r[11],z=r[15],F=o[0],I=o[4],k=o[8],b=o[12],w=o[1],L=o[5],W=o[9],H=o[13],j=o[2],le=o[6],Q=o[10],J=o[14],V=o[3],oe=o[7],te=o[11],B=o[15];return a[0]=c*F+u*w+d*j+h*V,a[4]=c*I+u*L+d*le+h*oe,a[8]=c*k+u*W+d*Q+h*te,a[12]=c*b+u*H+d*J+h*B,a[1]=p*F+v*w+g*j+y*V,a[5]=p*I+v*L+g*le+y*oe,a[9]=p*k+v*W+g*Q+y*te,a[13]=p*b+v*H+g*J+y*B,a[2]=M*F+E*w+S*j+_*V,a[6]=M*I+E*L+S*le+_*oe,a[10]=M*k+E*W+S*Q+_*te,a[14]=M*b+E*H+S*J+_*B,a[3]=T*F+A*w+C*j+z*V,a[7]=T*I+A*L+C*le+z*oe,a[11]=T*k+A*W+C*Q+z*te,a[15]=T*b+A*H+C*J+z*B,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],r=e[4],o=e[8],a=e[12],c=e[1],u=e[5],d=e[9],h=e[13],p=e[2],v=e[6],g=e[10],y=e[14],M=e[3],E=e[7],S=e[11],_=e[15];return M*(+a*d*v-o*h*v-a*u*g+r*h*g+o*u*y-r*d*y)+E*(+t*d*y-t*h*g+a*c*g-o*c*y+o*h*p-a*d*p)+S*(+t*h*v-t*u*y-a*c*v+r*c*y+a*u*p-r*h*p)+_*(-o*u*p-t*d*v+t*u*g+o*c*v-r*c*g+r*d*p)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,r){const o=this.elements;return e.isVector3?(o[12]=e.x,o[13]=e.y,o[14]=e.z):(o[12]=e,o[13]=t,o[14]=r),this}invert(){const e=this.elements,t=e[0],r=e[1],o=e[2],a=e[3],c=e[4],u=e[5],d=e[6],h=e[7],p=e[8],v=e[9],g=e[10],y=e[11],M=e[12],E=e[13],S=e[14],_=e[15],T=v*S*h-E*g*h+E*d*y-u*S*y-v*d*_+u*g*_,A=M*g*h-p*S*h-M*d*y+c*S*y+p*d*_-c*g*_,C=p*E*h-M*v*h+M*u*y-c*E*y-p*u*_+c*v*_,z=M*v*d-p*E*d-M*u*g+c*E*g+p*u*S-c*v*S,F=t*T+r*A+o*C+a*z;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const I=1/F;return e[0]=T*I,e[1]=(E*g*a-v*S*a-E*o*y+r*S*y+v*o*_-r*g*_)*I,e[2]=(u*S*a-E*d*a+E*o*h-r*S*h-u*o*_+r*d*_)*I,e[3]=(v*d*a-u*g*a-v*o*h+r*g*h+u*o*y-r*d*y)*I,e[4]=A*I,e[5]=(p*S*a-M*g*a+M*o*y-t*S*y-p*o*_+t*g*_)*I,e[6]=(M*d*a-c*S*a-M*o*h+t*S*h+c*o*_-t*d*_)*I,e[7]=(c*g*a-p*d*a+p*o*h-t*g*h-c*o*y+t*d*y)*I,e[8]=C*I,e[9]=(M*v*a-p*E*a-M*r*y+t*E*y+p*r*_-t*v*_)*I,e[10]=(c*E*a-M*u*a+M*r*h-t*E*h-c*r*_+t*u*_)*I,e[11]=(p*u*a-c*v*a-p*r*h+t*v*h+c*r*y-t*u*y)*I,e[12]=z*I,e[13]=(p*E*o-M*v*o+M*r*g-t*E*g-p*r*S+t*v*S)*I,e[14]=(M*u*o-c*E*o-M*r*d+t*E*d+c*r*S-t*u*S)*I,e[15]=(c*v*o-p*u*o+p*r*d-t*v*d-c*r*g+t*u*g)*I,this}scale(e){const t=this.elements,r=e.x,o=e.y,a=e.z;return t[0]*=r,t[4]*=o,t[8]*=a,t[1]*=r,t[5]*=o,t[9]*=a,t[2]*=r,t[6]*=o,t[10]*=a,t[3]*=r,t[7]*=o,t[11]*=a,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],o=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,r,o))}makeTranslation(e,t,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,r,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,t,-r,0,0,r,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,0,r,0,0,1,0,0,-r,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,0,r,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const r=Math.cos(t),o=Math.sin(t),a=1-r,c=e.x,u=e.y,d=e.z,h=a*c,p=a*u;return this.set(h*c+r,h*u-o*d,h*d+o*u,0,h*u+o*d,p*u+r,p*d-o*c,0,h*d-o*u,p*d+o*c,a*d*d+r,0,0,0,0,1),this}makeScale(e,t,r){return this.set(e,0,0,0,0,t,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,t,r,o,a,c){return this.set(1,r,a,0,e,1,c,0,t,o,1,0,0,0,0,1),this}compose(e,t,r){const o=this.elements,a=t._x,c=t._y,u=t._z,d=t._w,h=a+a,p=c+c,v=u+u,g=a*h,y=a*p,M=a*v,E=c*p,S=c*v,_=u*v,T=d*h,A=d*p,C=d*v,z=r.x,F=r.y,I=r.z;return o[0]=(1-(E+_))*z,o[1]=(y+C)*z,o[2]=(M-A)*z,o[3]=0,o[4]=(y-C)*F,o[5]=(1-(g+_))*F,o[6]=(S+T)*F,o[7]=0,o[8]=(M+A)*I,o[9]=(S-T)*I,o[10]=(1-(g+E))*I,o[11]=0,o[12]=e.x,o[13]=e.y,o[14]=e.z,o[15]=1,this}decompose(e,t,r){const o=this.elements;let a=so.set(o[0],o[1],o[2]).length();const c=so.set(o[4],o[5],o[6]).length(),u=so.set(o[8],o[9],o[10]).length();this.determinant()<0&&(a=-a),e.x=o[12],e.y=o[13],e.z=o[14],Li.copy(this);const h=1/a,p=1/c,v=1/u;return Li.elements[0]*=h,Li.elements[1]*=h,Li.elements[2]*=h,Li.elements[4]*=p,Li.elements[5]*=p,Li.elements[6]*=p,Li.elements[8]*=v,Li.elements[9]*=v,Li.elements[10]*=v,t.setFromRotationMatrix(Li),r.x=a,r.y=c,r.z=u,this}makePerspective(e,t,r,o,a,c,u=fr){const d=this.elements,h=2*a/(t-e),p=2*a/(r-o),v=(t+e)/(t-e),g=(r+o)/(r-o);let y,M;if(u===fr)y=-(c+a)/(c-a),M=-2*c*a/(c-a);else if(u===Sc)y=-c/(c-a),M=-c*a/(c-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+u);return d[0]=h,d[4]=0,d[8]=v,d[12]=0,d[1]=0,d[5]=p,d[9]=g,d[13]=0,d[2]=0,d[6]=0,d[10]=y,d[14]=M,d[3]=0,d[7]=0,d[11]=-1,d[15]=0,this}makeOrthographic(e,t,r,o,a,c,u=fr){const d=this.elements,h=1/(t-e),p=1/(r-o),v=1/(c-a),g=(t+e)*h,y=(r+o)*p;let M,E;if(u===fr)M=(c+a)*v,E=-2*v;else if(u===Sc)M=a*v,E=-1*v;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+u);return d[0]=2*h,d[4]=0,d[8]=0,d[12]=-g,d[1]=0,d[5]=2*p,d[9]=0,d[13]=-y,d[2]=0,d[6]=0,d[10]=E,d[14]=-M,d[3]=0,d[7]=0,d[11]=0,d[15]=1,this}equals(e){const t=this.elements,r=e.elements;for(let o=0;o<16;o++)if(t[o]!==r[o])return!1;return!0}fromArray(e,t=0){for(let r=0;r<16;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){const r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e[t+9]=r[9],e[t+10]=r[10],e[t+11]=r[11],e[t+12]=r[12],e[t+13]=r[13],e[t+14]=r[14],e[t+15]=r[15],e}}const so=new q,Li=new Zt,oS=new q(0,0,0),aS=new q(1,1,1),Or=new q,Gl=new q,ui=new q,Eg=new Zt,wg=new pr;class Xi{constructor(e=0,t=0,r=0,o=Xi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=r,this._order=o}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,r,o=this._order){return this._x=e,this._y=t,this._z=r,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,r=!0){const o=e.elements,a=o[0],c=o[4],u=o[8],d=o[1],h=o[5],p=o[9],v=o[2],g=o[6],y=o[10];switch(t){case"XYZ":this._y=Math.asin(Ut(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(-p,y),this._z=Math.atan2(-c,a)):(this._x=Math.atan2(g,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Ut(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(u,y),this._z=Math.atan2(d,h)):(this._y=Math.atan2(-v,a),this._z=0);break;case"ZXY":this._x=Math.asin(Ut(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(-v,y),this._z=Math.atan2(-c,h)):(this._y=0,this._z=Math.atan2(d,a));break;case"ZYX":this._y=Math.asin(-Ut(v,-1,1)),Math.abs(v)<.9999999?(this._x=Math.atan2(g,y),this._z=Math.atan2(d,a)):(this._x=0,this._z=Math.atan2(-c,h));break;case"YZX":this._z=Math.asin(Ut(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-p,h),this._y=Math.atan2(-v,a)):(this._x=0,this._y=Math.atan2(u,y));break;case"XZY":this._z=Math.asin(-Ut(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(g,h),this._y=Math.atan2(u,a)):(this._x=Math.atan2(-p,y),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,r){return Eg.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Eg,t,r)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return wg.setFromEuler(this),this.setFromQuaternion(wg,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Xi.DEFAULT_ORDER="XYZ";let Ph=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},lS=0;const Tg=new q,oo=new pr,rr=new Zt,Wl=new q,ga=new q,cS=new q,uS=new pr,Cg=new q(1,0,0),Ag=new q(0,1,0),Rg=new q(0,0,1),bg={type:"added"},fS={type:"removed"},ao={type:"childadded",child:null},Sf={type:"childremoved",child:null};class Vn extends Lo{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:lS++}),this.uuid=Io(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Vn.DEFAULT_UP.clone();const e=new q,t=new Xi,r=new pr,o=new q(1,1,1);function a(){r.setFromEuler(t,!1)}function c(){t.setFromQuaternion(r,void 0,!1)}t._onChange(a),r._onChange(c),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new Zt},normalMatrix:{value:new Rt}}),this.matrix=new Zt,this.matrixWorld=new Zt,this.matrixAutoUpdate=Vn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Vn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ph,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return oo.setFromAxisAngle(e,t),this.quaternion.multiply(oo),this}rotateOnWorldAxis(e,t){return oo.setFromAxisAngle(e,t),this.quaternion.premultiply(oo),this}rotateX(e){return this.rotateOnAxis(Cg,e)}rotateY(e){return this.rotateOnAxis(Ag,e)}rotateZ(e){return this.rotateOnAxis(Rg,e)}translateOnAxis(e,t){return Tg.copy(e).applyQuaternion(this.quaternion),this.position.add(Tg.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Cg,e)}translateY(e){return this.translateOnAxis(Ag,e)}translateZ(e){return this.translateOnAxis(Rg,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(rr.copy(this.matrixWorld).invert())}lookAt(e,t,r){e.isVector3?Wl.copy(e):Wl.set(e,t,r);const o=this.parent;this.updateWorldMatrix(!0,!1),ga.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?rr.lookAt(ga,Wl,this.up):rr.lookAt(Wl,ga,this.up),this.quaternion.setFromRotationMatrix(rr),o&&(rr.extractRotation(o.matrixWorld),oo.setFromRotationMatrix(rr),this.quaternion.premultiply(oo.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(bg),ao.child=e,this.dispatchEvent(ao),ao.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(fS),Sf.child=e,this.dispatchEvent(Sf),Sf.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),rr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),rr.multiply(e.parent.matrixWorld)),e.applyMatrix4(rr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(bg),ao.child=e,this.dispatchEvent(ao),ao.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let r=0,o=this.children.length;r<o;r++){const c=this.children[r].getObjectByProperty(e,t);if(c!==void 0)return c}}getObjectsByProperty(e,t,r=[]){this[e]===t&&r.push(this);const o=this.children;for(let a=0,c=o.length;a<c;a++)o[a].getObjectsByProperty(e,t,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ga,e,cS),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ga,uS,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].updateMatrixWorld(e)}updateWorldMatrix(e,t){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const o=this.children;for(let a=0,c=o.length;a<c;a++)o[a].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",r={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const o={};o.uuid=this.uuid,o.type=this.type,this.name!==""&&(o.name=this.name),this.castShadow===!0&&(o.castShadow=!0),this.receiveShadow===!0&&(o.receiveShadow=!0),this.visible===!1&&(o.visible=!1),this.frustumCulled===!1&&(o.frustumCulled=!1),this.renderOrder!==0&&(o.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(o.matrixAutoUpdate=!1),this.isInstancedMesh&&(o.type="InstancedMesh",o.count=this.count,o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.visibility=this._visibility,o.active=this._active,o.bounds=this._bounds.map(u=>({boxInitialized:u.boxInitialized,boxMin:u.box.min.toArray(),boxMax:u.box.max.toArray(),sphereInitialized:u.sphereInitialized,sphereRadius:u.sphere.radius,sphereCenter:u.sphere.center.toArray()})),o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.geometryCount=this._geometryCount,o.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(o.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(o.boundingSphere={center:o.boundingSphere.center.toArray(),radius:o.boundingSphere.radius}),this.boundingBox!==null&&(o.boundingBox={min:o.boundingBox.min.toArray(),max:o.boundingBox.max.toArray()}));function a(u,d){return u[d.uuid]===void 0&&(u[d.uuid]=d.toJSON(e)),d.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=a(e.geometries,this.geometry);const u=this.geometry.parameters;if(u!==void 0&&u.shapes!==void 0){const d=u.shapes;if(Array.isArray(d))for(let h=0,p=d.length;h<p;h++){const v=d[h];a(e.shapes,v)}else a(e.shapes,d)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const u=[];for(let d=0,h=this.material.length;d<h;d++)u.push(a(e.materials,this.material[d]));o.material=u}else o.material=a(e.materials,this.material);if(this.children.length>0){o.children=[];for(let u=0;u<this.children.length;u++)o.children.push(this.children[u].toJSON(e).object)}if(this.animations.length>0){o.animations=[];for(let u=0;u<this.animations.length;u++){const d=this.animations[u];o.animations.push(a(e.animations,d))}}if(t){const u=c(e.geometries),d=c(e.materials),h=c(e.textures),p=c(e.images),v=c(e.shapes),g=c(e.skeletons),y=c(e.animations),M=c(e.nodes);u.length>0&&(r.geometries=u),d.length>0&&(r.materials=d),h.length>0&&(r.textures=h),p.length>0&&(r.images=p),v.length>0&&(r.shapes=v),g.length>0&&(r.skeletons=g),y.length>0&&(r.animations=y),M.length>0&&(r.nodes=M)}return r.object=o,r;function c(u){const d=[];for(const h in u){const p=u[h];delete p.metadata,d.push(p)}return d}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let r=0;r<e.children.length;r++){const o=e.children[r];this.add(o.clone())}return this}}Vn.DEFAULT_UP=new q(0,1,0);Vn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Vn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Ii=new q,sr=new q,Mf=new q,or=new q,lo=new q,co=new q,Pg=new q,Ef=new q,wf=new q,Tf=new q,Cf=new ln,Af=new ln,Rf=new ln;class Ui{constructor(e=new q,t=new q,r=new q){this.a=e,this.b=t,this.c=r}static getNormal(e,t,r,o){o.subVectors(r,t),Ii.subVectors(e,t),o.cross(Ii);const a=o.lengthSq();return a>0?o.multiplyScalar(1/Math.sqrt(a)):o.set(0,0,0)}static getBarycoord(e,t,r,o,a){Ii.subVectors(o,t),sr.subVectors(r,t),Mf.subVectors(e,t);const c=Ii.dot(Ii),u=Ii.dot(sr),d=Ii.dot(Mf),h=sr.dot(sr),p=sr.dot(Mf),v=c*h-u*u;if(v===0)return a.set(0,0,0),null;const g=1/v,y=(h*d-u*p)*g,M=(c*p-u*d)*g;return a.set(1-y-M,M,y)}static containsPoint(e,t,r,o){return this.getBarycoord(e,t,r,o,or)===null?!1:or.x>=0&&or.y>=0&&or.x+or.y<=1}static getInterpolation(e,t,r,o,a,c,u,d){return this.getBarycoord(e,t,r,o,or)===null?(d.x=0,d.y=0,"z"in d&&(d.z=0),"w"in d&&(d.w=0),null):(d.setScalar(0),d.addScaledVector(a,or.x),d.addScaledVector(c,or.y),d.addScaledVector(u,or.z),d)}static getInterpolatedAttribute(e,t,r,o,a,c){return Cf.setScalar(0),Af.setScalar(0),Rf.setScalar(0),Cf.fromBufferAttribute(e,t),Af.fromBufferAttribute(e,r),Rf.fromBufferAttribute(e,o),c.setScalar(0),c.addScaledVector(Cf,a.x),c.addScaledVector(Af,a.y),c.addScaledVector(Rf,a.z),c}static isFrontFacing(e,t,r,o){return Ii.subVectors(r,t),sr.subVectors(e,t),Ii.cross(sr).dot(o)<0}set(e,t,r){return this.a.copy(e),this.b.copy(t),this.c.copy(r),this}setFromPointsAndIndices(e,t,r,o){return this.a.copy(e[t]),this.b.copy(e[r]),this.c.copy(e[o]),this}setFromAttributeAndIndices(e,t,r,o){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,o),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ii.subVectors(this.c,this.b),sr.subVectors(this.a,this.b),Ii.cross(sr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Ui.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Ui.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,r,o,a){return Ui.getInterpolation(e,this.a,this.b,this.c,t,r,o,a)}containsPoint(e){return Ui.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Ui.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const r=this.a,o=this.b,a=this.c;let c,u;lo.subVectors(o,r),co.subVectors(a,r),Ef.subVectors(e,r);const d=lo.dot(Ef),h=co.dot(Ef);if(d<=0&&h<=0)return t.copy(r);wf.subVectors(e,o);const p=lo.dot(wf),v=co.dot(wf);if(p>=0&&v<=p)return t.copy(o);const g=d*v-p*h;if(g<=0&&d>=0&&p<=0)return c=d/(d-p),t.copy(r).addScaledVector(lo,c);Tf.subVectors(e,a);const y=lo.dot(Tf),M=co.dot(Tf);if(M>=0&&y<=M)return t.copy(a);const E=y*h-d*M;if(E<=0&&h>=0&&M<=0)return u=h/(h-M),t.copy(r).addScaledVector(co,u);const S=p*M-y*v;if(S<=0&&v-p>=0&&y-M>=0)return Pg.subVectors(a,o),u=(v-p)/(v-p+(y-M)),t.copy(o).addScaledVector(Pg,u);const _=1/(S+E+g);return c=E*_,u=g*_,t.copy(r).addScaledVector(lo,c).addScaledVector(co,u)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Pv={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},kr={h:0,s:0,l:0},jl={h:0,s:0,l:0};function bf(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Ft{constructor(e,t,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,r)}set(e,t,r){if(t===void 0&&r===void 0){const o=e;o&&o.isColor?this.copy(o):typeof o=="number"?this.setHex(o):typeof o=="string"&&this.setStyle(o)}else this.setRGB(e,t,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Xn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Vt.toWorkingColorSpace(this,t),this}setRGB(e,t,r,o=Vt.workingColorSpace){return this.r=e,this.g=t,this.b=r,Vt.toWorkingColorSpace(this,o),this}setHSL(e,t,r,o=Vt.workingColorSpace){if(e=Yx(e,1),t=Ut(t,0,1),r=Ut(r,0,1),t===0)this.r=this.g=this.b=r;else{const a=r<=.5?r*(1+t):r+t-r*t,c=2*r-a;this.r=bf(c,a,e+1/3),this.g=bf(c,a,e),this.b=bf(c,a,e-1/3)}return Vt.toWorkingColorSpace(this,o),this}setStyle(e,t=Xn){function r(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(e)){let a;const c=o[1],u=o[2];switch(c){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(u))return r(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(u))return r(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(u))return r(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(e)){const a=o[1],c=a.length;if(c===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(c===6)return this.setHex(parseInt(a,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Xn){const r=Pv[e.toLowerCase()];return r!==void 0?this.setHex(r,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=dr(e.r),this.g=dr(e.g),this.b=dr(e.b),this}copyLinearToSRGB(e){return this.r=Eo(e.r),this.g=Eo(e.g),this.b=Eo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Xn){return Vt.fromWorkingColorSpace(Bn.copy(this),e),Math.round(Ut(Bn.r*255,0,255))*65536+Math.round(Ut(Bn.g*255,0,255))*256+Math.round(Ut(Bn.b*255,0,255))}getHexString(e=Xn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Vt.workingColorSpace){Vt.fromWorkingColorSpace(Bn.copy(this),t);const r=Bn.r,o=Bn.g,a=Bn.b,c=Math.max(r,o,a),u=Math.min(r,o,a);let d,h;const p=(u+c)/2;if(u===c)d=0,h=0;else{const v=c-u;switch(h=p<=.5?v/(c+u):v/(2-c-u),c){case r:d=(o-a)/v+(o<a?6:0);break;case o:d=(a-r)/v+2;break;case a:d=(r-o)/v+4;break}d/=6}return e.h=d,e.s=h,e.l=p,e}getRGB(e,t=Vt.workingColorSpace){return Vt.fromWorkingColorSpace(Bn.copy(this),t),e.r=Bn.r,e.g=Bn.g,e.b=Bn.b,e}getStyle(e=Xn){Vt.fromWorkingColorSpace(Bn.copy(this),e);const t=Bn.r,r=Bn.g,o=Bn.b;return e!==Xn?`color(${e} ${t.toFixed(3)} ${r.toFixed(3)} ${o.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(r*255)},${Math.round(o*255)})`}offsetHSL(e,t,r){return this.getHSL(kr),this.setHSL(kr.h+e,kr.s+t,kr.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,r){return this.r=e.r+(t.r-e.r)*r,this.g=e.g+(t.g-e.g)*r,this.b=e.b+(t.b-e.b)*r,this}lerpHSL(e,t){this.getHSL(kr),e.getHSL(jl);const r=df(kr.h,jl.h,t),o=df(kr.s,jl.s,t),a=df(kr.l,jl.l,t);return this.setHSL(r,o,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,r=this.g,o=this.b,a=e.elements;return this.r=a[0]*t+a[3]*r+a[6]*o,this.g=a[1]*t+a[4]*r+a[7]*o,this.b=a[2]*t+a[5]*r+a[8]*o,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Bn=new Ft;Ft.NAMES=Pv;let dS=0;class La extends Lo{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:dS++}),this.uuid=Io(),this.name="",this.type="Material",this.blending=So,this.side=$r,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ed,this.blendDst=wd,this.blendEquation=Ss,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ft(0,0,0),this.blendAlpha=0,this.depthFunc=To,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=gg,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=eo,this.stencilZFail=eo,this.stencilZPass=eo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const r=e[t];if(r===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const o=this[t];if(o===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}o&&o.isColor?o.set(r):o&&o.isVector3&&r&&r.isVector3?o.copy(r):this[t]=r}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const r={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==So&&(r.blending=this.blending),this.side!==$r&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==Ed&&(r.blendSrc=this.blendSrc),this.blendDst!==wd&&(r.blendDst=this.blendDst),this.blendEquation!==Ss&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==To&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==gg&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==eo&&(r.stencilFail=this.stencilFail),this.stencilZFail!==eo&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==eo&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function o(a){const c=[];for(const u in a){const d=a[u];delete d.metadata,c.push(d)}return c}if(t){const a=o(e.textures),c=o(e.images);a.length>0&&(r.textures=a),c.length>0&&(r.images=c)}return r}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let r=null;if(t!==null){const o=t.length;r=new Array(o);for(let a=0;a!==o;++a)r[a]=t[a].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Nh extends La{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xi,this.combine=dv,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const pn=new q,Xl=new We;let hS=0;class hi{constructor(e,t,r=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:hS++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=r,this.usage=vg,this.updateRanges=[],this.gpuType=ur,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,r){e*=this.itemSize,r*=t.itemSize;for(let o=0,a=this.itemSize;o<a;o++)this.array[e+o]=t.array[r+o];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,r=this.count;t<r;t++)Xl.fromBufferAttribute(this,t),Xl.applyMatrix3(e),this.setXY(t,Xl.x,Xl.y);else if(this.itemSize===3)for(let t=0,r=this.count;t<r;t++)pn.fromBufferAttribute(this,t),pn.applyMatrix3(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}applyMatrix4(e){for(let t=0,r=this.count;t<r;t++)pn.fromBufferAttribute(this,t),pn.applyMatrix4(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}applyNormalMatrix(e){for(let t=0,r=this.count;t<r;t++)pn.fromBufferAttribute(this,t),pn.applyNormalMatrix(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}transformDirection(e){for(let t=0,r=this.count;t<r;t++)pn.fromBufferAttribute(this,t),pn.transformDirection(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let r=this.array[e*this.itemSize+t];return this.normalized&&(r=ha(r,this.array)),r}setComponent(e,t,r){return this.normalized&&(r=ii(r,this.array)),this.array[e*this.itemSize+t]=r,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ha(t,this.array)),t}setX(e,t){return this.normalized&&(t=ii(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ha(t,this.array)),t}setY(e,t){return this.normalized&&(t=ii(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ha(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ii(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ha(t,this.array)),t}setW(e,t){return this.normalized&&(t=ii(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,r){return e*=this.itemSize,this.normalized&&(t=ii(t,this.array),r=ii(r,this.array)),this.array[e+0]=t,this.array[e+1]=r,this}setXYZ(e,t,r,o){return e*=this.itemSize,this.normalized&&(t=ii(t,this.array),r=ii(r,this.array),o=ii(o,this.array)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=o,this}setXYZW(e,t,r,o,a){return e*=this.itemSize,this.normalized&&(t=ii(t,this.array),r=ii(r,this.array),o=ii(o,this.array),a=ii(a,this.array)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=o,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==vg&&(e.usage=this.usage),e}}class Nv extends hi{constructor(e,t,r){super(new Uint16Array(e),t,r)}}class Lv extends hi{constructor(e,t,r){super(new Uint32Array(e),t,r)}}class qn extends hi{constructor(e,t,r){super(new Float32Array(e),t,r)}}let pS=0;const Ei=new Zt,Pf=new Vn,uo=new q,fi=new Na,va=new Na,Cn=new q;class ki extends Lo{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:pS++}),this.uuid=Io(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Av(e)?Lv:Nv)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,r=0){this.groups.push({start:e,count:t,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const a=new Rt().getNormalMatrix(e);r.applyNormalMatrix(a),r.needsUpdate=!0}const o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(e),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ei.makeRotationFromQuaternion(e),this.applyMatrix4(Ei),this}rotateX(e){return Ei.makeRotationX(e),this.applyMatrix4(Ei),this}rotateY(e){return Ei.makeRotationY(e),this.applyMatrix4(Ei),this}rotateZ(e){return Ei.makeRotationZ(e),this.applyMatrix4(Ei),this}translate(e,t,r){return Ei.makeTranslation(e,t,r),this.applyMatrix4(Ei),this}scale(e,t,r){return Ei.makeScale(e,t,r),this.applyMatrix4(Ei),this}lookAt(e){return Pf.lookAt(e),Pf.updateMatrix(),this.applyMatrix4(Pf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(uo).negate(),this.translate(uo.x,uo.y,uo.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const r=[];for(let o=0,a=e.length;o<a;o++){const c=e[o];r.push(c.x,c.y,c.z||0)}this.setAttribute("position",new qn(r,3))}else{const r=Math.min(e.length,t.count);for(let o=0;o<r;o++){const a=e[o];t.setXYZ(o,a.x,a.y,a.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Na);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];fi.setFromBufferAttribute(a),this.morphTargetsRelative?(Cn.addVectors(this.boundingBox.min,fi.min),this.boundingBox.expandByPoint(Cn),Cn.addVectors(this.boundingBox.max,fi.max),this.boundingBox.expandByPoint(Cn)):(this.boundingBox.expandByPoint(fi.min),this.boundingBox.expandByPoint(fi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bh);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(e){const r=this.boundingSphere.center;if(fi.setFromBufferAttribute(e),t)for(let a=0,c=t.length;a<c;a++){const u=t[a];va.setFromBufferAttribute(u),this.morphTargetsRelative?(Cn.addVectors(fi.min,va.min),fi.expandByPoint(Cn),Cn.addVectors(fi.max,va.max),fi.expandByPoint(Cn)):(fi.expandByPoint(va.min),fi.expandByPoint(va.max))}fi.getCenter(r);let o=0;for(let a=0,c=e.count;a<c;a++)Cn.fromBufferAttribute(e,a),o=Math.max(o,r.distanceToSquared(Cn));if(t)for(let a=0,c=t.length;a<c;a++){const u=t[a],d=this.morphTargetsRelative;for(let h=0,p=u.count;h<p;h++)Cn.fromBufferAttribute(u,h),d&&(uo.fromBufferAttribute(e,h),Cn.add(uo)),o=Math.max(o,r.distanceToSquared(Cn))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=t.position,o=t.normal,a=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new hi(new Float32Array(4*r.count),4));const c=this.getAttribute("tangent"),u=[],d=[];for(let k=0;k<r.count;k++)u[k]=new q,d[k]=new q;const h=new q,p=new q,v=new q,g=new We,y=new We,M=new We,E=new q,S=new q;function _(k,b,w){h.fromBufferAttribute(r,k),p.fromBufferAttribute(r,b),v.fromBufferAttribute(r,w),g.fromBufferAttribute(a,k),y.fromBufferAttribute(a,b),M.fromBufferAttribute(a,w),p.sub(h),v.sub(h),y.sub(g),M.sub(g);const L=1/(y.x*M.y-M.x*y.y);isFinite(L)&&(E.copy(p).multiplyScalar(M.y).addScaledVector(v,-y.y).multiplyScalar(L),S.copy(v).multiplyScalar(y.x).addScaledVector(p,-M.x).multiplyScalar(L),u[k].add(E),u[b].add(E),u[w].add(E),d[k].add(S),d[b].add(S),d[w].add(S))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let k=0,b=T.length;k<b;++k){const w=T[k],L=w.start,W=w.count;for(let H=L,j=L+W;H<j;H+=3)_(e.getX(H+0),e.getX(H+1),e.getX(H+2))}const A=new q,C=new q,z=new q,F=new q;function I(k){z.fromBufferAttribute(o,k),F.copy(z);const b=u[k];A.copy(b),A.sub(z.multiplyScalar(z.dot(b))).normalize(),C.crossVectors(F,b);const L=C.dot(d[k])<0?-1:1;c.setXYZW(k,A.x,A.y,A.z,L)}for(let k=0,b=T.length;k<b;++k){const w=T[k],L=w.start,W=w.count;for(let H=L,j=L+W;H<j;H+=3)I(e.getX(H+0)),I(e.getX(H+1)),I(e.getX(H+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new hi(new Float32Array(t.count*3),3),this.setAttribute("normal",r);else for(let g=0,y=r.count;g<y;g++)r.setXYZ(g,0,0,0);const o=new q,a=new q,c=new q,u=new q,d=new q,h=new q,p=new q,v=new q;if(e)for(let g=0,y=e.count;g<y;g+=3){const M=e.getX(g+0),E=e.getX(g+1),S=e.getX(g+2);o.fromBufferAttribute(t,M),a.fromBufferAttribute(t,E),c.fromBufferAttribute(t,S),p.subVectors(c,a),v.subVectors(o,a),p.cross(v),u.fromBufferAttribute(r,M),d.fromBufferAttribute(r,E),h.fromBufferAttribute(r,S),u.add(p),d.add(p),h.add(p),r.setXYZ(M,u.x,u.y,u.z),r.setXYZ(E,d.x,d.y,d.z),r.setXYZ(S,h.x,h.y,h.z)}else for(let g=0,y=t.count;g<y;g+=3)o.fromBufferAttribute(t,g+0),a.fromBufferAttribute(t,g+1),c.fromBufferAttribute(t,g+2),p.subVectors(c,a),v.subVectors(o,a),p.cross(v),r.setXYZ(g+0,p.x,p.y,p.z),r.setXYZ(g+1,p.x,p.y,p.z),r.setXYZ(g+2,p.x,p.y,p.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,r=e.count;t<r;t++)Cn.fromBufferAttribute(e,t),Cn.normalize(),e.setXYZ(t,Cn.x,Cn.y,Cn.z)}toNonIndexed(){function e(u,d){const h=u.array,p=u.itemSize,v=u.normalized,g=new h.constructor(d.length*p);let y=0,M=0;for(let E=0,S=d.length;E<S;E++){u.isInterleavedBufferAttribute?y=d[E]*u.data.stride+u.offset:y=d[E]*p;for(let _=0;_<p;_++)g[M++]=h[y++]}return new hi(g,p,v)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new ki,r=this.index.array,o=this.attributes;for(const u in o){const d=o[u],h=e(d,r);t.setAttribute(u,h)}const a=this.morphAttributes;for(const u in a){const d=[],h=a[u];for(let p=0,v=h.length;p<v;p++){const g=h[p],y=e(g,r);d.push(y)}t.morphAttributes[u]=d}t.morphTargetsRelative=this.morphTargetsRelative;const c=this.groups;for(let u=0,d=c.length;u<d;u++){const h=c[u];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const d=this.parameters;for(const h in d)d[h]!==void 0&&(e[h]=d[h]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const r=this.attributes;for(const d in r){const h=r[d];e.data.attributes[d]=h.toJSON(e.data)}const o={};let a=!1;for(const d in this.morphAttributes){const h=this.morphAttributes[d],p=[];for(let v=0,g=h.length;v<g;v++){const y=h[v];p.push(y.toJSON(e.data))}p.length>0&&(o[d]=p,a=!0)}a&&(e.data.morphAttributes=o,e.data.morphTargetsRelative=this.morphTargetsRelative);const c=this.groups;c.length>0&&(e.data.groups=JSON.parse(JSON.stringify(c)));const u=this.boundingSphere;return u!==null&&(e.data.boundingSphere={center:u.center.toArray(),radius:u.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const r=e.index;r!==null&&this.setIndex(r.clone(t));const o=e.attributes;for(const h in o){const p=o[h];this.setAttribute(h,p.clone(t))}const a=e.morphAttributes;for(const h in a){const p=[],v=a[h];for(let g=0,y=v.length;g<y;g++)p.push(v[g].clone(t));this.morphAttributes[h]=p}this.morphTargetsRelative=e.morphTargetsRelative;const c=e.groups;for(let h=0,p=c.length;h<p;h++){const v=c[h];this.addGroup(v.start,v.count,v.materialIndex)}const u=e.boundingBox;u!==null&&(this.boundingBox=u.clone());const d=e.boundingSphere;return d!==null&&(this.boundingSphere=d.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ng=new Zt,hs=new bv,ql=new bh,Lg=new q,Yl=new q,$l=new q,Kl=new q,Nf=new q,Jl=new q,Ig=new q,Zl=new q;class In extends Vn{constructor(e=new ki,t=new Nh){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){const o=t[r[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,c=o.length;a<c;a++){const u=o[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[u]=a}}}}getVertexPosition(e,t){const r=this.geometry,o=r.attributes.position,a=r.morphAttributes.position,c=r.morphTargetsRelative;t.fromBufferAttribute(o,e);const u=this.morphTargetInfluences;if(a&&u){Jl.set(0,0,0);for(let d=0,h=a.length;d<h;d++){const p=u[d],v=a[d];p!==0&&(Nf.fromBufferAttribute(v,e),c?Jl.addScaledVector(Nf,p):Jl.addScaledVector(Nf.sub(t),p))}t.add(Jl)}return t}raycast(e,t){const r=this.geometry,o=this.material,a=this.matrixWorld;o!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),ql.copy(r.boundingSphere),ql.applyMatrix4(a),hs.copy(e.ray).recast(e.near),!(ql.containsPoint(hs.origin)===!1&&(hs.intersectSphere(ql,Lg)===null||hs.origin.distanceToSquared(Lg)>(e.far-e.near)**2))&&(Ng.copy(a).invert(),hs.copy(e.ray).applyMatrix4(Ng),!(r.boundingBox!==null&&hs.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,t,hs)))}_computeIntersections(e,t,r){let o;const a=this.geometry,c=this.material,u=a.index,d=a.attributes.position,h=a.attributes.uv,p=a.attributes.uv1,v=a.attributes.normal,g=a.groups,y=a.drawRange;if(u!==null)if(Array.isArray(c))for(let M=0,E=g.length;M<E;M++){const S=g[M],_=c[S.materialIndex],T=Math.max(S.start,y.start),A=Math.min(u.count,Math.min(S.start+S.count,y.start+y.count));for(let C=T,z=A;C<z;C+=3){const F=u.getX(C),I=u.getX(C+1),k=u.getX(C+2);o=Ql(this,_,e,r,h,p,v,F,I,k),o&&(o.faceIndex=Math.floor(C/3),o.face.materialIndex=S.materialIndex,t.push(o))}}else{const M=Math.max(0,y.start),E=Math.min(u.count,y.start+y.count);for(let S=M,_=E;S<_;S+=3){const T=u.getX(S),A=u.getX(S+1),C=u.getX(S+2);o=Ql(this,c,e,r,h,p,v,T,A,C),o&&(o.faceIndex=Math.floor(S/3),t.push(o))}}else if(d!==void 0)if(Array.isArray(c))for(let M=0,E=g.length;M<E;M++){const S=g[M],_=c[S.materialIndex],T=Math.max(S.start,y.start),A=Math.min(d.count,Math.min(S.start+S.count,y.start+y.count));for(let C=T,z=A;C<z;C+=3){const F=C,I=C+1,k=C+2;o=Ql(this,_,e,r,h,p,v,F,I,k),o&&(o.faceIndex=Math.floor(C/3),o.face.materialIndex=S.materialIndex,t.push(o))}}else{const M=Math.max(0,y.start),E=Math.min(d.count,y.start+y.count);for(let S=M,_=E;S<_;S+=3){const T=S,A=S+1,C=S+2;o=Ql(this,c,e,r,h,p,v,T,A,C),o&&(o.faceIndex=Math.floor(S/3),t.push(o))}}}}function mS(i,e,t,r,o,a,c,u){let d;if(e.side===si?d=r.intersectTriangle(c,a,o,!0,u):d=r.intersectTriangle(o,a,c,e.side===$r,u),d===null)return null;Zl.copy(u),Zl.applyMatrix4(i.matrixWorld);const h=t.ray.origin.distanceTo(Zl);return h<t.near||h>t.far?null:{distance:h,point:Zl.clone(),object:i}}function Ql(i,e,t,r,o,a,c,u,d,h){i.getVertexPosition(u,Yl),i.getVertexPosition(d,$l),i.getVertexPosition(h,Kl);const p=mS(i,e,t,r,Yl,$l,Kl,Ig);if(p){const v=new q;Ui.getBarycoord(Ig,Yl,$l,Kl,v),o&&(p.uv=Ui.getInterpolatedAttribute(o,u,d,h,v,new We)),a&&(p.uv1=Ui.getInterpolatedAttribute(a,u,d,h,v,new We)),c&&(p.normal=Ui.getInterpolatedAttribute(c,u,d,h,v,new q),p.normal.dot(r.direction)>0&&p.normal.multiplyScalar(-1));const g={a:u,b:d,c:h,normal:new q,materialIndex:0};Ui.getNormal(Yl,$l,Kl,g.normal),p.face=g,p.barycoord=v}return p}class Ia extends ki{constructor(e=1,t=1,r=1,o=1,a=1,c=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:r,widthSegments:o,heightSegments:a,depthSegments:c};const u=this;o=Math.floor(o),a=Math.floor(a),c=Math.floor(c);const d=[],h=[],p=[],v=[];let g=0,y=0;M("z","y","x",-1,-1,r,t,e,c,a,0),M("z","y","x",1,-1,r,t,-e,c,a,1),M("x","z","y",1,1,e,r,t,o,c,2),M("x","z","y",1,-1,e,r,-t,o,c,3),M("x","y","z",1,-1,e,t,r,o,a,4),M("x","y","z",-1,-1,e,t,-r,o,a,5),this.setIndex(d),this.setAttribute("position",new qn(h,3)),this.setAttribute("normal",new qn(p,3)),this.setAttribute("uv",new qn(v,2));function M(E,S,_,T,A,C,z,F,I,k,b){const w=C/I,L=z/k,W=C/2,H=z/2,j=F/2,le=I+1,Q=k+1;let J=0,V=0;const oe=new q;for(let te=0;te<Q;te++){const B=te*L-H;for(let se=0;se<le;se++){const Ue=se*w-W;oe[E]=Ue*T,oe[S]=B*A,oe[_]=j,h.push(oe.x,oe.y,oe.z),oe[E]=0,oe[S]=0,oe[_]=F>0?1:-1,p.push(oe.x,oe.y,oe.z),v.push(se/I),v.push(1-te/k),J+=1}}for(let te=0;te<k;te++)for(let B=0;B<I;B++){const se=g+B+le*te,Ue=g+B+le*(te+1),ne=g+(B+1)+le*(te+1),ye=g+(B+1)+le*te;d.push(se,Ue,ye),d.push(Ue,ne,ye),V+=6}u.addGroup(y,V,b),y+=V,g+=J}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ia(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function No(i){const e={};for(const t in i){e[t]={};for(const r in i[t]){const o=i[t][r];o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)?o.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][r]=null):e[t][r]=o.clone():Array.isArray(o)?e[t][r]=o.slice():e[t][r]=o}}return e}function jn(i){const e={};for(let t=0;t<i.length;t++){const r=No(i[t]);for(const o in r)e[o]=r[o]}return e}function gS(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Iv(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Vt.workingColorSpace}const vS={clone:No,merge:jn};var _S=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,yS=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Jr extends La{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_S,this.fragmentShader=yS,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=No(e.uniforms),this.uniformsGroups=gS(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const o in this.uniforms){const c=this.uniforms[o].value;c&&c.isTexture?t.uniforms[o]={type:"t",value:c.toJSON(e).uuid}:c&&c.isColor?t.uniforms[o]={type:"c",value:c.getHex()}:c&&c.isVector2?t.uniforms[o]={type:"v2",value:c.toArray()}:c&&c.isVector3?t.uniforms[o]={type:"v3",value:c.toArray()}:c&&c.isVector4?t.uniforms[o]={type:"v4",value:c.toArray()}:c&&c.isMatrix3?t.uniforms[o]={type:"m3",value:c.toArray()}:c&&c.isMatrix4?t.uniforms[o]={type:"m4",value:c.toArray()}:t.uniforms[o]={value:c}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const r={};for(const o in this.extensions)this.extensions[o]===!0&&(r[o]=!0);return Object.keys(r).length>0&&(t.extensions=r),t}}class Dv extends Vn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Zt,this.projectionMatrix=new Zt,this.projectionMatrixInverse=new Zt,this.coordinateSystem=fr}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Br=new q,Dg=new We,Ug=new We;class wi extends Dv{constructor(e=50,t=1,r=.1,o=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=o,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=ah*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ff*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ah*2*Math.atan(Math.tan(ff*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,r){Br.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Br.x,Br.y).multiplyScalar(-e/Br.z),Br.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(Br.x,Br.y).multiplyScalar(-e/Br.z)}getViewSize(e,t){return this.getViewBounds(e,Dg,Ug),t.subVectors(Ug,Dg)}setViewOffset(e,t,r,o,a,c){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=o,this.view.width=a,this.view.height=c,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(ff*.5*this.fov)/this.zoom,r=2*t,o=this.aspect*r,a=-.5*o;const c=this.view;if(this.view!==null&&this.view.enabled){const d=c.fullWidth,h=c.fullHeight;a+=c.offsetX*o/d,t-=c.offsetY*r/h,o*=c.width/d,r*=c.height/h}const u=this.filmOffset;u!==0&&(a+=e*u/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+o,t,t-r,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const fo=-90,ho=1;class xS extends Vn{constructor(e,t,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const o=new wi(fo,ho,e,t);o.layers=this.layers,this.add(o);const a=new wi(fo,ho,e,t);a.layers=this.layers,this.add(a);const c=new wi(fo,ho,e,t);c.layers=this.layers,this.add(c);const u=new wi(fo,ho,e,t);u.layers=this.layers,this.add(u);const d=new wi(fo,ho,e,t);d.layers=this.layers,this.add(d);const h=new wi(fo,ho,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[r,o,a,c,u,d]=t;for(const h of t)this.remove(h);if(e===fr)r.up.set(0,1,0),r.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),c.up.set(0,0,1),c.lookAt(0,-1,0),u.up.set(0,1,0),u.lookAt(0,0,1),d.up.set(0,1,0),d.lookAt(0,0,-1);else if(e===Sc)r.up.set(0,-1,0),r.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),c.up.set(0,0,-1),c.lookAt(0,-1,0),u.up.set(0,-1,0),u.lookAt(0,0,1),d.up.set(0,-1,0),d.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:o}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[a,c,u,d,h,p]=this.children,v=e.getRenderTarget(),g=e.getActiveCubeFace(),y=e.getActiveMipmapLevel(),M=e.xr.enabled;e.xr.enabled=!1;const E=r.texture.generateMipmaps;r.texture.generateMipmaps=!1,e.setRenderTarget(r,0,o),e.render(t,a),e.setRenderTarget(r,1,o),e.render(t,c),e.setRenderTarget(r,2,o),e.render(t,u),e.setRenderTarget(r,3,o),e.render(t,d),e.setRenderTarget(r,4,o),e.render(t,h),r.texture.generateMipmaps=E,e.setRenderTarget(r,5,o),e.render(t,p),e.setRenderTarget(v,g,y),e.xr.enabled=M,r.texture.needsPMREMUpdate=!0}}class Uv extends zn{constructor(e,t,r,o,a,c,u,d,h,p){e=e!==void 0?e:[],t=t!==void 0?t:Co,super(e,t,r,o,a,c,u,d,h,p),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class SS extends ws{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const r={width:e,height:e,depth:1},o=[r,r,r,r,r,r];this.texture=new Uv(o,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Fi}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},o=new Ia(5,5,5),a=new Jr({name:"CubemapFromEquirect",uniforms:No(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:si,blending:jr});a.uniforms.tEquirect.value=t;const c=new In(o,a),u=t.minFilter;return t.minFilter===Wr&&(t.minFilter=Fi),new xS(1,10,this).update(e,c),t.minFilter=u,c.geometry.dispose(),c.material.dispose(),this}clear(e,t,r,o){const a=e.getRenderTarget();for(let c=0;c<6;c++)e.setRenderTarget(this,c),e.clear(t,r,o);e.setRenderTarget(a)}}class _o extends Vn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const MS={type:"move"};class Lf{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _o,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _o,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _o,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const r of e.hand.values())this._getHandJoint(t,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,r){let o=null,a=null,c=null;const u=this._targetRay,d=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){c=!0;for(const E of e.hand.values()){const S=t.getJointPose(E,r),_=this._getHandJoint(h,E);S!==null&&(_.matrix.fromArray(S.transform.matrix),_.matrix.decompose(_.position,_.rotation,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=S.radius),_.visible=S!==null}const p=h.joints["index-finger-tip"],v=h.joints["thumb-tip"],g=p.position.distanceTo(v.position),y=.02,M=.005;h.inputState.pinching&&g>y+M?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&g<=y-M&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else d!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,r),a!==null&&(d.matrix.fromArray(a.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,a.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(a.linearVelocity)):d.hasLinearVelocity=!1,a.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(a.angularVelocity)):d.hasAngularVelocity=!1));u!==null&&(o=t.getPose(e.targetRaySpace,r),o===null&&a!==null&&(o=a),o!==null&&(u.matrix.fromArray(o.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,o.linearVelocity?(u.hasLinearVelocity=!0,u.linearVelocity.copy(o.linearVelocity)):u.hasLinearVelocity=!1,o.angularVelocity?(u.hasAngularVelocity=!0,u.angularVelocity.copy(o.angularVelocity)):u.hasAngularVelocity=!1,this.dispatchEvent(MS)))}return u!==null&&(u.visible=o!==null),d!==null&&(d.visible=a!==null),h!==null&&(h.visible=c!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const r=new _o;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[t.jointName]=r,e.add(r)}return e.joints[t.jointName]}}class Fv extends Vn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Xi,this.environmentIntensity=1,this.environmentRotation=new Xi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class ES extends zn{constructor(e=null,t=1,r=1,o,a,c,u,d,h=di,p=di,v,g){super(null,c,u,d,h,p,o,a,v,g),this.isDataTexture=!0,this.image={data:e,width:t,height:r},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const If=new q,wS=new q,TS=new Rt;class ys{constructor(e=new q(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,r,o){return this.normal.set(e,t,r),this.constant=o,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,r){const o=If.subVectors(r,t).cross(wS.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(o,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const r=e.delta(If),o=this.normal.dot(r);if(o===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/o;return a<0||a>1?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return t<0&&r>0||r<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const r=t||TS.getNormalMatrix(e),o=this.coplanarPoint(If).applyMatrix4(e),a=this.normal.applyMatrix3(r).normalize();return this.constant=-o.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ps=new bh,ec=new q;class Lh{constructor(e=new ys,t=new ys,r=new ys,o=new ys,a=new ys,c=new ys){this.planes=[e,t,r,o,a,c]}set(e,t,r,o,a,c){const u=this.planes;return u[0].copy(e),u[1].copy(t),u[2].copy(r),u[3].copy(o),u[4].copy(a),u[5].copy(c),this}copy(e){const t=this.planes;for(let r=0;r<6;r++)t[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,t=fr){const r=this.planes,o=e.elements,a=o[0],c=o[1],u=o[2],d=o[3],h=o[4],p=o[5],v=o[6],g=o[7],y=o[8],M=o[9],E=o[10],S=o[11],_=o[12],T=o[13],A=o[14],C=o[15];if(r[0].setComponents(d-a,g-h,S-y,C-_).normalize(),r[1].setComponents(d+a,g+h,S+y,C+_).normalize(),r[2].setComponents(d+c,g+p,S+M,C+T).normalize(),r[3].setComponents(d-c,g-p,S-M,C-T).normalize(),r[4].setComponents(d-u,g-v,S-E,C-A).normalize(),t===fr)r[5].setComponents(d+u,g+v,S+E,C+A).normalize();else if(t===Sc)r[5].setComponents(u,v,E,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ps.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ps.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ps)}intersectsSprite(e){return ps.center.set(0,0,0),ps.radius=.7071067811865476,ps.applyMatrix4(e.matrixWorld),this.intersectsSphere(ps)}intersectsSphere(e){const t=this.planes,r=e.center,o=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(r)<o)return!1;return!0}intersectsBox(e){const t=this.planes;for(let r=0;r<6;r++){const o=t[r];if(ec.x=o.normal.x>0?e.max.x:e.min.x,ec.y=o.normal.y>0?e.max.y:e.min.y,ec.z=o.normal.z>0?e.max.z:e.min.z,o.distanceToPoint(ec)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let r=0;r<6;r++)if(t[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class lh extends zn{constructor(e,t,r,o,a,c,u,d,h){super(e,t,r,o,a,c,u,d,h),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ov extends zn{constructor(e,t,r,o,a,c,u,d,h,p=Mo){if(p!==Mo&&p!==bo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");r===void 0&&p===Mo&&(r=Es),r===void 0&&p===bo&&(r=Ro),super(null,o,a,c,u,d,p,r,h),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=u!==void 0?u:di,this.minFilter=d!==void 0?d:di,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Rh(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class qi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){const r=this.getUtoTmapping(e);return this.getPoint(r,t)}getPoints(e=5){const t=[];for(let r=0;r<=e;r++)t.push(this.getPoint(r/e));return t}getSpacedPoints(e=5){const t=[];for(let r=0;r<=e;r++)t.push(this.getPointAt(r/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let r,o=this.getPoint(0),a=0;t.push(0);for(let c=1;c<=e;c++)r=this.getPoint(c/e),a+=r.distanceTo(o),t.push(a),o=r;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const r=this.getLengths();let o=0;const a=r.length;let c;t?c=t:c=e*r[a-1];let u=0,d=a-1,h;for(;u<=d;)if(o=Math.floor(u+(d-u)/2),h=r[o]-c,h<0)u=o+1;else if(h>0)d=o-1;else{d=o;break}if(o=d,r[o]===c)return o/(a-1);const p=r[o],g=r[o+1]-p,y=(c-p)/g;return(o+y)/(a-1)}getTangent(e,t){let o=e-1e-4,a=e+1e-4;o<0&&(o=0),a>1&&(a=1);const c=this.getPoint(o),u=this.getPoint(a),d=t||(c.isVector2?new We:new q);return d.copy(u).sub(c).normalize(),d}getTangentAt(e,t){const r=this.getUtoTmapping(e);return this.getTangent(r,t)}computeFrenetFrames(e,t=!1){const r=new q,o=[],a=[],c=[],u=new q,d=new Zt;for(let y=0;y<=e;y++){const M=y/e;o[y]=this.getTangentAt(M,new q)}a[0]=new q,c[0]=new q;let h=Number.MAX_VALUE;const p=Math.abs(o[0].x),v=Math.abs(o[0].y),g=Math.abs(o[0].z);p<=h&&(h=p,r.set(1,0,0)),v<=h&&(h=v,r.set(0,1,0)),g<=h&&r.set(0,0,1),u.crossVectors(o[0],r).normalize(),a[0].crossVectors(o[0],u),c[0].crossVectors(o[0],a[0]);for(let y=1;y<=e;y++){if(a[y]=a[y-1].clone(),c[y]=c[y-1].clone(),u.crossVectors(o[y-1],o[y]),u.length()>Number.EPSILON){u.normalize();const M=Math.acos(Ut(o[y-1].dot(o[y]),-1,1));a[y].applyMatrix4(d.makeRotationAxis(u,M))}c[y].crossVectors(o[y],a[y])}if(t===!0){let y=Math.acos(Ut(a[0].dot(a[e]),-1,1));y/=e,o[0].dot(u.crossVectors(a[0],a[e]))>0&&(y=-y);for(let M=1;M<=e;M++)a[M].applyMatrix4(d.makeRotationAxis(o[M],y*M)),c[M].crossVectors(o[M],a[M])}return{tangents:o,normals:a,binormals:c}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Ih extends qi{constructor(e=0,t=0,r=1,o=1,a=0,c=Math.PI*2,u=!1,d=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=r,this.yRadius=o,this.aStartAngle=a,this.aEndAngle=c,this.aClockwise=u,this.aRotation=d}getPoint(e,t=new We){const r=t,o=Math.PI*2;let a=this.aEndAngle-this.aStartAngle;const c=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=o;for(;a>o;)a-=o;a<Number.EPSILON&&(c?a=0:a=o),this.aClockwise===!0&&!c&&(a===o?a=-o:a=a-o);const u=this.aStartAngle+e*a;let d=this.aX+this.xRadius*Math.cos(u),h=this.aY+this.yRadius*Math.sin(u);if(this.aRotation!==0){const p=Math.cos(this.aRotation),v=Math.sin(this.aRotation),g=d-this.aX,y=h-this.aY;d=g*p-y*v+this.aX,h=g*v+y*p+this.aY}return r.set(d,h)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class CS extends Ih{constructor(e,t,r,o,a,c){super(e,t,r,r,o,a,c),this.isArcCurve=!0,this.type="ArcCurve"}}function Dh(){let i=0,e=0,t=0,r=0;function o(a,c,u,d){i=a,e=u,t=-3*a+3*c-2*u-d,r=2*a-2*c+u+d}return{initCatmullRom:function(a,c,u,d,h){o(c,u,h*(u-a),h*(d-c))},initNonuniformCatmullRom:function(a,c,u,d,h,p,v){let g=(c-a)/h-(u-a)/(h+p)+(u-c)/p,y=(u-c)/p-(d-c)/(p+v)+(d-u)/v;g*=p,y*=p,o(c,u,g,y)},calc:function(a){const c=a*a,u=c*a;return i+e*a+t*c+r*u}}}const tc=new q,Df=new Dh,Uf=new Dh,Ff=new Dh;class kv extends qi{constructor(e=[],t=!1,r="centripetal",o=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=r,this.tension=o}getPoint(e,t=new q){const r=t,o=this.points,a=o.length,c=(a-(this.closed?0:1))*e;let u=Math.floor(c),d=c-u;this.closed?u+=u>0?0:(Math.floor(Math.abs(u)/a)+1)*a:d===0&&u===a-1&&(u=a-2,d=1);let h,p;this.closed||u>0?h=o[(u-1)%a]:(tc.subVectors(o[0],o[1]).add(o[0]),h=tc);const v=o[u%a],g=o[(u+1)%a];if(this.closed||u+2<a?p=o[(u+2)%a]:(tc.subVectors(o[a-1],o[a-2]).add(o[a-1]),p=tc),this.curveType==="centripetal"||this.curveType==="chordal"){const y=this.curveType==="chordal"?.5:.25;let M=Math.pow(h.distanceToSquared(v),y),E=Math.pow(v.distanceToSquared(g),y),S=Math.pow(g.distanceToSquared(p),y);E<1e-4&&(E=1),M<1e-4&&(M=E),S<1e-4&&(S=E),Df.initNonuniformCatmullRom(h.x,v.x,g.x,p.x,M,E,S),Uf.initNonuniformCatmullRom(h.y,v.y,g.y,p.y,M,E,S),Ff.initNonuniformCatmullRom(h.z,v.z,g.z,p.z,M,E,S)}else this.curveType==="catmullrom"&&(Df.initCatmullRom(h.x,v.x,g.x,p.x,this.tension),Uf.initCatmullRom(h.y,v.y,g.y,p.y,this.tension),Ff.initCatmullRom(h.z,v.z,g.z,p.z,this.tension));return r.set(Df.calc(d),Uf.calc(d),Ff.calc(d)),r}copy(e){super.copy(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){const o=e.points[t];this.points.push(o.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,r=this.points.length;t<r;t++){const o=this.points[t];e.points.push(o.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){const o=e.points[t];this.points.push(new q().fromArray(o))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Fg(i,e,t,r,o){const a=(r-e)*.5,c=(o-t)*.5,u=i*i,d=i*u;return(2*t-2*r+a+c)*d+(-3*t+3*r-2*a-c)*u+a*i+t}function AS(i,e){const t=1-i;return t*t*e}function RS(i,e){return 2*(1-i)*i*e}function bS(i,e){return i*i*e}function Ma(i,e,t,r){return AS(i,e)+RS(i,t)+bS(i,r)}function PS(i,e){const t=1-i;return t*t*t*e}function NS(i,e){const t=1-i;return 3*t*t*i*e}function LS(i,e){return 3*(1-i)*i*i*e}function IS(i,e){return i*i*i*e}function Ea(i,e,t,r,o){return PS(i,e)+NS(i,t)+LS(i,r)+IS(i,o)}class Bv extends qi{constructor(e=new We,t=new We,r=new We,o=new We){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=r,this.v3=o}getPoint(e,t=new We){const r=t,o=this.v0,a=this.v1,c=this.v2,u=this.v3;return r.set(Ea(e,o.x,a.x,c.x,u.x),Ea(e,o.y,a.y,c.y,u.y)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class DS extends qi{constructor(e=new q,t=new q,r=new q,o=new q){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=r,this.v3=o}getPoint(e,t=new q){const r=t,o=this.v0,a=this.v1,c=this.v2,u=this.v3;return r.set(Ea(e,o.x,a.x,c.x,u.x),Ea(e,o.y,a.y,c.y,u.y),Ea(e,o.z,a.z,c.z,u.z)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class zv extends qi{constructor(e=new We,t=new We){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new We){const r=t;return e===1?r.copy(this.v2):(r.copy(this.v2).sub(this.v1),r.multiplyScalar(e).add(this.v1)),r}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new We){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class US extends qi{constructor(e=new q,t=new q){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new q){const r=t;return e===1?r.copy(this.v2):(r.copy(this.v2).sub(this.v1),r.multiplyScalar(e).add(this.v1)),r}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new q){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Vv extends qi{constructor(e=new We,t=new We,r=new We){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=r}getPoint(e,t=new We){const r=t,o=this.v0,a=this.v1,c=this.v2;return r.set(Ma(e,o.x,a.x,c.x),Ma(e,o.y,a.y,c.y)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class FS extends qi{constructor(e=new q,t=new q,r=new q){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=r}getPoint(e,t=new q){const r=t,o=this.v0,a=this.v1,c=this.v2;return r.set(Ma(e,o.x,a.x,c.x),Ma(e,o.y,a.y,c.y),Ma(e,o.z,a.z,c.z)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Hv extends qi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new We){const r=t,o=this.points,a=(o.length-1)*e,c=Math.floor(a),u=a-c,d=o[c===0?c:c-1],h=o[c],p=o[c>o.length-2?o.length-1:c+1],v=o[c>o.length-3?o.length-1:c+2];return r.set(Fg(u,d.x,h.x,p.x,v.x),Fg(u,d.y,h.y,p.y,v.y)),r}copy(e){super.copy(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){const o=e.points[t];this.points.push(o.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,r=this.points.length;t<r;t++){const o=this.points[t];e.points.push(o.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){const o=e.points[t];this.points.push(new We().fromArray(o))}return this}}var ch=Object.freeze({__proto__:null,ArcCurve:CS,CatmullRomCurve3:kv,CubicBezierCurve:Bv,CubicBezierCurve3:DS,EllipseCurve:Ih,LineCurve:zv,LineCurve3:US,QuadraticBezierCurve:Vv,QuadraticBezierCurve3:FS,SplineCurve:Hv});class OS extends qi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const r=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ch[r](t,e))}return this}getPoint(e,t){const r=e*this.getLength(),o=this.getCurveLengths();let a=0;for(;a<o.length;){if(o[a]>=r){const c=o[a]-r,u=this.curves[a],d=u.getLength(),h=d===0?0:1-c/d;return u.getPointAt(h,t)}a++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let r=0,o=this.curves.length;r<o;r++)t+=this.curves[r].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let r=0;r<=e;r++)t.push(this.getPoint(r/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let r;for(let o=0,a=this.curves;o<a.length;o++){const c=a[o],u=c.isEllipseCurve?e*2:c.isLineCurve||c.isLineCurve3?1:c.isSplineCurve?e*c.points.length:e,d=c.getPoints(u);for(let h=0;h<d.length;h++){const p=d[h];r&&r.equals(p)||(t.push(p),r=p)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,r=e.curves.length;t<r;t++){const o=e.curves[t];this.curves.push(o.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,r=this.curves.length;t<r;t++){const o=this.curves[t];e.curves.push(o.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,r=e.curves.length;t<r;t++){const o=e.curves[t];this.curves.push(new ch[o.type]().fromJSON(o))}return this}}class uh extends OS{constructor(e){super(),this.type="Path",this.currentPoint=new We,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,r=e.length;t<r;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const r=new zv(this.currentPoint.clone(),new We(e,t));return this.curves.push(r),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,r,o){const a=new Vv(this.currentPoint.clone(),new We(e,t),new We(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}bezierCurveTo(e,t,r,o,a,c){const u=new Bv(this.currentPoint.clone(),new We(e,t),new We(r,o),new We(a,c));return this.curves.push(u),this.currentPoint.set(a,c),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),r=new Hv(t);return this.curves.push(r),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,r,o,a,c){const u=this.currentPoint.x,d=this.currentPoint.y;return this.absarc(e+u,t+d,r,o,a,c),this}absarc(e,t,r,o,a,c){return this.absellipse(e,t,r,r,o,a,c),this}ellipse(e,t,r,o,a,c,u,d){const h=this.currentPoint.x,p=this.currentPoint.y;return this.absellipse(e+h,t+p,r,o,a,c,u,d),this}absellipse(e,t,r,o,a,c,u,d){const h=new Ih(e,t,r,o,a,c,u,d);if(this.curves.length>0){const v=h.getPoint(0);v.equals(this.currentPoint)||this.lineTo(v.x,v.y)}this.curves.push(h);const p=h.getPoint(1);return this.currentPoint.copy(p),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Cc extends uh{constructor(e){super(e),this.uuid=Io(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let r=0,o=this.holes.length;r<o;r++)t[r]=this.holes[r].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,r=e.holes.length;t<r;t++){const o=e.holes[t];this.holes.push(o.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,r=this.holes.length;t<r;t++){const o=this.holes[t];e.holes.push(o.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,r=e.holes.length;t<r;t++){const o=e.holes[t];this.holes.push(new uh().fromJSON(o))}return this}}class kS{static triangulate(e,t,r=2){const o=t&&t.length,a=o?t[0]*r:e.length;let c=Gv(e,0,a,r,!0);const u=[];if(!c||c.next===c.prev)return u;let d,h,p,v,g,y,M;if(o&&(c=GS(e,t,c,r)),e.length>80*r){d=p=e[0],h=v=e[1];for(let E=r;E<a;E+=r)g=e[E],y=e[E+1],g<d&&(d=g),y<h&&(h=y),g>p&&(p=g),y>v&&(v=y);M=Math.max(p-d,v-h),M=M!==0?32767/M:0}return Aa(c,u,r,d,h,M,0),u}}function Gv(i,e,t,r,o){let a,c;if(o===e1(i,e,t,r)>0)for(a=e;a<t;a+=r)c=Og(a,i[a],i[a+1],c);else for(a=t-r;a>=e;a-=r)c=Og(a,i[a],i[a+1],c);return c&&Ac(c,c.next)&&(ba(c),c=c.next),c}function Ts(i,e){if(!i)return i;e||(e=i);let t=i,r;do if(r=!1,!t.steiner&&(Ac(t,t.next)||nn(t.prev,t,t.next)===0)){if(ba(t),t=e=t.prev,t===t.next)break;r=!0}else t=t.next;while(r||t!==e);return e}function Aa(i,e,t,r,o,a,c){if(!i)return;!c&&a&&YS(i,r,o,a);let u=i,d,h;for(;i.prev!==i.next;){if(d=i.prev,h=i.next,a?zS(i,r,o,a):BS(i)){e.push(d.i/t|0),e.push(i.i/t|0),e.push(h.i/t|0),ba(i),i=h.next,u=h.next;continue}if(i=h,i===u){c?c===1?(i=VS(Ts(i),e,t),Aa(i,e,t,r,o,a,2)):c===2&&HS(i,e,t,r,o,a):Aa(Ts(i),e,t,r,o,a,1);break}}}function BS(i){const e=i.prev,t=i,r=i.next;if(nn(e,t,r)>=0)return!1;const o=e.x,a=t.x,c=r.x,u=e.y,d=t.y,h=r.y,p=o<a?o<c?o:c:a<c?a:c,v=u<d?u<h?u:h:d<h?d:h,g=o>a?o>c?o:c:a>c?a:c,y=u>d?u>h?u:h:d>h?d:h;let M=r.next;for(;M!==e;){if(M.x>=p&&M.x<=g&&M.y>=v&&M.y<=y&&yo(o,u,a,d,c,h,M.x,M.y)&&nn(M.prev,M,M.next)>=0)return!1;M=M.next}return!0}function zS(i,e,t,r){const o=i.prev,a=i,c=i.next;if(nn(o,a,c)>=0)return!1;const u=o.x,d=a.x,h=c.x,p=o.y,v=a.y,g=c.y,y=u<d?u<h?u:h:d<h?d:h,M=p<v?p<g?p:g:v<g?v:g,E=u>d?u>h?u:h:d>h?d:h,S=p>v?p>g?p:g:v>g?v:g,_=fh(y,M,e,t,r),T=fh(E,S,e,t,r);let A=i.prevZ,C=i.nextZ;for(;A&&A.z>=_&&C&&C.z<=T;){if(A.x>=y&&A.x<=E&&A.y>=M&&A.y<=S&&A!==o&&A!==c&&yo(u,p,d,v,h,g,A.x,A.y)&&nn(A.prev,A,A.next)>=0||(A=A.prevZ,C.x>=y&&C.x<=E&&C.y>=M&&C.y<=S&&C!==o&&C!==c&&yo(u,p,d,v,h,g,C.x,C.y)&&nn(C.prev,C,C.next)>=0))return!1;C=C.nextZ}for(;A&&A.z>=_;){if(A.x>=y&&A.x<=E&&A.y>=M&&A.y<=S&&A!==o&&A!==c&&yo(u,p,d,v,h,g,A.x,A.y)&&nn(A.prev,A,A.next)>=0)return!1;A=A.prevZ}for(;C&&C.z<=T;){if(C.x>=y&&C.x<=E&&C.y>=M&&C.y<=S&&C!==o&&C!==c&&yo(u,p,d,v,h,g,C.x,C.y)&&nn(C.prev,C,C.next)>=0)return!1;C=C.nextZ}return!0}function VS(i,e,t){let r=i;do{const o=r.prev,a=r.next.next;!Ac(o,a)&&Wv(o,r,r.next,a)&&Ra(o,a)&&Ra(a,o)&&(e.push(o.i/t|0),e.push(r.i/t|0),e.push(a.i/t|0),ba(r),ba(r.next),r=i=a),r=r.next}while(r!==i);return Ts(r)}function HS(i,e,t,r,o,a){let c=i;do{let u=c.next.next;for(;u!==c.prev;){if(c.i!==u.i&&JS(c,u)){let d=jv(c,u);c=Ts(c,c.next),d=Ts(d,d.next),Aa(c,e,t,r,o,a,0),Aa(d,e,t,r,o,a,0);return}u=u.next}c=c.next}while(c!==i)}function GS(i,e,t,r){const o=[];let a,c,u,d,h;for(a=0,c=e.length;a<c;a++)u=e[a]*r,d=a<c-1?e[a+1]*r:i.length,h=Gv(i,u,d,r,!1),h===h.next&&(h.steiner=!0),o.push(KS(h));for(o.sort(WS),a=0;a<o.length;a++)t=jS(o[a],t);return t}function WS(i,e){return i.x-e.x}function jS(i,e){const t=XS(i,e);if(!t)return e;const r=jv(t,i);return Ts(r,r.next),Ts(t,t.next)}function XS(i,e){let t=e,r=-1/0,o;const a=i.x,c=i.y;do{if(c<=t.y&&c>=t.next.y&&t.next.y!==t.y){const g=t.x+(c-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(g<=a&&g>r&&(r=g,o=t.x<t.next.x?t:t.next,g===a))return o}t=t.next}while(t!==e);if(!o)return null;const u=o,d=o.x,h=o.y;let p=1/0,v;t=o;do a>=t.x&&t.x>=d&&a!==t.x&&yo(c<h?a:r,c,d,h,c<h?r:a,c,t.x,t.y)&&(v=Math.abs(c-t.y)/(a-t.x),Ra(t,i)&&(v<p||v===p&&(t.x>o.x||t.x===o.x&&qS(o,t)))&&(o=t,p=v)),t=t.next;while(t!==u);return o}function qS(i,e){return nn(i.prev,i,e.prev)<0&&nn(e.next,i,i.next)<0}function YS(i,e,t,r){let o=i;do o.z===0&&(o.z=fh(o.x,o.y,e,t,r)),o.prevZ=o.prev,o.nextZ=o.next,o=o.next;while(o!==i);o.prevZ.nextZ=null,o.prevZ=null,$S(o)}function $S(i){let e,t,r,o,a,c,u,d,h=1;do{for(t=i,i=null,a=null,c=0;t;){for(c++,r=t,u=0,e=0;e<h&&(u++,r=r.nextZ,!!r);e++);for(d=h;u>0||d>0&&r;)u!==0&&(d===0||!r||t.z<=r.z)?(o=t,t=t.nextZ,u--):(o=r,r=r.nextZ,d--),a?a.nextZ=o:i=o,o.prevZ=a,a=o;t=r}a.nextZ=null,h*=2}while(c>1);return i}function fh(i,e,t,r,o){return i=(i-t)*o|0,e=(e-r)*o|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function KS(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function yo(i,e,t,r,o,a,c,u){return(o-c)*(e-u)>=(i-c)*(a-u)&&(i-c)*(r-u)>=(t-c)*(e-u)&&(t-c)*(a-u)>=(o-c)*(r-u)}function JS(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!ZS(i,e)&&(Ra(i,e)&&Ra(e,i)&&QS(i,e)&&(nn(i.prev,i,e.prev)||nn(i,e.prev,e))||Ac(i,e)&&nn(i.prev,i,i.next)>0&&nn(e.prev,e,e.next)>0)}function nn(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Ac(i,e){return i.x===e.x&&i.y===e.y}function Wv(i,e,t,r){const o=ic(nn(i,e,t)),a=ic(nn(i,e,r)),c=ic(nn(t,r,i)),u=ic(nn(t,r,e));return!!(o!==a&&c!==u||o===0&&nc(i,t,e)||a===0&&nc(i,r,e)||c===0&&nc(t,i,r)||u===0&&nc(t,e,r))}function nc(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function ic(i){return i>0?1:i<0?-1:0}function ZS(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Wv(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Ra(i,e){return nn(i.prev,i,i.next)<0?nn(i,e,i.next)>=0&&nn(i,i.prev,e)>=0:nn(i,e,i.prev)<0||nn(i,i.next,e)<0}function QS(i,e){let t=i,r=!1;const o=(i.x+e.x)/2,a=(i.y+e.y)/2;do t.y>a!=t.next.y>a&&t.next.y!==t.y&&o<(t.next.x-t.x)*(a-t.y)/(t.next.y-t.y)+t.x&&(r=!r),t=t.next;while(t!==i);return r}function jv(i,e){const t=new dh(i.i,i.x,i.y),r=new dh(e.i,e.x,e.y),o=i.next,a=e.prev;return i.next=e,e.prev=i,t.next=o,o.prev=t,r.next=t,t.prev=r,a.next=r,r.prev=a,r}function Og(i,e,t,r){const o=new dh(i,e,t);return r?(o.next=r.next,o.prev=r,r.next.prev=o,r.next=o):(o.prev=o,o.next=o),o}function ba(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function dh(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function e1(i,e,t,r){let o=0;for(let a=e,c=t-r;a<t;a+=r)o+=(i[c]-i[a])*(i[a+1]+i[c+1]),c=a;return o}class qr{static area(e){const t=e.length;let r=0;for(let o=t-1,a=0;a<t;o=a++)r+=e[o].x*e[a].y-e[a].x*e[o].y;return r*.5}static isClockWise(e){return qr.area(e)<0}static triangulateShape(e,t){const r=[],o=[],a=[];kg(e),Bg(r,e);let c=e.length;t.forEach(kg);for(let d=0;d<t.length;d++)o.push(c),c+=t[d].length,Bg(r,t[d]);const u=kS.triangulate(r,o);for(let d=0;d<u.length;d+=3)a.push(u.slice(d,d+3));return a}}function kg(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Bg(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class Rc extends ki{constructor(e=new Cc([new We(.5,.5),new We(-.5,.5),new We(-.5,-.5),new We(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const r=this,o=[],a=[];for(let u=0,d=e.length;u<d;u++){const h=e[u];c(h)}this.setAttribute("position",new qn(o,3)),this.setAttribute("uv",new qn(a,2)),this.computeVertexNormals();function c(u){const d=[],h=t.curveSegments!==void 0?t.curveSegments:12,p=t.steps!==void 0?t.steps:1,v=t.depth!==void 0?t.depth:1;let g=t.bevelEnabled!==void 0?t.bevelEnabled:!0,y=t.bevelThickness!==void 0?t.bevelThickness:.2,M=t.bevelSize!==void 0?t.bevelSize:y-.1,E=t.bevelOffset!==void 0?t.bevelOffset:0,S=t.bevelSegments!==void 0?t.bevelSegments:3;const _=t.extrudePath,T=t.UVGenerator!==void 0?t.UVGenerator:t1;let A,C=!1,z,F,I,k;_&&(A=_.getSpacedPoints(p),C=!0,g=!1,z=_.computeFrenetFrames(p,!1),F=new q,I=new q,k=new q),g||(S=0,y=0,M=0,E=0);const b=u.extractPoints(h);let w=b.shape;const L=b.holes;if(!qr.isClockWise(w)){w=w.reverse();for(let Se=0,_e=L.length;Se<_e;Se++){const O=L[Se];qr.isClockWise(O)&&(L[Se]=O.reverse())}}const H=qr.triangulateShape(w,L),j=w;for(let Se=0,_e=L.length;Se<_e;Se++){const O=L[Se];w=w.concat(O)}function le(Se,_e,O){return _e||console.error("THREE.ExtrudeGeometry: vec does not exist"),Se.clone().addScaledVector(_e,O)}const Q=w.length,J=H.length;function V(Se,_e,O){let Ee,Te,je;const De=Se.x-_e.x,lt=Se.y-_e.y,Ce=O.x-Se.x,U=O.y-Se.y,P=De*De+lt*lt,ie=De*U-lt*Ce;if(Math.abs(ie)>Number.EPSILON){const ve=Math.sqrt(P),Me=Math.sqrt(Ce*Ce+U*U),pe=_e.x-lt/ve,Ye=_e.y+De/ve,me=O.x-U/Me,Le=O.y+Ce/Me,mt=((me-pe)*U-(Le-Ye)*Ce)/(De*U-lt*Ce);Ee=pe+De*mt-Se.x,Te=Ye+lt*mt-Se.y;const Re=Ee*Ee+Te*Te;if(Re<=2)return new We(Ee,Te);je=Math.sqrt(Re/2)}else{let ve=!1;De>Number.EPSILON?Ce>Number.EPSILON&&(ve=!0):De<-Number.EPSILON?Ce<-Number.EPSILON&&(ve=!0):Math.sign(lt)===Math.sign(U)&&(ve=!0),ve?(Ee=-lt,Te=De,je=Math.sqrt(P)):(Ee=De,Te=lt,je=Math.sqrt(P/2))}return new We(Ee/je,Te/je)}const oe=[];for(let Se=0,_e=j.length,O=_e-1,Ee=Se+1;Se<_e;Se++,O++,Ee++)O===_e&&(O=0),Ee===_e&&(Ee=0),oe[Se]=V(j[Se],j[O],j[Ee]);const te=[];let B,se=oe.concat();for(let Se=0,_e=L.length;Se<_e;Se++){const O=L[Se];B=[];for(let Ee=0,Te=O.length,je=Te-1,De=Ee+1;Ee<Te;Ee++,je++,De++)je===Te&&(je=0),De===Te&&(De=0),B[Ee]=V(O[Ee],O[je],O[De]);te.push(B),se=se.concat(B)}for(let Se=0;Se<S;Se++){const _e=Se/S,O=y*Math.cos(_e*Math.PI/2),Ee=M*Math.sin(_e*Math.PI/2)+E;for(let Te=0,je=j.length;Te<je;Te++){const De=le(j[Te],oe[Te],Ee);ge(De.x,De.y,-O)}for(let Te=0,je=L.length;Te<je;Te++){const De=L[Te];B=te[Te];for(let lt=0,Ce=De.length;lt<Ce;lt++){const U=le(De[lt],B[lt],Ee);ge(U.x,U.y,-O)}}}const Ue=M+E;for(let Se=0;Se<Q;Se++){const _e=g?le(w[Se],se[Se],Ue):w[Se];C?(I.copy(z.normals[0]).multiplyScalar(_e.x),F.copy(z.binormals[0]).multiplyScalar(_e.y),k.copy(A[0]).add(I).add(F),ge(k.x,k.y,k.z)):ge(_e.x,_e.y,0)}for(let Se=1;Se<=p;Se++)for(let _e=0;_e<Q;_e++){const O=g?le(w[_e],se[_e],Ue):w[_e];C?(I.copy(z.normals[Se]).multiplyScalar(O.x),F.copy(z.binormals[Se]).multiplyScalar(O.y),k.copy(A[Se]).add(I).add(F),ge(k.x,k.y,k.z)):ge(O.x,O.y,v/p*Se)}for(let Se=S-1;Se>=0;Se--){const _e=Se/S,O=y*Math.cos(_e*Math.PI/2),Ee=M*Math.sin(_e*Math.PI/2)+E;for(let Te=0,je=j.length;Te<je;Te++){const De=le(j[Te],oe[Te],Ee);ge(De.x,De.y,v+O)}for(let Te=0,je=L.length;Te<je;Te++){const De=L[Te];B=te[Te];for(let lt=0,Ce=De.length;lt<Ce;lt++){const U=le(De[lt],B[lt],Ee);C?ge(U.x,U.y+A[p-1].y,A[p-1].x+O):ge(U.x,U.y,v+O)}}}ne(),ye();function ne(){const Se=o.length/3;if(g){let _e=0,O=Q*_e;for(let Ee=0;Ee<J;Ee++){const Te=H[Ee];he(Te[2]+O,Te[1]+O,Te[0]+O)}_e=p+S*2,O=Q*_e;for(let Ee=0;Ee<J;Ee++){const Te=H[Ee];he(Te[0]+O,Te[1]+O,Te[2]+O)}}else{for(let _e=0;_e<J;_e++){const O=H[_e];he(O[2],O[1],O[0])}for(let _e=0;_e<J;_e++){const O=H[_e];he(O[0]+Q*p,O[1]+Q*p,O[2]+Q*p)}}r.addGroup(Se,o.length/3-Se,0)}function ye(){const Se=o.length/3;let _e=0;Ae(j,_e),_e+=j.length;for(let O=0,Ee=L.length;O<Ee;O++){const Te=L[O];Ae(Te,_e),_e+=Te.length}r.addGroup(Se,o.length/3-Se,1)}function Ae(Se,_e){let O=Se.length;for(;--O>=0;){const Ee=O;let Te=O-1;Te<0&&(Te=Se.length-1);for(let je=0,De=p+S*2;je<De;je++){const lt=Q*je,Ce=Q*(je+1),U=_e+Ee+lt,P=_e+Te+lt,ie=_e+Te+Ce,ve=_e+Ee+Ce;Je(U,P,ie,ve)}}}function ge(Se,_e,O){d.push(Se),d.push(_e),d.push(O)}function he(Se,_e,O){ze(Se),ze(_e),ze(O);const Ee=o.length/3,Te=T.generateTopUV(r,o,Ee-3,Ee-2,Ee-1);at(Te[0]),at(Te[1]),at(Te[2])}function Je(Se,_e,O,Ee){ze(Se),ze(_e),ze(Ee),ze(_e),ze(O),ze(Ee);const Te=o.length/3,je=T.generateSideWallUV(r,o,Te-6,Te-3,Te-2,Te-1);at(je[0]),at(je[1]),at(je[3]),at(je[1]),at(je[2]),at(je[3])}function ze(Se){o.push(d[Se*3+0]),o.push(d[Se*3+1]),o.push(d[Se*3+2])}function at(Se){a.push(Se.x),a.push(Se.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,r=this.parameters.options;return n1(t,r,e)}static fromJSON(e,t){const r=[];for(let a=0,c=e.shapes.length;a<c;a++){const u=t[e.shapes[a]];r.push(u)}const o=e.options.extrudePath;return o!==void 0&&(e.options.extrudePath=new ch[o.type]().fromJSON(o)),new Rc(r,e.options)}}const t1={generateTopUV:function(i,e,t,r,o){const a=e[t*3],c=e[t*3+1],u=e[r*3],d=e[r*3+1],h=e[o*3],p=e[o*3+1];return[new We(a,c),new We(u,d),new We(h,p)]},generateSideWallUV:function(i,e,t,r,o,a){const c=e[t*3],u=e[t*3+1],d=e[t*3+2],h=e[r*3],p=e[r*3+1],v=e[r*3+2],g=e[o*3],y=e[o*3+1],M=e[o*3+2],E=e[a*3],S=e[a*3+1],_=e[a*3+2];return Math.abs(u-p)<Math.abs(c-h)?[new We(c,1-d),new We(h,1-v),new We(g,1-M),new We(E,1-_)]:[new We(u,1-d),new We(p,1-v),new We(y,1-M),new We(S,1-_)]}};function n1(i,e,t){if(t.shapes=[],Array.isArray(i))for(let r=0,o=i.length;r<o;r++){const a=i[r];t.shapes.push(a.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Da extends ki{constructor(e=1,t=1,r=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:r,heightSegments:o};const a=e/2,c=t/2,u=Math.floor(r),d=Math.floor(o),h=u+1,p=d+1,v=e/u,g=t/d,y=[],M=[],E=[],S=[];for(let _=0;_<p;_++){const T=_*g-c;for(let A=0;A<h;A++){const C=A*v-a;M.push(C,-T,0),E.push(0,0,1),S.push(A/u),S.push(1-_/d)}}for(let _=0;_<d;_++)for(let T=0;T<u;T++){const A=T+h*_,C=T+h*(_+1),z=T+1+h*(_+1),F=T+1+h*_;y.push(A,C,F),y.push(C,z,F)}this.setIndex(y),this.setAttribute("position",new qn(M,3)),this.setAttribute("normal",new qn(E,3)),this.setAttribute("uv",new qn(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Da(e.width,e.height,e.widthSegments,e.heightSegments)}}class Uh extends ki{constructor(e=new Cc([new We(0,.5),new We(-.5,-.5),new We(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const r=[],o=[],a=[],c=[];let u=0,d=0;if(Array.isArray(e)===!1)h(e);else for(let p=0;p<e.length;p++)h(e[p]),this.addGroup(u,d,p),u+=d,d=0;this.setIndex(r),this.setAttribute("position",new qn(o,3)),this.setAttribute("normal",new qn(a,3)),this.setAttribute("uv",new qn(c,2));function h(p){const v=o.length/3,g=p.extractPoints(t);let y=g.shape;const M=g.holes;qr.isClockWise(y)===!1&&(y=y.reverse());for(let S=0,_=M.length;S<_;S++){const T=M[S];qr.isClockWise(T)===!0&&(M[S]=T.reverse())}const E=qr.triangulateShape(y,M);for(let S=0,_=M.length;S<_;S++){const T=M[S];y=y.concat(T)}for(let S=0,_=y.length;S<_;S++){const T=y[S];o.push(T.x,T.y,0),a.push(0,0,1),c.push(T.x,T.y)}for(let S=0,_=E.length;S<_;S++){const T=E[S],A=T[0]+v,C=T[1]+v,z=T[2]+v;r.push(A,C,z),d+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return i1(t,e)}static fromJSON(e,t){const r=[];for(let o=0,a=e.shapes.length;o<a;o++){const c=t[e.shapes[o]];r.push(c)}return new Uh(r,e.curveSegments)}}function i1(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,r=i.length;t<r;t++){const o=i[t];e.shapes.push(o.uuid)}else e.shapes.push(i.uuid);return e}class Ec extends ki{constructor(e=1,t=.4,r=12,o=48,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:r,tubularSegments:o,arc:a},r=Math.floor(r),o=Math.floor(o);const c=[],u=[],d=[],h=[],p=new q,v=new q,g=new q;for(let y=0;y<=r;y++)for(let M=0;M<=o;M++){const E=M/o*a,S=y/r*Math.PI*2;v.x=(e+t*Math.cos(S))*Math.cos(E),v.y=(e+t*Math.cos(S))*Math.sin(E),v.z=t*Math.sin(S),u.push(v.x,v.y,v.z),p.x=e*Math.cos(E),p.y=e*Math.sin(E),g.subVectors(v,p).normalize(),d.push(g.x,g.y,g.z),h.push(M/o),h.push(y/r)}for(let y=1;y<=r;y++)for(let M=1;M<=o;M++){const E=(o+1)*y+M-1,S=(o+1)*(y-1)+M-1,_=(o+1)*(y-1)+M,T=(o+1)*y+M;c.push(E,S,T),c.push(S,_,T)}this.setIndex(c),this.setAttribute("position",new qn(u,3)),this.setAttribute("normal",new qn(d,3)),this.setAttribute("uv",new qn(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ec(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Xv extends La{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ft(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Tv,this.normalScale=new We(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class rc extends Xv{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new We(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ut(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ft(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ft(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ft(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class r1 extends La{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=kx,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class s1 extends La{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class o1 extends Vn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ft(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}const Of=new Zt,zg=new q,Vg=new q;class a1{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new We(512,512),this.map=null,this.mapPass=null,this.matrix=new Zt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Lh,this._frameExtents=new We(1,1),this._viewportCount=1,this._viewports=[new ln(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,r=this.matrix;zg.setFromMatrixPosition(e.matrixWorld),t.position.copy(zg),Vg.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Vg),t.updateMatrixWorld(),Of.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Of),r.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),r.multiply(Of)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class qv extends Dv{constructor(e=-1,t=1,r=1,o=-1,a=.1,c=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=r,this.bottom=o,this.near=a,this.far=c,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,r,o,a,c){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=o,this.view.width=a,this.view.height=c,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,o=(this.top+this.bottom)/2;let a=r-e,c=r+e,u=o+t,d=o-t;if(this.view!==null&&this.view.enabled){const h=(this.right-this.left)/this.view.fullWidth/this.zoom,p=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=h*this.view.offsetX,c=a+h*this.view.width,u-=p*this.view.offsetY,d=u-p*this.view.height}this.projectionMatrix.makeOrthographic(a,c,u,d,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class l1 extends a1{constructor(){super(new qv(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Hg extends o1{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Vn.DEFAULT_UP),this.updateMatrix(),this.target=new Vn,this.shadow=new l1}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class c1 extends wi{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e,this.index=0}}const Gg=new Zt;class u1{constructor(e,t,r=0,o=1/0){this.ray=new bv(e,t),this.near=r,this.far=o,this.camera=null,this.layers=new Ph,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Gg.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Gg),this}intersectObject(e,t=!0,r=[]){return hh(e,this,r,t),r.sort(Wg),r}intersectObjects(e,t=!0,r=[]){for(let o=0,a=e.length;o<a;o++)hh(e[o],this,r,t);return r.sort(Wg),r}}function Wg(i,e){return i.distance-e.distance}function hh(i,e,t,r){let o=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(o=!1),o===!0&&r===!0){const a=i.children;for(let c=0,u=a.length;c<u;c++)hh(a[c],e,t,!0)}}function jg(i,e,t,r){const o=f1(r);switch(t){case _v:return i*e;case xv:return i*e;case Sv:return i*e*2;case Mv:return i*e/o.components*o.byteLength;case Th:return i*e/o.components*o.byteLength;case Ev:return i*e*2/o.components*o.byteLength;case Ch:return i*e*2/o.components*o.byteLength;case yv:return i*e*3/o.components*o.byteLength;case Oi:return i*e*4/o.components*o.byteLength;case Ah:return i*e*4/o.components*o.byteLength;case uc:case fc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case dc:case hc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Fd:case kd:return Math.max(i,16)*Math.max(e,8)/4;case Ud:case Od:return Math.max(i,8)*Math.max(e,8)/2;case Bd:case zd:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Vd:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Hd:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Gd:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Wd:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case jd:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Xd:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case qd:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Yd:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case $d:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Kd:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Jd:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Zd:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Qd:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case eh:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case th:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case pc:case nh:case ih:return Math.ceil(i/4)*Math.ceil(e/4)*16;case wv:case rh:return Math.ceil(i/4)*Math.ceil(e/4)*8;case sh:case oh:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function f1(i){switch(i){case hr:case mv:return{byteLength:1,components:1};case Ca:case gv:case Pa:return{byteLength:2,components:1};case Eh:case wh:return{byteLength:2,components:4};case Es:case Mh:case ur:return{byteLength:4,components:1};case vv:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Sh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Sh);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Yv(){let i=null,e=!1,t=null,r=null;function o(a,c){t(a,c),r=i.requestAnimationFrame(o)}return{start:function(){e!==!0&&t!==null&&(r=i.requestAnimationFrame(o),e=!0)},stop:function(){i.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){i=a}}}function d1(i){const e=new WeakMap;function t(u,d){const h=u.array,p=u.usage,v=h.byteLength,g=i.createBuffer();i.bindBuffer(d,g),i.bufferData(d,h,p),u.onUploadCallback();let y;if(h instanceof Float32Array)y=i.FLOAT;else if(h instanceof Uint16Array)u.isFloat16BufferAttribute?y=i.HALF_FLOAT:y=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)y=i.SHORT;else if(h instanceof Uint32Array)y=i.UNSIGNED_INT;else if(h instanceof Int32Array)y=i.INT;else if(h instanceof Int8Array)y=i.BYTE;else if(h instanceof Uint8Array)y=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)y=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:g,type:y,bytesPerElement:h.BYTES_PER_ELEMENT,version:u.version,size:v}}function r(u,d,h){const p=d.array,v=d.updateRanges;if(i.bindBuffer(h,u),v.length===0)i.bufferSubData(h,0,p);else{v.sort((y,M)=>y.start-M.start);let g=0;for(let y=1;y<v.length;y++){const M=v[g],E=v[y];E.start<=M.start+M.count+1?M.count=Math.max(M.count,E.start+E.count-M.start):(++g,v[g]=E)}v.length=g+1;for(let y=0,M=v.length;y<M;y++){const E=v[y];i.bufferSubData(h,E.start*p.BYTES_PER_ELEMENT,p,E.start,E.count)}d.clearUpdateRanges()}d.onUploadCallback()}function o(u){return u.isInterleavedBufferAttribute&&(u=u.data),e.get(u)}function a(u){u.isInterleavedBufferAttribute&&(u=u.data);const d=e.get(u);d&&(i.deleteBuffer(d.buffer),e.delete(u))}function c(u,d){if(u.isInterleavedBufferAttribute&&(u=u.data),u.isGLBufferAttribute){const p=e.get(u);(!p||p.version<u.version)&&e.set(u,{buffer:u.buffer,type:u.type,bytesPerElement:u.elementSize,version:u.version});return}const h=e.get(u);if(h===void 0)e.set(u,t(u,d));else if(h.version<u.version){if(h.size!==u.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(h.buffer,u,d),h.version=u.version}}return{get:o,remove:a,update:c}}var h1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,p1=`#ifdef USE_ALPHAHASH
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
#endif`,m1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,g1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,v1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,_1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,y1=`#ifdef USE_AOMAP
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
#endif`,x1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,S1=`#ifdef USE_BATCHING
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
#endif`,M1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,E1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,w1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,T1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,C1=`#ifdef USE_IRIDESCENCE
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
#endif`,A1=`#ifdef USE_BUMPMAP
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
#endif`,R1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,b1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,P1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,N1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,L1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,I1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,D1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,U1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,F1=`#define PI 3.141592653589793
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
} // validated`,O1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,k1=`vec3 transformedNormal = objectNormal;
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
#endif`,B1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,z1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,V1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,H1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,G1="gl_FragColor = linearToOutputTexel( gl_FragColor );",W1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,j1=`#ifdef USE_ENVMAP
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
#endif`,X1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,q1=`#ifdef USE_ENVMAP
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
#endif`,Y1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$1=`#ifdef USE_ENVMAP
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
#endif`,K1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,J1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Z1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Q1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,eM=`#ifdef USE_GRADIENTMAP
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
}`,tM=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,nM=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,iM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,rM=`uniform bool receiveShadow;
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
#endif`,sM=`#ifdef USE_ENVMAP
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
#endif`,oM=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,aM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lM=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,cM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,uM=`PhysicalMaterial material;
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
#endif`,fM=`struct PhysicalMaterial {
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
}`,dM=`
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
#endif`,hM=`#if defined( RE_IndirectDiffuse )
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
#endif`,pM=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,mM=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,gM=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vM=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_M=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,yM=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,xM=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,SM=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,MM=`#if defined( USE_POINTS_UV )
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
#endif`,EM=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,wM=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,TM=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,CM=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,AM=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,RM=`#ifdef USE_MORPHTARGETS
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
#endif`,bM=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,PM=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,NM=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,LM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,IM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,DM=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,UM=`#ifdef USE_NORMALMAP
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
#endif`,FM=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,OM=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,kM=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,BM=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,zM=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,VM=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,HM=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,GM=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,WM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,jM=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,XM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,qM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,YM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$M=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,KM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,JM=`float getShadowMask() {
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
}`,ZM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,QM=`#ifdef USE_SKINNING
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
#endif`,eE=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,tE=`#ifdef USE_SKINNING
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
#endif`,nE=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,iE=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,rE=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,sE=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,oE=`#ifdef USE_TRANSMISSION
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
#endif`,aE=`#ifdef USE_TRANSMISSION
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
#endif`,lE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fE=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const dE=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,hE=`uniform sampler2D t2D;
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
}`,pE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mE=`#ifdef ENVMAP_TYPE_CUBE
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
}`,gE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vE=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_E=`#include <common>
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
}`,yE=`#if DEPTH_PACKING == 3200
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
}`,xE=`#define DISTANCE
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
}`,SE=`#define DISTANCE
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
}`,ME=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,EE=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wE=`uniform float scale;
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
}`,TE=`uniform vec3 diffuse;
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
}`,CE=`#include <common>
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
}`,AE=`uniform vec3 diffuse;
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
}`,RE=`#define LAMBERT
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
}`,bE=`#define LAMBERT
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
}`,PE=`#define MATCAP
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
}`,NE=`#define MATCAP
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
}`,LE=`#define NORMAL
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
}`,IE=`#define NORMAL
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
}`,DE=`#define PHONG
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
}`,UE=`#define PHONG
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
}`,FE=`#define STANDARD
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
}`,OE=`#define STANDARD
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
}`,kE=`#define TOON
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
}`,BE=`#define TOON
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
}`,zE=`uniform float size;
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
}`,VE=`uniform vec3 diffuse;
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
}`,HE=`#include <common>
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
}`,GE=`uniform vec3 color;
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
}`,WE=`uniform float rotation;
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
}`,jE=`uniform vec3 diffuse;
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
}`,Pt={alphahash_fragment:h1,alphahash_pars_fragment:p1,alphamap_fragment:m1,alphamap_pars_fragment:g1,alphatest_fragment:v1,alphatest_pars_fragment:_1,aomap_fragment:y1,aomap_pars_fragment:x1,batching_pars_vertex:S1,batching_vertex:M1,begin_vertex:E1,beginnormal_vertex:w1,bsdfs:T1,iridescence_fragment:C1,bumpmap_pars_fragment:A1,clipping_planes_fragment:R1,clipping_planes_pars_fragment:b1,clipping_planes_pars_vertex:P1,clipping_planes_vertex:N1,color_fragment:L1,color_pars_fragment:I1,color_pars_vertex:D1,color_vertex:U1,common:F1,cube_uv_reflection_fragment:O1,defaultnormal_vertex:k1,displacementmap_pars_vertex:B1,displacementmap_vertex:z1,emissivemap_fragment:V1,emissivemap_pars_fragment:H1,colorspace_fragment:G1,colorspace_pars_fragment:W1,envmap_fragment:j1,envmap_common_pars_fragment:X1,envmap_pars_fragment:q1,envmap_pars_vertex:Y1,envmap_physical_pars_fragment:sM,envmap_vertex:$1,fog_vertex:K1,fog_pars_vertex:J1,fog_fragment:Z1,fog_pars_fragment:Q1,gradientmap_pars_fragment:eM,lightmap_pars_fragment:tM,lights_lambert_fragment:nM,lights_lambert_pars_fragment:iM,lights_pars_begin:rM,lights_toon_fragment:oM,lights_toon_pars_fragment:aM,lights_phong_fragment:lM,lights_phong_pars_fragment:cM,lights_physical_fragment:uM,lights_physical_pars_fragment:fM,lights_fragment_begin:dM,lights_fragment_maps:hM,lights_fragment_end:pM,logdepthbuf_fragment:mM,logdepthbuf_pars_fragment:gM,logdepthbuf_pars_vertex:vM,logdepthbuf_vertex:_M,map_fragment:yM,map_pars_fragment:xM,map_particle_fragment:SM,map_particle_pars_fragment:MM,metalnessmap_fragment:EM,metalnessmap_pars_fragment:wM,morphinstance_vertex:TM,morphcolor_vertex:CM,morphnormal_vertex:AM,morphtarget_pars_vertex:RM,morphtarget_vertex:bM,normal_fragment_begin:PM,normal_fragment_maps:NM,normal_pars_fragment:LM,normal_pars_vertex:IM,normal_vertex:DM,normalmap_pars_fragment:UM,clearcoat_normal_fragment_begin:FM,clearcoat_normal_fragment_maps:OM,clearcoat_pars_fragment:kM,iridescence_pars_fragment:BM,opaque_fragment:zM,packing:VM,premultiplied_alpha_fragment:HM,project_vertex:GM,dithering_fragment:WM,dithering_pars_fragment:jM,roughnessmap_fragment:XM,roughnessmap_pars_fragment:qM,shadowmap_pars_fragment:YM,shadowmap_pars_vertex:$M,shadowmap_vertex:KM,shadowmask_pars_fragment:JM,skinbase_vertex:ZM,skinning_pars_vertex:QM,skinning_vertex:eE,skinnormal_vertex:tE,specularmap_fragment:nE,specularmap_pars_fragment:iE,tonemapping_fragment:rE,tonemapping_pars_fragment:sE,transmission_fragment:oE,transmission_pars_fragment:aE,uv_pars_fragment:lE,uv_pars_vertex:cE,uv_vertex:uE,worldpos_vertex:fE,background_vert:dE,background_frag:hE,backgroundCube_vert:pE,backgroundCube_frag:mE,cube_vert:gE,cube_frag:vE,depth_vert:_E,depth_frag:yE,distanceRGBA_vert:xE,distanceRGBA_frag:SE,equirect_vert:ME,equirect_frag:EE,linedashed_vert:wE,linedashed_frag:TE,meshbasic_vert:CE,meshbasic_frag:AE,meshlambert_vert:RE,meshlambert_frag:bE,meshmatcap_vert:PE,meshmatcap_frag:NE,meshnormal_vert:LE,meshnormal_frag:IE,meshphong_vert:DE,meshphong_frag:UE,meshphysical_vert:FE,meshphysical_frag:OE,meshtoon_vert:kE,meshtoon_frag:BE,points_vert:zE,points_frag:VE,shadow_vert:HE,shadow_frag:GE,sprite_vert:WE,sprite_frag:jE},qe={common:{diffuse:{value:new Ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Rt},alphaMap:{value:null},alphaMapTransform:{value:new Rt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Rt}},envmap:{envMap:{value:null},envMapRotation:{value:new Rt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Rt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Rt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Rt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Rt},normalScale:{value:new We(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Rt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Rt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Rt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Rt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ft(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Rt},alphaTest:{value:0},uvTransform:{value:new Rt}},sprite:{diffuse:{value:new Ft(16777215)},opacity:{value:1},center:{value:new We(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Rt},alphaMap:{value:null},alphaMapTransform:{value:new Rt},alphaTest:{value:0}}},ji={basic:{uniforms:jn([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.fog]),vertexShader:Pt.meshbasic_vert,fragmentShader:Pt.meshbasic_frag},lambert:{uniforms:jn([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,qe.lights,{emissive:{value:new Ft(0)}}]),vertexShader:Pt.meshlambert_vert,fragmentShader:Pt.meshlambert_frag},phong:{uniforms:jn([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,qe.lights,{emissive:{value:new Ft(0)},specular:{value:new Ft(1118481)},shininess:{value:30}}]),vertexShader:Pt.meshphong_vert,fragmentShader:Pt.meshphong_frag},standard:{uniforms:jn([qe.common,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.roughnessmap,qe.metalnessmap,qe.fog,qe.lights,{emissive:{value:new Ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Pt.meshphysical_vert,fragmentShader:Pt.meshphysical_frag},toon:{uniforms:jn([qe.common,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.gradientmap,qe.fog,qe.lights,{emissive:{value:new Ft(0)}}]),vertexShader:Pt.meshtoon_vert,fragmentShader:Pt.meshtoon_frag},matcap:{uniforms:jn([qe.common,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,{matcap:{value:null}}]),vertexShader:Pt.meshmatcap_vert,fragmentShader:Pt.meshmatcap_frag},points:{uniforms:jn([qe.points,qe.fog]),vertexShader:Pt.points_vert,fragmentShader:Pt.points_frag},dashed:{uniforms:jn([qe.common,qe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Pt.linedashed_vert,fragmentShader:Pt.linedashed_frag},depth:{uniforms:jn([qe.common,qe.displacementmap]),vertexShader:Pt.depth_vert,fragmentShader:Pt.depth_frag},normal:{uniforms:jn([qe.common,qe.bumpmap,qe.normalmap,qe.displacementmap,{opacity:{value:1}}]),vertexShader:Pt.meshnormal_vert,fragmentShader:Pt.meshnormal_frag},sprite:{uniforms:jn([qe.sprite,qe.fog]),vertexShader:Pt.sprite_vert,fragmentShader:Pt.sprite_frag},background:{uniforms:{uvTransform:{value:new Rt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Pt.background_vert,fragmentShader:Pt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Rt}},vertexShader:Pt.backgroundCube_vert,fragmentShader:Pt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Pt.cube_vert,fragmentShader:Pt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Pt.equirect_vert,fragmentShader:Pt.equirect_frag},distanceRGBA:{uniforms:jn([qe.common,qe.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Pt.distanceRGBA_vert,fragmentShader:Pt.distanceRGBA_frag},shadow:{uniforms:jn([qe.lights,qe.fog,{color:{value:new Ft(0)},opacity:{value:1}}]),vertexShader:Pt.shadow_vert,fragmentShader:Pt.shadow_frag}};ji.physical={uniforms:jn([ji.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Rt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Rt},clearcoatNormalScale:{value:new We(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Rt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Rt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Rt},sheen:{value:0},sheenColor:{value:new Ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Rt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Rt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Rt},transmissionSamplerSize:{value:new We},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Rt},attenuationDistance:{value:0},attenuationColor:{value:new Ft(0)},specularColor:{value:new Ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Rt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Rt},anisotropyVector:{value:new We},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Rt}}]),vertexShader:Pt.meshphysical_vert,fragmentShader:Pt.meshphysical_frag};const sc={r:0,b:0,g:0},ms=new Xi,XE=new Zt;function qE(i,e,t,r,o,a,c){const u=new Ft(0);let d=a===!0?0:1,h,p,v=null,g=0,y=null;function M(A){let C=A.isScene===!0?A.background:null;return C&&C.isTexture&&(C=(A.backgroundBlurriness>0?t:e).get(C)),C}function E(A){let C=!1;const z=M(A);z===null?_(u,d):z&&z.isColor&&(_(z,1),C=!0);const F=i.xr.getEnvironmentBlendMode();F==="additive"?r.buffers.color.setClear(0,0,0,1,c):F==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,c),(i.autoClear||C)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function S(A,C){const z=M(C);z&&(z.isCubeTexture||z.mapping===Tc)?(p===void 0&&(p=new In(new Ia(1,1,1),new Jr({name:"BackgroundCubeMaterial",uniforms:No(ji.backgroundCube.uniforms),vertexShader:ji.backgroundCube.vertexShader,fragmentShader:ji.backgroundCube.fragmentShader,side:si,depthTest:!1,depthWrite:!1,fog:!1})),p.geometry.deleteAttribute("normal"),p.geometry.deleteAttribute("uv"),p.onBeforeRender=function(F,I,k){this.matrixWorld.copyPosition(k.matrixWorld)},Object.defineProperty(p.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),o.update(p)),ms.copy(C.backgroundRotation),ms.x*=-1,ms.y*=-1,ms.z*=-1,z.isCubeTexture&&z.isRenderTargetTexture===!1&&(ms.y*=-1,ms.z*=-1),p.material.uniforms.envMap.value=z,p.material.uniforms.flipEnvMap.value=z.isCubeTexture&&z.isRenderTargetTexture===!1?-1:1,p.material.uniforms.backgroundBlurriness.value=C.backgroundBlurriness,p.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,p.material.uniforms.backgroundRotation.value.setFromMatrix4(XE.makeRotationFromEuler(ms)),p.material.toneMapped=Vt.getTransfer(z.colorSpace)!==jt,(v!==z||g!==z.version||y!==i.toneMapping)&&(p.material.needsUpdate=!0,v=z,g=z.version,y=i.toneMapping),p.layers.enableAll(),A.unshift(p,p.geometry,p.material,0,0,null)):z&&z.isTexture&&(h===void 0&&(h=new In(new Da(2,2),new Jr({name:"BackgroundMaterial",uniforms:No(ji.background.uniforms),vertexShader:ji.background.vertexShader,fragmentShader:ji.background.fragmentShader,side:$r,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),o.update(h)),h.material.uniforms.t2D.value=z,h.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,h.material.toneMapped=Vt.getTransfer(z.colorSpace)!==jt,z.matrixAutoUpdate===!0&&z.updateMatrix(),h.material.uniforms.uvTransform.value.copy(z.matrix),(v!==z||g!==z.version||y!==i.toneMapping)&&(h.material.needsUpdate=!0,v=z,g=z.version,y=i.toneMapping),h.layers.enableAll(),A.unshift(h,h.geometry,h.material,0,0,null))}function _(A,C){A.getRGB(sc,Iv(i)),r.buffers.color.setClear(sc.r,sc.g,sc.b,C,c)}function T(){p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0)}return{getClearColor:function(){return u},setClearColor:function(A,C=1){u.set(A),d=C,_(u,d)},getClearAlpha:function(){return d},setClearAlpha:function(A){d=A,_(u,d)},render:E,addToRenderList:S,dispose:T}}function YE(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),r={},o=g(null);let a=o,c=!1;function u(w,L,W,H,j){let le=!1;const Q=v(H,W,L);a!==Q&&(a=Q,h(a.object)),le=y(w,H,W,j),le&&M(w,H,W,j),j!==null&&e.update(j,i.ELEMENT_ARRAY_BUFFER),(le||c)&&(c=!1,C(w,L,W,H),j!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(j).buffer))}function d(){return i.createVertexArray()}function h(w){return i.bindVertexArray(w)}function p(w){return i.deleteVertexArray(w)}function v(w,L,W){const H=W.wireframe===!0;let j=r[w.id];j===void 0&&(j={},r[w.id]=j);let le=j[L.id];le===void 0&&(le={},j[L.id]=le);let Q=le[H];return Q===void 0&&(Q=g(d()),le[H]=Q),Q}function g(w){const L=[],W=[],H=[];for(let j=0;j<t;j++)L[j]=0,W[j]=0,H[j]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:W,attributeDivisors:H,object:w,attributes:{},index:null}}function y(w,L,W,H){const j=a.attributes,le=L.attributes;let Q=0;const J=W.getAttributes();for(const V in J)if(J[V].location>=0){const te=j[V];let B=le[V];if(B===void 0&&(V==="instanceMatrix"&&w.instanceMatrix&&(B=w.instanceMatrix),V==="instanceColor"&&w.instanceColor&&(B=w.instanceColor)),te===void 0||te.attribute!==B||B&&te.data!==B.data)return!0;Q++}return a.attributesNum!==Q||a.index!==H}function M(w,L,W,H){const j={},le=L.attributes;let Q=0;const J=W.getAttributes();for(const V in J)if(J[V].location>=0){let te=le[V];te===void 0&&(V==="instanceMatrix"&&w.instanceMatrix&&(te=w.instanceMatrix),V==="instanceColor"&&w.instanceColor&&(te=w.instanceColor));const B={};B.attribute=te,te&&te.data&&(B.data=te.data),j[V]=B,Q++}a.attributes=j,a.attributesNum=Q,a.index=H}function E(){const w=a.newAttributes;for(let L=0,W=w.length;L<W;L++)w[L]=0}function S(w){_(w,0)}function _(w,L){const W=a.newAttributes,H=a.enabledAttributes,j=a.attributeDivisors;W[w]=1,H[w]===0&&(i.enableVertexAttribArray(w),H[w]=1),j[w]!==L&&(i.vertexAttribDivisor(w,L),j[w]=L)}function T(){const w=a.newAttributes,L=a.enabledAttributes;for(let W=0,H=L.length;W<H;W++)L[W]!==w[W]&&(i.disableVertexAttribArray(W),L[W]=0)}function A(w,L,W,H,j,le,Q){Q===!0?i.vertexAttribIPointer(w,L,W,j,le):i.vertexAttribPointer(w,L,W,H,j,le)}function C(w,L,W,H){E();const j=H.attributes,le=W.getAttributes(),Q=L.defaultAttributeValues;for(const J in le){const V=le[J];if(V.location>=0){let oe=j[J];if(oe===void 0&&(J==="instanceMatrix"&&w.instanceMatrix&&(oe=w.instanceMatrix),J==="instanceColor"&&w.instanceColor&&(oe=w.instanceColor)),oe!==void 0){const te=oe.normalized,B=oe.itemSize,se=e.get(oe);if(se===void 0)continue;const Ue=se.buffer,ne=se.type,ye=se.bytesPerElement,Ae=ne===i.INT||ne===i.UNSIGNED_INT||oe.gpuType===Mh;if(oe.isInterleavedBufferAttribute){const ge=oe.data,he=ge.stride,Je=oe.offset;if(ge.isInstancedInterleavedBuffer){for(let ze=0;ze<V.locationSize;ze++)_(V.location+ze,ge.meshPerAttribute);w.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=ge.meshPerAttribute*ge.count)}else for(let ze=0;ze<V.locationSize;ze++)S(V.location+ze);i.bindBuffer(i.ARRAY_BUFFER,Ue);for(let ze=0;ze<V.locationSize;ze++)A(V.location+ze,B/V.locationSize,ne,te,he*ye,(Je+B/V.locationSize*ze)*ye,Ae)}else{if(oe.isInstancedBufferAttribute){for(let ge=0;ge<V.locationSize;ge++)_(V.location+ge,oe.meshPerAttribute);w.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let ge=0;ge<V.locationSize;ge++)S(V.location+ge);i.bindBuffer(i.ARRAY_BUFFER,Ue);for(let ge=0;ge<V.locationSize;ge++)A(V.location+ge,B/V.locationSize,ne,te,B*ye,B/V.locationSize*ge*ye,Ae)}}else if(Q!==void 0){const te=Q[J];if(te!==void 0)switch(te.length){case 2:i.vertexAttrib2fv(V.location,te);break;case 3:i.vertexAttrib3fv(V.location,te);break;case 4:i.vertexAttrib4fv(V.location,te);break;default:i.vertexAttrib1fv(V.location,te)}}}}T()}function z(){k();for(const w in r){const L=r[w];for(const W in L){const H=L[W];for(const j in H)p(H[j].object),delete H[j];delete L[W]}delete r[w]}}function F(w){if(r[w.id]===void 0)return;const L=r[w.id];for(const W in L){const H=L[W];for(const j in H)p(H[j].object),delete H[j];delete L[W]}delete r[w.id]}function I(w){for(const L in r){const W=r[L];if(W[w.id]===void 0)continue;const H=W[w.id];for(const j in H)p(H[j].object),delete H[j];delete W[w.id]}}function k(){b(),c=!0,a!==o&&(a=o,h(a.object))}function b(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:u,reset:k,resetDefaultState:b,dispose:z,releaseStatesOfGeometry:F,releaseStatesOfProgram:I,initAttributes:E,enableAttribute:S,disableUnusedAttributes:T}}function $E(i,e,t){let r;function o(h){r=h}function a(h,p){i.drawArrays(r,h,p),t.update(p,r,1)}function c(h,p,v){v!==0&&(i.drawArraysInstanced(r,h,p,v),t.update(p,r,v))}function u(h,p,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,h,0,p,0,v);let y=0;for(let M=0;M<v;M++)y+=p[M];t.update(y,r,1)}function d(h,p,v,g){if(v===0)return;const y=e.get("WEBGL_multi_draw");if(y===null)for(let M=0;M<h.length;M++)c(h[M],p[M],g[M]);else{y.multiDrawArraysInstancedWEBGL(r,h,0,p,0,g,0,v);let M=0;for(let E=0;E<v;E++)M+=p[E]*g[E];t.update(M,r,1)}}this.setMode=o,this.render=a,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function KE(i,e,t,r){let o;function a(){if(o!==void 0)return o;if(e.has("EXT_texture_filter_anisotropic")===!0){const I=e.get("EXT_texture_filter_anisotropic");o=i.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function c(I){return!(I!==Oi&&r.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function u(I){const k=I===Pa&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(I!==hr&&r.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==ur&&!k)}function d(I){if(I==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp";const p=d(h);p!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",p,"instead."),h=p);const v=t.logarithmicDepthBuffer===!0,g=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),y=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),E=i.getParameter(i.MAX_TEXTURE_SIZE),S=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),_=i.getParameter(i.MAX_VERTEX_ATTRIBS),T=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),C=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),z=M>0,F=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:d,textureFormatReadable:c,textureTypeReadable:u,precision:h,logarithmicDepthBuffer:v,reverseDepthBuffer:g,maxTextures:y,maxVertexTextures:M,maxTextureSize:E,maxCubemapSize:S,maxAttributes:_,maxVertexUniforms:T,maxVaryings:A,maxFragmentUniforms:C,vertexTextures:z,maxSamples:F}}function JE(i){const e=this;let t=null,r=0,o=!1,a=!1;const c=new ys,u=new Rt,d={value:null,needsUpdate:!1};this.uniform=d,this.numPlanes=0,this.numIntersection=0,this.init=function(v,g){const y=v.length!==0||g||r!==0||o;return o=g,r=v.length,y},this.beginShadows=function(){a=!0,p(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(v,g){t=p(v,g,0)},this.setState=function(v,g,y){const M=v.clippingPlanes,E=v.clipIntersection,S=v.clipShadows,_=i.get(v);if(!o||M===null||M.length===0||a&&!S)a?p(null):h();else{const T=a?0:r,A=T*4;let C=_.clippingState||null;d.value=C,C=p(M,g,A,y);for(let z=0;z!==A;++z)C[z]=t[z];_.clippingState=C,this.numIntersection=E?this.numPlanes:0,this.numPlanes+=T}};function h(){d.value!==t&&(d.value=t,d.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function p(v,g,y,M){const E=v!==null?v.length:0;let S=null;if(E!==0){if(S=d.value,M!==!0||S===null){const _=y+E*4,T=g.matrixWorldInverse;u.getNormalMatrix(T),(S===null||S.length<_)&&(S=new Float32Array(_));for(let A=0,C=y;A!==E;++A,C+=4)c.copy(v[A]).applyMatrix4(T,u),c.normal.toArray(S,C),S[C+3]=c.constant}d.value=S,d.needsUpdate=!0}return e.numPlanes=E,e.numIntersection=0,S}}function ZE(i){let e=new WeakMap;function t(c,u){return u===Ld?c.mapping=Co:u===Id&&(c.mapping=Ao),c}function r(c){if(c&&c.isTexture){const u=c.mapping;if(u===Ld||u===Id)if(e.has(c)){const d=e.get(c).texture;return t(d,c.mapping)}else{const d=c.image;if(d&&d.height>0){const h=new SS(d.height);return h.fromEquirectangularTexture(i,c),e.set(c,h),c.addEventListener("dispose",o),t(h.texture,c.mapping)}else return null}}return c}function o(c){const u=c.target;u.removeEventListener("dispose",o);const d=e.get(u);d!==void 0&&(e.delete(u),d.dispose())}function a(){e=new WeakMap}return{get:r,dispose:a}}const xo=4,Xg=[.125,.215,.35,.446,.526,.582],Ms=20,kf=new qv,qg=new Ft;let Bf=null,zf=0,Vf=0,Hf=!1;const xs=(1+Math.sqrt(5))/2,po=1/xs,Yg=[new q(-xs,po,0),new q(xs,po,0),new q(-po,0,xs),new q(po,0,xs),new q(0,xs,-po),new q(0,xs,po),new q(-1,1,-1),new q(1,1,-1),new q(-1,1,1),new q(1,1,1)],QE=new q;class ph{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,r=.1,o=100,a={}){const{size:c=256,position:u=QE}=a;Bf=this._renderer.getRenderTarget(),zf=this._renderer.getActiveCubeFace(),Vf=this._renderer.getActiveMipmapLevel(),Hf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(c);const d=this._allocateTargets();return d.depthBuffer=!0,this._sceneToCubeUV(e,r,o,d,u),t>0&&this._blur(d,0,0,t),this._applyPMREM(d),this._cleanup(d),d}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Jg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Kg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Bf,zf,Vf),this._renderer.xr.enabled=Hf,e.scissorTest=!1,oc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Co||e.mapping===Ao?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Bf=this._renderer.getRenderTarget(),zf=this._renderer.getActiveCubeFace(),Vf=this._renderer.getActiveMipmapLevel(),Hf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const r=t||this._allocateTargets();return this._textureToCubeUV(e,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,r={magFilter:Fi,minFilter:Fi,generateMipmaps:!1,type:Pa,format:Oi,colorSpace:Po,depthBuffer:!1},o=$g(e,t,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=$g(e,t,r);const{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ew(a)),this._blurMaterial=tw(a,e,t)}return o}_compileMaterial(e){const t=new In(this._lodPlanes[0],e);this._renderer.compile(t,kf)}_sceneToCubeUV(e,t,r,o,a){const d=new wi(90,1,t,r),h=[1,-1,1,1,1,1],p=[1,1,1,-1,-1,-1],v=this._renderer,g=v.autoClear,y=v.toneMapping;v.getClearColor(qg),v.toneMapping=Xr,v.autoClear=!1;const M=new Nh({name:"PMREM.Background",side:si,depthWrite:!1,depthTest:!1}),E=new In(new Ia,M);let S=!1;const _=e.background;_?_.isColor&&(M.color.copy(_),e.background=null,S=!0):(M.color.copy(qg),S=!0);for(let T=0;T<6;T++){const A=T%3;A===0?(d.up.set(0,h[T],0),d.position.set(a.x,a.y,a.z),d.lookAt(a.x+p[T],a.y,a.z)):A===1?(d.up.set(0,0,h[T]),d.position.set(a.x,a.y,a.z),d.lookAt(a.x,a.y+p[T],a.z)):(d.up.set(0,h[T],0),d.position.set(a.x,a.y,a.z),d.lookAt(a.x,a.y,a.z+p[T]));const C=this._cubeSize;oc(o,A*C,T>2?C:0,C,C),v.setRenderTarget(o),S&&v.render(E,d),v.render(e,d)}E.geometry.dispose(),E.material.dispose(),v.toneMapping=y,v.autoClear=g,e.background=_}_textureToCubeUV(e,t){const r=this._renderer,o=e.mapping===Co||e.mapping===Ao;o?(this._cubemapMaterial===null&&(this._cubemapMaterial=Jg()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Kg());const a=o?this._cubemapMaterial:this._equirectMaterial,c=new In(this._lodPlanes[0],a),u=a.uniforms;u.envMap.value=e;const d=this._cubeSize;oc(t,0,0,3*d,2*d),r.setRenderTarget(t),r.render(c,kf)}_applyPMREM(e){const t=this._renderer,r=t.autoClear;t.autoClear=!1;const o=this._lodPlanes.length;for(let a=1;a<o;a++){const c=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),u=Yg[(o-a-1)%Yg.length];this._blur(e,a-1,a,c,u)}t.autoClear=r}_blur(e,t,r,o,a){const c=this._pingPongRenderTarget;this._halfBlur(e,c,t,r,o,"latitudinal",a),this._halfBlur(c,e,r,r,o,"longitudinal",a)}_halfBlur(e,t,r,o,a,c,u){const d=this._renderer,h=this._blurMaterial;c!=="latitudinal"&&c!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const p=3,v=new In(this._lodPlanes[o],h),g=h.uniforms,y=this._sizeLods[r]-1,M=isFinite(a)?Math.PI/(2*y):2*Math.PI/(2*Ms-1),E=a/M,S=isFinite(a)?1+Math.floor(p*E):Ms;S>Ms&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${S} samples when the maximum is set to ${Ms}`);const _=[];let T=0;for(let I=0;I<Ms;++I){const k=I/E,b=Math.exp(-k*k/2);_.push(b),I===0?T+=b:I<S&&(T+=2*b)}for(let I=0;I<_.length;I++)_[I]=_[I]/T;g.envMap.value=e.texture,g.samples.value=S,g.weights.value=_,g.latitudinal.value=c==="latitudinal",u&&(g.poleAxis.value=u);const{_lodMax:A}=this;g.dTheta.value=M,g.mipInt.value=A-r;const C=this._sizeLods[o],z=3*C*(o>A-xo?o-A+xo:0),F=4*(this._cubeSize-C);oc(t,z,F,3*C,2*C),d.setRenderTarget(t),d.render(v,kf)}}function ew(i){const e=[],t=[],r=[];let o=i;const a=i-xo+1+Xg.length;for(let c=0;c<a;c++){const u=Math.pow(2,o);t.push(u);let d=1/u;c>i-xo?d=Xg[c-i+xo-1]:c===0&&(d=0),r.push(d);const h=1/(u-2),p=-h,v=1+h,g=[p,p,v,p,v,v,p,p,v,v,p,v],y=6,M=6,E=3,S=2,_=1,T=new Float32Array(E*M*y),A=new Float32Array(S*M*y),C=new Float32Array(_*M*y);for(let F=0;F<y;F++){const I=F%3*2/3-1,k=F>2?0:-1,b=[I,k,0,I+2/3,k,0,I+2/3,k+1,0,I,k,0,I+2/3,k+1,0,I,k+1,0];T.set(b,E*M*F),A.set(g,S*M*F);const w=[F,F,F,F,F,F];C.set(w,_*M*F)}const z=new ki;z.setAttribute("position",new hi(T,E)),z.setAttribute("uv",new hi(A,S)),z.setAttribute("faceIndex",new hi(C,_)),e.push(z),o>xo&&o--}return{lodPlanes:e,sizeLods:t,sigmas:r}}function $g(i,e,t){const r=new ws(i,e,t);return r.texture.mapping=Tc,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function oc(i,e,t,r,o){i.viewport.set(e,t,r,o),i.scissor.set(e,t,r,o)}function tw(i,e,t){const r=new Float32Array(Ms),o=new q(0,1,0);return new Jr({name:"SphericalGaussianBlur",defines:{n:Ms,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:o}},vertexShader:Fh(),fragmentShader:`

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
		`,blending:jr,depthTest:!1,depthWrite:!1})}function Kg(){return new Jr({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Fh(),fragmentShader:`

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
		`,blending:jr,depthTest:!1,depthWrite:!1})}function Jg(){return new Jr({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Fh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:jr,depthTest:!1,depthWrite:!1})}function Fh(){return`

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
	`}function nw(i){let e=new WeakMap,t=null;function r(u){if(u&&u.isTexture){const d=u.mapping,h=d===Ld||d===Id,p=d===Co||d===Ao;if(h||p){let v=e.get(u);const g=v!==void 0?v.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return t===null&&(t=new ph(i)),v=h?t.fromEquirectangular(u,v):t.fromCubemap(u,v),v.texture.pmremVersion=u.pmremVersion,e.set(u,v),v.texture;if(v!==void 0)return v.texture;{const y=u.image;return h&&y&&y.height>0||p&&y&&o(y)?(t===null&&(t=new ph(i)),v=h?t.fromEquirectangular(u):t.fromCubemap(u),v.texture.pmremVersion=u.pmremVersion,e.set(u,v),u.addEventListener("dispose",a),v.texture):null}}}return u}function o(u){let d=0;const h=6;for(let p=0;p<h;p++)u[p]!==void 0&&d++;return d===h}function a(u){const d=u.target;d.removeEventListener("dispose",a);const h=e.get(d);h!==void 0&&(e.delete(d),h.dispose())}function c(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:r,dispose:c}}function iw(i){const e={};function t(r){if(e[r]!==void 0)return e[r];let o;switch(r){case"WEBGL_depth_texture":o=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":o=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":o=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":o=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:o=i.getExtension(r)}return e[r]=o,o}return{has:function(r){return t(r)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(r){const o=t(r);return o===null&&_s("THREE.WebGLRenderer: "+r+" extension not supported."),o}}}function rw(i,e,t,r){const o={},a=new WeakMap;function c(v){const g=v.target;g.index!==null&&e.remove(g.index);for(const M in g.attributes)e.remove(g.attributes[M]);g.removeEventListener("dispose",c),delete o[g.id];const y=a.get(g);y&&(e.remove(y),a.delete(g)),r.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function u(v,g){return o[g.id]===!0||(g.addEventListener("dispose",c),o[g.id]=!0,t.memory.geometries++),g}function d(v){const g=v.attributes;for(const y in g)e.update(g[y],i.ARRAY_BUFFER)}function h(v){const g=[],y=v.index,M=v.attributes.position;let E=0;if(y!==null){const T=y.array;E=y.version;for(let A=0,C=T.length;A<C;A+=3){const z=T[A+0],F=T[A+1],I=T[A+2];g.push(z,F,F,I,I,z)}}else if(M!==void 0){const T=M.array;E=M.version;for(let A=0,C=T.length/3-1;A<C;A+=3){const z=A+0,F=A+1,I=A+2;g.push(z,F,F,I,I,z)}}else return;const S=new(Av(g)?Lv:Nv)(g,1);S.version=E;const _=a.get(v);_&&e.remove(_),a.set(v,S)}function p(v){const g=a.get(v);if(g){const y=v.index;y!==null&&g.version<y.version&&h(v)}else h(v);return a.get(v)}return{get:u,update:d,getWireframeAttribute:p}}function sw(i,e,t){let r;function o(g){r=g}let a,c;function u(g){a=g.type,c=g.bytesPerElement}function d(g,y){i.drawElements(r,y,a,g*c),t.update(y,r,1)}function h(g,y,M){M!==0&&(i.drawElementsInstanced(r,y,a,g*c,M),t.update(y,r,M))}function p(g,y,M){if(M===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,y,0,a,g,0,M);let S=0;for(let _=0;_<M;_++)S+=y[_];t.update(S,r,1)}function v(g,y,M,E){if(M===0)return;const S=e.get("WEBGL_multi_draw");if(S===null)for(let _=0;_<g.length;_++)h(g[_]/c,y[_],E[_]);else{S.multiDrawElementsInstancedWEBGL(r,y,0,a,g,0,E,0,M);let _=0;for(let T=0;T<M;T++)_+=y[T]*E[T];t.update(_,r,1)}}this.setMode=o,this.setIndex=u,this.render=d,this.renderInstances=h,this.renderMultiDraw=p,this.renderMultiDrawInstances=v}function ow(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function r(a,c,u){switch(t.calls++,c){case i.TRIANGLES:t.triangles+=u*(a/3);break;case i.LINES:t.lines+=u*(a/2);break;case i.LINE_STRIP:t.lines+=u*(a-1);break;case i.LINE_LOOP:t.lines+=u*a;break;case i.POINTS:t.points+=u*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",c);break}}function o(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:o,update:r}}function aw(i,e,t){const r=new WeakMap,o=new ln;function a(c,u,d){const h=c.morphTargetInfluences,p=u.morphAttributes.position||u.morphAttributes.normal||u.morphAttributes.color,v=p!==void 0?p.length:0;let g=r.get(u);if(g===void 0||g.count!==v){let w=function(){k.dispose(),r.delete(u),u.removeEventListener("dispose",w)};var y=w;g!==void 0&&g.texture.dispose();const M=u.morphAttributes.position!==void 0,E=u.morphAttributes.normal!==void 0,S=u.morphAttributes.color!==void 0,_=u.morphAttributes.position||[],T=u.morphAttributes.normal||[],A=u.morphAttributes.color||[];let C=0;M===!0&&(C=1),E===!0&&(C=2),S===!0&&(C=3);let z=u.attributes.position.count*C,F=1;z>e.maxTextureSize&&(F=Math.ceil(z/e.maxTextureSize),z=e.maxTextureSize);const I=new Float32Array(z*F*4*v),k=new Rv(I,z,F,v);k.type=ur,k.needsUpdate=!0;const b=C*4;for(let L=0;L<v;L++){const W=_[L],H=T[L],j=A[L],le=z*F*4*L;for(let Q=0;Q<W.count;Q++){const J=Q*b;M===!0&&(o.fromBufferAttribute(W,Q),I[le+J+0]=o.x,I[le+J+1]=o.y,I[le+J+2]=o.z,I[le+J+3]=0),E===!0&&(o.fromBufferAttribute(H,Q),I[le+J+4]=o.x,I[le+J+5]=o.y,I[le+J+6]=o.z,I[le+J+7]=0),S===!0&&(o.fromBufferAttribute(j,Q),I[le+J+8]=o.x,I[le+J+9]=o.y,I[le+J+10]=o.z,I[le+J+11]=j.itemSize===4?o.w:1)}}g={count:v,texture:k,size:new We(z,F)},r.set(u,g),u.addEventListener("dispose",w)}if(c.isInstancedMesh===!0&&c.morphTexture!==null)d.getUniforms().setValue(i,"morphTexture",c.morphTexture,t);else{let M=0;for(let S=0;S<h.length;S++)M+=h[S];const E=u.morphTargetsRelative?1:1-M;d.getUniforms().setValue(i,"morphTargetBaseInfluence",E),d.getUniforms().setValue(i,"morphTargetInfluences",h)}d.getUniforms().setValue(i,"morphTargetsTexture",g.texture,t),d.getUniforms().setValue(i,"morphTargetsTextureSize",g.size)}return{update:a}}function lw(i,e,t,r){let o=new WeakMap;function a(d){const h=r.render.frame,p=d.geometry,v=e.get(d,p);if(o.get(v)!==h&&(e.update(v),o.set(v,h)),d.isInstancedMesh&&(d.hasEventListener("dispose",u)===!1&&d.addEventListener("dispose",u),o.get(d)!==h&&(t.update(d.instanceMatrix,i.ARRAY_BUFFER),d.instanceColor!==null&&t.update(d.instanceColor,i.ARRAY_BUFFER),o.set(d,h))),d.isSkinnedMesh){const g=d.skeleton;o.get(g)!==h&&(g.update(),o.set(g,h))}return v}function c(){o=new WeakMap}function u(d){const h=d.target;h.removeEventListener("dispose",u),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:c}}const $v=new zn,Zg=new Ov(1,1),Kv=new Rv,Jv=new rS,Zv=new Uv,Qg=[],e0=[],t0=new Float32Array(16),n0=new Float32Array(9),i0=new Float32Array(4);function Do(i,e,t){const r=i[0];if(r<=0||r>0)return i;const o=e*t;let a=Qg[o];if(a===void 0&&(a=new Float32Array(o),Qg[o]=a),e!==0){r.toArray(a,0);for(let c=1,u=0;c!==e;++c)u+=t,i[c].toArray(a,u)}return a}function xn(i,e){if(i.length!==e.length)return!1;for(let t=0,r=i.length;t<r;t++)if(i[t]!==e[t])return!1;return!0}function Sn(i,e){for(let t=0,r=e.length;t<r;t++)i[t]=e[t]}function bc(i,e){let t=e0[e];t===void 0&&(t=new Int32Array(e),e0[e]=t);for(let r=0;r!==e;++r)t[r]=i.allocateTextureUnit();return t}function cw(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function uw(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xn(t,e))return;i.uniform2fv(this.addr,e),Sn(t,e)}}function fw(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(xn(t,e))return;i.uniform3fv(this.addr,e),Sn(t,e)}}function dw(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xn(t,e))return;i.uniform4fv(this.addr,e),Sn(t,e)}}function hw(i,e){const t=this.cache,r=e.elements;if(r===void 0){if(xn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Sn(t,e)}else{if(xn(t,r))return;i0.set(r),i.uniformMatrix2fv(this.addr,!1,i0),Sn(t,r)}}function pw(i,e){const t=this.cache,r=e.elements;if(r===void 0){if(xn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Sn(t,e)}else{if(xn(t,r))return;n0.set(r),i.uniformMatrix3fv(this.addr,!1,n0),Sn(t,r)}}function mw(i,e){const t=this.cache,r=e.elements;if(r===void 0){if(xn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Sn(t,e)}else{if(xn(t,r))return;t0.set(r),i.uniformMatrix4fv(this.addr,!1,t0),Sn(t,r)}}function gw(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function vw(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xn(t,e))return;i.uniform2iv(this.addr,e),Sn(t,e)}}function _w(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(xn(t,e))return;i.uniform3iv(this.addr,e),Sn(t,e)}}function yw(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xn(t,e))return;i.uniform4iv(this.addr,e),Sn(t,e)}}function xw(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Sw(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xn(t,e))return;i.uniform2uiv(this.addr,e),Sn(t,e)}}function Mw(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(xn(t,e))return;i.uniform3uiv(this.addr,e),Sn(t,e)}}function Ew(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xn(t,e))return;i.uniform4uiv(this.addr,e),Sn(t,e)}}function ww(i,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(i.uniform1i(this.addr,o),r[0]=o);let a;this.type===i.SAMPLER_2D_SHADOW?(Zg.compareFunction=Cv,a=Zg):a=$v,t.setTexture2D(e||a,o)}function Tw(i,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(i.uniform1i(this.addr,o),r[0]=o),t.setTexture3D(e||Jv,o)}function Cw(i,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(i.uniform1i(this.addr,o),r[0]=o),t.setTextureCube(e||Zv,o)}function Aw(i,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(i.uniform1i(this.addr,o),r[0]=o),t.setTexture2DArray(e||Kv,o)}function Rw(i){switch(i){case 5126:return cw;case 35664:return uw;case 35665:return fw;case 35666:return dw;case 35674:return hw;case 35675:return pw;case 35676:return mw;case 5124:case 35670:return gw;case 35667:case 35671:return vw;case 35668:case 35672:return _w;case 35669:case 35673:return yw;case 5125:return xw;case 36294:return Sw;case 36295:return Mw;case 36296:return Ew;case 35678:case 36198:case 36298:case 36306:case 35682:return ww;case 35679:case 36299:case 36307:return Tw;case 35680:case 36300:case 36308:case 36293:return Cw;case 36289:case 36303:case 36311:case 36292:return Aw}}function bw(i,e){i.uniform1fv(this.addr,e)}function Pw(i,e){const t=Do(e,this.size,2);i.uniform2fv(this.addr,t)}function Nw(i,e){const t=Do(e,this.size,3);i.uniform3fv(this.addr,t)}function Lw(i,e){const t=Do(e,this.size,4);i.uniform4fv(this.addr,t)}function Iw(i,e){const t=Do(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Dw(i,e){const t=Do(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Uw(i,e){const t=Do(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Fw(i,e){i.uniform1iv(this.addr,e)}function Ow(i,e){i.uniform2iv(this.addr,e)}function kw(i,e){i.uniform3iv(this.addr,e)}function Bw(i,e){i.uniform4iv(this.addr,e)}function zw(i,e){i.uniform1uiv(this.addr,e)}function Vw(i,e){i.uniform2uiv(this.addr,e)}function Hw(i,e){i.uniform3uiv(this.addr,e)}function Gw(i,e){i.uniform4uiv(this.addr,e)}function Ww(i,e,t){const r=this.cache,o=e.length,a=bc(t,o);xn(r,a)||(i.uniform1iv(this.addr,a),Sn(r,a));for(let c=0;c!==o;++c)t.setTexture2D(e[c]||$v,a[c])}function jw(i,e,t){const r=this.cache,o=e.length,a=bc(t,o);xn(r,a)||(i.uniform1iv(this.addr,a),Sn(r,a));for(let c=0;c!==o;++c)t.setTexture3D(e[c]||Jv,a[c])}function Xw(i,e,t){const r=this.cache,o=e.length,a=bc(t,o);xn(r,a)||(i.uniform1iv(this.addr,a),Sn(r,a));for(let c=0;c!==o;++c)t.setTextureCube(e[c]||Zv,a[c])}function qw(i,e,t){const r=this.cache,o=e.length,a=bc(t,o);xn(r,a)||(i.uniform1iv(this.addr,a),Sn(r,a));for(let c=0;c!==o;++c)t.setTexture2DArray(e[c]||Kv,a[c])}function Yw(i){switch(i){case 5126:return bw;case 35664:return Pw;case 35665:return Nw;case 35666:return Lw;case 35674:return Iw;case 35675:return Dw;case 35676:return Uw;case 5124:case 35670:return Fw;case 35667:case 35671:return Ow;case 35668:case 35672:return kw;case 35669:case 35673:return Bw;case 5125:return zw;case 36294:return Vw;case 36295:return Hw;case 36296:return Gw;case 35678:case 36198:case 36298:case 36306:case 35682:return Ww;case 35679:case 36299:case 36307:return jw;case 35680:case 36300:case 36308:case 36293:return Xw;case 36289:case 36303:case 36311:case 36292:return qw}}class $w{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.setValue=Rw(t.type)}}class Kw{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Yw(t.type)}}class Jw{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,r){const o=this.seq;for(let a=0,c=o.length;a!==c;++a){const u=o[a];u.setValue(e,t[u.id],r)}}}const Gf=/(\w+)(\])?(\[|\.)?/g;function r0(i,e){i.seq.push(e),i.map[e.id]=e}function Zw(i,e,t){const r=i.name,o=r.length;for(Gf.lastIndex=0;;){const a=Gf.exec(r),c=Gf.lastIndex;let u=a[1];const d=a[2]==="]",h=a[3];if(d&&(u=u|0),h===void 0||h==="["&&c+2===o){r0(t,h===void 0?new $w(u,i,e):new Kw(u,i,e));break}else{let v=t.map[u];v===void 0&&(v=new Jw(u),r0(t,v)),t=v}}}class mc{constructor(e,t){this.seq=[],this.map={};const r=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<r;++o){const a=e.getActiveUniform(t,o),c=e.getUniformLocation(t,a.name);Zw(a,c,this)}}setValue(e,t,r,o){const a=this.map[t];a!==void 0&&a.setValue(e,r,o)}setOptional(e,t,r){const o=t[r];o!==void 0&&this.setValue(e,r,o)}static upload(e,t,r,o){for(let a=0,c=t.length;a!==c;++a){const u=t[a],d=r[u.id];d.needsUpdate!==!1&&u.setValue(e,d.value,o)}}static seqWithValue(e,t){const r=[];for(let o=0,a=e.length;o!==a;++o){const c=e[o];c.id in t&&r.push(c)}return r}}function s0(i,e,t){const r=i.createShader(e);return i.shaderSource(r,t),i.compileShader(r),r}const Qw=37297;let eT=0;function tT(i,e){const t=i.split(`
`),r=[],o=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let c=o;c<a;c++){const u=c+1;r.push(`${u===e?">":" "} ${u}: ${t[c]}`)}return r.join(`
`)}const o0=new Rt;function nT(i){Vt._getMatrix(o0,Vt.workingColorSpace,i);const e=`mat3( ${o0.elements.map(t=>t.toFixed(4))} )`;switch(Vt.getTransfer(i)){case xc:return[e,"LinearTransferOETF"];case jt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function a0(i,e,t){const r=i.getShaderParameter(e,i.COMPILE_STATUS),o=i.getShaderInfoLog(e).trim();if(r&&o==="")return"";const a=/ERROR: 0:(\d+)/.exec(o);if(a){const c=parseInt(a[1]);return t.toUpperCase()+`

`+o+`

`+tT(i.getShaderSource(e),c)}else return o}function iT(i,e){const t=nT(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function rT(i,e){let t;switch(e){case Nx:t="Linear";break;case Lx:t="Reinhard";break;case Ix:t="Cineon";break;case Dx:t="ACESFilmic";break;case Fx:t="AgX";break;case hv:t="Neutral";break;case Ux:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const ac=new q;function sT(){Vt.getLuminanceCoefficients(ac);const i=ac.x.toFixed(4),e=ac.y.toFixed(4),t=ac.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function oT(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xa).join(`
`)}function aT(i){const e=[];for(const t in i){const r=i[t];r!==!1&&e.push("#define "+t+" "+r)}return e.join(`
`)}function lT(i,e){const t={},r=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let o=0;o<r;o++){const a=i.getActiveAttrib(e,o),c=a.name;let u=1;a.type===i.FLOAT_MAT2&&(u=2),a.type===i.FLOAT_MAT3&&(u=3),a.type===i.FLOAT_MAT4&&(u=4),t[c]={type:a.type,location:i.getAttribLocation(e,c),locationSize:u}}return t}function xa(i){return i!==""}function l0(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function c0(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const cT=/^[ \t]*#include +<([\w\d./]+)>/gm;function mh(i){return i.replace(cT,fT)}const uT=new Map;function fT(i,e){let t=Pt[e];if(t===void 0){const r=uT.get(e);if(r!==void 0)t=Pt[r],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,r);else throw new Error("Can not resolve #include <"+e+">")}return mh(t)}const dT=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function u0(i){return i.replace(dT,hT)}function hT(i,e,t,r){let o="";for(let a=parseInt(e);a<parseInt(t);a++)o+=r.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return o}function f0(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function pT(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===fv?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===ux?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===cr&&(e="SHADOWMAP_TYPE_VSM"),e}function mT(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Co:case Ao:e="ENVMAP_TYPE_CUBE";break;case Tc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function gT(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ao:e="ENVMAP_MODE_REFRACTION";break}return e}function vT(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case dv:e="ENVMAP_BLENDING_MULTIPLY";break;case bx:e="ENVMAP_BLENDING_MIX";break;case Px:e="ENVMAP_BLENDING_ADD";break}return e}function _T(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,r=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:r,maxMip:t}}function yT(i,e,t,r){const o=i.getContext(),a=t.defines;let c=t.vertexShader,u=t.fragmentShader;const d=pT(t),h=mT(t),p=gT(t),v=vT(t),g=_T(t),y=oT(t),M=aT(a),E=o.createProgram();let S,_,T=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(S=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M].filter(xa).join(`
`),S.length>0&&(S+=`
`),_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M].filter(xa).join(`
`),_.length>0&&(_+=`
`)):(S=[f0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+p:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+d:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xa).join(`
`),_=[f0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+p:"",t.envMap?"#define "+v:"",g?"#define CUBEUV_TEXEL_WIDTH "+g.texelWidth:"",g?"#define CUBEUV_TEXEL_HEIGHT "+g.texelHeight:"",g?"#define CUBEUV_MAX_MIP "+g.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+d:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Xr?"#define TONE_MAPPING":"",t.toneMapping!==Xr?Pt.tonemapping_pars_fragment:"",t.toneMapping!==Xr?rT("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Pt.colorspace_pars_fragment,iT("linearToOutputTexel",t.outputColorSpace),sT(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(xa).join(`
`)),c=mh(c),c=l0(c,t),c=c0(c,t),u=mh(u),u=l0(u,t),u=c0(u,t),c=u0(c),u=u0(u),t.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,S=[y,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,_=["#define varying in",t.glslVersion===_g?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===_g?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);const A=T+S+c,C=T+_+u,z=s0(o,o.VERTEX_SHADER,A),F=s0(o,o.FRAGMENT_SHADER,C);o.attachShader(E,z),o.attachShader(E,F),t.index0AttributeName!==void 0?o.bindAttribLocation(E,0,t.index0AttributeName):t.morphTargets===!0&&o.bindAttribLocation(E,0,"position"),o.linkProgram(E);function I(L){if(i.debug.checkShaderErrors){const W=o.getProgramInfoLog(E).trim(),H=o.getShaderInfoLog(z).trim(),j=o.getShaderInfoLog(F).trim();let le=!0,Q=!0;if(o.getProgramParameter(E,o.LINK_STATUS)===!1)if(le=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(o,E,z,F);else{const J=a0(o,z,"vertex"),V=a0(o,F,"fragment");console.error("THREE.WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(E,o.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+W+`
`+J+`
`+V)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):(H===""||j==="")&&(Q=!1);Q&&(L.diagnostics={runnable:le,programLog:W,vertexShader:{log:H,prefix:S},fragmentShader:{log:j,prefix:_}})}o.deleteShader(z),o.deleteShader(F),k=new mc(o,E),b=lT(o,E)}let k;this.getUniforms=function(){return k===void 0&&I(this),k};let b;this.getAttributes=function(){return b===void 0&&I(this),b};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=o.getProgramParameter(E,Qw)),w},this.destroy=function(){r.releaseStatesOfProgram(this),o.deleteProgram(E),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=eT++,this.cacheKey=e,this.usedTimes=1,this.program=E,this.vertexShader=z,this.fragmentShader=F,this}let xT=0;class ST{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,r=e.fragmentShader,o=this._getShaderStage(t),a=this._getShaderStage(r),c=this._getShaderCacheForMaterial(e);return c.has(o)===!1&&(c.add(o),o.usedTimes++),c.has(a)===!1&&(c.add(a),a.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const r of t)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let r=t.get(e);return r===void 0&&(r=new Set,t.set(e,r)),r}_getShaderStage(e){const t=this.shaderCache;let r=t.get(e);return r===void 0&&(r=new MT(e),t.set(e,r)),r}}class MT{constructor(e){this.id=xT++,this.code=e,this.usedTimes=0}}function ET(i,e,t,r,o,a,c){const u=new Ph,d=new ST,h=new Set,p=[],v=o.logarithmicDepthBuffer,g=o.vertexTextures;let y=o.precision;const M={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function E(b){return h.add(b),b===0?"uv":`uv${b}`}function S(b,w,L,W,H){const j=W.fog,le=H.geometry,Q=b.isMeshStandardMaterial?W.environment:null,J=(b.isMeshStandardMaterial?t:e).get(b.envMap||Q),V=J&&J.mapping===Tc?J.image.height:null,oe=M[b.type];b.precision!==null&&(y=o.getMaxPrecision(b.precision),y!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",y,"instead."));const te=le.morphAttributes.position||le.morphAttributes.normal||le.morphAttributes.color,B=te!==void 0?te.length:0;let se=0;le.morphAttributes.position!==void 0&&(se=1),le.morphAttributes.normal!==void 0&&(se=2),le.morphAttributes.color!==void 0&&(se=3);let Ue,ne,ye,Ae;if(oe){const Nt=ji[oe];Ue=Nt.vertexShader,ne=Nt.fragmentShader}else Ue=b.vertexShader,ne=b.fragmentShader,d.update(b),ye=d.getVertexShaderID(b),Ae=d.getFragmentShaderID(b);const ge=i.getRenderTarget(),he=i.state.buffers.depth.getReversed(),Je=H.isInstancedMesh===!0,ze=H.isBatchedMesh===!0,at=!!b.map,Se=!!b.matcap,_e=!!J,O=!!b.aoMap,Ee=!!b.lightMap,Te=!!b.bumpMap,je=!!b.normalMap,De=!!b.displacementMap,lt=!!b.emissiveMap,Ce=!!b.metalnessMap,U=!!b.roughnessMap,P=b.anisotropy>0,ie=b.clearcoat>0,ve=b.dispersion>0,Me=b.iridescence>0,pe=b.sheen>0,Ye=b.transmission>0,me=P&&!!b.anisotropyMap,Le=ie&&!!b.clearcoatMap,mt=ie&&!!b.clearcoatNormalMap,Re=ie&&!!b.clearcoatRoughnessMap,$e=Me&&!!b.iridescenceMap,rt=Me&&!!b.iridescenceThicknessMap,Ze=pe&&!!b.sheenColorMap,ke=pe&&!!b.sheenRoughnessMap,gt=!!b.specularMap,vt=!!b.specularColorMap,Lt=!!b.specularIntensityMap,Y=Ye&&!!b.transmissionMap,Fe=Ye&&!!b.thicknessMap,de=!!b.gradientMap,xe=!!b.alphaMap,Ve=b.alphaTest>0,He=!!b.alphaHash,ft=!!b.extensions;let Bt=Xr;b.toneMapped&&(ge===null||ge.isXRRenderTarget===!0)&&(Bt=i.toneMapping);const Ct={shaderID:oe,shaderType:b.type,shaderName:b.name,vertexShader:Ue,fragmentShader:ne,defines:b.defines,customVertexShaderID:ye,customFragmentShaderID:Ae,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:y,batching:ze,batchingColor:ze&&H._colorsTexture!==null,instancing:Je,instancingColor:Je&&H.instanceColor!==null,instancingMorph:Je&&H.morphTexture!==null,supportsVertexTextures:g,outputColorSpace:ge===null?i.outputColorSpace:ge.isXRRenderTarget===!0?ge.texture.colorSpace:Po,alphaToCoverage:!!b.alphaToCoverage,map:at,matcap:Se,envMap:_e,envMapMode:_e&&J.mapping,envMapCubeUVHeight:V,aoMap:O,lightMap:Ee,bumpMap:Te,normalMap:je,displacementMap:g&&De,emissiveMap:lt,normalMapObjectSpace:je&&b.normalMapType===zx,normalMapTangentSpace:je&&b.normalMapType===Tv,metalnessMap:Ce,roughnessMap:U,anisotropy:P,anisotropyMap:me,clearcoat:ie,clearcoatMap:Le,clearcoatNormalMap:mt,clearcoatRoughnessMap:Re,dispersion:ve,iridescence:Me,iridescenceMap:$e,iridescenceThicknessMap:rt,sheen:pe,sheenColorMap:Ze,sheenRoughnessMap:ke,specularMap:gt,specularColorMap:vt,specularIntensityMap:Lt,transmission:Ye,transmissionMap:Y,thicknessMap:Fe,gradientMap:de,opaque:b.transparent===!1&&b.blending===So&&b.alphaToCoverage===!1,alphaMap:xe,alphaTest:Ve,alphaHash:He,combine:b.combine,mapUv:at&&E(b.map.channel),aoMapUv:O&&E(b.aoMap.channel),lightMapUv:Ee&&E(b.lightMap.channel),bumpMapUv:Te&&E(b.bumpMap.channel),normalMapUv:je&&E(b.normalMap.channel),displacementMapUv:De&&E(b.displacementMap.channel),emissiveMapUv:lt&&E(b.emissiveMap.channel),metalnessMapUv:Ce&&E(b.metalnessMap.channel),roughnessMapUv:U&&E(b.roughnessMap.channel),anisotropyMapUv:me&&E(b.anisotropyMap.channel),clearcoatMapUv:Le&&E(b.clearcoatMap.channel),clearcoatNormalMapUv:mt&&E(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Re&&E(b.clearcoatRoughnessMap.channel),iridescenceMapUv:$e&&E(b.iridescenceMap.channel),iridescenceThicknessMapUv:rt&&E(b.iridescenceThicknessMap.channel),sheenColorMapUv:Ze&&E(b.sheenColorMap.channel),sheenRoughnessMapUv:ke&&E(b.sheenRoughnessMap.channel),specularMapUv:gt&&E(b.specularMap.channel),specularColorMapUv:vt&&E(b.specularColorMap.channel),specularIntensityMapUv:Lt&&E(b.specularIntensityMap.channel),transmissionMapUv:Y&&E(b.transmissionMap.channel),thicknessMapUv:Fe&&E(b.thicknessMap.channel),alphaMapUv:xe&&E(b.alphaMap.channel),vertexTangents:!!le.attributes.tangent&&(je||P),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!le.attributes.color&&le.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!le.attributes.uv&&(at||xe),fog:!!j,useFog:b.fog===!0,fogExp2:!!j&&j.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:v,reverseDepthBuffer:he,skinning:H.isSkinnedMesh===!0,morphTargets:le.morphAttributes.position!==void 0,morphNormals:le.morphAttributes.normal!==void 0,morphColors:le.morphAttributes.color!==void 0,morphTargetsCount:B,morphTextureStride:se,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:c.numPlanes,numClipIntersection:c.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:Bt,decodeVideoTexture:at&&b.map.isVideoTexture===!0&&Vt.getTransfer(b.map.colorSpace)===jt,decodeVideoTextureEmissive:lt&&b.emissiveMap.isVideoTexture===!0&&Vt.getTransfer(b.emissiveMap.colorSpace)===jt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Di,flipSided:b.side===si,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:ft&&b.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ft&&b.extensions.multiDraw===!0||ze)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Ct.vertexUv1s=h.has(1),Ct.vertexUv2s=h.has(2),Ct.vertexUv3s=h.has(3),h.clear(),Ct}function _(b){const w=[];if(b.shaderID?w.push(b.shaderID):(w.push(b.customVertexShaderID),w.push(b.customFragmentShaderID)),b.defines!==void 0)for(const L in b.defines)w.push(L),w.push(b.defines[L]);return b.isRawShaderMaterial===!1&&(T(w,b),A(w,b),w.push(i.outputColorSpace)),w.push(b.customProgramCacheKey),w.join()}function T(b,w){b.push(w.precision),b.push(w.outputColorSpace),b.push(w.envMapMode),b.push(w.envMapCubeUVHeight),b.push(w.mapUv),b.push(w.alphaMapUv),b.push(w.lightMapUv),b.push(w.aoMapUv),b.push(w.bumpMapUv),b.push(w.normalMapUv),b.push(w.displacementMapUv),b.push(w.emissiveMapUv),b.push(w.metalnessMapUv),b.push(w.roughnessMapUv),b.push(w.anisotropyMapUv),b.push(w.clearcoatMapUv),b.push(w.clearcoatNormalMapUv),b.push(w.clearcoatRoughnessMapUv),b.push(w.iridescenceMapUv),b.push(w.iridescenceThicknessMapUv),b.push(w.sheenColorMapUv),b.push(w.sheenRoughnessMapUv),b.push(w.specularMapUv),b.push(w.specularColorMapUv),b.push(w.specularIntensityMapUv),b.push(w.transmissionMapUv),b.push(w.thicknessMapUv),b.push(w.combine),b.push(w.fogExp2),b.push(w.sizeAttenuation),b.push(w.morphTargetsCount),b.push(w.morphAttributeCount),b.push(w.numDirLights),b.push(w.numPointLights),b.push(w.numSpotLights),b.push(w.numSpotLightMaps),b.push(w.numHemiLights),b.push(w.numRectAreaLights),b.push(w.numDirLightShadows),b.push(w.numPointLightShadows),b.push(w.numSpotLightShadows),b.push(w.numSpotLightShadowsWithMaps),b.push(w.numLightProbes),b.push(w.shadowMapType),b.push(w.toneMapping),b.push(w.numClippingPlanes),b.push(w.numClipIntersection),b.push(w.depthPacking)}function A(b,w){u.disableAll(),w.supportsVertexTextures&&u.enable(0),w.instancing&&u.enable(1),w.instancingColor&&u.enable(2),w.instancingMorph&&u.enable(3),w.matcap&&u.enable(4),w.envMap&&u.enable(5),w.normalMapObjectSpace&&u.enable(6),w.normalMapTangentSpace&&u.enable(7),w.clearcoat&&u.enable(8),w.iridescence&&u.enable(9),w.alphaTest&&u.enable(10),w.vertexColors&&u.enable(11),w.vertexAlphas&&u.enable(12),w.vertexUv1s&&u.enable(13),w.vertexUv2s&&u.enable(14),w.vertexUv3s&&u.enable(15),w.vertexTangents&&u.enable(16),w.anisotropy&&u.enable(17),w.alphaHash&&u.enable(18),w.batching&&u.enable(19),w.dispersion&&u.enable(20),w.batchingColor&&u.enable(21),b.push(u.mask),u.disableAll(),w.fog&&u.enable(0),w.useFog&&u.enable(1),w.flatShading&&u.enable(2),w.logarithmicDepthBuffer&&u.enable(3),w.reverseDepthBuffer&&u.enable(4),w.skinning&&u.enable(5),w.morphTargets&&u.enable(6),w.morphNormals&&u.enable(7),w.morphColors&&u.enable(8),w.premultipliedAlpha&&u.enable(9),w.shadowMapEnabled&&u.enable(10),w.doubleSided&&u.enable(11),w.flipSided&&u.enable(12),w.useDepthPacking&&u.enable(13),w.dithering&&u.enable(14),w.transmission&&u.enable(15),w.sheen&&u.enable(16),w.opaque&&u.enable(17),w.pointsUvs&&u.enable(18),w.decodeVideoTexture&&u.enable(19),w.decodeVideoTextureEmissive&&u.enable(20),w.alphaToCoverage&&u.enable(21),b.push(u.mask)}function C(b){const w=M[b.type];let L;if(w){const W=ji[w];L=vS.clone(W.uniforms)}else L=b.uniforms;return L}function z(b,w){let L;for(let W=0,H=p.length;W<H;W++){const j=p[W];if(j.cacheKey===w){L=j,++L.usedTimes;break}}return L===void 0&&(L=new yT(i,w,b,a),p.push(L)),L}function F(b){if(--b.usedTimes===0){const w=p.indexOf(b);p[w]=p[p.length-1],p.pop(),b.destroy()}}function I(b){d.remove(b)}function k(){d.dispose()}return{getParameters:S,getProgramCacheKey:_,getUniforms:C,acquireProgram:z,releaseProgram:F,releaseShaderCache:I,programs:p,dispose:k}}function wT(){let i=new WeakMap;function e(c){return i.has(c)}function t(c){let u=i.get(c);return u===void 0&&(u={},i.set(c,u)),u}function r(c){i.delete(c)}function o(c,u,d){i.get(c)[u]=d}function a(){i=new WeakMap}return{has:e,get:t,remove:r,update:o,dispose:a}}function TT(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function d0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function h0(){const i=[];let e=0;const t=[],r=[],o=[];function a(){e=0,t.length=0,r.length=0,o.length=0}function c(v,g,y,M,E,S){let _=i[e];return _===void 0?(_={id:v.id,object:v,geometry:g,material:y,groupOrder:M,renderOrder:v.renderOrder,z:E,group:S},i[e]=_):(_.id=v.id,_.object=v,_.geometry=g,_.material=y,_.groupOrder=M,_.renderOrder=v.renderOrder,_.z=E,_.group=S),e++,_}function u(v,g,y,M,E,S){const _=c(v,g,y,M,E,S);y.transmission>0?r.push(_):y.transparent===!0?o.push(_):t.push(_)}function d(v,g,y,M,E,S){const _=c(v,g,y,M,E,S);y.transmission>0?r.unshift(_):y.transparent===!0?o.unshift(_):t.unshift(_)}function h(v,g){t.length>1&&t.sort(v||TT),r.length>1&&r.sort(g||d0),o.length>1&&o.sort(g||d0)}function p(){for(let v=e,g=i.length;v<g;v++){const y=i[v];if(y.id===null)break;y.id=null,y.object=null,y.geometry=null,y.material=null,y.group=null}}return{opaque:t,transmissive:r,transparent:o,init:a,push:u,unshift:d,finish:p,sort:h}}function CT(){let i=new WeakMap;function e(r,o){const a=i.get(r);let c;return a===void 0?(c=new h0,i.set(r,[c])):o>=a.length?(c=new h0,a.push(c)):c=a[o],c}function t(){i=new WeakMap}return{get:e,dispose:t}}function AT(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new q,color:new Ft};break;case"SpotLight":t={position:new q,direction:new q,color:new Ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new q,color:new Ft,distance:0,decay:0};break;case"HemisphereLight":t={direction:new q,skyColor:new Ft,groundColor:new Ft};break;case"RectAreaLight":t={color:new Ft,position:new q,halfWidth:new q,halfHeight:new q};break}return i[e.id]=t,t}}}function RT(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let bT=0;function PT(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function NT(i){const e=new AT,t=RT(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)r.probe.push(new q);const o=new q,a=new Zt,c=new Zt;function u(h){let p=0,v=0,g=0;for(let b=0;b<9;b++)r.probe[b].set(0,0,0);let y=0,M=0,E=0,S=0,_=0,T=0,A=0,C=0,z=0,F=0,I=0;h.sort(PT);for(let b=0,w=h.length;b<w;b++){const L=h[b],W=L.color,H=L.intensity,j=L.distance,le=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)p+=W.r*H,v+=W.g*H,g+=W.b*H;else if(L.isLightProbe){for(let Q=0;Q<9;Q++)r.probe[Q].addScaledVector(L.sh.coefficients[Q],H);I++}else if(L.isDirectionalLight){const Q=e.get(L);if(Q.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const J=L.shadow,V=t.get(L);V.shadowIntensity=J.intensity,V.shadowBias=J.bias,V.shadowNormalBias=J.normalBias,V.shadowRadius=J.radius,V.shadowMapSize=J.mapSize,r.directionalShadow[y]=V,r.directionalShadowMap[y]=le,r.directionalShadowMatrix[y]=L.shadow.matrix,T++}r.directional[y]=Q,y++}else if(L.isSpotLight){const Q=e.get(L);Q.position.setFromMatrixPosition(L.matrixWorld),Q.color.copy(W).multiplyScalar(H),Q.distance=j,Q.coneCos=Math.cos(L.angle),Q.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),Q.decay=L.decay,r.spot[E]=Q;const J=L.shadow;if(L.map&&(r.spotLightMap[z]=L.map,z++,J.updateMatrices(L),L.castShadow&&F++),r.spotLightMatrix[E]=J.matrix,L.castShadow){const V=t.get(L);V.shadowIntensity=J.intensity,V.shadowBias=J.bias,V.shadowNormalBias=J.normalBias,V.shadowRadius=J.radius,V.shadowMapSize=J.mapSize,r.spotShadow[E]=V,r.spotShadowMap[E]=le,C++}E++}else if(L.isRectAreaLight){const Q=e.get(L);Q.color.copy(W).multiplyScalar(H),Q.halfWidth.set(L.width*.5,0,0),Q.halfHeight.set(0,L.height*.5,0),r.rectArea[S]=Q,S++}else if(L.isPointLight){const Q=e.get(L);if(Q.color.copy(L.color).multiplyScalar(L.intensity),Q.distance=L.distance,Q.decay=L.decay,L.castShadow){const J=L.shadow,V=t.get(L);V.shadowIntensity=J.intensity,V.shadowBias=J.bias,V.shadowNormalBias=J.normalBias,V.shadowRadius=J.radius,V.shadowMapSize=J.mapSize,V.shadowCameraNear=J.camera.near,V.shadowCameraFar=J.camera.far,r.pointShadow[M]=V,r.pointShadowMap[M]=le,r.pointShadowMatrix[M]=L.shadow.matrix,A++}r.point[M]=Q,M++}else if(L.isHemisphereLight){const Q=e.get(L);Q.skyColor.copy(L.color).multiplyScalar(H),Q.groundColor.copy(L.groundColor).multiplyScalar(H),r.hemi[_]=Q,_++}}S>0&&(i.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=qe.LTC_FLOAT_1,r.rectAreaLTC2=qe.LTC_FLOAT_2):(r.rectAreaLTC1=qe.LTC_HALF_1,r.rectAreaLTC2=qe.LTC_HALF_2)),r.ambient[0]=p,r.ambient[1]=v,r.ambient[2]=g;const k=r.hash;(k.directionalLength!==y||k.pointLength!==M||k.spotLength!==E||k.rectAreaLength!==S||k.hemiLength!==_||k.numDirectionalShadows!==T||k.numPointShadows!==A||k.numSpotShadows!==C||k.numSpotMaps!==z||k.numLightProbes!==I)&&(r.directional.length=y,r.spot.length=E,r.rectArea.length=S,r.point.length=M,r.hemi.length=_,r.directionalShadow.length=T,r.directionalShadowMap.length=T,r.pointShadow.length=A,r.pointShadowMap.length=A,r.spotShadow.length=C,r.spotShadowMap.length=C,r.directionalShadowMatrix.length=T,r.pointShadowMatrix.length=A,r.spotLightMatrix.length=C+z-F,r.spotLightMap.length=z,r.numSpotLightShadowsWithMaps=F,r.numLightProbes=I,k.directionalLength=y,k.pointLength=M,k.spotLength=E,k.rectAreaLength=S,k.hemiLength=_,k.numDirectionalShadows=T,k.numPointShadows=A,k.numSpotShadows=C,k.numSpotMaps=z,k.numLightProbes=I,r.version=bT++)}function d(h,p){let v=0,g=0,y=0,M=0,E=0;const S=p.matrixWorldInverse;for(let _=0,T=h.length;_<T;_++){const A=h[_];if(A.isDirectionalLight){const C=r.directional[v];C.direction.setFromMatrixPosition(A.matrixWorld),o.setFromMatrixPosition(A.target.matrixWorld),C.direction.sub(o),C.direction.transformDirection(S),v++}else if(A.isSpotLight){const C=r.spot[y];C.position.setFromMatrixPosition(A.matrixWorld),C.position.applyMatrix4(S),C.direction.setFromMatrixPosition(A.matrixWorld),o.setFromMatrixPosition(A.target.matrixWorld),C.direction.sub(o),C.direction.transformDirection(S),y++}else if(A.isRectAreaLight){const C=r.rectArea[M];C.position.setFromMatrixPosition(A.matrixWorld),C.position.applyMatrix4(S),c.identity(),a.copy(A.matrixWorld),a.premultiply(S),c.extractRotation(a),C.halfWidth.set(A.width*.5,0,0),C.halfHeight.set(0,A.height*.5,0),C.halfWidth.applyMatrix4(c),C.halfHeight.applyMatrix4(c),M++}else if(A.isPointLight){const C=r.point[g];C.position.setFromMatrixPosition(A.matrixWorld),C.position.applyMatrix4(S),g++}else if(A.isHemisphereLight){const C=r.hemi[E];C.direction.setFromMatrixPosition(A.matrixWorld),C.direction.transformDirection(S),E++}}}return{setup:u,setupView:d,state:r}}function p0(i){const e=new NT(i),t=[],r=[];function o(p){h.camera=p,t.length=0,r.length=0}function a(p){t.push(p)}function c(p){r.push(p)}function u(){e.setup(t)}function d(p){e.setupView(t,p)}const h={lightsArray:t,shadowsArray:r,camera:null,lights:e,transmissionRenderTarget:{}};return{init:o,state:h,setupLights:u,setupLightsView:d,pushLight:a,pushShadow:c}}function LT(i){let e=new WeakMap;function t(o,a=0){const c=e.get(o);let u;return c===void 0?(u=new p0(i),e.set(o,[u])):a>=c.length?(u=new p0(i),c.push(u)):u=c[a],u}function r(){e=new WeakMap}return{get:t,dispose:r}}const IT=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,DT=`uniform sampler2D shadow_pass;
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
}`;function UT(i,e,t){let r=new Lh;const o=new We,a=new We,c=new ln,u=new r1({depthPacking:Bx}),d=new s1,h={},p=t.maxTextureSize,v={[$r]:si,[si]:$r,[Di]:Di},g=new Jr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new We},radius:{value:4}},vertexShader:IT,fragmentShader:DT}),y=g.clone();y.defines.HORIZONTAL_PASS=1;const M=new ki;M.setAttribute("position",new hi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const E=new In(M,g),S=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fv;let _=this.type;this.render=function(F,I,k){if(S.enabled===!1||S.autoUpdate===!1&&S.needsUpdate===!1||F.length===0)return;const b=i.getRenderTarget(),w=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),W=i.state;W.setBlending(jr),W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);const H=_!==cr&&this.type===cr,j=_===cr&&this.type!==cr;for(let le=0,Q=F.length;le<Q;le++){const J=F[le],V=J.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;o.copy(V.mapSize);const oe=V.getFrameExtents();if(o.multiply(oe),a.copy(V.mapSize),(o.x>p||o.y>p)&&(o.x>p&&(a.x=Math.floor(p/oe.x),o.x=a.x*oe.x,V.mapSize.x=a.x),o.y>p&&(a.y=Math.floor(p/oe.y),o.y=a.y*oe.y,V.mapSize.y=a.y)),V.map===null||H===!0||j===!0){const B=this.type!==cr?{minFilter:di,magFilter:di}:{};V.map!==null&&V.map.dispose(),V.map=new ws(o.x,o.y,B),V.map.texture.name=J.name+".shadowMap",V.camera.updateProjectionMatrix()}i.setRenderTarget(V.map),i.clear();const te=V.getViewportCount();for(let B=0;B<te;B++){const se=V.getViewport(B);c.set(a.x*se.x,a.y*se.y,a.x*se.z,a.y*se.w),W.viewport(c),V.updateMatrices(J,B),r=V.getFrustum(),C(I,k,V.camera,J,this.type)}V.isPointLightShadow!==!0&&this.type===cr&&T(V,k),V.needsUpdate=!1}_=this.type,S.needsUpdate=!1,i.setRenderTarget(b,w,L)};function T(F,I){const k=e.update(E);g.defines.VSM_SAMPLES!==F.blurSamples&&(g.defines.VSM_SAMPLES=F.blurSamples,y.defines.VSM_SAMPLES=F.blurSamples,g.needsUpdate=!0,y.needsUpdate=!0),F.mapPass===null&&(F.mapPass=new ws(o.x,o.y)),g.uniforms.shadow_pass.value=F.map.texture,g.uniforms.resolution.value=F.mapSize,g.uniforms.radius.value=F.radius,i.setRenderTarget(F.mapPass),i.clear(),i.renderBufferDirect(I,null,k,g,E,null),y.uniforms.shadow_pass.value=F.mapPass.texture,y.uniforms.resolution.value=F.mapSize,y.uniforms.radius.value=F.radius,i.setRenderTarget(F.map),i.clear(),i.renderBufferDirect(I,null,k,y,E,null)}function A(F,I,k,b){let w=null;const L=k.isPointLight===!0?F.customDistanceMaterial:F.customDepthMaterial;if(L!==void 0)w=L;else if(w=k.isPointLight===!0?d:u,i.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0){const W=w.uuid,H=I.uuid;let j=h[W];j===void 0&&(j={},h[W]=j);let le=j[H];le===void 0&&(le=w.clone(),j[H]=le,I.addEventListener("dispose",z)),w=le}if(w.visible=I.visible,w.wireframe=I.wireframe,b===cr?w.side=I.shadowSide!==null?I.shadowSide:I.side:w.side=I.shadowSide!==null?I.shadowSide:v[I.side],w.alphaMap=I.alphaMap,w.alphaTest=I.alphaTest,w.map=I.map,w.clipShadows=I.clipShadows,w.clippingPlanes=I.clippingPlanes,w.clipIntersection=I.clipIntersection,w.displacementMap=I.displacementMap,w.displacementScale=I.displacementScale,w.displacementBias=I.displacementBias,w.wireframeLinewidth=I.wireframeLinewidth,w.linewidth=I.linewidth,k.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const W=i.properties.get(w);W.light=k}return w}function C(F,I,k,b,w){if(F.visible===!1)return;if(F.layers.test(I.layers)&&(F.isMesh||F.isLine||F.isPoints)&&(F.castShadow||F.receiveShadow&&w===cr)&&(!F.frustumCulled||r.intersectsObject(F))){F.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,F.matrixWorld);const H=e.update(F),j=F.material;if(Array.isArray(j)){const le=H.groups;for(let Q=0,J=le.length;Q<J;Q++){const V=le[Q],oe=j[V.materialIndex];if(oe&&oe.visible){const te=A(F,oe,b,w);F.onBeforeShadow(i,F,I,k,H,te,V),i.renderBufferDirect(k,null,H,te,F,V),F.onAfterShadow(i,F,I,k,H,te,V)}}}else if(j.visible){const le=A(F,j,b,w);F.onBeforeShadow(i,F,I,k,H,le,null),i.renderBufferDirect(k,null,H,le,F,null),F.onAfterShadow(i,F,I,k,H,le,null)}}const W=F.children;for(let H=0,j=W.length;H<j;H++)C(W[H],I,k,b,w)}function z(F){F.target.removeEventListener("dispose",z);for(const k in h){const b=h[k],w=F.target.uuid;w in b&&(b[w].dispose(),delete b[w])}}}const FT={[Td]:Cd,[Ad]:Pd,[Rd]:Nd,[To]:bd,[Cd]:Td,[Pd]:Ad,[Nd]:Rd,[bd]:To};function OT(i,e){function t(){let Y=!1;const Fe=new ln;let de=null;const xe=new ln(0,0,0,0);return{setMask:function(Ve){de!==Ve&&!Y&&(i.colorMask(Ve,Ve,Ve,Ve),de=Ve)},setLocked:function(Ve){Y=Ve},setClear:function(Ve,He,ft,Bt,Ct){Ct===!0&&(Ve*=Bt,He*=Bt,ft*=Bt),Fe.set(Ve,He,ft,Bt),xe.equals(Fe)===!1&&(i.clearColor(Ve,He,ft,Bt),xe.copy(Fe))},reset:function(){Y=!1,de=null,xe.set(-1,0,0,0)}}}function r(){let Y=!1,Fe=!1,de=null,xe=null,Ve=null;return{setReversed:function(He){if(Fe!==He){const ft=e.get("EXT_clip_control");Fe?ft.clipControlEXT(ft.LOWER_LEFT_EXT,ft.ZERO_TO_ONE_EXT):ft.clipControlEXT(ft.LOWER_LEFT_EXT,ft.NEGATIVE_ONE_TO_ONE_EXT);const Bt=Ve;Ve=null,this.setClear(Bt)}Fe=He},getReversed:function(){return Fe},setTest:function(He){He?ge(i.DEPTH_TEST):he(i.DEPTH_TEST)},setMask:function(He){de!==He&&!Y&&(i.depthMask(He),de=He)},setFunc:function(He){if(Fe&&(He=FT[He]),xe!==He){switch(He){case Td:i.depthFunc(i.NEVER);break;case Cd:i.depthFunc(i.ALWAYS);break;case Ad:i.depthFunc(i.LESS);break;case To:i.depthFunc(i.LEQUAL);break;case Rd:i.depthFunc(i.EQUAL);break;case bd:i.depthFunc(i.GEQUAL);break;case Pd:i.depthFunc(i.GREATER);break;case Nd:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}xe=He}},setLocked:function(He){Y=He},setClear:function(He){Ve!==He&&(Fe&&(He=1-He),i.clearDepth(He),Ve=He)},reset:function(){Y=!1,de=null,xe=null,Ve=null,Fe=!1}}}function o(){let Y=!1,Fe=null,de=null,xe=null,Ve=null,He=null,ft=null,Bt=null,Ct=null;return{setTest:function(Nt){Y||(Nt?ge(i.STENCIL_TEST):he(i.STENCIL_TEST))},setMask:function(Nt){Fe!==Nt&&!Y&&(i.stencilMask(Nt),Fe=Nt)},setFunc:function(Nt,fn,dn){(de!==Nt||xe!==fn||Ve!==dn)&&(i.stencilFunc(Nt,fn,dn),de=Nt,xe=fn,Ve=dn)},setOp:function(Nt,fn,dn){(He!==Nt||ft!==fn||Bt!==dn)&&(i.stencilOp(Nt,fn,dn),He=Nt,ft=fn,Bt=dn)},setLocked:function(Nt){Y=Nt},setClear:function(Nt){Ct!==Nt&&(i.clearStencil(Nt),Ct=Nt)},reset:function(){Y=!1,Fe=null,de=null,xe=null,Ve=null,He=null,ft=null,Bt=null,Ct=null}}}const a=new t,c=new r,u=new o,d=new WeakMap,h=new WeakMap;let p={},v={},g=new WeakMap,y=[],M=null,E=!1,S=null,_=null,T=null,A=null,C=null,z=null,F=null,I=new Ft(0,0,0),k=0,b=!1,w=null,L=null,W=null,H=null,j=null;const le=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Q=!1,J=0;const V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(V)[1]),Q=J>=1):V.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),Q=J>=2);let oe=null,te={};const B=i.getParameter(i.SCISSOR_BOX),se=i.getParameter(i.VIEWPORT),Ue=new ln().fromArray(B),ne=new ln().fromArray(se);function ye(Y,Fe,de,xe){const Ve=new Uint8Array(4),He=i.createTexture();i.bindTexture(Y,He),i.texParameteri(Y,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(Y,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ft=0;ft<de;ft++)Y===i.TEXTURE_3D||Y===i.TEXTURE_2D_ARRAY?i.texImage3D(Fe,0,i.RGBA,1,1,xe,0,i.RGBA,i.UNSIGNED_BYTE,Ve):i.texImage2D(Fe+ft,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ve);return He}const Ae={};Ae[i.TEXTURE_2D]=ye(i.TEXTURE_2D,i.TEXTURE_2D,1),Ae[i.TEXTURE_CUBE_MAP]=ye(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ae[i.TEXTURE_2D_ARRAY]=ye(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ae[i.TEXTURE_3D]=ye(i.TEXTURE_3D,i.TEXTURE_3D,1,1),a.setClear(0,0,0,1),c.setClear(1),u.setClear(0),ge(i.DEPTH_TEST),c.setFunc(To),Te(!1),je(dg),ge(i.CULL_FACE),O(jr);function ge(Y){p[Y]!==!0&&(i.enable(Y),p[Y]=!0)}function he(Y){p[Y]!==!1&&(i.disable(Y),p[Y]=!1)}function Je(Y,Fe){return v[Y]!==Fe?(i.bindFramebuffer(Y,Fe),v[Y]=Fe,Y===i.DRAW_FRAMEBUFFER&&(v[i.FRAMEBUFFER]=Fe),Y===i.FRAMEBUFFER&&(v[i.DRAW_FRAMEBUFFER]=Fe),!0):!1}function ze(Y,Fe){let de=y,xe=!1;if(Y){de=g.get(Fe),de===void 0&&(de=[],g.set(Fe,de));const Ve=Y.textures;if(de.length!==Ve.length||de[0]!==i.COLOR_ATTACHMENT0){for(let He=0,ft=Ve.length;He<ft;He++)de[He]=i.COLOR_ATTACHMENT0+He;de.length=Ve.length,xe=!0}}else de[0]!==i.BACK&&(de[0]=i.BACK,xe=!0);xe&&i.drawBuffers(de)}function at(Y){return M!==Y?(i.useProgram(Y),M=Y,!0):!1}const Se={[Ss]:i.FUNC_ADD,[dx]:i.FUNC_SUBTRACT,[hx]:i.FUNC_REVERSE_SUBTRACT};Se[px]=i.MIN,Se[mx]=i.MAX;const _e={[gx]:i.ZERO,[vx]:i.ONE,[_x]:i.SRC_COLOR,[Ed]:i.SRC_ALPHA,[wx]:i.SRC_ALPHA_SATURATE,[Mx]:i.DST_COLOR,[xx]:i.DST_ALPHA,[yx]:i.ONE_MINUS_SRC_COLOR,[wd]:i.ONE_MINUS_SRC_ALPHA,[Ex]:i.ONE_MINUS_DST_COLOR,[Sx]:i.ONE_MINUS_DST_ALPHA,[Tx]:i.CONSTANT_COLOR,[Cx]:i.ONE_MINUS_CONSTANT_COLOR,[Ax]:i.CONSTANT_ALPHA,[Rx]:i.ONE_MINUS_CONSTANT_ALPHA};function O(Y,Fe,de,xe,Ve,He,ft,Bt,Ct,Nt){if(Y===jr){E===!0&&(he(i.BLEND),E=!1);return}if(E===!1&&(ge(i.BLEND),E=!0),Y!==fx){if(Y!==S||Nt!==b){if((_!==Ss||C!==Ss)&&(i.blendEquation(i.FUNC_ADD),_=Ss,C=Ss),Nt)switch(Y){case So:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case hg:i.blendFunc(i.ONE,i.ONE);break;case pg:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case mg:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}else switch(Y){case So:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case hg:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case pg:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case mg:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}T=null,A=null,z=null,F=null,I.set(0,0,0),k=0,S=Y,b=Nt}return}Ve=Ve||Fe,He=He||de,ft=ft||xe,(Fe!==_||Ve!==C)&&(i.blendEquationSeparate(Se[Fe],Se[Ve]),_=Fe,C=Ve),(de!==T||xe!==A||He!==z||ft!==F)&&(i.blendFuncSeparate(_e[de],_e[xe],_e[He],_e[ft]),T=de,A=xe,z=He,F=ft),(Bt.equals(I)===!1||Ct!==k)&&(i.blendColor(Bt.r,Bt.g,Bt.b,Ct),I.copy(Bt),k=Ct),S=Y,b=!1}function Ee(Y,Fe){Y.side===Di?he(i.CULL_FACE):ge(i.CULL_FACE);let de=Y.side===si;Fe&&(de=!de),Te(de),Y.blending===So&&Y.transparent===!1?O(jr):O(Y.blending,Y.blendEquation,Y.blendSrc,Y.blendDst,Y.blendEquationAlpha,Y.blendSrcAlpha,Y.blendDstAlpha,Y.blendColor,Y.blendAlpha,Y.premultipliedAlpha),c.setFunc(Y.depthFunc),c.setTest(Y.depthTest),c.setMask(Y.depthWrite),a.setMask(Y.colorWrite);const xe=Y.stencilWrite;u.setTest(xe),xe&&(u.setMask(Y.stencilWriteMask),u.setFunc(Y.stencilFunc,Y.stencilRef,Y.stencilFuncMask),u.setOp(Y.stencilFail,Y.stencilZFail,Y.stencilZPass)),lt(Y.polygonOffset,Y.polygonOffsetFactor,Y.polygonOffsetUnits),Y.alphaToCoverage===!0?ge(i.SAMPLE_ALPHA_TO_COVERAGE):he(i.SAMPLE_ALPHA_TO_COVERAGE)}function Te(Y){w!==Y&&(Y?i.frontFace(i.CW):i.frontFace(i.CCW),w=Y)}function je(Y){Y!==lx?(ge(i.CULL_FACE),Y!==L&&(Y===dg?i.cullFace(i.BACK):Y===cx?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):he(i.CULL_FACE),L=Y}function De(Y){Y!==W&&(Q&&i.lineWidth(Y),W=Y)}function lt(Y,Fe,de){Y?(ge(i.POLYGON_OFFSET_FILL),(H!==Fe||j!==de)&&(i.polygonOffset(Fe,de),H=Fe,j=de)):he(i.POLYGON_OFFSET_FILL)}function Ce(Y){Y?ge(i.SCISSOR_TEST):he(i.SCISSOR_TEST)}function U(Y){Y===void 0&&(Y=i.TEXTURE0+le-1),oe!==Y&&(i.activeTexture(Y),oe=Y)}function P(Y,Fe,de){de===void 0&&(oe===null?de=i.TEXTURE0+le-1:de=oe);let xe=te[de];xe===void 0&&(xe={type:void 0,texture:void 0},te[de]=xe),(xe.type!==Y||xe.texture!==Fe)&&(oe!==de&&(i.activeTexture(de),oe=de),i.bindTexture(Y,Fe||Ae[Y]),xe.type=Y,xe.texture=Fe)}function ie(){const Y=te[oe];Y!==void 0&&Y.type!==void 0&&(i.bindTexture(Y.type,null),Y.type=void 0,Y.texture=void 0)}function ve(){try{i.compressedTexImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Me(){try{i.compressedTexImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function pe(){try{i.texSubImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Ye(){try{i.texSubImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function me(){try{i.compressedTexSubImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Le(){try{i.compressedTexSubImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function mt(){try{i.texStorage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Re(){try{i.texStorage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function $e(){try{i.texImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function rt(){try{i.texImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Ze(Y){Ue.equals(Y)===!1&&(i.scissor(Y.x,Y.y,Y.z,Y.w),Ue.copy(Y))}function ke(Y){ne.equals(Y)===!1&&(i.viewport(Y.x,Y.y,Y.z,Y.w),ne.copy(Y))}function gt(Y,Fe){let de=h.get(Fe);de===void 0&&(de=new WeakMap,h.set(Fe,de));let xe=de.get(Y);xe===void 0&&(xe=i.getUniformBlockIndex(Fe,Y.name),de.set(Y,xe))}function vt(Y,Fe){const xe=h.get(Fe).get(Y);d.get(Fe)!==xe&&(i.uniformBlockBinding(Fe,xe,Y.__bindingPointIndex),d.set(Fe,xe))}function Lt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),c.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),p={},oe=null,te={},v={},g=new WeakMap,y=[],M=null,E=!1,S=null,_=null,T=null,A=null,C=null,z=null,F=null,I=new Ft(0,0,0),k=0,b=!1,w=null,L=null,W=null,H=null,j=null,Ue.set(0,0,i.canvas.width,i.canvas.height),ne.set(0,0,i.canvas.width,i.canvas.height),a.reset(),c.reset(),u.reset()}return{buffers:{color:a,depth:c,stencil:u},enable:ge,disable:he,bindFramebuffer:Je,drawBuffers:ze,useProgram:at,setBlending:O,setMaterial:Ee,setFlipSided:Te,setCullFace:je,setLineWidth:De,setPolygonOffset:lt,setScissorTest:Ce,activeTexture:U,bindTexture:P,unbindTexture:ie,compressedTexImage2D:ve,compressedTexImage3D:Me,texImage2D:$e,texImage3D:rt,updateUBOMapping:gt,uniformBlockBinding:vt,texStorage2D:mt,texStorage3D:Re,texSubImage2D:pe,texSubImage3D:Ye,compressedTexSubImage2D:me,compressedTexSubImage3D:Le,scissor:Ze,viewport:ke,reset:Lt}}function kT(i,e,t,r,o,a,c){const u=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,d=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new We,p=new WeakMap;let v;const g=new WeakMap;let y=!1;try{y=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function M(U,P){return y?new OffscreenCanvas(U,P):Mc("canvas")}function E(U,P,ie){let ve=1;const Me=Ce(U);if((Me.width>ie||Me.height>ie)&&(ve=ie/Math.max(Me.width,Me.height)),ve<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){const pe=Math.floor(ve*Me.width),Ye=Math.floor(ve*Me.height);v===void 0&&(v=M(pe,Ye));const me=P?M(pe,Ye):v;return me.width=pe,me.height=Ye,me.getContext("2d").drawImage(U,0,0,pe,Ye),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Me.width+"x"+Me.height+") to ("+pe+"x"+Ye+")."),me}else return"data"in U&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Me.width+"x"+Me.height+")."),U;return U}function S(U){return U.generateMipmaps}function _(U){i.generateMipmap(U)}function T(U){return U.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?i.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function A(U,P,ie,ve,Me=!1){if(U!==null){if(i[U]!==void 0)return i[U];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let pe=P;if(P===i.RED&&(ie===i.FLOAT&&(pe=i.R32F),ie===i.HALF_FLOAT&&(pe=i.R16F),ie===i.UNSIGNED_BYTE&&(pe=i.R8)),P===i.RED_INTEGER&&(ie===i.UNSIGNED_BYTE&&(pe=i.R8UI),ie===i.UNSIGNED_SHORT&&(pe=i.R16UI),ie===i.UNSIGNED_INT&&(pe=i.R32UI),ie===i.BYTE&&(pe=i.R8I),ie===i.SHORT&&(pe=i.R16I),ie===i.INT&&(pe=i.R32I)),P===i.RG&&(ie===i.FLOAT&&(pe=i.RG32F),ie===i.HALF_FLOAT&&(pe=i.RG16F),ie===i.UNSIGNED_BYTE&&(pe=i.RG8)),P===i.RG_INTEGER&&(ie===i.UNSIGNED_BYTE&&(pe=i.RG8UI),ie===i.UNSIGNED_SHORT&&(pe=i.RG16UI),ie===i.UNSIGNED_INT&&(pe=i.RG32UI),ie===i.BYTE&&(pe=i.RG8I),ie===i.SHORT&&(pe=i.RG16I),ie===i.INT&&(pe=i.RG32I)),P===i.RGB_INTEGER&&(ie===i.UNSIGNED_BYTE&&(pe=i.RGB8UI),ie===i.UNSIGNED_SHORT&&(pe=i.RGB16UI),ie===i.UNSIGNED_INT&&(pe=i.RGB32UI),ie===i.BYTE&&(pe=i.RGB8I),ie===i.SHORT&&(pe=i.RGB16I),ie===i.INT&&(pe=i.RGB32I)),P===i.RGBA_INTEGER&&(ie===i.UNSIGNED_BYTE&&(pe=i.RGBA8UI),ie===i.UNSIGNED_SHORT&&(pe=i.RGBA16UI),ie===i.UNSIGNED_INT&&(pe=i.RGBA32UI),ie===i.BYTE&&(pe=i.RGBA8I),ie===i.SHORT&&(pe=i.RGBA16I),ie===i.INT&&(pe=i.RGBA32I)),P===i.RGB&&ie===i.UNSIGNED_INT_5_9_9_9_REV&&(pe=i.RGB9_E5),P===i.RGBA){const Ye=Me?xc:Vt.getTransfer(ve);ie===i.FLOAT&&(pe=i.RGBA32F),ie===i.HALF_FLOAT&&(pe=i.RGBA16F),ie===i.UNSIGNED_BYTE&&(pe=Ye===jt?i.SRGB8_ALPHA8:i.RGBA8),ie===i.UNSIGNED_SHORT_4_4_4_4&&(pe=i.RGBA4),ie===i.UNSIGNED_SHORT_5_5_5_1&&(pe=i.RGB5_A1)}return(pe===i.R16F||pe===i.R32F||pe===i.RG16F||pe===i.RG32F||pe===i.RGBA16F||pe===i.RGBA32F)&&e.get("EXT_color_buffer_float"),pe}function C(U,P){let ie;return U?P===null||P===Es||P===Ro?ie=i.DEPTH24_STENCIL8:P===ur?ie=i.DEPTH32F_STENCIL8:P===Ca&&(ie=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):P===null||P===Es||P===Ro?ie=i.DEPTH_COMPONENT24:P===ur?ie=i.DEPTH_COMPONENT32F:P===Ca&&(ie=i.DEPTH_COMPONENT16),ie}function z(U,P){return S(U)===!0||U.isFramebufferTexture&&U.minFilter!==di&&U.minFilter!==Fi?Math.log2(Math.max(P.width,P.height))+1:U.mipmaps!==void 0&&U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?P.mipmaps.length:1}function F(U){const P=U.target;P.removeEventListener("dispose",F),k(P),P.isVideoTexture&&p.delete(P)}function I(U){const P=U.target;P.removeEventListener("dispose",I),w(P)}function k(U){const P=r.get(U);if(P.__webglInit===void 0)return;const ie=U.source,ve=g.get(ie);if(ve){const Me=ve[P.__cacheKey];Me.usedTimes--,Me.usedTimes===0&&b(U),Object.keys(ve).length===0&&g.delete(ie)}r.remove(U)}function b(U){const P=r.get(U);i.deleteTexture(P.__webglTexture);const ie=U.source,ve=g.get(ie);delete ve[P.__cacheKey],c.memory.textures--}function w(U){const P=r.get(U);if(U.depthTexture&&(U.depthTexture.dispose(),r.remove(U.depthTexture)),U.isWebGLCubeRenderTarget)for(let ve=0;ve<6;ve++){if(Array.isArray(P.__webglFramebuffer[ve]))for(let Me=0;Me<P.__webglFramebuffer[ve].length;Me++)i.deleteFramebuffer(P.__webglFramebuffer[ve][Me]);else i.deleteFramebuffer(P.__webglFramebuffer[ve]);P.__webglDepthbuffer&&i.deleteRenderbuffer(P.__webglDepthbuffer[ve])}else{if(Array.isArray(P.__webglFramebuffer))for(let ve=0;ve<P.__webglFramebuffer.length;ve++)i.deleteFramebuffer(P.__webglFramebuffer[ve]);else i.deleteFramebuffer(P.__webglFramebuffer);if(P.__webglDepthbuffer&&i.deleteRenderbuffer(P.__webglDepthbuffer),P.__webglMultisampledFramebuffer&&i.deleteFramebuffer(P.__webglMultisampledFramebuffer),P.__webglColorRenderbuffer)for(let ve=0;ve<P.__webglColorRenderbuffer.length;ve++)P.__webglColorRenderbuffer[ve]&&i.deleteRenderbuffer(P.__webglColorRenderbuffer[ve]);P.__webglDepthRenderbuffer&&i.deleteRenderbuffer(P.__webglDepthRenderbuffer)}const ie=U.textures;for(let ve=0,Me=ie.length;ve<Me;ve++){const pe=r.get(ie[ve]);pe.__webglTexture&&(i.deleteTexture(pe.__webglTexture),c.memory.textures--),r.remove(ie[ve])}r.remove(U)}let L=0;function W(){L=0}function H(){const U=L;return U>=o.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+U+" texture units while this GPU supports only "+o.maxTextures),L+=1,U}function j(U){const P=[];return P.push(U.wrapS),P.push(U.wrapT),P.push(U.wrapR||0),P.push(U.magFilter),P.push(U.minFilter),P.push(U.anisotropy),P.push(U.internalFormat),P.push(U.format),P.push(U.type),P.push(U.generateMipmaps),P.push(U.premultiplyAlpha),P.push(U.flipY),P.push(U.unpackAlignment),P.push(U.colorSpace),P.join()}function le(U,P){const ie=r.get(U);if(U.isVideoTexture&&De(U),U.isRenderTargetTexture===!1&&U.version>0&&ie.__version!==U.version){const ve=U.image;if(ve===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ve.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ne(ie,U,P);return}}t.bindTexture(i.TEXTURE_2D,ie.__webglTexture,i.TEXTURE0+P)}function Q(U,P){const ie=r.get(U);if(U.version>0&&ie.__version!==U.version){ne(ie,U,P);return}t.bindTexture(i.TEXTURE_2D_ARRAY,ie.__webglTexture,i.TEXTURE0+P)}function J(U,P){const ie=r.get(U);if(U.version>0&&ie.__version!==U.version){ne(ie,U,P);return}t.bindTexture(i.TEXTURE_3D,ie.__webglTexture,i.TEXTURE0+P)}function V(U,P){const ie=r.get(U);if(U.version>0&&ie.__version!==U.version){ye(ie,U,P);return}t.bindTexture(i.TEXTURE_CUBE_MAP,ie.__webglTexture,i.TEXTURE0+P)}const oe={[Kr]:i.REPEAT,[Gr]:i.CLAMP_TO_EDGE,[Dd]:i.MIRRORED_REPEAT},te={[di]:i.NEAREST,[Ox]:i.NEAREST_MIPMAP_NEAREST,[Ol]:i.NEAREST_MIPMAP_LINEAR,[Fi]:i.LINEAR,[uf]:i.LINEAR_MIPMAP_NEAREST,[Wr]:i.LINEAR_MIPMAP_LINEAR},B={[Vx]:i.NEVER,[qx]:i.ALWAYS,[Hx]:i.LESS,[Cv]:i.LEQUAL,[Gx]:i.EQUAL,[Xx]:i.GEQUAL,[Wx]:i.GREATER,[jx]:i.NOTEQUAL};function se(U,P){if(P.type===ur&&e.has("OES_texture_float_linear")===!1&&(P.magFilter===Fi||P.magFilter===uf||P.magFilter===Ol||P.magFilter===Wr||P.minFilter===Fi||P.minFilter===uf||P.minFilter===Ol||P.minFilter===Wr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(U,i.TEXTURE_WRAP_S,oe[P.wrapS]),i.texParameteri(U,i.TEXTURE_WRAP_T,oe[P.wrapT]),(U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY)&&i.texParameteri(U,i.TEXTURE_WRAP_R,oe[P.wrapR]),i.texParameteri(U,i.TEXTURE_MAG_FILTER,te[P.magFilter]),i.texParameteri(U,i.TEXTURE_MIN_FILTER,te[P.minFilter]),P.compareFunction&&(i.texParameteri(U,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(U,i.TEXTURE_COMPARE_FUNC,B[P.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(P.magFilter===di||P.minFilter!==Ol&&P.minFilter!==Wr||P.type===ur&&e.has("OES_texture_float_linear")===!1)return;if(P.anisotropy>1||r.get(P).__currentAnisotropy){const ie=e.get("EXT_texture_filter_anisotropic");i.texParameterf(U,ie.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(P.anisotropy,o.getMaxAnisotropy())),r.get(P).__currentAnisotropy=P.anisotropy}}}function Ue(U,P){let ie=!1;U.__webglInit===void 0&&(U.__webglInit=!0,P.addEventListener("dispose",F));const ve=P.source;let Me=g.get(ve);Me===void 0&&(Me={},g.set(ve,Me));const pe=j(P);if(pe!==U.__cacheKey){Me[pe]===void 0&&(Me[pe]={texture:i.createTexture(),usedTimes:0},c.memory.textures++,ie=!0),Me[pe].usedTimes++;const Ye=Me[U.__cacheKey];Ye!==void 0&&(Me[U.__cacheKey].usedTimes--,Ye.usedTimes===0&&b(P)),U.__cacheKey=pe,U.__webglTexture=Me[pe].texture}return ie}function ne(U,P,ie){let ve=i.TEXTURE_2D;(P.isDataArrayTexture||P.isCompressedArrayTexture)&&(ve=i.TEXTURE_2D_ARRAY),P.isData3DTexture&&(ve=i.TEXTURE_3D);const Me=Ue(U,P),pe=P.source;t.bindTexture(ve,U.__webglTexture,i.TEXTURE0+ie);const Ye=r.get(pe);if(pe.version!==Ye.__version||Me===!0){t.activeTexture(i.TEXTURE0+ie);const me=Vt.getPrimaries(Vt.workingColorSpace),Le=P.colorSpace===Hr?null:Vt.getPrimaries(P.colorSpace),mt=P.colorSpace===Hr||me===Le?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,P.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,P.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,mt);let Re=E(P.image,!1,o.maxTextureSize);Re=lt(P,Re);const $e=a.convert(P.format,P.colorSpace),rt=a.convert(P.type);let Ze=A(P.internalFormat,$e,rt,P.colorSpace,P.isVideoTexture);se(ve,P);let ke;const gt=P.mipmaps,vt=P.isVideoTexture!==!0,Lt=Ye.__version===void 0||Me===!0,Y=pe.dataReady,Fe=z(P,Re);if(P.isDepthTexture)Ze=C(P.format===bo,P.type),Lt&&(vt?t.texStorage2D(i.TEXTURE_2D,1,Ze,Re.width,Re.height):t.texImage2D(i.TEXTURE_2D,0,Ze,Re.width,Re.height,0,$e,rt,null));else if(P.isDataTexture)if(gt.length>0){vt&&Lt&&t.texStorage2D(i.TEXTURE_2D,Fe,Ze,gt[0].width,gt[0].height);for(let de=0,xe=gt.length;de<xe;de++)ke=gt[de],vt?Y&&t.texSubImage2D(i.TEXTURE_2D,de,0,0,ke.width,ke.height,$e,rt,ke.data):t.texImage2D(i.TEXTURE_2D,de,Ze,ke.width,ke.height,0,$e,rt,ke.data);P.generateMipmaps=!1}else vt?(Lt&&t.texStorage2D(i.TEXTURE_2D,Fe,Ze,Re.width,Re.height),Y&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Re.width,Re.height,$e,rt,Re.data)):t.texImage2D(i.TEXTURE_2D,0,Ze,Re.width,Re.height,0,$e,rt,Re.data);else if(P.isCompressedTexture)if(P.isCompressedArrayTexture){vt&&Lt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Fe,Ze,gt[0].width,gt[0].height,Re.depth);for(let de=0,xe=gt.length;de<xe;de++)if(ke=gt[de],P.format!==Oi)if($e!==null)if(vt){if(Y)if(P.layerUpdates.size>0){const Ve=jg(ke.width,ke.height,P.format,P.type);for(const He of P.layerUpdates){const ft=ke.data.subarray(He*Ve/ke.data.BYTES_PER_ELEMENT,(He+1)*Ve/ke.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,He,ke.width,ke.height,1,$e,ft)}P.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,0,ke.width,ke.height,Re.depth,$e,ke.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,de,Ze,ke.width,ke.height,Re.depth,0,ke.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else vt?Y&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,0,ke.width,ke.height,Re.depth,$e,rt,ke.data):t.texImage3D(i.TEXTURE_2D_ARRAY,de,Ze,ke.width,ke.height,Re.depth,0,$e,rt,ke.data)}else{vt&&Lt&&t.texStorage2D(i.TEXTURE_2D,Fe,Ze,gt[0].width,gt[0].height);for(let de=0,xe=gt.length;de<xe;de++)ke=gt[de],P.format!==Oi?$e!==null?vt?Y&&t.compressedTexSubImage2D(i.TEXTURE_2D,de,0,0,ke.width,ke.height,$e,ke.data):t.compressedTexImage2D(i.TEXTURE_2D,de,Ze,ke.width,ke.height,0,ke.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):vt?Y&&t.texSubImage2D(i.TEXTURE_2D,de,0,0,ke.width,ke.height,$e,rt,ke.data):t.texImage2D(i.TEXTURE_2D,de,Ze,ke.width,ke.height,0,$e,rt,ke.data)}else if(P.isDataArrayTexture)if(vt){if(Lt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Fe,Ze,Re.width,Re.height,Re.depth),Y)if(P.layerUpdates.size>0){const de=jg(Re.width,Re.height,P.format,P.type);for(const xe of P.layerUpdates){const Ve=Re.data.subarray(xe*de/Re.data.BYTES_PER_ELEMENT,(xe+1)*de/Re.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,xe,Re.width,Re.height,1,$e,rt,Ve)}P.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Re.width,Re.height,Re.depth,$e,rt,Re.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ze,Re.width,Re.height,Re.depth,0,$e,rt,Re.data);else if(P.isData3DTexture)vt?(Lt&&t.texStorage3D(i.TEXTURE_3D,Fe,Ze,Re.width,Re.height,Re.depth),Y&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Re.width,Re.height,Re.depth,$e,rt,Re.data)):t.texImage3D(i.TEXTURE_3D,0,Ze,Re.width,Re.height,Re.depth,0,$e,rt,Re.data);else if(P.isFramebufferTexture){if(Lt)if(vt)t.texStorage2D(i.TEXTURE_2D,Fe,Ze,Re.width,Re.height);else{let de=Re.width,xe=Re.height;for(let Ve=0;Ve<Fe;Ve++)t.texImage2D(i.TEXTURE_2D,Ve,Ze,de,xe,0,$e,rt,null),de>>=1,xe>>=1}}else if(gt.length>0){if(vt&&Lt){const de=Ce(gt[0]);t.texStorage2D(i.TEXTURE_2D,Fe,Ze,de.width,de.height)}for(let de=0,xe=gt.length;de<xe;de++)ke=gt[de],vt?Y&&t.texSubImage2D(i.TEXTURE_2D,de,0,0,$e,rt,ke):t.texImage2D(i.TEXTURE_2D,de,Ze,$e,rt,ke);P.generateMipmaps=!1}else if(vt){if(Lt){const de=Ce(Re);t.texStorage2D(i.TEXTURE_2D,Fe,Ze,de.width,de.height)}Y&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,$e,rt,Re)}else t.texImage2D(i.TEXTURE_2D,0,Ze,$e,rt,Re);S(P)&&_(ve),Ye.__version=pe.version,P.onUpdate&&P.onUpdate(P)}U.__version=P.version}function ye(U,P,ie){if(P.image.length!==6)return;const ve=Ue(U,P),Me=P.source;t.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+ie);const pe=r.get(Me);if(Me.version!==pe.__version||ve===!0){t.activeTexture(i.TEXTURE0+ie);const Ye=Vt.getPrimaries(Vt.workingColorSpace),me=P.colorSpace===Hr?null:Vt.getPrimaries(P.colorSpace),Le=P.colorSpace===Hr||Ye===me?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,P.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,P.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Le);const mt=P.isCompressedTexture||P.image[0].isCompressedTexture,Re=P.image[0]&&P.image[0].isDataTexture,$e=[];for(let xe=0;xe<6;xe++)!mt&&!Re?$e[xe]=E(P.image[xe],!0,o.maxCubemapSize):$e[xe]=Re?P.image[xe].image:P.image[xe],$e[xe]=lt(P,$e[xe]);const rt=$e[0],Ze=a.convert(P.format,P.colorSpace),ke=a.convert(P.type),gt=A(P.internalFormat,Ze,ke,P.colorSpace),vt=P.isVideoTexture!==!0,Lt=pe.__version===void 0||ve===!0,Y=Me.dataReady;let Fe=z(P,rt);se(i.TEXTURE_CUBE_MAP,P);let de;if(mt){vt&&Lt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Fe,gt,rt.width,rt.height);for(let xe=0;xe<6;xe++){de=$e[xe].mipmaps;for(let Ve=0;Ve<de.length;Ve++){const He=de[Ve];P.format!==Oi?Ze!==null?vt?Y&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ve,0,0,He.width,He.height,Ze,He.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ve,gt,He.width,He.height,0,He.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):vt?Y&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ve,0,0,He.width,He.height,Ze,ke,He.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ve,gt,He.width,He.height,0,Ze,ke,He.data)}}}else{if(de=P.mipmaps,vt&&Lt){de.length>0&&Fe++;const xe=Ce($e[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Fe,gt,xe.width,xe.height)}for(let xe=0;xe<6;xe++)if(Re){vt?Y&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,$e[xe].width,$e[xe].height,Ze,ke,$e[xe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,gt,$e[xe].width,$e[xe].height,0,Ze,ke,$e[xe].data);for(let Ve=0;Ve<de.length;Ve++){const ft=de[Ve].image[xe].image;vt?Y&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ve+1,0,0,ft.width,ft.height,Ze,ke,ft.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ve+1,gt,ft.width,ft.height,0,Ze,ke,ft.data)}}else{vt?Y&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,Ze,ke,$e[xe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,gt,Ze,ke,$e[xe]);for(let Ve=0;Ve<de.length;Ve++){const He=de[Ve];vt?Y&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ve+1,0,0,Ze,ke,He.image[xe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ve+1,gt,Ze,ke,He.image[xe])}}}S(P)&&_(i.TEXTURE_CUBE_MAP),pe.__version=Me.version,P.onUpdate&&P.onUpdate(P)}U.__version=P.version}function Ae(U,P,ie,ve,Me,pe){const Ye=a.convert(ie.format,ie.colorSpace),me=a.convert(ie.type),Le=A(ie.internalFormat,Ye,me,ie.colorSpace),mt=r.get(P),Re=r.get(ie);if(Re.__renderTarget=P,!mt.__hasExternalTextures){const $e=Math.max(1,P.width>>pe),rt=Math.max(1,P.height>>pe);Me===i.TEXTURE_3D||Me===i.TEXTURE_2D_ARRAY?t.texImage3D(Me,pe,Le,$e,rt,P.depth,0,Ye,me,null):t.texImage2D(Me,pe,Le,$e,rt,0,Ye,me,null)}t.bindFramebuffer(i.FRAMEBUFFER,U),je(P)?u.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ve,Me,Re.__webglTexture,0,Te(P)):(Me===i.TEXTURE_2D||Me>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Me<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ve,Me,Re.__webglTexture,pe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ge(U,P,ie){if(i.bindRenderbuffer(i.RENDERBUFFER,U),P.depthBuffer){const ve=P.depthTexture,Me=ve&&ve.isDepthTexture?ve.type:null,pe=C(P.stencilBuffer,Me),Ye=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,me=Te(P);je(P)?u.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,me,pe,P.width,P.height):ie?i.renderbufferStorageMultisample(i.RENDERBUFFER,me,pe,P.width,P.height):i.renderbufferStorage(i.RENDERBUFFER,pe,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ye,i.RENDERBUFFER,U)}else{const ve=P.textures;for(let Me=0;Me<ve.length;Me++){const pe=ve[Me],Ye=a.convert(pe.format,pe.colorSpace),me=a.convert(pe.type),Le=A(pe.internalFormat,Ye,me,pe.colorSpace),mt=Te(P);ie&&je(P)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,mt,Le,P.width,P.height):je(P)?u.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,mt,Le,P.width,P.height):i.renderbufferStorage(i.RENDERBUFFER,Le,P.width,P.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function he(U,P){if(P&&P.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,U),!(P.depthTexture&&P.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ve=r.get(P.depthTexture);ve.__renderTarget=P,(!ve.__webglTexture||P.depthTexture.image.width!==P.width||P.depthTexture.image.height!==P.height)&&(P.depthTexture.image.width=P.width,P.depthTexture.image.height=P.height,P.depthTexture.needsUpdate=!0),le(P.depthTexture,0);const Me=ve.__webglTexture,pe=Te(P);if(P.depthTexture.format===Mo)je(P)?u.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Me,0,pe):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Me,0);else if(P.depthTexture.format===bo)je(P)?u.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Me,0,pe):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Me,0);else throw new Error("Unknown depthTexture format")}function Je(U){const P=r.get(U),ie=U.isWebGLCubeRenderTarget===!0;if(P.__boundDepthTexture!==U.depthTexture){const ve=U.depthTexture;if(P.__depthDisposeCallback&&P.__depthDisposeCallback(),ve){const Me=()=>{delete P.__boundDepthTexture,delete P.__depthDisposeCallback,ve.removeEventListener("dispose",Me)};ve.addEventListener("dispose",Me),P.__depthDisposeCallback=Me}P.__boundDepthTexture=ve}if(U.depthTexture&&!P.__autoAllocateDepthBuffer){if(ie)throw new Error("target.depthTexture not supported in Cube render targets");he(P.__webglFramebuffer,U)}else if(ie){P.__webglDepthbuffer=[];for(let ve=0;ve<6;ve++)if(t.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer[ve]),P.__webglDepthbuffer[ve]===void 0)P.__webglDepthbuffer[ve]=i.createRenderbuffer(),ge(P.__webglDepthbuffer[ve],U,!1);else{const Me=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pe=P.__webglDepthbuffer[ve];i.bindRenderbuffer(i.RENDERBUFFER,pe),i.framebufferRenderbuffer(i.FRAMEBUFFER,Me,i.RENDERBUFFER,pe)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer),P.__webglDepthbuffer===void 0)P.__webglDepthbuffer=i.createRenderbuffer(),ge(P.__webglDepthbuffer,U,!1);else{const ve=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Me=P.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Me),i.framebufferRenderbuffer(i.FRAMEBUFFER,ve,i.RENDERBUFFER,Me)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ze(U,P,ie){const ve=r.get(U);P!==void 0&&Ae(ve.__webglFramebuffer,U,U.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ie!==void 0&&Je(U)}function at(U){const P=U.texture,ie=r.get(U),ve=r.get(P);U.addEventListener("dispose",I);const Me=U.textures,pe=U.isWebGLCubeRenderTarget===!0,Ye=Me.length>1;if(Ye||(ve.__webglTexture===void 0&&(ve.__webglTexture=i.createTexture()),ve.__version=P.version,c.memory.textures++),pe){ie.__webglFramebuffer=[];for(let me=0;me<6;me++)if(P.mipmaps&&P.mipmaps.length>0){ie.__webglFramebuffer[me]=[];for(let Le=0;Le<P.mipmaps.length;Le++)ie.__webglFramebuffer[me][Le]=i.createFramebuffer()}else ie.__webglFramebuffer[me]=i.createFramebuffer()}else{if(P.mipmaps&&P.mipmaps.length>0){ie.__webglFramebuffer=[];for(let me=0;me<P.mipmaps.length;me++)ie.__webglFramebuffer[me]=i.createFramebuffer()}else ie.__webglFramebuffer=i.createFramebuffer();if(Ye)for(let me=0,Le=Me.length;me<Le;me++){const mt=r.get(Me[me]);mt.__webglTexture===void 0&&(mt.__webglTexture=i.createTexture(),c.memory.textures++)}if(U.samples>0&&je(U)===!1){ie.__webglMultisampledFramebuffer=i.createFramebuffer(),ie.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,ie.__webglMultisampledFramebuffer);for(let me=0;me<Me.length;me++){const Le=Me[me];ie.__webglColorRenderbuffer[me]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ie.__webglColorRenderbuffer[me]);const mt=a.convert(Le.format,Le.colorSpace),Re=a.convert(Le.type),$e=A(Le.internalFormat,mt,Re,Le.colorSpace,U.isXRRenderTarget===!0),rt=Te(U);i.renderbufferStorageMultisample(i.RENDERBUFFER,rt,$e,U.width,U.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.RENDERBUFFER,ie.__webglColorRenderbuffer[me])}i.bindRenderbuffer(i.RENDERBUFFER,null),U.depthBuffer&&(ie.__webglDepthRenderbuffer=i.createRenderbuffer(),ge(ie.__webglDepthRenderbuffer,U,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(pe){t.bindTexture(i.TEXTURE_CUBE_MAP,ve.__webglTexture),se(i.TEXTURE_CUBE_MAP,P);for(let me=0;me<6;me++)if(P.mipmaps&&P.mipmaps.length>0)for(let Le=0;Le<P.mipmaps.length;Le++)Ae(ie.__webglFramebuffer[me][Le],U,P,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Le);else Ae(ie.__webglFramebuffer[me],U,P,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0);S(P)&&_(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ye){for(let me=0,Le=Me.length;me<Le;me++){const mt=Me[me],Re=r.get(mt);t.bindTexture(i.TEXTURE_2D,Re.__webglTexture),se(i.TEXTURE_2D,mt),Ae(ie.__webglFramebuffer,U,mt,i.COLOR_ATTACHMENT0+me,i.TEXTURE_2D,0),S(mt)&&_(i.TEXTURE_2D)}t.unbindTexture()}else{let me=i.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(me=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(me,ve.__webglTexture),se(me,P),P.mipmaps&&P.mipmaps.length>0)for(let Le=0;Le<P.mipmaps.length;Le++)Ae(ie.__webglFramebuffer[Le],U,P,i.COLOR_ATTACHMENT0,me,Le);else Ae(ie.__webglFramebuffer,U,P,i.COLOR_ATTACHMENT0,me,0);S(P)&&_(me),t.unbindTexture()}U.depthBuffer&&Je(U)}function Se(U){const P=U.textures;for(let ie=0,ve=P.length;ie<ve;ie++){const Me=P[ie];if(S(Me)){const pe=T(U),Ye=r.get(Me).__webglTexture;t.bindTexture(pe,Ye),_(pe),t.unbindTexture()}}}const _e=[],O=[];function Ee(U){if(U.samples>0){if(je(U)===!1){const P=U.textures,ie=U.width,ve=U.height;let Me=i.COLOR_BUFFER_BIT;const pe=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ye=r.get(U),me=P.length>1;if(me)for(let Le=0;Le<P.length;Le++)t.bindFramebuffer(i.FRAMEBUFFER,Ye.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Le,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ye.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Le,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ye.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ye.__webglFramebuffer);for(let Le=0;Le<P.length;Le++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(Me|=i.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(Me|=i.STENCIL_BUFFER_BIT)),me){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ye.__webglColorRenderbuffer[Le]);const mt=r.get(P[Le]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,mt,0)}i.blitFramebuffer(0,0,ie,ve,0,0,ie,ve,Me,i.NEAREST),d===!0&&(_e.length=0,O.length=0,_e.push(i.COLOR_ATTACHMENT0+Le),U.depthBuffer&&U.resolveDepthBuffer===!1&&(_e.push(pe),O.push(pe),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,O)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,_e))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),me)for(let Le=0;Le<P.length;Le++){t.bindFramebuffer(i.FRAMEBUFFER,Ye.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Le,i.RENDERBUFFER,Ye.__webglColorRenderbuffer[Le]);const mt=r.get(P[Le]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ye.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Le,i.TEXTURE_2D,mt,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ye.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.resolveDepthBuffer===!1&&d){const P=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[P])}}}function Te(U){return Math.min(o.maxSamples,U.samples)}function je(U){const P=r.get(U);return U.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&P.__useRenderToTexture!==!1}function De(U){const P=c.render.frame;p.get(U)!==P&&(p.set(U,P),U.update())}function lt(U,P){const ie=U.colorSpace,ve=U.format,Me=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||ie!==Po&&ie!==Hr&&(Vt.getTransfer(ie)===jt?(ve!==Oi||Me!==hr)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",ie)),P}function Ce(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(h.width=U.naturalWidth||U.width,h.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(h.width=U.displayWidth,h.height=U.displayHeight):(h.width=U.width,h.height=U.height),h}this.allocateTextureUnit=H,this.resetTextureUnits=W,this.setTexture2D=le,this.setTexture2DArray=Q,this.setTexture3D=J,this.setTextureCube=V,this.rebindTextures=ze,this.setupRenderTarget=at,this.updateRenderTargetMipmap=Se,this.updateMultisampleRenderTarget=Ee,this.setupDepthRenderbuffer=Je,this.setupFrameBufferTexture=Ae,this.useMultisampledRTT=je}function BT(i,e){function t(r,o=Hr){let a;const c=Vt.getTransfer(o);if(r===hr)return i.UNSIGNED_BYTE;if(r===Eh)return i.UNSIGNED_SHORT_4_4_4_4;if(r===wh)return i.UNSIGNED_SHORT_5_5_5_1;if(r===vv)return i.UNSIGNED_INT_5_9_9_9_REV;if(r===mv)return i.BYTE;if(r===gv)return i.SHORT;if(r===Ca)return i.UNSIGNED_SHORT;if(r===Mh)return i.INT;if(r===Es)return i.UNSIGNED_INT;if(r===ur)return i.FLOAT;if(r===Pa)return i.HALF_FLOAT;if(r===_v)return i.ALPHA;if(r===yv)return i.RGB;if(r===Oi)return i.RGBA;if(r===xv)return i.LUMINANCE;if(r===Sv)return i.LUMINANCE_ALPHA;if(r===Mo)return i.DEPTH_COMPONENT;if(r===bo)return i.DEPTH_STENCIL;if(r===Mv)return i.RED;if(r===Th)return i.RED_INTEGER;if(r===Ev)return i.RG;if(r===Ch)return i.RG_INTEGER;if(r===Ah)return i.RGBA_INTEGER;if(r===uc||r===fc||r===dc||r===hc)if(c===jt)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===uc)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===fc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===dc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===hc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===uc)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===fc)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===dc)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===hc)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Ud||r===Fd||r===Od||r===kd)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===Ud)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Fd)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Od)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===kd)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Bd||r===zd||r===Vd)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(r===Bd||r===zd)return c===jt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===Vd)return c===jt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Hd||r===Gd||r===Wd||r===jd||r===Xd||r===qd||r===Yd||r===$d||r===Kd||r===Jd||r===Zd||r===Qd||r===eh||r===th)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(r===Hd)return c===jt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Gd)return c===jt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Wd)return c===jt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===jd)return c===jt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Xd)return c===jt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===qd)return c===jt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Yd)return c===jt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===$d)return c===jt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Kd)return c===jt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Jd)return c===jt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Zd)return c===jt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Qd)return c===jt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===eh)return c===jt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===th)return c===jt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===pc||r===nh||r===ih)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(r===pc)return c===jt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===nh)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===ih)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===wv||r===rh||r===sh||r===oh)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(r===pc)return a.COMPRESSED_RED_RGTC1_EXT;if(r===rh)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===sh)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===oh)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Ro?i.UNSIGNED_INT_24_8:i[r]!==void 0?i[r]:null}return{convert:t}}const zT=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,VT=`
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

}`;class HT{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,r){if(this.texture===null){const o=new zn,a=e.properties.get(o);a.__webglTexture=t.texture,(t.depthNear!==r.depthNear||t.depthFar!==r.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=o}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,r=new Jr({vertexShader:zT,fragmentShader:VT,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new In(new Da(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class GT extends Lo{constructor(e,t){super();const r=this;let o=null,a=1,c=null,u="local-floor",d=1,h=null,p=null,v=null,g=null,y=null,M=null;const E=new HT,S=t.getContextAttributes();let _=null,T=null;const A=[],C=[],z=new We;let F=null;const I=new wi;I.viewport=new ln;const k=new wi;k.viewport=new ln;const b=[I,k],w=new c1;let L=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ne){let ye=A[ne];return ye===void 0&&(ye=new Lf,A[ne]=ye),ye.getTargetRaySpace()},this.getControllerGrip=function(ne){let ye=A[ne];return ye===void 0&&(ye=new Lf,A[ne]=ye),ye.getGripSpace()},this.getHand=function(ne){let ye=A[ne];return ye===void 0&&(ye=new Lf,A[ne]=ye),ye.getHandSpace()};function H(ne){const ye=C.indexOf(ne.inputSource);if(ye===-1)return;const Ae=A[ye];Ae!==void 0&&(Ae.update(ne.inputSource,ne.frame,h||c),Ae.dispatchEvent({type:ne.type,data:ne.inputSource}))}function j(){o.removeEventListener("select",H),o.removeEventListener("selectstart",H),o.removeEventListener("selectend",H),o.removeEventListener("squeeze",H),o.removeEventListener("squeezestart",H),o.removeEventListener("squeezeend",H),o.removeEventListener("end",j),o.removeEventListener("inputsourceschange",le);for(let ne=0;ne<A.length;ne++){const ye=C[ne];ye!==null&&(C[ne]=null,A[ne].disconnect(ye))}L=null,W=null,E.reset(),e.setRenderTarget(_),y=null,g=null,v=null,o=null,T=null,Ue.stop(),r.isPresenting=!1,e.setPixelRatio(F),e.setSize(z.width,z.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ne){a=ne,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ne){u=ne,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||c},this.setReferenceSpace=function(ne){h=ne},this.getBaseLayer=function(){return g!==null?g:y},this.getBinding=function(){return v},this.getFrame=function(){return M},this.getSession=function(){return o},this.setSession=async function(ne){if(o=ne,o!==null){if(_=e.getRenderTarget(),o.addEventListener("select",H),o.addEventListener("selectstart",H),o.addEventListener("selectend",H),o.addEventListener("squeeze",H),o.addEventListener("squeezestart",H),o.addEventListener("squeezeend",H),o.addEventListener("end",j),o.addEventListener("inputsourceschange",le),S.xrCompatible!==!0&&await t.makeXRCompatible(),F=e.getPixelRatio(),e.getSize(z),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ae=null,ge=null,he=null;S.depth&&(he=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ae=S.stencil?bo:Mo,ge=S.stencil?Ro:Es);const Je={colorFormat:t.RGBA8,depthFormat:he,scaleFactor:a};v=new XRWebGLBinding(o,t),g=v.createProjectionLayer(Je),o.updateRenderState({layers:[g]}),e.setPixelRatio(1),e.setSize(g.textureWidth,g.textureHeight,!1),T=new ws(g.textureWidth,g.textureHeight,{format:Oi,type:hr,depthTexture:new Ov(g.textureWidth,g.textureHeight,ge,void 0,void 0,void 0,void 0,void 0,void 0,Ae),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1})}else{const Ae={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:a};y=new XRWebGLLayer(o,t,Ae),o.updateRenderState({baseLayer:y}),e.setPixelRatio(1),e.setSize(y.framebufferWidth,y.framebufferHeight,!1),T=new ws(y.framebufferWidth,y.framebufferHeight,{format:Oi,type:hr,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:y.ignoreDepthValues===!1,resolveStencilBuffer:y.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(d),h=null,c=await o.requestReferenceSpace(u),Ue.setContext(o),Ue.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return E.getDepthTexture()};function le(ne){for(let ye=0;ye<ne.removed.length;ye++){const Ae=ne.removed[ye],ge=C.indexOf(Ae);ge>=0&&(C[ge]=null,A[ge].disconnect(Ae))}for(let ye=0;ye<ne.added.length;ye++){const Ae=ne.added[ye];let ge=C.indexOf(Ae);if(ge===-1){for(let Je=0;Je<A.length;Je++)if(Je>=C.length){C.push(Ae),ge=Je;break}else if(C[Je]===null){C[Je]=Ae,ge=Je;break}if(ge===-1)break}const he=A[ge];he&&he.connect(Ae)}}const Q=new q,J=new q;function V(ne,ye,Ae){Q.setFromMatrixPosition(ye.matrixWorld),J.setFromMatrixPosition(Ae.matrixWorld);const ge=Q.distanceTo(J),he=ye.projectionMatrix.elements,Je=Ae.projectionMatrix.elements,ze=he[14]/(he[10]-1),at=he[14]/(he[10]+1),Se=(he[9]+1)/he[5],_e=(he[9]-1)/he[5],O=(he[8]-1)/he[0],Ee=(Je[8]+1)/Je[0],Te=ze*O,je=ze*Ee,De=ge/(-O+Ee),lt=De*-O;if(ye.matrixWorld.decompose(ne.position,ne.quaternion,ne.scale),ne.translateX(lt),ne.translateZ(De),ne.matrixWorld.compose(ne.position,ne.quaternion,ne.scale),ne.matrixWorldInverse.copy(ne.matrixWorld).invert(),he[10]===-1)ne.projectionMatrix.copy(ye.projectionMatrix),ne.projectionMatrixInverse.copy(ye.projectionMatrixInverse);else{const Ce=ze+De,U=at+De,P=Te-lt,ie=je+(ge-lt),ve=Se*at/U*Ce,Me=_e*at/U*Ce;ne.projectionMatrix.makePerspective(P,ie,ve,Me,Ce,U),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert()}}function oe(ne,ye){ye===null?ne.matrixWorld.copy(ne.matrix):ne.matrixWorld.multiplyMatrices(ye.matrixWorld,ne.matrix),ne.matrixWorldInverse.copy(ne.matrixWorld).invert()}this.updateCamera=function(ne){if(o===null)return;let ye=ne.near,Ae=ne.far;E.texture!==null&&(E.depthNear>0&&(ye=E.depthNear),E.depthFar>0&&(Ae=E.depthFar)),w.near=k.near=I.near=ye,w.far=k.far=I.far=Ae,(L!==w.near||W!==w.far)&&(o.updateRenderState({depthNear:w.near,depthFar:w.far}),L=w.near,W=w.far),I.layers.mask=ne.layers.mask|2,k.layers.mask=ne.layers.mask|4,w.layers.mask=I.layers.mask|k.layers.mask;const ge=ne.parent,he=w.cameras;oe(w,ge);for(let Je=0;Je<he.length;Je++)oe(he[Je],ge);he.length===2?V(w,I,k):w.projectionMatrix.copy(I.projectionMatrix),te(ne,w,ge)};function te(ne,ye,Ae){Ae===null?ne.matrix.copy(ye.matrixWorld):(ne.matrix.copy(Ae.matrixWorld),ne.matrix.invert(),ne.matrix.multiply(ye.matrixWorld)),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.updateMatrixWorld(!0),ne.projectionMatrix.copy(ye.projectionMatrix),ne.projectionMatrixInverse.copy(ye.projectionMatrixInverse),ne.isPerspectiveCamera&&(ne.fov=ah*2*Math.atan(1/ne.projectionMatrix.elements[5]),ne.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(g===null&&y===null))return d},this.setFoveation=function(ne){d=ne,g!==null&&(g.fixedFoveation=ne),y!==null&&y.fixedFoveation!==void 0&&(y.fixedFoveation=ne)},this.hasDepthSensing=function(){return E.texture!==null},this.getDepthSensingMesh=function(){return E.getMesh(w)};let B=null;function se(ne,ye){if(p=ye.getViewerPose(h||c),M=ye,p!==null){const Ae=p.views;y!==null&&(e.setRenderTargetFramebuffer(T,y.framebuffer),e.setRenderTarget(T));let ge=!1;Ae.length!==w.cameras.length&&(w.cameras.length=0,ge=!0);for(let ze=0;ze<Ae.length;ze++){const at=Ae[ze];let Se=null;if(y!==null)Se=y.getViewport(at);else{const O=v.getViewSubImage(g,at);Se=O.viewport,ze===0&&(e.setRenderTargetTextures(T,O.colorTexture,g.ignoreDepthValues?void 0:O.depthStencilTexture),e.setRenderTarget(T))}let _e=b[ze];_e===void 0&&(_e=new wi,_e.layers.enable(ze),_e.viewport=new ln,b[ze]=_e),_e.matrix.fromArray(at.transform.matrix),_e.matrix.decompose(_e.position,_e.quaternion,_e.scale),_e.projectionMatrix.fromArray(at.projectionMatrix),_e.projectionMatrixInverse.copy(_e.projectionMatrix).invert(),_e.viewport.set(Se.x,Se.y,Se.width,Se.height),ze===0&&(w.matrix.copy(_e.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),ge===!0&&w.cameras.push(_e)}const he=o.enabledFeatures;if(he&&he.includes("depth-sensing")&&o.depthUsage=="gpu-optimized"&&v){const ze=v.getDepthInformation(Ae[0]);ze&&ze.isValid&&ze.texture&&E.init(e,ze,o.renderState)}}for(let Ae=0;Ae<A.length;Ae++){const ge=C[Ae],he=A[Ae];ge!==null&&he!==void 0&&he.update(ge,ye,h||c)}B&&B(ne,ye),ye.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:ye}),M=null}const Ue=new Yv;Ue.setAnimationLoop(se),this.setAnimationLoop=function(ne){B=ne},this.dispose=function(){}}}const gs=new Xi,WT=new Zt;function jT(i,e){function t(S,_){S.matrixAutoUpdate===!0&&S.updateMatrix(),_.value.copy(S.matrix)}function r(S,_){_.color.getRGB(S.fogColor.value,Iv(i)),_.isFog?(S.fogNear.value=_.near,S.fogFar.value=_.far):_.isFogExp2&&(S.fogDensity.value=_.density)}function o(S,_,T,A,C){_.isMeshBasicMaterial||_.isMeshLambertMaterial?a(S,_):_.isMeshToonMaterial?(a(S,_),v(S,_)):_.isMeshPhongMaterial?(a(S,_),p(S,_)):_.isMeshStandardMaterial?(a(S,_),g(S,_),_.isMeshPhysicalMaterial&&y(S,_,C)):_.isMeshMatcapMaterial?(a(S,_),M(S,_)):_.isMeshDepthMaterial?a(S,_):_.isMeshDistanceMaterial?(a(S,_),E(S,_)):_.isMeshNormalMaterial?a(S,_):_.isLineBasicMaterial?(c(S,_),_.isLineDashedMaterial&&u(S,_)):_.isPointsMaterial?d(S,_,T,A):_.isSpriteMaterial?h(S,_):_.isShadowMaterial?(S.color.value.copy(_.color),S.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function a(S,_){S.opacity.value=_.opacity,_.color&&S.diffuse.value.copy(_.color),_.emissive&&S.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(S.map.value=_.map,t(_.map,S.mapTransform)),_.alphaMap&&(S.alphaMap.value=_.alphaMap,t(_.alphaMap,S.alphaMapTransform)),_.bumpMap&&(S.bumpMap.value=_.bumpMap,t(_.bumpMap,S.bumpMapTransform),S.bumpScale.value=_.bumpScale,_.side===si&&(S.bumpScale.value*=-1)),_.normalMap&&(S.normalMap.value=_.normalMap,t(_.normalMap,S.normalMapTransform),S.normalScale.value.copy(_.normalScale),_.side===si&&S.normalScale.value.negate()),_.displacementMap&&(S.displacementMap.value=_.displacementMap,t(_.displacementMap,S.displacementMapTransform),S.displacementScale.value=_.displacementScale,S.displacementBias.value=_.displacementBias),_.emissiveMap&&(S.emissiveMap.value=_.emissiveMap,t(_.emissiveMap,S.emissiveMapTransform)),_.specularMap&&(S.specularMap.value=_.specularMap,t(_.specularMap,S.specularMapTransform)),_.alphaTest>0&&(S.alphaTest.value=_.alphaTest);const T=e.get(_),A=T.envMap,C=T.envMapRotation;A&&(S.envMap.value=A,gs.copy(C),gs.x*=-1,gs.y*=-1,gs.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(gs.y*=-1,gs.z*=-1),S.envMapRotation.value.setFromMatrix4(WT.makeRotationFromEuler(gs)),S.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,S.reflectivity.value=_.reflectivity,S.ior.value=_.ior,S.refractionRatio.value=_.refractionRatio),_.lightMap&&(S.lightMap.value=_.lightMap,S.lightMapIntensity.value=_.lightMapIntensity,t(_.lightMap,S.lightMapTransform)),_.aoMap&&(S.aoMap.value=_.aoMap,S.aoMapIntensity.value=_.aoMapIntensity,t(_.aoMap,S.aoMapTransform))}function c(S,_){S.diffuse.value.copy(_.color),S.opacity.value=_.opacity,_.map&&(S.map.value=_.map,t(_.map,S.mapTransform))}function u(S,_){S.dashSize.value=_.dashSize,S.totalSize.value=_.dashSize+_.gapSize,S.scale.value=_.scale}function d(S,_,T,A){S.diffuse.value.copy(_.color),S.opacity.value=_.opacity,S.size.value=_.size*T,S.scale.value=A*.5,_.map&&(S.map.value=_.map,t(_.map,S.uvTransform)),_.alphaMap&&(S.alphaMap.value=_.alphaMap,t(_.alphaMap,S.alphaMapTransform)),_.alphaTest>0&&(S.alphaTest.value=_.alphaTest)}function h(S,_){S.diffuse.value.copy(_.color),S.opacity.value=_.opacity,S.rotation.value=_.rotation,_.map&&(S.map.value=_.map,t(_.map,S.mapTransform)),_.alphaMap&&(S.alphaMap.value=_.alphaMap,t(_.alphaMap,S.alphaMapTransform)),_.alphaTest>0&&(S.alphaTest.value=_.alphaTest)}function p(S,_){S.specular.value.copy(_.specular),S.shininess.value=Math.max(_.shininess,1e-4)}function v(S,_){_.gradientMap&&(S.gradientMap.value=_.gradientMap)}function g(S,_){S.metalness.value=_.metalness,_.metalnessMap&&(S.metalnessMap.value=_.metalnessMap,t(_.metalnessMap,S.metalnessMapTransform)),S.roughness.value=_.roughness,_.roughnessMap&&(S.roughnessMap.value=_.roughnessMap,t(_.roughnessMap,S.roughnessMapTransform)),_.envMap&&(S.envMapIntensity.value=_.envMapIntensity)}function y(S,_,T){S.ior.value=_.ior,_.sheen>0&&(S.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),S.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(S.sheenColorMap.value=_.sheenColorMap,t(_.sheenColorMap,S.sheenColorMapTransform)),_.sheenRoughnessMap&&(S.sheenRoughnessMap.value=_.sheenRoughnessMap,t(_.sheenRoughnessMap,S.sheenRoughnessMapTransform))),_.clearcoat>0&&(S.clearcoat.value=_.clearcoat,S.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(S.clearcoatMap.value=_.clearcoatMap,t(_.clearcoatMap,S.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(S.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,t(_.clearcoatRoughnessMap,S.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(S.clearcoatNormalMap.value=_.clearcoatNormalMap,t(_.clearcoatNormalMap,S.clearcoatNormalMapTransform),S.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===si&&S.clearcoatNormalScale.value.negate())),_.dispersion>0&&(S.dispersion.value=_.dispersion),_.iridescence>0&&(S.iridescence.value=_.iridescence,S.iridescenceIOR.value=_.iridescenceIOR,S.iridescenceThicknessMinimum.value=_.iridescenceThicknessRange[0],S.iridescenceThicknessMaximum.value=_.iridescenceThicknessRange[1],_.iridescenceMap&&(S.iridescenceMap.value=_.iridescenceMap,t(_.iridescenceMap,S.iridescenceMapTransform)),_.iridescenceThicknessMap&&(S.iridescenceThicknessMap.value=_.iridescenceThicknessMap,t(_.iridescenceThicknessMap,S.iridescenceThicknessMapTransform))),_.transmission>0&&(S.transmission.value=_.transmission,S.transmissionSamplerMap.value=T.texture,S.transmissionSamplerSize.value.set(T.width,T.height),_.transmissionMap&&(S.transmissionMap.value=_.transmissionMap,t(_.transmissionMap,S.transmissionMapTransform)),S.thickness.value=_.thickness,_.thicknessMap&&(S.thicknessMap.value=_.thicknessMap,t(_.thicknessMap,S.thicknessMapTransform)),S.attenuationDistance.value=_.attenuationDistance,S.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(S.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(S.anisotropyMap.value=_.anisotropyMap,t(_.anisotropyMap,S.anisotropyMapTransform))),S.specularIntensity.value=_.specularIntensity,S.specularColor.value.copy(_.specularColor),_.specularColorMap&&(S.specularColorMap.value=_.specularColorMap,t(_.specularColorMap,S.specularColorMapTransform)),_.specularIntensityMap&&(S.specularIntensityMap.value=_.specularIntensityMap,t(_.specularIntensityMap,S.specularIntensityMapTransform))}function M(S,_){_.matcap&&(S.matcap.value=_.matcap)}function E(S,_){const T=e.get(_).light;S.referencePosition.value.setFromMatrixPosition(T.matrixWorld),S.nearDistance.value=T.shadow.camera.near,S.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:o}}function XT(i,e,t,r){let o={},a={},c=[];const u=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function d(T,A){const C=A.program;r.uniformBlockBinding(T,C)}function h(T,A){let C=o[T.id];C===void 0&&(M(T),C=p(T),o[T.id]=C,T.addEventListener("dispose",S));const z=A.program;r.updateUBOMapping(T,z);const F=e.render.frame;a[T.id]!==F&&(g(T),a[T.id]=F)}function p(T){const A=v();T.__bindingPointIndex=A;const C=i.createBuffer(),z=T.__size,F=T.usage;return i.bindBuffer(i.UNIFORM_BUFFER,C),i.bufferData(i.UNIFORM_BUFFER,z,F),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,A,C),C}function v(){for(let T=0;T<u;T++)if(c.indexOf(T)===-1)return c.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function g(T){const A=o[T.id],C=T.uniforms,z=T.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let F=0,I=C.length;F<I;F++){const k=Array.isArray(C[F])?C[F]:[C[F]];for(let b=0,w=k.length;b<w;b++){const L=k[b];if(y(L,F,b,z)===!0){const W=L.__offset,H=Array.isArray(L.value)?L.value:[L.value];let j=0;for(let le=0;le<H.length;le++){const Q=H[le],J=E(Q);typeof Q=="number"||typeof Q=="boolean"?(L.__data[0]=Q,i.bufferSubData(i.UNIFORM_BUFFER,W+j,L.__data)):Q.isMatrix3?(L.__data[0]=Q.elements[0],L.__data[1]=Q.elements[1],L.__data[2]=Q.elements[2],L.__data[3]=0,L.__data[4]=Q.elements[3],L.__data[5]=Q.elements[4],L.__data[6]=Q.elements[5],L.__data[7]=0,L.__data[8]=Q.elements[6],L.__data[9]=Q.elements[7],L.__data[10]=Q.elements[8],L.__data[11]=0):(Q.toArray(L.__data,j),j+=J.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,W,L.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function y(T,A,C,z){const F=T.value,I=A+"_"+C;if(z[I]===void 0)return typeof F=="number"||typeof F=="boolean"?z[I]=F:z[I]=F.clone(),!0;{const k=z[I];if(typeof F=="number"||typeof F=="boolean"){if(k!==F)return z[I]=F,!0}else if(k.equals(F)===!1)return k.copy(F),!0}return!1}function M(T){const A=T.uniforms;let C=0;const z=16;for(let I=0,k=A.length;I<k;I++){const b=Array.isArray(A[I])?A[I]:[A[I]];for(let w=0,L=b.length;w<L;w++){const W=b[w],H=Array.isArray(W.value)?W.value:[W.value];for(let j=0,le=H.length;j<le;j++){const Q=H[j],J=E(Q),V=C%z,oe=V%J.boundary,te=V+oe;C+=oe,te!==0&&z-te<J.storage&&(C+=z-te),W.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),W.__offset=C,C+=J.storage}}}const F=C%z;return F>0&&(C+=z-F),T.__size=C,T.__cache={},this}function E(T){const A={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(A.boundary=4,A.storage=4):T.isVector2?(A.boundary=8,A.storage=8):T.isVector3||T.isColor?(A.boundary=16,A.storage=12):T.isVector4?(A.boundary=16,A.storage=16):T.isMatrix3?(A.boundary=48,A.storage=48):T.isMatrix4?(A.boundary=64,A.storage=64):T.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",T),A}function S(T){const A=T.target;A.removeEventListener("dispose",S);const C=c.indexOf(A.__bindingPointIndex);c.splice(C,1),i.deleteBuffer(o[A.id]),delete o[A.id],delete a[A.id]}function _(){for(const T in o)i.deleteBuffer(o[T]);c=[],o={},a={}}return{bind:d,update:h,dispose:_}}class qT{constructor(e={}){const{canvas:t=$x(),context:r=null,depth:o=!0,stencil:a=!1,alpha:c=!1,antialias:u=!1,premultipliedAlpha:d=!0,preserveDrawingBuffer:h=!1,powerPreference:p="default",failIfMajorPerformanceCaveat:v=!1,reverseDepthBuffer:g=!1}=e;this.isWebGLRenderer=!0;let y;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");y=r.getContextAttributes().alpha}else y=c;const M=new Uint32Array(4),E=new Int32Array(4);let S=null,_=null;const T=[],A=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Xn,this.toneMapping=Xr,this.toneMappingExposure=1;const C=this;let z=!1,F=0,I=0,k=null,b=-1,w=null;const L=new ln,W=new ln;let H=null;const j=new Ft(0);let le=0,Q=t.width,J=t.height,V=1,oe=null,te=null;const B=new ln(0,0,Q,J),se=new ln(0,0,Q,J);let Ue=!1;const ne=new Lh;let ye=!1,Ae=!1;this.transmissionResolutionScale=1;const ge=new Zt,he=new Zt,Je=new q,ze=new ln,at={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Se=!1;function _e(){return k===null?V:1}let O=r;function Ee(N,K){return t.getContext(N,K)}try{const N={alpha:!0,depth:o,stencil:a,antialias:u,premultipliedAlpha:d,preserveDrawingBuffer:h,powerPreference:p,failIfMajorPerformanceCaveat:v};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Sh}`),t.addEventListener("webglcontextlost",xe,!1),t.addEventListener("webglcontextrestored",Ve,!1),t.addEventListener("webglcontextcreationerror",He,!1),O===null){const K="webgl2";if(O=Ee(K,N),O===null)throw Ee(K)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(N){throw console.error("THREE.WebGLRenderer: "+N.message),N}let Te,je,De,lt,Ce,U,P,ie,ve,Me,pe,Ye,me,Le,mt,Re,$e,rt,Ze,ke,gt,vt,Lt,Y;function Fe(){Te=new iw(O),Te.init(),vt=new BT(O,Te),je=new KE(O,Te,e,vt),De=new OT(O,Te),je.reverseDepthBuffer&&g&&De.buffers.depth.setReversed(!0),lt=new ow(O),Ce=new wT,U=new kT(O,Te,De,Ce,je,vt,lt),P=new ZE(C),ie=new nw(C),ve=new d1(O),Lt=new YE(O,ve),Me=new rw(O,ve,lt,Lt),pe=new lw(O,Me,ve,lt),Ze=new aw(O,je,U),Re=new JE(Ce),Ye=new ET(C,P,ie,Te,je,Lt,Re),me=new jT(C,Ce),Le=new CT,mt=new LT(Te),rt=new qE(C,P,ie,De,pe,y,d),$e=new UT(C,pe,je),Y=new XT(O,lt,je,De),ke=new $E(O,Te,lt),gt=new sw(O,Te,lt),lt.programs=Ye.programs,C.capabilities=je,C.extensions=Te,C.properties=Ce,C.renderLists=Le,C.shadowMap=$e,C.state=De,C.info=lt}Fe();const de=new GT(C,O);this.xr=de,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){const N=Te.get("WEBGL_lose_context");N&&N.loseContext()},this.forceContextRestore=function(){const N=Te.get("WEBGL_lose_context");N&&N.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(N){N!==void 0&&(V=N,this.setSize(Q,J,!1))},this.getSize=function(N){return N.set(Q,J)},this.setSize=function(N,K,ce=!0){if(de.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Q=N,J=K,t.width=Math.floor(N*V),t.height=Math.floor(K*V),ce===!0&&(t.style.width=N+"px",t.style.height=K+"px"),this.setViewport(0,0,N,K)},this.getDrawingBufferSize=function(N){return N.set(Q*V,J*V).floor()},this.setDrawingBufferSize=function(N,K,ce){Q=N,J=K,V=ce,t.width=Math.floor(N*ce),t.height=Math.floor(K*ce),this.setViewport(0,0,N,K)},this.getCurrentViewport=function(N){return N.copy(L)},this.getViewport=function(N){return N.copy(B)},this.setViewport=function(N,K,ce,ee){N.isVector4?B.set(N.x,N.y,N.z,N.w):B.set(N,K,ce,ee),De.viewport(L.copy(B).multiplyScalar(V).round())},this.getScissor=function(N){return N.copy(se)},this.setScissor=function(N,K,ce,ee){N.isVector4?se.set(N.x,N.y,N.z,N.w):se.set(N,K,ce,ee),De.scissor(W.copy(se).multiplyScalar(V).round())},this.getScissorTest=function(){return Ue},this.setScissorTest=function(N){De.setScissorTest(Ue=N)},this.setOpaqueSort=function(N){oe=N},this.setTransparentSort=function(N){te=N},this.getClearColor=function(N){return N.copy(rt.getClearColor())},this.setClearColor=function(){rt.setClearColor(...arguments)},this.getClearAlpha=function(){return rt.getClearAlpha()},this.setClearAlpha=function(){rt.setClearAlpha(...arguments)},this.clear=function(N=!0,K=!0,ce=!0){let ee=0;if(N){let Z=!1;if(k!==null){const Pe=k.texture.format;Z=Pe===Ah||Pe===Ch||Pe===Th}if(Z){const Pe=k.texture.type,Be=Pe===hr||Pe===Es||Pe===Ca||Pe===Ro||Pe===Eh||Pe===wh,Ge=rt.getClearColor(),Ke=rt.getClearAlpha(),dt=Ge.r,ue=Ge.g,we=Ge.b;Be?(M[0]=dt,M[1]=ue,M[2]=we,M[3]=Ke,O.clearBufferuiv(O.COLOR,0,M)):(E[0]=dt,E[1]=ue,E[2]=we,E[3]=Ke,O.clearBufferiv(O.COLOR,0,E))}else ee|=O.COLOR_BUFFER_BIT}K&&(ee|=O.DEPTH_BUFFER_BIT),ce&&(ee|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",xe,!1),t.removeEventListener("webglcontextrestored",Ve,!1),t.removeEventListener("webglcontextcreationerror",He,!1),rt.dispose(),Le.dispose(),mt.dispose(),Ce.dispose(),P.dispose(),ie.dispose(),pe.dispose(),Lt.dispose(),Y.dispose(),Ye.dispose(),de.dispose(),de.removeEventListener("sessionstart",pi),de.removeEventListener("sessionend",gn),Rn.stop()};function xe(N){N.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),z=!0}function Ve(){console.log("THREE.WebGLRenderer: Context Restored."),z=!1;const N=lt.autoReset,K=$e.enabled,ce=$e.autoUpdate,ee=$e.needsUpdate,Z=$e.type;Fe(),lt.autoReset=N,$e.enabled=K,$e.autoUpdate=ce,$e.needsUpdate=ee,$e.type=Z}function He(N){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",N.statusMessage)}function ft(N){const K=N.target;K.removeEventListener("dispose",ft),Bt(K)}function Bt(N){Ct(N),Ce.remove(N)}function Ct(N){const K=Ce.get(N).programs;K!==void 0&&(K.forEach(function(ce){Ye.releaseProgram(ce)}),N.isShaderMaterial&&Ye.releaseShaderCache(N))}this.renderBufferDirect=function(N,K,ce,ee,Z,Pe){K===null&&(K=at);const Be=Z.isMesh&&Z.matrixWorld.determinant()<0,Ge=ht(N,K,ce,ee,Z);De.setMaterial(ee,Be);let Ke=ce.index,dt=1;if(ee.wireframe===!0){if(Ke=Me.getWireframeAttribute(ce),Ke===void 0)return;dt=2}const ue=ce.drawRange,we=ce.attributes.position;let et=ue.start*dt,Xe=(ue.start+ue.count)*dt;Pe!==null&&(et=Math.max(et,Pe.start*dt),Xe=Math.min(Xe,(Pe.start+Pe.count)*dt)),Ke!==null?(et=Math.max(et,0),Xe=Math.min(Xe,Ke.count)):we!=null&&(et=Math.max(et,0),Xe=Math.min(Xe,we.count));const It=Xe-et;if(It<0||It===1/0)return;Lt.setup(Z,ee,Ge,ce,Ke);let bt,St=ke;if(Ke!==null&&(bt=ve.get(Ke),St=gt,St.setIndex(bt)),Z.isMesh)ee.wireframe===!0?(De.setLineWidth(ee.wireframeLinewidth*_e()),St.setMode(O.LINES)):St.setMode(O.TRIANGLES);else if(Z.isLine){let ot=ee.linewidth;ot===void 0&&(ot=1),De.setLineWidth(ot*_e()),Z.isLineSegments?St.setMode(O.LINES):Z.isLineLoop?St.setMode(O.LINE_LOOP):St.setMode(O.LINE_STRIP)}else Z.isPoints?St.setMode(O.POINTS):Z.isSprite&&St.setMode(O.TRIANGLES);if(Z.isBatchedMesh)if(Z._multiDrawInstances!==null)_s("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),St.renderMultiDrawInstances(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount,Z._multiDrawInstances);else if(Te.get("WEBGL_multi_draw"))St.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{const ot=Z._multiDrawStarts,wt=Z._multiDrawCounts,Tt=Z._multiDrawCount,cn=Ke?ve.get(Ke).bytesPerElement:1,gi=Ce.get(ee).currentProgram.getUniforms();for(let bn=0;bn<Tt;bn++)gi.setValue(O,"_gl_DrawID",bn),St.render(ot[bn]/cn,wt[bn])}else if(Z.isInstancedMesh)St.renderInstances(et,It,Z.count);else if(ce.isInstancedBufferGeometry){const ot=ce._maxInstanceCount!==void 0?ce._maxInstanceCount:1/0,wt=Math.min(ce.instanceCount,ot);St.renderInstances(et,It,wt)}else St.render(et,It)};function Nt(N,K,ce){N.transparent===!0&&N.side===Di&&N.forceSinglePass===!1?(N.side=si,N.needsUpdate=!0,st(N,K,ce),N.side=$r,N.needsUpdate=!0,st(N,K,ce),N.side=Di):st(N,K,ce)}this.compile=function(N,K,ce=null){ce===null&&(ce=N),_=mt.get(ce),_.init(K),A.push(_),ce.traverseVisible(function(Z){Z.isLight&&Z.layers.test(K.layers)&&(_.pushLight(Z),Z.castShadow&&_.pushShadow(Z))}),N!==ce&&N.traverseVisible(function(Z){Z.isLight&&Z.layers.test(K.layers)&&(_.pushLight(Z),Z.castShadow&&_.pushShadow(Z))}),_.setupLights();const ee=new Set;return N.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;const Pe=Z.material;if(Pe)if(Array.isArray(Pe))for(let Be=0;Be<Pe.length;Be++){const Ge=Pe[Be];Nt(Ge,ce,Z),ee.add(Ge)}else Nt(Pe,ce,Z),ee.add(Pe)}),_=A.pop(),ee},this.compileAsync=function(N,K,ce=null){const ee=this.compile(N,K,ce);return new Promise(Z=>{function Pe(){if(ee.forEach(function(Be){Ce.get(Be).currentProgram.isReady()&&ee.delete(Be)}),ee.size===0){Z(N);return}setTimeout(Pe,10)}Te.get("KHR_parallel_shader_compile")!==null?Pe():setTimeout(Pe,10)})};let fn=null;function dn(N){fn&&fn(N)}function pi(){Rn.stop()}function gn(){Rn.start()}const Rn=new Yv;Rn.setAnimationLoop(dn),typeof self<"u"&&Rn.setContext(self),this.setAnimationLoop=function(N){fn=N,de.setAnimationLoop(N),N===null?Rn.stop():Rn.start()},de.addEventListener("sessionstart",pi),de.addEventListener("sessionend",gn),this.render=function(N,K){if(K!==void 0&&K.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(z===!0)return;if(N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),de.enabled===!0&&de.isPresenting===!0&&(de.cameraAutoUpdate===!0&&de.updateCamera(K),K=de.getCamera()),N.isScene===!0&&N.onBeforeRender(C,N,K,k),_=mt.get(N,A.length),_.init(K),A.push(_),he.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),ne.setFromProjectionMatrix(he),Ae=this.localClippingEnabled,ye=Re.init(this.clippingPlanes,Ae),S=Le.get(N,T.length),S.init(),T.push(S),de.enabled===!0&&de.isPresenting===!0){const Pe=C.xr.getDepthSensingMesh();Pe!==null&&Hn(Pe,K,-1/0,C.sortObjects)}Hn(N,K,0,C.sortObjects),S.finish(),C.sortObjects===!0&&S.sort(oe,te),Se=de.enabled===!1||de.isPresenting===!1||de.hasDepthSensing()===!1,Se&&rt.addToRenderList(S,N),this.info.render.frame++,ye===!0&&Re.beginShadows();const ce=_.state.shadowsArray;$e.render(ce,N,K),ye===!0&&Re.endShadows(),this.info.autoReset===!0&&this.info.reset();const ee=S.opaque,Z=S.transmissive;if(_.setupLights(),K.isArrayCamera){const Pe=K.cameras;if(Z.length>0)for(let Be=0,Ge=Pe.length;Be<Ge;Be++){const Ke=Pe[Be];Yn(ee,Z,N,Ke)}Se&&rt.render(N);for(let Be=0,Ge=Pe.length;Be<Ge;Be++){const Ke=Pe[Be];Mn(S,N,Ke,Ke.viewport)}}else Z.length>0&&Yn(ee,Z,N,K),Se&&rt.render(N),Mn(S,N,K);k!==null&&I===0&&(U.updateMultisampleRenderTarget(k),U.updateRenderTargetMipmap(k)),N.isScene===!0&&N.onAfterRender(C,N,K),Lt.resetDefaultState(),b=-1,w=null,A.pop(),A.length>0?(_=A[A.length-1],ye===!0&&Re.setGlobalState(C.clippingPlanes,_.state.camera)):_=null,T.pop(),T.length>0?S=T[T.length-1]:S=null};function Hn(N,K,ce,ee){if(N.visible===!1)return;if(N.layers.test(K.layers)){if(N.isGroup)ce=N.renderOrder;else if(N.isLOD)N.autoUpdate===!0&&N.update(K);else if(N.isLight)_.pushLight(N),N.castShadow&&_.pushShadow(N);else if(N.isSprite){if(!N.frustumCulled||ne.intersectsSprite(N)){ee&&ze.setFromMatrixPosition(N.matrixWorld).applyMatrix4(he);const Be=pe.update(N),Ge=N.material;Ge.visible&&S.push(N,Be,Ge,ce,ze.z,null)}}else if((N.isMesh||N.isLine||N.isPoints)&&(!N.frustumCulled||ne.intersectsObject(N))){const Be=pe.update(N),Ge=N.material;if(ee&&(N.boundingSphere!==void 0?(N.boundingSphere===null&&N.computeBoundingSphere(),ze.copy(N.boundingSphere.center)):(Be.boundingSphere===null&&Be.computeBoundingSphere(),ze.copy(Be.boundingSphere.center)),ze.applyMatrix4(N.matrixWorld).applyMatrix4(he)),Array.isArray(Ge)){const Ke=Be.groups;for(let dt=0,ue=Ke.length;dt<ue;dt++){const we=Ke[dt],et=Ge[we.materialIndex];et&&et.visible&&S.push(N,Be,et,ce,ze.z,we)}}else Ge.visible&&S.push(N,Be,Ge,ce,ze.z,null)}}const Pe=N.children;for(let Be=0,Ge=Pe.length;Be<Ge;Be++)Hn(Pe[Be],K,ce,ee)}function Mn(N,K,ce,ee){const Z=N.opaque,Pe=N.transmissive,Be=N.transparent;_.setupLightsView(ce),ye===!0&&Re.setGlobalState(C.clippingPlanes,ce),ee&&De.viewport(L.copy(ee)),Z.length>0&&$n(Z,K,ce),Pe.length>0&&$n(Pe,K,ce),Be.length>0&&$n(Be,K,ce),De.buffers.depth.setTest(!0),De.buffers.depth.setMask(!0),De.buffers.color.setMask(!0),De.setPolygonOffset(!1)}function Yn(N,K,ce,ee){if((ce.isScene===!0?ce.overrideMaterial:null)!==null)return;_.state.transmissionRenderTarget[ee.id]===void 0&&(_.state.transmissionRenderTarget[ee.id]=new ws(1,1,{generateMipmaps:!0,type:Te.has("EXT_color_buffer_half_float")||Te.has("EXT_color_buffer_float")?Pa:hr,minFilter:Wr,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Vt.workingColorSpace}));const Pe=_.state.transmissionRenderTarget[ee.id],Be=ee.viewport||L;Pe.setSize(Be.z*C.transmissionResolutionScale,Be.w*C.transmissionResolutionScale);const Ge=C.getRenderTarget();C.setRenderTarget(Pe),C.getClearColor(j),le=C.getClearAlpha(),le<1&&C.setClearColor(16777215,.5),C.clear(),Se&&rt.render(ce);const Ke=C.toneMapping;C.toneMapping=Xr;const dt=ee.viewport;if(ee.viewport!==void 0&&(ee.viewport=void 0),_.setupLightsView(ee),ye===!0&&Re.setGlobalState(C.clippingPlanes,ee),$n(N,ce,ee),U.updateMultisampleRenderTarget(Pe),U.updateRenderTargetMipmap(Pe),Te.has("WEBGL_multisampled_render_to_texture")===!1){let ue=!1;for(let we=0,et=K.length;we<et;we++){const Xe=K[we],It=Xe.object,bt=Xe.geometry,St=Xe.material,ot=Xe.group;if(St.side===Di&&It.layers.test(ee.layers)){const wt=St.side;St.side=si,St.needsUpdate=!0,mi(It,ce,ee,bt,St,ot),St.side=wt,St.needsUpdate=!0,ue=!0}}ue===!0&&(U.updateMultisampleRenderTarget(Pe),U.updateRenderTargetMipmap(Pe))}C.setRenderTarget(Ge),C.setClearColor(j,le),dt!==void 0&&(ee.viewport=dt),C.toneMapping=Ke}function $n(N,K,ce){const ee=K.isScene===!0?K.overrideMaterial:null;for(let Z=0,Pe=N.length;Z<Pe;Z++){const Be=N[Z],Ge=Be.object,Ke=Be.geometry,dt=ee===null?Be.material:ee,ue=Be.group;Ge.layers.test(ce.layers)&&mi(Ge,K,ce,Ke,dt,ue)}}function mi(N,K,ce,ee,Z,Pe){N.onBeforeRender(C,K,ce,ee,Z,Pe),N.modelViewMatrix.multiplyMatrices(ce.matrixWorldInverse,N.matrixWorld),N.normalMatrix.getNormalMatrix(N.modelViewMatrix),Z.onBeforeRender(C,K,ce,ee,N,Pe),Z.transparent===!0&&Z.side===Di&&Z.forceSinglePass===!1?(Z.side=si,Z.needsUpdate=!0,C.renderBufferDirect(ce,K,ee,Z,N,Pe),Z.side=$r,Z.needsUpdate=!0,C.renderBufferDirect(ce,K,ee,Z,N,Pe),Z.side=Di):C.renderBufferDirect(ce,K,ee,Z,N,Pe),N.onAfterRender(C,K,ce,ee,Z,Pe)}function st(N,K,ce){K.isScene!==!0&&(K=at);const ee=Ce.get(N),Z=_.state.lights,Pe=_.state.shadowsArray,Be=Z.state.version,Ge=Ye.getParameters(N,Z.state,Pe,K,ce),Ke=Ye.getProgramCacheKey(Ge);let dt=ee.programs;ee.environment=N.isMeshStandardMaterial?K.environment:null,ee.fog=K.fog,ee.envMap=(N.isMeshStandardMaterial?ie:P).get(N.envMap||ee.environment),ee.envMapRotation=ee.environment!==null&&N.envMap===null?K.environmentRotation:N.envMapRotation,dt===void 0&&(N.addEventListener("dispose",ft),dt=new Map,ee.programs=dt);let ue=dt.get(Ke);if(ue!==void 0){if(ee.currentProgram===ue&&ee.lightsStateVersion===Be)return Mt(N,Ge),ue}else Ge.uniforms=Ye.getUniforms(N),N.onBeforeCompile(Ge,C),ue=Ye.acquireProgram(Ge,Ke),dt.set(Ke,ue),ee.uniforms=Ge.uniforms;const we=ee.uniforms;return(!N.isShaderMaterial&&!N.isRawShaderMaterial||N.clipping===!0)&&(we.clippingPlanes=Re.uniform),Mt(N,Ge),ee.needsLights=Xt(N),ee.lightsStateVersion=Be,ee.needsLights&&(we.ambientLightColor.value=Z.state.ambient,we.lightProbe.value=Z.state.probe,we.directionalLights.value=Z.state.directional,we.directionalLightShadows.value=Z.state.directionalShadow,we.spotLights.value=Z.state.spot,we.spotLightShadows.value=Z.state.spotShadow,we.rectAreaLights.value=Z.state.rectArea,we.ltc_1.value=Z.state.rectAreaLTC1,we.ltc_2.value=Z.state.rectAreaLTC2,we.pointLights.value=Z.state.point,we.pointLightShadows.value=Z.state.pointShadow,we.hemisphereLights.value=Z.state.hemi,we.directionalShadowMap.value=Z.state.directionalShadowMap,we.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,we.spotShadowMap.value=Z.state.spotShadowMap,we.spotLightMatrix.value=Z.state.spotLightMatrix,we.spotLightMap.value=Z.state.spotLightMap,we.pointShadowMap.value=Z.state.pointShadowMap,we.pointShadowMatrix.value=Z.state.pointShadowMatrix),ee.currentProgram=ue,ee.uniformsList=null,ue}function pt(N){if(N.uniformsList===null){const K=N.currentProgram.getUniforms();N.uniformsList=mc.seqWithValue(K.seq,N.uniforms)}return N.uniformsList}function Mt(N,K){const ce=Ce.get(N);ce.outputColorSpace=K.outputColorSpace,ce.batching=K.batching,ce.batchingColor=K.batchingColor,ce.instancing=K.instancing,ce.instancingColor=K.instancingColor,ce.instancingMorph=K.instancingMorph,ce.skinning=K.skinning,ce.morphTargets=K.morphTargets,ce.morphNormals=K.morphNormals,ce.morphColors=K.morphColors,ce.morphTargetsCount=K.morphTargetsCount,ce.numClippingPlanes=K.numClippingPlanes,ce.numIntersection=K.numClipIntersection,ce.vertexAlphas=K.vertexAlphas,ce.vertexTangents=K.vertexTangents,ce.toneMapping=K.toneMapping}function ht(N,K,ce,ee,Z){K.isScene!==!0&&(K=at),U.resetTextureUnits();const Pe=K.fog,Be=ee.isMeshStandardMaterial?K.environment:null,Ge=k===null?C.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:Po,Ke=(ee.isMeshStandardMaterial?ie:P).get(ee.envMap||Be),dt=ee.vertexColors===!0&&!!ce.attributes.color&&ce.attributes.color.itemSize===4,ue=!!ce.attributes.tangent&&(!!ee.normalMap||ee.anisotropy>0),we=!!ce.morphAttributes.position,et=!!ce.morphAttributes.normal,Xe=!!ce.morphAttributes.color;let It=Xr;ee.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(It=C.toneMapping);const bt=ce.morphAttributes.position||ce.morphAttributes.normal||ce.morphAttributes.color,St=bt!==void 0?bt.length:0,ot=Ce.get(ee),wt=_.state.lights;if(ye===!0&&(Ae===!0||N!==w)){const At=N===w&&ee.id===b;Re.setState(ee,N,At)}let Tt=!1;ee.version===ot.__version?(ot.needsLights&&ot.lightsStateVersion!==wt.state.version||ot.outputColorSpace!==Ge||Z.isBatchedMesh&&ot.batching===!1||!Z.isBatchedMesh&&ot.batching===!0||Z.isBatchedMesh&&ot.batchingColor===!0&&Z.colorTexture===null||Z.isBatchedMesh&&ot.batchingColor===!1&&Z.colorTexture!==null||Z.isInstancedMesh&&ot.instancing===!1||!Z.isInstancedMesh&&ot.instancing===!0||Z.isSkinnedMesh&&ot.skinning===!1||!Z.isSkinnedMesh&&ot.skinning===!0||Z.isInstancedMesh&&ot.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&ot.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&ot.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&ot.instancingMorph===!1&&Z.morphTexture!==null||ot.envMap!==Ke||ee.fog===!0&&ot.fog!==Pe||ot.numClippingPlanes!==void 0&&(ot.numClippingPlanes!==Re.numPlanes||ot.numIntersection!==Re.numIntersection)||ot.vertexAlphas!==dt||ot.vertexTangents!==ue||ot.morphTargets!==we||ot.morphNormals!==et||ot.morphColors!==Xe||ot.toneMapping!==It||ot.morphTargetsCount!==St)&&(Tt=!0):(Tt=!0,ot.__version=ee.version);let cn=ot.currentProgram;Tt===!0&&(cn=st(ee,K,Z));let gi=!1,bn=!1,Pn=!1;const Ht=cn.getUniforms(),Wt=ot.uniforms;if(De.useProgram(cn.program)&&(gi=!0,bn=!0,Pn=!0),ee.id!==b&&(b=ee.id,bn=!0),gi||w!==N){De.buffers.depth.getReversed()?(ge.copy(N.projectionMatrix),Jx(ge),Zx(ge),Ht.setValue(O,"projectionMatrix",ge)):Ht.setValue(O,"projectionMatrix",N.projectionMatrix),Ht.setValue(O,"viewMatrix",N.matrixWorldInverse);const Yt=Ht.map.cameraPosition;Yt!==void 0&&Yt.setValue(O,Je.setFromMatrixPosition(N.matrixWorld)),je.logarithmicDepthBuffer&&Ht.setValue(O,"logDepthBufFC",2/(Math.log(N.far+1)/Math.LN2)),(ee.isMeshPhongMaterial||ee.isMeshToonMaterial||ee.isMeshLambertMaterial||ee.isMeshBasicMaterial||ee.isMeshStandardMaterial||ee.isShaderMaterial)&&Ht.setValue(O,"isOrthographic",N.isOrthographicCamera===!0),w!==N&&(w=N,bn=!0,Pn=!0)}if(Z.isSkinnedMesh){Ht.setOptional(O,Z,"bindMatrix"),Ht.setOptional(O,Z,"bindMatrixInverse");const At=Z.skeleton;At&&(At.boneTexture===null&&At.computeBoneTexture(),Ht.setValue(O,"boneTexture",At.boneTexture,U))}Z.isBatchedMesh&&(Ht.setOptional(O,Z,"batchingTexture"),Ht.setValue(O,"batchingTexture",Z._matricesTexture,U),Ht.setOptional(O,Z,"batchingIdTexture"),Ht.setValue(O,"batchingIdTexture",Z._indirectTexture,U),Ht.setOptional(O,Z,"batchingColorTexture"),Z._colorsTexture!==null&&Ht.setValue(O,"batchingColorTexture",Z._colorsTexture,U));const qt=ce.morphAttributes;if((qt.position!==void 0||qt.normal!==void 0||qt.color!==void 0)&&Ze.update(Z,ce,cn),(bn||ot.receiveShadow!==Z.receiveShadow)&&(ot.receiveShadow=Z.receiveShadow,Ht.setValue(O,"receiveShadow",Z.receiveShadow)),ee.isMeshGouraudMaterial&&ee.envMap!==null&&(Wt.envMap.value=Ke,Wt.flipEnvMap.value=Ke.isCubeTexture&&Ke.isRenderTargetTexture===!1?-1:1),ee.isMeshStandardMaterial&&ee.envMap===null&&K.environment!==null&&(Wt.envMapIntensity.value=K.environmentIntensity),bn&&(Ht.setValue(O,"toneMappingExposure",C.toneMappingExposure),ot.needsLights&&Et(Wt,Pn),Pe&&ee.fog===!0&&me.refreshFogUniforms(Wt,Pe),me.refreshMaterialUniforms(Wt,ee,V,J,_.state.transmissionRenderTarget[N.id]),mc.upload(O,pt(ot),Wt,U)),ee.isShaderMaterial&&ee.uniformsNeedUpdate===!0&&(mc.upload(O,pt(ot),Wt,U),ee.uniformsNeedUpdate=!1),ee.isSpriteMaterial&&Ht.setValue(O,"center",Z.center),Ht.setValue(O,"modelViewMatrix",Z.modelViewMatrix),Ht.setValue(O,"normalMatrix",Z.normalMatrix),Ht.setValue(O,"modelMatrix",Z.matrixWorld),ee.isShaderMaterial||ee.isRawShaderMaterial){const At=ee.uniformsGroups;for(let Yt=0,Ot=At.length;Yt<Ot;Yt++){const Kn=At[Yt];Y.update(Kn,cn),Y.bind(Kn,cn)}}return cn}function Et(N,K){N.ambientLightColor.needsUpdate=K,N.lightProbe.needsUpdate=K,N.directionalLights.needsUpdate=K,N.directionalLightShadows.needsUpdate=K,N.pointLights.needsUpdate=K,N.pointLightShadows.needsUpdate=K,N.spotLights.needsUpdate=K,N.spotLightShadows.needsUpdate=K,N.rectAreaLights.needsUpdate=K,N.hemisphereLights.needsUpdate=K}function Xt(N){return N.isMeshLambertMaterial||N.isMeshToonMaterial||N.isMeshPhongMaterial||N.isMeshStandardMaterial||N.isShadowMaterial||N.isShaderMaterial&&N.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(N,K,ce){Ce.get(N.texture).__webglTexture=K,Ce.get(N.depthTexture).__webglTexture=ce;const ee=Ce.get(N);ee.__hasExternalTextures=!0,ee.__autoAllocateDepthBuffer=ce===void 0,ee.__autoAllocateDepthBuffer||Te.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ee.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(N,K){const ce=Ce.get(N);ce.__webglFramebuffer=K,ce.__useDefaultFramebuffer=K===void 0};const rn=O.createFramebuffer();this.setRenderTarget=function(N,K=0,ce=0){k=N,F=K,I=ce;let ee=!0,Z=null,Pe=!1,Be=!1;if(N){const Ke=Ce.get(N);if(Ke.__useDefaultFramebuffer!==void 0)De.bindFramebuffer(O.FRAMEBUFFER,null),ee=!1;else if(Ke.__webglFramebuffer===void 0)U.setupRenderTarget(N);else if(Ke.__hasExternalTextures)U.rebindTextures(N,Ce.get(N.texture).__webglTexture,Ce.get(N.depthTexture).__webglTexture);else if(N.depthBuffer){const we=N.depthTexture;if(Ke.__boundDepthTexture!==we){if(we!==null&&Ce.has(we)&&(N.width!==we.image.width||N.height!==we.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");U.setupDepthRenderbuffer(N)}}const dt=N.texture;(dt.isData3DTexture||dt.isDataArrayTexture||dt.isCompressedArrayTexture)&&(Be=!0);const ue=Ce.get(N).__webglFramebuffer;N.isWebGLCubeRenderTarget?(Array.isArray(ue[K])?Z=ue[K][ce]:Z=ue[K],Pe=!0):N.samples>0&&U.useMultisampledRTT(N)===!1?Z=Ce.get(N).__webglMultisampledFramebuffer:Array.isArray(ue)?Z=ue[ce]:Z=ue,L.copy(N.viewport),W.copy(N.scissor),H=N.scissorTest}else L.copy(B).multiplyScalar(V).floor(),W.copy(se).multiplyScalar(V).floor(),H=Ue;if(ce!==0&&(Z=rn),De.bindFramebuffer(O.FRAMEBUFFER,Z)&&ee&&De.drawBuffers(N,Z),De.viewport(L),De.scissor(W),De.setScissorTest(H),Pe){const Ke=Ce.get(N.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+K,Ke.__webglTexture,ce)}else if(Be){const Ke=Ce.get(N.texture),dt=K;O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ke.__webglTexture,ce,dt)}else if(N!==null&&ce!==0){const Ke=Ce.get(N.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Ke.__webglTexture,ce)}b=-1},this.readRenderTargetPixels=function(N,K,ce,ee,Z,Pe,Be){if(!(N&&N.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ge=Ce.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&Be!==void 0&&(Ge=Ge[Be]),Ge){De.bindFramebuffer(O.FRAMEBUFFER,Ge);try{const Ke=N.texture,dt=Ke.format,ue=Ke.type;if(!je.textureFormatReadable(dt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!je.textureTypeReadable(ue)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=N.width-ee&&ce>=0&&ce<=N.height-Z&&O.readPixels(K,ce,ee,Z,vt.convert(dt),vt.convert(ue),Pe)}finally{const Ke=k!==null?Ce.get(k).__webglFramebuffer:null;De.bindFramebuffer(O.FRAMEBUFFER,Ke)}}},this.readRenderTargetPixelsAsync=async function(N,K,ce,ee,Z,Pe,Be){if(!(N&&N.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ge=Ce.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&Be!==void 0&&(Ge=Ge[Be]),Ge){const Ke=N.texture,dt=Ke.format,ue=Ke.type;if(!je.textureFormatReadable(dt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!je.textureTypeReadable(ue))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(K>=0&&K<=N.width-ee&&ce>=0&&ce<=N.height-Z){De.bindFramebuffer(O.FRAMEBUFFER,Ge);const we=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,we),O.bufferData(O.PIXEL_PACK_BUFFER,Pe.byteLength,O.STREAM_READ),O.readPixels(K,ce,ee,Z,vt.convert(dt),vt.convert(ue),0);const et=k!==null?Ce.get(k).__webglFramebuffer:null;De.bindFramebuffer(O.FRAMEBUFFER,et);const Xe=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Kx(O,Xe,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,we),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,Pe),O.deleteBuffer(we),O.deleteSync(Xe),Pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(N,K=null,ce=0){N.isTexture!==!0&&(_s("WebGLRenderer: copyFramebufferToTexture function signature has changed."),K=arguments[0]||null,N=arguments[1]);const ee=Math.pow(2,-ce),Z=Math.floor(N.image.width*ee),Pe=Math.floor(N.image.height*ee),Be=K!==null?K.x:0,Ge=K!==null?K.y:0;U.setTexture2D(N,0),O.copyTexSubImage2D(O.TEXTURE_2D,ce,0,0,Be,Ge,Z,Pe),De.unbindTexture()};const vn=O.createFramebuffer(),sn=O.createFramebuffer();this.copyTextureToTexture=function(N,K,ce=null,ee=null,Z=0,Pe=null){N.isTexture!==!0&&(_s("WebGLRenderer: copyTextureToTexture function signature has changed."),ee=arguments[0]||null,N=arguments[1],K=arguments[2],Pe=arguments[3]||0,ce=null),Pe===null&&(Z!==0?(_s("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Pe=Z,Z=0):Pe=0);let Be,Ge,Ke,dt,ue,we,et,Xe,It;const bt=N.isCompressedTexture?N.mipmaps[Pe]:N.image;if(ce!==null)Be=ce.max.x-ce.min.x,Ge=ce.max.y-ce.min.y,Ke=ce.isBox3?ce.max.z-ce.min.z:1,dt=ce.min.x,ue=ce.min.y,we=ce.isBox3?ce.min.z:0;else{const qt=Math.pow(2,-Z);Be=Math.floor(bt.width*qt),Ge=Math.floor(bt.height*qt),N.isDataArrayTexture?Ke=bt.depth:N.isData3DTexture?Ke=Math.floor(bt.depth*qt):Ke=1,dt=0,ue=0,we=0}ee!==null?(et=ee.x,Xe=ee.y,It=ee.z):(et=0,Xe=0,It=0);const St=vt.convert(K.format),ot=vt.convert(K.type);let wt;K.isData3DTexture?(U.setTexture3D(K,0),wt=O.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(U.setTexture2DArray(K,0),wt=O.TEXTURE_2D_ARRAY):(U.setTexture2D(K,0),wt=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,K.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,K.unpackAlignment);const Tt=O.getParameter(O.UNPACK_ROW_LENGTH),cn=O.getParameter(O.UNPACK_IMAGE_HEIGHT),gi=O.getParameter(O.UNPACK_SKIP_PIXELS),bn=O.getParameter(O.UNPACK_SKIP_ROWS),Pn=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,bt.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,bt.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,dt),O.pixelStorei(O.UNPACK_SKIP_ROWS,ue),O.pixelStorei(O.UNPACK_SKIP_IMAGES,we);const Ht=N.isDataArrayTexture||N.isData3DTexture,Wt=K.isDataArrayTexture||K.isData3DTexture;if(N.isDepthTexture){const qt=Ce.get(N),At=Ce.get(K),Yt=Ce.get(qt.__renderTarget),Ot=Ce.get(At.__renderTarget);De.bindFramebuffer(O.READ_FRAMEBUFFER,Yt.__webglFramebuffer),De.bindFramebuffer(O.DRAW_FRAMEBUFFER,Ot.__webglFramebuffer);for(let Kn=0;Kn<Ke;Kn++)Ht&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ce.get(N).__webglTexture,Z,we+Kn),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ce.get(K).__webglTexture,Pe,It+Kn)),O.blitFramebuffer(dt,ue,Be,Ge,et,Xe,Be,Ge,O.DEPTH_BUFFER_BIT,O.NEAREST);De.bindFramebuffer(O.READ_FRAMEBUFFER,null),De.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(Z!==0||N.isRenderTargetTexture||Ce.has(N)){const qt=Ce.get(N),At=Ce.get(K);De.bindFramebuffer(O.READ_FRAMEBUFFER,vn),De.bindFramebuffer(O.DRAW_FRAMEBUFFER,sn);for(let Yt=0;Yt<Ke;Yt++)Ht?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,qt.__webglTexture,Z,we+Yt):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,qt.__webglTexture,Z),Wt?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,At.__webglTexture,Pe,It+Yt):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,At.__webglTexture,Pe),Z!==0?O.blitFramebuffer(dt,ue,Be,Ge,et,Xe,Be,Ge,O.COLOR_BUFFER_BIT,O.NEAREST):Wt?O.copyTexSubImage3D(wt,Pe,et,Xe,It+Yt,dt,ue,Be,Ge):O.copyTexSubImage2D(wt,Pe,et,Xe,dt,ue,Be,Ge);De.bindFramebuffer(O.READ_FRAMEBUFFER,null),De.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Wt?N.isDataTexture||N.isData3DTexture?O.texSubImage3D(wt,Pe,et,Xe,It,Be,Ge,Ke,St,ot,bt.data):K.isCompressedArrayTexture?O.compressedTexSubImage3D(wt,Pe,et,Xe,It,Be,Ge,Ke,St,bt.data):O.texSubImage3D(wt,Pe,et,Xe,It,Be,Ge,Ke,St,ot,bt):N.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,Pe,et,Xe,Be,Ge,St,ot,bt.data):N.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,Pe,et,Xe,bt.width,bt.height,St,bt.data):O.texSubImage2D(O.TEXTURE_2D,Pe,et,Xe,Be,Ge,St,ot,bt);O.pixelStorei(O.UNPACK_ROW_LENGTH,Tt),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,cn),O.pixelStorei(O.UNPACK_SKIP_PIXELS,gi),O.pixelStorei(O.UNPACK_SKIP_ROWS,bn),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Pn),Pe===0&&K.generateMipmaps&&O.generateMipmap(wt),De.unbindTexture()},this.copyTextureToTexture3D=function(N,K,ce=null,ee=null,Z=0){return N.isTexture!==!0&&(_s("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ce=arguments[0]||null,ee=arguments[1]||null,N=arguments[2],K=arguments[3],Z=arguments[4]||0),_s('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(N,K,ce,ee,Z)},this.initRenderTarget=function(N){Ce.get(N).__webglFramebuffer===void 0&&U.setupRenderTarget(N)},this.initTexture=function(N){N.isCubeTexture?U.setTextureCube(N,0):N.isData3DTexture?U.setTexture3D(N,0):N.isDataArrayTexture||N.isCompressedArrayTexture?U.setTexture2DArray(N,0):U.setTexture2D(N,0),De.unbindTexture()},this.resetState=function(){F=0,I=0,k=null,De.reset(),Lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return fr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=Vt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Vt._getUnpackColorSpace()}}const YT=i=>i==="back"?Math.PI:0,Qv=i=>{const e=Math.abs(i%(Math.PI*2));return e>Math.PI/2&&e<3*Math.PI/2?"back":"front"},$T=(i,e)=>{const t=Qv(i),r=YT(e);return t===e?{shouldFlip:!1,nextTurn:i,direction:i>0?1:-1}:e==="back"?{shouldFlip:!0,nextTurn:r,direction:1}:{shouldFlip:!0,nextTurn:r,direction:i>0?-1:1}},KT=(i=6)=>{const e=new Map;return{get:t=>e.get(t),set:(t,r)=>{for(e.has(t)&&e.delete(t),e.set(t,r);e.size>i;){const o=e.keys().next().value;if(o===void 0)break;e.delete(o)}},delete:t=>e.delete(t),clear:()=>e.clear(),size:()=>e.size}},m0={portrait:[1.6,2.25],landscape:[2.25,1.6]},JT={left:.27,center:.5,right:.73},wc=.018,ri=.007,mn=4,g0=1/.05,ZT=1/960,QT=2,ar=72,v0=24,Wf=.36,e_=.095,e2=.0135,lc=.036,wa=.15,_0=1024,y0={glossy:{roughness:.42,metalness:0,clearcoat:1,clearcoatRoughness:.06,foil:0,anisotropy:0},matte:{roughness:.85,metalness:0,clearcoat:0,clearcoatRoughness:.6,foil:0,anisotropy:0},holographic:{roughness:.3,metalness:0,clearcoat:1,clearcoatRoughness:.04,foil:1,anisotropy:0},metallic:{roughness:.36,metalness:.75,clearcoat:.5,clearcoatRoughness:.18,foil:0,anisotropy:.7}},gc=[0,.07,.93,1],t2=[-.95,-.28,.28,.95],x0=9,n2=`
varying vec2 vFoilUv;
varying vec3 vFoilX;
varying vec3 vFoilY;
`,i2=`
vFoilUv = uv;
vFoilX = normalize((modelViewMatrix * vec4(1.0, 0.0, 0.0, 0.0)).xyz);
vFoilY = normalize((modelViewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz);
`,r2=`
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
`,s2=`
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
`,S0={silver:{color:"#d9dce2",roughness:.16},gold:{color:"#e4b965",roughness:.2},graphite:{color:"#4d4f55",roughness:.28}},Vr=(i,e,t)=>Math.min(t,Math.max(e,i)),Sa=(i,e,t)=>i+(e-i)*t,jf=(i,e)=>{try{const t=document.createElement("canvas").getContext("2d");if(!t)return e;t.fillStyle="#000000",t.fillStyle=i;const r=t.fillStyle;if(r.startsWith("#")){const a=parseInt(r.slice(1),16);return[(a>>16&255)/255,(a>>8&255)/255,(a&255)/255]}const o=r.match(/[\d.]+/g);return!o||o.length<3?e:[Number(o[0])/255,Number(o[1])/255,Number(o[2])/255]}catch{return e}},o2=i=>.2126*i[0]+.7152*i[1]+.0722*i[2],vc=(i,e=1)=>`rgba(${Math.round(i[0]*255)}, ${Math.round(i[1]*255)}, ${Math.round(i[2]*255)}, ${e})`,t_=i=>{let e=i>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}},gh=(i,e,t,r,o,a)=>{const c=Math.max(0,Math.min(a,r/2,o/2)),u=c*.4477;i.moveTo(e+c,t),i.lineTo(e+r-c,t),i.bezierCurveTo(e+r-u,t,e+r,t+u,e+r,t+c),i.lineTo(e+r,t+o-c),i.bezierCurveTo(e+r,t+o-u,e+r-u,t+o,e+r-c,t+o),i.lineTo(e+c,t+o),i.bezierCurveTo(e+u,t+o,e,t+o-u,e,t+o-c),i.lineTo(e,t+c),i.bezierCurveTo(e,t+u,e+u,t,e+c,t)},Xf=(i,e)=>{if(!e)return Promise.resolve(null);const t=i.get(e);if(t)return t;const r=new Promise(o=>{const a=new Image;a.crossOrigin="anonymous",a.decoding="async",a.onload=()=>o(a),a.onerror=()=>{i.delete(e),o(null)},a.src=e});return i.set(e,r),r},M0=(i,e)=>{const[t,r]=m0[i]||m0.portrait,o=Sa(.03,Math.min(t,r)*.2,Vr(e,0,1)),a={width:.34,height:.07,y:r/2-.13},c=r/2-.055;return{width:t,height:r,radius:o,slot:a,ringY:c,hangY:c+e_}},a2=i=>{const{width:e,height:t,radius:r,slot:o}=i,a=new Cc;gh(a,-e/2+ri,-t/2+ri,e-ri*2,t-ri*2,Math.max(r-ri,.005));const c=new uh;gh(c,-o.width/2-ri,o.y-o.height/2-ri,o.width+ri*2,o.height+ri*2,o.height/2+ri),a.holes.push(c);const u=new Rc(a,{depth:wc,bevelEnabled:!0,bevelThickness:ri,bevelSize:ri,bevelSegments:5,curveSegments:24});u.translate(0,0,-wc/2);const d=new Uh(a,24),h=d.getAttribute("position"),p=d.getAttribute("uv");for(let v=0;v<h.count;v++)p.setXY(v,(h.getX(v)+e/2)/e,(h.getY(v)+t/2)/t);return p.needsUpdate=!0,{body:u,face:d}},E0=i=>{const e=new Cc,t=i*1.16;gh(e,-t/2+.014,-wa/2+.014,t-.028,wa-.028,.024);const r=new Rc(e,{depth:.02,bevelEnabled:!0,bevelThickness:.014,bevelSize:.014,bevelSegments:6,curveSegments:10});return r.translate(0,0,-.01),r},l2=i=>{const e=gc.length,t=new ki;t.setAttribute("position",new hi(new Float32Array(i*e*3),3)),t.setAttribute("normal",new hi(new Float32Array(i*e*3),3)),t.setAttribute("uv",new hi(new Float32Array(i*e*2),2));const r=[];for(let o=0;o<i-1;o++)for(let a=0;a<e-1;a++){const c=o*e+a;r.push(c,c+e,c+1,c+1,c+e,c+e+1)}return t.setIndex(r),t},c2=i=>{const e=new Fv;e.background=new Ft(.035,.035,.04);const t=new Da(1,1),r=[],o=(u,d,h,p=0)=>{const v=new Nh({color:new Ft(u,u,u),side:Di});r.push(v);const g=new In(t,v);g.position.set(...d),g.scale.set(h[0],h[1],1),g.lookAt(0,0,0),g.rotateZ(p),e.add(g)};o(2.6,[0,4.5,8],[9,4]),o(6,[-5.5,.5,7],[.9,14]),o(4,[5,-.5,8],[.6,14]),o(3.5,[0,-1,9],[24,.35],Math.PI/3),o(2.5,[1,2.5,9],[24,.2],Math.PI/3),o(1.4,[0,6,-6],[12,4]),o(.5,[0,-7,1],[16,6]),o(.9,[8,0,-2],[4,10]);const a=new ph(i),c=a.fromScene(e,.035);return a.dispose(),t.dispose(),r.forEach(u=>u.dispose()),c},qf=(i,e)=>{const t=new lh(i);return t.colorSpace=Xn,t.anisotropy=e,t},u2=()=>{const e=document.createElement("canvas");e.width=128,e.height=128;const t=e.getContext("2d");if(!t)return new lh(e);const r=t_(7),o=Float32Array.from({length:16384},()=>r()),a=(d,h)=>{let p=0;for(let v=-1;v<=1;v++)for(let g=-1;g<=1;g++)p+=o[(h+v+128)%128*128+(d+g+128)%128];return p/9*1.6},c=t.createImageData(128,128);for(let d=0;d<128;d++)for(let h=0;h<128;h++){const p=a((h-1+128)%128,d)-a((h+1)%128,d),v=a(h,(d-1+128)%128)-a(h,(d+1)%128),g=Math.hypot(p,v,1),y=(d*128+h)*4;c.data[y]=(p/g*.5+.5)*255,c.data[y+1]=(v/g*.5+.5)*255,c.data[y+2]=(1/g*.5+.5)*255,c.data[y+3]=255}t.putImageData(c,0,0);const u=new lh(e);return u.wrapS=Kr,u.wrapT=Kr,u.repeat.set(5,7),u},f2=()=>{const t=t_(19),r=Float32Array.from({length:16384},()=>t()),o=d=>Math.sqrt(Math.max(0,1-4*d*d)),a=(d,h)=>{const p=(d%128+128)%128,v=(h%128+128)%128,g=p/128*8,y=v/128*8,M=Math.floor(g),E=Math.floor(y),S=g-M-.5,_=y-E-.5,T=(M+E)%2===0,A=o(S)*(.55+.45*Math.cos(_*Math.PI*(T?1:.6))),C=o(_)*(.55+.45*Math.cos(S*Math.PI*(T?.6:1)));return(T?Math.max(A,C*.7):Math.max(C,A*.7))+r[v*128+p]*.08},c=new Uint8Array(16384*4);for(let d=0;d<128;d++)for(let h=0;h<128;h++){const p=(a(h-1,d)-a(h+1,d))*1.6,v=(a(h,d-1)-a(h,d+1))*1.6,g=Math.hypot(p,v,1),y=(d*128+h)*4;c[y]=(p/g*.5+.5)*255,c[y+1]=(v/g*.5+.5)*255,c[y+2]=(1/g*.5+.5)*255,c[y+3]=255}const u=new ES(c,128,128);return u.wrapS=Kr,u.wrapT=Kr,u.magFilter=Fi,u.minFilter=Wr,u.generateMipmaps=!0,u.needsUpdate=!0,u},d2=(i,e,t,r,o)=>{const a=(o==="contain"?Math.min:Math.max)(t/e.width,r/e.height),c=e.width*a,u=e.height*a;i.drawImage(e,(t-c)/2,(r-u)/2,c,u)},w0=(i,e,t,r)=>{const o=i.getContext("2d");o&&(o.fillStyle=vc(t),o.fillRect(0,0,i.width,i.height),e&&d2(o,e,i.width,i.height,r))},h2=(i,e,t)=>{const o=e?Math.max(64,Math.round(e.width/e.height*192)):384;i.width=192,i.height=o;const a=i.getContext("2d");if(!a)return o/192;if(a.fillStyle=vc(t),a.fillRect(0,0,192,o),e)return a.save(),a.translate(192,0),a.rotate(Math.PI/2),a.drawImage(e,0,0,o,192),a.restore(),o/192;const c=o2(t)>.5?[0,0,0]:[1,1,1];a.fillStyle=vc(c,.05);for(let u=0;u<o;u+=4)a.fillRect(0,u,192,1);a.fillStyle=vc(c,.2);for(let u=0;u<o;u+=14)a.fillRect(192*.075,u,2,8),a.fillRect(192*.925-2,u,2,8);return o/192},p2=()=>{const i=()=>Array.from({length:mn+1},()=>new q);return{nodes:i(),previous:i(),velocities:i(),lengths:new Float64Array(mn),impulses:new Float64Array(mn),rest:1,anchor:new q,body:{position:new q,previous:new q,velocity:new q,quaternion:new pr,previousQuaternion:new pr,angular:new q,mass:1,inverseInertia:new q(1,1,1),hang:new q},grab:null,turn:0,twist:0,twistRaw:0,calm:0}},Gt={a:new q,b:new q,c:new q,d:new q,e:new q,f:new q,g:new q,pin:new q,q:new pr,r:new pr},Oh=(i,e,t)=>(Gt.r.copy(i.quaternion).invert(),t.copy(e).applyQuaternion(Gt.r),t.set(t.x*i.inverseInertia.x,t.y*i.inverseInertia.y,t.z*i.inverseInertia.z),t.applyQuaternion(i.quaternion)),n_=(i,e)=>{const{x:t,y:r,z:o,w:a}=i;i.x+=.5*(e.x*a+e.y*o-e.z*r),i.y+=.5*(e.y*a+e.z*t-e.x*o),i.z+=.5*(e.z*a+e.x*r-e.y*t),i.w+=.5*(-e.x*t-e.y*r-e.z*o),i.normalize()},i_=(i,e,t)=>{const r=Gt.c.crossVectors(e,t);return 1/i.mass+r.dot(Oh(i,r,Gt.d))},r_=(i,e,t)=>{i.position.addScaledVector(t,1/i.mass),n_(i.quaternion,Oh(i,Gt.e.crossVectors(e,t),Gt.f))},m2=(i,e,t,r)=>{const{nodes:o,body:a}=i,c=o[e],u=e===0?0:g0,d=e===mn-1,h=Gt.g;let p=o[e+1];d&&(h.copy(a.hang).applyQuaternion(a.quaternion),p=Gt.b.copy(a.position).add(h));const v=Gt.a.subVectors(p,c),g=v.length(),y=g-i.rest;if(y<=0||g<1e-9)return;const M=v.divideScalar(g),E=d?i_(a,h,M):g0,S=(g-i.lengths[e])/t,T=(r.hold*Math.tanh(r.stiffness*y/r.hold)+r.spring*y+r.bandDamping*Math.max(0,S))*t*t-i.impulses[e];if(T<=0)return;const A=Math.min(y/(u+E),T);i.impulses[e]+=A,u&&c.addScaledVector(M,A*u),d?r_(a,h,M.multiplyScalar(-A)):p.addScaledVector(M,-A*E)},g2=(i,e,t)=>{const r=Gt.g.copy(e.local).applyQuaternion(i.quaternion),o=Gt.a.copy(t).sub(i.position).sub(r),a=o.length();if(a<1e-9)return;const c=o.divideScalar(a),u=a/i_(i,r,c);r_(i,r,c.multiplyScalar(u))},Yf=(i,e,t)=>{const{nodes:r,previous:o,velocities:a,body:c,anchor:u}=i;r[0].copy(u);for(let h=1;h<=mn;h++)r[h].copy(r[h-1]),t?r[h].x+=i.rest:r[h].y-=i.rest;c.quaternion.identity(),t&&c.quaternion.setFromAxisAngle(new q(0,0,1),Math.PI/2),c.hang.set(0,e.hangY,0);const d=Gt.a.copy(c.hang).applyQuaternion(c.quaternion);c.position.copy(r[mn]).sub(d),c.previous.copy(c.position),c.previousQuaternion.copy(c.quaternion),c.velocity.set(0,0,0),c.angular.set(0,0,0);for(let h=0;h<=mn;h++)o[h].copy(r[h]),a[h].set(0,0,0);i.lengths.fill(i.rest),i.turn=0,i.twist=0,i.twistRaw=0,i.calm=0},v2=(i,e,t)=>{i.rest=t/mn;const{width:r,height:o}=e,a=i.body,c=wc+ri*2;a.mass=1,a.inverseInertia.set(12/(o*o+c*c),12/(r*r+c*c),12/(r*r+o*o)),a.hang.set(0,e.hangY,0)},_2=(i,e,t,r)=>{const o=Math.max(1,Math.ceil(e/ZT-1e-6)),a=e/o,{nodes:c,previous:u,velocities:d,body:h}=i,p=t.breeze*(Math.sin(r*.53)*.7+Math.sin(r*1.31+1.7)*.3)*3,v=t.breeze*Math.sin(r*.37+.6)*2,g=i.grab,y=Gt.pin,M=Math.exp(-2*a),E=Math.exp(-t.linearDrag*a),S=Math.exp(-t.angularDrag*a);for(let T=0;T<o;T++){for(let w=1;w<mn;w++){const L=d[w];L.y-=t.gravity*a,L.x+=p*a,L.z+=v*a,u[w].copy(c[w]),c[w].addScaledVector(L,a)}h.previous.copy(h.position),h.previousQuaternion.copy(h.quaternion);const A=h.quaternion;if(g){const w=Gt.q.copy(g.rotation).multiply(Gt.r.copy(A).invert());w.w<0&&w.set(-w.x,-w.y,-w.z,-w.w);const L=Gt.a.set(w.x,w.y,w.z).multiplyScalar(2*t.grip);L.addScaledVector(h.angular,-6),h.angular.addScaledVector(Oh(h,L,Gt.b),a)}const C=Gt.a.set(0,1,0).applyQuaternion(A),z=Gt.b.set(-C.x*C.z,-C.y*C.z,1-C.z*C.z);if(z.lengthSq()>.001){const w=Gt.d.set(0,0,1).applyQuaternion(A),L=Math.atan2(Gt.e.crossVectors(z,w).dot(C),z.dot(w));let W=L-i.twistRaw;W>Math.PI?W-=Math.PI*2:W<-Math.PI&&(W+=Math.PI*2),i.twist+=W,i.twistRaw=L}if(!g){const w=h.angular.dot(C);h.angular.addScaledVector(C,(t.twist*(i.turn-i.twist)-t.twistDamping*w)*a)}h.velocity.y-=t.gravity*a,h.velocity.x+=p*.35*a,h.velocity.z+=v*.35*a,h.position.addScaledVector(h.velocity,a),n_(h.quaternion,Gt.f.copy(h.angular).multiplyScalar(a)),i.impulses.fill(0),g&&y.lerpVectors(g.from,g.target,(T+1)/o);for(let w=0;w<QT;w++){for(let L=0;L<mn;L++)m2(i,L,a,t);g&&g2(h,g,y)}for(let w=1;w<mn;w++){const L=d[w].subVectors(c[w],u[w]).divideScalar(a).multiplyScalar(M);L.multiplyScalar(1/(1+t.nodeAir*L.length()*a))}h.velocity.subVectors(h.position,h.previous).divideScalar(a);const F=Gt.q.copy(h.previousQuaternion).invert().premultiply(h.quaternion);h.angular.set(F.x,F.y,F.z).multiplyScalar(2/a*(F.w<0?-1:1));const I=Gt.a.set(0,0,1).applyQuaternion(h.quaternion),k=h.velocity.dot(I),b=Gt.b.copy(h.velocity).addScaledVector(I,-k);b.multiplyScalar(1/(1+t.air*b.length()*a)),h.velocity.copy(b).addScaledVector(I,k/(1+t.broadside*Math.abs(k)*a)).multiplyScalar(E),h.angular.multiplyScalar(S/(1+t.spinAir*h.angular.length()*a)),h.velocity.lengthSq()>3600&&h.velocity.setLength(60),h.angular.lengthSq()>1600&&h.angular.setLength(40),c[mn].copy(h.hang).applyQuaternion(h.quaternion).add(h.position);for(let w=0;w<mn;w++)i.lengths[w]=c[w].distanceTo(c[w+1])}g&&g.from.copy(g.target);let _=h.velocity.lengthSq()+h.angular.lengthSq()*.3;for(let T=1;T<mn;T++)_+=d[T].lengthSq()*.05;i.calm=_<2e-4?i.calm+e:0},y2=({frontImage:i,backImage:e,imageFit:t="cover",cardColor:r="#ffffff",orientation:o="portrait",finish:a="glossy",cornerRadius:c=.3,size:u=.6,anchor:d="center",strapLength:h=.5,strapImage:p,strapColor:v="#111111",strapWidth:g=.65,metal:y="silver",gravity:M=1,damping:E=.5,elasticity:S=.5,breeze:_=.5,interactive:T=!0,intro:A=!0,side:C,onSideChange:z,onWebGLError:F,className:I="",style:k})=>{const b=Qe.useRef(null),w=Qe.useRef(null),L=Qe.useRef(null);return w.current={frontImage:i,backImage:e,imageFit:t==="contain"?"contain":"cover",cardColor:r,orientation:o==="landscape"?"landscape":"portrait",finish:a,cornerRadius:c,size:u,anchor:d,strapLength:h,strapImage:p,strapColor:v,strapWidth:g,metal:y,gravity:M,damping:E,elasticity:S,breeze:_,interactive:T,intro:A,side:C,onSideChange:z,onWebGLError:F},Qe.useEffect(()=>{var W;(W=L.current)==null||W.call(L)}),Qe.useEffect(()=>{var Ge,Ke,dt;const W=b.current;if(!W)return;let H;try{H=new qT({antialias:!0,alpha:!0,powerPreference:"high-performance"})}catch{(Ke=(Ge=w.current).onWebGLError)==null||Ke.call(Ge);return}H.setClearColor(0,0),H.outputColorSpace=Xn,H.toneMapping=hv,H.toneMappingExposure=1;const j=H.domElement;j.className="lanyard-canvas",j.setAttribute("aria-hidden","true"),W.appendChild(j);const le=Math.min(8,H.capabilities.getMaxAnisotropy()),Q=new Fv,J=c2(H);Q.environment=J.texture;const V=new wi(v0,1,.1,200),oe=new Hg(16777215,1.6);oe.position.set(-2.5,4,6);const te=new Hg(16777215,.35);te.position.set(3,-1,4),Q.add(oe,te);const B=KT(6),se={front:null,back:null,strap:null},Ue=document.createElement("canvas"),ne=document.createElement("canvas"),ye=document.createElement("canvas"),Ae=qf(Ue,le),ge=qf(ne,le),he=qf(ye,le);he.wrapS=Gr,he.wrapT=Kr;const Je=u2(),ze=f2(),at={foilStrength:{value:0},foilAspect:{value:1.4},foilKey:{value:new q},foilFill:{value:new q},foilTop:{value:new q}},Se=ue=>{Object.assign(ue.uniforms,at),ue.vertexShader=ue.vertexShader.replace("#include <common>",`#include <common>
${n2}`).replace("#include <project_vertex>",`#include <project_vertex>
${i2}`),ue.fragmentShader=ue.fragmentShader.replace("#include <common>",`#include <common>
${r2}`).replace("#include <opaque_fragment>",`${s2}
#include <opaque_fragment>`)},_e=new rc({map:Ae,normalMap:Je,normalScale:new We(.06,.06)}),O=new rc({map:ge,normalMap:Je,normalScale:new We(.06,.06)});_e.onBeforeCompile=Se,O.onBeforeCompile=Se;const Ee=new rc,Te=new Xv({metalness:1}),je=new rc({map:he,normalMap:ze,normalScale:new We(.7,.7),roughness:.68,sheen:1,sheenRoughness:.42,sheenColor:new Ft(.32,.32,.34),side:Di}),De=new _o,lt=new In(void 0,Ee),Ce=new In(void 0,_e),U=new In(void 0,O),P=new In(new Ec(e_,e2,18,72),Te);P.rotation.y=Math.PI/2-.7,De.add(lt,Ce,U,P),Q.add(De);const ie=l2(ar),ve=new In(ie,je);ve.frustumCulled=!1,Q.add(ve);const Me=new _o,pe=new In(E0(Wf),Te);pe.position.y=lc+wa/2-.004;const Ye=new In(new Ec(lc,.0105,14,40),Te);Me.add(pe,Ye),Q.add(Me);const me=p2(),Le=[],mt=new q,Re=new q,$e=new kv(Le,!1,"centripetal"),rt={width:1,height:1};let Ze=M0("portrait",.3),ke={},gt=Wf,vt=2,Lt=0,Y=performance.now(),Fe=0,de=!0,xe=!0,Ve=!1,He=!1,ft=null,Bt=0;const Ct=((dt=window.matchMedia)==null?void 0:dt.call(window,"(prefers-reduced-motion: reduce)").matches)??!1,Nt=()=>{const ue=w.current,we=jf(ue.cardColor,[1,1,1]),et=_0,Xe=Math.round(_0*Ze.height/Ze.width);(Ue.width!==et||Ue.height!==Xe)&&(Ue.width=et,Ue.height=Xe,ne.width=et,ne.height=Xe,Ae.dispose(),ge.dispose()),w0(Ue,se.front,we,ue.imageFit),w0(ne,se.back||se.front,we,ue.imageFit),Ae.needsUpdate=!0,ge.needsUpdate=!0,pt()},fn=()=>{const ue=w.current;vt=h2(ye,se.strap,jf(ue.strapColor,[.07,.07,.07])),ze.repeat.set(2,2*vt),he.dispose(),he.needsUpdate=!0,pt()},dn=()=>{const ue=w.current,we=rt.width/rt.height;let et=Ze.height/Vr(ue.size,.15,.9);const Xe=Ze.width/.72;et*we<Xe&&(et=Xe/we);const It=et*we;V.aspect=we,V.position.set(0,0,et/2/Math.tan(v0*Math.PI/360)),V.lookAt(0,0,0),V.updateProjectionMatrix(),V.updateMatrixWorld(),at.foilKey.value.set(-2.5,4,6).normalize().transformDirection(V.matrixWorldInverse),at.foilFill.value.set(3,-1,4).normalize().transformDirection(V.matrixWorldInverse),at.foilTop.value.set(.5,4.5,8).normalize().transformDirection(V.matrixWorldInverse);const bt=((JT[ue.anchor]??.5)-.5)*It,St=et/2+.2,wt=et/2-et*Sa(.12,.42,Vr(ue.strapLength,0,1))+(Ze.hangY-Ze.height/2);me.anchor.set(bt,St,0),v2(me,Ze,St-wt),me.nodes[0].copy(me.anchor),me.previous[0].copy(me.anchor)},pi=()=>{const ue=w.current,we=`${ue.orientation}|${ue.cornerRadius}`;if(we!==ke.layoutKey){Ze=M0(ue.orientation,ue.cornerRadius);const wt=a2(Ze);lt.geometry.dispose(),Ce.geometry.dispose(),U.geometry.dispose(),lt.geometry=wt.body,Ce.geometry=wt.face,U.geometry=wt.face.clone(),Ce.position.z=wc/2+ri+6e-4,U.rotation.y=Math.PI,U.position.z=-.0166,P.position.set(0,Ze.ringY,0),ke.framingKey=""}const et=`${we}|${ue.size}|${ue.anchor}|${ue.strapLength}|${rt.width}|${rt.height}`;if(et!==ke.framingKey&&(dn(),Ve?we!==ke.layoutKey&&Yf(me,Ze,!1):(Yf(me,Ze,ue.intro&&!Ct),Ve=!0)),Ve&&(ue.side==="front"||ue.side==="back")){const wt=$T(me.turn,ue.side);if(wt.shouldFlip){me.turn=wt.nextTurn;const Tt=Gt.a.set(0,1,0).applyQuaternion(me.body.quaternion);me.body.angular.addScaledVector(Tt,x0*wt.direction)}}const Xe=`${ue.frontImage}|${ue.backImage}|${ue.strapImage}`;if(Xe!==ke.imageKey){const wt=++Bt;Promise.all([Xf(B,ue.frontImage),Xf(B,ue.backImage),Xf(B,ue.strapImage)]).then(([Tt,cn,gi])=>{!xe||wt!==Bt||(se.front=Tt,se.back=cn,se.strap=gi,Nt(),fn())})}const It=`${we}|${ue.cardColor}|${ue.imageFit}`;It!==ke.faceKey&&Nt(),ue.strapColor!==ke.strapColor&&fn();const bt=y0[ue.finish]||y0.glossy,St=jf(ue.cardColor,[1,1,1]);[_e,O].forEach(wt=>{wt.roughness=bt.roughness,wt.metalness=bt.metalness,wt.clearcoat=bt.clearcoat,wt.clearcoatRoughness=bt.clearcoatRoughness,wt.anisotropy=bt.anisotropy}),at.foilStrength.value=bt.foil,at.foilAspect.value=Ze.height/Ze.width,Ee.color.setRGB(St[0]*.92,St[1]*.92,St[2]*.92,Xn),Ee.roughness=Math.min(bt.roughness,.35),Ee.metalness=bt.metalness,Ee.clearcoat=1,Ee.clearcoatRoughness=.08;const ot=S0[ue.metal]||S0.silver;Te.color.set(ot.color),Te.roughness=ot.roughness,gt=Wf*Vr(ue.strapWidth,.4,2),gt!==ke.strapScale&&(pe.geometry.dispose(),pe.geometry=E0(gt)),j.style.touchAction=ue.interactive?"pan-y":"auto",ke={layoutKey:we,framingKey:et,imageKey:Xe,faceKey:It,strapColor:ue.strapColor,strapScale:gt},pt()},gn=Array.from({length:ar},()=>new q),Rn=Array.from({length:ar},()=>new q),Hn=t2.map(ue=>[Math.cos(ue),Math.sin(ue)]),Mn={tangent:new q,toCamera:new q,basis:new Zt,up:new q,across:new q,facing:new q,end:new q},Yn=()=>{const ue=me.nodes[mn],we=lc+wa+.05;let et=mn-1;for(;et>0&&me.nodes[et].distanceTo(ue)<we*1.1;)et--;const Xe=Mn.up.subVectors(me.nodes[et],ue);Xe.lengthSq()<1e-8&&Xe.set(0,1,0).applyQuaternion(me.body.quaternion),Xe.normalize(),mt.copy(ue).addScaledVector(Xe,we),Re.copy(ue).addScaledVector(Xe,lc+wa*.35),Le.length=0;for(let At=0;At<=et;At++)Le.push(me.nodes[At]);Le.push(mt,Re),$e.updateArcLengths();for(let At=0;At<ar;At++)$e.getPointAt(At/(ar-1),gn[At]);const It=$e.getLength(),bt=1-mt.distanceTo(Re)/Math.max(It,.001),St=ie.getAttribute("position"),ot=ie.getAttribute("normal"),wt=ie.getAttribute("uv"),Tt=gc.length,cn=me.rest*mn,gi=cn/(gt*vt),bn=gt/Math.pow(Math.max(1,It/Math.max(cn,.001)),.35),{tangent:Pn,toCamera:Ht,across:Wt,facing:qt}=Mn;for(let At=0;At<ar;At++){Pn.subVectors(gn[Math.min(ar-1,At+1)],gn[Math.max(0,At-1)]),Pn.lengthSq()<1e-12&&Pn.set(0,-1,0),Pn.normalize(),Ht.subVectors(V.position,gn[At]).normalize();const Yt=Rn[At].crossVectors(Ht,Pn);Yt.lengthSq()<1e-10&&Yt.copy(At>0?Rn[At-1]:Gt.a.set(1,0,0)),Yt.normalize(),At>0&&Yt.dot(Rn[At-1])<0&&Yt.negate();const Ot=-me.twist*Math.pow(Math.min(1,At/(ar-1)/bt),1.3);qt.crossVectors(Pn,Yt),Wt.copy(Yt).multiplyScalar(Math.cos(Ot)).addScaledVector(qt,Math.sin(Ot)),qt.crossVectors(Pn,Wt);const Kn=gn[At],Ua=(1-At/(ar-1))*gi;for(let Bi=0;Bi<Tt;Bi++){const bs=At*Tt+Bi,Ps=(gc[Bi]-.5)*bn,[Ns,Zr]=Hn[Bi];St.setXYZ(bs,Kn.x+Wt.x*Ps,Kn.y+Wt.y*Ps,Kn.z+Wt.z*Ps),ot.setXYZ(bs,qt.x*Ns+Wt.x*Zr,qt.y*Ns+Wt.y*Zr,qt.z*Ns+Wt.z*Zr),wt.setXY(bs,gc[Bi],Ua)}}Mn.end.copy(Wt),St.needsUpdate=!0,ot.needsUpdate=!0,wt.needsUpdate=!0,Wt.copy(Mn.end).addScaledVector(Xe,-Mn.end.dot(Xe)).normalize(),qt.crossVectors(Wt,Xe).normalize(),Mn.basis.makeBasis(Wt,Xe,qt),Me.quaternion.setFromRotationMatrix(Mn.basis),Me.position.copy(ue)},$n=()=>{De.position.copy(me.body.position),De.quaternion.copy(me.body.quaternion),Yn(),H.render(Q,V)},mi=()=>{const ue=w.current,we=40*Vr(ue.gravity,0,3),et=Math.max(we,20),Xe=Vr(ue.elasticity,0,1),It=Vr(ue.damping,0,1);return{gravity:we,hold:et*Sa(2.2,5.5,Xe),stiffness:et*10*mn,spring:et*Sa(.1,.4,Xe)*mn,bandDamping:et*Sa(.3,.08,Xe)*mn,linearDrag:.25*Math.pow(16,It),angularDrag:.5*Math.pow(12,It),air:.15,broadside:.5,spinAir:.03,nodeDrag:2,nodeAir:.2,twist:30,twistDamping:3,grip:40,gripDamping:6,breeze:Ct?0:Vr(ue.breeze,0,1)}},st=ue=>{if(Lt=0,!xe)return;const we=Math.min(1/30,Math.max(1/240,(ue-Y)/1e3));Y=ue,Fe+=we;const et=mi();_2(me,we,et,Fe);const Xe=me.body;Number.isFinite(Xe.position.x+Xe.position.y+Xe.position.z+Xe.quaternion.w)||(me.grab=null,Yf(me,Ze,!1)),$n();const It=me.calm>1.2&&!me.grab&&et.breeze===0;de&&!It&&(Lt=requestAnimationFrame(st))},pt=()=>{Lt||!de||!xe||(me.calm=0,Y=performance.now(),Lt=requestAnimationFrame(st))},Mt=new u1,ht=new We,Et=ue=>{const we=j.getBoundingClientRect();ht.set((ue.clientX-we.left)/we.width*2-1,-((ue.clientY-we.top)/we.height)*2+1),Mt.setFromCamera(ht,V)},Xt=()=>(De.updateMatrixWorld(),Mt.intersectObjects([lt,Ce,U],!1)[0]||null),rn=ue=>{j.style.cursor!==ue&&(j.style.cursor=ue)},vn=ue=>{var It,bt;const we=me.body,et=Gt.a.set(0,1,0).applyQuaternion(we.quaternion);let Xe=me.turn>0?-1:1;if(me.turn===0){const St=Gt.c.subVectors(ue,V.position).normalize();Xe=Gt.b.subVectors(ue,we.position).cross(St).dot(et)<0?-1:1}me.turn=me.turn===0?Math.PI*Xe:0,we.angular.addScaledVector(et,x0*Xe),(bt=(It=w.current).onSideChange)==null||bt.call(It,Qv(me.turn))},sn=ue=>{var et;if(!w.current.interactive||ue.button>0)return;Et(ue);const we=Xt();we&&(me.grab={local:we.point.clone().sub(me.body.position).applyQuaternion(me.body.quaternion.clone().invert()),rotation:me.body.quaternion.clone(),reach:we.distance,from:we.point.clone(),target:we.point.clone()},ft={x:ue.clientX,y:ue.clientY,time:performance.now(),point:we.point.clone()},(et=j.setPointerCapture)==null||et.call(j,ue.pointerId),rn("grabbing"),ue.preventDefault(),pt())},N=ue=>{if(w.current.interactive){if(Et(ue),me.grab){ft&&Math.hypot(ue.clientX-ft.x,ue.clientY-ft.y)>6&&(ft=null),Mt.ray.at(me.grab.reach,me.grab.target),pt();return}ue.pointerType!=="touch"&&(He=!!Xt(),rn(He?"grab":""))}},K=ue=>{var we;me.grab&&(me.grab=null,ft&&ue.type==="pointerup"&&performance.now()-ft.time<450&&vn(ft.point),ft=null,(we=j.releasePointerCapture)==null||we.call(j,ue.pointerId),rn(He&&ue.pointerType!=="touch"?"grab":""),pt())},ce=ue=>{!w.current.interactive||ue.touches.length!==1||(Et(ue.touches[0]),Xt()&&ue.preventDefault())};j.addEventListener("pointerdown",sn),j.addEventListener("pointermove",N),j.addEventListener("pointerup",K),j.addEventListener("pointercancel",K),j.addEventListener("lostpointercapture",K),j.addEventListener("touchstart",ce,{passive:!1});const ee=()=>{rt.width=Math.max(1,W.clientWidth),rt.height=Math.max(1,W.clientHeight),H.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),H.setSize(rt.width,rt.height,!1),pi(),$n()},Z=new ResizeObserver(ee);Z.observe(W);const Pe=new IntersectionObserver(([ue])=>{de=ue.isIntersecting,de&&pt()});Pe.observe(W);const Be=()=>{document.hidden||pt()};return document.addEventListener("visibilitychange",Be),L.current=pi,ee(),()=>{xe=!1,cancelAnimationFrame(Lt),L.current=null,Z.disconnect(),Pe.disconnect(),document.removeEventListener("visibilitychange",Be),j.removeEventListener("pointerdown",sn),j.removeEventListener("pointermove",N),j.removeEventListener("pointerup",K),j.removeEventListener("pointercancel",K),j.removeEventListener("lostpointercapture",K),j.removeEventListener("touchstart",ce),[lt,Ce,U,P,pe,Ye,ve].forEach(ue=>{var we;return(we=ue.geometry)==null?void 0:we.dispose()}),[_e,O,Ee,Te,je].forEach(ue=>ue.dispose()),[Ae,ge,he,Je,ze].forEach(ue=>ue.dispose()),B.clear(),J.dispose(),H.dispose(),j.parentNode&&j.parentNode.removeChild(j)}},[]),D.jsx("div",{ref:b,className:`lanyard ${I}`.trim(),style:k})},x2=i=>/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(i)?i:(i.match(/\d+[xX]\d+|[A-Z]?[a-z]+|[A-Z]|\d+/g)??[]).join("-").toLowerCase();function S2(i,e,t=[]){if(e==null)throw new Error("[lucide]: iconNode is required when icon name is used");return{name:x2(i),size:24,node:e,...t.length>0?{aliases:t}:{}}}const M2=i=>{let e="",t=!1;for(const r of i){if(r==="-"||r==="_"||r<=" "){t=e.length>0;continue}e.length===0?e+=r.toLowerCase():e+=t?r.toUpperCase():r,t=!1}return e},E2=i=>{const e=M2(i);return e.charAt(0).toUpperCase()+e.slice(1)},vh=(...i)=>{const e=new Set;for(const t of i)if(typeof t=="string")for(const r of t.split(/\s+/))r&&e.add(r);return[...e].join(" ")},mo={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};function $f(i){return i!=null}function w2(i,e={}){var g,y;const t=e.attributeNames??{},r=M=>t[M]??M,o=i.size??i.width??mo.width,a=i.size??i.height??mo.height,c=((g=i.aliases)==null?void 0:g.filter(M=>typeof M=="string"&&M.trim()!=="").map(M=>`lucide-${M}`))??[],u=[...i.name?[`lucide-${i.name}`]:[],...c],d=((y=e.className)==null?void 0:y.split(" ").filter(Boolean))??[],h=e.includeDefaultClasses===!1?vh(...d):vh("lucide",...u,...d);let p=e.strokeWidth??mo["stroke-width"];if(e.absoluteStrokeWidth){const M=Number(p)*Number(i.size??i.width??mo.width)/Number(e.size??e.width??mo.width);Number.isFinite(M)&&(p=M)}return["svg",{...Object.entries(mo).reduce((M,[E,S])=>(M[r(E)]=S,M),{}),..."color"in e&&e.color&&{[r("stroke")]:e.color},..."size"in e&&$f(e.size)&&{[r("width")]:e.size,[r("height")]:e.size},..."width"in e&&$f(e.width)&&{[r("width")]:e.width},..."height"in e&&$f(e.height)&&{[r("height")]:e.height},[r("stroke-width")]:p,...h&&{[r("class")]:h},[r("viewBox")]:`0 0 ${o} ${a}`,...e.hasA11yProp===!1?{[r("aria-hidden")]:"true"}:{},..."attributes"in e&&e.attributes},i.node.map(M=>{const[E,S,_]=M,T=e.nonScalingStroke?{[r("vector-effect")]:"non-scaling-stroke",...S}:S;return _?[E,T,_]:[E,T]})]}function T2(i,e={}){return w2(i,{...e,attributeNames:{...e.attributeNames,class:"className","stroke-width":"strokeWidth","stroke-linecap":"strokeLinecap","stroke-linejoin":"strokeLinejoin","vector-effect":"vectorEffect"}})}const C2=i=>{if(i==null||typeof i!="object")return!1;for(const e in i)if(Object.prototype.hasOwnProperty.call(i,e)&&(e.startsWith("aria-")||e==="role"||e==="title")&&i[e]!=null)return!0;return!1},A2=Qe.createContext({}),R2=()=>Qe.useContext(A2),b2=Qe.forwardRef(({color:i,size:e,width:t,height:r,strokeWidth:o,absoluteStrokeWidth:a,nonScalingStroke:c,className:u="",children:d,iconNode:h=[],icon:p={node:h,aliases:[],size:24},...v},g)=>{const{size:y=24,strokeWidth:M=2,absoluteStrokeWidth:E=!1,nonScalingStroke:S=!1,color:_="currentColor",className:T=""}=R2()??{},A=C2(v),[C,z,F=[]]=T2(p,{color:i??_,width:t??e??y,height:r??e??y,strokeWidth:o??M,absoluteStrokeWidth:a??E,nonScalingStroke:c??S,className:vh(T,u),hasA11yProp:A,attributes:v});return Qe.createElement(C,{ref:g,...z},[...F.map(([I,k])=>Qe.createElement(I,k)),...Array.isArray(d)?d:[d]])});function Cs(i,e=[],t=[]){const r=typeof i=="string"?S2(i,e,t):i,o=Qe.forwardRef(({className:a,...c},u)=>Qe.createElement(b2,{ref:u,icon:r,className:a,...c}));return r.name&&(o.displayName=E2(r.name)),o}const s_={name:"download",size:24,node:[["path",{d:"M12 15V3",key:"m9g1x1"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["path",{d:"m7 10 5 5 5-5",key:"brsn70"}]]};s_.node;const T0=Cs(s_),o_={name:"layers",size:24,node:[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",key:"zw3jo"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",key:"1wduqc"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",key:"kqbvx6"}]],aliases:["layers-3"]};o_.node;const a_=Cs(o_),l_={name:"refresh-cw",size:24,node:[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8",key:"v9h5vc"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16",key:"3uifl3"}],["path",{d:"M8 16H3v5",key:"1cv678"}]]};l_.node;const P2=Cs(l_),c_={name:"rotate-ccw",size:24,node:[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]]};c_.node;const N2=Cs(c_),u_={name:"sliders-horizontal",size:24,node:[["path",{d:"M10 5H3",key:"1qgfaw"}],["path",{d:"M12 19H3",key:"yhmn1j"}],["path",{d:"M14 3v4",key:"1sua03"}],["path",{d:"M16 17v4",key:"1q0r14"}],["path",{d:"M21 12h-9",key:"1o4lsq"}],["path",{d:"M21 19h-5",key:"1rlt1p"}],["path",{d:"M21 5h-7",key:"1oszz2"}],["path",{d:"M8 10v4",key:"tgpxqk"}],["path",{d:"M8 12H3",key:"a7s4jb"}]]};u_.node;const L2=Cs(u_),f_={name:"sparkles",size:24,node:[["path",{d:"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z",key:"1s2grr"}],["path",{d:"M20 2v4",key:"1rf3ol"}],["path",{d:"M22 4h-4",key:"gwowj6"}],["circle",{cx:"4",cy:"20",r:"2",key:"6kqj1y"}]],aliases:["stars"]};f_.node;const d_=Cs(f_),h_={name:"upload",size:24,node:[["path",{d:"M12 3v12",key:"1x0j5s"}],["path",{d:"m17 8-5-5-5 5",key:"7q97r8"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}]]};h_.node;const I2=Cs(h_);function C0(i,e,t,r){for(const o of i){if(!o.w)continue;const a=(o.x-o.px)*r,c=(o.y-o.py)*r;o.px=o.x,o.py=o.y,o.x+=a,o.y+=c+t*e*e}}function A0(i,e,t){for(let r=0;r<t;r++)for(const[o,a,c]of e){const u=i[o],d=i[a],h=u.w+d.w;if(!h)continue;const p=d.x-u.x,v=d.y-u.y,g=Math.hypot(p,v)||1e-6,y=(g-c)/(g*h);u.x+=p*y*u.w,u.y+=v*y*u.w,d.x-=p*y*d.w,d.y-=v*y*d.w}}function D2(i,e,t,r){i.v+=(-(i.a-e)*18-i.v*3.2+r)*t,i.a+=i.v*t}function U2(i,e){return Math.atan2(e.x-i.x,e.y-i.y)}const _h='"Oswald", "Bebas Neue", "Plus Jakarta Sans", "Arial Narrow", Impact, sans-serif',F2='"Segoe Script", "Brush Script MT", "Snell Roundhand", cursive',R0={silver:["#f4efe4","#b9b0a0","#8f8778","#ece6da"],gold:["#fae7b5","#cfa14b","#9d7427","#f5dca0"],graphite:["#787c85","#4c5059","#31343b","#676b75"]},b0={silver:"linear-gradient(90deg, #f4efe4, #a8a090 50%, #ece6da)",gold:"linear-gradient(90deg, #fae7b5, #b88a35 50%, #f5dca0)",graphite:"linear-gradient(90deg, #747882, #383b42 50%, #646872)"};function P0(i,e,t,r,o,a){if(typeof i.roundRect=="function"){i.roundRect(e,t,r,o,a);return}const c=Array.isArray(a)?a[0]||0:a||0,u=Math.max(0,Math.min(c,r/2,o/2));i.moveTo(e+u,t),i.lineTo(e+r-u,t),i.quadraticCurveTo(e+r,t,e+r,t+u),i.lineTo(e+r,t+o-u),i.quadraticCurveTo(e+r,t+o,e+r-u,t+o),i.lineTo(e+u,t+o),i.quadraticCurveTo(e,t+o,e,t+o-u),i.lineTo(e,t+u),i.quadraticCurveTo(e,t,e+u,t),i.closePath()}function O2(i,e,t,r){i.save(),i.translate(e,t),i.lineWidth=Math.max(.8,r*.018);for(const o of[1,.9,.62,.26])i.beginPath(),i.arc(0,0,r*o,0,Math.PI*2),i.stroke();for(let o=0;o<16;o++)i.save(),i.rotate(o/16*Math.PI*2),i.beginPath(),i.ellipse(0,-r*.76,r*.07,r*.13,0,0,Math.PI*2),i.stroke(),i.rotate(Math.PI/16),i.beginPath(),i.arc(0,-r*.95,r*.018,0,Math.PI*2),i.fill(),i.restore();for(let o=0;o<8;o++)i.save(),i.rotate(o/8*Math.PI*2),i.beginPath(),i.moveTo(0,-r*.26),i.bezierCurveTo(r*.12,-r*.4,r*.1,-r*.52,0,-r*.6),i.bezierCurveTo(-r*.1,-r*.52,-r*.12,-r*.4,0,-r*.26),i.stroke(),i.restore();i.beginPath(),i.arc(0,0,r*.07,0,Math.PI*2),i.fill(),i.restore()}function N0(i,e,t,r){var c;const o=document.createElement("canvas");o.width=Math.max(1,Math.round(e*t)),o.height=Math.max(1,Math.round(i*t));const a=o.getContext("2d");if(!a)return o;if((c=a.setTransform)==null||c.call(a,0,t,-t,0,o.width,0),a.fillStyle=r.color,a.fillRect(0,0,i,e),!r.plain&&r.strapImg&&r.strapImg.width&&r.strapImg.height){const u=Math.max(e*1.5,r.strapImg.width/r.strapImg.height*e);a.save(),a.beginPath(),a.rect(0,0,i,e),a.clip();for(let d=0;d<i+u;d+=u)a.drawImage(r.strapImg,d,0,u,e);a.restore()}else if(!r.plain){a.strokeStyle=a.fillStyle=r.ink,a.save(),a.beginPath(),a.rect(0,0,i,e),a.clip(),a.textBaseline="middle";const u="400 "+Math.round(e*.5)+"px "+F2,d="700 "+Math.round(e*.36)+"px "+_h;a.font=u;const h=a.measureText(r.text).width;a.font=d;const p=a.measureText(r.label).width,v=e*.6;let g=e*.4,y=1;for(;g<i;)a.globalAlpha=.55,O2(a,g+e*1.3,e*(.5+y*.28),e*1.35),g+=e*2.8,a.globalAlpha=.95,a.font=u,a.fillText(r.text,g,e*.52),g+=h+v,r.label&&(a.font=d,a.fillText("-  "+r.label+"  -",g,e*.53),g+=p+a.measureText("-    -").width+v),y=-y;a.restore()}return a.strokeStyle=r.ink,a.globalAlpha=.32,a.lineWidth=1,a.beginPath(),a.moveTo(0,1.5),a.lineTo(i,1.5),a.moveTo(0,e-1.5),a.lineTo(i,e-1.5),a.stroke(),o}function k2(){const[i,e]=Qe.useState(!1);return Qe.useEffect(()=>{var o;if(typeof window>"u"||typeof window.matchMedia!="function")return;const t=window.matchMedia("(prefers-reduced-motion: reduce)");e(t.matches);const r=a=>e(a.matches);return(o=t.addEventListener)==null||o.call(t,"change",r),()=>{var a;return(a=t.removeEventListener)==null?void 0:a.call(t,"change",r)}},[]),i}function _a({className:i="",style:e}){const t=Array.from({length:16},(r,o)=>o*22.5);return D.jsxs("svg",{viewBox:"-100 -100 200 200",fill:"none",stroke:"currentColor",strokeWidth:1.4,className:i,style:e,"aria-hidden":"true",children:[D.jsx("circle",{r:96}),D.jsx("circle",{r:86}),D.jsx("circle",{r:60}),D.jsx("circle",{r:25}),t.map(r=>D.jsx("ellipse",{cx:0,cy:-73,rx:6.5,ry:12,transform:"rotate("+r+")"},r)),t.map(r=>D.jsx("circle",{cx:0,cy:-91,r:1.8,fill:"currentColor",transform:"rotate("+(r+11.25)+")"},"d"+r)),t.slice(0,8).map((r,o)=>D.jsx("path",{d:"M0 -25 C 12 -38, 10 -50, 0 -58 C -10 -50, -12 -38, 0 -25",transform:"rotate("+o*45+")"},"p"+o)),D.jsx("circle",{r:6,fill:"currentColor"})]})}function L0({className:i="",style:e}){return D.jsx("svg",{viewBox:"0 0 20 200",fill:"none",stroke:"currentColor",strokeWidth:1.4,className:i,style:e,"aria-hidden":"true",children:D.jsx("path",{d:"M10 4 L10 196 M3 18 L10 4 L17 18 M4 182 L10 170 L16 182 M4 194 L10 182 L16 194"})})}function B2({front:i,back:e,title:t="The Future Is Handmade",subtitle:r="Design Week · Vol. 2 · 2026",name:o="Alex Morgan",role:a="Documentation",strapText:c="the future is handmade",strapLabel:u="DESIGN WEEK 2026",strapColor:d="#141312",strapImage:h,inkColor:p="#b59a6c",cardColor:v="#e8dfcc",metal:g="silver",cornerRadius:y=.12,aspectRatio:M=1.5,flipButton:E=!0,cardWidth:S=240,height:_="100%",side:T,onSideChange:A,className:C=""}){const z=Qe.useRef(null),F=Qe.useRef(null),I=Qe.useRef(null),k=Qe.useRef(null),b=k2(),w=Qe.useRef(()=>{}),L=Qe.useRef(()=>{}),W=Qe.useRef(A);W.current=A;const[H,j]=Qe.useState(T==="back"),le=Qe.useRef(H);le.current=H;const[Q,J]=Qe.useState(null);Qe.useEffect(()=>{if(!h){J(null);return}let at=!1;const Se=new Image;return Se.crossOrigin="anonymous",Se.decoding="async",Se.onload=()=>{at||J(Se)},Se.onerror=()=>{at||J(null)},Se.src=h,()=>{at=!0}},[h]),Qe.useEffect(()=>{if(T==="front"||T==="back"){const at=T==="back";j(at),L.current(at)}},[T]);const V=S,oe=Math.round(S*M),te=Math.max(7,Math.round(V*.036)),B=Math.round(V*.1),se=Math.round(Math.max(6,Math.min(V*.16,V*(.025+y*.25)))),Ue=Qe.useRef({strapText:c,strapLabel:u,strapColor:d,inkColor:p,metal:g,strapImg:Q});Ue.current={strapText:c,strapLabel:u,strapColor:d,inkColor:p,metal:g,strapImg:Q};const ne=[c,u,d,p,g,h||""].join("|");Qe.useEffect(()=>{const at=z.current,Se=F.current,_e=I.current,O=k.current,Ee=Se==null?void 0:Se.getContext("2d");if(!at||!Se||!_e||!O||!Ee)return;const Te=Math.max(16,Math.round(V*.11)),je=Te*2.1,De=te*2+B+oe*.55,lt=14;let Ce=[],U=[],P=[],ie=[],ve=[],Me=0,pe=0,Ye=0,me=1,Le=1,mt=1,Re=1,$e=null,rt=null;const Ze={a:0,v:0};let ke=le.current?Math.PI:0;Ze.a=ke,L.current=st=>{ke=st?Math.PI:0};const gt=(st,pt,Mt)=>(Ce.push({x:st,y:pt,px:st,py:pt,w:Mt}),Ce.length-1),vt=(st,pt,Mt,ht)=>{const Et=Ce[st],Xt=Ce[pt],rn=Math.hypot(Xt.x-Et.x,Xt.y-Et.y)*ht/Mt,vn=[st];for(let sn=1;sn<Mt;sn++)vn.push(gt(Et.x+(Xt.x-Et.x)*sn/Mt,Et.y+(Xt.y-Et.y)*sn/Mt,1));vn.push(pt);for(let sn=0;sn<Mt;sn++)U.push([vn[sn],vn[sn+1],rn]);return{ids:vn,rest:rn}},Lt=()=>{const st=Ue.current,pt={color:st.strapColor,ink:st.inkColor,text:st.strapText,label:st.strapLabel,strapImg:st.strapImg};$e=N0(me*lt+4,Te,Le,pt),rt=N0(je+4,Te*.8,Le,{...pt,plain:!0})},Y=()=>{Le=Math.min(window.devicePixelRatio||1,2),mt=Math.max(1,at.clientWidth),Re=Math.max(1,at.clientHeight),Se.width=Math.round(mt*Le),Se.height=Math.round(Re*Le),Ce=[],U=[];const st=mt/2,pt=Math.min(mt*.16,V*.56),Mt=-Te*2,ht=Math.max(Re*.15,Math.min(Re*.34,Re-(je+te*2+B+oe)-96)),Et=gt(st-pt,Mt,0);Me=gt(st,ht,1.4);const Xt=vt(Et,Me,lt,1.03),rn=gt(st+pt,Mt,0),vn=vt(rn,Me,lt,1.03);pe=gt(st,ht+je,.8);const sn=vt(Me,pe,3,1);if(Ye=gt(st,ht+je+De,.25),U.push([pe,Ye,De]),P=Xt.ids,ie=vn.ids,ve=sn.ids,me=Xt.rest,Lt(),b)for(let N=0;N<900;N++)C0(Ce,Fe,de,.98),A0(Ce,U,xe);else Ce[Ye].x+=V*.55,Ce[Ye].px=Ce[Ye].x-2,Ze.v=5},Fe=1/120,de=2400,xe=18,Ve=(st,pt,Mt,ht)=>{var Xt;const Et=pt.width;for(let rn=0;rn<st.length-1;rn++){const vn=Ce[st[rn]],sn=Ce[st[rn+1]],N=(sn.x-vn.x)*Le,K=(sn.y-vn.y)*Le,ce=Math.hypot(N,K)||1e-6,ee=N/ce,Z=K/ce,Pe=Z,Be=-ee,Ge=rn*Mt*Le,Ke=Mt*Le,dt=ce/Ke;(Xt=Ee.setTransform)==null||Xt.call(Ee,Pe,Be,ee*dt,Z*dt,vn.x*Le-Pe*Et/2-ee*dt*Ge,vn.y*Le-Be*Et/2-Z*dt*Ge);const ue=Math.min(Ke+1.5,pt.height-Ge);ue>0&&Ee.drawImage(pt,0,Ge,Et,ue,0,Ge,Et,ue);const we=.22*(1-Math.max(0,Pe*ht));Ee.fillStyle="rgba(0,0,0,"+we.toFixed(3)+")",Ee.fillRect(0,Ge,Et,Ke+1)}},He=(st,pt,Mt,ht)=>{const Et=R0[Ue.current.metal]||R0.silver,Xt=Ee.createLinearGradient(st,pt,Mt,ht);return Xt.addColorStop(0,Et[0]),Xt.addColorStop(.45,Et[1]),Xt.addColorStop(.55,Et[2]),Xt.addColorStop(1,Et[3]),Xt},ft=()=>{var Et,Xt,rn;if((Et=Ee.setTransform)==null||Et.call(Ee,1,0,0,1,0,0),Ee.clearRect(0,0,Se.width,Se.height),!$e||!rt)return;Ee.imageSmoothingEnabled=!0,Ve(P,$e,me,-1),Ve(ie,$e,me,1),Ve(ve,rt,je*1/3,0);const st=Ce[Me],pt=Ce[pe],Mt=Math.atan2(pt.x-st.x,pt.y-st.y),ht=Te/20;(Xt=Ee.setTransform)==null||Xt.call(Ee,Le,0,0,Le,st.x*Le,st.y*Le),Ee.rotate(-Mt),Ee.shadowColor="rgba(0,0,0,0.35)",Ee.shadowBlur=6*Le,Ee.shadowOffsetY=2*Le,Ee.fillStyle=He(-16*ht,0,16*ht,0),Ee.beginPath(),P0(Ee,-15*ht,-14*ht,30*ht,17*ht,3*ht),Ee.fill(),Ee.beginPath(),P0(Ee,-11*ht,1*ht,22*ht,15*ht,[2*ht,2*ht,6*ht,6*ht]),Ee.fill(),Ee.shadowColor="transparent",Ee.fillStyle="rgba(40,36,30,0.55)",Ee.fillRect(-10*ht,-9*ht,20*ht,2.2*ht),Ee.fillRect(-5*ht,6*ht,10*ht,3*ht),Ee.strokeStyle="rgba(255,255,255,0.6)",Ee.lineWidth=.8*ht,Ee.beginPath(),Ee.moveTo(-13*ht,-12.5*ht),Ee.lineTo(13*ht,-12.5*ht),Ee.stroke(),(rn=Ee.setTransform)==null||rn.call(Ee,Le,0,0,Le,pt.x*Le,(pt.y+te*.8)*Le),Ee.lineWidth=Math.max(2.5,te*.38),Ee.strokeStyle=He(-te,-te,te,te),Ee.beginPath(),Ee.arc(0,0,te,0,Math.PI*2),Ee.stroke()},Bt=()=>{const st=Ce[pe],pt=Ce[Ye],Mt=U2(st,pt);_e.style.transform="translate3d("+(st.x-V/2).toFixed(2)+"px,"+(st.y+te).toFixed(2)+"px,0) rotate("+(-Mt).toFixed(4)+"rad)",O.style.transform="perspective(1100px) rotateY("+Ze.a.toFixed(4)+"rad)";const ht=1-Math.abs(Math.cos(Ze.a));O.style.setProperty("--lyd-dim",(ht*.5).toFixed(3)),O.style.setProperty("--lyd-shine",(50+Math.sin(Ze.a)*70+Mt*90).toFixed(1)+"%")};let Ct=null;const Nt=st=>{const pt=at.getBoundingClientRect();return[st.clientX-pt.left,st.clientY-pt.top]},fn=()=>{var pt;ke=ke===0?Math.PI:0;const st=ke!==0;j(st),(pt=W.current)==null||pt.call(W,st?"back":"front")};w.current=fn;const dn=st=>{var Et;if(st.button>0)return;const[pt,Mt]=Nt(st),ht=Ce[pe];Ct={id:st.pointerId,ox:ht.x-pt,oy:ht.y-Mt,tx:ht.x,ty:ht.y,sx:pt,sy:Mt,moved:!1},Ce[pe].w=0,(Et=_e.setPointerCapture)==null||Et.call(_e,st.pointerId),_e.style.cursor="grabbing"},pi=st=>{if(!Ct||st.pointerId!==Ct.id)return;const[pt,Mt]=Nt(st);Ct.tx=pt+Ct.ox,Ct.ty=Mt+Ct.oy,Math.hypot(pt-Ct.sx,Mt-Ct.sy)>5&&(Ct.moved=!0)},gn=st=>{!Ct||st.pointerId!==Ct.id||(Ct.moved||fn(),Ct=null,Ce[pe].w=.8,_e.style.cursor="grab")};_e.addEventListener("pointerdown",dn),_e.addEventListener("pointermove",pi),_e.addEventListener("pointerup",gn),_e.addEventListener("pointercancel",gn);let Rn=0,Hn=0,Mn=performance.now(),Yn=0;const $n=st=>{Hn+=Math.min(.05,(st-Mn)/1e3),Mn=st;let pt=0;for(;Hn>=Fe&&pt<8;){if(Hn-=Fe,pt++,Yn+=Fe,Ct){const Et=Ce[pe];Et.px=Et.x,Et.py=Et.y,Et.x+=(Ct.tx-Et.x)*.35,Et.y+=(Ct.ty-Et.y)*.35}const Mt=Ce[Ye];!b&&!Ct&&(Mt.x+=(22*Math.sin(Yn*.7)+12*Math.sin(Yn*1.9))*Fe*Fe),C0(Ce,Fe,de,.992),A0(Ce,U,xe);const ht=(Mt.x-Mt.px)/Fe;D2(Ze,ke,Fe,ht*.03+(b?0:.6*Math.sin(Yn*.5)))}ft(),Bt(),Rn=requestAnimationFrame($n)};Y(),ft(),Bt(),Rn=requestAnimationFrame($n);let mi=null;return typeof ResizeObserver=="function"&&(mi=new ResizeObserver(()=>{Math.abs(at.clientWidth-mt)<1&&Math.abs(at.clientHeight-Re)<1||(Y(),ft(),Bt())}),mi.observe(at)),()=>{cancelAnimationFrame(Rn),mi==null||mi.disconnect(),_e.removeEventListener("pointerdown",dn),_e.removeEventListener("pointermove",pi),_e.removeEventListener("pointerup",gn),_e.removeEventListener("pointercancel",gn)}},[b,V,oe,te,B,ne,Q]);const ye={position:"absolute",inset:0,borderRadius:se,overflow:"hidden",backfaceVisibility:"hidden",WebkitBackfaceVisibility:"hidden",boxShadow:"0 22px 46px -14px rgba(24, 24, 27, 0.28), 0 4px 12px rgba(24, 24, 27, 0.12)"},Ae=D.jsx("div",{"aria-hidden":"true",style:{position:"absolute",inset:0,pointerEvents:"none",background:"linear-gradient(105deg, transparent 35%, rgba(255,255,255,0.28) 50%, transparent 65%) var(--lyd-shine, 50%) 0 / 250% 100% no-repeat, rgba(0,0,0,var(--lyd-dim, 0))"}}),ge=D.jsx("div",{"aria-hidden":"true",style:{position:"absolute",top:V*.048,left:"50%",width:V*.21,height:V*.036,transform:"translateX(-50%)",borderRadius:999,background:"rgba(0,0,0,0.42)",boxShadow:"inset 0 1px 2px rgba(0,0,0,0.65), 0 1px 0 rgba(255,255,255,0.22)"}}),he=V/240,Je=D.jsxs("div",{className:"lanyard-badge-default-face",style:{background:v,color:p},children:[D.jsx(_a,{className:"lanyard-badge-abs",style:{width:300*he,right:-130*he,top:100*he,maxWidth:"none"}}),D.jsx(_a,{className:"lanyard-badge-abs",style:{width:210*he,left:-40*he,bottom:-70*he,maxWidth:"none",opacity:.8}}),D.jsx(L0,{className:"lanyard-badge-abs",style:{width:14*he,height:250*he,left:26*he,top:110*he,transform:"rotate(-14deg)",maxWidth:"none"}}),D.jsxs("div",{className:"lanyard-badge-abs",style:{left:22*he,top:34*he,right:22*he},children:[D.jsx("div",{style:{fontFamily:_h,fontWeight:700,fontSize:25*he,lineHeight:1,textTransform:"uppercase",letterSpacing:"0.01em"},children:t}),D.jsx("div",{style:{fontSize:6.5*he,marginTop:6*he,letterSpacing:"0.18em",textTransform:"uppercase",opacity:.85},children:r})]})]}),ze=D.jsxs("div",{className:"lanyard-badge-default-face",style:{background:v},children:[D.jsx(_a,{className:"lanyard-badge-abs",style:{width:150*he,right:-30*he,top:30*he,color:p,opacity:.6,maxWidth:"none"}}),D.jsxs("div",{className:"lanyard-badge-abs",style:{left:22*he,top:70*he,color:d},children:[D.jsx(_a,{style:{width:26*he,color:p}}),D.jsx("div",{style:{width:16*he,height:2*he,background:d,margin:14*he+"px 0 "+8*he+"px"}}),D.jsx("div",{style:{fontFamily:_h,fontWeight:700,fontSize:17*he,lineHeight:1.05,textTransform:"uppercase"},children:o}),D.jsx("div",{style:{fontSize:7*he,marginTop:3*he,letterSpacing:"0.14em",textTransform:"uppercase",opacity:.7},children:a})]}),D.jsxs("div",{className:"lanyard-badge-abs",style:{left:0,right:0,bottom:0,height:"44%",background:d,borderTopLeftRadius:40*he,color:v,overflow:"hidden"},children:[D.jsx(_a,{className:"lanyard-badge-abs",style:{width:230*he,left:-20*he,top:-40*he,opacity:.85,maxWidth:"none"}}),D.jsx(L0,{className:"lanyard-badge-abs",style:{width:12*he,height:220*he,left:150*he,top:-40*he,transform:"rotate(62deg)",maxWidth:"none"}})]})]});return D.jsxs("section",{ref:z,className:`lanyard-badge-root ${C}`.trim(),style:{height:_},"aria-label":"Buckle Lanyard Badge interactive preview",children:[D.jsx("canvas",{ref:F,"aria-hidden":"true",className:"lanyard-badge-canvas"}),D.jsxs("div",{ref:I,role:"button",tabIndex:0,"aria-label":"Badge. Drag to swing, press to flip.",onKeyDown:at=>{(at.key==="Enter"||at.key===" ")&&(at.preventDefault(),w.current())},"aria-pressed":H,className:"lanyard-badge-card",style:{width:V,height:oe+te+B,transformOrigin:"50% 0",cursor:"grab",touchAction:"none",willChange:"transform"},children:[D.jsx("div",{"aria-hidden":"true",style:{position:"absolute",left:"50%",top:0,width:V*.08,height:B+V*.052,transform:"translateX(-50%)",borderRadius:V*.02,background:b0[g]||b0.silver,boxShadow:"0 2px 5px rgba(0,0,0,0.45)",zIndex:2}}),D.jsxs("div",{ref:k,style:{position:"absolute",left:0,right:0,top:te+B*.6,height:oe,transformStyle:"preserve-3d"},children:[D.jsxs("div",{style:ye,children:[i??Je,ge,Ae]}),D.jsxs("div",{style:{...ye,transform:"rotateY(180deg)"},children:[e??ze,ge,Ae]})]})]}),E&&D.jsxs("button",{type:"button",onClick:()=>w.current(),"aria-pressed":H,className:"lanyard-badge-flip-btn",children:[D.jsx(P2,{size:14,strokeWidth:2,"aria-hidden":"true",className:"lanyard-badge-flip-icon",style:{transform:H?"scaleX(-1)":"none"}}),D.jsx("span",{children:H?"Show front":"Show back"})]})]})}const Yr=(i,e,t)=>Math.min(t,Math.max(e,i)),wo=(i,e,t)=>i+(e-i)*t,z2=(i,e,t,r,o)=>{const a=new Float32Array(r*o),c=e/r,u=t/o,d=new Uint32Array(256);for(let h=0;h<o;h++){const p=Math.floor(h*u),v=Math.min(t,Math.ceil((h+1)*u));for(let g=0;g<r;g++){const y=Math.floor(g*c),M=Math.min(e,Math.ceil((g+1)*c));d.fill(0);let E=0;for(let A=p;A<v;A++){const C=A*e;for(let z=y;z<M;z++){const F=Math.round(Yr(i[C+z],0,255));d[F]++,E++}}if(E===0){a[h*r+g]=240;continue}const S=Math.floor(E*.6);let _=0,T=240;for(let A=0;A<256;A++)if(_+=d[A],_>=S){T=A;break}a[h*r+g]=Math.max(T,90)}}return a},V2=(i,e,t,r,o)=>{const a=Yr(r*e-.5,0,e-1),c=Yr(o*t-.5,0,t-1),u=Math.floor(a),d=Math.floor(c),h=Math.min(e-1,u+1),p=Math.min(t-1,d+1),v=a-u,g=c-d,y=wo(i[d*e+u],i[d*e+h],v),M=wo(i[p*e+u],i[p*e+h],v);return wo(y,M,g)},H2=(i,e,t)=>{const r=new Uint8ClampedArray(i);for(let o=0;o<t;o++){const a=o*e;for(let c=0;c<e;c++){const u=a+c;if(i[u]<=24)continue;let d=0;for(let h=-1;h<=1;h++){const p=o+h;if(p<0||p>=t)continue;const v=p*e;for(let g=-1;g<=1;g++){if(g===0&&h===0)continue;const y=c+g;y<0||y>=e||i[v+y]>24&&d++}}d<2&&(r[u]=0)}}return r},G2=(i,e,t,r)=>{if(r<=0)return i;const o=r>=1.5?2:1,a=Yr(r,0,2),c=new Uint8ClampedArray(i.length);for(let u=0;u<t;u++){const d=u*e;for(let h=0;h<e;h++){let p=i[d+h];for(let v=-o;v<=o;v++){const g=u+v;if(g<0||g>=t)continue;const y=g*e;for(let M=-o;M<=o;M++){const E=h+M;if(E<0||E>=e)continue;const S=Math.hypot(M,v);if(S===0||S>o+.25)continue;const _=Yr(1-(S-.5)/(a+.65),0,1),T=Math.round(i[y+E]*_);T>p&&(p=T)}}c[d+h]=p}}return c},W2=(i,e,t)=>{let r=0,o=0,a=0;for(let _=0;_<t;_++){const T=_*e;for(let A=0;A<e;A++){const C=i[(T+A)*4+3];if(C>32){const z=C/255;r+=z,o+=z*A,a+=z*_}}}if(r<20)return 0;const c=o/r,u=a/r;let d=0,h=0,p=0;for(let _=0;_<t;_++){const T=_-u,A=_*e;for(let C=0;C<e;C++){const z=i[(A+C)*4+3];if(z>32){const F=z/255,I=C-c;d+=F*I*I,h+=F*T*T,p+=F*I*T}}}const v=d-h,g=Math.hypot(v,2*p),y=(d+h+g)/2,M=Math.max(1e-6,(d+h-g)/2);if(y/M<1.8||d<=h)return 0;const S=.5*Math.atan2(2*p,v)*180/Math.PI;return Math.abs(S)>28?0:S},p_=(i,e,t,r=10)=>{let o=e,a=t,c=-1,u=-1;for(let p=0;p<t;p++){const v=p*e;for(let g=0;g<e;g++)i[(v+g)*4+3]>24&&(g<o&&(o=g),p<a&&(a=p),g>c&&(c=g),p>u&&(u=p))}const d=c>=o&&u>=a,h=d?{x:Math.max(0,o-r),y:Math.max(0,a-r),width:Math.min(e,c+r+1)-Math.max(0,o-r),height:Math.min(t,u+r+1)-Math.max(0,a-r)}:{x:0,y:0,width:e,height:t};return{hasInk:d,crop:h}},j2=(i,e={})=>{const{width:t,height:r,data:o}=i,a=Yr(e.sensitivity??.62,0,1),c=Yr(e.boldness??.9,0,2),u=e.inkColor||[16,16,16],d=e.padding??8,h=t*r,p=new Float32Array(h);for(let I=0;I<h;I++){const k=I*4;o[k+3]<20?p[I]=255:p[I]=.299*o[k]+.587*o[k+1]+.114*o[k+2]}const v=Math.max(4,Math.min(16,Math.round(t/16))),g=Math.max(4,Math.min(16,Math.round(r/16))),y=z2(p,t,r,v,g),M=wo(68,22,a),E=M+wo(38,18,a),S=wo(155,212,a),_=new Uint8ClampedArray(h);for(let I=0;I<r;I++){const k=(I+.5)/r,b=I*t;for(let w=0;w<t;w++){const L=b+w,W=L*4,H=o[W+3];if(H<20)continue;const j=p[L];if(j>S)continue;const Q=V2(y,v,g,(w+.5)/t,k)-j;if(Q>M){const J=Yr((Q-M)/Math.max(1,E-M),0,1),V=J*J*(3-2*J),oe=Math.pow(V,.58);_[L]=Math.round(oe*H)}}}const T=H2(_,t,r),A=G2(T,t,r,c),C=new Uint8ClampedArray(h*4);for(let I=0;I<h;I++){const k=A[I];if(k>0){const b=I*4;C[b]=u[0],C[b+1]=u[1],C[b+2]=u[2],C[b+3]=k}}const{hasInk:z,crop:F}=p_(C,t,r,d);return{width:t,height:r,data:C,crop:F,hasInk:z}},X2=i=>new Promise(e=>{const t=new Image;t.crossOrigin="anonymous",t.onload=()=>e(t),t.onerror=()=>e(null),t.src=i}),q2=async(i,e={})=>{if(!i||typeof document>"u")return null;const{removeBg:t=!0,sensitivity:r=.62,boldness:o=.9,autoStraighten:a=!0}=e;if(!t)return i;const c=await X2(i);if(!c||!c.width||!c.height)return i;const d=Math.min(1,960/Math.max(c.width,c.height)),h=Math.max(1,Math.round(c.width*d)),p=Math.max(1,Math.round(c.height*d)),v=document.createElement("canvas");v.width=h,v.height=p;const g=v.getContext("2d");if(!g)return i;g.drawImage(c,0,0,h,p);const y=g.getImageData(0,0,h,p),M=j2(y,{sensitivity:r,boldness:o});if(!M.hasInk)return i;const E=g.createImageData(h,p);E.data.set(M.data),g.putImageData(E,0,0);const S=document.createElement("canvas");S.width=Math.max(1,M.crop.width),S.height=Math.max(1,M.crop.height);const _=S.getContext("2d");if(!_)return v.toDataURL("image/png");if(_.drawImage(v,M.crop.x,M.crop.y,M.crop.width,M.crop.height,0,0,S.width,S.height),!a)return S.toDataURL("image/png");const T=_.getImageData(0,0,S.width,S.height),A=W2(T.data,S.width,S.height);if(Math.abs(A)<1.5)return S.toDataURL("image/png");const C=-A*Math.PI/180,z=Math.abs(Math.cos(C)),F=Math.abs(Math.sin(C)),I=Math.ceil(S.width*z+S.height*F)+16,k=Math.ceil(S.width*F+S.height*z)+16,b=document.createElement("canvas");b.width=I,b.height=k;const w=b.getContext("2d");if(!w)return S.toDataURL("image/png");w.translate(I/2,k/2),w.rotate(C),w.drawImage(S,-S.width/2,-S.height/2);const L=w.getImageData(0,0,I,k),W=p_(L.data,I,k,8);if(!W.hasInk)return S.toDataURL("image/png");const H=document.createElement("canvas");H.width=Math.max(1,W.crop.width),H.height=Math.max(1,W.crop.height);const j=H.getContext("2d");return j?(j.drawImage(b,W.crop.x,W.crop.y,W.crop.width,W.crop.height,0,0,H.width,H.height),H.toDataURL("image/png")):b.toDataURL("image/png")},Y2=({title:i="Capture signature",onCapture:e,onClose:t})=>{const r=Qe.useRef(null),o=Qe.useRef(null),[a,c]=Qe.useState(""),[u,d]=Qe.useState(!1);Qe.useEffect(()=>{let p=!0;return(async()=>{var g;if(typeof navigator>"u"||!((g=navigator.mediaDevices)!=null&&g.getUserMedia)){c("Camera is not available on this device or browser. You can upload a photo instead.");return}try{const y=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:"environment"},width:{ideal:1280},height:{ideal:720}},audio:!1});if(!p){y.getTracks().forEach(M=>M.stop());return}o.current=y,r.current&&(r.current.srcObject=y,await r.current.play().catch(()=>{})),d(!0)}catch{p&&c("Could not access camera. Please allow camera permission or upload a photo instead.")}})(),()=>{var g;p=!1,(g=o.current)==null||g.getTracks().forEach(y=>y.stop()),o.current=null}},[]);const h=()=>{const p=r.current;if(!p||!p.videoWidth||!p.videoHeight)return;const v=p.videoWidth,g=p.videoHeight,y=Math.round(v*.8),M=Math.round(g*.44),E=Math.round((v-y)/2),S=Math.round((g-M)/2),_=document.createElement("canvas");_.width=y,_.height=M;const T=_.getContext("2d");if(!T)return;T.drawImage(p,E,S,y,M,0,0,y,M);const A=_.toDataURL("image/png");e==null||e(A)};return D.jsx("div",{className:"cam-backdrop",role:"presentation",onClick:t,children:D.jsxs("div",{className:"cam-modal",role:"dialog","aria-modal":"true","aria-label":i,onClick:p=>p.stopPropagation(),children:[D.jsxs("header",{className:"cam-header",children:[D.jsx("span",{className:"cam-title",children:i}),D.jsx("button",{type:"button",className:"cam-close",onClick:t,"aria-label":"Close camera",children:"✕"})]}),D.jsx("div",{className:"cam-viewport",children:a?D.jsx("p",{className:"cam-error",children:a}):D.jsxs(D.Fragment,{children:[D.jsx("video",{ref:r,playsInline:!0,muted:!0,className:"cam-video"}),D.jsx("div",{className:"cam-guide","aria-hidden":"true",children:D.jsx("span",{children:"Center signature on white paper"})})]})}),D.jsxs("footer",{className:"cam-footer",children:[D.jsx("button",{type:"button",className:"cam-btn",onClick:t,children:"Cancel"}),D.jsx("button",{type:"button",className:"cam-btn cam-btn-primary",disabled:!u,onClick:h,children:"Capture & Extract"})]})]})})},lr={scale:1.15,rotation:0,offsetY:0},_c=({label:i="Signature",value:e,adjustment:t=lr,onChange:r,onAdjustmentChange:o,compact:a=!1})=>{const[c,u]=Qe.useState(null),[d,h]=Qe.useState(!0),[p,v]=Qe.useState(!0),[g,y]=Qe.useState(.62),[M,E]=Qe.useState(.9),[S,_]=Qe.useState(!1),[T,A]=Qe.useState(!1),C=(t==null?void 0:t.scale)??lr.scale,z=(t==null?void 0:t.rotation)??lr.rotation,F=(t==null?void 0:t.offsetY)??lr.offsetY;Qe.useEffect(()=>{e||u(null)},[e]);const I=async(J,V)=>{_(!0);try{const oe=await q2(J,V);r==null||r(oe)}finally{_(!1)}},k=J=>{var te;const V=(te=J.target.files)==null?void 0:te[0];if(!V)return;const oe=new FileReader;oe.onload=()=>{typeof oe.result=="string"&&(u(oe.result),o==null||o({...lr}),I(oe.result,{removeBg:d,sensitivity:g,boldness:M,autoStraighten:p}))},oe.readAsDataURL(V),J.target.value=""},b=J=>{A(!1),u(J),o==null||o({...lr}),I(J,{removeBg:d,sensitivity:g,boldness:M,autoStraighten:p})},w=J=>{h(J),c&&I(c,{removeBg:J,sensitivity:g,boldness:M,autoStraighten:p})},L=J=>{v(J),c&&d&&I(c,{removeBg:!0,sensitivity:g,boldness:M,autoStraighten:J})},W=J=>{y(J),c&&d&&I(c,{removeBg:!0,sensitivity:J,boldness:M,autoStraighten:p})},H=J=>{E(J),c&&d&&I(c,{removeBg:!0,sensitivity:g,boldness:J,autoStraighten:p})},j=J=>{o==null||o({scale:C,rotation:z,offsetY:F,...J})},le=()=>{u(null),o==null||o({...lr}),r==null||r(null)},Q=Math.abs(C-lr.scale)>.01||z!==0||F!==0;return D.jsxs("div",{className:`sig-uploader ${a?"is-compact":""}`,children:[D.jsx("div",{className:"sig-uploader-box",children:e?D.jsx("img",{src:e,alt:`${i} preview`,className:"sig-uploader-preview",style:{transform:`rotate(${z}deg) scale(${Math.min(1.35,Math.max(.65,C/1.15))})`}}):D.jsx("span",{className:"sig-uploader-empty",children:S?"Extracting signature…":"Upload photo or scan via camera"})}),D.jsxs("div",{className:"sig-uploader-toolbar",children:[D.jsxs("div",{className:"sig-uploader-btns",children:[D.jsxs("label",{className:"sig-action-btn",children:[e?"Replace photo":"Upload photo",D.jsx("input",{type:"file",accept:"image/*","aria-label":`Upload ${i}`,className:"sr-only",onChange:k})]}),D.jsx("button",{type:"button",className:"sig-action-btn",onClick:()=>A(!0),children:"Camera"})]}),e&&D.jsx("button",{type:"button",className:"sig-remove-btn",onClick:le,children:"Remove"})]}),D.jsxs("div",{className:"sig-uploader-toggles",children:[D.jsxs("label",{className:"sig-bg-toggle",children:[D.jsx("input",{type:"checkbox",checked:d,onChange:J=>w(J.target.checked)}),D.jsx("span",{children:"Remove background"})]}),d&&D.jsxs("label",{className:"sig-bg-toggle",children:[D.jsx("input",{type:"checkbox",checked:p,onChange:J=>L(J.target.checked)}),D.jsx("span",{children:"Auto-straighten"})]})]}),e&&D.jsxs("div",{className:"sig-adjust-panel",children:[D.jsxs("div",{className:"sig-slider-row",children:[D.jsx("span",{className:"sig-slider-label",children:"Size"}),D.jsx("input",{type:"range",min:"0.5",max:"2.2",step:"0.05","aria-label":`${i} size`,value:C,onChange:J=>j({scale:Number(J.target.value)})}),D.jsxs("span",{className:"sig-slider-val",children:[Math.round(C*100),"%"]})]}),D.jsxs("div",{className:"sig-slider-row",children:[D.jsx("span",{className:"sig-slider-label",children:"Tilt"}),D.jsx("input",{type:"range",min:"-25",max:"25",step:"1","aria-label":`${i} tilt`,value:z,onChange:J=>j({rotation:Number(J.target.value)})}),D.jsx("span",{className:"sig-slider-val",children:z>0?`+${z}°`:`${z}°`})]}),D.jsxs("div",{className:"sig-slider-row",children:[D.jsx("span",{className:"sig-slider-label",children:"Position"}),D.jsx("input",{type:"range",min:"-40",max:"40",step:"2","aria-label":`${i} vertical position`,value:F,onChange:J=>j({offsetY:Number(J.target.value)})}),D.jsx("span",{className:"sig-slider-val",children:F>0?`+${F}`:`${F}`})]}),d&&c&&D.jsxs(D.Fragment,{children:[D.jsxs("div",{className:"sig-slider-row",children:[D.jsx("span",{className:"sig-slider-label",children:"Ink Bold"}),D.jsx("input",{type:"range",min:"0",max:"2",step:"0.2","aria-label":`${i} ink boldness`,value:M,onChange:J=>H(Number(J.target.value))}),D.jsx("span",{className:"sig-slider-val",children:M===0?"Thin":M>=1.4?"Bold":"Med"})]}),D.jsxs("div",{className:"sig-slider-row",children:[D.jsx("span",{className:"sig-slider-label",children:"Clarity"}),D.jsx("input",{type:"range",min:"0.2",max:"0.95",step:"0.05","aria-label":`${i} ink clarity`,value:g,onChange:J=>W(Number(J.target.value))}),D.jsxs("span",{className:"sig-slider-val",children:[Math.round(g*100),"%"]})]})]}),Q&&D.jsx("button",{type:"button",className:"sig-reset-adjust",onClick:()=>o==null?void 0:o({...lr}),children:"Reset size & tilt"})]}),T&&D.jsx(Y2,{title:`Capture signature — ${i}`,onCapture:b,onClose:()=>A(!1)})]})},$2=(i,e)=>{if(!i)return;const t=new FileReader;t.onload=()=>{typeof t.result=="string"&&e(t.result)},t.readAsDataURL(i)},K2=[{id:"lanyard-3d",label:"3D Lanyard",icon:a_},{id:"lanyard-badge",label:"Lanyard Badge",icon:d_}],J2=({templateName:i="JRMSU Classic",idType:e="lanyard-3d",side:t,data:r,assets:o,onIdTypeChange:a,onSideChange:c,onDataChange:u,onAssetChange:d,onSignatureAdjust:h,onOpenSettings:p,onReset:v,onDownload:g})=>{var M;const y=E=>{var _;const S=(_=E.target.files)==null?void 0:_[0];S&&$2(S,T=>d("photo",T)),E.target.value=""};return D.jsxs("aside",{className:"editor-panel","aria-label":"ID card editor",children:[D.jsxs("header",{className:"editor-header",children:[D.jsxs("div",{className:"editor-brand",children:[D.jsx("span",{className:"editor-title",children:"ID Maker"}),D.jsx("span",{className:"editor-subtitle",children:i})]}),D.jsxs("div",{className:"editor-header-actions",children:[D.jsxs("button",{type:"button",className:"header-action-btn",onClick:p,children:[D.jsx(L2,{size:12,strokeWidth:2,"aria-hidden":"true"}),D.jsx("span",{children:"Settings"})]}),D.jsxs("button",{type:"button",className:"reset-btn",onClick:v,children:[D.jsx(N2,{size:12,strokeWidth:2,"aria-hidden":"true"}),D.jsx("span",{children:"Reset"})]})]})]}),D.jsxs("div",{className:"editor-type-block",children:[D.jsx("span",{className:"editor-block-label",children:"ID Type"}),D.jsx("div",{className:"editor-type-switch",role:"group","aria-label":"Select ID type",children:K2.map(E=>{const S=E.icon,_=e===E.id;return D.jsxs("button",{type:"button","aria-pressed":_,className:`editor-type-btn ${_?"is-active":""}`,onClick:()=>a==null?void 0:a(E.id),children:[D.jsx(S,{size:13,strokeWidth:1.9,"aria-hidden":"true"}),D.jsx("span",{children:E.label})]},E.id)})})]}),D.jsxs("div",{className:"editor-tabs",role:"tablist","aria-label":"ID card side",children:[D.jsx("button",{type:"button",role:"tab","aria-selected":t==="front",className:`editor-tab ${t==="front"?"is-active":""}`,onClick:()=>c("front"),children:"Front"}),D.jsx("button",{type:"button",role:"tab","aria-selected":t==="back",className:`editor-tab ${t==="back"?"is-active":""}`,onClick:()=>c("back"),children:"Back"})]}),D.jsx("div",{className:"editor-scroll",children:t==="front"?D.jsxs("section",{className:"editor-section","aria-label":"Front ID details",children:[D.jsxs("div",{className:"photo-uploader",children:[D.jsx("div",{className:"photo-thumb",children:o.photo?D.jsx("img",{src:o.photo,alt:"Student portrait preview"}):D.jsx("span",{className:"photo-placeholder-dot","aria-hidden":"true",children:"2×2"})}),D.jsxs("div",{className:"photo-meta",children:[D.jsx("span",{className:"field-label",children:"Student Photo"}),D.jsxs("div",{className:"photo-actions",children:[D.jsxs("label",{className:"subtle-btn",children:[D.jsx(I2,{size:12,strokeWidth:2,"aria-hidden":"true"}),D.jsx("span",{children:o.photo?"Change photo":"Upload photo"}),D.jsx("input",{type:"file",accept:"image/*","aria-label":"Upload student photo",className:"sr-only",onChange:y})]}),o.photo&&D.jsx("button",{type:"button",className:"text-btn text-btn-muted",onClick:()=>d("photo",null),children:"Remove"})]})]})]}),D.jsxs("label",{className:"field",children:[D.jsx("span",{className:"field-label",children:"ID Number"}),D.jsx("input",{type:"text",value:r.idNumber,onChange:E=>u("idNumber",E.target.value),placeholder:"TC-23-A-00921"})]}),D.jsxs("label",{className:"field",children:[D.jsx("span",{className:"field-label",children:"Full Name"}),D.jsx("input",{type:"text",value:r.fullName,onChange:E=>u("fullName",E.target.value),placeholder:"ROLDAN J. TURTOR"})]}),D.jsxs("label",{className:"field",children:[D.jsx("span",{className:"field-label",children:"Course / Program"}),D.jsx("input",{type:"text",value:r.course,onChange:E=>u("course",E.target.value),placeholder:"BSIS"})]})]}):D.jsxs("section",{className:"editor-section","aria-label":"Back ID details",children:[D.jsxs("label",{className:"field",children:[D.jsx("span",{className:"field-label",children:"Contact Person"}),D.jsx("input",{type:"text",value:r.emergencyName,onChange:E=>u("emergencyName",E.target.value),placeholder:"Emergency contact name"})]}),D.jsxs("label",{className:"field",children:[D.jsx("span",{className:"field-label",children:"Address"}),D.jsx("textarea",{rows:2,value:r.emergencyAddress,onChange:E=>u("emergencyAddress",E.target.value),placeholder:"Barangay, Municipality, Province"})]}),D.jsxs("label",{className:"field",children:[D.jsx("span",{className:"field-label",children:"Phone Number"}),D.jsx("input",{type:"tel",value:r.emergencyPhone,onChange:E=>u("emergencyPhone",E.target.value),placeholder:"09171234567"})]}),D.jsxs("div",{className:"field",children:[D.jsx("span",{className:"field-label",children:"Student Signature"}),D.jsx(_c,{label:"Student Signature",value:o.studentSignature||null,adjustment:(M=r.signatureAdjustments)==null?void 0:M.studentSignature,onChange:E=>d("studentSignature",E),onAdjustmentChange:E=>h==null?void 0:h("studentSignature",E)})]})]})}),D.jsxs("footer",{className:"editor-footer",children:[D.jsxs("button",{type:"button",className:"export-btn export-btn-primary",onClick:()=>g("front"),children:[D.jsx(T0,{size:13,strokeWidth:2.2,"aria-hidden":"true"}),D.jsx("span",{children:"Download Front"})]}),D.jsxs("button",{type:"button",className:"export-btn",onClick:()=>g("back"),children:[D.jsx(T0,{size:13,strokeWidth:2,"aria-hidden":"true"}),D.jsx("span",{children:"Download Back"})]})]})]})},I0="jrmsu_id_maker_device_counted_v1",yc="jrmsu_id_maker_device_count_cache_v1",Z2=[{hit:"https://abacus.jasoncameron.dev/hit/bsiscourse-jrmsu-id-maker/unique-devices",get:"https://abacus.jasoncameron.dev/get/bsiscourse-jrmsu-id-maker/unique-devices"},{hit:"https://countapi.mileshilliard.com/api/v1/hit/bsiscourse-jrmsu-id-maker-unique-devices",get:"https://countapi.mileshilliard.com/api/v1/get/bsiscourse-jrmsu-id-maker-unique-devices"}];let Kf=null;const yh=i=>{try{return typeof localStorage<"u"?localStorage.getItem(i):null}catch{return null}},Jf=(i,e)=>{try{typeof localStorage<"u"&&localStorage.setItem(i,String(e))}catch{}},D0=async i=>{const e=await fetch(i,{method:"GET",cache:"no-store"});if(!e.ok)throw new Error(`HTTP ${e.status}`);const t=await e.json(),r=Number(t==null?void 0:t.value);if(!Number.isFinite(r)||r<0)throw new Error("Invalid counter payload");return r},Q2=async()=>{const i=yh(I0)==="1",e=i?"get":"hit";for(const r of Z2)try{const o=await D0(r[e]);return i||Jf(I0,"1"),Jf(yc,o),o}catch{if(e==="get")try{const o=await D0(r.hit);return Jf(yc,o),o}catch{}}const t=Number(yh(yc));return Number.isFinite(t)&&t>0?t:null},eC=()=>{const i=(()=>{const a=Number(yh(yc));return Number.isFinite(a)&&a>0?a:null})(),[e,t]=Qe.useState(i),[r,o]=Qe.useState(!0);return Qe.useEffect(()=>{let a=!0;if(typeof fetch!="function"){o(!1);return}return Kf||(Kf=Q2()),Kf.then(c=>{a&&(c!==null&&t(c),o(!1))}),()=>{a=!1}},[]),{count:e,loading:r}},tC=()=>{const{count:i,loading:e}=eC();if(i===null&&!e)return null;const t=i===null?"—":`${i.toLocaleString()} ${i===1?"device":"devices"}`;return D.jsxs("div",{className:"device-counter","aria-label":i===null?"Loading device visits":`${t} visited`,title:"Unique devices that have visited this ID Maker",children:[D.jsx("span",{className:"device-counter-dot","aria-hidden":"true"}),D.jsxs("svg",{className:"device-counter-icon",viewBox:"0 0 20 20",fill:"none",stroke:"currentColor",strokeWidth:"1.6","aria-hidden":"true",children:[D.jsx("rect",{x:"2.5",y:"3.5",width:"11",height:"9",rx:"1.5"}),D.jsx("path",{d:"M5.5 15.5h5",strokeLinecap:"round"}),D.jsx("rect",{x:"13",y:"7.5",width:"4.5",height:"8",rx:"1",fill:"#191a1a"})]}),D.jsx("span",{className:"device-counter-text",children:t})]})},nC=[{id:"glossy",label:"Glossy"},{id:"matte",label:"Matte"},{id:"holographic",label:"Holographic"},{id:"metallic",label:"Metallic"}],iC=[{id:"silver",label:"Silver"},{id:"gold",label:"Gold"},{id:"graphite",label:"Graphite"}],rC=[{id:"school",label:"JRMSU Lace"},{id:"solid",label:"Solid Color"},{id:"custom",label:"Custom Image"}],sC=["#0b3b75","#0a4a9e","#111111","#1f4e3d","#9e262c","#3d4551"],U0=(i,e)=>{if(!i)return;const t=new FileReader;t.onload=()=>{typeof t.result=="string"&&e(t.result)},t.readAsDataURL(i)},oC=({open:i,template:e,data:t,assets:r,lanyardStyle:o,onDataChange:a,onAssetChange:c,onSignatureAdjust:u,onLanyardChange:d,onClose:h})=>{var E,S,_;const[p,v]=Qe.useState("officials");if(!i)return null;const g=r.seal||e.defaultSealUrl||"",y=T=>{var C;const A=(C=T.target.files)==null?void 0:C[0];A&&U0(A,z=>c("seal",z)),T.target.value=""},M=T=>{var C;const A=(C=T.target.files)==null?void 0:C[0];A&&U0(A,z=>{c("strapImage",z),d("laceMode","custom")}),T.target.value=""};return D.jsx("div",{className:"settings-backdrop",role:"presentation",onClick:h,children:D.jsxs("div",{className:"settings-drawer",role:"dialog","aria-modal":"true","aria-label":"ID Settings",onClick:T=>T.stopPropagation(),children:[D.jsxs("header",{className:"settings-header",children:[D.jsxs("div",{children:[D.jsx("h2",{className:"settings-title",children:"ID Settings"}),D.jsx("p",{className:"settings-desc",children:"Edit school details, officials, signatures, and ID lace"})]}),D.jsx("button",{type:"button",className:"settings-close",onClick:h,"aria-label":"Close settings",children:"✕"})]}),D.jsxs("div",{className:"settings-nav",role:"tablist","aria-label":"Settings sections",children:[D.jsx("button",{type:"button",role:"tab","aria-selected":p==="officials",className:`settings-nav-btn ${p==="officials"?"is-active":""}`,onClick:()=>v("officials"),children:"Officials"}),D.jsx("button",{type:"button",role:"tab","aria-selected":p==="about",className:`settings-nav-btn ${p==="about"?"is-active":""}`,onClick:()=>v("about"),children:"About ID"}),D.jsx("button",{type:"button",role:"tab","aria-selected":p==="card",className:`settings-nav-btn ${p==="card"?"is-active":""}`,onClick:()=>v("card"),children:"Card & Lace"})]}),D.jsxs("div",{className:"settings-body",children:[p==="officials"&&D.jsxs("div",{className:"settings-stack",children:[D.jsxs("div",{className:"settings-card",children:[D.jsx("span",{className:"settings-card-heading",children:"Front — University President"}),D.jsxs("label",{className:"field",children:[D.jsx("span",{className:"field-label",children:"President Name"}),D.jsx("input",{type:"text",value:t.presidentName,onChange:T=>a("presidentName",T.target.value)})]}),D.jsxs("label",{className:"field",children:[D.jsx("span",{className:"field-label",children:"President Title"}),D.jsx("input",{type:"text",value:t.presidentTitle,onChange:T=>a("presidentTitle",T.target.value)})]}),D.jsxs("div",{className:"field",children:[D.jsx("span",{className:"field-label",children:"President Signature"}),D.jsx(_c,{label:"President Signature",compact:!0,value:r.presidentSignature||null,adjustment:(E=t.signatureAdjustments)==null?void 0:E.presidentSignature,onChange:T=>c("presidentSignature",T),onAdjustmentChange:T=>u==null?void 0:u("presidentSignature",T)})]})]}),D.jsxs("div",{className:"settings-card",children:[D.jsx("span",{className:"settings-card-heading",children:"Back — Official Signatory 1"}),D.jsxs("label",{className:"field",children:[D.jsx("span",{className:"field-label",children:"Signatory 1 Name"}),D.jsx("input",{type:"text",value:t.officialOneName,onChange:T=>a("officialOneName",T.target.value)})]}),D.jsxs("label",{className:"field",children:[D.jsx("span",{className:"field-label",children:"Signatory 1 Title"}),D.jsx("input",{type:"text",value:t.officialOneTitle,onChange:T=>a("officialOneTitle",T.target.value)})]}),D.jsxs("div",{className:"field",children:[D.jsx("span",{className:"field-label",children:"Signatory 1 Signature"}),D.jsx(_c,{label:"Signatory 1 Signature",compact:!0,value:r.officialOneSignature||null,adjustment:(S=t.signatureAdjustments)==null?void 0:S.officialOneSignature,onChange:T=>c("officialOneSignature",T),onAdjustmentChange:T=>u==null?void 0:u("officialOneSignature",T)})]})]}),D.jsxs("div",{className:"settings-card",children:[D.jsx("span",{className:"settings-card-heading",children:"Back — Official Signatory 2"}),D.jsxs("label",{className:"field",children:[D.jsx("span",{className:"field-label",children:"Signatory 2 Name"}),D.jsx("input",{type:"text",value:t.officialTwoName,onChange:T=>a("officialTwoName",T.target.value)})]}),D.jsxs("label",{className:"field",children:[D.jsx("span",{className:"field-label",children:"Signatory 2 Title"}),D.jsx("input",{type:"text",value:t.officialTwoTitle,onChange:T=>a("officialTwoTitle",T.target.value)})]}),D.jsxs("div",{className:"field",children:[D.jsx("span",{className:"field-label",children:"Signatory 2 Signature"}),D.jsx(_c,{label:"Signatory 2 Signature",compact:!0,value:r.officialTwoSignature||null,adjustment:(_=t.signatureAdjustments)==null?void 0:_.officialTwoSignature,onChange:T=>c("officialTwoSignature",T),onAdjustmentChange:T=>u==null?void 0:u("officialTwoSignature",T)})]})]})]}),p==="about"&&D.jsxs("div",{className:"settings-stack",children:[D.jsxs("div",{className:"settings-card",children:[D.jsx("span",{className:"settings-card-heading",children:"University Logo & Header"}),D.jsxs("div",{className:"seal-row",children:[D.jsx("div",{className:"seal-thumb",children:g&&D.jsx("img",{src:g,alt:"University logo preview"})}),D.jsxs("div",{className:"seal-actions",children:[D.jsxs("label",{className:"subtle-btn",children:["Change logo",D.jsx("input",{type:"file",accept:"image/*","aria-label":"Upload university logo",className:"sr-only",onChange:y})]}),r.seal&&D.jsx("button",{type:"button",className:"text-btn text-btn-muted",onClick:()=>c("seal",null),children:"Use default JRMSU logo"})]})]}),D.jsxs("label",{className:"field",children:[D.jsx("span",{className:"field-label",children:"Republic Header"}),D.jsx("input",{type:"text",value:t.republic,onChange:T=>a("republic",T.target.value)})]}),D.jsxs("label",{className:"field",children:[D.jsx("span",{className:"field-label",children:"University Name"}),D.jsx("input",{type:"text",value:t.university,onChange:T=>a("university",T.target.value)})]}),D.jsxs("label",{className:"field",children:[D.jsx("span",{className:"field-label",children:"Campus"}),D.jsx("input",{type:"text",value:t.campus,onChange:T=>a("campus",T.target.value)})]}),D.jsxs("label",{className:"field",children:[D.jsx("span",{className:"field-label",children:"University Motto"}),D.jsx("input",{type:"text",value:t.motto,onChange:T=>a("motto",T.target.value)})]})]}),D.jsxs("div",{className:"settings-card",children:[D.jsx("span",{className:"settings-card-heading",children:"Back Card Labels & Notice"}),D.jsxs("label",{className:"field",children:[D.jsx("span",{className:"field-label",children:"Emergency Banner Text"}),D.jsx("input",{type:"text",value:t.emergencyHeader,onChange:T=>a("emergencyHeader",T.target.value)})]}),D.jsxs("label",{className:"field",children:[D.jsx("span",{className:"field-label",children:"Signature Line Label"}),D.jsx("input",{type:"text",value:t.studentSignatureLabel,onChange:T=>a("studentSignatureLabel",T.target.value)})]}),D.jsxs("label",{className:"field",children:[D.jsx("span",{className:"field-label",children:"Footer Notice Title"}),D.jsx("input",{type:"text",value:t.noticeTitle,onChange:T=>a("noticeTitle",T.target.value)})]}),D.jsxs("label",{className:"field",children:[D.jsx("span",{className:"field-label",children:"Footer Notice Subtitle"}),D.jsx("input",{type:"text",value:t.noticeSubtitle,onChange:T=>a("noticeSubtitle",T.target.value)})]}),D.jsxs("label",{className:"sig-bg-toggle",children:[D.jsx("input",{type:"checkbox",checked:t.showQr!==!1,onChange:T=>a("showQr",T.target.checked)}),D.jsx("span",{children:"Show scannable QR code on back"})]}),t.showQr!==!1&&D.jsxs("label",{className:"field",children:[D.jsx("span",{className:"field-label",children:"QR Code Value (optional)"}),D.jsx("input",{type:"text",value:t.qrValue||"",onChange:T=>a("qrValue",T.target.value),placeholder:`Defaults to ID Number (${t.idNumber||"TC-23-A-00921"})`})]})]})]}),p==="card"&&D.jsxs("div",{className:"settings-stack",children:[D.jsxs("div",{className:"settings-card",children:[D.jsx("span",{className:"settings-card-heading",children:"ID Card Material & Shape"}),D.jsxs("div",{className:"field",children:[D.jsxs("div",{className:"range-label-row",children:[D.jsx("span",{className:"field-label",children:"Corner Roundness"}),D.jsxs("span",{className:"range-val",children:[Math.round((o.cornerRadius??.12)*100),"%"]})]}),D.jsx("input",{type:"range",min:"0.04",max:"0.32",step:"0.02","aria-label":"Corner roundness",className:"settings-range",value:o.cornerRadius??.12,onChange:T=>d("cornerRadius",Number(T.target.value))})]}),D.jsxs("div",{className:"field",children:[D.jsx("span",{className:"field-label",children:"Card Finish"}),D.jsx("div",{className:"pill-grid",children:nC.map(T=>D.jsx("button",{type:"button","aria-pressed":o.finish===T.id,className:`pill-btn ${o.finish===T.id?"is-active":""}`,onClick:()=>d("finish",T.id),children:T.label},T.id))})]}),D.jsxs("div",{className:"field",children:[D.jsx("span",{className:"field-label",children:"Clamp Hardware"}),D.jsx("div",{className:"pill-row",children:iC.map(T=>D.jsx("button",{type:"button","aria-pressed":o.metal===T.id,className:`pill-btn ${o.metal===T.id?"is-active":""}`,onClick:()=>d("metal",T.id),children:T.label},T.id))})]})]}),D.jsxs("div",{className:"settings-card",children:[D.jsx("span",{className:"settings-card-heading",children:"ID Lace Design"}),D.jsxs("div",{className:"field",children:[D.jsx("span",{className:"field-label",children:"Lace Style"}),D.jsx("div",{className:"pill-row",children:rC.map(T=>D.jsx("button",{type:"button","aria-pressed":(o.laceMode||"school")===T.id,className:`pill-btn ${(o.laceMode||"school")===T.id?"is-active":""}`,onClick:()=>d("laceMode",T.id),children:T.label},T.id))})]}),D.jsxs("div",{className:"field",children:[D.jsx("span",{className:"field-label",children:"Lace Base Color"}),D.jsxs("div",{className:"swatch-row",children:[sC.map(T=>D.jsx("button",{type:"button","aria-label":`Lace color ${T}`,"aria-pressed":o.strapColor===T,className:`swatch ${o.strapColor===T?"is-active":""}`,style:{backgroundColor:T},onClick:()=>d("strapColor",T)},T)),D.jsx("label",{className:"swatch-picker",title:"Custom lace color",children:D.jsx("input",{type:"color","aria-label":"Custom lace color",value:o.strapColor,onChange:T=>d("strapColor",T.target.value)})})]})]}),o.laceMode==="custom"&&D.jsxs("div",{className:"file-row",children:[D.jsx("span",{className:"file-row-label",children:"Custom Lace Image"}),D.jsxs("div",{className:"file-row-actions",children:[D.jsxs("label",{className:"text-btn",children:[r.strapImage?"Replace":"Upload",D.jsx("input",{type:"file",accept:"image/*","aria-label":"Upload custom lace image",className:"sr-only",onChange:M})]}),r.strapImage&&D.jsx("button",{type:"button",className:"text-btn text-btn-muted",onClick:()=>c("strapImage",null),children:"Remove"})]})]})]})]})]})]})})},aC=({side:i,onSideChange:e,idType:t="lanyard-3d",onIdTypeChange:r})=>D.jsxs("div",{className:"stage-controls",children:[D.jsxs("div",{className:"stage-controls-row",children:[r&&D.jsxs("div",{className:"side-switch",role:"group","aria-label":"Switch ID display style",children:[D.jsxs("button",{type:"button","aria-pressed":t==="lanyard-3d",className:`side-switch-btn ${t==="lanyard-3d"?"is-active":""}`,onClick:()=>r("lanyard-3d"),children:[D.jsx(a_,{size:12,strokeWidth:2,"aria-hidden":"true"}),D.jsx("span",{children:"3D Lanyard"})]}),D.jsxs("button",{type:"button","aria-pressed":t==="lanyard-badge",className:`side-switch-btn ${t==="lanyard-badge"?"is-active":""}`,onClick:()=>r("lanyard-badge"),children:[D.jsx(d_,{size:12,strokeWidth:2,"aria-hidden":"true"}),D.jsx("span",{children:"Lanyard Badge"})]})]}),D.jsxs("div",{className:"side-switch",role:"group","aria-label":"Switch ID card side",children:[D.jsx("button",{type:"button","aria-pressed":i==="front",className:`side-switch-btn ${i==="front"?"is-active":""}`,onClick:()=>e("front"),children:"Front"}),D.jsx("button",{type:"button","aria-pressed":i==="back",className:`side-switch-btn ${i==="back"?"is-active":""}`,onClick:()=>e("back"),children:"Back"})]})]}),D.jsx("p",{className:"stage-hint",children:"Drag to swing · Click card to flip"})]});var go={},Zf,F0;function lC(){return F0||(F0=1,Zf=function(){return typeof Promise=="function"&&Promise.prototype&&Promise.prototype.then}),Zf}var Qf={},zr={},O0;function As(){if(O0)return zr;O0=1;let i;const e=[0,26,44,70,100,134,172,196,242,292,346,404,466,532,581,655,733,815,901,991,1085,1156,1258,1364,1474,1588,1706,1828,1921,2051,2185,2323,2465,2611,2761,2876,3034,3196,3362,3532,3706];return zr.getSymbolSize=function(r){if(!r)throw new Error('"version" cannot be null or undefined');if(r<1||r>40)throw new Error('"version" should be in range from 1 to 40');return r*4+17},zr.getSymbolTotalCodewords=function(r){return e[r]},zr.getBCHDigit=function(t){let r=0;for(;t!==0;)r++,t>>>=1;return r},zr.setToSJISFunction=function(r){if(typeof r!="function")throw new Error('"toSJISFunc" is not a valid function.');i=r},zr.isKanjiModeEnabled=function(){return typeof i<"u"},zr.toSJIS=function(r){return i(r)},zr}var ed={},k0;function kh(){return k0||(k0=1,(function(i){i.L={bit:1},i.M={bit:0},i.Q={bit:3},i.H={bit:2};function e(t){if(typeof t!="string")throw new Error("Param is not a string");switch(t.toLowerCase()){case"l":case"low":return i.L;case"m":case"medium":return i.M;case"q":case"quartile":return i.Q;case"h":case"high":return i.H;default:throw new Error("Unknown EC Level: "+t)}}i.isValid=function(r){return r&&typeof r.bit<"u"&&r.bit>=0&&r.bit<4},i.from=function(r,o){if(i.isValid(r))return r;try{return e(r)}catch{return o}}})(ed)),ed}var td,B0;function cC(){if(B0)return td;B0=1;function i(){this.buffer=[],this.length=0}return i.prototype={get:function(e){const t=Math.floor(e/8);return(this.buffer[t]>>>7-e%8&1)===1},put:function(e,t){for(let r=0;r<t;r++)this.putBit((e>>>t-r-1&1)===1)},getLengthInBits:function(){return this.length},putBit:function(e){const t=Math.floor(this.length/8);this.buffer.length<=t&&this.buffer.push(0),e&&(this.buffer[t]|=128>>>this.length%8),this.length++}},td=i,td}var nd,z0;function uC(){if(z0)return nd;z0=1;function i(e){if(!e||e<1)throw new Error("BitMatrix size must be defined and greater than 0");this.size=e,this.data=new Uint8Array(e*e),this.reservedBit=new Uint8Array(e*e)}return i.prototype.set=function(e,t,r,o){const a=e*this.size+t;this.data[a]=r,o&&(this.reservedBit[a]=!0)},i.prototype.get=function(e,t){return this.data[e*this.size+t]},i.prototype.xor=function(e,t,r){this.data[e*this.size+t]^=r},i.prototype.isReserved=function(e,t){return this.reservedBit[e*this.size+t]},nd=i,nd}var id={},V0;function fC(){return V0||(V0=1,(function(i){const e=As().getSymbolSize;i.getRowColCoords=function(r){if(r===1)return[];const o=Math.floor(r/7)+2,a=e(r),c=a===145?26:Math.ceil((a-13)/(2*o-2))*2,u=[a-7];for(let d=1;d<o-1;d++)u[d]=u[d-1]-c;return u.push(6),u.reverse()},i.getPositions=function(r){const o=[],a=i.getRowColCoords(r),c=a.length;for(let u=0;u<c;u++)for(let d=0;d<c;d++)u===0&&d===0||u===0&&d===c-1||u===c-1&&d===0||o.push([a[u],a[d]]);return o}})(id)),id}var rd={},H0;function dC(){if(H0)return rd;H0=1;const i=As().getSymbolSize,e=7;return rd.getPositions=function(r){const o=i(r);return[[0,0],[o-e,0],[0,o-e]]},rd}var sd={},G0;function hC(){return G0||(G0=1,(function(i){i.Patterns={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7};const e={N1:3,N2:3,N3:40,N4:10};i.isValid=function(o){return o!=null&&o!==""&&!isNaN(o)&&o>=0&&o<=7},i.from=function(o){return i.isValid(o)?parseInt(o,10):void 0},i.getPenaltyN1=function(o){const a=o.size;let c=0,u=0,d=0,h=null,p=null;for(let v=0;v<a;v++){u=d=0,h=p=null;for(let g=0;g<a;g++){let y=o.get(v,g);y===h?u++:(u>=5&&(c+=e.N1+(u-5)),h=y,u=1),y=o.get(g,v),y===p?d++:(d>=5&&(c+=e.N1+(d-5)),p=y,d=1)}u>=5&&(c+=e.N1+(u-5)),d>=5&&(c+=e.N1+(d-5))}return c},i.getPenaltyN2=function(o){const a=o.size;let c=0;for(let u=0;u<a-1;u++)for(let d=0;d<a-1;d++){const h=o.get(u,d)+o.get(u,d+1)+o.get(u+1,d)+o.get(u+1,d+1);(h===4||h===0)&&c++}return c*e.N2},i.getPenaltyN3=function(o){const a=o.size;let c=0,u=0,d=0;for(let h=0;h<a;h++){u=d=0;for(let p=0;p<a;p++)u=u<<1&2047|o.get(h,p),p>=10&&(u===1488||u===93)&&c++,d=d<<1&2047|o.get(p,h),p>=10&&(d===1488||d===93)&&c++}return c*e.N3},i.getPenaltyN4=function(o){let a=0;const c=o.data.length;for(let d=0;d<c;d++)a+=o.data[d];return Math.abs(Math.ceil(a*100/c/5)-10)*e.N4};function t(r,o,a){switch(r){case i.Patterns.PATTERN000:return(o+a)%2===0;case i.Patterns.PATTERN001:return o%2===0;case i.Patterns.PATTERN010:return a%3===0;case i.Patterns.PATTERN011:return(o+a)%3===0;case i.Patterns.PATTERN100:return(Math.floor(o/2)+Math.floor(a/3))%2===0;case i.Patterns.PATTERN101:return o*a%2+o*a%3===0;case i.Patterns.PATTERN110:return(o*a%2+o*a%3)%2===0;case i.Patterns.PATTERN111:return(o*a%3+(o+a)%2)%2===0;default:throw new Error("bad maskPattern:"+r)}}i.applyMask=function(o,a){const c=a.size;for(let u=0;u<c;u++)for(let d=0;d<c;d++)a.isReserved(d,u)||a.xor(d,u,t(o,d,u))},i.getBestMask=function(o,a){const c=Object.keys(i.Patterns).length;let u=0,d=1/0;for(let h=0;h<c;h++){a(h),i.applyMask(h,o);const p=i.getPenaltyN1(o)+i.getPenaltyN2(o)+i.getPenaltyN3(o)+i.getPenaltyN4(o);i.applyMask(h,o),p<d&&(d=p,u=h)}return u}})(sd)),sd}var cc={},W0;function m_(){if(W0)return cc;W0=1;const i=kh(),e=[1,1,1,1,1,1,1,1,1,1,2,2,1,2,2,4,1,2,4,4,2,4,4,4,2,4,6,5,2,4,6,6,2,5,8,8,4,5,8,8,4,5,8,11,4,8,10,11,4,9,12,16,4,9,16,16,6,10,12,18,6,10,17,16,6,11,16,19,6,13,18,21,7,14,21,25,8,16,20,25,8,17,23,25,9,17,23,34,9,18,25,30,10,20,27,32,12,21,29,35,12,23,34,37,12,25,34,40,13,26,35,42,14,28,38,45,15,29,40,48,16,31,43,51,17,33,45,54,18,35,48,57,19,37,51,60,19,38,53,63,20,40,56,66,21,43,59,70,22,45,62,74,24,47,65,77,25,49,68,81],t=[7,10,13,17,10,16,22,28,15,26,36,44,20,36,52,64,26,48,72,88,36,64,96,112,40,72,108,130,48,88,132,156,60,110,160,192,72,130,192,224,80,150,224,264,96,176,260,308,104,198,288,352,120,216,320,384,132,240,360,432,144,280,408,480,168,308,448,532,180,338,504,588,196,364,546,650,224,416,600,700,224,442,644,750,252,476,690,816,270,504,750,900,300,560,810,960,312,588,870,1050,336,644,952,1110,360,700,1020,1200,390,728,1050,1260,420,784,1140,1350,450,812,1200,1440,480,868,1290,1530,510,924,1350,1620,540,980,1440,1710,570,1036,1530,1800,570,1064,1590,1890,600,1120,1680,1980,630,1204,1770,2100,660,1260,1860,2220,720,1316,1950,2310,750,1372,2040,2430];return cc.getBlocksCount=function(o,a){switch(a){case i.L:return e[(o-1)*4+0];case i.M:return e[(o-1)*4+1];case i.Q:return e[(o-1)*4+2];case i.H:return e[(o-1)*4+3];default:return}},cc.getTotalCodewordsCount=function(o,a){switch(a){case i.L:return t[(o-1)*4+0];case i.M:return t[(o-1)*4+1];case i.Q:return t[(o-1)*4+2];case i.H:return t[(o-1)*4+3];default:return}},cc}var od={},ya={},j0;function pC(){if(j0)return ya;j0=1;const i=new Uint8Array(512),e=new Uint8Array(256);return(function(){let r=1;for(let o=0;o<255;o++)i[o]=r,e[r]=o,r<<=1,r&256&&(r^=285);for(let o=255;o<512;o++)i[o]=i[o-255]})(),ya.log=function(r){if(r<1)throw new Error("log("+r+")");return e[r]},ya.exp=function(r){return i[r]},ya.mul=function(r,o){return r===0||o===0?0:i[e[r]+e[o]]},ya}var X0;function mC(){return X0||(X0=1,(function(i){const e=pC();i.mul=function(r,o){const a=new Uint8Array(r.length+o.length-1);for(let c=0;c<r.length;c++)for(let u=0;u<o.length;u++)a[c+u]^=e.mul(r[c],o[u]);return a},i.mod=function(r,o){let a=new Uint8Array(r);for(;a.length-o.length>=0;){const c=a[0];for(let d=0;d<o.length;d++)a[d]^=e.mul(o[d],c);let u=0;for(;u<a.length&&a[u]===0;)u++;a=a.slice(u)}return a},i.generateECPolynomial=function(r){let o=new Uint8Array([1]);for(let a=0;a<r;a++)o=i.mul(o,new Uint8Array([1,e.exp(a)]));return o}})(od)),od}var ad,q0;function gC(){if(q0)return ad;q0=1;const i=mC();function e(t){this.genPoly=void 0,this.degree=t,this.degree&&this.initialize(this.degree)}return e.prototype.initialize=function(r){this.degree=r,this.genPoly=i.generateECPolynomial(this.degree)},e.prototype.encode=function(r){if(!this.genPoly)throw new Error("Encoder not initialized");const o=new Uint8Array(r.length+this.degree);o.set(r);const a=i.mod(o,this.genPoly),c=this.degree-a.length;if(c>0){const u=new Uint8Array(this.degree);return u.set(a,c),u}return a},ad=e,ad}var ld={},cd={},ud={},Y0;function g_(){return Y0||(Y0=1,ud.isValid=function(e){return!isNaN(e)&&e>=1&&e<=40}),ud}var Wi={},$0;function v_(){if($0)return Wi;$0=1;const i="[0-9]+",e="[A-Z $%*+\\-./:]+";let t="(?:[u3000-u303F]|[u3040-u309F]|[u30A0-u30FF]|[uFF00-uFFEF]|[u4E00-u9FAF]|[u2605-u2606]|[u2190-u2195]|u203B|[u2010u2015u2018u2019u2025u2026u201Cu201Du2225u2260]|[u0391-u0451]|[u00A7u00A8u00B1u00B4u00D7u00F7])+";t=t.replace(/u/g,"\\u");const r="(?:(?![A-Z0-9 $%*+\\-./:]|"+t+`)(?:.|[\r
]))+`;Wi.KANJI=new RegExp(t,"g"),Wi.BYTE_KANJI=new RegExp("[^A-Z0-9 $%*+\\-./:]+","g"),Wi.BYTE=new RegExp(r,"g"),Wi.NUMERIC=new RegExp(i,"g"),Wi.ALPHANUMERIC=new RegExp(e,"g");const o=new RegExp("^"+t+"$"),a=new RegExp("^"+i+"$"),c=new RegExp("^[A-Z0-9 $%*+\\-./:]+$");return Wi.testKanji=function(d){return o.test(d)},Wi.testNumeric=function(d){return a.test(d)},Wi.testAlphanumeric=function(d){return c.test(d)},Wi}var K0;function Rs(){return K0||(K0=1,(function(i){const e=g_(),t=v_();i.NUMERIC={id:"Numeric",bit:1,ccBits:[10,12,14]},i.ALPHANUMERIC={id:"Alphanumeric",bit:2,ccBits:[9,11,13]},i.BYTE={id:"Byte",bit:4,ccBits:[8,16,16]},i.KANJI={id:"Kanji",bit:8,ccBits:[8,10,12]},i.MIXED={bit:-1},i.getCharCountIndicator=function(a,c){if(!a.ccBits)throw new Error("Invalid mode: "+a);if(!e.isValid(c))throw new Error("Invalid version: "+c);return c>=1&&c<10?a.ccBits[0]:c<27?a.ccBits[1]:a.ccBits[2]},i.getBestModeForData=function(a){return t.testNumeric(a)?i.NUMERIC:t.testAlphanumeric(a)?i.ALPHANUMERIC:t.testKanji(a)?i.KANJI:i.BYTE},i.toString=function(a){if(a&&a.id)return a.id;throw new Error("Invalid mode")},i.isValid=function(a){return a&&a.bit&&a.ccBits};function r(o){if(typeof o!="string")throw new Error("Param is not a string");switch(o.toLowerCase()){case"numeric":return i.NUMERIC;case"alphanumeric":return i.ALPHANUMERIC;case"kanji":return i.KANJI;case"byte":return i.BYTE;default:throw new Error("Unknown mode: "+o)}}i.from=function(a,c){if(i.isValid(a))return a;try{return r(a)}catch{return c}}})(cd)),cd}var J0;function vC(){return J0||(J0=1,(function(i){const e=As(),t=m_(),r=kh(),o=Rs(),a=g_(),c=7973,u=e.getBCHDigit(c);function d(g,y,M){for(let E=1;E<=40;E++)if(y<=i.getCapacity(E,M,g))return E}function h(g,y){return o.getCharCountIndicator(g,y)+4}function p(g,y){let M=0;return g.forEach(function(E){const S=h(E.mode,y);M+=S+E.getBitsLength()}),M}function v(g,y){for(let M=1;M<=40;M++)if(p(g,M)<=i.getCapacity(M,y,o.MIXED))return M}i.from=function(y,M){return a.isValid(y)?parseInt(y,10):M},i.getCapacity=function(y,M,E){if(!a.isValid(y))throw new Error("Invalid QR Code version");typeof E>"u"&&(E=o.BYTE);const S=e.getSymbolTotalCodewords(y),_=t.getTotalCodewordsCount(y,M),T=(S-_)*8;if(E===o.MIXED)return T;const A=T-h(E,y);switch(E){case o.NUMERIC:return Math.floor(A/10*3);case o.ALPHANUMERIC:return Math.floor(A/11*2);case o.KANJI:return Math.floor(A/13);case o.BYTE:default:return Math.floor(A/8)}},i.getBestVersionForData=function(y,M){let E;const S=r.from(M,r.M);if(Array.isArray(y)){if(y.length>1)return v(y,S);if(y.length===0)return 1;E=y[0]}else E=y;return d(E.mode,E.getLength(),S)},i.getEncodedBits=function(y){if(!a.isValid(y)||y<7)throw new Error("Invalid QR Code version");let M=y<<12;for(;e.getBCHDigit(M)-u>=0;)M^=c<<e.getBCHDigit(M)-u;return y<<12|M}})(ld)),ld}var fd={},Z0;function _C(){if(Z0)return fd;Z0=1;const i=As(),e=1335,t=21522,r=i.getBCHDigit(e);return fd.getEncodedBits=function(a,c){const u=a.bit<<3|c;let d=u<<10;for(;i.getBCHDigit(d)-r>=0;)d^=e<<i.getBCHDigit(d)-r;return(u<<10|d)^t},fd}var dd={},hd,Q0;function yC(){if(Q0)return hd;Q0=1;const i=Rs();function e(t){this.mode=i.NUMERIC,this.data=t.toString()}return e.getBitsLength=function(r){return 10*Math.floor(r/3)+(r%3?r%3*3+1:0)},e.prototype.getLength=function(){return this.data.length},e.prototype.getBitsLength=function(){return e.getBitsLength(this.data.length)},e.prototype.write=function(r){let o,a,c;for(o=0;o+3<=this.data.length;o+=3)a=this.data.substr(o,3),c=parseInt(a,10),r.put(c,10);const u=this.data.length-o;u>0&&(a=this.data.substr(o),c=parseInt(a,10),r.put(c,u*3+1))},hd=e,hd}var pd,ev;function xC(){if(ev)return pd;ev=1;const i=Rs(),e=["0","1","2","3","4","5","6","7","8","9","A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z"," ","$","%","*","+","-",".","/",":"];function t(r){this.mode=i.ALPHANUMERIC,this.data=r}return t.getBitsLength=function(o){return 11*Math.floor(o/2)+6*(o%2)},t.prototype.getLength=function(){return this.data.length},t.prototype.getBitsLength=function(){return t.getBitsLength(this.data.length)},t.prototype.write=function(o){let a;for(a=0;a+2<=this.data.length;a+=2){let c=e.indexOf(this.data[a])*45;c+=e.indexOf(this.data[a+1]),o.put(c,11)}this.data.length%2&&o.put(e.indexOf(this.data[a]),6)},pd=t,pd}var md,tv;function SC(){if(tv)return md;tv=1;const i=Rs();function e(t){this.mode=i.BYTE,typeof t=="string"?this.data=new TextEncoder().encode(t):this.data=new Uint8Array(t)}return e.getBitsLength=function(r){return r*8},e.prototype.getLength=function(){return this.data.length},e.prototype.getBitsLength=function(){return e.getBitsLength(this.data.length)},e.prototype.write=function(t){for(let r=0,o=this.data.length;r<o;r++)t.put(this.data[r],8)},md=e,md}var gd,nv;function MC(){if(nv)return gd;nv=1;const i=Rs(),e=As();function t(r){this.mode=i.KANJI,this.data=r}return t.getBitsLength=function(o){return o*13},t.prototype.getLength=function(){return this.data.length},t.prototype.getBitsLength=function(){return t.getBitsLength(this.data.length)},t.prototype.write=function(r){let o;for(o=0;o<this.data.length;o++){let a=e.toSJIS(this.data[o]);if(a>=33088&&a<=40956)a-=33088;else if(a>=57408&&a<=60351)a-=49472;else throw new Error("Invalid SJIS character: "+this.data[o]+`
Make sure your charset is UTF-8`);a=(a>>>8&255)*192+(a&255),r.put(a,13)}},gd=t,gd}var vd={exports:{}},iv;function EC(){return iv||(iv=1,(function(i){var e={single_source_shortest_paths:function(t,r,o){var a={},c={};c[r]=0;var u=e.PriorityQueue.make();u.push(r,0);for(var d,h,p,v,g,y,M,E,S;!u.empty();){d=u.pop(),h=d.value,v=d.cost,g=t[h]||{};for(p in g)g.hasOwnProperty(p)&&(y=g[p],M=v+y,E=c[p],S=typeof c[p]>"u",(S||E>M)&&(c[p]=M,u.push(p,M),a[p]=h))}if(typeof o<"u"&&typeof c[o]>"u"){var _=["Could not find a path from ",r," to ",o,"."].join("");throw new Error(_)}return a},extract_shortest_path_from_predecessor_list:function(t,r){for(var o=[],a=r;a;)o.push(a),t[a],a=t[a];return o.reverse(),o},find_path:function(t,r,o){var a=e.single_source_shortest_paths(t,r,o);return e.extract_shortest_path_from_predecessor_list(a,o)},PriorityQueue:{make:function(t){var r=e.PriorityQueue,o={},a;t=t||{};for(a in r)r.hasOwnProperty(a)&&(o[a]=r[a]);return o.queue=[],o.sorter=t.sorter||r.default_sorter,o},default_sorter:function(t,r){return t.cost-r.cost},push:function(t,r){var o={value:t,cost:r};this.queue.push(o),this.queue.sort(this.sorter)},pop:function(){return this.queue.shift()},empty:function(){return this.queue.length===0}}};i.exports=e})(vd)),vd.exports}var rv;function wC(){return rv||(rv=1,(function(i){const e=Rs(),t=yC(),r=xC(),o=SC(),a=MC(),c=v_(),u=As(),d=EC();function h(_){return unescape(encodeURIComponent(_)).length}function p(_,T,A){const C=[];let z;for(;(z=_.exec(A))!==null;)C.push({data:z[0],index:z.index,mode:T,length:z[0].length});return C}function v(_){const T=p(c.NUMERIC,e.NUMERIC,_),A=p(c.ALPHANUMERIC,e.ALPHANUMERIC,_);let C,z;return u.isKanjiModeEnabled()?(C=p(c.BYTE,e.BYTE,_),z=p(c.KANJI,e.KANJI,_)):(C=p(c.BYTE_KANJI,e.BYTE,_),z=[]),T.concat(A,C,z).sort(function(I,k){return I.index-k.index}).map(function(I){return{data:I.data,mode:I.mode,length:I.length}})}function g(_,T){switch(T){case e.NUMERIC:return t.getBitsLength(_);case e.ALPHANUMERIC:return r.getBitsLength(_);case e.KANJI:return a.getBitsLength(_);case e.BYTE:return o.getBitsLength(_)}}function y(_){return _.reduce(function(T,A){const C=T.length-1>=0?T[T.length-1]:null;return C&&C.mode===A.mode?(T[T.length-1].data+=A.data,T):(T.push(A),T)},[])}function M(_){const T=[];for(let A=0;A<_.length;A++){const C=_[A];switch(C.mode){case e.NUMERIC:T.push([C,{data:C.data,mode:e.ALPHANUMERIC,length:C.length},{data:C.data,mode:e.BYTE,length:C.length}]);break;case e.ALPHANUMERIC:T.push([C,{data:C.data,mode:e.BYTE,length:C.length}]);break;case e.KANJI:T.push([C,{data:C.data,mode:e.BYTE,length:h(C.data)}]);break;case e.BYTE:T.push([{data:C.data,mode:e.BYTE,length:h(C.data)}])}}return T}function E(_,T){const A={},C={start:{}};let z=["start"];for(let F=0;F<_.length;F++){const I=_[F],k=[];for(let b=0;b<I.length;b++){const w=I[b],L=""+F+b;k.push(L),A[L]={node:w,lastCount:0},C[L]={};for(let W=0;W<z.length;W++){const H=z[W];A[H]&&A[H].node.mode===w.mode?(C[H][L]=g(A[H].lastCount+w.length,w.mode)-g(A[H].lastCount,w.mode),A[H].lastCount+=w.length):(A[H]&&(A[H].lastCount=w.length),C[H][L]=g(w.length,w.mode)+4+e.getCharCountIndicator(w.mode,T))}}z=k}for(let F=0;F<z.length;F++)C[z[F]].end=0;return{map:C,table:A}}function S(_,T){let A;const C=e.getBestModeForData(_);if(A=e.from(T,C),A!==e.BYTE&&A.bit<C.bit)throw new Error('"'+_+'" cannot be encoded with mode '+e.toString(A)+`.
 Suggested mode is: `+e.toString(C));switch(A===e.KANJI&&!u.isKanjiModeEnabled()&&(A=e.BYTE),A){case e.NUMERIC:return new t(_);case e.ALPHANUMERIC:return new r(_);case e.KANJI:return new a(_);case e.BYTE:return new o(_)}}i.fromArray=function(T){return T.reduce(function(A,C){return typeof C=="string"?A.push(S(C,null)):C.data&&A.push(S(C.data,C.mode)),A},[])},i.fromString=function(T,A){const C=v(T,u.isKanjiModeEnabled()),z=M(C),F=E(z,A),I=d.find_path(F.map,"start","end"),k=[];for(let b=1;b<I.length-1;b++)k.push(F.table[I[b]].node);return i.fromArray(y(k))},i.rawSplit=function(T){return i.fromArray(v(T,u.isKanjiModeEnabled()))}})(dd)),dd}var sv;function TC(){if(sv)return Qf;sv=1;const i=As(),e=kh(),t=cC(),r=uC(),o=fC(),a=dC(),c=hC(),u=m_(),d=gC(),h=vC(),p=_C(),v=Rs(),g=wC();function y(F,I){const k=F.size,b=a.getPositions(I);for(let w=0;w<b.length;w++){const L=b[w][0],W=b[w][1];for(let H=-1;H<=7;H++)if(!(L+H<=-1||k<=L+H))for(let j=-1;j<=7;j++)W+j<=-1||k<=W+j||(H>=0&&H<=6&&(j===0||j===6)||j>=0&&j<=6&&(H===0||H===6)||H>=2&&H<=4&&j>=2&&j<=4?F.set(L+H,W+j,!0,!0):F.set(L+H,W+j,!1,!0))}}function M(F){const I=F.size;for(let k=8;k<I-8;k++){const b=k%2===0;F.set(k,6,b,!0),F.set(6,k,b,!0)}}function E(F,I){const k=o.getPositions(I);for(let b=0;b<k.length;b++){const w=k[b][0],L=k[b][1];for(let W=-2;W<=2;W++)for(let H=-2;H<=2;H++)W===-2||W===2||H===-2||H===2||W===0&&H===0?F.set(w+W,L+H,!0,!0):F.set(w+W,L+H,!1,!0)}}function S(F,I){const k=F.size,b=h.getEncodedBits(I);let w,L,W;for(let H=0;H<18;H++)w=Math.floor(H/3),L=H%3+k-8-3,W=(b>>H&1)===1,F.set(w,L,W,!0),F.set(L,w,W,!0)}function _(F,I,k){const b=F.size,w=p.getEncodedBits(I,k);let L,W;for(L=0;L<15;L++)W=(w>>L&1)===1,L<6?F.set(L,8,W,!0):L<8?F.set(L+1,8,W,!0):F.set(b-15+L,8,W,!0),L<8?F.set(8,b-L-1,W,!0):L<9?F.set(8,15-L-1+1,W,!0):F.set(8,15-L-1,W,!0);F.set(b-8,8,1,!0)}function T(F,I){const k=F.size;let b=-1,w=k-1,L=7,W=0;for(let H=k-1;H>0;H-=2)for(H===6&&H--;;){for(let j=0;j<2;j++)if(!F.isReserved(w,H-j)){let le=!1;W<I.length&&(le=(I[W]>>>L&1)===1),F.set(w,H-j,le),L--,L===-1&&(W++,L=7)}if(w+=b,w<0||k<=w){w-=b,b=-b;break}}}function A(F,I,k){const b=new t;k.forEach(function(j){b.put(j.mode.bit,4),b.put(j.getLength(),v.getCharCountIndicator(j.mode,F)),j.write(b)});const w=i.getSymbolTotalCodewords(F),L=u.getTotalCodewordsCount(F,I),W=(w-L)*8;for(b.getLengthInBits()+4<=W&&b.put(0,4);b.getLengthInBits()%8!==0;)b.putBit(0);const H=(W-b.getLengthInBits())/8;for(let j=0;j<H;j++)b.put(j%2?17:236,8);return C(b,F,I)}function C(F,I,k){const b=i.getSymbolTotalCodewords(I),w=u.getTotalCodewordsCount(I,k),L=b-w,W=u.getBlocksCount(I,k),H=b%W,j=W-H,le=Math.floor(b/W),Q=Math.floor(L/W),J=Q+1,V=le-Q,oe=new d(V);let te=0;const B=new Array(W),se=new Array(W);let Ue=0;const ne=new Uint8Array(F.buffer);for(let Je=0;Je<W;Je++){const ze=Je<j?Q:J;B[Je]=ne.slice(te,te+ze),se[Je]=oe.encode(B[Je]),te+=ze,Ue=Math.max(Ue,ze)}const ye=new Uint8Array(b);let Ae=0,ge,he;for(ge=0;ge<Ue;ge++)for(he=0;he<W;he++)ge<B[he].length&&(ye[Ae++]=B[he][ge]);for(ge=0;ge<V;ge++)for(he=0;he<W;he++)ye[Ae++]=se[he][ge];return ye}function z(F,I,k,b){let w;if(Array.isArray(F))w=g.fromArray(F);else if(typeof F=="string"){let le=I;if(!le){const Q=g.rawSplit(F);le=h.getBestVersionForData(Q,k)}w=g.fromString(F,le||40)}else throw new Error("Invalid data");const L=h.getBestVersionForData(w,k);if(!L)throw new Error("The amount of data is too big to be stored in a QR Code");if(!I)I=L;else if(I<L)throw new Error(`
The chosen QR Code version cannot contain this amount of data.
Minimum version required to store current data is: `+L+`.
`);const W=A(I,k,w),H=i.getSymbolSize(I),j=new r(H);return y(j,I),M(j),E(j,I),_(j,k,0),I>=7&&S(j,I),T(j,W),isNaN(b)&&(b=c.getBestMask(j,_.bind(null,j,k))),c.applyMask(b,j),_(j,k,b),{modules:j,version:I,errorCorrectionLevel:k,maskPattern:b,segments:w}}return Qf.create=function(I,k){if(typeof I>"u"||I==="")throw new Error("No input text");let b=e.M,w,L;return typeof k<"u"&&(b=e.from(k.errorCorrectionLevel,e.M),w=h.from(k.version),L=c.from(k.maskPattern),k.toSJISFunc&&i.setToSJISFunction(k.toSJISFunc)),z(I,w,b,L)},Qf}var _d={},yd={},ov;function __(){return ov||(ov=1,(function(i){function e(t){if(typeof t=="number"&&(t=t.toString()),typeof t!="string")throw new Error("Color should be defined as hex string");let r=t.slice().replace("#","").split("");if(r.length<3||r.length===5||r.length>8)throw new Error("Invalid hex color: "+t);(r.length===3||r.length===4)&&(r=Array.prototype.concat.apply([],r.map(function(a){return[a,a]}))),r.length===6&&r.push("F","F");const o=parseInt(r.join(""),16);return{r:o>>24&255,g:o>>16&255,b:o>>8&255,a:o&255,hex:"#"+r.slice(0,6).join("")}}i.getOptions=function(r){r||(r={}),r.color||(r.color={});const o=typeof r.margin>"u"||r.margin===null||r.margin<0?4:r.margin,a=r.width&&r.width>=21?r.width:void 0,c=r.scale||4;return{width:a,scale:a?4:c,margin:o,color:{dark:e(r.color.dark||"#000000ff"),light:e(r.color.light||"#ffffffff")},type:r.type,rendererOpts:r.rendererOpts||{}}},i.getScale=function(r,o){return o.width&&o.width>=r+o.margin*2?o.width/(r+o.margin*2):o.scale},i.getImageWidth=function(r,o){const a=i.getScale(r,o);return Math.floor((r+o.margin*2)*a)},i.qrToImageData=function(r,o,a){const c=o.modules.size,u=o.modules.data,d=i.getScale(c,a),h=Math.floor((c+a.margin*2)*d),p=a.margin*d,v=[a.color.light,a.color.dark];for(let g=0;g<h;g++)for(let y=0;y<h;y++){let M=(g*h+y)*4,E=a.color.light;if(g>=p&&y>=p&&g<h-p&&y<h-p){const S=Math.floor((g-p)/d),_=Math.floor((y-p)/d);E=v[u[S*c+_]?1:0]}r[M++]=E.r,r[M++]=E.g,r[M++]=E.b,r[M]=E.a}}})(yd)),yd}var av;function CC(){return av||(av=1,(function(i){const e=__();function t(o,a,c){o.clearRect(0,0,a.width,a.height),a.style||(a.style={}),a.height=c,a.width=c,a.style.height=c+"px",a.style.width=c+"px"}function r(){try{return document.createElement("canvas")}catch{throw new Error("You need to specify a canvas element")}}i.render=function(a,c,u){let d=u,h=c;typeof d>"u"&&(!c||!c.getContext)&&(d=c,c=void 0),c||(h=r()),d=e.getOptions(d);const p=e.getImageWidth(a.modules.size,d),v=h.getContext("2d"),g=v.createImageData(p,p);return e.qrToImageData(g.data,a,d),t(v,h,p),v.putImageData(g,0,0),h},i.renderToDataURL=function(a,c,u){let d=u;typeof d>"u"&&(!c||!c.getContext)&&(d=c,c=void 0),d||(d={});const h=i.render(a,c,d),p=d.type||"image/png",v=d.rendererOpts||{};return h.toDataURL(p,v.quality)}})(_d)),_d}var xd={},lv;function AC(){if(lv)return xd;lv=1;const i=__();function e(o,a){const c=o.a/255,u=a+'="'+o.hex+'"';return c<1?u+" "+a+'-opacity="'+c.toFixed(2).slice(1)+'"':u}function t(o,a,c){let u=o+a;return typeof c<"u"&&(u+=" "+c),u}function r(o,a,c){let u="",d=0,h=!1,p=0;for(let v=0;v<o.length;v++){const g=Math.floor(v%a),y=Math.floor(v/a);!g&&!h&&(h=!0),o[v]?(p++,v>0&&g>0&&o[v-1]||(u+=h?t("M",g+c,.5+y+c):t("m",d,0),d=0,h=!1),g+1<a&&o[v+1]||(u+=t("h",p),p=0)):d++}return u}return xd.render=function(a,c,u){const d=i.getOptions(c),h=a.modules.size,p=a.modules.data,v=h+d.margin*2,g=d.color.light.a?"<path "+e(d.color.light,"fill")+' d="M0 0h'+v+"v"+v+'H0z"/>':"",y="<path "+e(d.color.dark,"stroke")+' d="'+r(p,h,d.margin)+'"/>',M='viewBox="0 0 '+v+" "+v+'"',S='<svg xmlns="http://www.w3.org/2000/svg" '+(d.width?'width="'+d.width+'" height="'+d.width+'" ':"")+M+' shape-rendering="crispEdges">'+g+y+`</svg>
`;return typeof u=="function"&&u(null,S),S},xd}var cv;function RC(){if(cv)return go;cv=1;const i=lC(),e=TC(),t=CC(),r=AC();function o(a,c,u,d,h){const p=[].slice.call(arguments,1),v=p.length,g=typeof p[v-1]=="function";if(!g&&!i())throw new Error("Callback required as last argument");if(g){if(v<2)throw new Error("Too few arguments provided");v===2?(h=u,u=c,c=d=void 0):v===3&&(c.getContext&&typeof h>"u"?(h=d,d=void 0):(h=d,d=u,u=c,c=void 0))}else{if(v<1)throw new Error("Too few arguments provided");return v===1?(u=c,c=d=void 0):v===2&&!c.getContext&&(d=u,u=c,c=void 0),new Promise(function(y,M){try{const E=e.create(u,d);y(a(E,c,d))}catch(E){M(E)}})}try{const y=e.create(u,d);h(null,a(y,c,d))}catch(y){h(y)}}return go.create=e.create,go.toCanvas=o.bind(null,t.render),go.toDataURL=o.bind(null,t.renderToDataURL),go.toString=o.bind(null,function(a,c,u){return r.render(a,u)}),go}var bC=RC();const PC=Zy(bC),NC=(i,e,t,r,o,a)=>{const c=Math.max(0,Math.min(a,r/2,o/2));i.beginPath(),i.moveTo(e+c,t),i.lineTo(e+r-c,t),i.quadraticCurveTo(e+r,t,e+r,t+c),i.lineTo(e+r,t+o-c),i.quadraticCurveTo(e+r,t+o,e+r-c,t+o),i.lineTo(e+c,t+o),i.quadraticCurveTo(e,t+o,e,t+o-c),i.lineTo(e,t+c),i.quadraticCurveTo(e,t,e+c,t),i.closePath()},An=(i,e,t,r,o,a)=>{const c=String(e??"").trim();if(!c)return r;let u=r;for(;u>o;){if(i.font=a(u),i.measureText(c).width<=t)return u;u-=1}return o},LC=(i,e,t,r=2)=>{const o=String(e??"").trim().replace(/\s+/g," ");if(!o)return[];const a=o.split(" "),c=[];let u="";for(let d=0;d<a.length;d++){const h=a[d],p=u?`${u} ${h}`:h;if(i.measureText(p).width<=t||!u)u=p;else if(c.push(u),u=h,c.length===r-1){let v=a.slice(d).join(" ");if(i.measureText(v).width>t){for(;v.length>1&&i.measureText(`${v}…`).width>t;)v=v.slice(0,-1).trimEnd();v=`${v}…`}return c.push(v),c}}return u&&c.push(u),c.slice(0,r)},y_=(i,e,t,r,o,a,c=.28)=>{if(!e||!e.width||!e.height)return;const u=Math.max(o/e.width,a/e.height),d=e.width*u,h=e.height*u,p=t+(o-d)/2,v=r+(a-h)*c;i.save(),i.beginPath(),i.rect(t,r,o,a),i.clip(),i.drawImage(e,p,v,d,h),i.restore()},Sd=(i,e,t,r,o,a,c={})=>{if(!e||!e.width||!e.height)return;const u=Math.min(2.4,Math.max(.4,(c==null?void 0:c.scale)??1.15)),d=Math.min(35,Math.max(-35,(c==null?void 0:c.rotation)??0)),h=Math.min(60,Math.max(-60,(c==null?void 0:c.offsetY)??0)),p=o*u,v=a*u,g=Math.min(p/e.width,v/e.height),y=e.width*g,M=e.height*g;i.save(),i.translate(t,r+h),d!==0&&i.rotate(d*Math.PI/180),i.drawImage(e,-y/2,-M/2,y,M),i.restore()},IC=(i,e,t,r,o)=>{i.save();const a=i.createLinearGradient(e,t,e,t+o);a.addColorStop(0,"#eef2f7"),a.addColorStop(1,"#dce4ee"),i.fillStyle=a,i.fillRect(e,t,r,o),i.beginPath(),i.rect(e,t,r,o),i.clip();const c=e+r/2;i.fillStyle="#b9c6d6",i.beginPath(),i.arc(c,t+o*.37,r*.19,0,Math.PI*2),i.fill(),i.beginPath(),i.ellipse(c,t+o*.94,r*.36,o*.31,0,Math.PI,Math.PI*2),i.fill(),i.restore()},DC=(i,e,t,r,o={})=>{const{watermark:a=!1,alpha:c=1}=o;i.save(),i.globalAlpha=c,i.translate(e,t);const u=a?"#0a3e7d":"#e6bc32",d=a?"#104e98":"#f2cf4e",h=a?"#0b4487":"#256b3a",p=a?"#093970":"#0f56a8",v=a?"#ffffff":"#faf7ea";if(i.beginPath(),i.arc(0,0,r,0,Math.PI*2),i.fillStyle=u,i.fill(),i.beginPath(),i.arc(0,0,r*.93,0,Math.PI*2),i.fillStyle=d,i.fill(),i.strokeStyle=a?"rgba(255,255,255,0.4)":"#8d6c12",i.lineWidth=Math.max(1.5,r*.025),i.beginPath(),i.arc(0,0,r*.92,0,Math.PI*2),i.stroke(),!a){i.fillStyle="#5c4508";const g=24;for(let y=0;y<g;y++){const M=y/g*Math.PI*2;i.beginPath(),i.arc(Math.cos(M)*r*.81,Math.sin(M)*r*.81,Math.max(1,r*.02),0,Math.PI*2),i.fill()}}i.beginPath(),i.arc(0,0,r*.69,0,Math.PI*2),i.fillStyle=h,i.fill(),i.beginPath(),i.arc(0,0,r*.61,0,Math.PI*2),i.fillStyle=p,i.fill(),i.beginPath(),i.moveTo(-r*.34,-r*.36),i.lineTo(r*.34,-r*.36),i.lineTo(r*.34,r*.08),i.quadraticCurveTo(r*.34,r*.4,0,r*.5),i.quadraticCurveTo(-r*.34,r*.4,-r*.34,r*.08),i.closePath(),i.fillStyle=a?"rgba(255,255,255,0.35)":"#1a4229",i.fill(),i.fillStyle=v,i.beginPath(),i.arc(0,-r*.12,r*.145,0,Math.PI*2),i.fill(),i.beginPath(),i.ellipse(0,r*.2,r*.23,r*.17,0,Math.PI,Math.PI*2),i.fill(),i.fillStyle=a?"rgba(255,255,255,0.75)":"#f8d85a",i.fillRect(-r*.16,r*.24,r*.32,r*.11),i.restore()},uv=(i,e,t,r,o,a=0)=>{i.save(),i.translate(e-r/2,t-o/2),i.strokeStyle="rgba(24, 24, 24, 0.86)",i.lineWidth=3.2,i.lineCap="round",i.lineJoin="round",i.beginPath(),a===0?(i.moveTo(r*.06,o*.64),i.bezierCurveTo(r*.18,o*.22,r*.3,o*.84,r*.34,o*.46),i.bezierCurveTo(r*.38,o*.14,r*.46,o*.82,r*.52,o*.44),i.bezierCurveTo(r*.58,o*.12,r*.62,o*.92,r*.68,o*.52),i.bezierCurveTo(r*.74,o*.3,r*.82,o*.68,r*.94,o*.46),i.moveTo(r*.14,o*.52),i.quadraticCurveTo(r*.52,o*.36,r*.92,o*.34)):a===1?(i.moveTo(r*.18,o*.76),i.bezierCurveTo(r*.16,o*.12,r*.34,o*.12,r*.28,o*.78),i.bezierCurveTo(r*.36,o*.42,r*.46,o*.78,r*.52,o*.44),i.bezierCurveTo(r*.58,o*.2,r*.68,o*.76,r*.82,o*.48)):(i.moveTo(r*.22,o*.74),i.bezierCurveTo(r*.26,o*.18,r*.44,o*.82,r*.48,o*.34),i.bezierCurveTo(r*.52,o*.08,r*.58,o*.82,r*.66,o*.48),i.bezierCurveTo(r*.72,o*.26,r*.78,o*.64,r*.84,o*.42)),i.stroke(),i.restore()},UC=(i,e,t,r,o,a,c={})=>{const u=String(e??"").trim();if(!u)return!1;let d;try{d=PC.create(u,{errorCorrectionLevel:"H"})}catch{return!1}const h=d.modules.size,p=2,v=o/(h+p*2),g=c.color||"#1a3f78";i.save(),i.fillStyle="#ffffff",i.fillRect(t,r,o,o),i.fillStyle=g;for(let y=0;y<h;y++)for(let M=0;M<h;M++)if(d.modules.get(y,M)){const E=t+(M+p)*v,S=r+(y+p)*v;i.fillRect(E,S,Math.ceil(v),Math.ceil(v))}if(typeof a=="function"){const y=t+o/2,M=r+o/2,E=o*.122,S=o*.106;i.beginPath(),i.arc(y,M,E,0,Math.PI*2),i.fillStyle="#ffffff",i.fill(),a(y,M,S)}return i.restore(),!0},an=i=>i==null?"":String(i).trim(),vo=(i,e,t,r,o,a={})=>{const{watermark:c=!1,alpha:u=1}=a;if(e&&e.width&&e.height){i.save(),i.globalAlpha=u,i.beginPath(),i.arc(t,r,o,0,Math.PI*2),i.clip(),y_(i,e,t-o,r-o,o*2,o*2,.5),i.restore();return}DC(i,t,r,o,{watermark:c,alpha:u})},FC=(i,e,t,r,o,a)=>{const c=Math.max(0,Math.min(a,r/2,o/2));i.beginPath(),i.moveTo(e,t),i.lineTo(e+r-c,t),i.quadraticCurveTo(e+r,t,e+r,t+c),i.lineTo(e+r,t+o-c),i.quadraticCurveTo(e+r,t+o,e+r-c,t+o),i.lineTo(e,t+o),i.closePath()},Bh={id:"jrmsu-classic",name:"JRMSU Classic",orientation:"portrait",width:1024,height:1440,defaultSealUrl:"./jrmsu-logo.png",defaultLanyard:{finish:"glossy",metal:"silver",strapColor:"#0b3b75",cornerRadius:.12,laceMode:"school"},defaultData:{republic:"Republic of the Philippines",university:"JOSE RIZAL MEMORIAL STATE UNIVERSITY",campus:"Tampilisan Campus",motto:"The Premier University in Zamboanga del Norte",idNumber:"TC-23-A-00921",fullName:"ROLDAN J. TURTOR",course:"BSIS",presidentName:"MARIA RIO ABDON-NAGUIT, Ph. D.",presidentTitle:"University President",emergencyHeader:"In case of emergency, please contact:",emergencyName:"Maria Dela Cruz",emergencyAddress:"Poblacion, Tampilisan, Zamboanga del Norte",emergencyPhone:"09171234567",studentSignatureLabel:"Student's Signature",officialOneName:"GEMARIE B. BAQUILLER, E.M.D",officialOneTitle:"Asso. Dean, Student Affairs & Services",officialTwoName:"DANA FAYE TALAMISAN SALUNDAGUIT, Ed. D",officialTwoTitle:"Campus Director",noticeTitle:"NON-TRANSFERABLE",noticeSubtitle:"VALID ONLY FOR THE SEMESTER AS INITIALED",showQr:!0,qrValue:""},renderFront(i,e={},t={},r={width:1024,height:1440}){var w;const{width:o,height:a}=r,c=o/2,u=i.createLinearGradient(0,0,0,180);u.addColorStop(0,"#0a88e8"),u.addColorStop(1,"#0472cf"),i.fillStyle=u,i.fillRect(0,0,o,180),i.save(),i.beginPath(),i.rect(0,0,o,180),i.clip();for(let L=0;L<7;L++)vo(i,t.seal,L*164+68,90,52,{watermark:!0,alpha:.06});i.restore(),i.fillStyle="#ffffff",i.fillRect(0,180,o,10);const d=i.createLinearGradient(0,190,0,436);d.addColorStop(0,"#fee238"),d.addColorStop(.6,"#f8d41f"),d.addColorStop(1,"#f0c512"),i.fillStyle=d,i.fillRect(0,190,o,246),i.save(),i.shadowColor="rgba(0, 24, 68, 0.2)",i.shadowBlur=10,i.shadowOffsetY=3,vo(i,t.seal,c,114,104,{watermark:!1,alpha:1}),i.restore(),i.textAlign="center",i.textBaseline="middle";const h=an(e.republic);if(h){const L=An(i,h,900,35,22,W=>`700 ${W}px "Libre Baskerville", Georgia, serif`);i.font=`700 ${L}px "Libre Baskerville", Georgia, serif`,i.fillStyle="#534510",i.fillText(h,c,250)}const p=an(e.university);if(p){const L=An(i,p,960,42,24,W=>`700 ${W}px "Libre Baskerville", Georgia, serif`);i.font=`700 ${L}px "Libre Baskerville", Georgia, serif`,i.fillStyle="#3d330b",i.fillText(p,c,298)}const v=an(e.campus);if(v){const L=An(i,v,880,36,22,W=>`700 ${W}px "Libre Baskerville", Georgia, serif`);i.font=`700 ${L}px "Libre Baskerville", Georgia, serif`,i.fillStyle="#4e4110",i.fillText(v,c,346)}const g=an(e.motto);if(g){const L=An(i,g,920,38,22,W=>`400 ${W}px "UnifrakturMaguntia", Georgia, serif`);i.font=`400 ${L}px "UnifrakturMaguntia", Georgia, serif`,i.fillStyle="#d1342c",i.fillText(g,c,396)}i.fillStyle="#ffffff",i.fillRect(0,436,o,10);const y=i.createLinearGradient(0,446,0,1202);y.addColorStop(0,"#0786e6"),y.addColorStop(.55,"#0572ce"),y.addColorStop(1,"#0462b8"),i.fillStyle=y,i.fillRect(0,446,o,756),i.save(),i.beginPath(),i.rect(0,446,o,756),i.clip();const M=164,E=160;for(let L=0;L<5;L++)for(let W=0;W<7;W++){const H=W*M+68,j=514+L*E;vo(i,t.seal,H,j,56,{watermark:!0,alpha:.08})}i.restore();const S=486,_=490,T=Math.round((o-S)/2),A=474;i.fillStyle="#ffffff",i.fillRect(T,A,S,_),t.photo&&t.photo.width&&t.photo.height?y_(i,t.photo,T,A,S,_,.25):IC(i,T,A,S,_),i.save(),i.shadowColor="rgba(0, 32, 84, 0.25)",i.shadowBlur=6,i.shadowOffsetY=2;const C=an(e.idNumber);if(C){const L=An(i,C,900,42,24,W=>`700 ${W}px "Libre Baskerville", Georgia, serif`);i.font=`700 ${L}px "Libre Baskerville", Georgia, serif`,i.fillStyle="#ffffff",i.fillText(C,c,1012)}const z=an(e.fullName).toUpperCase();if(z){const L=An(i,z,920,48,26,W=>`700 ${W}px "Libre Baskerville", Georgia, serif`);i.font=`700 ${L}px "Libre Baskerville", Georgia, serif`,i.fillStyle="#ffffff",i.fillText(z,c,1072)}const F=an(e.course).toUpperCase();if(F){const L=An(i,F,860,46,24,W=>`700 ${W}px "Libre Baskerville", Georgia, serif`);i.font=`700 ${L}px "Libre Baskerville", Georgia, serif`,i.fillStyle="#ffffff",i.fillText(F,c,1132)}i.restore(),i.fillStyle="#ffffff",i.fillRect(0,1202,o,16),i.fillStyle="#066bc4",i.fillRect(0,1218,o,10),i.fillStyle="#ffffff",i.fillRect(0,1228,o,8);const I=i.createLinearGradient(0,1236,0,a);I.addColorStop(0,"#fee238"),I.addColorStop(.6,"#f8d41f"),I.addColorStop(1,"#efc210"),i.fillStyle=I,i.fillRect(0,1236,o,a-1236);const k=an(e.presidentName);if(k){const L=An(i,k,950,42,22,W=>`400 ${W}px "Libre Baskerville", Georgia, serif`);i.font=`400 ${L}px "Libre Baskerville", Georgia, serif`,i.fillStyle="#3b320d",i.fillText(k,c,1344)}const b=an(e.presidentTitle);if(b){const L=An(i,b,880,36,20,W=>`400 ${W}px "Libre Baskerville", Georgia, serif`);i.font=`400 ${L}px "Libre Baskerville", Georgia, serif`,i.fillStyle="#3b320d",i.fillText(b,c,1396)}t.presidentSignature&&t.presidentSignature.width&&t.presidentSignature.height?Sd(i,t.presidentSignature,c,1292,540,148,(w=e.signatureAdjustments)==null?void 0:w.presidentSignature):k&&uv(i,c,1290,500,126,0)},renderBack(i,e={},t={},r={width:1024,height:1440}){var W,H,j;const{width:o,height:a}=r,c=o/2;i.fillStyle="#fafaf8",i.fillRect(0,0,o,a),vo(i,t.seal,c,780,360,{watermark:!0,alpha:.065});const u=656,d=68,h=(o-u)/2,p=42;NC(i,h,p,u,d,10),i.fillStyle="#d1333b",i.fill(),i.textAlign="center",i.textBaseline="middle";const v=an(e.emergencyHeader);if(v){const le=An(i,v,616,30,19,Q=>`700 ${Q}px "Libre Baskerville", Georgia, serif`);i.font=`700 ${le}px "Libre Baskerville", Georgia, serif`,i.fillStyle="#ffffff",i.fillText(v,c,p+d/2+1)}const g=an(e.emergencyName),y=an(e.emergencyAddress),M=an(e.emergencyPhone);let E=148;if(g){const le=An(i,g,840,30,20,Q=>`600 ${Q}px "Plus Jakarta Sans", Inter, sans-serif`);i.font=`600 ${le}px "Plus Jakarta Sans", Inter, sans-serif`,i.fillStyle="#2d2d2a",i.fillText(g,c,E),E+=42}if(y&&(i.font='500 28px "Plus Jakarta Sans", Inter, sans-serif',i.fillStyle="#333330",LC(i,y,840,2).forEach(Q=>{i.fillText(Q,c,E),E+=38})),M){const le=An(i,M,780,29,20,Q=>`500 ${Q}px "Plus Jakarta Sans", Inter, sans-serif`);i.font=`500 ${le}px "Plus Jakarta Sans", Inter, sans-serif`,i.fillStyle="#2f2f2c",i.fillText(M,c,E+2)}const S=640;i.strokeStyle="#383835",i.lineWidth=2.4,i.beginPath(),i.moveTo(112,S),i.lineTo(o-112,S),i.stroke();const _=an(e.studentSignatureLabel);_&&(i.font='400 33px "Libre Baskerville", Georgia, serif',i.fillStyle="#333330",i.fillText(_,c,S+40)),t.studentSignature&&t.studentSignature.width&&t.studentSignature.height&&Sd(i,t.studentSignature,c,S-36,580,164,(W=e.signatureAdjustments)==null?void 0:W.studentSignature);const T=(le,Q,J,V,oe,te)=>{const B=an(le),se=an(Q);if(B){const Ue=An(i,B,920,33,20,ne=>`700 ${ne}px "Libre Baskerville", Georgia, serif`);i.font=`700 ${Ue}px "Libre Baskerville", Georgia, serif`,i.fillStyle="#222220",i.fillText(B,c,oe+12)}if(se){const Ue=An(i,se,900,31,19,ne=>`italic 400 ${ne}px "Libre Baskerville", Georgia, serif`);i.font=`italic 400 ${Ue}px "Libre Baskerville", Georgia, serif`,i.fillStyle="#3a3a36",i.fillText(se,c,oe+56)}J&&J.width&&J.height?Sd(i,J,c,oe-40,440,140,V):B&&uv(i,c,oe-40,320,102,te)};T(e.officialOneName,e.officialOneTitle,t.officialOneSignature,(H=e.signatureAdjustments)==null?void 0:H.officialOneSignature,844,1),T(e.officialTwoName,e.officialTwoTitle,t.officialTwoSignature,(j=e.signatureAdjustments)==null?void 0:j.officialTwoSignature,1060,2);const A=0,C=1266,z=720;FC(i,A,C,z,128,14),i.fillStyle="#d1333b",i.fill();const I=z/2,k=an(e.noticeTitle);if(k){const le=An(i,k,z-36,46,24,Q=>`700 ${Q}px "Libre Baskerville", Georgia, serif`);i.font=`700 ${le}px "Libre Baskerville", Georgia, serif`,i.fillStyle="#ffffff",i.fillText(k,I,C+50)}const b=an(e.noticeSubtitle);if(b){const le=An(i,b,z-36,22,14,Q=>`600 ${Q}px "Plus Jakarta Sans", Inter, sans-serif`);i.font=`600 ${le}px "Plus Jakarta Sans", Inter, sans-serif`,i.fillStyle="rgba(255, 255, 255, 0.94)",i.fillText(b,I,C+96)}const w=e.showQr!==!1,L=an(e.qrValue)||an(e.idNumber);w&&L&&UC(i,L,742,1154,252,(le,Q,J)=>vo(i,t.seal,le,Q,J,{watermark:!1,alpha:1}),{color:"#1a3f78"})},renderStrap(i,e={},t={},r={width:840,height:192,strapColor:"#0b3b75"}){const o=r.width||840,a=r.height||192,c=r.strapColor||"#0b3b75";i.fillStyle=c,i.fillRect(0,0,o,a);const u=i.createLinearGradient(0,0,0,a);u.addColorStop(0,"rgba(255, 255, 255, 0.08)"),u.addColorStop(.5,"rgba(255, 255, 255, 0.02)"),u.addColorStop(1,"rgba(0, 0, 0, 0.18)"),i.fillStyle=u,i.fillRect(0,0,o,a),i.save(),i.fillStyle="rgba(255, 255, 255, 0.045)";for(let _=-a;_<o+a;_+=64)i.beginPath(),i.moveTo(_,0),i.lineTo(_+22,0),i.lineTo(_+22-a*.45,a),i.lineTo(_-a*.45,a),i.closePath(),i.fill();i.restore(),i.fillStyle="#f4ca26",i.fillRect(0,10,o,10),i.fillRect(0,a-20,o,10),i.fillStyle="rgba(255, 255, 255, 0.85)",i.fillRect(0,23,o,3),i.fillRect(0,a-26,o,3),i.save(),i.fillStyle="#f4ca26",i.beginPath(),i.moveTo(o-74,28),i.lineTo(o-54,28),i.lineTo(o-80,a-28),i.lineTo(o-100,a-28),i.closePath(),i.fill(),i.fillStyle="rgba(255, 255, 255, 0.85)",i.beginPath(),i.moveTo(o-42,28),i.lineTo(o-32,28),i.lineTo(o-58,a-28),i.lineTo(o-68,a-28),i.closePath(),i.fill(),i.restore();const d=104,h=a/2;i.save(),i.beginPath(),i.arc(d,h,54,0,Math.PI*2),i.fillStyle="#ffffff",i.fill(),i.restore(),vo(i,t.seal,d,h,51,{watermark:!1,alpha:1});const p=186,v=o-p-118,g=(an(e.university)||"JOSE RIZAL MEMORIAL STATE UNIVERSITY").toUpperCase(),y=(an(e.campus)||"TAMPILISAN CAMPUS").toUpperCase();i.textAlign="left",i.textBaseline="middle";const M=An(i,g,v,36,22,_=>`800 ${_}px "Plus Jakarta Sans", Inter, sans-serif`);i.font=`800 ${M}px "Plus Jakarta Sans", Inter, sans-serif`,i.fillStyle="#ffffff",i.fillText(g,p,a*.4);const E=`${y}  •  THE PREMIER UNIVERSITY`,S=An(i,E,v,23,15,_=>`700 ${_}px "Plus Jakarta Sans", Inter, sans-serif`);i.font=`700 ${S}px "Plus Jakarta Sans", Inter, sans-serif`,i.fillStyle="#fae054",i.fillText(E,p,a*.69)}},OC=[Bh],kC=Bh.id,BC=i=>OC.find(e=>e.id===i)||Bh,vs=new Map,Ta=new Map,zC=i=>{if(!i)return Promise.resolve(null);if(vs.has(i))return vs.get(i);const e=new Promise(t=>{const r=new Image;r.crossOrigin="anonymous",r.decoding="async",r.onload=()=>{Ta.set(i,r),t(r)},r.onerror=()=>{vs.delete(i),Ta.delete(i),t(null)},r.src=i});if(vs.size>40){const t=vs.keys().next().value;t&&(vs.delete(t),Ta.delete(t))}return vs.set(i,e),e},Md=["photo","seal","studentSignature","presidentSignature","officialOneSignature","officialTwoSignature"],VC=['400 32px "Libre Baskerville"','700 36px "Libre Baskerville"','italic 400 28px "Libre Baskerville"','600 30px "Plus Jakarta Sans"','700 38px "Plus Jakarta Sans"','800 48px "Plus Jakarta Sans"','400 36px "UnifrakturMaguntia"'],HC=(i,e,t={},r={})=>{var E;const[o,a]=Qe.useState({frontUrl:"",backUrl:"",strapUrl:""}),[c,u]=Qe.useState(0),d=Qe.useRef(null),h=Qe.useRef(null),p=Qe.useRef(null),v=Qe.useRef(o);v.current=o;const g=(r==null?void 0:r.laceMode)||"school",y=(r==null?void 0:r.strapColor)||((E=i==null?void 0:i.defaultLanyard)==null?void 0:E.strapColor)||"#0b3b75";Qe.useEffect(()=>{var A,C;let S=!0;const _=typeof document<"u"?document.fonts:null;if(!_)return;const T=()=>{S&&u(z=>z+1)};return typeof _.load=="function"&&Promise.allSettled(VC.map(z=>_.load(z))).then(T),(A=_.ready)==null||A.then(T),(C=_.addEventListener)==null||C.call(_,"loadingdone",T),()=>{var z;S=!1,(z=_.removeEventListener)==null||z.call(_,"loadingdone",T)}},[]),Qe.useEffect(()=>{if(!i||typeof document>"u")return;let S=!1,_=0;const T=(t==null?void 0:t.seal)||i.defaultSealUrl||null,A=Object.fromEntries(Md.map(I=>[I,I==="seal"?T:(t==null?void 0:t[I])||null])),C=I=>{if(S)return;_&&typeof cancelAnimationFrame=="function"&&cancelAnimationFrame(_);const k=()=>{if(S)return;const b=i.width||1024,w=i.height||1440;d.current||(d.current=document.createElement("canvas")),h.current||(h.current=document.createElement("canvas"));const L=d.current,W=h.current;(L.width!==b||L.height!==w)&&(L.width=b,L.height=w),(W.width!==b||W.height!==w)&&(W.width=b,W.height=w);const H=L.getContext("2d"),j=W.getContext("2d");if(!H||!j)return;H.clearRect(0,0,b,w),j.clearRect(0,0,b,w),i.renderFront(H,e,I,{width:b,height:w}),i.renderBack(j,e,I,{width:b,height:w});const le=L.toDataURL("image/png"),Q=W.toDataURL("image/png");let J="";if(g==="custom"&&(t!=null&&t.strapImage))J=t.strapImage;else if(g==="school"&&typeof i.renderStrap=="function"){p.current||(p.current=document.createElement("canvas"));const V=p.current,oe=840,te=192;(V.width!==oe||V.height!==te)&&(V.width=oe,V.height=te);const B=V.getContext("2d");B&&(B.clearRect(0,0,oe,te),i.renderStrap(B,e,I,{width:oe,height:te,strapColor:y}),J=V.toDataURL("image/png"))}a(V=>V.frontUrl===le&&V.backUrl===Q&&V.strapUrl===J?V:{frontUrl:le,backUrl:Q,strapUrl:J})};typeof requestAnimationFrame=="function"?_=requestAnimationFrame(k):k()},z=Object.fromEntries(Md.map(I=>[I,A[I]&&Ta.get(A[I])||null]));C(z);const F=Md.filter(I=>A[I]&&!Ta.has(A[I]));return F.length>0&&Promise.all(F.map(async I=>[I,await zC(A[I])])).then(I=>{if(S)return;const k={...z,...Object.fromEntries(I)};C(k)}),()=>{S=!0,_&&typeof cancelAnimationFrame=="function"&&cancelAnimationFrame(_)}},[i,e,t,g,y,c]);const M=Qe.useCallback((S="front",_)=>{const T=S==="back"?v.current.backUrl:v.current.frontUrl;if(!T||typeof document>"u")return;const A=document.createElement("a");A.href=T,A.download=_||`student-id-${S}.png`,document.body.appendChild(A),A.click(),document.body.removeChild(A)},[]);return{frontUrl:o.frontUrl,backUrl:o.backUrl,strapUrl:o.strapUrl,downloadFace:M}},GC=i=>String(i||"student-id").trim().toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"")||"student-id",WC=()=>{const[i]=Qe.useState(kC),e=Qe.useMemo(()=>BC(i),[i]),[t,r]=Qe.useState("lanyard-3d"),[o,a]=Qe.useState(()=>({...e.defaultData})),[c,u]=Qe.useState({}),[d,h]=Qe.useState(()=>({...e.defaultLanyard})),[p,v]=Qe.useState("front"),[g,y]=Qe.useState(!1),[M,E]=Qe.useState(!1),{frontUrl:S,backUrl:_,strapUrl:T,downloadFace:A}=HC(e,o,c,d),C=Qe.useCallback((W,H)=>{a(j=>({...j,[W]:H}))},[]),z=Qe.useCallback((W,H)=>{u(j=>({...j,[W]:H}))},[]),F=Qe.useCallback((W,H)=>{a(j=>({...j,signatureAdjustments:{...j.signatureAdjustments||{},[W]:H}}))},[]),I=Qe.useCallback((W,H)=>{h(j=>({...j,[W]:H}))},[]),k=Qe.useCallback(()=>{a({...e.defaultData}),u({}),h({...e.defaultLanyard}),v("front")},[e]),b=Qe.useCallback(W=>{const H=GC(o.idNumber||o.fullName);A(W,`${H}-${W}.png`)},[o.idNumber,o.fullName,A]),w=Qe.useCallback(()=>{E(!0)},[]),L=p==="back"?_:S;return D.jsxs("div",{className:"studio-shell",children:[D.jsx(J2,{templateName:e.name,idType:t,side:p,data:o,assets:c,onIdTypeChange:r,onSideChange:v,onDataChange:C,onAssetChange:z,onSignatureAdjust:F,onOpenSettings:()=>y(!0),onReset:k,onDownload:b}),D.jsxs("main",{className:"studio-stage","aria-label":"3D ID card preview",children:[D.jsx("div",{className:"stage-grid-bg","aria-hidden":"true"}),D.jsx(tC,{}),t==="lanyard-badge"?D.jsx(B2,{className:"stage-lanyard",front:S?D.jsx("img",{src:S,alt:"Student ID front preview",className:"lanyard-badge-face-img"}):void 0,back:_?D.jsx("img",{src:_,alt:"Student ID back preview",className:"lanyard-badge-face-img"}):void 0,strapColor:d.strapColor,strapImage:T||void 0,inkColor:"#f4ca26",strapText:o.university||"Jose Rizal Memorial State University",strapLabel:(o.campus||"Tampilisan Campus").toUpperCase(),metal:d.metal,cornerRadius:d.cornerRadius??.12,aspectRatio:(e.height||1440)/(e.width||1024),cardWidth:256,height:"100%",flipButton:!1,side:p,onSideChange:v}):M?D.jsx("div",{className:"stage-fallback",children:L&&D.jsx("img",{src:L,alt:`Student ID ${p} preview`,className:"stage-fallback-card"})}):D.jsx(y2,{className:"stage-lanyard",frontImage:S||void 0,backImage:_||void 0,orientation:e.orientation,finish:d.finish,metal:d.metal,strapColor:d.strapColor,strapImage:T||void 0,cornerRadius:d.cornerRadius??.12,size:.6,strapLength:.35,side:p,onSideChange:v,onWebGLError:w}),D.jsx(aC,{side:p,onSideChange:v,idType:t,onIdTypeChange:r})]}),D.jsx(oC,{open:g,template:e,data:o,assets:c,lanyardStyle:d,onDataChange:C,onAssetChange:z,onSignatureAdjust:F,onLanyardChange:I,onClose:()=>y(!1)})]})};ax.createRoot(document.getElementById("root")).render(D.jsx(Qe.StrictMode,{children:D.jsx(WC,{})}));
