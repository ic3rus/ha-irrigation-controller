function t(t,e,i,s){var n,o=arguments.length,r=o<3?e:null===s?s=Object.getOwnPropertyDescriptor(e,i):s;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)r=Reflect.decorate(t,e,i,s);else for(var a=t.length-1;a>=0;a--)(n=t[a])&&(r=(o<3?n(r):o>3?n(e,i,r):n(e,i))||r);return o>3&&r&&Object.defineProperty(e,i,r),r}var e,i,s,n,o;"function"==typeof SuppressedError&&SuppressedError,function(t){t.language="language",t.system="system",t.comma_decimal="comma_decimal",t.decimal_comma="decimal_comma",t.space_comma="space_comma",t.none="none"}(e||(e={})),function(t){t.language="language",t.system="system",t.am_pm="12",t.twenty_four="24"}(i||(i={})),function(t){t.local="local",t.server="server"}(s||(s={})),function(t){t.language="language",t.system="system",t.DMY="DMY",t.MDY="MDY",t.YMD="YMD"}(n||(n={})),function(t){t.language="language",t.monday="monday",t.tuesday="tuesday",t.wednesday="wednesday",t.thursday="thursday",t.friday="friday",t.saturday="saturday",t.sunday="sunday"}(o||(o={}));const r=t=>{if(t.time_format===i.language||t.time_format===i.system){const e=t.time_format===i.language?t.language:void 0,s=(new Date).toLocaleString(e);return s.includes("AM")||s.includes("PM")}return t.time_format===i.am_pm},a=t=>new Intl.DateTimeFormat(t.language,{hour:"numeric",minute:"2-digit",hour12:r(t)}),c=globalThis,l=c.ShadowRoot&&(void 0===c.ShadyCSS||c.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,h=Symbol(),d=new WeakMap;let u=class{constructor(t,e,i){if(this._$cssResult$=!0,i!==h)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o;const e=this.t;if(l&&void 0===t){const i=void 0!==e&&1===e.length;i&&(t=d.get(e)),void 0===t&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),i&&d.set(e,t))}return t}toString(){return this.cssText}};const p=(t,...e)=>{const i=1===t.length?t[0]:e.reduce((e,i,s)=>e+(t=>{if(!0===t._$cssResult$)return t.cssText;if("number"==typeof t)return t;throw Error("Value passed to 'css' function must be a 'css' function result: "+t+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+t[s+1],t[0]);return new u(i,t,h)},m=l?t=>t:t=>t instanceof CSSStyleSheet?(t=>{let e="";for(const i of t.cssRules)e+=i.cssText;return(t=>new u("string"==typeof t?t:t+"",void 0,h))(e)})(t):t,{is:f,defineProperty:g,getOwnPropertyDescriptor:_,getOwnPropertyNames:y,getOwnPropertySymbols:v,getPrototypeOf:$}=Object,b=globalThis,w=b.trustedTypes,x=w?w.emptyScript:"",A=b.reactiveElementPolyfillSupport,k=(t,e)=>t,S={toAttribute(t,e){switch(e){case Boolean:t=t?x:null;break;case Object:case Array:t=null==t?t:JSON.stringify(t)}return t},fromAttribute(t,e){let i=t;switch(e){case Boolean:i=null!==t;break;case Number:i=null===t?null:Number(t);break;case Object:case Array:try{i=JSON.parse(t)}catch(t){i=null}}return i}},E=(t,e)=>!f(t,e),C={attribute:!0,type:String,converter:S,reflect:!1,useDefault:!1,hasChanged:E};Symbol.metadata??=Symbol("metadata"),b.litPropertyMetadata??=new WeakMap;let M=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=C){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){const i=Symbol(),s=this.getPropertyDescriptor(t,i,e);void 0!==s&&g(this.prototype,t,s)}}static getPropertyDescriptor(t,e,i){const{get:s,set:n}=_(this.prototype,t)??{get(){return this[e]},set(t){this[e]=t}};return{get:s,set(e){const o=s?.call(this);n?.call(this,e),this.requestUpdate(t,o,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??C}static _$Ei(){if(this.hasOwnProperty(k("elementProperties")))return;const t=$(this);t.finalize(),void 0!==t.l&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(k("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(k("properties"))){const t=this.properties,e=[...y(t),...v(t)];for(const i of e)this.createProperty(i,t[i])}const t=this[Symbol.metadata];if(null!==t){const e=litPropertyMetadata.get(t);if(void 0!==e)for(const[t,i]of e)this.elementProperties.set(t,i)}this._$Eh=new Map;for(const[t,e]of this.elementProperties){const i=this._$Eu(t,e);void 0!==i&&this._$Eh.set(i,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){const e=[];if(Array.isArray(t)){const i=new Set(t.flat(1/0).reverse());for(const t of i)e.unshift(m(t))}else void 0!==t&&e.push(m(t));return e}static _$Eu(t,e){const i=e.attribute;return!1===i?void 0:"string"==typeof i?i:"string"==typeof t?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),void 0!==this.renderRoot&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){const t=new Map,e=this.constructor.elementProperties;for(const i of e.keys())this.hasOwnProperty(i)&&(t.set(i,this[i]),delete this[i]);t.size>0&&(this._$Ep=t)}createRenderRoot(){const t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return((t,e)=>{if(l)t.adoptedStyleSheets=e.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(const i of e){const e=document.createElement("style"),s=c.litNonce;void 0!==s&&e.setAttribute("nonce",s),e.textContent=i.cssText,t.appendChild(e)}})(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,i){this._$AK(t,i)}_$ET(t,e){const i=this.constructor.elementProperties.get(t),s=this.constructor._$Eu(t,i);if(void 0!==s&&!0===i.reflect){const n=(void 0!==i.converter?.toAttribute?i.converter:S).toAttribute(e,i.type);this._$Em=t,null==n?this.removeAttribute(s):this.setAttribute(s,n),this._$Em=null}}_$AK(t,e){const i=this.constructor,s=i._$Eh.get(t);if(void 0!==s&&this._$Em!==s){const t=i.getPropertyOptions(s),n="function"==typeof t.converter?{fromAttribute:t.converter}:void 0!==t.converter?.fromAttribute?t.converter:S;this._$Em=s;const o=n.fromAttribute(e,t.type);this[s]=o??this._$Ej?.get(s)??o,this._$Em=null}}requestUpdate(t,e,i,s=!1,n){if(void 0!==t){const o=this.constructor;if(!1===s&&(n=this[t]),i??=o.getPropertyOptions(t),!((i.hasChanged??E)(n,e)||i.useDefault&&i.reflect&&n===this._$Ej?.get(t)&&!this.hasAttribute(o._$Eu(t,i))))return;this.C(t,e,i)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(t,e,{useDefault:i,reflect:s,wrapped:n},o){i&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,o??e??this[t]),!0!==n||void 0!==o)||(this._$AL.has(t)||(this.hasUpdated||i||(e=void 0),this._$AL.set(t,e)),!0===s&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}const t=this.scheduleUpdate();return null!=t&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[t,e]of this._$Ep)this[t]=e;this._$Ep=void 0}const t=this.constructor.elementProperties;if(t.size>0)for(const[e,i]of t){const{wrapped:t}=i,s=this[e];!0!==t||this._$AL.has(e)||void 0===s||this.C(e,void 0,i,s)}}let t=!1;const e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(e)):this._$EM()}catch(e){throw t=!1,this._$EM(),e}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(t){}firstUpdated(t){}};M.elementStyles=[],M.shadowRootOptions={mode:"open"},M[k("elementProperties")]=new Map,M[k("finalized")]=new Map,A?.({ReactiveElement:M}),(b.reactiveElementVersions??=[]).push("2.1.2");const T=globalThis,P=t=>t,N=T.trustedTypes,z=N?N.createPolicy("lit-html",{createHTML:t=>t}):void 0,U="$lit$",D=`lit$${Math.random().toFixed(9).slice(2)}$`,O="?"+D,R=`<${O}>`,H=document,I=()=>H.createComment(""),j=t=>null===t||"object"!=typeof t&&"function"!=typeof t,L=Array.isArray,V="[ \t\n\f\r]",B=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,W=/-->/g,F=/>/g,q=RegExp(`>|${V}(?:([^\\s"'>=/]+)(${V}*=${V}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),Y=/'/g,Z=/"/g,G=/^(?:script|style|textarea|title)$/i,J=t=>(e,...i)=>({_$litType$:t,strings:e,values:i}),K=J(1),X=J(2),Q=Symbol.for("lit-noChange"),tt=Symbol.for("lit-nothing"),et=new WeakMap,it=H.createTreeWalker(H,129);function st(t,e){if(!L(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==z?z.createHTML(e):e}const nt=(t,e)=>{const i=t.length-1,s=[];let n,o=2===e?"<svg>":3===e?"<math>":"",r=B;for(let e=0;e<i;e++){const i=t[e];let a,c,l=-1,h=0;for(;h<i.length&&(r.lastIndex=h,c=r.exec(i),null!==c);)h=r.lastIndex,r===B?"!--"===c[1]?r=W:void 0!==c[1]?r=F:void 0!==c[2]?(G.test(c[2])&&(n=RegExp("</"+c[2],"g")),r=q):void 0!==c[3]&&(r=q):r===q?">"===c[0]?(r=n??B,l=-1):void 0===c[1]?l=-2:(l=r.lastIndex-c[2].length,a=c[1],r=void 0===c[3]?q:'"'===c[3]?Z:Y):r===Z||r===Y?r=q:r===W||r===F?r=B:(r=q,n=void 0);const d=r===q&&t[e+1].startsWith("/>")?" ":"";o+=r===B?i+R:l>=0?(s.push(a),i.slice(0,l)+U+i.slice(l)+D+d):i+D+(-2===l?e:d)}return[st(t,o+(t[i]||"<?>")+(2===e?"</svg>":3===e?"</math>":"")),s]};class ot{constructor({strings:t,_$litType$:e},i){let s;this.parts=[];let n=0,o=0;const r=t.length-1,a=this.parts,[c,l]=nt(t,e);if(this.el=ot.createElement(c,i),it.currentNode=this.el.content,2===e||3===e){const t=this.el.content.firstChild;t.replaceWith(...t.childNodes)}for(;null!==(s=it.nextNode())&&a.length<r;){if(1===s.nodeType){if(s.hasAttributes())for(const t of s.getAttributeNames())if(t.endsWith(U)){const e=l[o++],i=s.getAttribute(t).split(D),r=/([.?@])?(.*)/.exec(e);a.push({type:1,index:n,name:r[2],strings:i,ctor:"."===r[1]?ht:"?"===r[1]?dt:"@"===r[1]?ut:lt}),s.removeAttribute(t)}else t.startsWith(D)&&(a.push({type:6,index:n}),s.removeAttribute(t));if(G.test(s.tagName)){const t=s.textContent.split(D),e=t.length-1;if(e>0){s.textContent=N?N.emptyScript:"";for(let i=0;i<e;i++)s.append(t[i],I()),it.nextNode(),a.push({type:2,index:++n});s.append(t[e],I())}}}else if(8===s.nodeType)if(s.data===O)a.push({type:2,index:n});else{let t=-1;for(;-1!==(t=s.data.indexOf(D,t+1));)a.push({type:7,index:n}),t+=D.length-1}n++}}static createElement(t,e){const i=H.createElement("template");return i.innerHTML=t,i}}function rt(t,e,i=t,s){if(e===Q)return e;let n=void 0!==s?i._$Co?.[s]:i._$Cl;const o=j(e)?void 0:e._$litDirective$;return n?.constructor!==o&&(n?._$AO?.(!1),void 0===o?n=void 0:(n=new o(t),n._$AT(t,i,s)),void 0!==s?(i._$Co??=[])[s]=n:i._$Cl=n),void 0!==n&&(e=rt(t,n._$AS(t,e.values),n,s)),e}class at{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){const{el:{content:e},parts:i}=this._$AD,s=(t?.creationScope??H).importNode(e,!0);it.currentNode=s;let n=it.nextNode(),o=0,r=0,a=i[0];for(;void 0!==a;){if(o===a.index){let e;2===a.type?e=new ct(n,n.nextSibling,this,t):1===a.type?e=new a.ctor(n,a.name,a.strings,this,t):6===a.type&&(e=new pt(n,this,t)),this._$AV.push(e),a=i[++r]}o!==a?.index&&(n=it.nextNode(),o++)}return it.currentNode=H,s}p(t){let e=0;for(const i of this._$AV)void 0!==i&&(void 0!==i.strings?(i._$AI(t,i,e),e+=i.strings.length-2):i._$AI(t[e])),e++}}class ct{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,i,s){this.type=2,this._$AH=tt,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=i,this.options=s,this._$Cv=s?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode;const e=this._$AM;return void 0!==e&&11===t?.nodeType&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=rt(this,t,e),j(t)?t===tt||null==t||""===t?(this._$AH!==tt&&this._$AR(),this._$AH=tt):t!==this._$AH&&t!==Q&&this._(t):void 0!==t._$litType$?this.$(t):void 0!==t.nodeType?this.T(t):(t=>L(t)||"function"==typeof t?.[Symbol.iterator])(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==tt&&j(this._$AH)?this._$AA.nextSibling.data=t:this.T(H.createTextNode(t)),this._$AH=t}$(t){const{values:e,_$litType$:i}=t,s="number"==typeof i?this._$AC(t):(void 0===i.el&&(i.el=ot.createElement(st(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===s)this._$AH.p(e);else{const t=new at(s,this),i=t.u(this.options);t.p(e),this.T(i),this._$AH=t}}_$AC(t){let e=et.get(t.strings);return void 0===e&&et.set(t.strings,e=new ot(t)),e}k(t){L(this._$AH)||(this._$AH=[],this._$AR());const e=this._$AH;let i,s=0;for(const n of t)s===e.length?e.push(i=new ct(this.O(I()),this.O(I()),this,this.options)):i=e[s],i._$AI(n),s++;s<e.length&&(this._$AR(i&&i._$AB.nextSibling,s),e.length=s)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){const e=P(t).nextSibling;P(t).remove(),t=e}}setConnected(t){void 0===this._$AM&&(this._$Cv=t,this._$AP?.(t))}}class lt{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,i,s,n){this.type=1,this._$AH=tt,this._$AN=void 0,this.element=t,this.name=e,this._$AM=s,this.options=n,i.length>2||""!==i[0]||""!==i[1]?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=tt}_$AI(t,e=this,i,s){const n=this.strings;let o=!1;if(void 0===n)t=rt(this,t,e,0),o=!j(t)||t!==this._$AH&&t!==Q,o&&(this._$AH=t);else{const s=t;let r,a;for(t=n[0],r=0;r<n.length-1;r++)a=rt(this,s[i+r],e,r),a===Q&&(a=this._$AH[r]),o||=!j(a)||a!==this._$AH[r],a===tt?t=tt:t!==tt&&(t+=(a??"")+n[r+1]),this._$AH[r]=a}o&&!s&&this.j(t)}j(t){t===tt?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}}class ht extends lt{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===tt?void 0:t}}class dt extends lt{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==tt)}}class ut extends lt{constructor(t,e,i,s,n){super(t,e,i,s,n),this.type=5}_$AI(t,e=this){if((t=rt(this,t,e,0)??tt)===Q)return;const i=this._$AH,s=t===tt&&i!==tt||t.capture!==i.capture||t.once!==i.once||t.passive!==i.passive,n=t!==tt&&(i===tt||s);s&&this.element.removeEventListener(this.name,this,i),n&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}}class pt{constructor(t,e,i){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(t){rt(this,t)}}const mt=T.litHtmlPolyfillSupport;mt?.(ot,ct),(T.litHtmlVersions??=[]).push("3.3.3");const ft=globalThis;class gt extends M{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){const e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=((t,e,i)=>{const s=i?.renderBefore??e;let n=s._$litPart$;if(void 0===n){const t=i?.renderBefore??null;s._$litPart$=n=new ct(e.insertBefore(I(),t),t,void 0,i??{})}return n._$AI(t),n})(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return Q}}gt._$litElement$=!0,gt.finalized=!0,ft.litElementHydrateSupport?.({LitElement:gt});const _t=ft.litElementPolyfillSupport;_t?.({LitElement:gt}),(ft.litElementVersions??=[]).push("4.2.2");const yt={attribute:!0,type:String,converter:S,reflect:!1,hasChanged:E},vt=(t=yt,e,i)=>{const{kind:s,metadata:n}=i;let o=globalThis.litPropertyMetadata.get(n);if(void 0===o&&globalThis.litPropertyMetadata.set(n,o=new Map),"setter"===s&&((t=Object.create(t)).wrapped=!0),o.set(i.name,t),"accessor"===s){const{name:s}=i;return{set(i){const n=e.get.call(this);e.set.call(this,i),this.requestUpdate(s,n,t,!0,i)},init(e){return void 0!==e&&this.C(s,void 0,t,e),e}}}if("setter"===s){const{name:s}=i;return function(i){const n=this[s];e.call(this,i),this.requestUpdate(s,n,t,!0,i)}}throw Error("Unsupported decorator location: "+s)};function $t(t){return function(t){return(e,i)=>"object"==typeof i?vt(t,e,i):((t,e,i)=>{const s=e.hasOwnProperty(i);return e.constructor.createProperty(i,t),s?Object.getOwnPropertyDescriptor(e,i):void 0})(t,e,i)}({...t,state:!0,attribute:!1})}function bt(t,e=Date.now()){return e+(t??0)}const wt="0.1.5",xt="ha-irrigation-timeline-card",At="Irrigation",kt=["show_title","show_history","show_health"],St=[{name:"title",selector:{text:{}}},{name:"entry_id",selector:{config_entry:{integration:"ha_irrigation_controller"}}},...kt.map(t=>({name:t,default:!0,selector:{boolean:{}}}))],Et={title:"Title",entry_id:"Controller",show_title:"Show title",show_history:"Show the last 7 days",show_health:"Show health"},Ct={title:`The card's heading; reads "${At}" when empty. Use Show title to hide it.`,entry_id:"The irrigation controller this card reads. Leave it empty to find it by itself, or pin it explicitly.",show_title:"Whether the heading is shown. Off, the health chip keeps the header to itself.",show_history:"The outcome of each cycle over the last seven days, under today's timeline.",show_health:"The health chip in the header and the banner listing open anomalies. Users who are not administrators have no other health surface."};function Mt(t){if(null===t||"object"!=typeof t)throw new Error(`${xt}: invalid configuration`);const e=t;if(void 0!==e.entry_id&&"string"!=typeof e.entry_id)throw new Error(`${xt}: invalid configuration (entry_id must be a string)`);for(const t of kt)if(void 0!==e[t]&&"boolean"!=typeof e[t])throw new Error(`${xt}: invalid configuration (${t} must be a boolean)`)}function Tt(t,e){return Object.hasOwn(t,e)?t[e]:void 0}function Pt(t){const e=t?.entry_id?.trim();return void 0===e||""===e?void 0:e}function Nt(t){return!1!==t?.show_title}function zt(t){return!1!==t?.show_history}function Ut(t){return!1!==t?.show_health}const Dt={pump_on_unconfirmed:{icon:"mdi:water-pump-off",label:"Pump did not confirm turning on"},pump_off_unconfirmed:{icon:"mdi:water-pump",label:"Pump did not confirm turning off"},valve_open_unconfirmed:{icon:"mdi:valve-closed",label:"Valve did not confirm opening"},valve_close_unconfirmed:{icon:"mdi:valve-open",label:"Valve did not confirm closing"},journal_save_failed:{icon:"mdi:content-save-alert",label:"Cycle journal could not be saved"},configured_entity_missing:{icon:"mdi:link-off",label:"Configured entity is missing"},cycle_interrupted:{icon:"mdi:power-plug-off",label:"A cycle was interrupted"},cycle_recovered:{icon:"mdi:backup-restore",label:"A cycle was recovered at startup"},missed_cycle:{icon:"mdi:alert-circle",label:"A scheduled cycle did not run"},manual_valve_timeout:{icon:"mdi:timer-off",label:"A switch left open by hand was closed"}},Ot={icon:"mdi:help-circle",label:"Unknown anomaly"},Rt="mdi:check-circle-outline",Ht="All is well",It="mdi:alert";function jt(t){return"string"==typeof t&&""!==t?t:void 0}function Lt(t,e){const i=jt(t.zone_id);if(void 0!==i){const t=Array.isArray(e.plan?.zones)?e.plan.zones:[];return t.find(t=>t.zone_id===i)?.name??i}return jt(t.entity_id)??jt(t.role)??null}function Vt(t){const e=Array.isArray(t.health?.open)?t.health.open:[],i=[];for(const s of e){if(null===s||"object"!=typeof s)continue;const e=s,n=jt(e.anomaly);void 0!==n&&i.push({kind:n,visual:Object.hasOwn(Dt,n)?Dt[n]:Ot,subject:Lt(e,t)})}return{state:0===i.length?"nominal":"anomaly",items:i}}function Bt(t){return t<=0?Ht:1===t?"1 issue needs attention":`${t} issues need attention`}const Wt={morning:"Morning",evening:"Evening"},Ft={ran:{icon:"mdi:check-circle",label:"Ran",anomaly:!1},reduced:{icon:"mdi:weather-rainy",label:"Reduced by rain",anomaly:!1},waived:{icon:"mdi:hand-back-right",label:"Waived by run-now",anomaly:!1},recovered:{icon:"mdi:backup-restore",label:"Recovered",anomaly:!0},missed:{icon:"mdi:alert-circle",label:"Missed",anomaly:!0},cancelled:{icon:"mdi:cancel",label:"Cancelled",anomaly:!1}},qt={icon:"mdi:circle-outline",label:"No record",anomaly:!1},Yt={icon:"mdi:help-circle",label:"Unknown outcome",anomaly:!1},Zt=/^\d{4}-\d{2}-\d{2}$/;function Gt(t){if("string"!=typeof t||!Zt.test(t))return;const[e,i,s]=t.split("-").map(Number),n=Date.UTC(e,i-1,s);return Jt(n)===t?n:void 0}function Jt(t){return new Date(t).toISOString().slice(0,10)}function Kt(t,e){return`${t}|${e}`}function Xt(t){const e=function(t){const e=Gt(t);if(void 0===e)return[];const i=[];for(let t=6;t>=0;t-=1)i.push(Jt(e-864e5*t));return i}(t.plan.today.irrigation_day),i=new Set(e),s=new Map;let n=t.plan.morning_enabled;const o=Array.isArray(t.history)?t.history:[];for(const t of o)i.has(t.irrigation_day)&&(s.set(Kt(t.irrigation_day,t.kind),t),"morning"===t.kind&&(n=!0));return{days:e,kinds:n?["morning","evening"]:["evening"],cells:s}}function Qt(t,e,i){const s=Gt(t);return void 0===s?t:function(t,e){try{return new Intl.DateTimeFormat(t,e)}catch{return new Intl.DateTimeFormat(void 0,e)}}(e,{...i,timeZone:"UTC"}).format(new Date(s))}function te(t,e,i,s){const n=[Qt(t,s,{weekday:"short",month:"short",day:"numeric"}),Wt[e],(void 0===i?qt:Ft[i.outcome]??Yt).label];return void 0!==i&&(i.effective_s>0&&n.push(`${Math.max(1,Math.round(i.effective_s/60))} min watered`),null!==i.rain_total_mm&&Number.isFinite(i.rain_total_mm)&&n.push(`${function(t){const e={maximumFractionDigits:1};try{return new Intl.NumberFormat(t,e)}catch{return new Intl.NumberFormat(void 0,e)}}(s).format(i.rain_total_mm)} mm rain`)),n.join(" · ")}function ee(t,e,i){const s=void 0===i?void 0:function(t,e){const i=Date.parse(t);if(!Number.isNaN(i))try{const t=new Intl.DateTimeFormat("en-US",{timeZone:e,year:"numeric",month:"2-digit",day:"2-digit"}).formatToParts(new Date(i)),s=e=>t.find(t=>t.type===e)?.value,n=s("year"),o=s("month"),r=s("day");if(void 0===n||void 0===o||void 0===r)return;return`${n}-${o}-${r}`}catch{return}}(t.configured_start,i);return void 0===s?void 0:s===e}function ie(t){return Number.isNaN(t)?0:Math.min(1,Math.max(0,t))}function se(t,e,i){const s=Date.parse(e),n=Date.parse(i)-s;return t.map(t=>{if(!(n>0))return{...t,x0:0,x1:0};const e=ie((Date.parse(t.start)-s)/n),i=ie((Date.parse(t.end)-s)/n);return{...t,x0:e,x1:Math.max(e,i)}})}function ne(t,e){const i=t.zones.map(t=>({zoneId:t.zone_id,name:t.name||(e.get(t.zone_id)??t.zone_id),start:t.planned_start,end:t.planned_end,status:t.status})),s=function(t){let e,i=Number.POSITIVE_INFINITY;for(const s of t){const t=Date.parse(s);t<i&&(i=t,e=s)}return e}(i.map(t=>t.start))??t.scheduled_start,n=function(t){let e,i=Number.NEGATIVE_INFINITY;for(const s of t){const t=Date.parse(s);t>i&&(i=t,e=s)}return e}(i.map(t=>t.end))??t.scheduled_start;return{kind:t.kind,start:s,end:n,source:"run",status:t.status,segments:se(i,s,n)}}function oe(t,e){const i=new Map(t.plan.zones.map(t=>[t.zone_id,t.name])),s=t.plan.today.irrigation_day,{current:n,last:o}=t.runs,r=t.plan.today.cycles,a=(t,n)=>null!==t&&function(t,e,i,s){return t.kind===e.kind&&(ee(t,i,s)??t.configured_start===e.start)}(t,n,s,e)?ne(t,i):void 0,c=r.map(t=>a(n,t)??a(o,t)??function(t,e){const i=t.zones.map(t=>({zoneId:t.zone_id,name:e.get(t.zone_id)??t.zone_id,start:t.start,end:t.end,status:"planned"}));return{kind:t.kind,start:t.start,end:t.end,source:"plan",status:"planned",segments:se(i,t.start,t.end)}}(t,i)),l=[n,o].find(t=>null!==t&&!r.some(e=>e.kind===t.kind)&&(ee(t,s,e)??!0));return void 0!==l&&(c.push(ne(l,i)),c.sort((t,e)=>Date.parse(t.start)-Date.parse(e.start))),{irrigationDay:s,rows:c}}function re(t){return t.version!==wt||1!==t.schema_version}const ae=/^(\d+)\.(\d+)\.(\d+)/;function ce(t){const e=1!==t.schema_version,i=e?`${wt}, schema 1`:wt,s=e?`${t.version}, schema ${t.schema_version}`:t.version,n=function(t){const e=ae.exec(wt),i=ae.exec(t.version);if(null!==e&&null!==i)for(let t=1;t<=3;t+=1){const s=Number(e[t])-Number(i[t]);if(0!==s)return s>0}return 1>t.schema_version}(t)?"Restart Home Assistant to finish the update.":"Reload the page — in the companion app, reset the frontend cache.";return`This card (${i}) does not match the installed integration (${s}). ${n}`}const le="not_found",he="not_loaded";function de(t,e){return void 0===e?{type:t}:{type:t,entry_id:e}}const ue=5e3,pe=28,me=1e3,fe=72,ge=28,_e=68,ye=24,ve=76,$e={completed:"Completed",cancelled:"Cancelled",interrupted:"Interrupted"},be={failed:"mdi:alert-circle",completed:"mdi:check"},we={failed:"failed",completed:"completed",skipped:"skipped"},xe=new Set(["planned","pending","running"]);function Ae(t,e){return xe.has(t.status)?function(t,e){const i=Date.parse(t.start),s=Date.parse(t.end)-i;if(s>0&&e>=i&&e<=i+s)return(e-i)/s}(t,e):void 0}class ke extends gt{constructor(){super(...arguments),this._generation=0,this._pending=!1,this._onDisconnected=()=>{this._unsubscribe=void 0,this._generation+=1},this._onReady=()=>{this._ensureSubscribed()},this._tick=()=>{this._nowMs=bt(this._offsetMs)},this._onVisibilityChange=()=>{"visible"===document.visibilityState&&void 0!==this._view&&(this._tick(),this._refetch())}}get hass(){return this._hass}set hass(t){this._hass=t,this._ensureSubscribed()}get handshake(){return this._handshake}get clockOffsetMs(){return this._offsetMs??0}static getConfigForm(){return{schema:structuredClone(St),assertConfig:Mt,computeLabel:t=>Tt(Et,t.name),computeHelper:t=>Tt(Ct,t.name)}}static getStubConfig(){return{}}setConfig(t){Mt(t);const e=this._config;this._config=t,void 0!==e&&Pt(e)!==Pt(t)&&(this._closeSubscription(),this._view=void 0,this._error=void 0,this._syncTicker()),this._ensureSubscribed()}connectedCallback(){super.connectedCallback(),document.addEventListener("visibilitychange",this._onVisibilityChange),void 0!==this._view&&this._tick(),this._syncTicker(),this._ensureSubscribed()}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("visibilitychange",this._onVisibilityChange),this._stopTicker(),this._closeSubscription(),this._unlisten()}getCardSize(){const t=this._model();if(void 0===t)return 2;const e=this._config;return(Me(e,t)?1:0)+Math.ceil(Ee(t.view)/50)+(Ut(e)?Math.ceil(Se(t.health)/50):0)+t.rows.reduce((t,e)=>t+1+Math.ceil(Math.max(1,e.segments.length)*pe/50),0)+(zt(e)?Math.ceil(Ce(t.history)/50):0)}getGridOptions(){const t=this._config,e=this._model(),i=e?.rows??[],s=(Me(t,e)?56:0)+i.reduce((t,e)=>t+40+Math.max(1,e.segments.length)*pe,0)+(void 0===e?0:Ee(e.view)+(Ut(t)?Se(e.health):0)+(zt(t)?Ce(e.history):0));return{rows:Math.max(2,Math.ceil(s/64)),min_rows:2,columns:12,min_columns:6}}shouldUpdate(t){if(t.has("_view")||t.has("_config")||t.has("_error"))return!0;if(!t.has("_nowMs"))return!1;const e=t.get("_nowMs");return(this._rows()??[]).some(t=>void 0!==this._cursor(t)||void 0!==e&&void 0!==Ae(t,e))}render(){if(!this._config)return tt;const t=void 0===this._error?this._model():void 0,e=Ut(this._config);return K`
      <ha-card>
        ${Me(this._config,t)?K`
              <div class="card-header">
                ${Nt(this._config)?K`<h1 class="title">${function(t){const e=t?.title;return null==e||""===String(e).trim()?At:String(e)}(this._config)}</h1>`:tt}
                ${e&&void 0!==t?this._renderChip(t.health):tt}
                ${e?K`<span class="sr-only health-announcer" role="status" aria-live="polite"
                      >${void 0===t?"":Bt(t.health.items.length)}</span
                    >`:tt}
              </div>
            `:tt}
        <div class="content">${this._renderBody()}</div>
      </ha-card>
    `}_model(){const t=this._view;if(void 0===t)return;const e=this._hass?.config?.time_zone;return this._memo?.view===t&&this._memo.timeZone===e||(this._memo={view:t,timeZone:e,rows:oe(t,e).rows,history:Xt(t),health:Vt(t)}),this._memo}_rows(){return this._model()?.rows}_cursor(t){return void 0===this._nowMs?void 0:Ae(t,this._nowMs)}_renderBody(){if(void 0!==this._error)return K`<p class="message error" role="alert">${this._error}</p>`;const t=this._model();if(void 0===t)return K`<p class="message">Connecting to the irrigation controller…</p>`;const e=t.view;return K`
      ${re(e)?K`<p class="message stale" role="status">${ce(e)}</p>`:tt}
      ${Ut(this._config)?this._renderAnomalies(t.health):tt}
      ${0===t.rows.length?K`<p class="message">No cycle is planned today.</p>`:t.rows.map(t=>this._renderRow(t))}
      ${zt(this._config)?this._renderHistory(t.history):tt}
    `}_renderChip(t){const e=t.items.length,i="nominal"===t.state?Rt:It;return K`
      <span class="health" data-state=${t.state} role="img" aria-label=${Bt(e)}>
        <ha-icon icon=${i}></ha-icon>
        <span class="health-text">${function(t){return t<=0?Ht:1===t?"1 issue":`${t} issues`}(e)}</span>
      </span>
    `}_renderAnomalies(t){return"nominal"===t.state?tt:K`
      <section class="anomalies" role="status" aria-live="polite">
        <header class="anomalies-header">
          <ha-icon icon=${It}></ha-icon>
          <span>${Bt(t.items.length)}</span>
        </header>
        <ul class="anomaly-list">
          ${t.items.map(t=>K`
              <li class="anomaly" data-anomaly=${t.kind}>
                <ha-icon icon=${t.visual.icon}></ha-icon>
                <span class="anomaly-text"
                  >${function(t){return t.visual===Ot?`${Ot.label} (${t.kind})`:t.visual.label}(t)}${null===t.subject?tt:K` · <span class="anomaly-subject">${t.subject}</span>`}</span
                >
              </li>
            `)}
        </ul>
      </section>
    `}_statusGlyph(t){const e=be[t];return void 0===e?tt:K`<ha-icon class="status-glyph" icon=${e}></ha-icon>`}_statusText(t){const e=we[t];return void 0===e?tt:K`<span class="sr-only">${e}</span>`}_renderHistory(t){const{days:e,kinds:i,cells:s}=t;if(0===e.length)return tt;const n=this._hass?.locale?.language,o=e.length-1;return K`
      <section class="history" aria-labelledby="history-title">
        <header class="history-header" id="history-title">Last 7 days</header>
        <div class="history-grid">
          <span class="history-corner" aria-hidden="true"></span>
          ${e.map((t,e)=>K`
              <span class="history-day" data-day=${t} data-today=${e===o?"true":tt}>
                ${function(t,e){return Qt(t,e,{weekday:"short"})}(t,n)}
              </span>
            `)}
          ${i.map(t=>K`
              <span class="history-kind" data-kind=${t}>${Wt[t]}</span>
              ${e.map(e=>this._renderCell(e,t,s.get(Kt(e,t)),n))}
            `)}
        </div>
      </section>
    `}_renderCell(t,e,i,s){const n=void 0===i?qt:Ft[i.outcome]??Yt,o=te(t,e,i,s);return K`
      <span
        class="outcome"
        role="img"
        data-day=${t}
        data-kind=${e}
        data-outcome=${i?.outcome??"none"}
        data-anomaly=${n.anomaly?"true":"false"}
        title=${o}
        aria-label=${o}
      >
        <ha-icon icon=${n.icon}></ha-icon>
      </span>
    `}_renderRow(t){const e=$e[t.status];return K`
      <section class="cycle" data-kind=${t.kind} data-source=${t.source} data-status=${t.status}>
        <header class="cycle-header">
          <span class="cycle-kind">${Wt[t.kind]}</span>
          ${void 0===e?tt:K`<span class="cycle-status">${e}</span>`}
          <span class="cycle-window">${this._window(t.start,t.end)}</span>
        </header>
        ${0===t.segments.length?K`<p class="empty">No zones are planned for this cycle.</p>`:this._renderLanes(t)}
      </section>
    `}_renderLanes(t){const{segments:e}=t,i=e.length*pe,s=this._cursor(t);return K`
      <div class="lanes" style=${`--hic-lanes: ${e.length}`}>
        <ol class="labels">
          ${e.map(t=>K`
              <li class="label" data-status=${t.status}>
                ${this._statusGlyph(t.status)}
                <span class="zone">${t.name}</span>
                ${this._statusText(t.status)}
                <span class="times">${this._window(t.start,t.end)}</span>
              </li>
            `)}
        </ol>
        <svg
          class="bars"
          viewBox="0 0 ${me} ${i}"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          ${e.map((t,e)=>{const i=t.x0*me,n=e*pe+5,o=Math.max(0,(t.x1-t.x0)*me);return X`
              <rect
                class="segment"
                data-zone=${t.zoneId}
                data-status=${t.status}
                x=${i}
                y=${n}
                width=${o}
                height=${18}
              ></rect>
              ${"running"===t.status?X`
                    <rect
                      class="progress"
                      data-zone=${t.zoneId}
                      x=${i}
                      y=${n}
                      width=${o}
                      height=${18}
                      style=${`transform: scaleX(${function(t,e){switch(t.status){case"running":{const i=t.x1-t.x0;return i>0?(Math.min(t.x1,Math.max(t.x0,e??t.x1))-t.x0)/i:0}case"completed":case"failed":return 1;default:return 0}}(t,s)})`}
                    ></rect>
                  `:tt}
            `})}
          ${void 0===s?tt:X`
              <line
                class="cursor"
                x1=${s*me}
                x2=${s*me}
                y1="0"
                y2=${i}
              ></line>
            `}
        </svg>
      </div>
    `}_window(t,e){return`${this._time(t)} – ${this._time(e)}`}_time(t){const e=new Date(t);if(Number.isNaN(e.getTime()))return"–";const i=this._hass?.locale;return i?((t,e)=>a(e).format(t))(e,i):e.toLocaleTimeString()}_ensureSubscribed(){this.isConnected&&void 0!==this._hass&&(this._listen(this._hass.connection),void 0===this._config||void 0!==this._unsubscribe||this._pending||void 0!==this._retry||this._subscribe(this._hass,Pt(this._config)))}async _subscribe(t,e){const i=++this._generation,s=()=>i!==this._generation;this._pending=!0;try{const i=await function(t,e,i){return t.connection.subscribeMessage(e,de("ha_irrigation_controller/state_subscribe",i),{resubscribe:!1})}(t,t=>{s()||this._onView(t)},e);s()?i().catch(()=>{}):this._unsubscribe=i}catch(t){s()||(this._error=function(t){switch(t.code){case le:return"No irrigation controller was found. Set up the HA Irrigation Controller helper, or pass its entry_id in the card configuration.";case he:return"The irrigation controller is loading; the card will retry shortly.";default:return`Cannot read the irrigation controller (${t.code}${t.message?`: ${t.message}`:""}); retrying.`}}(function(t){if("object"==typeof t&&null!==t){const e=t;if(void 0!==e.code||void 0!==e.message)return{code:void 0===e.code?"unknown":String(e.code),message:"string"==typeof e.message?e.message:""}}return"number"==typeof t?{code:String(t),message:""}:t instanceof Error?{code:"unknown",message:t.message}:{code:"unknown",message:"string"==typeof t?t:""}}(t)),this._retry=setTimeout(()=>{this._retry=void 0,this._ensureSubscribed()},5e3))}finally{this._pending=!1}this._ensureSubscribed()}_listen(t){this._connection!==t&&(this._unlisten(),this._connection=t,t.addEventListener("disconnected",this._onDisconnected),t.addEventListener("ready",this._onReady))}_unlisten(){const t=this._connection;void 0!==t&&(t.removeEventListener("disconnected",this._onDisconnected),t.removeEventListener("ready",this._onReady),this._connection=void 0)}_onView(t){this._handshake={schema_version:t.schema_version,version:t.version};const e=function(t,e){const i=Date.parse(t);if(!Number.isNaN(i))return i-e}(t.generated_at,Date.now());void 0!==e&&(this._offsetMs=e),this._nowMs=bt(this._offsetMs),this._view=t,void 0!==this._error&&(this._error=void 0),this._syncTicker()}_syncTicker(){const t=this.isConnected&&void 0!==this._view?(e=this._view,"running"===e?.runs.current?.status?1e3:6e4):void 0;var e;t!==this._tickerPeriod&&(this._stopTicker(),void 0!==t&&(this._tickerPeriod=t,this._ticker=setInterval(this._tick,t)))}_stopTicker(){void 0!==this._ticker&&clearInterval(this._ticker),this._ticker=void 0,this._tickerPeriod=void 0}_refetch(){const t=this._hass;if(void 0===t||void 0===this._unsubscribe)return;const e=this._generation;(function(t,e){return t.callWS(de("ha_irrigation_controller/state_get",e))})(t,Pt(this._config)).then(t=>{e===this._generation&&void 0!==this._unsubscribe&&this._onView(t)}).catch(()=>{})}_closeSubscription(){void 0!==this._retry&&(clearTimeout(this._retry),this._retry=void 0),this._generation+=1;const t=this._unsubscribe;this._unsubscribe=void 0,void 0!==t&&t().catch(()=>{})}static get styles(){return p`
      :host {
        display: block;
        --hic-lane-height: ${pe}px;
      }
      /* Slotted into ha-card, which gives .card-header its own header
         typography and padding; only the layout is ours. */
      .card-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
      }
      /* An h1 for the heading semantics ha-card's own header has; the
         slotted typography is inherited from .card-header, not the UA's. */
      .card-header .title {
        font: inherit;
        letter-spacing: inherit;
        margin: 0;
        min-width: 0;
      }
      /* The health chip: rem-sized so the 24 px header font does not scale it.
         Pushed to the right edge on its own, so it stays put when the
         title is switched off and leaves it alone in the header. */
      .health {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        flex: none;
        margin-left: auto;
        font-size: 0.875rem;
        font-weight: 400;
        line-height: normal;
        letter-spacing: normal;
        white-space: nowrap;
        color: var(--hic-secondary-text-color, var(--secondary-text-color));
        --mdc-icon-size: 18px;
      }
      .health ha-icon {
        display: flex;
        width: 18px;
        height: 18px;
        color: var(--hic-health-nominal-color, var(--hic-completed-color, var(--success-color, #43a047)));
      }
      .health[data-state="anomaly"],
      .health[data-state="anomaly"] ha-icon {
        color: var(--hic-health-anomaly-color, var(--hic-error-color, var(--error-color, #db4437)));
      }
      .health[data-state="anomaly"] {
        font-weight: 500;
      }
      .sr-only {
        position: absolute;
        width: 1px;
        height: 1px;
        margin: -1px;
        padding: 0;
        overflow: hidden;
        clip: rect(0 0 0 0);
        clip-path: inset(50%);
        white-space: nowrap;
        border: 0;
      }
      .content {
        padding: 0 16px 16px;
        color: var(--hic-text-color, var(--primary-text-color));
      }

      /* --------------------------------------------------- anomaly banner */
      /* The loudest thing on the card, and the only filled block besides the
         history badges: the error colour as a bar and a tint, both read
         through hooks with HA theme-var fallbacks and never defined here. */
      .anomalies {
        margin: 0 0 16px;
        padding: 12px;
        border-radius: 8px;
        border-left: 4px solid var(--hic-health-anomaly-color, var(--hic-error-color, var(--error-color, #db4437)));
        background: var(--hic-health-anomaly-bg, color-mix(in srgb, var(--hic-health-anomaly-color, var(--hic-error-color, var(--error-color, #db4437))) 15%, transparent));
      }
      .anomalies-header {
        display: flex;
        align-items: center;
        gap: 8px;
        margin-bottom: 8px;
        line-height: 20px;
        font-weight: 500;
        color: var(--hic-health-anomaly-color, var(--hic-error-color, var(--error-color, #db4437)));
        --mdc-icon-size: 20px;
      }
      .anomalies-header ha-icon {
        display: flex;
        width: 20px;
        height: 20px;
        color: inherit;
      }
      .anomaly-list {
        list-style: none;
        margin: 0;
        padding: 0;
      }
      .anomaly {
        display: flex;
        align-items: flex-start;
        gap: 8px;
        min-height: ${24}px;
        line-height: ${24}px;
        font-size: 0.9em;
        --mdc-icon-size: 18px;
      }
      .anomaly ha-icon {
        display: flex;
        flex: none;
        /* Centred on the first 24 px line of a text that may wrap. */
        margin-top: 3px;
        width: 18px;
        height: 18px;
        color: var(--hic-health-anomaly-color, var(--hic-error-color, var(--error-color, #db4437)));
      }
      /* Wraps: on a narrow card the subject (which valve) must stay readable. */
      .anomaly-text {
        min-width: 0;
      }
      .anomaly-subject {
        color: var(--hic-secondary-text-color, var(--secondary-text-color));
      }
      .message {
        margin: 0;
        padding: 8px 0;
        color: var(--hic-secondary-text-color, var(--secondary-text-color));
      }
      .message.error {
        color: var(--hic-error-color, var(--error-color, #db4437));
      }
      .message.stale {
        /* Warning orange is ~2:1 on a light card: border only, theme text colour. */
        color: var(--primary-text-color);
        border-left: 3px solid var(--hic-warning-color, var(--warning-color, #ffa600));
        padding-left: 8px;
        text-align: left;
      }
      .cycle + .cycle {
        margin-top: 16px;
      }
      .cycle-header {
        display: flex;
        align-items: baseline;
        justify-content: space-between;
        gap: 12px;
        margin-bottom: 6px;
      }
      .cycle-kind {
        font-weight: 500;
      }
      .cycle-status {
        flex: 1;
        font-size: 0.85em;
        color: var(--hic-secondary-text-color, var(--secondary-text-color));
      }
      .cycle[data-status="completed"] .cycle-status {
        color: var(--hic-completed-color, var(--success-color, #43a047));
      }
      .cycle[data-status="cancelled"] .cycle-status,
      .cycle[data-status="interrupted"] .cycle-status {
        color: var(--hic-failed-color, var(--error-color, #db4437));
      }
      .cycle-window,
      .times {
        color: var(--hic-secondary-text-color, var(--secondary-text-color));
        font-variant-numeric: tabular-nums;
      }
      .cycle-window {
        font-size: 0.9em;
      }
      .lanes {
        display: grid;
        grid-template-columns: fit-content(55%) minmax(0, 1fr);
        column-gap: 12px;
        align-items: start;
      }
      .labels {
        list-style: none;
        margin: 0;
        padding: 0;
        min-width: 0;
      }
      .label {
        position: relative;
        display: flex;
        align-items: center;
        gap: 8px;
        height: var(--hic-lane-height);
        line-height: var(--hic-lane-height);
        white-space: nowrap;
        font-size: 0.9em;
      }
      .label .zone {
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      /* The terminal-status glyph beside the zone name: colour is not the
         only signal, and the glyph reads in the same hook as its bar. */
      .label ha-icon {
        display: flex;
        flex: none;
        width: 16px;
        height: 16px;
        --mdc-icon-size: 16px;
      }
      .label[data-status="completed"] ha-icon {
        color: var(--hic-completed-color, var(--success-color, #43a047));
      }
      .label[data-status="failed"] ha-icon {
        color: var(--hic-failed-color, var(--error-color, #db4437));
      }
      .label .times {
        flex: none;
      }
      .bars {
        display: block;
        width: 100%;
        height: calc(var(--hic-lanes, 1) * var(--hic-lane-height));
        border-radius: 4px;
        background: var(--hic-track-color, var(--divider-color, color-mix(in srgb, currentColor 12%, transparent)));
      }
      .segment {
        fill: var(--hic-segment-color, var(--primary-color, #03a9f4));
      }
      /* Inside a run, a zone not yet reached is a promise, not a fact. */
      .segment[data-status="pending"] {
        opacity: 0.4;
      }
      .label[data-status="skipped"] .zone {
        text-decoration: line-through;
        color: var(--hic-secondary-text-color, var(--secondary-text-color));
      }
      /* The running zone's base is a faint track; the overlay is the fill. */
      .segment[data-status="running"] {
        fill: var(--hic-running-color, var(--hic-segment-color, var(--primary-color, #03a9f4)));
        opacity: 0.3;
      }
      .segment[data-status="completed"] {
        fill: var(--hic-completed-color, var(--success-color, #43a047));
      }
      .segment[data-status="failed"] {
        fill: var(--hic-failed-color, var(--error-color, #db4437));
      }
      .segment[data-status="skipped"] {
        fill: var(--hic-skipped-color, var(--disabled-text-color, #bdbdbd));
      }
      .progress {
        fill: var(--hic-running-color, var(--hic-segment-color, var(--primary-color, #03a9f4)));
        transform-box: fill-box;
        transform-origin: left;
        /* Slightly longer than the tick so the fill glides instead of stepping. */
        transition: transform ${1100}ms linear;
      }
      @media (prefers-reduced-motion: reduce) {
        /* The fill steps once a second instead of gliding. */
        .progress {
          transition: none;
        }
      }
      .cursor {
        stroke: var(--hic-cursor-color, var(--primary-text-color, currentColor));
        stroke-width: 2px;
        /* preserveAspectRatio="none" would stretch the stroke with the axis. */
        vector-effect: non-scaling-stroke;
      }
      .empty {
        margin: 0;
        font-size: 0.9em;
        color: var(--hic-secondary-text-color, var(--secondary-text-color));
      }

      /* ---------------------------------------------------- history strip */
      /* Like every --hic-* colour above, the history ones are theme hooks:
         never defined here, only read with an HA theme-var fallback. */
      .history {
        margin-top: 16px;
        padding-top: 12px;
        border-top: 1px solid var(--hic-track-color, var(--divider-color, color-mix(in srgb, currentColor 12%, transparent)));
      }
      .history-header {
        margin-bottom: 6px;
        font-weight: 500;
      }
      .history-grid {
        display: grid;
        grid-template-columns: fit-content(30%) repeat(${7}, minmax(0, 1fr));
        column-gap: 4px;
        row-gap: 2px;
        align-items: center;
      }
      .history-day,
      .history-kind {
        font-size: 0.85em;
        color: var(--hic-secondary-text-color, var(--secondary-text-color));
        white-space: nowrap;
      }
      .history-day {
        text-align: center;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .history-day[data-today] {
        font-weight: 600;
        color: var(--hic-text-color, var(--primary-text-color));
      }
      .history-kind {
        font-size: 0.9em;
        padding-right: 8px;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .outcome {
        display: flex;
        justify-content: center;
        align-items: center;
        height: ${28}px;
        border-radius: 6px;
        color: var(--hic-history-nominal-color, var(--hic-secondary-text-color, var(--secondary-text-color, #727272)));
        --mdc-icon-size: 20px;
      }
      .outcome ha-icon {
        display: flex;
        width: 20px;
        height: 20px;
        color: inherit;
      }
      .outcome[data-outcome="none"] {
        color: var(--hic-history-empty-color, var(--hic-track-color, var(--divider-color, color-mix(in srgb, currentColor 12%, transparent))));
      }
      .outcome[data-outcome="ran"] {
        color: var(--hic-history-ran-color, var(--hic-completed-color, var(--success-color, #43a047)));
      }
      .outcome[data-outcome="reduced"] {
        color: var(--hic-history-rain-color, var(--info-color, #039be5));
      }
      /* The anomalies are the only filled cells: a badge the eye lands on
         in either theme, with a shape difference for colour-blind viewers. */
      .outcome[data-anomaly="true"] {
        color: var(--hic-history-anomaly-color, var(--hic-error-color, var(--error-color, #db4437)));
        background: var(--hic-history-anomaly-bg, color-mix(in srgb, var(--hic-history-anomaly-color, var(--hic-error-color, var(--error-color, #db4437))) 15%, transparent));
        box-shadow: inset 0 0 0 1px var(--hic-history-anomaly-color, var(--hic-error-color, var(--error-color, #db4437)));
      }
    `}}function Se(t){return"nominal"===t.state?0:68+24*t.items.length}function Ee(t){return re(t)?76:0}function Ce(t){return 72+28*t.kinds.length}function Me(t,e){return Nt(t)||Ut(t)&&void 0!==e}t([$t()],ke.prototype,"_config",void 0),t([$t()],ke.prototype,"_view",void 0),t([$t()],ke.prototype,"_error",void 0),t([$t()],ke.prototype,"_nowMs",void 0),customElements.get(xt)||customElements.define(xt,ke),window.customCards=window.customCards??[],window.customCards.some(t=>t.type===xt)||window.customCards.push({type:xt,name:"HA Irrigation Timeline Card",description:"Today's irrigation plan: each cycle's zones as a proportional timeline with planned times, live progress and outcomes, the last seven days at a glance, and the controller's health.",preview:!0,documentationURL:"https://github.com/ic3rus/ha-irrigation-controller#dashboard-card"}),console.info(`%c ${xt.toUpperCase()} %c v${wt}`,"color: white; background: #2e7d32; font-weight: 700;","");export{_e as ANOMALY_HEADER_PX,ye as ANOMALY_ROW_PX,fe as HISTORY_HEADER_PX,ge as HISTORY_ROW_PX,ke as HaIrrigationTimelineCard,pe as LANE_HEIGHT,ue as RETRY_DELAY_MS,ve as STALE_HINT_PX};
