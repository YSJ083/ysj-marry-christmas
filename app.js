(()=>{var Zi=(s,e,t)=>()=>{if(t)throw t[0];try{return s&&(e=s(s=0)),e}catch(n){throw t=[n],n}};var qx=(s,e)=>()=>{try{return e||s((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};function cs(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Mi[s&255]+Mi[s>>8&255]+Mi[s>>16&255]+Mi[s>>24&255]+"-"+Mi[e&255]+Mi[e>>8&255]+"-"+Mi[e>>16&15|64]+Mi[e>>24&255]+"-"+Mi[t&63|128]+Mi[t>>8&255]+"-"+Mi[t>>16&255]+Mi[t>>24&255]+Mi[n&255]+Mi[n>>8&255]+Mi[n>>16&255]+Mi[n>>24&255]).toLowerCase()}function oi(s,e,t){return Math.max(e,Math.min(t,s))}function hp(s,e){return(s%e+e)%e}function P_(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function I_(s,e,t){return s!==e?(t-s)/(e-s):0}function cl(s,e,t){return(1-t)*s+t*e}function L_(s,e,t,n){return cl(s,e,1-Math.exp(-t*n))}function D_(s,e=1){return e-Math.abs(hp(s,e*2)-e)}function U_(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function N_(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function F_(s,e){return s+Math.floor(Math.random()*(e-s+1))}function O_(s,e){return s+Math.random()*(e-s)}function B_(s){return s*(.5-Math.random())}function z_(s){s!==void 0&&(b0=s);let e=b0+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function k_(s){return s*ll}function H_(s){return s*ca}function V_(s){return(s&s-1)===0&&s!==0}function G_(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function W_(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function X_(s,e,t,n,i){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),f=r((e-n)/2),d=o((e-n)/2),m=r((n-e)/2),_=o((n-e)/2);switch(i){case"XYX":s.set(a*h,l*f,l*d,a*c);break;case"YZY":s.set(l*d,a*h,l*f,a*c);break;case"ZXZ":s.set(l*f,l*d,a*h,a*c);break;case"XZX":s.set(a*h,l*_,l*m,a*c);break;case"YXY":s.set(l*m,a*h,l*_,a*c);break;case"ZYZ":s.set(l*_,l*m,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function ws(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function bn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}function jg(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function gl(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Y_(){let s=gl("canvas");return s.style.display="block",s}function rl(s){s in T0||(T0[s]=!0,console.warn(s))}function q_(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Z_(s){let e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function K_(s){let e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}function nr(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ea(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}function Ju(s){return typeof HTMLImageElement!="undefined"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&s instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&s instanceof ImageBitmap?pd.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}function ju(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){no.fromArray(s,r);let a=i.x*Math.abs(no.x)+i.y*Math.abs(no.y)+i.z*Math.abs(no.z),l=e.dot(no),c=t.dot(no),h=n.dot(no);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}function ff(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}function av(s,e,t,n,i,r,o,a){let l;if(e.side===hi?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,e.side===hs,a),l===null)return null;Vc.copy(a),Vc.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(Vc);return c<t.near||c>t.far?null:{distance:c,point:Vc.clone(),object:s}}function Gc(s,e,t,n,i,r,o,a,l,c){s.getVertexPosition(a,Bc),s.getVertexPosition(l,zc),s.getVertexPosition(c,kc);let h=av(s,e,t,n,Bc,zc,kc,H0);if(h){let f=new U;co.getBarycoord(H0,Bc,zc,kc,f),i&&(h.uv=co.getInterpolatedAttribute(i,a,l,c,f,new Re)),r&&(h.uv1=co.getInterpolatedAttribute(r,a,l,c,f,new Re)),o&&(h.normal=co.getInterpolatedAttribute(o,a,l,c,f,new U),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new U,materialIndex:0};co.getNormal(Bc,zc,kc,d.normal),h.face=d,h.barycoord=f}return h}function ua(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Di(s){let e={};for(let t=0;t<s.length;t++){let n=ua(s[t]);for(let i in n)e[i]=n[i]}return e}function lv(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function ex(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:qt.workingColorSpace}function tx(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function dv(s){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,f=c.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,c,h),a.onUploadCallback();let m;if(c instanceof Float32Array)m=s.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?m=s.HALF_FLOAT:m=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=s.SHORT;else if(c instanceof Uint32Array)m=s.UNSIGNED_INT;else if(c instanceof Int32Array)m=s.INT;else if(c instanceof Int8Array)m=s.BYTE;else if(c instanceof Uint8Array)m=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,c){let h=l.array,f=l.updateRanges;if(s.bindBuffer(c,a),f.length===0)s.bufferSubData(c,0,h);else{f.sort((m,_)=>m.start-_.start);let d=0;for(let m=1;m<f.length;m++){let _=f[d],y=f[m];y.start<=_.start+_.count+1?_.count=Math.max(_.count,y.start+y.count-_.start):(++d,f[d]=y)}f.length=d+1;for(let m=0,_=f.length;m<_;m++){let y=f[m];s.bufferSubData(c,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(s.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}function ZM(s,e,t,n,i,r,o){let a=new ce(0),l=r===!0?0:1,c,h,f=null,d=0,m=null;function _(T){let g=T.isScene===!0?T.background:null;return g&&g.isTexture&&(g=(T.backgroundBlurriness>0?t:e).get(g)),g}function y(T){let g=!1,v=_(T);v===null?u(a,l):v&&v.isColor&&(u(v,1),g=!0);let B=s.xr.getEnvironmentBlendMode();B==="additive"?n.buffers.color.setClear(0,0,0,1,o):B==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||g)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function p(T,g){let v=_(g);v&&(v.isCubeTexture||v.mapping===zh)?(h===void 0&&(h=new Vt(new sr(1,1,1),new on({name:"BackgroundCubeMaterial",uniforms:ua(Os.backgroundCube.uniforms),vertexShader:Os.backgroundCube.vertexShader,fragmentShader:Os.backgroundCube.fragmentShader,side:hi,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(B,L,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),ro.copy(g.backgroundRotation),ro.x*=-1,ro.y*=-1,ro.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(ro.y*=-1,ro.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(qM.makeRotationFromEuler(ro)),h.material.toneMapped=qt.getTransfer(v.colorSpace)!==xn,(f!==v||d!==v.version||m!==s.toneMapping)&&(h.material.needsUpdate=!0,f=v,d=v.version,m=s.toneMapping),h.layers.enableAll(),T.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new Vt(new Vi(2,2),new on({name:"BackgroundMaterial",uniforms:ua(Os.background.uniforms),vertexShader:Os.background.vertexShader,fragmentShader:Os.background.fragmentShader,side:hs,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,c.material.toneMapped=qt.getTransfer(v.colorSpace)!==xn,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(f!==v||d!==v.version||m!==s.toneMapping)&&(c.material.needsUpdate=!0,f=v,d=v.version,m=s.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null))}function u(T,g){T.getRGB(Xc,ex(s)),n.buffers.color.setClear(Xc.r,Xc.g,Xc.b,g,o)}return{getClearColor:function(){return a},setClearColor:function(T,g=1){a.set(T),l=g,u(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(T){l=T,u(a,l)},render:y,addToRenderList:p}}function KM(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null),r=i,o=!1;function a(b,N,j,V,J){let me=!1,te=f(V,j,N);r!==te&&(r=te,c(r.object)),me=m(b,V,j,J),me&&_(b,V,j,J),J!==null&&e.update(J,s.ELEMENT_ARRAY_BUFFER),(me||o)&&(o=!1,v(b,N,j,V),J!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(J).buffer))}function l(){return s.createVertexArray()}function c(b){return s.bindVertexArray(b)}function h(b){return s.deleteVertexArray(b)}function f(b,N,j){let V=j.wireframe===!0,J=n[b.id];J===void 0&&(J={},n[b.id]=J);let me=J[N.id];me===void 0&&(me={},J[N.id]=me);let te=me[V];return te===void 0&&(te=d(l()),me[V]=te),te}function d(b){let N=[],j=[],V=[];for(let J=0;J<t;J++)N[J]=0,j[J]=0,V[J]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:j,attributeDivisors:V,object:b,attributes:{},index:null}}function m(b,N,j,V){let J=r.attributes,me=N.attributes,te=0,Ee=j.getAttributes();for(let ie in Ee)if(Ee[ie].location>=0){let et=J[ie],xe=me[ie];if(xe===void 0&&(ie==="instanceMatrix"&&b.instanceMatrix&&(xe=b.instanceMatrix),ie==="instanceColor"&&b.instanceColor&&(xe=b.instanceColor)),et===void 0||et.attribute!==xe||xe&&et.data!==xe.data)return!0;te++}return r.attributesNum!==te||r.index!==V}function _(b,N,j,V){let J={},me=N.attributes,te=0,Ee=j.getAttributes();for(let ie in Ee)if(Ee[ie].location>=0){let et=me[ie];et===void 0&&(ie==="instanceMatrix"&&b.instanceMatrix&&(et=b.instanceMatrix),ie==="instanceColor"&&b.instanceColor&&(et=b.instanceColor));let xe={};xe.attribute=et,et&&et.data&&(xe.data=et.data),J[ie]=xe,te++}r.attributes=J,r.attributesNum=te,r.index=V}function y(){let b=r.newAttributes;for(let N=0,j=b.length;N<j;N++)b[N]=0}function p(b){u(b,0)}function u(b,N){let j=r.newAttributes,V=r.enabledAttributes,J=r.attributeDivisors;j[b]=1,V[b]===0&&(s.enableVertexAttribArray(b),V[b]=1),J[b]!==N&&(s.vertexAttribDivisor(b,N),J[b]=N)}function T(){let b=r.newAttributes,N=r.enabledAttributes;for(let j=0,V=N.length;j<V;j++)N[j]!==b[j]&&(s.disableVertexAttribArray(j),N[j]=0)}function g(b,N,j,V,J,me,te){te===!0?s.vertexAttribIPointer(b,N,j,J,me):s.vertexAttribPointer(b,N,j,V,J,me)}function v(b,N,j,V){y();let J=V.attributes,me=j.getAttributes(),te=N.defaultAttributeValues;for(let Ee in me){let ie=me[Ee];if(ie.location>=0){let Ve=J[Ee];if(Ve===void 0&&(Ee==="instanceMatrix"&&b.instanceMatrix&&(Ve=b.instanceMatrix),Ee==="instanceColor"&&b.instanceColor&&(Ve=b.instanceColor)),Ve!==void 0){let et=Ve.normalized,xe=Ve.itemSize,ke=e.get(Ve);if(ke===void 0)continue;let sn=ke.buffer,X=ke.type,Le=ke.bytesPerElement,it=X===s.INT||X===s.UNSIGNED_INT||Ve.gpuType===ip;if(Ve.isInterleavedBufferAttribute){let Oe=Ve.data,vt=Oe.stride,At=Ve.offset;if(Oe.isInstancedInterleavedBuffer){for(let Tt=0;Tt<ie.locationSize;Tt++)u(ie.location+Tt,Oe.meshPerAttribute);b.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=Oe.meshPerAttribute*Oe.count)}else for(let Tt=0;Tt<ie.locationSize;Tt++)p(ie.location+Tt);s.bindBuffer(s.ARRAY_BUFFER,sn);for(let Tt=0;Tt<ie.locationSize;Tt++)g(ie.location+Tt,xe/ie.locationSize,X,et,vt*Le,(At+xe/ie.locationSize*Tt)*Le,it)}else{if(Ve.isInstancedBufferAttribute){for(let Oe=0;Oe<ie.locationSize;Oe++)u(ie.location+Oe,Ve.meshPerAttribute);b.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=Ve.meshPerAttribute*Ve.count)}else for(let Oe=0;Oe<ie.locationSize;Oe++)p(ie.location+Oe);s.bindBuffer(s.ARRAY_BUFFER,sn);for(let Oe=0;Oe<ie.locationSize;Oe++)g(ie.location+Oe,xe/ie.locationSize,X,et,xe*Le,xe/ie.locationSize*Oe*Le,it)}}else if(te!==void 0){let et=te[Ee];if(et!==void 0)switch(et.length){case 2:s.vertexAttrib2fv(ie.location,et);break;case 3:s.vertexAttrib3fv(ie.location,et);break;case 4:s.vertexAttrib4fv(ie.location,et);break;default:s.vertexAttrib1fv(ie.location,et)}}}}T()}function B(){F();for(let b in n){let N=n[b];for(let j in N){let V=N[j];for(let J in V)h(V[J].object),delete V[J];delete N[j]}delete n[b]}}function L(b){if(n[b.id]===void 0)return;let N=n[b.id];for(let j in N){let V=N[j];for(let J in V)h(V[J].object),delete V[J];delete N[j]}delete n[b.id]}function D(b){for(let N in n){let j=n[N];if(j[b.id]===void 0)continue;let V=j[b.id];for(let J in V)h(V[J].object),delete V[J];delete j[b.id]}}function F(){A(),o=!0,r!==i&&(r=i,c(r.object))}function A(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:F,resetDefaultState:A,dispose:B,releaseStatesOfGeometry:L,releaseStatesOfProgram:D,initAttributes:y,enableAttribute:p,disableUnusedAttributes:T}}function JM(s,e,t){let n;function i(c){n=c}function r(c,h){s.drawArrays(n,c,h),t.update(h,n,1)}function o(c,h,f){f!==0&&(s.drawArraysInstanced(n,c,h,f),t.update(h,n,f))}function a(c,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,f);let m=0;for(let _=0;_<f;_++)m+=h[_];t.update(m,n,1)}function l(c,h,f,d){if(f===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let _=0;_<c.length;_++)o(c[_],h[_],d[_]);else{m.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,f);let _=0;for(let y=0;y<f;y++)_+=h[y]*d[y];t.update(_,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function $M(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let D=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(D.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(D){return!(D!==ls&&n.convert(D)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(D){let F=D===Ps&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(D!==ir&&n.convert(D)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&D!==Rs&&!F)}function l(D){if(D==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";D="mediump"}return D==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),m=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),u=s.getParameter(s.MAX_VERTEX_ATTRIBS),T=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),g=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),B=_>0,L=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reverseDepthBuffer:d,maxTextures:m,maxVertexTextures:_,maxTextureSize:y,maxCubemapSize:p,maxAttributes:u,maxVertexUniforms:T,maxVaryings:g,maxFragmentUniforms:v,vertexTextures:B,maxSamples:L}}function jM(s){let e=this,t=null,n=0,i=!1,r=!1,o=new er,a=new kt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let m=f.length!==0||d||n!==0||i;return i=d,n=f.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){t=h(f,d,0)},this.setState=function(f,d,m){let _=f.clippingPlanes,y=f.clipIntersection,p=f.clipShadows,u=s.get(f);if(!i||_===null||_.length===0||r&&!p)r?h(null):c();else{let T=r?0:n,g=T*4,v=u.clippingState||null;l.value=v,v=h(_,d,g,m);for(let B=0;B!==g;++B)v[B]=t[B];u.clippingState=v,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=T}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,d,m,_){let y=f!==null?f.length:0,p=null;if(y!==0){if(p=l.value,_!==!0||p===null){let u=m+y*4,T=d.matrixWorldInverse;a.getNormalMatrix(T),(p===null||p.length<u)&&(p=new Float32Array(u));for(let g=0,v=m;g!==y;++g,v+=4)o.copy(f[g]).applyMatrix4(T,a),o.normal.toArray(p,v),p[v+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,p}}function QM(s){let e=new WeakMap;function t(o,a){return a===zf?o.mapping=ia:a===kf&&(o.mapping=sa),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===zf||a===kf)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new _d(l.height);return c.fromEquirectangularTexture(s,o),e.set(o,c),o.addEventListener("dispose",i),t(c.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}function e1(s){let e=[],t=[],n=[],i=s,r=s-Jo+1+W0.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);t.push(a);let l=1/a;o>s-Jo?l=W0[o-s+Jo-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,f=1+c,d=[h,h,f,h,f,f,h,h,f,f,h,f],m=6,_=6,y=3,p=2,u=1,T=new Float32Array(y*_*m),g=new Float32Array(p*_*m),v=new Float32Array(u*_*m);for(let L=0;L<m;L++){let D=L%3*2/3-1,F=L>2?0:-1,A=[D,F,0,D+2/3,F,0,D+2/3,F+1,0,D,F,0,D+2/3,F+1,0,D,F+1,0];T.set(A,y*_*L),g.set(d,p*_*L);let b=[L,L,L,L,L,L];v.set(b,u*_*L)}let B=new Dn;B.setAttribute("position",new Zt(T,y)),B.setAttribute("uv",new Zt(g,p)),B.setAttribute("faceIndex",new Zt(v,u)),e.push(B),i>Jo&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function q0(s,e,t){let n=new Ui(s,e,t);return n.texture.mapping=zh,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Yc(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function t1(s,e,t){let n=new Float32Array(ho),i=new U(0,1,0);return new on({name:"SphericalGaussianBlur",defines:{n:ho,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:up(),fragmentShader:`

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
		`,blending:zs,depthTest:!1,depthWrite:!1})}function Z0(){return new on({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:up(),fragmentShader:`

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
		`,blending:zs,depthTest:!1,depthWrite:!1})}function K0(){return new on({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:up(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:zs,depthTest:!1,depthWrite:!1})}function up(){return`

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
	`}function n1(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===zf||l===kf,h=l===ia||l===sa;if(c||h){let f=e.get(a),d=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new fa(s)),f=c?t.fromEquirectangular(a,f):t.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{let m=a.image;return c&&m&&m.height>0||h&&m&&i(m)?(t===null&&(t=new fa(s)),f=c?t.fromEquirectangular(a):t.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function i(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function i1(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&rl("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function s1(s,e,t,n){let i={},r=new WeakMap;function o(f){let d=f.target;d.index!==null&&e.remove(d.index);for(let _ in d.attributes)e.remove(d.attributes[_]);for(let _ in d.morphAttributes){let y=d.morphAttributes[_];for(let p=0,u=y.length;p<u;p++)e.remove(y[p])}d.removeEventListener("dispose",o),delete i[d.id];let m=r.get(d);m&&(e.remove(m),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(f,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,t.memory.geometries++),d}function l(f){let d=f.attributes;for(let _ in d)e.update(d[_],s.ARRAY_BUFFER);let m=f.morphAttributes;for(let _ in m){let y=m[_];for(let p=0,u=y.length;p<u;p++)e.update(y[p],s.ARRAY_BUFFER)}}function c(f){let d=[],m=f.index,_=f.attributes.position,y=0;if(m!==null){let T=m.array;y=m.version;for(let g=0,v=T.length;g<v;g+=3){let B=T[g+0],L=T[g+1],D=T[g+2];d.push(B,L,L,D,D,B)}}else if(_!==void 0){let T=_.array;y=_.version;for(let g=0,v=T.length/3-1;g<v;g+=3){let B=g+0,L=g+1,D=g+2;d.push(B,L,L,D,D,B)}}else return;let p=new(jg(d)?ph:dh)(d,1);p.version=y;let u=r.get(f);u&&e.remove(u),r.set(f,p)}function h(f){let d=r.get(f);if(d){let m=f.index;m!==null&&d.version<m.version&&c(f)}else c(f);return r.get(f)}return{get:a,update:l,getWireframeAttribute:h}}function r1(s,e,t){let n;function i(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,m){s.drawElements(n,m,r,d*o),t.update(m,n,1)}function c(d,m,_){_!==0&&(s.drawElementsInstanced(n,m,r,d*o,_),t.update(m,n,_))}function h(d,m,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,d,0,_);let p=0;for(let u=0;u<_;u++)p+=m[u];t.update(p,n,1)}function f(d,m,_,y){if(_===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let u=0;u<d.length;u++)c(d[u]/o,m[u],y[u]);else{p.multiDrawElementsInstancedWEBGL(n,m,0,r,d,0,y,0,_);let u=0;for(let T=0;T<_;T++)u+=m[T]*y[T];t.update(u,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function o1(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function a1(s,e,t){let n=new WeakMap,i=new dn;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==f){let A=function(){D.dispose(),n.delete(a),a.removeEventListener("dispose",A)};d!==void 0&&d.texture.dispose();let m=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],u=a.morphAttributes.normal||[],T=a.morphAttributes.color||[],g=0;m===!0&&(g=1),_===!0&&(g=2),y===!0&&(g=3);let v=a.attributes.position.count*g,B=1;v>e.maxTextureSize&&(B=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let L=new Float32Array(v*B*4*f),D=new uh(L,v,B,f);D.type=Rs,D.needsUpdate=!0;let F=g*4;for(let b=0;b<f;b++){let N=p[b],j=u[b],V=T[b],J=v*B*4*b;for(let me=0;me<N.count;me++){let te=me*F;m===!0&&(i.fromBufferAttribute(N,me),L[J+te+0]=i.x,L[J+te+1]=i.y,L[J+te+2]=i.z,L[J+te+3]=0),_===!0&&(i.fromBufferAttribute(j,me),L[J+te+4]=i.x,L[J+te+5]=i.y,L[J+te+6]=i.z,L[J+te+7]=0),y===!0&&(i.fromBufferAttribute(V,me),L[J+te+8]=i.x,L[J+te+9]=i.y,L[J+te+10]=i.z,L[J+te+11]=V.itemSize===4?i.w:1)}}d={count:f,texture:D,size:new Re(v,B)},n.set(a,d),a.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let m=0;for(let y=0;y<c.length;y++)m+=c[y];let _=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(s,"morphTargetBaseInfluence",_),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function l1(s,e,t,n){let i=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,f=e.get(l,h);if(i.get(f)!==c&&(e.update(f),i.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(t.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return f}function o(){i=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}function _a(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=$0[i];if(r===void 0&&(r=new Float32Array(i),$0[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function jn(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Qn(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Vh(s,e){let t=j0[e];t===void 0&&(t=new Int32Array(e),j0[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function c1(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function h1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jn(t,e))return;s.uniform2fv(this.addr,e),Qn(t,e)}}function u1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(jn(t,e))return;s.uniform3fv(this.addr,e),Qn(t,e)}}function f1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jn(t,e))return;s.uniform4fv(this.addr,e),Qn(t,e)}}function d1(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(jn(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Qn(t,e)}else{if(jn(t,n))return;tg.set(n),s.uniformMatrix2fv(this.addr,!1,tg),Qn(t,n)}}function p1(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(jn(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Qn(t,e)}else{if(jn(t,n))return;eg.set(n),s.uniformMatrix3fv(this.addr,!1,eg),Qn(t,n)}}function m1(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(jn(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Qn(t,e)}else{if(jn(t,n))return;Q0.set(n),s.uniformMatrix4fv(this.addr,!1,Q0),Qn(t,n)}}function g1(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function x1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jn(t,e))return;s.uniform2iv(this.addr,e),Qn(t,e)}}function _1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jn(t,e))return;s.uniform3iv(this.addr,e),Qn(t,e)}}function v1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jn(t,e))return;s.uniform4iv(this.addr,e),Qn(t,e)}}function y1(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function M1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jn(t,e))return;s.uniform2uiv(this.addr,e),Qn(t,e)}}function S1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jn(t,e))return;s.uniform3uiv(this.addr,e),Qn(t,e)}}function b1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jn(t,e))return;s.uniform4uiv(this.addr,e),Qn(t,e)}}function T1(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(J0.compareFunction=$g,r=J0):r=nx,t.setTexture2D(e||r,i)}function E1(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||sx,i)}function w1(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||rx,i)}function A1(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||ix,i)}function R1(s){switch(s){case 5126:return c1;case 35664:return h1;case 35665:return u1;case 35666:return f1;case 35674:return d1;case 35675:return p1;case 35676:return m1;case 5124:case 35670:return g1;case 35667:case 35671:return x1;case 35668:case 35672:return _1;case 35669:case 35673:return v1;case 5125:return y1;case 36294:return M1;case 36295:return S1;case 36296:return b1;case 35678:case 36198:case 36298:case 36306:case 35682:return T1;case 35679:case 36299:case 36307:return E1;case 35680:case 36300:case 36308:case 36293:return w1;case 36289:case 36303:case 36311:case 36292:return A1}}function C1(s,e){s.uniform1fv(this.addr,e)}function P1(s,e){let t=_a(e,this.size,2);s.uniform2fv(this.addr,t)}function I1(s,e){let t=_a(e,this.size,3);s.uniform3fv(this.addr,t)}function L1(s,e){let t=_a(e,this.size,4);s.uniform4fv(this.addr,t)}function D1(s,e){let t=_a(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function U1(s,e){let t=_a(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function N1(s,e){let t=_a(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function F1(s,e){s.uniform1iv(this.addr,e)}function O1(s,e){s.uniform2iv(this.addr,e)}function B1(s,e){s.uniform3iv(this.addr,e)}function z1(s,e){s.uniform4iv(this.addr,e)}function k1(s,e){s.uniform1uiv(this.addr,e)}function H1(s,e){s.uniform2uiv(this.addr,e)}function V1(s,e){s.uniform3uiv(this.addr,e)}function G1(s,e){s.uniform4uiv(this.addr,e)}function W1(s,e,t){let n=this.cache,i=e.length,r=Vh(t,i);jn(n,r)||(s.uniform1iv(this.addr,r),Qn(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||nx,r[o])}function X1(s,e,t){let n=this.cache,i=e.length,r=Vh(t,i);jn(n,r)||(s.uniform1iv(this.addr,r),Qn(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||sx,r[o])}function Y1(s,e,t){let n=this.cache,i=e.length,r=Vh(t,i);jn(n,r)||(s.uniform1iv(this.addr,r),Qn(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||rx,r[o])}function q1(s,e,t){let n=this.cache,i=e.length,r=Vh(t,i);jn(n,r)||(s.uniform1iv(this.addr,r),Qn(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||ix,r[o])}function Z1(s){switch(s){case 5126:return C1;case 35664:return P1;case 35665:return I1;case 35666:return L1;case 35674:return D1;case 35675:return U1;case 35676:return N1;case 5124:case 35670:return F1;case 35667:case 35671:return O1;case 35668:case 35672:return B1;case 35669:case 35673:return z1;case 5125:return k1;case 36294:return H1;case 36295:return V1;case 36296:return G1;case 35678:case 36198:case 36298:case 36306:case 35682:return W1;case 35679:case 36299:case 36307:return X1;case 35680:case 36300:case 36308:case 36293:return Y1;case 36289:case 36303:case 36311:case 36292:return q1}}function ng(s,e){s.seq.push(e),s.map[e.id]=e}function K1(s,e,t){let n=s.name,i=n.length;for(Mf.lastIndex=0;;){let r=Mf.exec(n),o=Mf.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){ng(t,c===void 0?new vd(a,s,e):new yd(a,s,e));break}else{let f=t.map[a];f===void 0&&(f=new Md(a),ng(t,f)),t=f}}}function ig(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}function j1(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}function Q1(s){qt._getMatrix(sg,qt.workingColorSpace,s);let e=`mat3( ${sg.elements.map(t=>t.toFixed(4))} )`;switch(qt.getTransfer(s)){case Hh:return[e,"LinearTransferOETF"];case xn:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function rg(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),i=s.getShaderInfoLog(e).trim();if(n&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+j1(s.getShaderSource(e),o)}else return i}function eS(s,e){let t=Q1(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function tS(s,e){let t;switch(e){case $d:t="Linear";break;case jd:t="Reinhard";break;case Qd:t="Cineon";break;case Dl:t="ACESFilmic";break;case ep:t="AgX";break;case tp:t="Neutral";break;case x_:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function nS(){qt.getLuminanceCoefficients(qc);let s=qc.x.toFixed(4),e=qc.y.toFixed(4),t=qc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function iS(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ol).join(`
`)}function sS(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function rS(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function ol(s){return s!==""}function og(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ag(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function Sd(s){return s.replace(oS,lS)}function lS(s,e){let t=Ht[e];if(t===void 0){let n=aS.get(e);if(n!==void 0)t=Ht[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Sd(t)}function lg(s){return s.replace(cS,hS)}function hS(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function cg(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function uS(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Og?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===Jx?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Qs&&(e="SHADOWMAP_TYPE_VSM"),e}function fS(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case ia:case sa:e="ENVMAP_TYPE_CUBE";break;case zh:e="ENVMAP_TYPE_CUBE_UV";break}return e}function dS(s){let e="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===sa&&(e="ENVMAP_MODE_REFRACTION"),e}function pS(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Bg:e="ENVMAP_BLENDING_MULTIPLY";break;case m_:e="ENVMAP_BLENDING_MIX";break;case g_:e="ENVMAP_BLENDING_ADD";break}return e}function mS(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function gS(s,e,t,n){let i=s.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=uS(t),c=fS(t),h=dS(t),f=pS(t),d=mS(t),m=iS(t),_=sS(r),y=i.createProgram(),p,u,T=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(ol).join(`
`),p.length>0&&(p+=`
`),u=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(ol).join(`
`),u.length>0&&(u+=`
`)):(p=[cg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ol).join(`
`),u=[cg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Lr?"#define TONE_MAPPING":"",t.toneMapping!==Lr?Ht.tonemapping_pars_fragment:"",t.toneMapping!==Lr?tS("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ht.colorspace_pars_fragment,eS("linearToOutputTexel",t.outputColorSpace),nS(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ol).join(`
`)),o=Sd(o),o=og(o,t),o=ag(o,t),a=Sd(a),a=og(a,t),a=ag(a,t),o=lg(o),a=lg(a),t.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,u=["#define varying in",t.glslVersion===S0?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===S0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let g=T+p+o,v=T+u+a,B=ig(i,i.VERTEX_SHADER,g),L=ig(i,i.FRAGMENT_SHADER,v);i.attachShader(y,B),i.attachShader(y,L),t.index0AttributeName!==void 0?i.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(y,0,"position"),i.linkProgram(y);function D(N){if(s.debug.checkShaderErrors){let j=i.getProgramInfoLog(y).trim(),V=i.getShaderInfoLog(B).trim(),J=i.getShaderInfoLog(L).trim(),me=!0,te=!0;if(i.getProgramParameter(y,i.LINK_STATUS)===!1)if(me=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,y,B,L);else{let Ee=rg(i,B,"vertex"),ie=rg(i,L,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(y,i.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+j+`
`+Ee+`
`+ie)}else j!==""?console.warn("THREE.WebGLProgram: Program Info Log:",j):(V===""||J==="")&&(te=!1);te&&(N.diagnostics={runnable:me,programLog:j,vertexShader:{log:V,prefix:p},fragmentShader:{log:J,prefix:u}})}i.deleteShader(B),i.deleteShader(L),F=new ta(i,y),A=rS(i,y)}let F;this.getUniforms=function(){return F===void 0&&D(this),F};let A;this.getAttributes=function(){return A===void 0&&D(this),A};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=i.getProgramParameter(y,J1)),b},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=$1++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=B,this.fragmentShader=L,this}function _S(s,e,t,n,i,r,o){let a=new fh,l=new bd,c=new Set,h=[],f=i.logarithmicDepthBuffer,d=i.vertexTextures,m=i.precision,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(A){return c.add(A),A===0?"uv":`uv${A}`}function p(A,b,N,j,V){let J=j.fog,me=V.geometry,te=A.isMeshStandardMaterial?j.environment:null,Ee=(A.isMeshStandardMaterial?t:e).get(A.envMap||te),ie=Ee&&Ee.mapping===zh?Ee.image.height:null,Ve=_[A.type];A.precision!==null&&(m=i.getMaxPrecision(A.precision),m!==A.precision&&console.warn("THREE.WebGLProgram.getParameters:",A.precision,"not supported, using",m,"instead."));let et=me.morphAttributes.position||me.morphAttributes.normal||me.morphAttributes.color,xe=et!==void 0?et.length:0,ke=0;me.morphAttributes.position!==void 0&&(ke=1),me.morphAttributes.normal!==void 0&&(ke=2),me.morphAttributes.color!==void 0&&(ke=3);let sn,X,Le,it;if(Ve){let Gt=Os[Ve];sn=Gt.vertexShader,X=Gt.fragmentShader}else sn=A.vertexShader,X=A.fragmentShader,l.update(A),Le=l.getVertexShaderID(A),it=l.getFragmentShaderID(A);let Oe=s.getRenderTarget(),vt=s.state.buffers.depth.getReversed(),At=V.isInstancedMesh===!0,Tt=V.isBatchedMesh===!0,Kt=!!A.map,ge=!!A.matcap,Ce=!!Ee,I=!!A.aoMap,ct=!!A.lightMap,be=!!A.bumpMap,Ne=!!A.normalMap,He=!!A.displacementMap,Et=!!A.emissiveMap,st=!!A.metalnessMap,C=!!A.roughnessMap,M=A.anisotropy>0,Y=A.clearcoat>0,re=A.dispersion>0,de=A.iridescence>0,oe=A.sheen>0,rt=A.transmission>0,We=M&&!!A.anisotropyMap,tt=Y&&!!A.clearcoatMap,Yt=Y&&!!A.clearcoatNormalMap,we=Y&&!!A.clearcoatRoughnessMap,ot=de&&!!A.iridescenceMap,Mt=de&&!!A.iridescenceThicknessMap,Rt=oe&&!!A.sheenColorMap,dt=oe&&!!A.sheenRoughnessMap,tn=!!A.specularMap,Ot=!!A.specularColorMap,En=!!A.specularIntensityMap,z=rt&&!!A.transmissionMap,Ke=rt&&!!A.thicknessMap,se=!!A.gradientMap,he=!!A.alphaMap,Ye=A.alphaTest>0,je=!!A.alphaHash,Ft=!!A.extensions,Ln=Lr;A.toneMapped&&(Oe===null||Oe.isXRRenderTarget===!0)&&(Ln=s.toneMapping);let ei={shaderID:Ve,shaderType:A.type,shaderName:A.name,vertexShader:sn,fragmentShader:X,defines:A.defines,customVertexShaderID:Le,customFragmentShaderID:it,isRawShaderMaterial:A.isRawShaderMaterial===!0,glslVersion:A.glslVersion,precision:m,batching:Tt,batchingColor:Tt&&V._colorsTexture!==null,instancing:At,instancingColor:At&&V.instanceColor!==null,instancingMorph:At&&V.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:Oe===null?s.outputColorSpace:Oe.isXRRenderTarget===!0?Oe.texture.colorSpace:Ai,alphaToCoverage:!!A.alphaToCoverage,map:Kt,matcap:ge,envMap:Ce,envMapMode:Ce&&Ee.mapping,envMapCubeUVHeight:ie,aoMap:I,lightMap:ct,bumpMap:be,normalMap:Ne,displacementMap:d&&He,emissiveMap:Et,normalMapObjectSpace:Ne&&A.normalMapType===S_,normalMapTangentSpace:Ne&&A.normalMapType===Jg,metalnessMap:st,roughnessMap:C,anisotropy:M,anisotropyMap:We,clearcoat:Y,clearcoatMap:tt,clearcoatNormalMap:Yt,clearcoatRoughnessMap:we,dispersion:re,iridescence:de,iridescenceMap:ot,iridescenceThicknessMap:Mt,sheen:oe,sheenColorMap:Rt,sheenRoughnessMap:dt,specularMap:tn,specularColorMap:Ot,specularIntensityMap:En,transmission:rt,transmissionMap:z,thicknessMap:Ke,gradientMap:se,opaque:A.transparent===!1&&A.blending===jo&&A.alphaToCoverage===!1,alphaMap:he,alphaTest:Ye,alphaHash:je,combine:A.combine,mapUv:Kt&&y(A.map.channel),aoMapUv:I&&y(A.aoMap.channel),lightMapUv:ct&&y(A.lightMap.channel),bumpMapUv:be&&y(A.bumpMap.channel),normalMapUv:Ne&&y(A.normalMap.channel),displacementMapUv:He&&y(A.displacementMap.channel),emissiveMapUv:Et&&y(A.emissiveMap.channel),metalnessMapUv:st&&y(A.metalnessMap.channel),roughnessMapUv:C&&y(A.roughnessMap.channel),anisotropyMapUv:We&&y(A.anisotropyMap.channel),clearcoatMapUv:tt&&y(A.clearcoatMap.channel),clearcoatNormalMapUv:Yt&&y(A.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:we&&y(A.clearcoatRoughnessMap.channel),iridescenceMapUv:ot&&y(A.iridescenceMap.channel),iridescenceThicknessMapUv:Mt&&y(A.iridescenceThicknessMap.channel),sheenColorMapUv:Rt&&y(A.sheenColorMap.channel),sheenRoughnessMapUv:dt&&y(A.sheenRoughnessMap.channel),specularMapUv:tn&&y(A.specularMap.channel),specularColorMapUv:Ot&&y(A.specularColorMap.channel),specularIntensityMapUv:En&&y(A.specularIntensityMap.channel),transmissionMapUv:z&&y(A.transmissionMap.channel),thicknessMapUv:Ke&&y(A.thicknessMap.channel),alphaMapUv:he&&y(A.alphaMap.channel),vertexTangents:!!me.attributes.tangent&&(Ne||M),vertexColors:A.vertexColors,vertexAlphas:A.vertexColors===!0&&!!me.attributes.color&&me.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!me.attributes.uv&&(Kt||he),fog:!!J,useFog:A.fog===!0,fogExp2:!!J&&J.isFogExp2,flatShading:A.flatShading===!0,sizeAttenuation:A.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:vt,skinning:V.isSkinnedMesh===!0,morphTargets:me.morphAttributes.position!==void 0,morphNormals:me.morphAttributes.normal!==void 0,morphColors:me.morphAttributes.color!==void 0,morphTargetsCount:xe,morphTextureStride:ke,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:A.dithering,shadowMapEnabled:s.shadowMap.enabled&&N.length>0,shadowMapType:s.shadowMap.type,toneMapping:Ln,decodeVideoTexture:Kt&&A.map.isVideoTexture===!0&&qt.getTransfer(A.map.colorSpace)===xn,decodeVideoTextureEmissive:Et&&A.emissiveMap.isVideoTexture===!0&&qt.getTransfer(A.emissiveMap.colorSpace)===xn,premultipliedAlpha:A.premultipliedAlpha,doubleSided:A.side===bi,flipSided:A.side===hi,useDepthPacking:A.depthPacking>=0,depthPacking:A.depthPacking||0,index0AttributeName:A.index0AttributeName,extensionClipCullDistance:Ft&&A.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ft&&A.extensions.multiDraw===!0||Tt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:A.customProgramCacheKey()};return ei.vertexUv1s=c.has(1),ei.vertexUv2s=c.has(2),ei.vertexUv3s=c.has(3),c.clear(),ei}function u(A){let b=[];if(A.shaderID?b.push(A.shaderID):(b.push(A.customVertexShaderID),b.push(A.customFragmentShaderID)),A.defines!==void 0)for(let N in A.defines)b.push(N),b.push(A.defines[N]);return A.isRawShaderMaterial===!1&&(T(b,A),g(b,A),b.push(s.outputColorSpace)),b.push(A.customProgramCacheKey),b.join()}function T(A,b){A.push(b.precision),A.push(b.outputColorSpace),A.push(b.envMapMode),A.push(b.envMapCubeUVHeight),A.push(b.mapUv),A.push(b.alphaMapUv),A.push(b.lightMapUv),A.push(b.aoMapUv),A.push(b.bumpMapUv),A.push(b.normalMapUv),A.push(b.displacementMapUv),A.push(b.emissiveMapUv),A.push(b.metalnessMapUv),A.push(b.roughnessMapUv),A.push(b.anisotropyMapUv),A.push(b.clearcoatMapUv),A.push(b.clearcoatNormalMapUv),A.push(b.clearcoatRoughnessMapUv),A.push(b.iridescenceMapUv),A.push(b.iridescenceThicknessMapUv),A.push(b.sheenColorMapUv),A.push(b.sheenRoughnessMapUv),A.push(b.specularMapUv),A.push(b.specularColorMapUv),A.push(b.specularIntensityMapUv),A.push(b.transmissionMapUv),A.push(b.thicknessMapUv),A.push(b.combine),A.push(b.fogExp2),A.push(b.sizeAttenuation),A.push(b.morphTargetsCount),A.push(b.morphAttributeCount),A.push(b.numDirLights),A.push(b.numPointLights),A.push(b.numSpotLights),A.push(b.numSpotLightMaps),A.push(b.numHemiLights),A.push(b.numRectAreaLights),A.push(b.numDirLightShadows),A.push(b.numPointLightShadows),A.push(b.numSpotLightShadows),A.push(b.numSpotLightShadowsWithMaps),A.push(b.numLightProbes),A.push(b.shadowMapType),A.push(b.toneMapping),A.push(b.numClippingPlanes),A.push(b.numClipIntersection),A.push(b.depthPacking)}function g(A,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),A.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reverseDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),A.push(a.mask)}function v(A){let b=_[A.type],N;if(b){let j=Os[b];N=kr.clone(j.uniforms)}else N=A.uniforms;return N}function B(A,b){let N;for(let j=0,V=h.length;j<V;j++){let J=h[j];if(J.cacheKey===b){N=J,++N.usedTimes;break}}return N===void 0&&(N=new gS(s,b,A,r),h.push(N)),N}function L(A){if(--A.usedTimes===0){let b=h.indexOf(A);h[b]=h[h.length-1],h.pop(),A.destroy()}}function D(A){l.remove(A)}function F(){l.dispose()}return{getParameters:p,getProgramCacheKey:u,getUniforms:v,acquireProgram:B,releaseProgram:L,releaseShaderCache:D,programs:h,dispose:F}}function vS(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function yS(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function hg(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function ug(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(f,d,m,_,y,p){let u=s[e];return u===void 0?(u={id:f.id,object:f,geometry:d,material:m,groupOrder:_,renderOrder:f.renderOrder,z:y,group:p},s[e]=u):(u.id=f.id,u.object=f,u.geometry=d,u.material=m,u.groupOrder=_,u.renderOrder=f.renderOrder,u.z=y,u.group=p),e++,u}function a(f,d,m,_,y,p){let u=o(f,d,m,_,y,p);m.transmission>0?n.push(u):m.transparent===!0?i.push(u):t.push(u)}function l(f,d,m,_,y,p){let u=o(f,d,m,_,y,p);m.transmission>0?n.unshift(u):m.transparent===!0?i.unshift(u):t.unshift(u)}function c(f,d){t.length>1&&t.sort(f||yS),n.length>1&&n.sort(d||hg),i.length>1&&i.sort(d||hg)}function h(){for(let f=e,d=s.length;f<d;f++){let m=s[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:l,finish:h,sort:c}}function MS(){let s=new WeakMap;function e(n,i){let r=s.get(n),o;return r===void 0?(o=new ug,s.set(n,[o])):i>=r.length?(o=new ug,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function SS(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new U,color:new ce};break;case"SpotLight":t={position:new U,direction:new U,color:new ce,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new ce,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new ce,groundColor:new ce};break;case"RectAreaLight":t={color:new ce,position:new U,halfWidth:new U,halfHeight:new U};break}return s[e.id]=t,t}}}function bS(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}function ES(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function wS(s){let e=new SS,t=bS(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new U);let i=new U,r=new Bt,o=new Bt;function a(c){let h=0,f=0,d=0;for(let A=0;A<9;A++)n.probe[A].set(0,0,0);let m=0,_=0,y=0,p=0,u=0,T=0,g=0,v=0,B=0,L=0,D=0;c.sort(ES);for(let A=0,b=c.length;A<b;A++){let N=c[A],j=N.color,V=N.intensity,J=N.distance,me=N.shadow&&N.shadow.map?N.shadow.map.texture:null;if(N.isAmbientLight)h+=j.r*V,f+=j.g*V,d+=j.b*V;else if(N.isLightProbe){for(let te=0;te<9;te++)n.probe[te].addScaledVector(N.sh.coefficients[te],V);D++}else if(N.isDirectionalLight){let te=e.get(N);if(te.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let Ee=N.shadow,ie=t.get(N);ie.shadowIntensity=Ee.intensity,ie.shadowBias=Ee.bias,ie.shadowNormalBias=Ee.normalBias,ie.shadowRadius=Ee.radius,ie.shadowMapSize=Ee.mapSize,n.directionalShadow[m]=ie,n.directionalShadowMap[m]=me,n.directionalShadowMatrix[m]=N.shadow.matrix,T++}n.directional[m]=te,m++}else if(N.isSpotLight){let te=e.get(N);te.position.setFromMatrixPosition(N.matrixWorld),te.color.copy(j).multiplyScalar(V),te.distance=J,te.coneCos=Math.cos(N.angle),te.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),te.decay=N.decay,n.spot[y]=te;let Ee=N.shadow;if(N.map&&(n.spotLightMap[B]=N.map,B++,Ee.updateMatrices(N),N.castShadow&&L++),n.spotLightMatrix[y]=Ee.matrix,N.castShadow){let ie=t.get(N);ie.shadowIntensity=Ee.intensity,ie.shadowBias=Ee.bias,ie.shadowNormalBias=Ee.normalBias,ie.shadowRadius=Ee.radius,ie.shadowMapSize=Ee.mapSize,n.spotShadow[y]=ie,n.spotShadowMap[y]=me,v++}y++}else if(N.isRectAreaLight){let te=e.get(N);te.color.copy(j).multiplyScalar(V),te.halfWidth.set(N.width*.5,0,0),te.halfHeight.set(0,N.height*.5,0),n.rectArea[p]=te,p++}else if(N.isPointLight){let te=e.get(N);if(te.color.copy(N.color).multiplyScalar(N.intensity),te.distance=N.distance,te.decay=N.decay,N.castShadow){let Ee=N.shadow,ie=t.get(N);ie.shadowIntensity=Ee.intensity,ie.shadowBias=Ee.bias,ie.shadowNormalBias=Ee.normalBias,ie.shadowRadius=Ee.radius,ie.shadowMapSize=Ee.mapSize,ie.shadowCameraNear=Ee.camera.near,ie.shadowCameraFar=Ee.camera.far,n.pointShadow[_]=ie,n.pointShadowMap[_]=me,n.pointShadowMatrix[_]=N.shadow.matrix,g++}n.point[_]=te,_++}else if(N.isHemisphereLight){let te=e.get(N);te.skyColor.copy(N.color).multiplyScalar(V),te.groundColor.copy(N.groundColor).multiplyScalar(V),n.hemi[u]=te,u++}}p>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ze.LTC_FLOAT_1,n.rectAreaLTC2=Ze.LTC_FLOAT_2):(n.rectAreaLTC1=Ze.LTC_HALF_1,n.rectAreaLTC2=Ze.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=d;let F=n.hash;(F.directionalLength!==m||F.pointLength!==_||F.spotLength!==y||F.rectAreaLength!==p||F.hemiLength!==u||F.numDirectionalShadows!==T||F.numPointShadows!==g||F.numSpotShadows!==v||F.numSpotMaps!==B||F.numLightProbes!==D)&&(n.directional.length=m,n.spot.length=y,n.rectArea.length=p,n.point.length=_,n.hemi.length=u,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.pointShadow.length=g,n.pointShadowMap.length=g,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=T,n.pointShadowMatrix.length=g,n.spotLightMatrix.length=v+B-L,n.spotLightMap.length=B,n.numSpotLightShadowsWithMaps=L,n.numLightProbes=D,F.directionalLength=m,F.pointLength=_,F.spotLength=y,F.rectAreaLength=p,F.hemiLength=u,F.numDirectionalShadows=T,F.numPointShadows=g,F.numSpotShadows=v,F.numSpotMaps=B,F.numLightProbes=D,n.version=TS++)}function l(c,h){let f=0,d=0,m=0,_=0,y=0,p=h.matrixWorldInverse;for(let u=0,T=c.length;u<T;u++){let g=c[u];if(g.isDirectionalLight){let v=n.directional[f];v.direction.setFromMatrixPosition(g.matrixWorld),i.setFromMatrixPosition(g.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(p),f++}else if(g.isSpotLight){let v=n.spot[m];v.position.setFromMatrixPosition(g.matrixWorld),v.position.applyMatrix4(p),v.direction.setFromMatrixPosition(g.matrixWorld),i.setFromMatrixPosition(g.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(p),m++}else if(g.isRectAreaLight){let v=n.rectArea[_];v.position.setFromMatrixPosition(g.matrixWorld),v.position.applyMatrix4(p),o.identity(),r.copy(g.matrixWorld),r.premultiply(p),o.extractRotation(r),v.halfWidth.set(g.width*.5,0,0),v.halfHeight.set(0,g.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),_++}else if(g.isPointLight){let v=n.point[d];v.position.setFromMatrixPosition(g.matrixWorld),v.position.applyMatrix4(p),d++}else if(g.isHemisphereLight){let v=n.hemi[y];v.direction.setFromMatrixPosition(g.matrixWorld),v.direction.transformDirection(p),y++}}}return{setup:a,setupView:l,state:n}}function fg(s){let e=new wS(s),t=[],n=[];function i(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function AS(s){let e=new WeakMap;function t(i,r=0){let o=e.get(i),a;return o===void 0?(a=new fg(s),e.set(i,[a])):r>=o.length?(a=new fg(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}function PS(s,e,t){let n=new xl,i=new Re,r=new Re,o=new dn,a=new Ed({depthPacking:M_}),l=new wd,c={},h=t.maxTextureSize,f={[hs]:hi,[hi]:hs,[bi]:bi},d=new on({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Re},radius:{value:4}},vertexShader:RS,fragmentShader:CS}),m=d.clone();m.defines.HORIZONTAL_PASS=1;let _=new Dn;_.setAttribute("position",new Zt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Vt(_,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Og;let u=this.type;this.render=function(L,D,F){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||L.length===0)return;let A=s.getRenderTarget(),b=s.getActiveCubeFace(),N=s.getActiveMipmapLevel(),j=s.state;j.setBlending(zs),j.buffers.color.setClear(1,1,1,1),j.buffers.depth.setTest(!0),j.setScissorTest(!1);let V=u!==Qs&&this.type===Qs,J=u===Qs&&this.type!==Qs;for(let me=0,te=L.length;me<te;me++){let Ee=L[me],ie=Ee.shadow;if(ie===void 0){console.warn("THREE.WebGLShadowMap:",Ee,"has no shadow.");continue}if(ie.autoUpdate===!1&&ie.needsUpdate===!1)continue;i.copy(ie.mapSize);let Ve=ie.getFrameExtents();if(i.multiply(Ve),r.copy(ie.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/Ve.x),i.x=r.x*Ve.x,ie.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/Ve.y),i.y=r.y*Ve.y,ie.mapSize.y=r.y)),ie.map===null||V===!0||J===!0){let xe=this.type!==Qs?{minFilter:Ti,magFilter:Ti}:{};ie.map!==null&&ie.map.dispose(),ie.map=new Ui(i.x,i.y,xe),ie.map.texture.name=Ee.name+".shadowMap",ie.camera.updateProjectionMatrix()}s.setRenderTarget(ie.map),s.clear();let et=ie.getViewportCount();for(let xe=0;xe<et;xe++){let ke=ie.getViewport(xe);o.set(r.x*ke.x,r.y*ke.y,r.x*ke.z,r.y*ke.w),j.viewport(o),ie.updateMatrices(Ee,xe),n=ie.getFrustum(),v(D,F,ie.camera,Ee,this.type)}ie.isPointLightShadow!==!0&&this.type===Qs&&T(ie,F),ie.needsUpdate=!1}u=this.type,p.needsUpdate=!1,s.setRenderTarget(A,b,N)};function T(L,D){let F=e.update(y);d.defines.VSM_SAMPLES!==L.blurSamples&&(d.defines.VSM_SAMPLES=L.blurSamples,m.defines.VSM_SAMPLES=L.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),L.mapPass===null&&(L.mapPass=new Ui(i.x,i.y)),d.uniforms.shadow_pass.value=L.map.texture,d.uniforms.resolution.value=L.mapSize,d.uniforms.radius.value=L.radius,s.setRenderTarget(L.mapPass),s.clear(),s.renderBufferDirect(D,null,F,d,y,null),m.uniforms.shadow_pass.value=L.mapPass.texture,m.uniforms.resolution.value=L.mapSize,m.uniforms.radius.value=L.radius,s.setRenderTarget(L.map),s.clear(),s.renderBufferDirect(D,null,F,m,y,null)}function g(L,D,F,A){let b=null,N=F.isPointLight===!0?L.customDistanceMaterial:L.customDepthMaterial;if(N!==void 0)b=N;else if(b=F.isPointLight===!0?l:a,s.localClippingEnabled&&D.clipShadows===!0&&Array.isArray(D.clippingPlanes)&&D.clippingPlanes.length!==0||D.displacementMap&&D.displacementScale!==0||D.alphaMap&&D.alphaTest>0||D.map&&D.alphaTest>0){let j=b.uuid,V=D.uuid,J=c[j];J===void 0&&(J={},c[j]=J);let me=J[V];me===void 0&&(me=b.clone(),J[V]=me,D.addEventListener("dispose",B)),b=me}if(b.visible=D.visible,b.wireframe=D.wireframe,A===Qs?b.side=D.shadowSide!==null?D.shadowSide:D.side:b.side=D.shadowSide!==null?D.shadowSide:f[D.side],b.alphaMap=D.alphaMap,b.alphaTest=D.alphaTest,b.map=D.map,b.clipShadows=D.clipShadows,b.clippingPlanes=D.clippingPlanes,b.clipIntersection=D.clipIntersection,b.displacementMap=D.displacementMap,b.displacementScale=D.displacementScale,b.displacementBias=D.displacementBias,b.wireframeLinewidth=D.wireframeLinewidth,b.linewidth=D.linewidth,F.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let j=s.properties.get(b);j.light=F}return b}function v(L,D,F,A,b){if(L.visible===!1)return;if(L.layers.test(D.layers)&&(L.isMesh||L.isLine||L.isPoints)&&(L.castShadow||L.receiveShadow&&b===Qs)&&(!L.frustumCulled||n.intersectsObject(L))){L.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,L.matrixWorld);let V=e.update(L),J=L.material;if(Array.isArray(J)){let me=V.groups;for(let te=0,Ee=me.length;te<Ee;te++){let ie=me[te],Ve=J[ie.materialIndex];if(Ve&&Ve.visible){let et=g(L,Ve,A,b);L.onBeforeShadow(s,L,D,F,V,et,ie),s.renderBufferDirect(F,null,V,et,L,ie),L.onAfterShadow(s,L,D,F,V,et,ie)}}}else if(J.visible){let me=g(L,J,A,b);L.onBeforeShadow(s,L,D,F,V,me,null),s.renderBufferDirect(F,null,V,me,L,null),L.onAfterShadow(s,L,D,F,V,me,null)}}let j=L.children;for(let V=0,J=j.length;V<J;V++)v(j[V],D,F,A,b)}function B(L){L.target.removeEventListener("dispose",B);for(let F in c){let A=c[F],b=L.target.uuid;b in A&&(A[b].dispose(),delete A[b])}}}function LS(s,e){function t(){let z=!1,Ke=new dn,se=null,he=new dn(0,0,0,0);return{setMask:function(Ye){se!==Ye&&!z&&(s.colorMask(Ye,Ye,Ye,Ye),se=Ye)},setLocked:function(Ye){z=Ye},setClear:function(Ye,je,Ft,Ln,ei){ei===!0&&(Ye*=Ln,je*=Ln,Ft*=Ln),Ke.set(Ye,je,Ft,Ln),he.equals(Ke)===!1&&(s.clearColor(Ye,je,Ft,Ln),he.copy(Ke))},reset:function(){z=!1,se=null,he.set(-1,0,0,0)}}}function n(){let z=!1,Ke=!1,se=null,he=null,Ye=null;return{setReversed:function(je){if(Ke!==je){let Ft=e.get("EXT_clip_control");Ke?Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.ZERO_TO_ONE_EXT):Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.NEGATIVE_ONE_TO_ONE_EXT);let Ln=Ye;Ye=null,this.setClear(Ln)}Ke=je},getReversed:function(){return Ke},setTest:function(je){je?Oe(s.DEPTH_TEST):vt(s.DEPTH_TEST)},setMask:function(je){se!==je&&!z&&(s.depthMask(je),se=je)},setFunc:function(je){if(Ke&&(je=IS[je]),he!==je){switch(je){case Lf:s.depthFunc(s.NEVER);break;case Df:s.depthFunc(s.ALWAYS);break;case Uf:s.depthFunc(s.LESS);break;case na:s.depthFunc(s.LEQUAL);break;case Nf:s.depthFunc(s.EQUAL);break;case Ff:s.depthFunc(s.GEQUAL);break;case Of:s.depthFunc(s.GREATER);break;case Bf:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}he=je}},setLocked:function(je){z=je},setClear:function(je){Ye!==je&&(Ke&&(je=1-je),s.clearDepth(je),Ye=je)},reset:function(){z=!1,se=null,he=null,Ye=null,Ke=!1}}}function i(){let z=!1,Ke=null,se=null,he=null,Ye=null,je=null,Ft=null,Ln=null,ei=null;return{setTest:function(Gt){z||(Gt?Oe(s.STENCIL_TEST):vt(s.STENCIL_TEST))},setMask:function(Gt){Ke!==Gt&&!z&&(s.stencilMask(Gt),Ke=Gt)},setFunc:function(Gt,Ri,li){(se!==Gt||he!==Ri||Ye!==li)&&(s.stencilFunc(Gt,Ri,li),se=Gt,he=Ri,Ye=li)},setOp:function(Gt,Ri,li){(je!==Gt||Ft!==Ri||Ln!==li)&&(s.stencilOp(Gt,Ri,li),je=Gt,Ft=Ri,Ln=li)},setLocked:function(Gt){z=Gt},setClear:function(Gt){ei!==Gt&&(s.clearStencil(Gt),ei=Gt)},reset:function(){z=!1,Ke=null,se=null,he=null,Ye=null,je=null,Ft=null,Ln=null,ei=null}}}let r=new t,o=new n,a=new i,l=new WeakMap,c=new WeakMap,h={},f={},d=new WeakMap,m=[],_=null,y=!1,p=null,u=null,T=null,g=null,v=null,B=null,L=null,D=new ce(0,0,0),F=0,A=!1,b=null,N=null,j=null,V=null,J=null,me=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),te=!1,Ee=0,ie=s.getParameter(s.VERSION);ie.indexOf("WebGL")!==-1?(Ee=parseFloat(/^WebGL (\d)/.exec(ie)[1]),te=Ee>=1):ie.indexOf("OpenGL ES")!==-1&&(Ee=parseFloat(/^OpenGL ES (\d)/.exec(ie)[1]),te=Ee>=2);let Ve=null,et={},xe=s.getParameter(s.SCISSOR_BOX),ke=s.getParameter(s.VIEWPORT),sn=new dn().fromArray(xe),X=new dn().fromArray(ke);function Le(z,Ke,se,he){let Ye=new Uint8Array(4),je=s.createTexture();s.bindTexture(z,je),s.texParameteri(z,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(z,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ft=0;Ft<se;Ft++)z===s.TEXTURE_3D||z===s.TEXTURE_2D_ARRAY?s.texImage3D(Ke,0,s.RGBA,1,1,he,0,s.RGBA,s.UNSIGNED_BYTE,Ye):s.texImage2D(Ke+Ft,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Ye);return je}let it={};it[s.TEXTURE_2D]=Le(s.TEXTURE_2D,s.TEXTURE_2D,1),it[s.TEXTURE_CUBE_MAP]=Le(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),it[s.TEXTURE_2D_ARRAY]=Le(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),it[s.TEXTURE_3D]=Le(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Oe(s.DEPTH_TEST),o.setFunc(na),be(!1),Ne(p0),Oe(s.CULL_FACE),I(zs);function Oe(z){h[z]!==!0&&(s.enable(z),h[z]=!0)}function vt(z){h[z]!==!1&&(s.disable(z),h[z]=!1)}function At(z,Ke){return f[z]!==Ke?(s.bindFramebuffer(z,Ke),f[z]=Ke,z===s.DRAW_FRAMEBUFFER&&(f[s.FRAMEBUFFER]=Ke),z===s.FRAMEBUFFER&&(f[s.DRAW_FRAMEBUFFER]=Ke),!0):!1}function Tt(z,Ke){let se=m,he=!1;if(z){se=d.get(Ke),se===void 0&&(se=[],d.set(Ke,se));let Ye=z.textures;if(se.length!==Ye.length||se[0]!==s.COLOR_ATTACHMENT0){for(let je=0,Ft=Ye.length;je<Ft;je++)se[je]=s.COLOR_ATTACHMENT0+je;se.length=Ye.length,he=!0}}else se[0]!==s.BACK&&(se[0]=s.BACK,he=!0);he&&s.drawBuffers(se)}function Kt(z){return _!==z?(s.useProgram(z),_=z,!0):!1}let ge={[lo]:s.FUNC_ADD,[jx]:s.FUNC_SUBTRACT,[Qx]:s.FUNC_REVERSE_SUBTRACT};ge[e_]=s.MIN,ge[t_]=s.MAX;let Ce={[n_]:s.ZERO,[i_]:s.ONE,[s_]:s.SRC_COLOR,[Pf]:s.SRC_ALPHA,[h_]:s.SRC_ALPHA_SATURATE,[l_]:s.DST_COLOR,[o_]:s.DST_ALPHA,[r_]:s.ONE_MINUS_SRC_COLOR,[If]:s.ONE_MINUS_SRC_ALPHA,[c_]:s.ONE_MINUS_DST_COLOR,[a_]:s.ONE_MINUS_DST_ALPHA,[u_]:s.CONSTANT_COLOR,[f_]:s.ONE_MINUS_CONSTANT_COLOR,[d_]:s.CONSTANT_ALPHA,[p_]:s.ONE_MINUS_CONSTANT_ALPHA};function I(z,Ke,se,he,Ye,je,Ft,Ln,ei,Gt){if(z===zs){y===!0&&(vt(s.BLEND),y=!1);return}if(y===!1&&(Oe(s.BLEND),y=!0),z!==$x){if(z!==p||Gt!==A){if((u!==lo||v!==lo)&&(s.blendEquation(s.FUNC_ADD),u=lo,v=lo),Gt)switch(z){case jo:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ei:s.blendFunc(s.ONE,s.ONE);break;case m0:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case g0:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case jo:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ei:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case m0:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case g0:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}T=null,g=null,B=null,L=null,D.set(0,0,0),F=0,p=z,A=Gt}return}Ye=Ye||Ke,je=je||se,Ft=Ft||he,(Ke!==u||Ye!==v)&&(s.blendEquationSeparate(ge[Ke],ge[Ye]),u=Ke,v=Ye),(se!==T||he!==g||je!==B||Ft!==L)&&(s.blendFuncSeparate(Ce[se],Ce[he],Ce[je],Ce[Ft]),T=se,g=he,B=je,L=Ft),(Ln.equals(D)===!1||ei!==F)&&(s.blendColor(Ln.r,Ln.g,Ln.b,ei),D.copy(Ln),F=ei),p=z,A=!1}function ct(z,Ke){z.side===bi?vt(s.CULL_FACE):Oe(s.CULL_FACE);let se=z.side===hi;Ke&&(se=!se),be(se),z.blending===jo&&z.transparent===!1?I(zs):I(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),r.setMask(z.colorWrite);let he=z.stencilWrite;a.setTest(he),he&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),Et(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?Oe(s.SAMPLE_ALPHA_TO_COVERAGE):vt(s.SAMPLE_ALPHA_TO_COVERAGE)}function be(z){b!==z&&(z?s.frontFace(s.CW):s.frontFace(s.CCW),b=z)}function Ne(z){z!==Zx?(Oe(s.CULL_FACE),z!==N&&(z===p0?s.cullFace(s.BACK):z===Kx?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):vt(s.CULL_FACE),N=z}function He(z){z!==j&&(te&&s.lineWidth(z),j=z)}function Et(z,Ke,se){z?(Oe(s.POLYGON_OFFSET_FILL),(V!==Ke||J!==se)&&(s.polygonOffset(Ke,se),V=Ke,J=se)):vt(s.POLYGON_OFFSET_FILL)}function st(z){z?Oe(s.SCISSOR_TEST):vt(s.SCISSOR_TEST)}function C(z){z===void 0&&(z=s.TEXTURE0+me-1),Ve!==z&&(s.activeTexture(z),Ve=z)}function M(z,Ke,se){se===void 0&&(Ve===null?se=s.TEXTURE0+me-1:se=Ve);let he=et[se];he===void 0&&(he={type:void 0,texture:void 0},et[se]=he),(he.type!==z||he.texture!==Ke)&&(Ve!==se&&(s.activeTexture(se),Ve=se),s.bindTexture(z,Ke||it[z]),he.type=z,he.texture=Ke)}function Y(){let z=et[Ve];z!==void 0&&z.type!==void 0&&(s.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function re(){try{s.compressedTexImage2D.apply(s,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function de(){try{s.compressedTexImage3D.apply(s,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function oe(){try{s.texSubImage2D.apply(s,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function rt(){try{s.texSubImage3D.apply(s,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function We(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function tt(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Yt(){try{s.texStorage2D.apply(s,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function we(){try{s.texStorage3D.apply(s,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ot(){try{s.texImage2D.apply(s,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Mt(){try{s.texImage3D.apply(s,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Rt(z){sn.equals(z)===!1&&(s.scissor(z.x,z.y,z.z,z.w),sn.copy(z))}function dt(z){X.equals(z)===!1&&(s.viewport(z.x,z.y,z.z,z.w),X.copy(z))}function tn(z,Ke){let se=c.get(Ke);se===void 0&&(se=new WeakMap,c.set(Ke,se));let he=se.get(z);he===void 0&&(he=s.getUniformBlockIndex(Ke,z.name),se.set(z,he))}function Ot(z,Ke){let he=c.get(Ke).get(z);l.get(Ke)!==he&&(s.uniformBlockBinding(Ke,he,z.__bindingPointIndex),l.set(Ke,he))}function En(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},Ve=null,et={},f={},d=new WeakMap,m=[],_=null,y=!1,p=null,u=null,T=null,g=null,v=null,B=null,L=null,D=new ce(0,0,0),F=0,A=!1,b=null,N=null,j=null,V=null,J=null,sn.set(0,0,s.canvas.width,s.canvas.height),X.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Oe,disable:vt,bindFramebuffer:At,drawBuffers:Tt,useProgram:Kt,setBlending:I,setMaterial:ct,setFlipSided:be,setCullFace:Ne,setLineWidth:He,setPolygonOffset:Et,setScissorTest:st,activeTexture:C,bindTexture:M,unbindTexture:Y,compressedTexImage2D:re,compressedTexImage3D:de,texImage2D:ot,texImage3D:Mt,updateUBOMapping:tn,uniformBlockBinding:Ot,texStorage2D:Yt,texStorage3D:we,texSubImage2D:oe,texSubImage3D:rt,compressedTexSubImage2D:We,compressedTexSubImage3D:tt,scissor:Rt,viewport:dt,reset:En}}function dg(s,e,t,n){let i=DS(n);switch(t){case Gg:return s*e;case Xg:return s*e;case Yg:return s*e*2;case op:return s*e/i.components*i.byteLength;case ap:return s*e/i.components*i.byteLength;case qg:return s*e*2/i.components*i.byteLength;case lp:return s*e*2/i.components*i.byteLength;case Wg:return s*e*3/i.components*i.byteLength;case ls:return s*e*4/i.components*i.byteLength;case cp:return s*e*4/i.components*i.byteLength;case sh:case rh:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case oh:case ah:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Vf:case Wf:return Math.max(s,16)*Math.max(e,8)/4;case Hf:case Gf:return Math.max(s,8)*Math.max(e,8)/2;case Xf:case Yf:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case qf:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Zf:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Kf:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Jf:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case $f:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case jf:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Qf:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case ed:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case td:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case nd:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case id:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case sd:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case rd:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case od:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case ad:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case lh:case ld:case cd:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Zg:case hd:return Math.ceil(s/4)*Math.ceil(e/4)*8;case ud:case fd:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function DS(s){switch(s){case ir:case kg:return{byteLength:1,components:1};case ml:case Hg:case Ps:return{byteLength:2,components:1};case sp:case rp:return{byteLength:2,components:4};case uo:case ip:case Rs:return{byteLength:4,components:1};case Vg:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function US(s,e,t,n,i,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Re,h=new WeakMap,f,d=new WeakMap,m=!1;try{m=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(C){}function _(C,M){return m?new OffscreenCanvas(C,M):gl("canvas")}function y(C,M,Y){let re=1,de=st(C);if((de.width>Y||de.height>Y)&&(re=Y/Math.max(de.width,de.height)),re<1)if(typeof HTMLImageElement!="undefined"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&C instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&C instanceof ImageBitmap||typeof VideoFrame!="undefined"&&C instanceof VideoFrame){let oe=Math.floor(re*de.width),rt=Math.floor(re*de.height);f===void 0&&(f=_(oe,rt));let We=M?_(oe,rt):f;return We.width=oe,We.height=rt,We.getContext("2d").drawImage(C,0,0,oe,rt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+de.width+"x"+de.height+") to ("+oe+"x"+rt+")."),We}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+de.width+"x"+de.height+")."),C;return C}function p(C){return C.generateMipmaps}function u(C){s.generateMipmap(C)}function T(C){return C.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?s.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function g(C,M,Y,re,de=!1){if(C!==null){if(s[C]!==void 0)return s[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let oe=M;if(M===s.RED&&(Y===s.FLOAT&&(oe=s.R32F),Y===s.HALF_FLOAT&&(oe=s.R16F),Y===s.UNSIGNED_BYTE&&(oe=s.R8)),M===s.RED_INTEGER&&(Y===s.UNSIGNED_BYTE&&(oe=s.R8UI),Y===s.UNSIGNED_SHORT&&(oe=s.R16UI),Y===s.UNSIGNED_INT&&(oe=s.R32UI),Y===s.BYTE&&(oe=s.R8I),Y===s.SHORT&&(oe=s.R16I),Y===s.INT&&(oe=s.R32I)),M===s.RG&&(Y===s.FLOAT&&(oe=s.RG32F),Y===s.HALF_FLOAT&&(oe=s.RG16F),Y===s.UNSIGNED_BYTE&&(oe=s.RG8)),M===s.RG_INTEGER&&(Y===s.UNSIGNED_BYTE&&(oe=s.RG8UI),Y===s.UNSIGNED_SHORT&&(oe=s.RG16UI),Y===s.UNSIGNED_INT&&(oe=s.RG32UI),Y===s.BYTE&&(oe=s.RG8I),Y===s.SHORT&&(oe=s.RG16I),Y===s.INT&&(oe=s.RG32I)),M===s.RGB_INTEGER&&(Y===s.UNSIGNED_BYTE&&(oe=s.RGB8UI),Y===s.UNSIGNED_SHORT&&(oe=s.RGB16UI),Y===s.UNSIGNED_INT&&(oe=s.RGB32UI),Y===s.BYTE&&(oe=s.RGB8I),Y===s.SHORT&&(oe=s.RGB16I),Y===s.INT&&(oe=s.RGB32I)),M===s.RGBA_INTEGER&&(Y===s.UNSIGNED_BYTE&&(oe=s.RGBA8UI),Y===s.UNSIGNED_SHORT&&(oe=s.RGBA16UI),Y===s.UNSIGNED_INT&&(oe=s.RGBA32UI),Y===s.BYTE&&(oe=s.RGBA8I),Y===s.SHORT&&(oe=s.RGBA16I),Y===s.INT&&(oe=s.RGBA32I)),M===s.RGB&&Y===s.UNSIGNED_INT_5_9_9_9_REV&&(oe=s.RGB9_E5),M===s.RGBA){let rt=de?Hh:qt.getTransfer(re);Y===s.FLOAT&&(oe=s.RGBA32F),Y===s.HALF_FLOAT&&(oe=s.RGBA16F),Y===s.UNSIGNED_BYTE&&(oe=rt===xn?s.SRGB8_ALPHA8:s.RGBA8),Y===s.UNSIGNED_SHORT_4_4_4_4&&(oe=s.RGBA4),Y===s.UNSIGNED_SHORT_5_5_5_1&&(oe=s.RGB5_A1)}return(oe===s.R16F||oe===s.R32F||oe===s.RG16F||oe===s.RG32F||oe===s.RGBA16F||oe===s.RGBA32F)&&e.get("EXT_color_buffer_float"),oe}function v(C,M){let Y;return C?M===null||M===uo||M===ra?Y=s.DEPTH24_STENCIL8:M===Rs?Y=s.DEPTH32F_STENCIL8:M===ml&&(Y=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===uo||M===ra?Y=s.DEPTH_COMPONENT24:M===Rs?Y=s.DEPTH_COMPONENT32F:M===ml&&(Y=s.DEPTH_COMPONENT16),Y}function B(C,M){return p(C)===!0||C.isFramebufferTexture&&C.minFilter!==Ti&&C.minFilter!==ai?Math.log2(Math.max(M.width,M.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?M.mipmaps.length:1}function L(C){let M=C.target;M.removeEventListener("dispose",L),F(M),M.isVideoTexture&&h.delete(M)}function D(C){let M=C.target;M.removeEventListener("dispose",D),b(M)}function F(C){let M=n.get(C);if(M.__webglInit===void 0)return;let Y=C.source,re=d.get(Y);if(re){let de=re[M.__cacheKey];de.usedTimes--,de.usedTimes===0&&A(C),Object.keys(re).length===0&&d.delete(Y)}n.remove(C)}function A(C){let M=n.get(C);s.deleteTexture(M.__webglTexture);let Y=C.source,re=d.get(Y);delete re[M.__cacheKey],o.memory.textures--}function b(C){let M=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let re=0;re<6;re++){if(Array.isArray(M.__webglFramebuffer[re]))for(let de=0;de<M.__webglFramebuffer[re].length;de++)s.deleteFramebuffer(M.__webglFramebuffer[re][de]);else s.deleteFramebuffer(M.__webglFramebuffer[re]);M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer[re])}else{if(Array.isArray(M.__webglFramebuffer))for(let re=0;re<M.__webglFramebuffer.length;re++)s.deleteFramebuffer(M.__webglFramebuffer[re]);else s.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&s.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let re=0;re<M.__webglColorRenderbuffer.length;re++)M.__webglColorRenderbuffer[re]&&s.deleteRenderbuffer(M.__webglColorRenderbuffer[re]);M.__webglDepthRenderbuffer&&s.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let Y=C.textures;for(let re=0,de=Y.length;re<de;re++){let oe=n.get(Y[re]);oe.__webglTexture&&(s.deleteTexture(oe.__webglTexture),o.memory.textures--),n.remove(Y[re])}n.remove(C)}let N=0;function j(){N=0}function V(){let C=N;return C>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+i.maxTextures),N+=1,C}function J(C){let M=[];return M.push(C.wrapS),M.push(C.wrapT),M.push(C.wrapR||0),M.push(C.magFilter),M.push(C.minFilter),M.push(C.anisotropy),M.push(C.internalFormat),M.push(C.format),M.push(C.type),M.push(C.generateMipmaps),M.push(C.premultiplyAlpha),M.push(C.flipY),M.push(C.unpackAlignment),M.push(C.colorSpace),M.join()}function me(C,M){let Y=n.get(C);if(C.isVideoTexture&&He(C),C.isRenderTargetTexture===!1&&C.version>0&&Y.__version!==C.version){let re=C.image;if(re===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(Y,C,M);return}}t.bindTexture(s.TEXTURE_2D,Y.__webglTexture,s.TEXTURE0+M)}function te(C,M){let Y=n.get(C);if(C.version>0&&Y.__version!==C.version){X(Y,C,M);return}t.bindTexture(s.TEXTURE_2D_ARRAY,Y.__webglTexture,s.TEXTURE0+M)}function Ee(C,M){let Y=n.get(C);if(C.version>0&&Y.__version!==C.version){X(Y,C,M);return}t.bindTexture(s.TEXTURE_3D,Y.__webglTexture,s.TEXTURE0+M)}function ie(C,M){let Y=n.get(C);if(C.version>0&&Y.__version!==C.version){Le(Y,C,M);return}t.bindTexture(s.TEXTURE_CUBE_MAP,Y.__webglTexture,s.TEXTURE0+M)}let Ve={[Cs]:s.REPEAT,[As]:s.CLAMP_TO_EDGE,[pl]:s.MIRRORED_REPEAT},et={[Ti]:s.NEAREST,[np]:s.NEAREST_MIPMAP_NEAREST,[Ko]:s.NEAREST_MIPMAP_LINEAR,[ai]:s.LINEAR,[al]:s.LINEAR_MIPMAP_NEAREST,[ki]:s.LINEAR_MIPMAP_LINEAR},xe={[b_]:s.NEVER,[C_]:s.ALWAYS,[T_]:s.LESS,[$g]:s.LEQUAL,[E_]:s.EQUAL,[R_]:s.GEQUAL,[w_]:s.GREATER,[A_]:s.NOTEQUAL};function ke(C,M){if(M.type===Rs&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===ai||M.magFilter===al||M.magFilter===Ko||M.magFilter===ki||M.minFilter===ai||M.minFilter===al||M.minFilter===Ko||M.minFilter===ki)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(C,s.TEXTURE_WRAP_S,Ve[M.wrapS]),s.texParameteri(C,s.TEXTURE_WRAP_T,Ve[M.wrapT]),(C===s.TEXTURE_3D||C===s.TEXTURE_2D_ARRAY)&&s.texParameteri(C,s.TEXTURE_WRAP_R,Ve[M.wrapR]),s.texParameteri(C,s.TEXTURE_MAG_FILTER,et[M.magFilter]),s.texParameteri(C,s.TEXTURE_MIN_FILTER,et[M.minFilter]),M.compareFunction&&(s.texParameteri(C,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(C,s.TEXTURE_COMPARE_FUNC,xe[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Ti||M.minFilter!==Ko&&M.minFilter!==ki||M.type===Rs&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let Y=e.get("EXT_texture_filter_anisotropic");s.texParameterf(C,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,i.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function sn(C,M){let Y=!1;C.__webglInit===void 0&&(C.__webglInit=!0,M.addEventListener("dispose",L));let re=M.source,de=d.get(re);de===void 0&&(de={},d.set(re,de));let oe=J(M);if(oe!==C.__cacheKey){de[oe]===void 0&&(de[oe]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),de[oe].usedTimes++;let rt=de[C.__cacheKey];rt!==void 0&&(de[C.__cacheKey].usedTimes--,rt.usedTimes===0&&A(M)),C.__cacheKey=oe,C.__webglTexture=de[oe].texture}return Y}function X(C,M,Y){let re=s.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(re=s.TEXTURE_2D_ARRAY),M.isData3DTexture&&(re=s.TEXTURE_3D);let de=sn(C,M),oe=M.source;t.bindTexture(re,C.__webglTexture,s.TEXTURE0+Y);let rt=n.get(oe);if(oe.version!==rt.__version||de===!0){t.activeTexture(s.TEXTURE0+Y);let We=qt.getPrimaries(qt.workingColorSpace),tt=M.colorSpace===Bs?null:qt.getPrimaries(M.colorSpace),Yt=M.colorSpace===Bs||We===tt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Yt);let we=y(M.image,!1,i.maxTextureSize);we=Et(M,we);let ot=r.convert(M.format,M.colorSpace),Mt=r.convert(M.type),Rt=g(M.internalFormat,ot,Mt,M.colorSpace,M.isVideoTexture);ke(re,M);let dt,tn=M.mipmaps,Ot=M.isVideoTexture!==!0,En=rt.__version===void 0||de===!0,z=oe.dataReady,Ke=B(M,we);if(M.isDepthTexture)Rt=v(M.format===oa,M.type),En&&(Ot?t.texStorage2D(s.TEXTURE_2D,1,Rt,we.width,we.height):t.texImage2D(s.TEXTURE_2D,0,Rt,we.width,we.height,0,ot,Mt,null));else if(M.isDataTexture)if(tn.length>0){Ot&&En&&t.texStorage2D(s.TEXTURE_2D,Ke,Rt,tn[0].width,tn[0].height);for(let se=0,he=tn.length;se<he;se++)dt=tn[se],Ot?z&&t.texSubImage2D(s.TEXTURE_2D,se,0,0,dt.width,dt.height,ot,Mt,dt.data):t.texImage2D(s.TEXTURE_2D,se,Rt,dt.width,dt.height,0,ot,Mt,dt.data);M.generateMipmaps=!1}else Ot?(En&&t.texStorage2D(s.TEXTURE_2D,Ke,Rt,we.width,we.height),z&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,we.width,we.height,ot,Mt,we.data)):t.texImage2D(s.TEXTURE_2D,0,Rt,we.width,we.height,0,ot,Mt,we.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Ot&&En&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ke,Rt,tn[0].width,tn[0].height,we.depth);for(let se=0,he=tn.length;se<he;se++)if(dt=tn[se],M.format!==ls)if(ot!==null)if(Ot){if(z)if(M.layerUpdates.size>0){let Ye=dg(dt.width,dt.height,M.format,M.type);for(let je of M.layerUpdates){let Ft=dt.data.subarray(je*Ye/dt.data.BYTES_PER_ELEMENT,(je+1)*Ye/dt.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,se,0,0,je,dt.width,dt.height,1,ot,Ft)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,se,0,0,0,dt.width,dt.height,we.depth,ot,dt.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,se,Rt,dt.width,dt.height,we.depth,0,dt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ot?z&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,se,0,0,0,dt.width,dt.height,we.depth,ot,Mt,dt.data):t.texImage3D(s.TEXTURE_2D_ARRAY,se,Rt,dt.width,dt.height,we.depth,0,ot,Mt,dt.data)}else{Ot&&En&&t.texStorage2D(s.TEXTURE_2D,Ke,Rt,tn[0].width,tn[0].height);for(let se=0,he=tn.length;se<he;se++)dt=tn[se],M.format!==ls?ot!==null?Ot?z&&t.compressedTexSubImage2D(s.TEXTURE_2D,se,0,0,dt.width,dt.height,ot,dt.data):t.compressedTexImage2D(s.TEXTURE_2D,se,Rt,dt.width,dt.height,0,dt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ot?z&&t.texSubImage2D(s.TEXTURE_2D,se,0,0,dt.width,dt.height,ot,Mt,dt.data):t.texImage2D(s.TEXTURE_2D,se,Rt,dt.width,dt.height,0,ot,Mt,dt.data)}else if(M.isDataArrayTexture)if(Ot){if(En&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ke,Rt,we.width,we.height,we.depth),z)if(M.layerUpdates.size>0){let se=dg(we.width,we.height,M.format,M.type);for(let he of M.layerUpdates){let Ye=we.data.subarray(he*se/we.data.BYTES_PER_ELEMENT,(he+1)*se/we.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,he,we.width,we.height,1,ot,Mt,Ye)}M.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,we.width,we.height,we.depth,ot,Mt,we.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Rt,we.width,we.height,we.depth,0,ot,Mt,we.data);else if(M.isData3DTexture)Ot?(En&&t.texStorage3D(s.TEXTURE_3D,Ke,Rt,we.width,we.height,we.depth),z&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,we.width,we.height,we.depth,ot,Mt,we.data)):t.texImage3D(s.TEXTURE_3D,0,Rt,we.width,we.height,we.depth,0,ot,Mt,we.data);else if(M.isFramebufferTexture){if(En)if(Ot)t.texStorage2D(s.TEXTURE_2D,Ke,Rt,we.width,we.height);else{let se=we.width,he=we.height;for(let Ye=0;Ye<Ke;Ye++)t.texImage2D(s.TEXTURE_2D,Ye,Rt,se,he,0,ot,Mt,null),se>>=1,he>>=1}}else if(tn.length>0){if(Ot&&En){let se=st(tn[0]);t.texStorage2D(s.TEXTURE_2D,Ke,Rt,se.width,se.height)}for(let se=0,he=tn.length;se<he;se++)dt=tn[se],Ot?z&&t.texSubImage2D(s.TEXTURE_2D,se,0,0,ot,Mt,dt):t.texImage2D(s.TEXTURE_2D,se,Rt,ot,Mt,dt);M.generateMipmaps=!1}else if(Ot){if(En){let se=st(we);t.texStorage2D(s.TEXTURE_2D,Ke,Rt,se.width,se.height)}z&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,ot,Mt,we)}else t.texImage2D(s.TEXTURE_2D,0,Rt,ot,Mt,we);p(M)&&u(re),rt.__version=oe.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function Le(C,M,Y){if(M.image.length!==6)return;let re=sn(C,M),de=M.source;t.bindTexture(s.TEXTURE_CUBE_MAP,C.__webglTexture,s.TEXTURE0+Y);let oe=n.get(de);if(de.version!==oe.__version||re===!0){t.activeTexture(s.TEXTURE0+Y);let rt=qt.getPrimaries(qt.workingColorSpace),We=M.colorSpace===Bs?null:qt.getPrimaries(M.colorSpace),tt=M.colorSpace===Bs||rt===We?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt);let Yt=M.isCompressedTexture||M.image[0].isCompressedTexture,we=M.image[0]&&M.image[0].isDataTexture,ot=[];for(let he=0;he<6;he++)!Yt&&!we?ot[he]=y(M.image[he],!0,i.maxCubemapSize):ot[he]=we?M.image[he].image:M.image[he],ot[he]=Et(M,ot[he]);let Mt=ot[0],Rt=r.convert(M.format,M.colorSpace),dt=r.convert(M.type),tn=g(M.internalFormat,Rt,dt,M.colorSpace),Ot=M.isVideoTexture!==!0,En=oe.__version===void 0||re===!0,z=de.dataReady,Ke=B(M,Mt);ke(s.TEXTURE_CUBE_MAP,M);let se;if(Yt){Ot&&En&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Ke,tn,Mt.width,Mt.height);for(let he=0;he<6;he++){se=ot[he].mipmaps;for(let Ye=0;Ye<se.length;Ye++){let je=se[Ye];M.format!==ls?Rt!==null?Ot?z&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ye,0,0,je.width,je.height,Rt,je.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ye,tn,je.width,je.height,0,je.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ot?z&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ye,0,0,je.width,je.height,Rt,dt,je.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ye,tn,je.width,je.height,0,Rt,dt,je.data)}}}else{if(se=M.mipmaps,Ot&&En){se.length>0&&Ke++;let he=st(ot[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Ke,tn,he.width,he.height)}for(let he=0;he<6;he++)if(we){Ot?z&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,ot[he].width,ot[he].height,Rt,dt,ot[he].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,tn,ot[he].width,ot[he].height,0,Rt,dt,ot[he].data);for(let Ye=0;Ye<se.length;Ye++){let Ft=se[Ye].image[he].image;Ot?z&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ye+1,0,0,Ft.width,Ft.height,Rt,dt,Ft.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ye+1,tn,Ft.width,Ft.height,0,Rt,dt,Ft.data)}}else{Ot?z&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,Rt,dt,ot[he]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,tn,Rt,dt,ot[he]);for(let Ye=0;Ye<se.length;Ye++){let je=se[Ye];Ot?z&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ye+1,0,0,Rt,dt,je.image[he]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ye+1,tn,Rt,dt,je.image[he])}}}p(M)&&u(s.TEXTURE_CUBE_MAP),oe.__version=de.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function it(C,M,Y,re,de,oe){let rt=r.convert(Y.format,Y.colorSpace),We=r.convert(Y.type),tt=g(Y.internalFormat,rt,We,Y.colorSpace),Yt=n.get(M),we=n.get(Y);if(we.__renderTarget=M,!Yt.__hasExternalTextures){let ot=Math.max(1,M.width>>oe),Mt=Math.max(1,M.height>>oe);de===s.TEXTURE_3D||de===s.TEXTURE_2D_ARRAY?t.texImage3D(de,oe,tt,ot,Mt,M.depth,0,rt,We,null):t.texImage2D(de,oe,tt,ot,Mt,0,rt,We,null)}t.bindFramebuffer(s.FRAMEBUFFER,C),Ne(M)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,re,de,we.__webglTexture,0,be(M)):(de===s.TEXTURE_2D||de>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&de<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,re,de,we.__webglTexture,oe),t.bindFramebuffer(s.FRAMEBUFFER,null)}function Oe(C,M,Y){if(s.bindRenderbuffer(s.RENDERBUFFER,C),M.depthBuffer){let re=M.depthTexture,de=re&&re.isDepthTexture?re.type:null,oe=v(M.stencilBuffer,de),rt=M.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,We=be(M);Ne(M)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,We,oe,M.width,M.height):Y?s.renderbufferStorageMultisample(s.RENDERBUFFER,We,oe,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,oe,M.width,M.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,rt,s.RENDERBUFFER,C)}else{let re=M.textures;for(let de=0;de<re.length;de++){let oe=re[de],rt=r.convert(oe.format,oe.colorSpace),We=r.convert(oe.type),tt=g(oe.internalFormat,rt,We,oe.colorSpace),Yt=be(M);Y&&Ne(M)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Yt,tt,M.width,M.height):Ne(M)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Yt,tt,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,tt,M.width,M.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function vt(C,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,C),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let re=n.get(M.depthTexture);re.__renderTarget=M,(!re.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),me(M.depthTexture,0);let de=re.__webglTexture,oe=be(M);if(M.depthTexture.format===Qo)Ne(M)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,de,0,oe):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,de,0);else if(M.depthTexture.format===oa)Ne(M)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,de,0,oe):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,de,0);else throw new Error("Unknown depthTexture format")}function At(C){let M=n.get(C),Y=C.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==C.depthTexture){let re=C.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),re){let de=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,re.removeEventListener("dispose",de)};re.addEventListener("dispose",de),M.__depthDisposeCallback=de}M.__boundDepthTexture=re}if(C.depthTexture&&!M.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");vt(M.__webglFramebuffer,C)}else if(Y){M.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(t.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer[re]),M.__webglDepthbuffer[re]===void 0)M.__webglDepthbuffer[re]=s.createRenderbuffer(),Oe(M.__webglDepthbuffer[re],C,!1);else{let de=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,oe=M.__webglDepthbuffer[re];s.bindRenderbuffer(s.RENDERBUFFER,oe),s.framebufferRenderbuffer(s.FRAMEBUFFER,de,s.RENDERBUFFER,oe)}}else if(t.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=s.createRenderbuffer(),Oe(M.__webglDepthbuffer,C,!1);else{let re=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,de=M.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,de),s.framebufferRenderbuffer(s.FRAMEBUFFER,re,s.RENDERBUFFER,de)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Tt(C,M,Y){let re=n.get(C);M!==void 0&&it(re.__webglFramebuffer,C,C.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),Y!==void 0&&At(C)}function Kt(C){let M=C.texture,Y=n.get(C),re=n.get(M);C.addEventListener("dispose",D);let de=C.textures,oe=C.isWebGLCubeRenderTarget===!0,rt=de.length>1;if(rt||(re.__webglTexture===void 0&&(re.__webglTexture=s.createTexture()),re.__version=M.version,o.memory.textures++),oe){Y.__webglFramebuffer=[];for(let We=0;We<6;We++)if(M.mipmaps&&M.mipmaps.length>0){Y.__webglFramebuffer[We]=[];for(let tt=0;tt<M.mipmaps.length;tt++)Y.__webglFramebuffer[We][tt]=s.createFramebuffer()}else Y.__webglFramebuffer[We]=s.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){Y.__webglFramebuffer=[];for(let We=0;We<M.mipmaps.length;We++)Y.__webglFramebuffer[We]=s.createFramebuffer()}else Y.__webglFramebuffer=s.createFramebuffer();if(rt)for(let We=0,tt=de.length;We<tt;We++){let Yt=n.get(de[We]);Yt.__webglTexture===void 0&&(Yt.__webglTexture=s.createTexture(),o.memory.textures++)}if(C.samples>0&&Ne(C)===!1){Y.__webglMultisampledFramebuffer=s.createFramebuffer(),Y.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let We=0;We<de.length;We++){let tt=de[We];Y.__webglColorRenderbuffer[We]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,Y.__webglColorRenderbuffer[We]);let Yt=r.convert(tt.format,tt.colorSpace),we=r.convert(tt.type),ot=g(tt.internalFormat,Yt,we,tt.colorSpace,C.isXRRenderTarget===!0),Mt=be(C);s.renderbufferStorageMultisample(s.RENDERBUFFER,Mt,ot,C.width,C.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+We,s.RENDERBUFFER,Y.__webglColorRenderbuffer[We])}s.bindRenderbuffer(s.RENDERBUFFER,null),C.depthBuffer&&(Y.__webglDepthRenderbuffer=s.createRenderbuffer(),Oe(Y.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(oe){t.bindTexture(s.TEXTURE_CUBE_MAP,re.__webglTexture),ke(s.TEXTURE_CUBE_MAP,M);for(let We=0;We<6;We++)if(M.mipmaps&&M.mipmaps.length>0)for(let tt=0;tt<M.mipmaps.length;tt++)it(Y.__webglFramebuffer[We][tt],C,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+We,tt);else it(Y.__webglFramebuffer[We],C,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+We,0);p(M)&&u(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(rt){for(let We=0,tt=de.length;We<tt;We++){let Yt=de[We],we=n.get(Yt);t.bindTexture(s.TEXTURE_2D,we.__webglTexture),ke(s.TEXTURE_2D,Yt),it(Y.__webglFramebuffer,C,Yt,s.COLOR_ATTACHMENT0+We,s.TEXTURE_2D,0),p(Yt)&&u(s.TEXTURE_2D)}t.unbindTexture()}else{let We=s.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(We=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(We,re.__webglTexture),ke(We,M),M.mipmaps&&M.mipmaps.length>0)for(let tt=0;tt<M.mipmaps.length;tt++)it(Y.__webglFramebuffer[tt],C,M,s.COLOR_ATTACHMENT0,We,tt);else it(Y.__webglFramebuffer,C,M,s.COLOR_ATTACHMENT0,We,0);p(M)&&u(We),t.unbindTexture()}C.depthBuffer&&At(C)}function ge(C){let M=C.textures;for(let Y=0,re=M.length;Y<re;Y++){let de=M[Y];if(p(de)){let oe=T(C),rt=n.get(de).__webglTexture;t.bindTexture(oe,rt),u(oe),t.unbindTexture()}}}let Ce=[],I=[];function ct(C){if(C.samples>0){if(Ne(C)===!1){let M=C.textures,Y=C.width,re=C.height,de=s.COLOR_BUFFER_BIT,oe=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,rt=n.get(C),We=M.length>1;if(We)for(let tt=0;tt<M.length;tt++)t.bindFramebuffer(s.FRAMEBUFFER,rt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+tt,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,rt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+tt,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,rt.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,rt.__webglFramebuffer);for(let tt=0;tt<M.length;tt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(de|=s.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(de|=s.STENCIL_BUFFER_BIT)),We){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,rt.__webglColorRenderbuffer[tt]);let Yt=n.get(M[tt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Yt,0)}s.blitFramebuffer(0,0,Y,re,0,0,Y,re,de,s.NEAREST),l===!0&&(Ce.length=0,I.length=0,Ce.push(s.COLOR_ATTACHMENT0+tt),C.depthBuffer&&C.resolveDepthBuffer===!1&&(Ce.push(oe),I.push(oe),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,I)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Ce))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),We)for(let tt=0;tt<M.length;tt++){t.bindFramebuffer(s.FRAMEBUFFER,rt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+tt,s.RENDERBUFFER,rt.__webglColorRenderbuffer[tt]);let Yt=n.get(M[tt]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,rt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+tt,s.TEXTURE_2D,Yt,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,rt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){let M=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[M])}}}function be(C){return Math.min(i.maxSamples,C.samples)}function Ne(C){let M=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function He(C){let M=o.render.frame;h.get(C)!==M&&(h.set(C,M),C.update())}function Et(C,M){let Y=C.colorSpace,re=C.format,de=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||Y!==Ai&&Y!==Bs&&(qt.getTransfer(Y)===xn?(re!==ls||de!==ir)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),M}function st(C){return typeof HTMLImageElement!="undefined"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame!="undefined"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=V,this.resetTextureUnits=j,this.setTexture2D=me,this.setTexture2DArray=te,this.setTexture3D=Ee,this.setTextureCube=ie,this.rebindTextures=Tt,this.setupRenderTarget=Kt,this.updateRenderTargetMipmap=ge,this.updateMultisampleRenderTarget=ct,this.setupDepthRenderbuffer=At,this.setupFrameBufferTexture=it,this.useMultisampledRTT=Ne}function NS(s,e){function t(n,i=Bs){let r,o=qt.getTransfer(i);if(n===ir)return s.UNSIGNED_BYTE;if(n===sp)return s.UNSIGNED_SHORT_4_4_4_4;if(n===rp)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Vg)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===kg)return s.BYTE;if(n===Hg)return s.SHORT;if(n===ml)return s.UNSIGNED_SHORT;if(n===ip)return s.INT;if(n===uo)return s.UNSIGNED_INT;if(n===Rs)return s.FLOAT;if(n===Ps)return s.HALF_FLOAT;if(n===Gg)return s.ALPHA;if(n===Wg)return s.RGB;if(n===ls)return s.RGBA;if(n===Xg)return s.LUMINANCE;if(n===Yg)return s.LUMINANCE_ALPHA;if(n===Qo)return s.DEPTH_COMPONENT;if(n===oa)return s.DEPTH_STENCIL;if(n===op)return s.RED;if(n===ap)return s.RED_INTEGER;if(n===qg)return s.RG;if(n===lp)return s.RG_INTEGER;if(n===cp)return s.RGBA_INTEGER;if(n===sh||n===rh||n===oh||n===ah)if(o===xn)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===sh)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===rh)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===oh)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ah)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===sh)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===rh)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===oh)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ah)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Hf||n===Vf||n===Gf||n===Wf)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Hf)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Vf)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Gf)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Wf)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Xf||n===Yf||n===qf)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Xf||n===Yf)return o===xn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===qf)return o===xn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Zf||n===Kf||n===Jf||n===$f||n===jf||n===Qf||n===ed||n===td||n===nd||n===id||n===sd||n===rd||n===od||n===ad)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Zf)return o===xn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Kf)return o===xn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Jf)return o===xn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===$f)return o===xn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===jf)return o===xn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Qf)return o===xn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ed)return o===xn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===td)return o===xn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===nd)return o===xn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===id)return o===xn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===sd)return o===xn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===rd)return o===xn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===od)return o===xn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ad)return o===xn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===lh||n===ld||n===cd)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===lh)return o===xn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ld)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===cd)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Zg||n===hd||n===ud||n===fd)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===lh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===hd)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ud)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===fd)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ra?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}function kS(s,e){function t(p,u){p.matrixAutoUpdate===!0&&p.updateMatrix(),u.value.copy(p.matrix)}function n(p,u){u.color.getRGB(p.fogColor.value,ex(s)),u.isFog?(p.fogNear.value=u.near,p.fogFar.value=u.far):u.isFogExp2&&(p.fogDensity.value=u.density)}function i(p,u,T,g,v){u.isMeshBasicMaterial||u.isMeshLambertMaterial?r(p,u):u.isMeshToonMaterial?(r(p,u),f(p,u)):u.isMeshPhongMaterial?(r(p,u),h(p,u)):u.isMeshStandardMaterial?(r(p,u),d(p,u),u.isMeshPhysicalMaterial&&m(p,u,v)):u.isMeshMatcapMaterial?(r(p,u),_(p,u)):u.isMeshDepthMaterial?r(p,u):u.isMeshDistanceMaterial?(r(p,u),y(p,u)):u.isMeshNormalMaterial?r(p,u):u.isLineBasicMaterial?(o(p,u),u.isLineDashedMaterial&&a(p,u)):u.isPointsMaterial?l(p,u,T,g):u.isSpriteMaterial?c(p,u):u.isShadowMaterial?(p.color.value.copy(u.color),p.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(p,u){p.opacity.value=u.opacity,u.color&&p.diffuse.value.copy(u.color),u.emissive&&p.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(p.map.value=u.map,t(u.map,p.mapTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,t(u.alphaMap,p.alphaMapTransform)),u.bumpMap&&(p.bumpMap.value=u.bumpMap,t(u.bumpMap,p.bumpMapTransform),p.bumpScale.value=u.bumpScale,u.side===hi&&(p.bumpScale.value*=-1)),u.normalMap&&(p.normalMap.value=u.normalMap,t(u.normalMap,p.normalMapTransform),p.normalScale.value.copy(u.normalScale),u.side===hi&&p.normalScale.value.negate()),u.displacementMap&&(p.displacementMap.value=u.displacementMap,t(u.displacementMap,p.displacementMapTransform),p.displacementScale.value=u.displacementScale,p.displacementBias.value=u.displacementBias),u.emissiveMap&&(p.emissiveMap.value=u.emissiveMap,t(u.emissiveMap,p.emissiveMapTransform)),u.specularMap&&(p.specularMap.value=u.specularMap,t(u.specularMap,p.specularMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest);let T=e.get(u),g=T.envMap,v=T.envMapRotation;g&&(p.envMap.value=g,oo.copy(v),oo.x*=-1,oo.y*=-1,oo.z*=-1,g.isCubeTexture&&g.isRenderTargetTexture===!1&&(oo.y*=-1,oo.z*=-1),p.envMapRotation.value.setFromMatrix4(zS.makeRotationFromEuler(oo)),p.flipEnvMap.value=g.isCubeTexture&&g.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=u.reflectivity,p.ior.value=u.ior,p.refractionRatio.value=u.refractionRatio),u.lightMap&&(p.lightMap.value=u.lightMap,p.lightMapIntensity.value=u.lightMapIntensity,t(u.lightMap,p.lightMapTransform)),u.aoMap&&(p.aoMap.value=u.aoMap,p.aoMapIntensity.value=u.aoMapIntensity,t(u.aoMap,p.aoMapTransform))}function o(p,u){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,u.map&&(p.map.value=u.map,t(u.map,p.mapTransform))}function a(p,u){p.dashSize.value=u.dashSize,p.totalSize.value=u.dashSize+u.gapSize,p.scale.value=u.scale}function l(p,u,T,g){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,p.size.value=u.size*T,p.scale.value=g*.5,u.map&&(p.map.value=u.map,t(u.map,p.uvTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,t(u.alphaMap,p.alphaMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest)}function c(p,u){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,p.rotation.value=u.rotation,u.map&&(p.map.value=u.map,t(u.map,p.mapTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,t(u.alphaMap,p.alphaMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest)}function h(p,u){p.specular.value.copy(u.specular),p.shininess.value=Math.max(u.shininess,1e-4)}function f(p,u){u.gradientMap&&(p.gradientMap.value=u.gradientMap)}function d(p,u){p.metalness.value=u.metalness,u.metalnessMap&&(p.metalnessMap.value=u.metalnessMap,t(u.metalnessMap,p.metalnessMapTransform)),p.roughness.value=u.roughness,u.roughnessMap&&(p.roughnessMap.value=u.roughnessMap,t(u.roughnessMap,p.roughnessMapTransform)),u.envMap&&(p.envMapIntensity.value=u.envMapIntensity)}function m(p,u,T){p.ior.value=u.ior,u.sheen>0&&(p.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),p.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(p.sheenColorMap.value=u.sheenColorMap,t(u.sheenColorMap,p.sheenColorMapTransform)),u.sheenRoughnessMap&&(p.sheenRoughnessMap.value=u.sheenRoughnessMap,t(u.sheenRoughnessMap,p.sheenRoughnessMapTransform))),u.clearcoat>0&&(p.clearcoat.value=u.clearcoat,p.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(p.clearcoatMap.value=u.clearcoatMap,t(u.clearcoatMap,p.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,t(u.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(p.clearcoatNormalMap.value=u.clearcoatNormalMap,t(u.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===hi&&p.clearcoatNormalScale.value.negate())),u.dispersion>0&&(p.dispersion.value=u.dispersion),u.iridescence>0&&(p.iridescence.value=u.iridescence,p.iridescenceIOR.value=u.iridescenceIOR,p.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(p.iridescenceMap.value=u.iridescenceMap,t(u.iridescenceMap,p.iridescenceMapTransform)),u.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=u.iridescenceThicknessMap,t(u.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),u.transmission>0&&(p.transmission.value=u.transmission,p.transmissionSamplerMap.value=T.texture,p.transmissionSamplerSize.value.set(T.width,T.height),u.transmissionMap&&(p.transmissionMap.value=u.transmissionMap,t(u.transmissionMap,p.transmissionMapTransform)),p.thickness.value=u.thickness,u.thicknessMap&&(p.thicknessMap.value=u.thicknessMap,t(u.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=u.attenuationDistance,p.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(p.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(p.anisotropyMap.value=u.anisotropyMap,t(u.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=u.specularIntensity,p.specularColor.value.copy(u.specularColor),u.specularColorMap&&(p.specularColorMap.value=u.specularColorMap,t(u.specularColorMap,p.specularColorMapTransform)),u.specularIntensityMap&&(p.specularIntensityMap.value=u.specularIntensityMap,t(u.specularIntensityMap,p.specularIntensityMapTransform))}function _(p,u){u.matcap&&(p.matcap.value=u.matcap)}function y(p,u){let T=e.get(u).light;p.referencePosition.value.setFromMatrixPosition(T.matrixWorld),p.nearDistance.value=T.shadow.camera.near,p.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function HS(s,e,t,n){let i={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(T,g){let v=g.program;n.uniformBlockBinding(T,v)}function c(T,g){let v=i[T.id];v===void 0&&(_(T),v=h(T),i[T.id]=v,T.addEventListener("dispose",p));let B=g.program;n.updateUBOMapping(T,B);let L=e.render.frame;r[T.id]!==L&&(d(T),r[T.id]=L)}function h(T){let g=f();T.__bindingPointIndex=g;let v=s.createBuffer(),B=T.__size,L=T.usage;return s.bindBuffer(s.UNIFORM_BUFFER,v),s.bufferData(s.UNIFORM_BUFFER,B,L),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,g,v),v}function f(){for(let T=0;T<a;T++)if(o.indexOf(T)===-1)return o.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(T){let g=i[T.id],v=T.uniforms,B=T.__cache;s.bindBuffer(s.UNIFORM_BUFFER,g);for(let L=0,D=v.length;L<D;L++){let F=Array.isArray(v[L])?v[L]:[v[L]];for(let A=0,b=F.length;A<b;A++){let N=F[A];if(m(N,L,A,B)===!0){let j=N.__offset,V=Array.isArray(N.value)?N.value:[N.value],J=0;for(let me=0;me<V.length;me++){let te=V[me],Ee=y(te);typeof te=="number"||typeof te=="boolean"?(N.__data[0]=te,s.bufferSubData(s.UNIFORM_BUFFER,j+J,N.__data)):te.isMatrix3?(N.__data[0]=te.elements[0],N.__data[1]=te.elements[1],N.__data[2]=te.elements[2],N.__data[3]=0,N.__data[4]=te.elements[3],N.__data[5]=te.elements[4],N.__data[6]=te.elements[5],N.__data[7]=0,N.__data[8]=te.elements[6],N.__data[9]=te.elements[7],N.__data[10]=te.elements[8],N.__data[11]=0):(te.toArray(N.__data,J),J+=Ee.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,j,N.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function m(T,g,v,B){let L=T.value,D=g+"_"+v;if(B[D]===void 0)return typeof L=="number"||typeof L=="boolean"?B[D]=L:B[D]=L.clone(),!0;{let F=B[D];if(typeof L=="number"||typeof L=="boolean"){if(F!==L)return B[D]=L,!0}else if(F.equals(L)===!1)return F.copy(L),!0}return!1}function _(T){let g=T.uniforms,v=0,B=16;for(let D=0,F=g.length;D<F;D++){let A=Array.isArray(g[D])?g[D]:[g[D]];for(let b=0,N=A.length;b<N;b++){let j=A[b],V=Array.isArray(j.value)?j.value:[j.value];for(let J=0,me=V.length;J<me;J++){let te=V[J],Ee=y(te),ie=v%B,Ve=ie%Ee.boundary,et=ie+Ve;v+=Ve,et!==0&&B-et<Ee.storage&&(v+=B-et),j.__data=new Float32Array(Ee.storage/Float32Array.BYTES_PER_ELEMENT),j.__offset=v,v+=Ee.storage}}}let L=v%B;return L>0&&(v+=B-L),T.__size=v,T.__cache={},this}function y(T){let g={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(g.boundary=4,g.storage=4):T.isVector2?(g.boundary=8,g.storage=8):T.isVector3||T.isColor?(g.boundary=16,g.storage=12):T.isVector4?(g.boundary=16,g.storage=16):T.isMatrix3?(g.boundary=48,g.storage=48):T.isMatrix4?(g.boundary=64,g.storage=64):T.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",T),g}function p(T){let g=T.target;g.removeEventListener("dispose",p);let v=o.indexOf(g.__bindingPointIndex);o.splice(v,1),s.deleteBuffer(i[g.id]),delete i[g.id],delete r[g.id]}function u(){for(let T in i)s.deleteBuffer(i[T]);o=[],i={},r={}}return{bind:l,update:c,dispose:u}}function $c(s,e,t,n,i,r){let o=s.geometry.attributes.position;if(Mh.fromBufferAttribute(o,i),Sh.fromBufferAttribute(o,r),t.distanceSqToSegment(Mh,Sh,Tf,bg)>n)return;Tf.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo(Tf);if(!(l<e.near||l>e.far))return{distance:l,point:bg.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}function Ag(s,e,t,n,i,r,o){let a=Pd.distanceSqToPoint(s);if(a<t){let l=new U;Pd.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}function fp(){let s=0,e=0,t=0,n=0;function i(r,o,a,l){s=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,f){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,m=(a-o)/h-(l-o)/(h+f)+(l-a)/f;d*=h,m*=h,i(o,a,d,m)},calc:function(r){let o=r*r,a=o*r;return s+e*r+t*o+n*a}}}function Rg(s,e,t,n,i){let r=(n-e)*.5,o=(i-t)*.5,a=s*s,l=s*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*s+t}function XS(s,e){let t=1-s;return t*t*e}function YS(s,e){return 2*(1-s)*s*e}function qS(s,e){return s*s*e}function ul(s,e,t,n){return XS(s,e)+YS(s,t)+qS(s,n)}function ZS(s,e){let t=1-s;return t*t*t*e}function KS(s,e){let t=1-s;return 3*t*t*s*e}function JS(s,e){return 3*(1-s)*s*s*e}function $S(s,e){return s*s*s*e}function fl(s,e,t,n,i){return ZS(s,e)+KS(s,t)+JS(s,n)+$S(s,i)}function ox(s,e,t,n,i){let r,o;if(i===pb(s,e,t,n)>0)for(r=e;r<t;r+=n)o=Cg(r,s[r],s[r+1],o);else for(r=t-n;r>=e;r-=n)o=Cg(r,s[r],s[r+1],o);return o&&Gh(o,o.next)&&(Pl(o),o=o.next),o}function po(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(Gh(t,t.next)||On(t.prev,t,t.next)===0)){if(Pl(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Rl(s,e,t,n,i,r,o){if(!s)return;!o&&r&&lb(s,n,i,r);let a=s,l,c;for(;s.prev!==s.next;){if(l=s.prev,c=s.next,r?eb(s,n,i,r):QS(s)){e.push(l.i/t|0),e.push(s.i/t|0),e.push(c.i/t|0),Pl(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=tb(po(s),e,t),Rl(s,e,t,n,i,r,2)):o===2&&nb(s,e,t,n,i,r):Rl(po(s),e,t,n,i,r,1);break}}}function QS(s){let e=s.prev,t=s,n=s.next;if(On(e,t,n)>=0)return!1;let i=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=i<r?i<o?i:o:r<o?r:o,f=a<l?a<c?a:c:l<c?l:c,d=i>r?i>o?i:o:r>o?r:o,m=a>l?a>c?a:c:l>c?l:c,_=n.next;for(;_!==e;){if(_.x>=h&&_.x<=d&&_.y>=f&&_.y<=m&&$o(i,a,r,l,o,c,_.x,_.y)&&On(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function eb(s,e,t,n){let i=s.prev,r=s,o=s.next;if(On(i,r,o)>=0)return!1;let a=i.x,l=r.x,c=o.x,h=i.y,f=r.y,d=o.y,m=a<l?a<c?a:c:l<c?l:c,_=h<f?h<d?h:d:f<d?f:d,y=a>l?a>c?a:c:l>c?l:c,p=h>f?h>d?h:d:f>d?f:d,u=Bd(m,_,e,t,n),T=Bd(y,p,e,t,n),g=s.prevZ,v=s.nextZ;for(;g&&g.z>=u&&v&&v.z<=T;){if(g.x>=m&&g.x<=y&&g.y>=_&&g.y<=p&&g!==i&&g!==o&&$o(a,h,l,f,c,d,g.x,g.y)&&On(g.prev,g,g.next)>=0||(g=g.prevZ,v.x>=m&&v.x<=y&&v.y>=_&&v.y<=p&&v!==i&&v!==o&&$o(a,h,l,f,c,d,v.x,v.y)&&On(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;g&&g.z>=u;){if(g.x>=m&&g.x<=y&&g.y>=_&&g.y<=p&&g!==i&&g!==o&&$o(a,h,l,f,c,d,g.x,g.y)&&On(g.prev,g,g.next)>=0)return!1;g=g.prevZ}for(;v&&v.z<=T;){if(v.x>=m&&v.x<=y&&v.y>=_&&v.y<=p&&v!==i&&v!==o&&$o(a,h,l,f,c,d,v.x,v.y)&&On(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function tb(s,e,t){let n=s;do{let i=n.prev,r=n.next.next;!Gh(i,r)&&ax(i,n,n.next,r)&&Cl(i,r)&&Cl(r,i)&&(e.push(i.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),Pl(n),Pl(n.next),n=s=r),n=n.next}while(n!==s);return po(n)}function nb(s,e,t,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&ub(o,a)){let l=lx(o,a);o=po(o,o.next),l=po(l,l.next),Rl(o,e,t,n,i,r,0),Rl(l,e,t,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function ib(s,e,t,n){let i=[],r,o,a,l,c;for(r=0,o=e.length;r<o;r++)a=e[r]*n,l=r<o-1?e[r+1]*n:s.length,c=ox(s,a,l,n,!1),c===c.next&&(c.steiner=!0),i.push(hb(c));for(i.sort(sb),r=0;r<i.length;r++)t=rb(i[r],t);return t}function sb(s,e){return s.x-e.x}function rb(s,e){let t=ob(s,e);if(!t)return e;let n=lx(t,s);return po(n,n.next),po(t,t.next)}function ob(s,e){let t=e,n=-1/0,i,r=s.x,o=s.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){let d=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=r&&d>n&&(n=d,i=t.x<t.next.x?t:t.next,d===r))return i}t=t.next}while(t!==e);if(!i)return null;let a=i,l=i.x,c=i.y,h=1/0,f;t=i;do r>=t.x&&t.x>=l&&r!==t.x&&$o(o<c?r:n,o,l,c,o<c?n:r,o,t.x,t.y)&&(f=Math.abs(o-t.y)/(r-t.x),Cl(t,s)&&(f<h||f===h&&(t.x>i.x||t.x===i.x&&ab(i,t)))&&(i=t,h=f)),t=t.next;while(t!==a);return i}function ab(s,e){return On(s.prev,s,e.prev)<0&&On(e.next,s,s.next)<0}function lb(s,e,t,n){let i=s;do i.z===0&&(i.z=Bd(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,cb(i)}function cb(s){let e,t,n,i,r,o,a,l,c=1;do{for(t=s,s=null,r=null,o=0;t;){for(o++,n=t,a=0,e=0;e<c&&(a++,n=n.nextZ,!!n);e++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||t.z<=n.z)?(i=t,t=t.nextZ,a--):(i=n,n=n.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;t=n}r.nextZ=null,c*=2}while(o>1);return s}function Bd(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function hb(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function $o(s,e,t,n,i,r,o,a){return(i-o)*(e-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(i-o)*(n-a)}function ub(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!fb(s,e)&&(Cl(s,e)&&Cl(e,s)&&db(s,e)&&(On(s.prev,s,e.prev)||On(s,e.prev,e))||Gh(s,e)&&On(s.prev,s,s.next)>0&&On(e.prev,e,e.next)>0)}function On(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function Gh(s,e){return s.x===e.x&&s.y===e.y}function ax(s,e,t,n){let i=nh(On(s,e,t)),r=nh(On(s,e,n)),o=nh(On(t,n,s)),a=nh(On(t,n,e));return!!(i!==r&&o!==a||i===0&&th(s,t,e)||r===0&&th(s,n,e)||o===0&&th(t,s,n)||a===0&&th(t,e,n))}function th(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function nh(s){return s>0?1:s<0?-1:0}function fb(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&ax(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function Cl(s,e){return On(s.prev,s,s.next)<0?On(s,e,s.next)>=0&&On(s,s.prev,e)>=0:On(s,e,s.prev)<0||On(s,s.next,e)<0}function db(s,e){let t=s,n=!1,i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function lx(s,e){let t=new zd(s.i,s.x,s.y),n=new zd(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Cg(s,e,t,n){let i=new zd(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Pl(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function zd(s,e,t){this.i=s,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function pb(s,e,t,n){let i=0;for(let r=e,o=t-n;r<t;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}function Pg(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function Ig(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}function gb(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}function ih(s,e,t){return!s||!t&&s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function xb(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function _b(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Lg(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)i[o++]=s[a+l]}return i}function cx(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push.apply(t,o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}function vb(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return rr;case"vector":case"vector2":case"vector3":case"vector4":return ar;case"color":return Ih;case"quaternion":return or;case"bool":case"boolean":return Or;case"string":return Br}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function yb(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=vb(s.type);if(s.times===void 0){let t=[],n=[];cx(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}function Fg(){return performance.now()}var Zx,p0,Kx,Og,Jx,Qs,hs,hi,bi,zs,jo,Ei,m0,g0,$x,lo,jx,Qx,e_,t_,n_,i_,s_,r_,Pf,If,o_,a_,l_,c_,h_,u_,f_,d_,p_,Lf,Df,Uf,na,Nf,Ff,Of,Bf,Bg,m_,g_,Lr,$d,jd,Qd,Dl,x_,ep,tp,x0,__,zg,ia,sa,zf,kf,zh,Cs,As,pl,Ti,np,Ko,ai,al,ki,ir,kg,Hg,ml,ip,uo,Rs,Ps,sp,rp,ra,Vg,Gg,Wg,ls,Xg,Yg,Qo,oa,op,ap,qg,lp,cp,sh,rh,oh,ah,Hf,Vf,Gf,Wf,Xf,Yf,qf,Zf,Kf,Jf,$f,jf,Qf,ed,td,nd,id,sd,rd,od,ad,lh,ld,cd,Zg,hd,ud,fd,aa,la,Zu,_0,v0,y0,v_,Kg,kh,Ul,y_,M_,Jg,S_,Bs,Fn,Ai,Hh,xn,Uo,M0,b_,T_,E_,$g,w_,A_,R_,C_,dd,hr,S0,tr,ch,Dr,Mi,b0,ll,ca,go,Re,kt,Ku,T0,qt,E0,w0,A0,R0,C0,No,pd,J_,hh,$_,Xn,dn,md,Ui,uh,gd,Hi,U,$u,P0,us,qs,bs,Rc,Fo,Oo,Bo,Er,wr,to,$a,Cc,Pc,no,j_,ja,Qu,$i,Zs,ef,Ic,Ar,tf,Lc,nf,ha,Bt,zo,Ts,Q_,ev,Rr,Dc,Ki,I0,L0,fs,fh,tv,D0,ko,Ks,Uc,Qa,nv,iv,U0,N0,F0,O0,sv,Ho,sf,In,Es,Js,rf,$s,Vo,Go,B0,of,af,lf,cf,hf,uf,co,Qg,Cr,Nc,ce,Si,rv,ji,Ni,Wn,Fc,Zt,dh,ph,_n,ov,as,df,Wo,Ji,el,ri,Dn,z0,io,Oc,k0,Bc,zc,kc,pf,Hc,H0,Vc,Vt,sr,kr,cv,hv,on,mh,Pr,V0,G0,$n,Xo,Yo,xd,gh,_d,mf,uv,fv,er,so,Wc,xl,Vi,pv,mv,gv,xv,_v,vv,yv,Mv,Sv,bv,Tv,Ev,wv,Av,Rv,Cv,Pv,Iv,Lv,Dv,Uv,Nv,Fv,Ov,Bv,zv,kv,Hv,Vv,Gv,Wv,Xv,Yv,qv,Zv,Kv,Jv,$v,jv,Qv,ey,ty,ny,iy,sy,ry,oy,ay,ly,cy,hy,uy,fy,dy,py,my,gy,xy,_y,vy,yy,My,Sy,by,Ty,Ey,wy,Ay,Ry,Cy,Py,Iy,Ly,Dy,Uy,Ny,Fy,Oy,By,zy,ky,Hy,Vy,Gy,Wy,Xy,Yy,qy,Zy,Ky,Jy,$y,jy,Qy,eM,tM,nM,iM,sM,rM,oM,aM,lM,cM,hM,uM,fM,dM,pM,mM,gM,xM,_M,vM,yM,MM,SM,bM,TM,EM,wM,AM,RM,CM,PM,IM,LM,DM,UM,NM,FM,OM,BM,zM,kM,HM,VM,GM,WM,XM,YM,Ht,Ze,Os,Xc,ro,qM,Ur,Jo,W0,ho,gf,X0,xf,_f,vf,yf,ao,qo,Y0,fa,xh,nx,J0,ix,sx,rx,$0,j0,Q0,eg,tg,vd,yd,Md,Mf,ta,J1,$1,sg,qc,oS,aS,cS,xS,bd,Td,TS,Ed,wd,RS,CS,IS,Ad,Tn,FS,hl,OS,BS,Rd,Cd,oo,zS,_h,_l,vl,Li,yl,pg,mg,gg,VS,xg,Zc,Sf,_g,bf,vh,Ml,da,vg,GS,yh,fo,Zo,yg,Kc,Mg,WS,tl,nl,Qi,Sl,Mh,Sh,Sg,il,Jc,Tf,bg,pa,Tg,Eg,bh,Th,bl,wg,Pd,jc,Qc,Nr,ma,ds,Tl,Id,eh,Ef,wf,Af,Ld,Eh,Dd,wh,Ud,Ah,Nd,Rh,Fd,Od,ga,El,wl,Al,jS,dl,Ch,mb,xa,Ph,wi,Fi,Fr,kd,Hd,Vd,ps,Or,Ih,rr,Gd,or,Br,ar,Lh,Ir,Wd,Mb,lr,js,Xd,Il,Yd,Dh,mo,Uh,Rf,Dg,Ug,Ll,qd,Nh,Ng,sl,Cf,Zd,ms,Kd,cr,Fh,zr,Oh,Bh,dp,Sb,pp,bb,Tb,Eb,wb,Ab,Rb,Cb,Jd,Cn,Zb,Is=Zi(()=>{Zx=0,p0=1,Kx=2,Og=1,Jx=2,Qs=3,hs=0,hi=1,bi=2,zs=0,jo=1,Ei=2,m0=3,g0=4,$x=5,lo=100,jx=101,Qx=102,e_=103,t_=104,n_=200,i_=201,s_=202,r_=203,Pf=204,If=205,o_=206,a_=207,l_=208,c_=209,h_=210,u_=211,f_=212,d_=213,p_=214,Lf=0,Df=1,Uf=2,na=3,Nf=4,Ff=5,Of=6,Bf=7,Bg=0,m_=1,g_=2,Lr=0,$d=1,jd=2,Qd=3,Dl=4,x_=5,ep=6,tp=7,x0="attached",__="detached",zg=300,ia=301,sa=302,zf=303,kf=304,zh=306,Cs=1e3,As=1001,pl=1002,Ti=1003,np=1004,Ko=1005,ai=1006,al=1007,ki=1008,ir=1009,kg=1010,Hg=1011,ml=1012,ip=1013,uo=1014,Rs=1015,Ps=1016,sp=1017,rp=1018,ra=1020,Vg=35902,Gg=1021,Wg=1022,ls=1023,Xg=1024,Yg=1025,Qo=1026,oa=1027,op=1028,ap=1029,qg=1030,lp=1031,cp=1033,sh=33776,rh=33777,oh=33778,ah=33779,Hf=35840,Vf=35841,Gf=35842,Wf=35843,Xf=36196,Yf=37492,qf=37496,Zf=37808,Kf=37809,Jf=37810,$f=37811,jf=37812,Qf=37813,ed=37814,td=37815,nd=37816,id=37817,sd=37818,rd=37819,od=37820,ad=37821,lh=36492,ld=36494,cd=36495,Zg=36283,hd=36284,ud=36285,fd=36286,aa=2300,la=2301,Zu=2302,_0=2400,v0=2401,y0=2402,v_=2500,Kg=0,kh=1,Ul=2,y_=3200,M_=3201,Jg=0,S_=1,Bs="",Fn="srgb",Ai="srgb-linear",Hh="linear",xn="srgb",Uo=7680,M0=519,b_=512,T_=513,E_=514,$g=515,w_=516,A_=517,R_=518,C_=519,dd=35044,hr=35048,S0="300 es",tr=2e3,ch=2001,Dr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}},Mi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],b0=1234567,ll=Math.PI/180,ca=180/Math.PI;go={DEG2RAD:ll,RAD2DEG:ca,generateUUID:cs,clamp:oi,euclideanModulo:hp,mapLinear:P_,inverseLerp:I_,lerp:cl,damp:L_,pingpong:D_,smoothstep:U_,smootherstep:N_,randInt:F_,randFloat:O_,randFloatSpread:B_,seededRandom:z_,degToRad:k_,radToDeg:H_,isPowerOfTwo:V_,ceilPowerOfTwo:G_,floorPowerOfTwo:W_,setQuaternionFromProperEuler:X_,normalize:bn,denormalize:ws},Re=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(oi(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},kt=class s{constructor(e,t,n,i,r,o,a,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c)}set(e,t,n,i,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],f=n[7],d=n[2],m=n[5],_=n[8],y=i[0],p=i[3],u=i[6],T=i[1],g=i[4],v=i[7],B=i[2],L=i[5],D=i[8];return r[0]=o*y+a*T+l*B,r[3]=o*p+a*g+l*L,r[6]=o*u+a*v+l*D,r[1]=c*y+h*T+f*B,r[4]=c*p+h*g+f*L,r[7]=c*u+h*v+f*D,r[2]=d*y+m*T+_*B,r[5]=d*p+m*g+_*L,r[8]=d*u+m*v+_*D,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+i*r*c-i*o*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],f=h*o-a*c,d=a*l-h*r,m=c*r-o*l,_=t*f+n*d+i*m;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/_;return e[0]=f*y,e[1]=(i*c-h*n)*y,e[2]=(a*n-i*o)*y,e[3]=d*y,e[4]=(h*t-i*l)*y,e[5]=(i*r-a*t)*y,e[6]=m*y,e[7]=(n*l-c*t)*y,e[8]=(o*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Ku.makeScale(e,t)),this}rotate(e){return this.premultiply(Ku.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ku.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ku=new kt;T0={};qt={enabled:!0,workingColorSpace:Ai,spaces:{},convert:function(s,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===xn&&(s.r=nr(s.r),s.g=nr(s.g),s.b=nr(s.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(s.applyMatrix3(this.spaces[e].toXYZ),s.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===xn&&(s.r=ea(s.r),s.g=ea(s.g),s.b=ea(s.b))),s},fromWorkingColorSpace:function(s,e){return this.convert(s,this.workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Bs?Hh:this.spaces[s].transfer},getLuminanceCoefficients:function(s,e=this.workingColorSpace){return s.fromArray(this.spaces[e].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,e,t){return s.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};E0=[.64,.33,.3,.6,.15,.06],w0=[.2126,.7152,.0722],A0=[.3127,.329],R0=new kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),C0=new kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);qt.define({[Ai]:{primaries:E0,whitePoint:A0,transfer:Hh,toXYZ:R0,fromXYZ:C0,luminanceCoefficients:w0,workingColorSpaceConfig:{unpackColorSpace:Fn},outputColorSpaceConfig:{drawingBufferColorSpace:Fn}},[Fn]:{primaries:E0,whitePoint:A0,transfer:xn,toXYZ:R0,fromXYZ:C0,luminanceCoefficients:w0,outputColorSpaceConfig:{drawingBufferColorSpace:Fn}}});pd=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{No===void 0&&(No=gl("canvas")),No.width=e.width,No.height=e.height;let n=No.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=No}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){let t=gl("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=nr(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(nr(t[n]/255)*255):t[n]=nr(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},J_=0,hh=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:J_++}),this.uuid=cs(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Ju(i[o].image)):r.push(Ju(i[o]))}else r=Ju(i);n.url=r}return t||(e.images[this.uuid]=n),n}};$_=0,Xn=class s extends Dr{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=As,i=As,r=ai,o=ki,a=ls,l=ir,c=s.DEFAULT_ANISOTROPY,h=Bs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:$_++}),this.uuid=cs(),this.name="",this.source=new hh(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Re(0,0),this.repeat=new Re(1,1),this.center=new Re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new kt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==zg)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Cs:e.x=e.x-Math.floor(e.x);break;case As:e.x=e.x<0?0:1;break;case pl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Cs:e.y=e.y-Math.floor(e.y);break;case As:e.y=e.y<0?0:1;break;case pl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Xn.DEFAULT_IMAGE=null;Xn.DEFAULT_MAPPING=zg;Xn.DEFAULT_ANISOTROPY=1;dn=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,l=e.elements,c=l[0],h=l[4],f=l[8],d=l[1],m=l[5],_=l[9],y=l[2],p=l[6],u=l[10];if(Math.abs(h-d)<.01&&Math.abs(f-y)<.01&&Math.abs(_-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+y)<.1&&Math.abs(_+p)<.1&&Math.abs(c+m+u-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let g=(c+1)/2,v=(m+1)/2,B=(u+1)/2,L=(h+d)/4,D=(f+y)/4,F=(_+p)/4;return g>v&&g>B?g<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(g),i=L/n,r=D/n):v>B?v<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(v),n=L/i,r=F/i):B<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(B),n=D/r,i=F/r),this.set(n,i,r,t),this}let T=Math.sqrt((p-_)*(p-_)+(f-y)*(f-y)+(d-h)*(d-h));return Math.abs(T)<.001&&(T=1),this.x=(p-_)/T,this.y=(f-y)/T,this.z=(d-h)/T,this.w=Math.acos((c+m+u-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},md=class extends Dr{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new dn(0,0,e,t),this.scissorTest=!1,this.viewport=new dn(0,0,e,t);let i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ai,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Xn(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new hh(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ui=class extends md{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},uh=class extends Xn{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Ti,this.minFilter=Ti,this.wrapR=As,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},gd=class extends Xn{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Ti,this.minFilter=Ti,this.wrapR=As,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Hi=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],f=n[i+3],d=r[o+0],m=r[o+1],_=r[o+2],y=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f;return}if(a===1){e[t+0]=d,e[t+1]=m,e[t+2]=_,e[t+3]=y;return}if(f!==y||l!==d||c!==m||h!==_){let p=1-a,u=l*d+c*m+h*_+f*y,T=u>=0?1:-1,g=1-u*u;if(g>Number.EPSILON){let B=Math.sqrt(g),L=Math.atan2(B,u*T);p=Math.sin(p*L)/B,a=Math.sin(a*L)/B}let v=a*T;if(l=l*p+d*v,c=c*p+m*v,h=h*p+_*v,f=f*p+y*v,p===1-a){let B=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=B,c*=B,h*=B,f*=B}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,i,r,o){let a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],f=r[o],d=r[o+1],m=r[o+2],_=r[o+3];return e[t]=a*_+h*f+l*m-c*d,e[t+1]=l*_+h*d+c*f-a*m,e[t+2]=c*_+h*m+a*d-l*f,e[t+3]=h*_-a*f-l*d-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),f=a(r/2),d=l(n/2),m=l(i/2),_=l(r/2);switch(o){case"XYZ":this._x=d*h*f+c*m*_,this._y=c*m*f-d*h*_,this._z=c*h*_+d*m*f,this._w=c*h*f-d*m*_;break;case"YXZ":this._x=d*h*f+c*m*_,this._y=c*m*f-d*h*_,this._z=c*h*_-d*m*f,this._w=c*h*f+d*m*_;break;case"ZXY":this._x=d*h*f-c*m*_,this._y=c*m*f+d*h*_,this._z=c*h*_+d*m*f,this._w=c*h*f-d*m*_;break;case"ZYX":this._x=d*h*f-c*m*_,this._y=c*m*f+d*h*_,this._z=c*h*_-d*m*f,this._w=c*h*f+d*m*_;break;case"YZX":this._x=d*h*f+c*m*_,this._y=c*m*f+d*h*_,this._z=c*h*_-d*m*f,this._w=c*h*f-d*m*_;break;case"XZY":this._x=d*h*f-c*m*_,this._y=c*m*f-d*h*_,this._z=c*h*_+d*m*f,this._w=c*h*f+d*m*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],f=t[10],d=n+a+f;if(d>0){let m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(h-l)*m,this._y=(r-c)*m,this._z=(o-i)*m}else if(n>a&&n>f){let m=2*Math.sqrt(1+n-a-f);this._w=(h-l)/m,this._x=.25*m,this._y=(i+o)/m,this._z=(r+c)/m}else if(a>f){let m=2*Math.sqrt(1+a-n-f);this._w=(r-c)/m,this._x=(i+o)/m,this._y=.25*m,this._z=(l+h)/m}else{let m=2*Math.sqrt(1+f-n-a);this._w=(o-i)/m,this._x=(r+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(oi(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+i*c-r*l,this._y=i*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let m=1-t;return this._w=m*o+t*this._w,this._x=m*n+t*this._x,this._y=m*i+t*this._y,this._z=m*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),f=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=o*f+this._w*d,this._x=n*f+this._x*d,this._y=i*f+this._y*d,this._z=r*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(P0.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(P0.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*i-a*n),h=2*(a*t-r*i),f=2*(r*n-o*t);return this.x=t+l*c+o*f-a*h,this.y=n+l*h+a*c-r*f,this.z=i+l*f+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return $u.copy(this).projectOnVector(e),this.sub($u)}reflect(e){return this.sub($u.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(oi(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},$u=new U,P0=new Hi,us=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(bs.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(bs.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=bs.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,bs):bs.fromBufferAttribute(r,o),bs.applyMatrix4(e.matrixWorld),this.expandByPoint(bs);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Rc.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Rc.copy(n.boundingBox)),Rc.applyMatrix4(e.matrixWorld),this.union(Rc)}let i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,bs),bs.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter($a),Cc.subVectors(this.max,$a),Fo.subVectors(e.a,$a),Oo.subVectors(e.b,$a),Bo.subVectors(e.c,$a),Er.subVectors(Oo,Fo),wr.subVectors(Bo,Oo),to.subVectors(Fo,Bo);let t=[0,-Er.z,Er.y,0,-wr.z,wr.y,0,-to.z,to.y,Er.z,0,-Er.x,wr.z,0,-wr.x,to.z,0,-to.x,-Er.y,Er.x,0,-wr.y,wr.x,0,-to.y,to.x,0];return!ju(t,Fo,Oo,Bo,Cc)||(t=[1,0,0,0,1,0,0,0,1],!ju(t,Fo,Oo,Bo,Cc))?!1:(Pc.crossVectors(Er,wr),t=[Pc.x,Pc.y,Pc.z],ju(t,Fo,Oo,Bo,Cc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,bs).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(bs).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(qs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),qs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),qs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),qs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),qs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),qs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),qs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),qs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(qs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},qs=[new U,new U,new U,new U,new U,new U,new U,new U],bs=new U,Rc=new us,Fo=new U,Oo=new U,Bo=new U,Er=new U,wr=new U,to=new U,$a=new U,Cc=new U,Pc=new U,no=new U;j_=new us,ja=new U,Qu=new U,$i=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):j_.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ja.subVectors(e,this.center);let t=ja.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(ja,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Qu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ja.copy(e.center).add(Qu)),this.expandByPoint(ja.copy(e.center).sub(Qu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Zs=new U,ef=new U,Ic=new U,Ar=new U,tf=new U,Lc=new U,nf=new U,ha=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Zs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Zs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Zs.copy(this.origin).addScaledVector(this.direction,t),Zs.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){ef.copy(e).add(t).multiplyScalar(.5),Ic.copy(t).sub(e).normalize(),Ar.copy(this.origin).sub(ef);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Ic),a=Ar.dot(this.direction),l=-Ar.dot(Ic),c=Ar.lengthSq(),h=Math.abs(1-o*o),f,d,m,_;if(h>0)if(f=o*l-a,d=o*a-l,_=r*h,f>=0)if(d>=-_)if(d<=_){let y=1/h;f*=y,d*=y,m=f*(f+o*d+2*a)+d*(o*f+d+2*l)+c}else d=r,f=Math.max(0,-(o*d+a)),m=-f*f+d*(d+2*l)+c;else d=-r,f=Math.max(0,-(o*d+a)),m=-f*f+d*(d+2*l)+c;else d<=-_?(f=Math.max(0,-(-o*r+a)),d=f>0?-r:Math.min(Math.max(-r,-l),r),m=-f*f+d*(d+2*l)+c):d<=_?(f=0,d=Math.min(Math.max(-r,-l),r),m=d*(d+2*l)+c):(f=Math.max(0,-(o*r+a)),d=f>0?r:Math.min(Math.max(-r,-l),r),m=-f*f+d*(d+2*l)+c);else d=o>0?-r:r,f=Math.max(0,-(o*d+a)),m=-f*f+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),i&&i.copy(ef).addScaledVector(Ic,d),m}intersectSphere(e,t){Zs.subVectors(e.center,this.origin);let n=Zs.dot(this.direction),i=Zs.dot(Zs)-n*n,r=e.radius*e.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,i=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,i=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),f>=0?(a=(e.min.z-d.z)*f,l=(e.max.z-d.z)*f):(a=(e.max.z-d.z)*f,l=(e.min.z-d.z)*f),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Zs)!==null}intersectTriangle(e,t,n,i,r){tf.subVectors(t,e),Lc.subVectors(n,e),nf.crossVectors(tf,Lc);let o=this.direction.dot(nf),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ar.subVectors(this.origin,e);let l=a*this.direction.dot(Lc.crossVectors(Ar,Lc));if(l<0)return null;let c=a*this.direction.dot(tf.cross(Ar));if(c<0||l+c>o)return null;let h=-a*Ar.dot(nf);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Bt=class s{constructor(e,t,n,i,r,o,a,l,c,h,f,d,m,_,y,p){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c,h,f,d,m,_,y,p)}set(e,t,n,i,r,o,a,l,c,h,f,d,m,_,y,p){let u=this.elements;return u[0]=e,u[4]=t,u[8]=n,u[12]=i,u[1]=r,u[5]=o,u[9]=a,u[13]=l,u[2]=c,u[6]=h,u[10]=f,u[14]=d,u[3]=m,u[7]=_,u[11]=y,u[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/zo.setFromMatrixColumn(e,0).length(),r=1/zo.setFromMatrixColumn(e,1).length(),o=1/zo.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let d=o*h,m=o*f,_=a*h,y=a*f;t[0]=l*h,t[4]=-l*f,t[8]=c,t[1]=m+_*c,t[5]=d-y*c,t[9]=-a*l,t[2]=y-d*c,t[6]=_+m*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*h,m=l*f,_=c*h,y=c*f;t[0]=d+y*a,t[4]=_*a-m,t[8]=o*c,t[1]=o*f,t[5]=o*h,t[9]=-a,t[2]=m*a-_,t[6]=y+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*h,m=l*f,_=c*h,y=c*f;t[0]=d-y*a,t[4]=-o*f,t[8]=_+m*a,t[1]=m+_*a,t[5]=o*h,t[9]=y-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*h,m=o*f,_=a*h,y=a*f;t[0]=l*h,t[4]=_*c-m,t[8]=d*c+y,t[1]=l*f,t[5]=y*c+d,t[9]=m*c-_,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,m=o*c,_=a*l,y=a*c;t[0]=l*h,t[4]=y-d*f,t[8]=_*f+m,t[1]=f,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=m*f+_,t[10]=d-y*f}else if(e.order==="XZY"){let d=o*l,m=o*c,_=a*l,y=a*c;t[0]=l*h,t[4]=-f,t[8]=c*h,t[1]=d*f+y,t[5]=o*h,t[9]=m*f-_,t[2]=_*f-m,t[6]=a*h,t[10]=y*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Q_,e,ev)}lookAt(e,t,n){let i=this.elements;return Ki.subVectors(e,t),Ki.lengthSq()===0&&(Ki.z=1),Ki.normalize(),Rr.crossVectors(n,Ki),Rr.lengthSq()===0&&(Math.abs(n.z)===1?Ki.x+=1e-4:Ki.z+=1e-4,Ki.normalize(),Rr.crossVectors(n,Ki)),Rr.normalize(),Dc.crossVectors(Ki,Rr),i[0]=Rr.x,i[4]=Dc.x,i[8]=Ki.x,i[1]=Rr.y,i[5]=Dc.y,i[9]=Ki.y,i[2]=Rr.z,i[6]=Dc.z,i[10]=Ki.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],f=n[5],d=n[9],m=n[13],_=n[2],y=n[6],p=n[10],u=n[14],T=n[3],g=n[7],v=n[11],B=n[15],L=i[0],D=i[4],F=i[8],A=i[12],b=i[1],N=i[5],j=i[9],V=i[13],J=i[2],me=i[6],te=i[10],Ee=i[14],ie=i[3],Ve=i[7],et=i[11],xe=i[15];return r[0]=o*L+a*b+l*J+c*ie,r[4]=o*D+a*N+l*me+c*Ve,r[8]=o*F+a*j+l*te+c*et,r[12]=o*A+a*V+l*Ee+c*xe,r[1]=h*L+f*b+d*J+m*ie,r[5]=h*D+f*N+d*me+m*Ve,r[9]=h*F+f*j+d*te+m*et,r[13]=h*A+f*V+d*Ee+m*xe,r[2]=_*L+y*b+p*J+u*ie,r[6]=_*D+y*N+p*me+u*Ve,r[10]=_*F+y*j+p*te+u*et,r[14]=_*A+y*V+p*Ee+u*xe,r[3]=T*L+g*b+v*J+B*ie,r[7]=T*D+g*N+v*me+B*Ve,r[11]=T*F+g*j+v*te+B*et,r[15]=T*A+g*V+v*Ee+B*xe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],f=e[6],d=e[10],m=e[14],_=e[3],y=e[7],p=e[11],u=e[15];return _*(+r*l*f-i*c*f-r*a*d+n*c*d+i*a*m-n*l*m)+y*(+t*l*m-t*c*d+r*o*d-i*o*m+i*c*h-r*l*h)+p*(+t*c*f-t*a*m-r*o*f+n*o*m+r*a*h-n*c*h)+u*(-i*a*h-t*l*f+t*a*d+i*o*f-n*o*d+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],f=e[9],d=e[10],m=e[11],_=e[12],y=e[13],p=e[14],u=e[15],T=f*p*c-y*d*c+y*l*m-a*p*m-f*l*u+a*d*u,g=_*d*c-h*p*c-_*l*m+o*p*m+h*l*u-o*d*u,v=h*y*c-_*f*c+_*a*m-o*y*m-h*a*u+o*f*u,B=_*f*l-h*y*l-_*a*d+o*y*d+h*a*p-o*f*p,L=t*T+n*g+i*v+r*B;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/L;return e[0]=T*D,e[1]=(y*d*r-f*p*r-y*i*m+n*p*m+f*i*u-n*d*u)*D,e[2]=(a*p*r-y*l*r+y*i*c-n*p*c-a*i*u+n*l*u)*D,e[3]=(f*l*r-a*d*r-f*i*c+n*d*c+a*i*m-n*l*m)*D,e[4]=g*D,e[5]=(h*p*r-_*d*r+_*i*m-t*p*m-h*i*u+t*d*u)*D,e[6]=(_*l*r-o*p*r-_*i*c+t*p*c+o*i*u-t*l*u)*D,e[7]=(o*d*r-h*l*r+h*i*c-t*d*c-o*i*m+t*l*m)*D,e[8]=v*D,e[9]=(_*f*r-h*y*r-_*n*m+t*y*m+h*n*u-t*f*u)*D,e[10]=(o*y*r-_*a*r+_*n*c-t*y*c-o*n*u+t*a*u)*D,e[11]=(h*a*r-o*f*r-h*n*c+t*f*c+o*n*m-t*a*m)*D,e[12]=B*D,e[13]=(h*y*i-_*f*i+_*n*d-t*y*d-h*n*p+t*f*p)*D,e[14]=(_*a*i-o*y*i-_*n*l+t*y*l+o*n*p-t*a*p)*D,e[15]=(o*f*i-h*a*i+h*n*l-t*f*l-o*n*d+t*a*d)*D,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,f=a+a,d=r*c,m=r*h,_=r*f,y=o*h,p=o*f,u=a*f,T=l*c,g=l*h,v=l*f,B=n.x,L=n.y,D=n.z;return i[0]=(1-(y+u))*B,i[1]=(m+v)*B,i[2]=(_-g)*B,i[3]=0,i[4]=(m-v)*L,i[5]=(1-(d+u))*L,i[6]=(p+T)*L,i[7]=0,i[8]=(_+g)*D,i[9]=(p-T)*D,i[10]=(1-(d+y))*D,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=zo.set(i[0],i[1],i[2]).length(),o=zo.set(i[4],i[5],i[6]).length(),a=zo.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],Ts.copy(this);let c=1/r,h=1/o,f=1/a;return Ts.elements[0]*=c,Ts.elements[1]*=c,Ts.elements[2]*=c,Ts.elements[4]*=h,Ts.elements[5]*=h,Ts.elements[6]*=h,Ts.elements[8]*=f,Ts.elements[9]*=f,Ts.elements[10]*=f,t.setFromRotationMatrix(Ts),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=tr){let l=this.elements,c=2*r/(t-e),h=2*r/(n-i),f=(t+e)/(t-e),d=(n+i)/(n-i),m,_;if(a===tr)m=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===ch)m=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=tr){let l=this.elements,c=1/(t-e),h=1/(n-i),f=1/(o-r),d=(t+e)*c,m=(n+i)*h,_,y;if(a===tr)_=(o+r)*f,y=-2*f;else if(a===ch)_=r*f,y=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=y,l[14]=-_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},zo=new U,Ts=new Bt,Q_=new U(0,0,0),ev=new U(1,1,1),Rr=new U,Dc=new U,Ki=new U,I0=new Bt,L0=new Hi,fs=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],f=i[2],d=i[6],m=i[10];switch(t){case"XYZ":this._y=Math.asin(oi(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-oi(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(oi(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-oi(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(oi(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-oi(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return I0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(I0,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return L0.setFromEuler(this),this.setFromQuaternion(L0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};fs.DEFAULT_ORDER="XYZ";fh=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},tv=0,D0=new U,ko=new Hi,Ks=new Bt,Uc=new U,Qa=new U,nv=new U,iv=new Hi,U0=new U(1,0,0),N0=new U(0,1,0),F0=new U(0,0,1),O0={type:"added"},sv={type:"removed"},Ho={type:"childadded",child:null},sf={type:"childremoved",child:null},In=class s extends Dr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:tv++}),this.uuid=cs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new U,t=new fs,n=new Hi,i=new U(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Bt},normalMatrix:{value:new kt}}),this.matrix=new Bt,this.matrixWorld=new Bt,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new fh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ko.setFromAxisAngle(e,t),this.quaternion.multiply(ko),this}rotateOnWorldAxis(e,t){return ko.setFromAxisAngle(e,t),this.quaternion.premultiply(ko),this}rotateX(e){return this.rotateOnAxis(U0,e)}rotateY(e){return this.rotateOnAxis(N0,e)}rotateZ(e){return this.rotateOnAxis(F0,e)}translateOnAxis(e,t){return D0.copy(e).applyQuaternion(this.quaternion),this.position.add(D0.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(U0,e)}translateY(e){return this.translateOnAxis(N0,e)}translateZ(e){return this.translateOnAxis(F0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ks.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Uc.copy(e):Uc.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Qa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ks.lookAt(Qa,Uc,this.up):Ks.lookAt(Uc,Qa,this.up),this.quaternion.setFromRotationMatrix(Ks),i&&(Ks.extractRotation(i.matrixWorld),ko.setFromRotationMatrix(Ks),this.quaternion.premultiply(ko.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(O0),Ho.child=e,this.dispatchEvent(Ho),Ho.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(sv),sf.child=e,this.dispatchEvent(sf),sf.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ks.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ks.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ks),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(O0),Ho.child=e,this.dispatchEvent(Ho),Ho.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qa,e,nv),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qa,iv,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),f=o(e.shapes),d=o(e.skeletons),m=o(e.animations),_=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),m.length>0&&(n.animations=m),_.length>0&&(n.nodes=_)}return n.object=i,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};In.DEFAULT_UP=new U(0,1,0);In.DEFAULT_MATRIX_AUTO_UPDATE=!0;In.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;Es=new U,Js=new U,rf=new U,$s=new U,Vo=new U,Go=new U,B0=new U,of=new U,af=new U,lf=new U,cf=new dn,hf=new dn,uf=new dn,co=class s{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Es.subVectors(e,t),i.cross(Es);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Es.subVectors(i,t),Js.subVectors(n,t),rf.subVectors(e,t);let o=Es.dot(Es),a=Es.dot(Js),l=Es.dot(rf),c=Js.dot(Js),h=Js.dot(rf),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let d=1/f,m=(c*l-a*h)*d,_=(o*h-a*l)*d;return r.set(1-m-_,_,m)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,$s)===null?!1:$s.x>=0&&$s.y>=0&&$s.x+$s.y<=1}static getInterpolation(e,t,n,i,r,o,a,l){return this.getBarycoord(e,t,n,i,$s)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,$s.x),l.addScaledVector(o,$s.y),l.addScaledVector(a,$s.z),l)}static getInterpolatedAttribute(e,t,n,i,r,o){return cf.setScalar(0),hf.setScalar(0),uf.setScalar(0),cf.fromBufferAttribute(e,t),hf.fromBufferAttribute(e,n),uf.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(cf,r.x),o.addScaledVector(hf,r.y),o.addScaledVector(uf,r.z),o}static isFrontFacing(e,t,n,i){return Es.subVectors(n,t),Js.subVectors(e,t),Es.cross(Js).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Es.subVectors(this.c,this.b),Js.subVectors(this.a,this.b),Es.cross(Js).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,o,a;Vo.subVectors(i,n),Go.subVectors(r,n),of.subVectors(e,n);let l=Vo.dot(of),c=Go.dot(of);if(l<=0&&c<=0)return t.copy(n);af.subVectors(e,i);let h=Vo.dot(af),f=Go.dot(af);if(h>=0&&f<=h)return t.copy(i);let d=l*f-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(Vo,o);lf.subVectors(e,r);let m=Vo.dot(lf),_=Go.dot(lf);if(_>=0&&m<=_)return t.copy(r);let y=m*c-l*_;if(y<=0&&c>=0&&_<=0)return a=c/(c-_),t.copy(n).addScaledVector(Go,a);let p=h*_-m*f;if(p<=0&&f-h>=0&&m-_>=0)return B0.subVectors(r,i),a=(f-h)/(f-h+(m-_)),t.copy(i).addScaledVector(B0,a);let u=1/(p+y+d);return o=y*u,a=d*u,t.copy(n).addScaledVector(Vo,o).addScaledVector(Go,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Qg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Cr={h:0,s:0,l:0},Nc={h:0,s:0,l:0};ce=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Fn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,qt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=qt.workingColorSpace){return this.r=e,this.g=t,this.b=n,qt.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=qt.workingColorSpace){if(e=hp(e,1),t=oi(t,0,1),n=oi(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=ff(o,r,e+1/3),this.g=ff(o,r,e),this.b=ff(o,r,e-1/3)}return qt.toWorkingColorSpace(this,i),this}setStyle(e,t=Fn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Fn){let n=Qg[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=nr(e.r),this.g=nr(e.g),this.b=nr(e.b),this}copyLinearToSRGB(e){return this.r=ea(e.r),this.g=ea(e.g),this.b=ea(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Fn){return qt.fromWorkingColorSpace(Si.copy(this),e),Math.round(oi(Si.r*255,0,255))*65536+Math.round(oi(Si.g*255,0,255))*256+Math.round(oi(Si.b*255,0,255))}getHexString(e=Fn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=qt.workingColorSpace){qt.fromWorkingColorSpace(Si.copy(this),t);let n=Si.r,i=Si.g,r=Si.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case n:l=(i-r)/f+(i<r?6:0);break;case i:l=(r-n)/f+2;break;case r:l=(n-i)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=qt.workingColorSpace){return qt.fromWorkingColorSpace(Si.copy(this),t),e.r=Si.r,e.g=Si.g,e.b=Si.b,e}getStyle(e=Fn){qt.fromWorkingColorSpace(Si.copy(this),e);let t=Si.r,n=Si.g,i=Si.b;return e!==Fn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Cr),this.setHSL(Cr.h+e,Cr.s+t,Cr.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Cr),e.getHSL(Nc);let n=cl(Cr.h,Nc.h,t),i=cl(Cr.s,Nc.s,t),r=cl(Cr.l,Nc.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Si=new ce;ce.NAMES=Qg;rv=0,ji=class extends Dr{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:rv++}),this.uuid=cs(),this.name="",this.blending=jo,this.side=hs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Pf,this.blendDst=If,this.blendEquation=lo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ce(0,0,0),this.blendAlpha=0,this.depthFunc=na,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=M0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Uo,this.stencilZFail=Uo,this.stencilZPass=Uo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==jo&&(n.blending=this.blending),this.side!==hs&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Pf&&(n.blendSrc=this.blendSrc),this.blendDst!==If&&(n.blendDst=this.blendDst),this.blendEquation!==lo&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==na&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==M0&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Uo&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Uo&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Uo&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Ni=class extends ji{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fs,this.combine=Bg,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Wn=new U,Fc=new Re,Zt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=dd,this.updateRanges=[],this.gpuType=Rs,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Fc.fromBufferAttribute(this,t),Fc.applyMatrix3(e),this.setXY(t,Fc.x,Fc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Wn.fromBufferAttribute(this,t),Wn.applyMatrix3(e),this.setXYZ(t,Wn.x,Wn.y,Wn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Wn.fromBufferAttribute(this,t),Wn.applyMatrix4(e),this.setXYZ(t,Wn.x,Wn.y,Wn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Wn.fromBufferAttribute(this,t),Wn.applyNormalMatrix(e),this.setXYZ(t,Wn.x,Wn.y,Wn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Wn.fromBufferAttribute(this,t),Wn.transformDirection(e),this.setXYZ(t,Wn.x,Wn.y,Wn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ws(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=bn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ws(t,this.array)),t}setX(e,t){return this.normalized&&(t=bn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ws(t,this.array)),t}setY(e,t){return this.normalized&&(t=bn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ws(t,this.array)),t}setZ(e,t){return this.normalized&&(t=bn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ws(t,this.array)),t}setW(e,t){return this.normalized&&(t=bn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=bn(t,this.array),n=bn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=bn(t,this.array),n=bn(n,this.array),i=bn(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=bn(t,this.array),n=bn(n,this.array),i=bn(i,this.array),r=bn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==dd&&(e.usage=this.usage),e}},dh=class extends Zt{constructor(e,t,n){super(new Uint16Array(e),t,n)}},ph=class extends Zt{constructor(e,t,n){super(new Uint32Array(e),t,n)}},_n=class extends Zt{constructor(e,t,n){super(new Float32Array(e),t,n)}},ov=0,as=new Bt,df=new In,Wo=new U,Ji=new us,el=new us,ri=new U,Dn=class s extends Dr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ov++}),this.uuid=cs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(jg(e)?ph:dh)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new kt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return as.makeRotationFromQuaternion(e),this.applyMatrix4(as),this}rotateX(e){return as.makeRotationX(e),this.applyMatrix4(as),this}rotateY(e){return as.makeRotationY(e),this.applyMatrix4(as),this}rotateZ(e){return as.makeRotationZ(e),this.applyMatrix4(as),this}translate(e,t,n){return as.makeTranslation(e,t,n),this.applyMatrix4(as),this}scale(e,t,n){return as.makeScale(e,t,n),this.applyMatrix4(as),this}lookAt(e){return df.lookAt(e),df.updateMatrix(),this.applyMatrix4(df.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Wo).negate(),this.translate(Wo.x,Wo.y,Wo.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new _n(n,3))}else{for(let n=0,i=t.count;n<i;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new us);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];Ji.setFromBufferAttribute(r),this.morphTargetsRelative?(ri.addVectors(this.boundingBox.min,Ji.min),this.boundingBox.expandByPoint(ri),ri.addVectors(this.boundingBox.max,Ji.max),this.boundingBox.expandByPoint(ri)):(this.boundingBox.expandByPoint(Ji.min),this.boundingBox.expandByPoint(Ji.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $i);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let n=this.boundingSphere.center;if(Ji.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];el.setFromBufferAttribute(a),this.morphTargetsRelative?(ri.addVectors(Ji.min,el.min),Ji.expandByPoint(ri),ri.addVectors(Ji.max,el.max),Ji.expandByPoint(ri)):(Ji.expandByPoint(el.min),Ji.expandByPoint(el.max))}Ji.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)ri.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(ri));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)ri.fromBufferAttribute(a,c),l&&(Wo.fromBufferAttribute(e,c),ri.add(Wo)),i=Math.max(i,n.distanceToSquared(ri))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Zt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let F=0;F<n.count;F++)a[F]=new U,l[F]=new U;let c=new U,h=new U,f=new U,d=new Re,m=new Re,_=new Re,y=new U,p=new U;function u(F,A,b){c.fromBufferAttribute(n,F),h.fromBufferAttribute(n,A),f.fromBufferAttribute(n,b),d.fromBufferAttribute(r,F),m.fromBufferAttribute(r,A),_.fromBufferAttribute(r,b),h.sub(c),f.sub(c),m.sub(d),_.sub(d);let N=1/(m.x*_.y-_.x*m.y);isFinite(N)&&(y.copy(h).multiplyScalar(_.y).addScaledVector(f,-m.y).multiplyScalar(N),p.copy(f).multiplyScalar(m.x).addScaledVector(h,-_.x).multiplyScalar(N),a[F].add(y),a[A].add(y),a[b].add(y),l[F].add(p),l[A].add(p),l[b].add(p))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let F=0,A=T.length;F<A;++F){let b=T[F],N=b.start,j=b.count;for(let V=N,J=N+j;V<J;V+=3)u(e.getX(V+0),e.getX(V+1),e.getX(V+2))}let g=new U,v=new U,B=new U,L=new U;function D(F){B.fromBufferAttribute(i,F),L.copy(B);let A=a[F];g.copy(A),g.sub(B.multiplyScalar(B.dot(A))).normalize(),v.crossVectors(L,A);let N=v.dot(l[F])<0?-1:1;o.setXYZW(F,g.x,g.y,g.z,N)}for(let F=0,A=T.length;F<A;++F){let b=T[F],N=b.start,j=b.count;for(let V=N,J=N+j;V<J;V+=3)D(e.getX(V+0)),D(e.getX(V+1)),D(e.getX(V+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Zt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,m=n.count;d<m;d++)n.setXYZ(d,0,0,0);let i=new U,r=new U,o=new U,a=new U,l=new U,c=new U,h=new U,f=new U;if(e)for(let d=0,m=e.count;d<m;d+=3){let _=e.getX(d+0),y=e.getX(d+1),p=e.getX(d+2);i.fromBufferAttribute(t,_),r.fromBufferAttribute(t,y),o.fromBufferAttribute(t,p),h.subVectors(o,r),f.subVectors(i,r),h.cross(f),a.fromBufferAttribute(n,_),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,p),a.add(h),l.add(h),c.add(h),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,m=t.count;d<m;d+=3)i.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),f.subVectors(i,r),h.cross(f),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ri.fromBufferAttribute(e,t),ri.normalize(),e.setXYZ(t,ri.x,ri.y,ri.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,f=a.normalized,d=new c.constructor(l.length*h),m=0,_=0;for(let y=0,p=l.length;y<p;y++){a.isInterleavedBufferAttribute?m=l[y]*a.data.stride+a.offset:m=l[y]*h;for(let u=0;u<h;u++)d[_++]=c[m++]}return new Zt(d,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let d=c[h],m=e(d,n);l.push(m)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,d=c.length;f<d;f++){let m=c[f];h.push(m.toJSON(e.data))}h.length>0&&(i[l]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let i=e.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],f=r[c];for(let d=0,m=f.length;d<m;d++)h.push(f[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},z0=new Bt,io=new ha,Oc=new $i,k0=new U,Bc=new U,zc=new U,kc=new U,pf=new U,Hc=new U,H0=new U,Vc=new U,Vt=class extends In{constructor(e=new Dn,t=new Ni){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(r&&a){Hc.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],f=r[l];h!==0&&(pf.fromBufferAttribute(f,e),o?Hc.addScaledVector(pf,h):Hc.addScaledVector(pf.sub(t),h))}t.add(Hc)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Oc.copy(n.boundingSphere),Oc.applyMatrix4(r),io.copy(e.ray).recast(e.near),!(Oc.containsPoint(io.origin)===!1&&(io.intersectSphere(Oc,k0)===null||io.origin.distanceToSquared(k0)>(e.far-e.near)**2))&&(z0.copy(r).invert(),io.copy(e.ray).applyMatrix4(z0),!(n.boundingBox!==null&&io.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,io)))}_computeIntersections(e,t,n){let i,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,d=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,y=d.length;_<y;_++){let p=d[_],u=o[p.materialIndex],T=Math.max(p.start,m.start),g=Math.min(a.count,Math.min(p.start+p.count,m.start+m.count));for(let v=T,B=g;v<B;v+=3){let L=a.getX(v),D=a.getX(v+1),F=a.getX(v+2);i=Gc(this,u,e,n,c,h,f,L,D,F),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{let _=Math.max(0,m.start),y=Math.min(a.count,m.start+m.count);for(let p=_,u=y;p<u;p+=3){let T=a.getX(p),g=a.getX(p+1),v=a.getX(p+2);i=Gc(this,o,e,n,c,h,f,T,g,v),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let _=0,y=d.length;_<y;_++){let p=d[_],u=o[p.materialIndex],T=Math.max(p.start,m.start),g=Math.min(l.count,Math.min(p.start+p.count,m.start+m.count));for(let v=T,B=g;v<B;v+=3){let L=v,D=v+1,F=v+2;i=Gc(this,u,e,n,c,h,f,L,D,F),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{let _=Math.max(0,m.start),y=Math.min(l.count,m.start+m.count);for(let p=_,u=y;p<u;p+=3){let T=p,g=p+1,v=p+2;i=Gc(this,o,e,n,c,h,f,T,g,v),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}}};sr=class s extends Dn{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],d=0,m=0;_("z","y","x",-1,-1,n,t,e,o,r,0),_("z","y","x",1,-1,n,t,-e,o,r,1),_("x","z","y",1,1,e,n,t,i,o,2),_("x","z","y",1,-1,e,n,-t,i,o,3),_("x","y","z",1,-1,e,t,n,i,r,4),_("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new _n(c,3)),this.setAttribute("normal",new _n(h,3)),this.setAttribute("uv",new _n(f,2));function _(y,p,u,T,g,v,B,L,D,F,A){let b=v/D,N=B/F,j=v/2,V=B/2,J=L/2,me=D+1,te=F+1,Ee=0,ie=0,Ve=new U;for(let et=0;et<te;et++){let xe=et*N-V;for(let ke=0;ke<me;ke++){let sn=ke*b-j;Ve[y]=sn*T,Ve[p]=xe*g,Ve[u]=J,c.push(Ve.x,Ve.y,Ve.z),Ve[y]=0,Ve[p]=0,Ve[u]=L>0?1:-1,h.push(Ve.x,Ve.y,Ve.z),f.push(ke/D),f.push(1-et/F),Ee+=1}}for(let et=0;et<F;et++)for(let xe=0;xe<D;xe++){let ke=d+xe+me*et,sn=d+xe+me*(et+1),X=d+(xe+1)+me*(et+1),Le=d+(xe+1)+me*et;l.push(ke,sn,Le),l.push(sn,X,Le),ie+=6}a.addGroup(m,ie,A),m+=ie,d+=Ee}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};kr={clone:ua,merge:Di},cv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,hv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,on=class extends ji{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=cv,this.fragmentShader=hv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ua(e.uniforms),this.uniformsGroups=lv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},mh=class extends In{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Bt,this.projectionMatrix=new Bt,this.projectionMatrixInverse=new Bt,this.coordinateSystem=tr}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Pr=new U,V0=new Re,G0=new Re,$n=class extends mh{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ca*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ll*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ca*2*Math.atan(Math.tan(ll*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Pr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Pr.x,Pr.y).multiplyScalar(-e/Pr.z),Pr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Pr.x,Pr.y).multiplyScalar(-e/Pr.z)}getViewSize(e,t){return this.getViewBounds(e,V0,G0),t.subVectors(G0,V0)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ll*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Xo=-90,Yo=1,xd=class extends In{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new $n(Xo,Yo,e,t);i.layers=this.layers,this.add(i);let r=new $n(Xo,Yo,e,t);r.layers=this.layers,this.add(r);let o=new $n(Xo,Yo,e,t);o.layers=this.layers,this.add(o);let a=new $n(Xo,Yo,e,t);a.layers=this.layers,this.add(a);let l=new $n(Xo,Yo,e,t);l.layers=this.layers,this.add(l);let c=new $n(Xo,Yo,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===tr)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ch)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=y,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(f,d,m),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},gh=class extends Xn{constructor(e,t,n,i,r,o,a,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:ia,super(e,t,n,i,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},_d=class extends Ui{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new gh(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:ai}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new sr(5,5,5),r=new on({name:"CubemapFromEquirect",uniforms:ua(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:hi,blending:zs});r.uniforms.tEquirect.value=t;let o=new Vt(i,r),a=t.minFilter;return t.minFilter===ki&&(t.minFilter=ai),new xd(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,i){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}},mf=new U,uv=new U,fv=new kt,er=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=mf.subVectors(n,t).cross(uv.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(mf),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||fv.getNormalMatrix(e),i=this.coplanarPoint(mf).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},so=new $i,Wc=new U,xl=class{constructor(e=new er,t=new er,n=new er,i=new er,r=new er,o=new er){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=tr){let n=this.planes,i=e.elements,r=i[0],o=i[1],a=i[2],l=i[3],c=i[4],h=i[5],f=i[6],d=i[7],m=i[8],_=i[9],y=i[10],p=i[11],u=i[12],T=i[13],g=i[14],v=i[15];if(n[0].setComponents(l-r,d-c,p-m,v-u).normalize(),n[1].setComponents(l+r,d+c,p+m,v+u).normalize(),n[2].setComponents(l+o,d+h,p+_,v+T).normalize(),n[3].setComponents(l-o,d-h,p-_,v-T).normalize(),n[4].setComponents(l-a,d-f,p-y,v-g).normalize(),t===tr)n[5].setComponents(l+a,d+f,p+y,v+g).normalize();else if(t===ch)n[5].setComponents(a,f,y,g).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),so.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),so.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(so)}intersectsSprite(e){return so.center.set(0,0,0),so.radius=.7071067811865476,so.applyMatrix4(e.matrixWorld),this.intersectsSphere(so)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Wc.x=i.normal.x>0?e.max.x:e.min.x,Wc.y=i.normal.y>0?e.max.y:e.min.y,Wc.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Wc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};Vi=class s extends Dn{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,f=e/a,d=t/l,m=[],_=[],y=[],p=[];for(let u=0;u<h;u++){let T=u*d-o;for(let g=0;g<c;g++){let v=g*f-r;_.push(v,-T,0),y.push(0,0,1),p.push(g/a),p.push(1-u/l)}}for(let u=0;u<l;u++)for(let T=0;T<a;T++){let g=T+c*u,v=T+c*(u+1),B=T+1+c*(u+1),L=T+1+c*u;m.push(g,v,L),m.push(v,B,L)}this.setIndex(m),this.setAttribute("position",new _n(_,3)),this.setAttribute("normal",new _n(y,3)),this.setAttribute("uv",new _n(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},pv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,mv=`#ifdef USE_ALPHAHASH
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
#endif`,gv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,xv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_v=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,vv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,yv=`#ifdef USE_AOMAP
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
#endif`,Mv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Sv=`#ifdef USE_BATCHING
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
#endif`,bv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Tv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ev=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,wv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Av=`#ifdef USE_IRIDESCENCE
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
#endif`,Rv=`#ifdef USE_BUMPMAP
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
#endif`,Cv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Pv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Iv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Lv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Dv=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Uv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Nv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Fv=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Ov=`#define PI 3.141592653589793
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
} // validated`,Bv=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,zv=`vec3 transformedNormal = objectNormal;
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
#endif`,kv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Hv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Vv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Gv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Wv="gl_FragColor = linearToOutputTexel( gl_FragColor );",Xv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Yv=`#ifdef USE_ENVMAP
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
#endif`,qv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Zv=`#ifdef USE_ENVMAP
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
#endif`,Kv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Jv=`#ifdef USE_ENVMAP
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
#endif`,$v=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,jv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Qv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ey=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ty=`#ifdef USE_GRADIENTMAP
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
}`,ny=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,iy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,sy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ry=`uniform bool receiveShadow;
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
#endif`,oy=`#ifdef USE_ENVMAP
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
#endif`,ay=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ly=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,cy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,hy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,uy=`PhysicalMaterial material;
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
#endif`,fy=`struct PhysicalMaterial {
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
}`,dy=`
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
#endif`,py=`#if defined( RE_IndirectDiffuse )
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
#endif`,my=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,gy=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,xy=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_y=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vy=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,yy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,My=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Sy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,by=`#if defined( USE_POINTS_UV )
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
#endif`,Ty=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ey=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,wy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ay=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ry=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cy=`#ifdef USE_MORPHTARGETS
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
#endif`,Py=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Iy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ly=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Dy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Uy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ny=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Fy=`#ifdef USE_NORMALMAP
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
#endif`,Oy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,By=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,zy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ky=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Hy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Vy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Gy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Wy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Xy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Yy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,qy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Zy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ky=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Jy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$y=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,jy=`float getShadowMask() {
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
}`,Qy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,eM=`#ifdef USE_SKINNING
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
#endif`,tM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,nM=`#ifdef USE_SKINNING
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
#endif`,iM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,sM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,rM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,oM=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,aM=`#ifdef USE_TRANSMISSION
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
#endif`,lM=`#ifdef USE_TRANSMISSION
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
#endif`,cM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,dM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,pM=`uniform sampler2D t2D;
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
}`,mM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gM=`#ifdef ENVMAP_TYPE_CUBE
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
}`,xM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_M=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vM=`#include <common>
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
}`,yM=`#if DEPTH_PACKING == 3200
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
}`,MM=`#define DISTANCE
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
}`,SM=`#define DISTANCE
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
}`,bM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,TM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,EM=`uniform float scale;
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
}`,wM=`uniform vec3 diffuse;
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
}`,AM=`#include <common>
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
}`,RM=`uniform vec3 diffuse;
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
}`,CM=`#define LAMBERT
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
}`,PM=`#define LAMBERT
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
}`,IM=`#define MATCAP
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
}`,LM=`#define MATCAP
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
}`,DM=`#define NORMAL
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
}`,UM=`#define NORMAL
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
}`,NM=`#define PHONG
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
}`,FM=`#define PHONG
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
}`,OM=`#define STANDARD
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
}`,BM=`#define STANDARD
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
}`,zM=`#define TOON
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
}`,kM=`#define TOON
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
}`,HM=`uniform float size;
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
}`,VM=`uniform vec3 diffuse;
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
}`,GM=`#include <common>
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
}`,WM=`uniform vec3 color;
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
}`,XM=`uniform float rotation;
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
}`,YM=`uniform vec3 diffuse;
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
}`,Ht={alphahash_fragment:pv,alphahash_pars_fragment:mv,alphamap_fragment:gv,alphamap_pars_fragment:xv,alphatest_fragment:_v,alphatest_pars_fragment:vv,aomap_fragment:yv,aomap_pars_fragment:Mv,batching_pars_vertex:Sv,batching_vertex:bv,begin_vertex:Tv,beginnormal_vertex:Ev,bsdfs:wv,iridescence_fragment:Av,bumpmap_pars_fragment:Rv,clipping_planes_fragment:Cv,clipping_planes_pars_fragment:Pv,clipping_planes_pars_vertex:Iv,clipping_planes_vertex:Lv,color_fragment:Dv,color_pars_fragment:Uv,color_pars_vertex:Nv,color_vertex:Fv,common:Ov,cube_uv_reflection_fragment:Bv,defaultnormal_vertex:zv,displacementmap_pars_vertex:kv,displacementmap_vertex:Hv,emissivemap_fragment:Vv,emissivemap_pars_fragment:Gv,colorspace_fragment:Wv,colorspace_pars_fragment:Xv,envmap_fragment:Yv,envmap_common_pars_fragment:qv,envmap_pars_fragment:Zv,envmap_pars_vertex:Kv,envmap_physical_pars_fragment:oy,envmap_vertex:Jv,fog_vertex:$v,fog_pars_vertex:jv,fog_fragment:Qv,fog_pars_fragment:ey,gradientmap_pars_fragment:ty,lightmap_pars_fragment:ny,lights_lambert_fragment:iy,lights_lambert_pars_fragment:sy,lights_pars_begin:ry,lights_toon_fragment:ay,lights_toon_pars_fragment:ly,lights_phong_fragment:cy,lights_phong_pars_fragment:hy,lights_physical_fragment:uy,lights_physical_pars_fragment:fy,lights_fragment_begin:dy,lights_fragment_maps:py,lights_fragment_end:my,logdepthbuf_fragment:gy,logdepthbuf_pars_fragment:xy,logdepthbuf_pars_vertex:_y,logdepthbuf_vertex:vy,map_fragment:yy,map_pars_fragment:My,map_particle_fragment:Sy,map_particle_pars_fragment:by,metalnessmap_fragment:Ty,metalnessmap_pars_fragment:Ey,morphinstance_vertex:wy,morphcolor_vertex:Ay,morphnormal_vertex:Ry,morphtarget_pars_vertex:Cy,morphtarget_vertex:Py,normal_fragment_begin:Iy,normal_fragment_maps:Ly,normal_pars_fragment:Dy,normal_pars_vertex:Uy,normal_vertex:Ny,normalmap_pars_fragment:Fy,clearcoat_normal_fragment_begin:Oy,clearcoat_normal_fragment_maps:By,clearcoat_pars_fragment:zy,iridescence_pars_fragment:ky,opaque_fragment:Hy,packing:Vy,premultiplied_alpha_fragment:Gy,project_vertex:Wy,dithering_fragment:Xy,dithering_pars_fragment:Yy,roughnessmap_fragment:qy,roughnessmap_pars_fragment:Zy,shadowmap_pars_fragment:Ky,shadowmap_pars_vertex:Jy,shadowmap_vertex:$y,shadowmask_pars_fragment:jy,skinbase_vertex:Qy,skinning_pars_vertex:eM,skinning_vertex:tM,skinnormal_vertex:nM,specularmap_fragment:iM,specularmap_pars_fragment:sM,tonemapping_fragment:rM,tonemapping_pars_fragment:oM,transmission_fragment:aM,transmission_pars_fragment:lM,uv_pars_fragment:cM,uv_pars_vertex:hM,uv_vertex:uM,worldpos_vertex:fM,background_vert:dM,background_frag:pM,backgroundCube_vert:mM,backgroundCube_frag:gM,cube_vert:xM,cube_frag:_M,depth_vert:vM,depth_frag:yM,distanceRGBA_vert:MM,distanceRGBA_frag:SM,equirect_vert:bM,equirect_frag:TM,linedashed_vert:EM,linedashed_frag:wM,meshbasic_vert:AM,meshbasic_frag:RM,meshlambert_vert:CM,meshlambert_frag:PM,meshmatcap_vert:IM,meshmatcap_frag:LM,meshnormal_vert:DM,meshnormal_frag:UM,meshphong_vert:NM,meshphong_frag:FM,meshphysical_vert:OM,meshphysical_frag:BM,meshtoon_vert:zM,meshtoon_frag:kM,points_vert:HM,points_frag:VM,shadow_vert:GM,shadow_frag:WM,sprite_vert:XM,sprite_frag:YM},Ze={common:{diffuse:{value:new ce(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new kt},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new kt}},envmap:{envMap:{value:null},envMapRotation:{value:new kt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new kt},normalScale:{value:new Re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ce(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ce(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0},uvTransform:{value:new kt}},sprite:{diffuse:{value:new ce(16777215)},opacity:{value:1},center:{value:new Re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new kt},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0}}},Os={basic:{uniforms:Di([Ze.common,Ze.specularmap,Ze.envmap,Ze.aomap,Ze.lightmap,Ze.fog]),vertexShader:Ht.meshbasic_vert,fragmentShader:Ht.meshbasic_frag},lambert:{uniforms:Di([Ze.common,Ze.specularmap,Ze.envmap,Ze.aomap,Ze.lightmap,Ze.emissivemap,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.fog,Ze.lights,{emissive:{value:new ce(0)}}]),vertexShader:Ht.meshlambert_vert,fragmentShader:Ht.meshlambert_frag},phong:{uniforms:Di([Ze.common,Ze.specularmap,Ze.envmap,Ze.aomap,Ze.lightmap,Ze.emissivemap,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.fog,Ze.lights,{emissive:{value:new ce(0)},specular:{value:new ce(1118481)},shininess:{value:30}}]),vertexShader:Ht.meshphong_vert,fragmentShader:Ht.meshphong_frag},standard:{uniforms:Di([Ze.common,Ze.envmap,Ze.aomap,Ze.lightmap,Ze.emissivemap,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.roughnessmap,Ze.metalnessmap,Ze.fog,Ze.lights,{emissive:{value:new ce(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ht.meshphysical_vert,fragmentShader:Ht.meshphysical_frag},toon:{uniforms:Di([Ze.common,Ze.aomap,Ze.lightmap,Ze.emissivemap,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.gradientmap,Ze.fog,Ze.lights,{emissive:{value:new ce(0)}}]),vertexShader:Ht.meshtoon_vert,fragmentShader:Ht.meshtoon_frag},matcap:{uniforms:Di([Ze.common,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.fog,{matcap:{value:null}}]),vertexShader:Ht.meshmatcap_vert,fragmentShader:Ht.meshmatcap_frag},points:{uniforms:Di([Ze.points,Ze.fog]),vertexShader:Ht.points_vert,fragmentShader:Ht.points_frag},dashed:{uniforms:Di([Ze.common,Ze.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ht.linedashed_vert,fragmentShader:Ht.linedashed_frag},depth:{uniforms:Di([Ze.common,Ze.displacementmap]),vertexShader:Ht.depth_vert,fragmentShader:Ht.depth_frag},normal:{uniforms:Di([Ze.common,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,{opacity:{value:1}}]),vertexShader:Ht.meshnormal_vert,fragmentShader:Ht.meshnormal_frag},sprite:{uniforms:Di([Ze.sprite,Ze.fog]),vertexShader:Ht.sprite_vert,fragmentShader:Ht.sprite_frag},background:{uniforms:{uvTransform:{value:new kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ht.background_vert,fragmentShader:Ht.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new kt}},vertexShader:Ht.backgroundCube_vert,fragmentShader:Ht.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ht.cube_vert,fragmentShader:Ht.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ht.equirect_vert,fragmentShader:Ht.equirect_frag},distanceRGBA:{uniforms:Di([Ze.common,Ze.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ht.distanceRGBA_vert,fragmentShader:Ht.distanceRGBA_frag},shadow:{uniforms:Di([Ze.lights,Ze.fog,{color:{value:new ce(0)},opacity:{value:1}}]),vertexShader:Ht.shadow_vert,fragmentShader:Ht.shadow_frag}};Os.physical={uniforms:Di([Os.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new kt},clearcoatNormalScale:{value:new Re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new kt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new kt},sheen:{value:0},sheenColor:{value:new ce(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new kt},transmissionSamplerSize:{value:new Re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new kt},attenuationDistance:{value:0},attenuationColor:{value:new ce(0)},specularColor:{value:new ce(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new kt},anisotropyVector:{value:new Re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new kt}}]),vertexShader:Ht.meshphysical_vert,fragmentShader:Ht.meshphysical_frag};Xc={r:0,b:0,g:0},ro=new fs,qM=new Bt;Ur=class extends mh{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,o=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Jo=4,W0=[.125,.215,.35,.446,.526,.582],ho=20,gf=new Ur,X0=new ce,xf=null,_f=0,vf=0,yf=!1,ao=(1+Math.sqrt(5))/2,qo=1/ao,Y0=[new U(-ao,qo,0),new U(ao,qo,0),new U(-qo,0,ao),new U(qo,0,ao),new U(0,ao,-qo),new U(0,ao,qo),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],fa=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){xf=this._renderer.getRenderTarget(),_f=this._renderer.getActiveCubeFace(),vf=this._renderer.getActiveMipmapLevel(),yf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,i,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=K0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Z0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(xf,_f,vf),this._renderer.xr.enabled=yf,e.scissorTest=!1,Yc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ia||e.mapping===sa?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),xf=this._renderer.getRenderTarget(),_f=this._renderer.getActiveCubeFace(),vf=this._renderer.getActiveMipmapLevel(),yf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:ai,minFilter:ai,generateMipmaps:!1,type:Ps,format:ls,colorSpace:Ai,depthBuffer:!1},i=q0(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=q0(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=e1(r)),this._blurMaterial=t1(r,e,t)}return i}_compileMaterial(e){let t=new Vt(this._lodPlanes[0],e);this._renderer.compile(t,gf)}_sceneToCubeUV(e,t,n,i){let a=new $n(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(X0),h.toneMapping=Lr,h.autoClear=!1;let m=new Ni({name:"PMREM.Background",side:hi,depthWrite:!1,depthTest:!1}),_=new Vt(new sr,m),y=!1,p=e.background;p?p.isColor&&(m.color.copy(p),e.background=null,y=!0):(m.color.copy(X0),y=!0);for(let u=0;u<6;u++){let T=u%3;T===0?(a.up.set(0,l[u],0),a.lookAt(c[u],0,0)):T===1?(a.up.set(0,0,l[u]),a.lookAt(0,c[u],0)):(a.up.set(0,l[u],0),a.lookAt(0,0,c[u]));let g=this._cubeSize;Yc(i,T*g,u>2?g:0,g,g),h.setRenderTarget(i),y&&h.render(_,a),h.render(e,a)}_.geometry.dispose(),_.material.dispose(),h.toneMapping=d,h.autoClear=f,e.background=p}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===ia||e.mapping===sa;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=K0()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Z0());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new Vt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;Yc(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,gf)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Y0[(i-r-1)%Y0.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new Vt(this._lodPlanes[i],c),d=c.uniforms,m=this._sizeLods[n]-1,_=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*ho-1),y=r/_,p=isFinite(r)?1+Math.floor(h*y):ho;p>ho&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${ho}`);let u=[],T=0;for(let D=0;D<ho;++D){let F=D/y,A=Math.exp(-F*F/2);u.push(A),D===0?T+=A:D<p&&(T+=2*A)}for(let D=0;D<u.length;D++)u[D]=u[D]/T;d.envMap.value=e.texture,d.samples.value=p,d.weights.value=u,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:g}=this;d.dTheta.value=_,d.mipInt.value=g-n;let v=this._sizeLods[i],B=3*v*(i>g-Jo?i-g+Jo:0),L=4*(this._cubeSize-v);Yc(t,B,L,3*v,2*v),l.setRenderTarget(t),l.render(f,gf)}};xh=class extends Xn{constructor(e,t,n,i,r,o,a,l,c,h=Qo){if(h!==Qo&&h!==oa)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Qo&&(n=uo),n===void 0&&h===oa&&(n=ra),super(null,i,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Ti,this.minFilter=l!==void 0?l:Ti,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},nx=new Xn,J0=new xh(1,1),ix=new uh,sx=new gd,rx=new gh,$0=[],j0=[],Q0=new Float32Array(16),eg=new Float32Array(9),tg=new Float32Array(4);vd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=R1(t.type)}},yd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Z1(t.type)}},Md=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(e,t[a.id],n)}}},Mf=/(\w+)(\])?(\[|\.)?/g;ta=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);K1(r,o,this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let o=e[i];o.id in t&&n.push(o)}return n}};J1=37297,$1=0;sg=new kt;qc=new U;oS=/^[ \t]*#include +<([\w\d./]+)>/gm;aS=new Map;cS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;xS=0,bd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Td(e),t.set(e,n)),n}},Td=class{constructor(e){this.id=xS++,this.code=e,this.usedTimes=0}};TS=0;Ed=class extends ji{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=y_,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},wd=class extends ji{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},RS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,CS=`uniform sampler2D shadow_pass;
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
}`;IS={[Lf]:Df,[Uf]:Of,[Nf]:Bf,[na]:Ff,[Df]:Lf,[Of]:Uf,[Bf]:Nf,[Ff]:na};Ad=class extends $n{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Tn=class extends In{constructor(){super(),this.isGroup=!0,this.type="Group"}},FS={type:"move"},hl=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Tn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Tn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Tn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let y of e.hand.values()){let p=t.getJointPose(y,n),u=this._getHandJoint(c,y);p!==null&&(u.matrix.fromArray(p.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=p.radius),u.visible=p!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=h.position.distanceTo(f.position),m=.02,_=.005;c.inputState.pinching&&d>m+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=m-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(FS)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Tn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},OS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,BS=`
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

}`,Rd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let i=new Xn,r=e.properties.get(i);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new on({vertexShader:OS,fragmentShader:BS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Vt(new Vi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Cd=class extends Dr{constructor(e,t){super();let n=this,i=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,d=null,m=null,_=null,y=new Rd,p=t.getContextAttributes(),u=null,T=null,g=[],v=[],B=new Re,L=null,D=new $n;D.viewport=new dn;let F=new $n;F.viewport=new dn;let A=[D,F],b=new Ad,N=null,j=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let Le=g[X];return Le===void 0&&(Le=new hl,g[X]=Le),Le.getTargetRaySpace()},this.getControllerGrip=function(X){let Le=g[X];return Le===void 0&&(Le=new hl,g[X]=Le),Le.getGripSpace()},this.getHand=function(X){let Le=g[X];return Le===void 0&&(Le=new hl,g[X]=Le),Le.getHandSpace()};function V(X){let Le=v.indexOf(X.inputSource);if(Le===-1)return;let it=g[Le];it!==void 0&&(it.update(X.inputSource,X.frame,c||o),it.dispatchEvent({type:X.type,data:X.inputSource}))}function J(){i.removeEventListener("select",V),i.removeEventListener("selectstart",V),i.removeEventListener("selectend",V),i.removeEventListener("squeeze",V),i.removeEventListener("squeezestart",V),i.removeEventListener("squeezeend",V),i.removeEventListener("end",J),i.removeEventListener("inputsourceschange",me);for(let X=0;X<g.length;X++){let Le=v[X];Le!==null&&(v[X]=null,g[X].disconnect(Le))}N=null,j=null,y.reset(),e.setRenderTarget(u),m=null,d=null,f=null,i=null,T=null,sn.stop(),n.isPresenting=!1,e.setPixelRatio(L),e.setSize(B.width,B.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return f},this.getFrame=function(){return _},this.getSession=function(){return i},this.setSession=async function(X){if(i=X,i!==null){if(u=e.getRenderTarget(),i.addEventListener("select",V),i.addEventListener("selectstart",V),i.addEventListener("selectend",V),i.addEventListener("squeeze",V),i.addEventListener("squeezestart",V),i.addEventListener("squeezeend",V),i.addEventListener("end",J),i.addEventListener("inputsourceschange",me),p.xrCompatible!==!0&&await t.makeXRCompatible(),L=e.getPixelRatio(),e.getSize(B),i.renderState.layers===void 0){let Le={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(i,t,Le),i.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),T=new Ui(m.framebufferWidth,m.framebufferHeight,{format:ls,type:ir,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil})}else{let Le=null,it=null,Oe=null;p.depth&&(Oe=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Le=p.stencil?oa:Qo,it=p.stencil?ra:uo);let vt={colorFormat:t.RGBA8,depthFormat:Oe,scaleFactor:r};f=new XRWebGLBinding(i,t),d=f.createProjectionLayer(vt),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),T=new Ui(d.textureWidth,d.textureHeight,{format:ls,type:ir,depthTexture:new xh(d.textureWidth,d.textureHeight,it,void 0,void 0,void 0,void 0,void 0,void 0,Le),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),sn.setContext(i),sn.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function me(X){for(let Le=0;Le<X.removed.length;Le++){let it=X.removed[Le],Oe=v.indexOf(it);Oe>=0&&(v[Oe]=null,g[Oe].disconnect(it))}for(let Le=0;Le<X.added.length;Le++){let it=X.added[Le],Oe=v.indexOf(it);if(Oe===-1){for(let At=0;At<g.length;At++)if(At>=v.length){v.push(it),Oe=At;break}else if(v[At]===null){v[At]=it,Oe=At;break}if(Oe===-1)break}let vt=g[Oe];vt&&vt.connect(it)}}let te=new U,Ee=new U;function ie(X,Le,it){te.setFromMatrixPosition(Le.matrixWorld),Ee.setFromMatrixPosition(it.matrixWorld);let Oe=te.distanceTo(Ee),vt=Le.projectionMatrix.elements,At=it.projectionMatrix.elements,Tt=vt[14]/(vt[10]-1),Kt=vt[14]/(vt[10]+1),ge=(vt[9]+1)/vt[5],Ce=(vt[9]-1)/vt[5],I=(vt[8]-1)/vt[0],ct=(At[8]+1)/At[0],be=Tt*I,Ne=Tt*ct,He=Oe/(-I+ct),Et=He*-I;if(Le.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(Et),X.translateZ(He),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),vt[10]===-1)X.projectionMatrix.copy(Le.projectionMatrix),X.projectionMatrixInverse.copy(Le.projectionMatrixInverse);else{let st=Tt+He,C=Kt+He,M=be-Et,Y=Ne+(Oe-Et),re=ge*Kt/C*st,de=Ce*Kt/C*st;X.projectionMatrix.makePerspective(M,Y,re,de,st,C),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function Ve(X,Le){Le===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(Le.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(i===null)return;let Le=X.near,it=X.far;y.texture!==null&&(y.depthNear>0&&(Le=y.depthNear),y.depthFar>0&&(it=y.depthFar)),b.near=F.near=D.near=Le,b.far=F.far=D.far=it,(N!==b.near||j!==b.far)&&(i.updateRenderState({depthNear:b.near,depthFar:b.far}),N=b.near,j=b.far),D.layers.mask=X.layers.mask|2,F.layers.mask=X.layers.mask|4,b.layers.mask=D.layers.mask|F.layers.mask;let Oe=X.parent,vt=b.cameras;Ve(b,Oe);for(let At=0;At<vt.length;At++)Ve(vt[At],Oe);vt.length===2?ie(b,D,F):b.projectionMatrix.copy(D.projectionMatrix),et(X,b,Oe)};function et(X,Le,it){it===null?X.matrix.copy(Le.matrixWorld):(X.matrix.copy(it.matrixWorld),X.matrix.invert(),X.matrix.multiply(Le.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(Le.projectionMatrix),X.projectionMatrixInverse.copy(Le.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=ca*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(d===null&&m===null))return l},this.setFoveation=function(X){l=X,d!==null&&(d.fixedFoveation=X),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=X)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(b)};let xe=null;function ke(X,Le){if(h=Le.getViewerPose(c||o),_=Le,h!==null){let it=h.views;m!==null&&(e.setRenderTargetFramebuffer(T,m.framebuffer),e.setRenderTarget(T));let Oe=!1;it.length!==b.cameras.length&&(b.cameras.length=0,Oe=!0);for(let At=0;At<it.length;At++){let Tt=it[At],Kt=null;if(m!==null)Kt=m.getViewport(Tt);else{let Ce=f.getViewSubImage(d,Tt);Kt=Ce.viewport,At===0&&(e.setRenderTargetTextures(T,Ce.colorTexture,d.ignoreDepthValues?void 0:Ce.depthStencilTexture),e.setRenderTarget(T))}let ge=A[At];ge===void 0&&(ge=new $n,ge.layers.enable(At),ge.viewport=new dn,A[At]=ge),ge.matrix.fromArray(Tt.transform.matrix),ge.matrix.decompose(ge.position,ge.quaternion,ge.scale),ge.projectionMatrix.fromArray(Tt.projectionMatrix),ge.projectionMatrixInverse.copy(ge.projectionMatrix).invert(),ge.viewport.set(Kt.x,Kt.y,Kt.width,Kt.height),At===0&&(b.matrix.copy(ge.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),Oe===!0&&b.cameras.push(ge)}let vt=i.enabledFeatures;if(vt&&vt.includes("depth-sensing")){let At=f.getDepthInformation(it[0]);At&&At.isValid&&At.texture&&y.init(e,At,i.renderState)}}for(let it=0;it<g.length;it++){let Oe=v[it],vt=g[it];Oe!==null&&vt!==void 0&&vt.update(Oe,Le,c||o)}xe&&xe(X,Le),Le.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Le}),_=null}let sn=new tx;sn.setAnimationLoop(ke),this.setAnimationLoop=function(X){xe=X},this.dispose=function(){}}},oo=new fs,zS=new Bt;_h=class{constructor(e={}){let{canvas:t=Y_(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let _=new Uint32Array(4),y=new Int32Array(4),p=null,u=null,T=[],g=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Fn,this.toneMapping=Lr,this.toneMappingExposure=1;let v=this,B=!1,L=0,D=0,F=null,A=-1,b=null,N=new dn,j=new dn,V=null,J=new ce(0),me=0,te=t.width,Ee=t.height,ie=1,Ve=null,et=null,xe=new dn(0,0,te,Ee),ke=new dn(0,0,te,Ee),sn=!1,X=new xl,Le=!1,it=!1,Oe=new Bt,vt=new Bt,At=new U,Tt=new dn,Kt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ge=!1;function Ce(){return F===null?ie:1}let I=n;function ct(E,H){return t.getContext(E,H)}try{let E={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",he,!1),t.addEventListener("webglcontextrestored",Ye,!1),t.addEventListener("webglcontextcreationerror",je,!1),I===null){let H="webgl2";if(I=ct(H,E),I===null)throw ct(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let be,Ne,He,Et,st,C,M,Y,re,de,oe,rt,We,tt,Yt,we,ot,Mt,Rt,dt,tn,Ot,En,z;function Ke(){be=new i1(I),be.init(),Ot=new NS(I,be),Ne=new $M(I,be,e,Ot),He=new LS(I,be),Ne.reverseDepthBuffer&&d&&He.buffers.depth.setReversed(!0),Et=new o1(I),st=new vS,C=new US(I,be,He,st,Ne,Ot,Et),M=new QM(v),Y=new n1(v),re=new dv(I),En=new KM(I,re),de=new s1(I,re,Et,En),oe=new l1(I,de,re,Et),Rt=new a1(I,Ne,C),we=new jM(st),rt=new _S(v,M,Y,be,Ne,En,we),We=new kS(v,st),tt=new MS,Yt=new AS(be),Mt=new ZM(v,M,Y,He,oe,m,l),ot=new PS(v,oe,Ne),z=new HS(I,Et,Ne,He),dt=new JM(I,be,Et),tn=new r1(I,be,Et),Et.programs=rt.programs,v.capabilities=Ne,v.extensions=be,v.properties=st,v.renderLists=tt,v.shadowMap=ot,v.state=He,v.info=Et}Ke();let se=new Cd(v,I);this.xr=se,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let E=be.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=be.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return ie},this.setPixelRatio=function(E){E!==void 0&&(ie=E,this.setSize(te,Ee,!1))},this.getSize=function(E){return E.set(te,Ee)},this.setSize=function(E,H,Z=!0){if(se.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}te=E,Ee=H,t.width=Math.floor(E*ie),t.height=Math.floor(H*ie),Z===!0&&(t.style.width=E+"px",t.style.height=H+"px"),this.setViewport(0,0,E,H)},this.getDrawingBufferSize=function(E){return E.set(te*ie,Ee*ie).floor()},this.setDrawingBufferSize=function(E,H,Z){te=E,Ee=H,ie=Z,t.width=Math.floor(E*Z),t.height=Math.floor(H*Z),this.setViewport(0,0,E,H)},this.getCurrentViewport=function(E){return E.copy(N)},this.getViewport=function(E){return E.copy(xe)},this.setViewport=function(E,H,Z,K){E.isVector4?xe.set(E.x,E.y,E.z,E.w):xe.set(E,H,Z,K),He.viewport(N.copy(xe).multiplyScalar(ie).round())},this.getScissor=function(E){return E.copy(ke)},this.setScissor=function(E,H,Z,K){E.isVector4?ke.set(E.x,E.y,E.z,E.w):ke.set(E,H,Z,K),He.scissor(j.copy(ke).multiplyScalar(ie).round())},this.getScissorTest=function(){return sn},this.setScissorTest=function(E){He.setScissorTest(sn=E)},this.setOpaqueSort=function(E){Ve=E},this.setTransparentSort=function(E){et=E},this.getClearColor=function(E){return E.copy(Mt.getClearColor())},this.setClearColor=function(){Mt.setClearColor.apply(Mt,arguments)},this.getClearAlpha=function(){return Mt.getClearAlpha()},this.setClearAlpha=function(){Mt.setClearAlpha.apply(Mt,arguments)},this.clear=function(E=!0,H=!0,Z=!0){let K=0;if(E){let O=!1;if(F!==null){let Pe=F.texture.format;O=Pe===cp||Pe===lp||Pe===ap}if(O){let Pe=F.texture.type,Xe=Pe===ir||Pe===uo||Pe===ml||Pe===ra||Pe===sp||Pe===rp,pt=Mt.getClearColor(),ut=Mt.getClearAlpha(),Ct=pt.r,Dt=pt.g,mt=pt.b;Xe?(_[0]=Ct,_[1]=Dt,_[2]=mt,_[3]=ut,I.clearBufferuiv(I.COLOR,0,_)):(y[0]=Ct,y[1]=Dt,y[2]=mt,y[3]=ut,I.clearBufferiv(I.COLOR,0,y))}else K|=I.COLOR_BUFFER_BIT}H&&(K|=I.DEPTH_BUFFER_BIT),Z&&(K|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",he,!1),t.removeEventListener("webglcontextrestored",Ye,!1),t.removeEventListener("webglcontextcreationerror",je,!1),tt.dispose(),Yt.dispose(),st.dispose(),M.dispose(),Y.dispose(),oe.dispose(),En.dispose(),z.dispose(),rt.dispose(),se.dispose(),se.removeEventListener("sessionstart",_o),se.removeEventListener("sessionend",vo),an.stop()};function he(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),B=!0}function Ye(){console.log("THREE.WebGLRenderer: Context Restored."),B=!1;let E=Et.autoReset,H=ot.enabled,Z=ot.autoUpdate,K=ot.needsUpdate,O=ot.type;Ke(),Et.autoReset=E,ot.enabled=H,ot.autoUpdate=Z,ot.needsUpdate=K,ot.type=O}function je(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Ft(E){let H=E.target;H.removeEventListener("dispose",Ft),Ln(H)}function Ln(E){ei(E),st.remove(E)}function ei(E){let H=st.get(E).programs;H!==void 0&&(H.forEach(function(Z){rt.releaseProgram(Z)}),E.isShaderMaterial&&rt.releaseShaderCache(E))}this.renderBufferDirect=function(E,H,Z,K,O,Pe){H===null&&(H=Kt);let Xe=O.isMesh&&O.matrixWorld.determinant()<0,pt=Gr(E,H,Z,K,O);He.setMaterial(K,Xe);let ut=Z.index,Ct=1;if(K.wireframe===!0){if(ut=de.getWireframeAttribute(Z),ut===void 0)return;Ct=2}let Dt=Z.drawRange,mt=Z.attributes.position,Jt=Dt.start*Ct,cn=(Dt.start+Dt.count)*Ct;Pe!==null&&(Jt=Math.max(Jt,Pe.start*Ct),cn=Math.min(cn,(Pe.start+Pe.count)*Ct)),ut!==null?(Jt=Math.max(Jt,0),cn=Math.min(cn,ut.count)):mt!=null&&(Jt=Math.max(Jt,0),cn=Math.min(cn,mt.count));let pn=cn-Jt;if(pn<0||pn===1/0)return;En.setup(O,K,pt,Z,ut);let ti,hn=dt;if(ut!==null&&(ti=re.get(ut),hn=tn,hn.setIndex(ti)),O.isMesh)K.wireframe===!0?(He.setLineWidth(K.wireframeLinewidth*Ce()),hn.setMode(I.LINES)):hn.setMode(I.TRIANGLES);else if(O.isLine){let gt=K.linewidth;gt===void 0&&(gt=1),He.setLineWidth(gt*Ce()),O.isLineSegments?hn.setMode(I.LINES):O.isLineLoop?hn.setMode(I.LINE_LOOP):hn.setMode(I.LINE_STRIP)}else O.isPoints?hn.setMode(I.POINTS):O.isSprite&&hn.setMode(I.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)hn.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(be.get("WEBGL_multi_draw"))hn.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{let gt=O._multiDrawStarts,ni=O._multiDrawCounts,Wt=O._multiDrawCount,fi=ut?re.get(ut).bytesPerElement:1,Ci=st.get(K).currentProgram.getUniforms();for(let kn=0;kn<Wt;kn++)Ci.setValue(I,"_gl_DrawID",kn),hn.render(gt[kn]/fi,ni[kn])}else if(O.isInstancedMesh)hn.renderInstances(Jt,pn,O.count);else if(Z.isInstancedBufferGeometry){let gt=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,ni=Math.min(Z.instanceCount,gt);hn.renderInstances(Jt,pn,ni)}else hn.render(Jt,pn)};function Gt(E,H,Z){E.transparent===!0&&E.side===bi&&E.forceSinglePass===!1?(E.side=hi,E.needsUpdate=!0,Hs(E,H,Z),E.side=hs,E.needsUpdate=!0,Hs(E,H,Z),E.side=bi):Hs(E,H,Z)}this.compile=function(E,H,Z=null){Z===null&&(Z=E),u=Yt.get(Z),u.init(H),g.push(u),Z.traverseVisible(function(O){O.isLight&&O.layers.test(H.layers)&&(u.pushLight(O),O.castShadow&&u.pushShadow(O))}),E!==Z&&E.traverseVisible(function(O){O.isLight&&O.layers.test(H.layers)&&(u.pushLight(O),O.castShadow&&u.pushShadow(O))}),u.setupLights();let K=new Set;return E.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;let Pe=O.material;if(Pe)if(Array.isArray(Pe))for(let Xe=0;Xe<Pe.length;Xe++){let pt=Pe[Xe];Gt(pt,Z,O),K.add(pt)}else Gt(Pe,Z,O),K.add(Pe)}),g.pop(),u=null,K},this.compileAsync=function(E,H,Z=null){let K=this.compile(E,H,Z);return new Promise(O=>{function Pe(){if(K.forEach(function(Xe){st.get(Xe).currentProgram.isReady()&&K.delete(Xe)}),K.size===0){O(E);return}setTimeout(Pe,10)}be.get("KHR_parallel_shader_compile")!==null?Pe():setTimeout(Pe,10)})};let Ri=null;function li(E){Ri&&Ri(E)}function _o(){an.stop()}function vo(){an.start()}let an=new tx;an.setAnimationLoop(li),typeof self!="undefined"&&an.setContext(self),this.setAnimationLoop=function(E){Ri=E,se.setAnimationLoop(E),E===null?an.stop():an.start()},se.addEventListener("sessionstart",_o),se.addEventListener("sessionend",vo),this.render=function(E,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(se.cameraAutoUpdate===!0&&se.updateCamera(H),H=se.getCamera()),E.isScene===!0&&E.onBeforeRender(v,E,H,F),u=Yt.get(E,g.length),u.init(H),g.push(u),vt.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),X.setFromProjectionMatrix(vt),it=this.localClippingEnabled,Le=we.init(this.clippingPlanes,it),p=tt.get(E,T.length),p.init(),T.push(p),se.enabled===!0&&se.isPresenting===!0){let Pe=v.xr.getDepthSensingMesh();Pe!==null&&Bn(Pe,H,-1/0,v.sortObjects)}Bn(E,H,0,v.sortObjects),p.finish(),v.sortObjects===!0&&p.sort(Ve,et),ge=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,ge&&Mt.addToRenderList(p,E),this.info.render.frame++,Le===!0&&we.beginShadows();let Z=u.state.shadowsArray;ot.render(Z,E,H),Le===!0&&we.endShadows(),this.info.autoReset===!0&&this.info.reset();let K=p.opaque,O=p.transmissive;if(u.setupLights(),H.isArrayCamera){let Pe=H.cameras;if(O.length>0)for(let Xe=0,pt=Pe.length;Xe<pt;Xe++){let ut=Pe[Xe];Oi(K,O,E,ut)}ge&&Mt.render(E);for(let Xe=0,pt=Pe.length;Xe<pt;Xe++){let ut=Pe[Xe];ui(p,E,ut,ut.viewport)}}else O.length>0&&Oi(K,O,E,H),ge&&Mt.render(E),ui(p,E,H);F!==null&&(C.updateMultisampleRenderTarget(F),C.updateRenderTargetMipmap(F)),E.isScene===!0&&E.onAfterRender(v,E,H),En.resetDefaultState(),A=-1,b=null,g.pop(),g.length>0?(u=g[g.length-1],Le===!0&&we.setGlobalState(v.clippingPlanes,u.state.camera)):u=null,T.pop(),T.length>0?p=T[T.length-1]:p=null};function Bn(E,H,Z,K){if(E.visible===!1)return;if(E.layers.test(H.layers)){if(E.isGroup)Z=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(H);else if(E.isLight)u.pushLight(E),E.castShadow&&u.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||X.intersectsSprite(E)){K&&Tt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(vt);let Xe=oe.update(E),pt=E.material;pt.visible&&p.push(E,Xe,pt,Z,Tt.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||X.intersectsObject(E))){let Xe=oe.update(E),pt=E.material;if(K&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Tt.copy(E.boundingSphere.center)):(Xe.boundingSphere===null&&Xe.computeBoundingSphere(),Tt.copy(Xe.boundingSphere.center)),Tt.applyMatrix4(E.matrixWorld).applyMatrix4(vt)),Array.isArray(pt)){let ut=Xe.groups;for(let Ct=0,Dt=ut.length;Ct<Dt;Ct++){let mt=ut[Ct],Jt=pt[mt.materialIndex];Jt&&Jt.visible&&p.push(E,Xe,Jt,Z,Tt.z,mt)}}else pt.visible&&p.push(E,Xe,pt,Z,Tt.z,null)}}let Pe=E.children;for(let Xe=0,pt=Pe.length;Xe<pt;Xe++)Bn(Pe[Xe],H,Z,K)}function ui(E,H,Z,K){let O=E.opaque,Pe=E.transmissive,Xe=E.transparent;u.setupLightsView(Z),Le===!0&&we.setGlobalState(v.clippingPlanes,Z),K&&He.viewport(N.copy(K)),O.length>0&&ks(O,H,Z),Pe.length>0&&ks(Pe,H,Z),Xe.length>0&&ks(Xe,H,Z),He.buffers.depth.setTest(!0),He.buffers.depth.setMask(!0),He.buffers.color.setMask(!0),He.setPolygonOffset(!1)}function Oi(E,H,Z,K){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[K.id]===void 0&&(u.state.transmissionRenderTarget[K.id]=new Ui(1,1,{generateMipmaps:!0,type:be.has("EXT_color_buffer_half_float")||be.has("EXT_color_buffer_float")?Ps:ir,minFilter:ki,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:qt.workingColorSpace}));let Pe=u.state.transmissionRenderTarget[K.id],Xe=K.viewport||N;Pe.setSize(Xe.z,Xe.w);let pt=v.getRenderTarget();v.setRenderTarget(Pe),v.getClearColor(J),me=v.getClearAlpha(),me<1&&v.setClearColor(16777215,.5),v.clear(),ge&&Mt.render(Z);let ut=v.toneMapping;v.toneMapping=Lr;let Ct=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),u.setupLightsView(K),Le===!0&&we.setGlobalState(v.clippingPlanes,K),ks(E,Z,K),C.updateMultisampleRenderTarget(Pe),C.updateRenderTargetMipmap(Pe),be.has("WEBGL_multisampled_render_to_texture")===!1){let Dt=!1;for(let mt=0,Jt=H.length;mt<Jt;mt++){let cn=H[mt],pn=cn.object,ti=cn.geometry,hn=cn.material,gt=cn.group;if(hn.side===bi&&pn.layers.test(K.layers)){let ni=hn.side;hn.side=hi,hn.needsUpdate=!0,Ol(pn,Z,K,ti,hn,gt),hn.side=ni,hn.needsUpdate=!0,Dt=!0}}Dt===!0&&(C.updateMultisampleRenderTarget(Pe),C.updateRenderTargetMipmap(Pe))}v.setRenderTarget(pt),v.setClearColor(J,me),Ct!==void 0&&(K.viewport=Ct),v.toneMapping=ut}function ks(E,H,Z){let K=H.isScene===!0?H.overrideMaterial:null;for(let O=0,Pe=E.length;O<Pe;O++){let Xe=E[O],pt=Xe.object,ut=Xe.geometry,Ct=K===null?Xe.material:K,Dt=Xe.group;pt.layers.test(Z.layers)&&Ol(pt,H,Z,ut,Ct,Dt)}}function Ol(E,H,Z,K,O,Pe){E.onBeforeRender(v,H,Z,K,O,Pe),E.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),O.onBeforeRender(v,H,Z,K,E,Pe),O.transparent===!0&&O.side===bi&&O.forceSinglePass===!1?(O.side=hi,O.needsUpdate=!0,v.renderBufferDirect(Z,H,K,O,E,Pe),O.side=hs,O.needsUpdate=!0,v.renderBufferDirect(Z,H,K,O,E,Pe),O.side=bi):v.renderBufferDirect(Z,H,K,O,E,Pe),E.onAfterRender(v,H,Z,K,O,Pe)}function Hs(E,H,Z){H.isScene!==!0&&(H=Kt);let K=st.get(E),O=u.state.lights,Pe=u.state.shadowsArray,Xe=O.state.version,pt=rt.getParameters(E,O.state,Pe,H,Z),ut=rt.getProgramCacheKey(pt),Ct=K.programs;K.environment=E.isMeshStandardMaterial?H.environment:null,K.fog=H.fog,K.envMap=(E.isMeshStandardMaterial?Y:M).get(E.envMap||K.environment),K.envMapRotation=K.environment!==null&&E.envMap===null?H.environmentRotation:E.envMapRotation,Ct===void 0&&(E.addEventListener("dispose",Ft),Ct=new Map,K.programs=Ct);let Dt=Ct.get(ut);if(Dt!==void 0){if(K.currentProgram===Dt&&K.lightsStateVersion===Xe)return fr(E,pt),Dt}else pt.uniforms=rt.getUniforms(E),E.onBeforeCompile(pt,v),Dt=rt.acquireProgram(pt,ut),Ct.set(ut,Dt),K.uniforms=pt.uniforms;let mt=K.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(mt.clippingPlanes=we.uniform),fr(E,pt),K.needsLights=Bl(E),K.lightsStateVersion=Xe,K.needsLights&&(mt.ambientLightColor.value=O.state.ambient,mt.lightProbe.value=O.state.probe,mt.directionalLights.value=O.state.directional,mt.directionalLightShadows.value=O.state.directionalShadow,mt.spotLights.value=O.state.spot,mt.spotLightShadows.value=O.state.spotShadow,mt.rectAreaLights.value=O.state.rectArea,mt.ltc_1.value=O.state.rectAreaLTC1,mt.ltc_2.value=O.state.rectAreaLTC2,mt.pointLights.value=O.state.point,mt.pointLightShadows.value=O.state.pointShadow,mt.hemisphereLights.value=O.state.hemi,mt.directionalShadowMap.value=O.state.directionalShadowMap,mt.directionalShadowMatrix.value=O.state.directionalShadowMatrix,mt.spotShadowMap.value=O.state.spotShadowMap,mt.spotLightMatrix.value=O.state.spotLightMatrix,mt.spotLightMap.value=O.state.spotLightMap,mt.pointShadowMap.value=O.state.pointShadowMap,mt.pointShadowMatrix.value=O.state.pointShadowMatrix),K.currentProgram=Dt,K.uniformsList=null,Dt}function xs(E){if(E.uniformsList===null){let H=E.currentProgram.getUniforms();E.uniformsList=ta.seqWithValue(H.seq,E.uniforms)}return E.uniformsList}function fr(E,H){let Z=st.get(E);Z.outputColorSpace=H.outputColorSpace,Z.batching=H.batching,Z.batchingColor=H.batchingColor,Z.instancing=H.instancing,Z.instancingColor=H.instancingColor,Z.instancingMorph=H.instancingMorph,Z.skinning=H.skinning,Z.morphTargets=H.morphTargets,Z.morphNormals=H.morphNormals,Z.morphColors=H.morphColors,Z.morphTargetsCount=H.morphTargetsCount,Z.numClippingPlanes=H.numClippingPlanes,Z.numIntersection=H.numClipIntersection,Z.vertexAlphas=H.vertexAlphas,Z.vertexTangents=H.vertexTangents,Z.toneMapping=H.toneMapping}function Gr(E,H,Z,K,O){H.isScene!==!0&&(H=Kt),C.resetTextureUnits();let Pe=H.fog,Xe=K.isMeshStandardMaterial?H.environment:null,pt=F===null?v.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:Ai,ut=(K.isMeshStandardMaterial?Y:M).get(K.envMap||Xe),Ct=K.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,Dt=!!Z.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),mt=!!Z.morphAttributes.position,Jt=!!Z.morphAttributes.normal,cn=!!Z.morphAttributes.color,pn=Lr;K.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(pn=v.toneMapping);let ti=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,hn=ti!==void 0?ti.length:0,gt=st.get(K),ni=u.state.lights;if(Le===!0&&(it===!0||E!==b)){let rn=E===b&&K.id===A;we.setState(K,E,rn)}let Wt=!1;K.version===gt.__version?(gt.needsLights&&gt.lightsStateVersion!==ni.state.version||gt.outputColorSpace!==pt||O.isBatchedMesh&&gt.batching===!1||!O.isBatchedMesh&&gt.batching===!0||O.isBatchedMesh&&gt.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&gt.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&gt.instancing===!1||!O.isInstancedMesh&&gt.instancing===!0||O.isSkinnedMesh&&gt.skinning===!1||!O.isSkinnedMesh&&gt.skinning===!0||O.isInstancedMesh&&gt.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&gt.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&gt.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&gt.instancingMorph===!1&&O.morphTexture!==null||gt.envMap!==ut||K.fog===!0&&gt.fog!==Pe||gt.numClippingPlanes!==void 0&&(gt.numClippingPlanes!==we.numPlanes||gt.numIntersection!==we.numIntersection)||gt.vertexAlphas!==Ct||gt.vertexTangents!==Dt||gt.morphTargets!==mt||gt.morphNormals!==Jt||gt.morphColors!==cn||gt.toneMapping!==pn||gt.morphTargetsCount!==hn)&&(Wt=!0):(Wt=!0,gt.__version=K.version);let fi=gt.currentProgram;Wt===!0&&(fi=Hs(K,H,O));let Ci=!1,kn=!1,Ls=!1,vn=fi.getUniforms(),Gi=gt.uniforms;if(He.useProgram(fi.program)&&(Ci=!0,kn=!0,Ls=!0),K.id!==A&&(A=K.id,kn=!0),Ci||b!==E){He.buffers.depth.getReversed()?(Oe.copy(E.projectionMatrix),Z_(Oe),K_(Oe),vn.setValue(I,"projectionMatrix",Oe)):vn.setValue(I,"projectionMatrix",E.projectionMatrix),vn.setValue(I,"viewMatrix",E.matrixWorldInverse);let ci=vn.map.cameraPosition;ci!==void 0&&ci.setValue(I,At.setFromMatrixPosition(E.matrixWorld)),Ne.logarithmicDepthBuffer&&vn.setValue(I,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&vn.setValue(I,"isOrthographic",E.isOrthographicCamera===!0),b!==E&&(b=E,kn=!0,Ls=!0)}if(O.isSkinnedMesh){vn.setOptional(I,O,"bindMatrix"),vn.setOptional(I,O,"bindMatrixInverse");let rn=O.skeleton;rn&&(rn.boneTexture===null&&rn.computeBoneTexture(),vn.setValue(I,"boneTexture",rn.boneTexture,C))}O.isBatchedMesh&&(vn.setOptional(I,O,"batchingTexture"),vn.setValue(I,"batchingTexture",O._matricesTexture,C),vn.setOptional(I,O,"batchingIdTexture"),vn.setValue(I,"batchingIdTexture",O._indirectTexture,C),vn.setOptional(I,O,"batchingColorTexture"),O._colorsTexture!==null&&vn.setValue(I,"batchingColorTexture",O._colorsTexture,C));let $t=Z.morphAttributes;if(($t.position!==void 0||$t.normal!==void 0||$t.color!==void 0)&&Rt.update(O,Z,fi),(kn||gt.receiveShadow!==O.receiveShadow)&&(gt.receiveShadow=O.receiveShadow,vn.setValue(I,"receiveShadow",O.receiveShadow)),K.isMeshGouraudMaterial&&K.envMap!==null&&(Gi.envMap.value=ut,Gi.flipEnvMap.value=ut.isCubeTexture&&ut.isRenderTargetTexture===!1?-1:1),K.isMeshStandardMaterial&&K.envMap===null&&H.environment!==null&&(Gi.envMapIntensity.value=H.environmentIntensity),kn&&(vn.setValue(I,"toneMappingExposure",v.toneMappingExposure),gt.needsLights&&Wr(Gi,Ls),Pe&&K.fog===!0&&We.refreshFogUniforms(Gi,Pe),We.refreshMaterialUniforms(Gi,K,ie,Ee,u.state.transmissionRenderTarget[E.id]),ta.upload(I,xs(gt),Gi,C)),K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(ta.upload(I,xs(gt),Gi,C),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&vn.setValue(I,"center",O.center),vn.setValue(I,"modelViewMatrix",O.modelViewMatrix),vn.setValue(I,"normalMatrix",O.normalMatrix),vn.setValue(I,"modelMatrix",O.matrixWorld),K.isShaderMaterial||K.isRawShaderMaterial){let rn=K.uniformsGroups;for(let ci=0,mn=rn.length;ci<mn;ci++){let Wi=rn[ci];z.update(Wi,fi),z.bind(Wi,fi)}}return fi}function Wr(E,H){E.ambientLightColor.needsUpdate=H,E.lightProbe.needsUpdate=H,E.directionalLights.needsUpdate=H,E.directionalLightShadows.needsUpdate=H,E.pointLights.needsUpdate=H,E.pointLightShadows.needsUpdate=H,E.spotLights.needsUpdate=H,E.spotLightShadows.needsUpdate=H,E.rectAreaLights.needsUpdate=H,E.hemisphereLights.needsUpdate=H}function Bl(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(E,H,Z){st.get(E.texture).__webglTexture=H,st.get(E.depthTexture).__webglTexture=Z;let K=st.get(E);K.__hasExternalTextures=!0,K.__autoAllocateDepthBuffer=Z===void 0,K.__autoAllocateDepthBuffer||be.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),K.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,H){let Z=st.get(E);Z.__webglFramebuffer=H,Z.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(E,H=0,Z=0){F=E,L=H,D=Z;let K=!0,O=null,Pe=!1,Xe=!1;if(E){let ut=st.get(E);if(ut.__useDefaultFramebuffer!==void 0)He.bindFramebuffer(I.FRAMEBUFFER,null),K=!1;else if(ut.__webglFramebuffer===void 0)C.setupRenderTarget(E);else if(ut.__hasExternalTextures)C.rebindTextures(E,st.get(E.texture).__webglTexture,st.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let mt=E.depthTexture;if(ut.__boundDepthTexture!==mt){if(mt!==null&&st.has(mt)&&(E.width!==mt.image.width||E.height!==mt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(E)}}let Ct=E.texture;(Ct.isData3DTexture||Ct.isDataArrayTexture||Ct.isCompressedArrayTexture)&&(Xe=!0);let Dt=st.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Dt[H])?O=Dt[H][Z]:O=Dt[H],Pe=!0):E.samples>0&&C.useMultisampledRTT(E)===!1?O=st.get(E).__webglMultisampledFramebuffer:Array.isArray(Dt)?O=Dt[Z]:O=Dt,N.copy(E.viewport),j.copy(E.scissor),V=E.scissorTest}else N.copy(xe).multiplyScalar(ie).floor(),j.copy(ke).multiplyScalar(ie).floor(),V=sn;if(He.bindFramebuffer(I.FRAMEBUFFER,O)&&K&&He.drawBuffers(E,O),He.viewport(N),He.scissor(j),He.setScissorTest(V),Pe){let ut=st.get(E.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+H,ut.__webglTexture,Z)}else if(Xe){let ut=st.get(E.texture),Ct=H||0;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,ut.__webglTexture,Z||0,Ct)}A=-1},this.readRenderTargetPixels=function(E,H,Z,K,O,Pe,Xe){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let pt=st.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Xe!==void 0&&(pt=pt[Xe]),pt){He.bindFramebuffer(I.FRAMEBUFFER,pt);try{let ut=E.texture,Ct=ut.format,Dt=ut.type;if(!Ne.textureFormatReadable(Ct)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ne.textureTypeReadable(Dt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=E.width-K&&Z>=0&&Z<=E.height-O&&I.readPixels(H,Z,K,O,Ot.convert(Ct),Ot.convert(Dt),Pe)}finally{let ut=F!==null?st.get(F).__webglFramebuffer:null;He.bindFramebuffer(I.FRAMEBUFFER,ut)}}},this.readRenderTargetPixelsAsync=async function(E,H,Z,K,O,Pe,Xe){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let pt=st.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Xe!==void 0&&(pt=pt[Xe]),pt){let ut=E.texture,Ct=ut.format,Dt=ut.type;if(!Ne.textureFormatReadable(Ct))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ne.textureTypeReadable(Dt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(H>=0&&H<=E.width-K&&Z>=0&&Z<=E.height-O){He.bindFramebuffer(I.FRAMEBUFFER,pt);let mt=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,mt),I.bufferData(I.PIXEL_PACK_BUFFER,Pe.byteLength,I.STREAM_READ),I.readPixels(H,Z,K,O,Ot.convert(Ct),Ot.convert(Dt),0);let Jt=F!==null?st.get(F).__webglFramebuffer:null;He.bindFramebuffer(I.FRAMEBUFFER,Jt);let cn=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await q_(I,cn,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,mt),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,Pe),I.deleteBuffer(mt),I.deleteSync(cn),Pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,H=null,Z=0){E.isTexture!==!0&&(rl("WebGLRenderer: copyFramebufferToTexture function signature has changed."),H=arguments[0]||null,E=arguments[1]);let K=Math.pow(2,-Z),O=Math.floor(E.image.width*K),Pe=Math.floor(E.image.height*K),Xe=H!==null?H.x:0,pt=H!==null?H.y:0;C.setTexture2D(E,0),I.copyTexSubImage2D(I.TEXTURE_2D,Z,0,0,Xe,pt,O,Pe),He.unbindTexture()},this.copyTextureToTexture=function(E,H,Z=null,K=null,O=0){E.isTexture!==!0&&(rl("WebGLRenderer: copyTextureToTexture function signature has changed."),K=arguments[0]||null,E=arguments[1],H=arguments[2],O=arguments[3]||0,Z=null);let Pe,Xe,pt,ut,Ct,Dt,mt,Jt,cn,pn=E.isCompressedTexture?E.mipmaps[O]:E.image;Z!==null?(Pe=Z.max.x-Z.min.x,Xe=Z.max.y-Z.min.y,pt=Z.isBox3?Z.max.z-Z.min.z:1,ut=Z.min.x,Ct=Z.min.y,Dt=Z.isBox3?Z.min.z:0):(Pe=pn.width,Xe=pn.height,pt=pn.depth||1,ut=0,Ct=0,Dt=0),K!==null?(mt=K.x,Jt=K.y,cn=K.z):(mt=0,Jt=0,cn=0);let ti=Ot.convert(H.format),hn=Ot.convert(H.type),gt;H.isData3DTexture?(C.setTexture3D(H,0),gt=I.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(C.setTexture2DArray(H,0),gt=I.TEXTURE_2D_ARRAY):(C.setTexture2D(H,0),gt=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,H.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,H.unpackAlignment);let ni=I.getParameter(I.UNPACK_ROW_LENGTH),Wt=I.getParameter(I.UNPACK_IMAGE_HEIGHT),fi=I.getParameter(I.UNPACK_SKIP_PIXELS),Ci=I.getParameter(I.UNPACK_SKIP_ROWS),kn=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,pn.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,pn.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,ut),I.pixelStorei(I.UNPACK_SKIP_ROWS,Ct),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Dt);let Ls=E.isDataArrayTexture||E.isData3DTexture,vn=H.isDataArrayTexture||H.isData3DTexture;if(E.isRenderTargetTexture||E.isDepthTexture){let Gi=st.get(E),$t=st.get(H),rn=st.get(Gi.__renderTarget),ci=st.get($t.__renderTarget);He.bindFramebuffer(I.READ_FRAMEBUFFER,rn.__webglFramebuffer),He.bindFramebuffer(I.DRAW_FRAMEBUFFER,ci.__webglFramebuffer);for(let mn=0;mn<pt;mn++)Ls&&I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,st.get(E).__webglTexture,O,Dt+mn),E.isDepthTexture?(vn&&I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,st.get(H).__webglTexture,O,cn+mn),I.blitFramebuffer(ut,Ct,Pe,Xe,mt,Jt,Pe,Xe,I.DEPTH_BUFFER_BIT,I.NEAREST)):vn?I.copyTexSubImage3D(gt,O,mt,Jt,cn+mn,ut,Ct,Pe,Xe):I.copyTexSubImage2D(gt,O,mt,Jt,cn+mn,ut,Ct,Pe,Xe);He.bindFramebuffer(I.READ_FRAMEBUFFER,null),He.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else vn?E.isDataTexture||E.isData3DTexture?I.texSubImage3D(gt,O,mt,Jt,cn,Pe,Xe,pt,ti,hn,pn.data):H.isCompressedArrayTexture?I.compressedTexSubImage3D(gt,O,mt,Jt,cn,Pe,Xe,pt,ti,pn.data):I.texSubImage3D(gt,O,mt,Jt,cn,Pe,Xe,pt,ti,hn,pn):E.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,O,mt,Jt,Pe,Xe,ti,hn,pn.data):E.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,O,mt,Jt,pn.width,pn.height,ti,pn.data):I.texSubImage2D(I.TEXTURE_2D,O,mt,Jt,Pe,Xe,ti,hn,pn);I.pixelStorei(I.UNPACK_ROW_LENGTH,ni),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Wt),I.pixelStorei(I.UNPACK_SKIP_PIXELS,fi),I.pixelStorei(I.UNPACK_SKIP_ROWS,Ci),I.pixelStorei(I.UNPACK_SKIP_IMAGES,kn),O===0&&H.generateMipmaps&&I.generateMipmap(gt),He.unbindTexture()},this.copyTextureToTexture3D=function(E,H,Z=null,K=null,O=0){return E.isTexture!==!0&&(rl("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Z=arguments[0]||null,K=arguments[1]||null,E=arguments[2],H=arguments[3],O=arguments[4]||0),rl('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,H,Z,K,O)},this.initRenderTarget=function(E){st.get(E).__webglFramebuffer===void 0&&C.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?C.setTextureCube(E,0):E.isData3DTexture?C.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?C.setTexture2DArray(E,0):C.setTexture2D(E,0),He.unbindTexture()},this.resetState=function(){L=0,D=0,F=null,He.reset(),En.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return tr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=qt._getDrawingBufferColorSpace(e),t.unpackColorSpace=qt._getUnpackColorSpace()}},_l=class extends In{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fs,this.environmentIntensity=1,this.environmentRotation=new fs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},vl=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=dd,this.updateRanges=[],this.version=0,this.uuid=cs()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=cs()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=cs()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Li=new U,yl=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Li.fromBufferAttribute(this,t),Li.applyMatrix4(e),this.setXYZ(t,Li.x,Li.y,Li.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Li.fromBufferAttribute(this,t),Li.applyNormalMatrix(e),this.setXYZ(t,Li.x,Li.y,Li.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Li.fromBufferAttribute(this,t),Li.transformDirection(e),this.setXYZ(t,Li.x,Li.y,Li.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=ws(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=bn(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=bn(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=bn(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=bn(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=bn(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ws(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ws(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ws(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ws(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=bn(t,this.array),n=bn(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=bn(t,this.array),n=bn(n,this.array),i=bn(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=bn(t,this.array),n=bn(n,this.array),i=bn(i,this.array),r=bn(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new Zt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},pg=new U,mg=new dn,gg=new dn,VS=new U,xg=new Bt,Zc=new U,Sf=new $i,_g=new Bt,bf=new ha,vh=class extends Vt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=x0,this.bindMatrix=new Bt,this.bindMatrixInverse=new Bt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new us),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Zc),this.boundingBox.expandByPoint(Zc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new $i),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Zc),this.boundingSphere.expandByPoint(Zc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Sf.copy(this.boundingSphere),Sf.applyMatrix4(i),e.ray.intersectsSphere(Sf)!==!1&&(_g.copy(i).invert(),bf.copy(e.ray).applyMatrix4(_g),!(this.boundingBox!==null&&bf.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,bf)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new dn,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===x0?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===__?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;mg.fromBufferAttribute(i.attributes.skinIndex,e),gg.fromBufferAttribute(i.attributes.skinWeight,e),pg.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=gg.getComponent(r);if(o!==0){let a=mg.getComponent(r);xg.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(VS.copy(pg).applyMatrix4(xg),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},Ml=class extends In{constructor(){super(),this.isBone=!0,this.type="Bone"}},da=class extends Xn{constructor(e=null,t=1,n=1,i,r,o,a,l,c=Ti,h=Ti,f,d){super(null,o,a,l,c,h,i,r,f,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},vg=new Bt,GS=new Bt,yh=class s{constructor(e=[],t=[]){this.uuid=cs(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Bt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Bt;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:GS;vg.multiplyMatrices(a,t[r]),vg.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new da(t,e,e,ls,Rs);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Ml),this.bones.push(o),this.boneInverses.push(new Bt().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let o=t[i];e.bones.push(o.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},fo=class extends Zt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Zo=new Bt,yg=new Bt,Kc=[],Mg=new us,WS=new Bt,tl=new Vt,nl=new $i,Qi=class extends Vt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new fo(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,WS)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new us),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Zo),Mg.copy(e.boundingBox).applyMatrix4(Zo),this.boundingBox.union(Mg)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new $i),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Zo),nl.copy(e.boundingSphere).applyMatrix4(Zo),this.boundingSphere.union(nl)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(tl.geometry=this.geometry,tl.material=this.material,tl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),nl.copy(this.boundingSphere),nl.applyMatrix4(n),e.ray.intersectsSphere(nl)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Zo),yg.multiplyMatrices(n,Zo),tl.matrixWorld=yg,tl.raycast(e,Kc);for(let o=0,a=Kc.length;o<a;o++){let l=Kc[o];l.instanceId=r,l.object=this,t.push(l)}Kc.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new fo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new da(new Float32Array(i*this.count),i,this.count,op,Rs));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}},Sl=class extends ji{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new ce(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Mh=new U,Sh=new U,Sg=new Bt,il=new ha,Jc=new $i,Tf=new U,bg=new U,pa=class extends In{constructor(e=new Dn,t=new Sl){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Mh.fromBufferAttribute(t,i-1),Sh.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Mh.distanceTo(Sh);e.setAttribute("lineDistance",new _n(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Jc.copy(n.boundingSphere),Jc.applyMatrix4(i),Jc.radius+=r,e.ray.intersectsSphere(Jc)===!1)return;Sg.copy(i).invert(),il.copy(e.ray).applyMatrix4(Sg);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let m=Math.max(0,o.start),_=Math.min(h.count,o.start+o.count);for(let y=m,p=_-1;y<p;y+=c){let u=h.getX(y),T=h.getX(y+1),g=$c(this,e,il,l,u,T);g&&t.push(g)}if(this.isLineLoop){let y=h.getX(_-1),p=h.getX(m),u=$c(this,e,il,l,y,p);u&&t.push(u)}}else{let m=Math.max(0,o.start),_=Math.min(d.count,o.start+o.count);for(let y=m,p=_-1;y<p;y+=c){let u=$c(this,e,il,l,y,y+1);u&&t.push(u)}if(this.isLineLoop){let y=$c(this,e,il,l,_-1,m);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};Tg=new U,Eg=new U,bh=class extends pa{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)Tg.fromBufferAttribute(t,i),Eg.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Tg.distanceTo(Eg);e.setAttribute("lineDistance",new _n(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Th=class extends pa{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},bl=class extends ji{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new ce(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},wg=new Bt,Pd=new ha,jc=new $i,Qc=new U,Nr=class extends In{constructor(e=new Dn,t=new bl){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),jc.copy(n.boundingSphere),jc.applyMatrix4(i),jc.radius+=r,e.ray.intersectsSphere(jc)===!1)return;wg.copy(i).invert(),Pd.copy(e.ray).applyMatrix4(wg);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,f=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),m=Math.min(c.count,o.start+o.count);for(let _=d,y=m;_<y;_++){let p=c.getX(_);Qc.fromBufferAttribute(f,p),Ag(Qc,p,l,i,e,t,this)}}else{let d=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let _=d,y=m;_<y;_++)Qc.fromBufferAttribute(f,_),Ag(Qc,_,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};ma=class extends Xn{constructor(e,t,n,i,r,o,a,l,c){super(e,t,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ds=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),i=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);let h=n[i],d=n[i+1]-h,m=(o-h)/d;return(i+m)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),l=t||(o.isVector2?new Re:new U);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new U,i=[],r=[],o=[],a=new U,l=new Bt;for(let m=0;m<=e;m++){let _=m/e;i[m]=this.getTangentAt(_,new U)}r[0]=new U,o[0]=new U;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),f=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let m=1;m<=e;m++){if(r[m]=r[m-1].clone(),o[m]=o[m-1].clone(),a.crossVectors(i[m-1],i[m]),a.length()>Number.EPSILON){a.normalize();let _=Math.acos(oi(i[m-1].dot(i[m]),-1,1));r[m].applyMatrix4(l.makeRotationAxis(a,_))}o[m].crossVectors(i[m],r[m])}if(t===!0){let m=Math.acos(oi(r[0].dot(r[e]),-1,1));m/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(m=-m);for(let _=1;_<=e;_++)r[_].applyMatrix4(l.makeRotationAxis(i[_],m*_)),o[_].crossVectors(i[_],r[_])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Tl=class extends ds{constructor(e=0,t=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Re){let n=t,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=l-this.aX,m=c-this.aY;l=d*h-m*f+this.aX,c=d*f+m*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Id=class extends Tl{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};eh=new U,Ef=new fp,wf=new fp,Af=new fp,Ld=class extends ds{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new U){let n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%r]:(eh.subVectors(i[0],i[1]).add(i[0]),c=eh);let f=i[a%r],d=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(eh.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=eh),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,_=Math.pow(c.distanceToSquared(f),m),y=Math.pow(f.distanceToSquared(d),m),p=Math.pow(d.distanceToSquared(h),m);y<1e-4&&(y=1),_<1e-4&&(_=y),p<1e-4&&(p=y),Ef.initNonuniformCatmullRom(c.x,f.x,d.x,h.x,_,y,p),wf.initNonuniformCatmullRom(c.y,f.y,d.y,h.y,_,y,p),Af.initNonuniformCatmullRom(c.z,f.z,d.z,h.z,_,y,p)}else this.curveType==="catmullrom"&&(Ef.initCatmullRom(c.x,f.x,d.x,h.x,this.tension),wf.initCatmullRom(c.y,f.y,d.y,h.y,this.tension),Af.initCatmullRom(c.z,f.z,d.z,h.z,this.tension));return n.set(Ef.calc(l),wf.calc(l),Af.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new U().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};Eh=class extends ds{constructor(e=new Re,t=new Re,n=new Re,i=new Re){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new Re){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(fl(e,i.x,r.x,o.x,a.x),fl(e,i.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Dd=class extends ds{constructor(e=new U,t=new U,n=new U,i=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new U){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(fl(e,i.x,r.x,o.x,a.x),fl(e,i.y,r.y,o.y,a.y),fl(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},wh=class extends ds{constructor(e=new Re,t=new Re){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Re){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Re){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ud=class extends ds{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ah=class extends ds{constructor(e=new Re,t=new Re,n=new Re){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Re){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(ul(e,i.x,r.x,o.x),ul(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Nd=class extends ds{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(ul(e,i.x,r.x,o.x),ul(e,i.y,r.y,o.y),ul(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Rh=class extends ds{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Re){let n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],f=i[o>i.length-3?i.length-1:o+2];return n.set(Rg(a,l.x,c.x,h.x,f.x),Rg(a,l.y,c.y,h.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new Re().fromArray(i))}return this}},Fd=Object.freeze({__proto__:null,ArcCurve:Id,CatmullRomCurve3:Ld,CubicBezierCurve:Eh,CubicBezierCurve3:Dd,EllipseCurve:Tl,LineCurve:wh,LineCurve3:Ud,QuadraticBezierCurve:Ah,QuadraticBezierCurve3:Nd,SplineCurve:Rh}),Od=class extends ds{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Fd[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new Fd[i.type]().fromJSON(i))}return this}},ga=class extends Od{constructor(e){super(),this.type="Path",this.currentPoint=new Re,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new wh(this.currentPoint.clone(),new Re(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let r=new Ah(this.currentPoint.clone(),new Re(e,t),new Re(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,o){let a=new Eh(this.currentPoint.clone(),new Re(e,t),new Re(n,i),new Re(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Rh(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,i,r,o),this}absarc(e,t,n,i,r,o){return this.absellipse(e,t,n,n,i,r,o),this}ellipse(e,t,n,i,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,i,r,o,a,l),this}absellipse(e,t,n,i,r,o,a,l){let c=new Tl(e,t,n,i,r,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},El=class s extends Dn{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new U,h=new Re;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,d=3;f<=t;f++,d+=3){let m=n+f/t*i;c.x=e*Math.cos(m),c.y=e*Math.sin(m),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,l.push(h.x,h.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new _n(o,3)),this.setAttribute("normal",new _n(a,3)),this.setAttribute("uv",new _n(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},wl=class s extends Dn{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],f=[],d=[],m=[],_=0,y=[],p=n/2,u=0;T(),o===!1&&(e>0&&g(!0),t>0&&g(!1)),this.setIndex(h),this.setAttribute("position",new _n(f,3)),this.setAttribute("normal",new _n(d,3)),this.setAttribute("uv",new _n(m,2));function T(){let v=new U,B=new U,L=0,D=(t-e)/n;for(let F=0;F<=r;F++){let A=[],b=F/r,N=b*(t-e)+e;for(let j=0;j<=i;j++){let V=j/i,J=V*l+a,me=Math.sin(J),te=Math.cos(J);B.x=N*me,B.y=-b*n+p,B.z=N*te,f.push(B.x,B.y,B.z),v.set(me,D,te).normalize(),d.push(v.x,v.y,v.z),m.push(V,1-b),A.push(_++)}y.push(A)}for(let F=0;F<i;F++)for(let A=0;A<r;A++){let b=y[A][F],N=y[A+1][F],j=y[A+1][F+1],V=y[A][F+1];(e>0||A!==0)&&(h.push(b,N,V),L+=3),(t>0||A!==r-1)&&(h.push(N,j,V),L+=3)}c.addGroup(u,L,0),u+=L}function g(v){let B=_,L=new Re,D=new U,F=0,A=v===!0?e:t,b=v===!0?1:-1;for(let j=1;j<=i;j++)f.push(0,p*b,0),d.push(0,b,0),m.push(.5,.5),_++;let N=_;for(let j=0;j<=i;j++){let J=j/i*l+a,me=Math.cos(J),te=Math.sin(J);D.x=A*te,D.y=p*b,D.z=A*me,f.push(D.x,D.y,D.z),d.push(0,b,0),L.x=me*.5+.5,L.y=te*.5*b+.5,m.push(L.x,L.y),_++}for(let j=0;j<i;j++){let V=B+j,J=N+j;v===!0?h.push(J,J+1,V):h.push(J+1,J,V),F+=3}c.addGroup(u,F,v===!0?1:2),u+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Al=class extends ga{constructor(e){super(e),this.uuid=cs(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new ga().fromJSON(i))}return this}},jS={triangulate:function(s,e,t=2){let n=e&&e.length,i=n?e[0]*t:s.length,r=ox(s,0,i,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,f,d,m;if(n&&(r=ib(s,e,r,t)),s.length>80*t){a=c=s[0],l=h=s[1];for(let _=t;_<i;_+=t)f=s[_],d=s[_+1],f<a&&(a=f),d<l&&(l=d),f>c&&(c=f),d>h&&(h=d);m=Math.max(c-a,h-l),m=m!==0?32767/m:0}return Rl(r,o,t,a,l,m,0),o}};dl=class s{static area(e){let t=e.length,n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let n=[],i=[],r=[];Pg(e),Ig(n,e);let o=e.length;t.forEach(Pg);for(let l=0;l<t.length;l++)i.push(o),o+=t[l].length,Ig(n,t[l]);let a=jS.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};Ch=class s extends Dn{constructor(e=new Al([new Re(.5,.5),new Re(-.5,.5),new Re(-.5,-.5),new Re(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new _n(i,3)),this.setAttribute("uv",new _n(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,m=t.bevelThickness!==void 0?t.bevelThickness:.2,_=t.bevelSize!==void 0?t.bevelSize:m-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,u=t.extrudePath,T=t.UVGenerator!==void 0?t.UVGenerator:mb,g,v=!1,B,L,D,F;u&&(g=u.getSpacedPoints(h),v=!0,d=!1,B=u.computeFrenetFrames(h,!1),L=new U,D=new U,F=new U),d||(p=0,m=0,_=0,y=0);let A=a.extractPoints(c),b=A.shape,N=A.holes;if(!dl.isClockWise(b)){b=b.reverse();for(let ge=0,Ce=N.length;ge<Ce;ge++){let I=N[ge];dl.isClockWise(I)&&(N[ge]=I.reverse())}}let V=dl.triangulateShape(b,N),J=b;for(let ge=0,Ce=N.length;ge<Ce;ge++){let I=N[ge];b=b.concat(I)}function me(ge,Ce,I){return Ce||console.error("THREE.ExtrudeGeometry: vec does not exist"),ge.clone().addScaledVector(Ce,I)}let te=b.length,Ee=V.length;function ie(ge,Ce,I){let ct,be,Ne,He=ge.x-Ce.x,Et=ge.y-Ce.y,st=I.x-ge.x,C=I.y-ge.y,M=He*He+Et*Et,Y=He*C-Et*st;if(Math.abs(Y)>Number.EPSILON){let re=Math.sqrt(M),de=Math.sqrt(st*st+C*C),oe=Ce.x-Et/re,rt=Ce.y+He/re,We=I.x-C/de,tt=I.y+st/de,Yt=((We-oe)*C-(tt-rt)*st)/(He*C-Et*st);ct=oe+He*Yt-ge.x,be=rt+Et*Yt-ge.y;let we=ct*ct+be*be;if(we<=2)return new Re(ct,be);Ne=Math.sqrt(we/2)}else{let re=!1;He>Number.EPSILON?st>Number.EPSILON&&(re=!0):He<-Number.EPSILON?st<-Number.EPSILON&&(re=!0):Math.sign(Et)===Math.sign(C)&&(re=!0),re?(ct=-Et,be=He,Ne=Math.sqrt(M)):(ct=He,be=Et,Ne=Math.sqrt(M/2))}return new Re(ct/Ne,be/Ne)}let Ve=[];for(let ge=0,Ce=J.length,I=Ce-1,ct=ge+1;ge<Ce;ge++,I++,ct++)I===Ce&&(I=0),ct===Ce&&(ct=0),Ve[ge]=ie(J[ge],J[I],J[ct]);let et=[],xe,ke=Ve.concat();for(let ge=0,Ce=N.length;ge<Ce;ge++){let I=N[ge];xe=[];for(let ct=0,be=I.length,Ne=be-1,He=ct+1;ct<be;ct++,Ne++,He++)Ne===be&&(Ne=0),He===be&&(He=0),xe[ct]=ie(I[ct],I[Ne],I[He]);et.push(xe),ke=ke.concat(xe)}for(let ge=0;ge<p;ge++){let Ce=ge/p,I=m*Math.cos(Ce*Math.PI/2),ct=_*Math.sin(Ce*Math.PI/2)+y;for(let be=0,Ne=J.length;be<Ne;be++){let He=me(J[be],Ve[be],ct);Oe(He.x,He.y,-I)}for(let be=0,Ne=N.length;be<Ne;be++){let He=N[be];xe=et[be];for(let Et=0,st=He.length;Et<st;Et++){let C=me(He[Et],xe[Et],ct);Oe(C.x,C.y,-I)}}}let sn=_+y;for(let ge=0;ge<te;ge++){let Ce=d?me(b[ge],ke[ge],sn):b[ge];v?(D.copy(B.normals[0]).multiplyScalar(Ce.x),L.copy(B.binormals[0]).multiplyScalar(Ce.y),F.copy(g[0]).add(D).add(L),Oe(F.x,F.y,F.z)):Oe(Ce.x,Ce.y,0)}for(let ge=1;ge<=h;ge++)for(let Ce=0;Ce<te;Ce++){let I=d?me(b[Ce],ke[Ce],sn):b[Ce];v?(D.copy(B.normals[ge]).multiplyScalar(I.x),L.copy(B.binormals[ge]).multiplyScalar(I.y),F.copy(g[ge]).add(D).add(L),Oe(F.x,F.y,F.z)):Oe(I.x,I.y,f/h*ge)}for(let ge=p-1;ge>=0;ge--){let Ce=ge/p,I=m*Math.cos(Ce*Math.PI/2),ct=_*Math.sin(Ce*Math.PI/2)+y;for(let be=0,Ne=J.length;be<Ne;be++){let He=me(J[be],Ve[be],ct);Oe(He.x,He.y,f+I)}for(let be=0,Ne=N.length;be<Ne;be++){let He=N[be];xe=et[be];for(let Et=0,st=He.length;Et<st;Et++){let C=me(He[Et],xe[Et],ct);v?Oe(C.x,C.y+g[h-1].y,g[h-1].x+I):Oe(C.x,C.y,f+I)}}}X(),Le();function X(){let ge=i.length/3;if(d){let Ce=0,I=te*Ce;for(let ct=0;ct<Ee;ct++){let be=V[ct];vt(be[2]+I,be[1]+I,be[0]+I)}Ce=h+p*2,I=te*Ce;for(let ct=0;ct<Ee;ct++){let be=V[ct];vt(be[0]+I,be[1]+I,be[2]+I)}}else{for(let Ce=0;Ce<Ee;Ce++){let I=V[Ce];vt(I[2],I[1],I[0])}for(let Ce=0;Ce<Ee;Ce++){let I=V[Ce];vt(I[0]+te*h,I[1]+te*h,I[2]+te*h)}}n.addGroup(ge,i.length/3-ge,0)}function Le(){let ge=i.length/3,Ce=0;it(J,Ce),Ce+=J.length;for(let I=0,ct=N.length;I<ct;I++){let be=N[I];it(be,Ce),Ce+=be.length}n.addGroup(ge,i.length/3-ge,1)}function it(ge,Ce){let I=ge.length;for(;--I>=0;){let ct=I,be=I-1;be<0&&(be=ge.length-1);for(let Ne=0,He=h+p*2;Ne<He;Ne++){let Et=te*Ne,st=te*(Ne+1),C=Ce+ct+Et,M=Ce+be+Et,Y=Ce+be+st,re=Ce+ct+st;At(C,M,Y,re)}}}function Oe(ge,Ce,I){l.push(ge),l.push(Ce),l.push(I)}function vt(ge,Ce,I){Tt(ge),Tt(Ce),Tt(I);let ct=i.length/3,be=T.generateTopUV(n,i,ct-3,ct-2,ct-1);Kt(be[0]),Kt(be[1]),Kt(be[2])}function At(ge,Ce,I,ct){Tt(ge),Tt(Ce),Tt(ct),Tt(Ce),Tt(I),Tt(ct);let be=i.length/3,Ne=T.generateSideWallUV(n,i,be-6,be-3,be-2,be-1);Kt(Ne[0]),Kt(Ne[1]),Kt(Ne[3]),Kt(Ne[1]),Kt(Ne[2]),Kt(Ne[3])}function Tt(ge){i.push(l[ge*3+0]),i.push(l[ge*3+1]),i.push(l[ge*3+2])}function Kt(ge){r.push(ge.x),r.push(ge.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return gb(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new Fd[i.type]().fromJSON(i)),new s(n,e.options)}},mb={generateTopUV:function(s,e,t,n,i){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[i*3],h=e[i*3+1];return[new Re(r,o),new Re(a,l),new Re(c,h)]},generateSideWallUV:function(s,e,t,n,i,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],f=e[n*3+2],d=e[i*3],m=e[i*3+1],_=e[i*3+2],y=e[r*3],p=e[r*3+1],u=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new Re(o,1-l),new Re(c,1-f),new Re(d,1-_),new Re(y,1-u)]:[new Re(a,1-l),new Re(h,1-f),new Re(m,1-_),new Re(p,1-u)]}};xa=class s extends Dn{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new U,d=new U,m=[],_=[],y=[],p=[];for(let u=0;u<=n;u++){let T=[],g=u/n,v=0;u===0&&o===0?v=.5/t:u===n&&l===Math.PI&&(v=-.5/t);for(let B=0;B<=t;B++){let L=B/t;f.x=-e*Math.cos(i+L*r)*Math.sin(o+g*a),f.y=e*Math.cos(o+g*a),f.z=e*Math.sin(i+L*r)*Math.sin(o+g*a),_.push(f.x,f.y,f.z),d.copy(f).normalize(),y.push(d.x,d.y,d.z),p.push(L+v,1-g),T.push(c++)}h.push(T)}for(let u=0;u<n;u++)for(let T=0;T<t;T++){let g=h[u][T+1],v=h[u][T],B=h[u+1][T],L=h[u+1][T+1];(u!==0||o>0)&&m.push(g,v,L),(u!==n-1||l<Math.PI)&&m.push(v,B,L)}this.setIndex(m),this.setAttribute("position",new _n(_,3)),this.setAttribute("normal",new _n(y,3)),this.setAttribute("uv",new _n(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Ph=class extends on{static get type(){return"RawShaderMaterial"}constructor(e){super(e),this.isRawShaderMaterial=!0}},wi=class extends ji{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new ce(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jg,this.normalScale=new Re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fs,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Fi=class extends wi{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Re(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return oi(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ce(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ce(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ce(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};Fr=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},kd=class extends Fr{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:_0,endingEnd:_0}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case v0:r=e,a=2*t-n;break;case y0:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case v0:o=e,l=2*n-t;break;case y0:o=1,l=n+i[1]-i[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,m=this._weightNext,_=(n-t)/(i-t),y=_*_,p=y*_,u=-d*p+2*d*y-d*_,T=(1+d)*p+(-1.5-2*d)*y+(-.5+d)*_+1,g=(-1-m)*p+(1.5+m)*y+.5*_,v=m*p-m*y;for(let B=0;B!==a;++B)r[B]=u*o[h+B]+T*o[c+B]+g*o[l+B]+v*o[f+B];return r}},Hd=class extends Fr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(i-t),f=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*f+o[l+d]*h;return r}},Vd=class extends Fr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},ps=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ih(t,this.TimeBufferType),this.values=ih(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ih(e.times,Array),values:ih(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Vd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Hd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new kd(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case aa:t=this.InterpolantFactoryMethodDiscrete;break;case la:t=this.InterpolantFactoryMethodLinear;break;case Zu:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return aa;case this.InterpolantFactoryMethodLinear:return la;case this.InterpolantFactoryMethodSmooth:return Zu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(i!==void 0&&xb(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Zu,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(i)l=!0;else{let f=a*n,d=f-n,m=f+n;for(let _=0;_!==n;++_){let y=t[f+_];if(y!==t[d+_]||y!==t[m+_]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let f=a*n,d=o*n;for(let m=0;m!==n;++m)t[d+m]=t[f+m]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};ps.prototype.TimeBufferType=Float32Array;ps.prototype.ValueBufferType=Float32Array;ps.prototype.DefaultInterpolation=la;Or=class extends ps{constructor(e,t,n){super(e,t,n)}};Or.prototype.ValueTypeName="bool";Or.prototype.ValueBufferType=Array;Or.prototype.DefaultInterpolation=aa;Or.prototype.InterpolantFactoryMethodLinear=void 0;Or.prototype.InterpolantFactoryMethodSmooth=void 0;Ih=class extends ps{};Ih.prototype.ValueTypeName="color";rr=class extends ps{};rr.prototype.ValueTypeName="number";Gd=class extends Fr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t),c=e*a;for(let h=c+a;c!==h;c+=4)Hi.slerpFlat(r,0,o,c-a,o,c,l);return r}},or=class extends ps{InterpolantFactoryMethodLinear(e){return new Gd(this.times,this.values,this.getValueSize(),e)}};or.prototype.ValueTypeName="quaternion";or.prototype.InterpolantFactoryMethodSmooth=void 0;Br=class extends ps{constructor(e,t,n){super(e,t,n)}};Br.prototype.ValueTypeName="string";Br.prototype.ValueBufferType=Array;Br.prototype.DefaultInterpolation=aa;Br.prototype.InterpolantFactoryMethodLinear=void 0;Br.prototype.InterpolantFactoryMethodSmooth=void 0;ar=class extends ps{};ar.prototype.ValueTypeName="vector";Lh=class{constructor(e="",t=-1,n=[],i=v_){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=cs(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(yb(n[o]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=n.length;r!==o;++r)t.push(ps.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let h=_b(l);l=Lg(l,1,h),c=Lg(c,1,h),!i&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new rr(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],h=c.name.match(r);if(h&&h.length>1){let f=h[1],d=i[f];d||(i[f]=d=[]),d.push(c)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(f,d,m,_,y){if(m.length!==0){let p=[],u=[];cx(m,p,u,_),p.length!==0&&y.push(new f(d,p,u))}},i=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let f=0;f<c.length;f++){let d=c[f].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let m={},_;for(_=0;_<d.length;_++)if(d[_].morphTargets)for(let y=0;y<d[_].morphTargets.length;y++)m[d[_].morphTargets[y]]=-1;for(let y in m){let p=[],u=[];for(let T=0;T!==d[_].morphTargets.length;++T){let g=d[_];p.push(g.time),u.push(g.morphTarget===y?1:0)}i.push(new rr(".morphTargetInfluence["+y+"]",p,u))}l=m.length*o}else{let m=".bones["+t[f].name+"]";n(ar,m+".position",d,"pos",i),n(or,m+".quaternion",d,"rot",i),n(ar,m+".scale",d,"scl",i)}}return i.length===0?null:new this(r,l,i,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};Ir={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},Wd=class{constructor(e,t,n){let i=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=c.length;f<d;f+=2){let m=c[f],_=c[f+1];if(m.global&&(m.lastIndex=0),m.test(h))return _}return null}}},Mb=new Wd,lr=class{constructor(e){this.manager=e!==void 0?e:Mb,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};lr.DEFAULT_MATERIAL_NAME="__DEFAULT";js={},Xd=class extends Error{constructor(e,t){super(e),this.response=t}},Il=class extends lr{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Ir.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(js[e]!==void 0){js[e].push({onLoad:t,onProgress:n,onError:i});return}js[e]=[],js[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream=="undefined"||c.body===void 0||c.body.getReader===void 0)return c;let h=js[e],f=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),m=d?parseInt(d):0,_=m!==0,y=0,p=new ReadableStream({start(u){T();function T(){f.read().then(({done:g,value:v})=>{if(g)u.close();else{y+=v.byteLength;let B=new ProgressEvent("progress",{lengthComputable:_,loaded:y,total:m});for(let L=0,D=h.length;L<D;L++){let F=h[L];F.onProgress&&F.onProgress(B)}u.enqueue(v),T()}},g=>{u.error(g)})}}});return new Response(p)}else throw new Xd(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a===void 0)return c.text();{let f=/charset="?([^;"\s]*)"?/i.exec(a),d=f&&f[1]?f[1].toLowerCase():void 0,m=new TextDecoder(d);return c.arrayBuffer().then(_=>m.decode(_))}}}).then(c=>{Ir.add(e,c);let h=js[e];delete js[e];for(let f=0,d=h.length;f<d;f++){let m=h[f];m.onLoad&&m.onLoad(c)}}).catch(c=>{let h=js[e];if(h===void 0)throw this.manager.itemError(e),c;delete js[e];for(let f=0,d=h.length;f<d;f++){let m=h[f];m.onError&&m.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}},Yd=class extends lr{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Ir.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;let a=gl("img");function l(){h(),Ir.add(e,this),t&&t(this),r.manager.itemEnd(e)}function c(f){h(),i&&i(f),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}},Dh=class extends lr{constructor(e){super(e)}load(e,t,n,i){let r=new Xn,o=new Yd(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},mo=class extends In{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ce(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Uh=class extends mo{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(In.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ce(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Rf=new Bt,Dg=new U,Ug=new U,Ll=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Re(512,512),this.map=null,this.mapPass=null,this.matrix=new Bt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new xl,this._frameExtents=new Re(1,1),this._viewportCount=1,this._viewports=[new dn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Dg.setFromMatrixPosition(e.matrixWorld),t.position.copy(Dg),Ug.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ug),t.updateMatrixWorld(),Rf.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Rf),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Rf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},qd=class extends Ll{constructor(){super(new $n(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=ca*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Nh=class extends mo{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(In.DEFAULT_UP),this.updateMatrix(),this.target=new In,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new qd}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Ng=new Bt,sl=new U,Cf=new U,Zd=class extends Ll{constructor(){super(new $n(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Re(4,2),this._viewportCount=6,this._viewports=[new dn(2,1,1,1),new dn(0,1,1,1),new dn(3,1,1,1),new dn(1,1,1,1),new dn(3,0,1,1),new dn(1,0,1,1)],this._cubeDirections=[new U(1,0,0),new U(-1,0,0),new U(0,0,1),new U(0,0,-1),new U(0,1,0),new U(0,-1,0)],this._cubeUps=[new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,0,1),new U(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),sl.setFromMatrixPosition(e.matrixWorld),n.position.copy(sl),Cf.copy(n.position),Cf.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Cf),n.updateMatrixWorld(),i.makeTranslation(-sl.x,-sl.y,-sl.z),Ng.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ng)}},ms=class extends mo{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Zd}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Kd=class extends Ll{constructor(){super(new Ur(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},cr=class extends mo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(In.DEFAULT_UP),this.updateMatrix(),this.target=new In,this.shadow=new Kd}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Fh=class extends mo{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}},zr=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder!="undefined")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch(n){return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Oh=class extends lr{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap=="undefined"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch=="undefined"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Ir.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{t&&t(c),r.manager.itemEnd(e)}).catch(c=>{i&&i(c)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Ir.add(e,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){i&&i(c),Ir.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});Ir.add(e,l),r.manager.itemStart(e)}},Bh=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Fg(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=Fg();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};dp="\\[\\]\\.:\\/",Sb=new RegExp("["+dp+"]","g"),pp="[^"+dp+"]",bb="[^"+dp.replace("\\.","")+"]",Tb=/((?:WC+[\/:])*)/.source.replace("WC",pp),Eb=/(WCOD+)?/.source.replace("WCOD",bb),wb=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",pp),Ab=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",pp),Rb=new RegExp("^"+Tb+Eb+wb+Ab+"$"),Cb=["material","materials","bones","map"],Jd=class{constructor(e,t,n){let i=n||Cn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Cn=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Sb,"")}static parseTrackName(e){let t=Rb.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Cb.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[i];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Cn.Composite=Jd;Cn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Cn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Cn.prototype.GetterByBindingType=[Cn.prototype._getValue_direct,Cn.prototype._getValue_array,Cn.prototype._getValue_arrayElement,Cn.prototype._getValue_toArray];Cn.prototype.SetterByBindingTypeAndVersioning=[[Cn.prototype._setValue_direct,Cn.prototype._setValue_direct_setNeedsUpdate,Cn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Cn.prototype._setValue_array,Cn.prototype._setValue_array_setNeedsUpdate,Cn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Cn.prototype._setValue_arrayElement,Cn.prototype._setValue_arrayElement_setNeedsUpdate,Cn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Cn.prototype._setValue_fromArray,Cn.prototype._setValue_fromArray_setNeedsUpdate,Cn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];Zb=new Float32Array(1);typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170")});function mp(s,e){if(e===Kg)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===Ul||e===kh){let t=s.getIndex();if(t===null){let o=[],a=s.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);s.setIndex(o),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===Ul)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}var hx=Zi(()=>{Is()});function Ib(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}function Ub(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new wi({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:hs})),s.DefaultMaterial}function xo(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function ur(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Nb(s,e,t){let n=!1,i=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let f=e[c];if(f.POSITION!==void 0&&(n=!0),f.NORMAL!==void 0&&(i=!0),f.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let o=[],a=[],l=[];for(let c=0,h=e.length;c<h;c++){let f=e[c];if(n){let d=f.POSITION!==void 0?t.getDependency("accessor",f.POSITION):s.attributes.position;o.push(d)}if(i){let d=f.NORMAL!==void 0?t.getDependency("accessor",f.NORMAL):s.attributes.normal;a.push(d)}if(r){let d=f.COLOR_0!==void 0?t.getDependency("accessor",f.COLOR_0):s.attributes.color;l.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let h=c[0],f=c[1],d=c[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=f),r&&(s.morphAttributes.color=d),s.morphTargetsRelative=!0,s})}function Fb(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Ob(s){let e,t=s.extensions&&s.extensions[en.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+_p(t.attributes):e=s.indices+":"+_p(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+_p(s.targets[n]);return e}function _p(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function Gp(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Bb(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}function kb(s,e,t){let n=e.attributes,i=new us;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(i.set(new U(l[0],l[1],l[2]),new U(c[0],c[1],c[2])),a.normalized){let h=Gp(va[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new U,l=new U;for(let c=0,h=r.length;c<h;c++){let f=r[c];if(f.POSITION!==void 0){let d=t.json.accessors[f.POSITION],m=d.min,_=d.max;if(m!==void 0&&_!==void 0){if(l.setX(Math.max(Math.abs(m[0]),Math.abs(_[0]))),l.setY(Math.max(Math.abs(m[1]),Math.abs(_[1]))),l.setZ(Math.max(Math.abs(m[2]),Math.abs(_[2]))),d.normalized){let y=Gp(va[d.componentType]);l.multiplyScalar(y)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;let o=new $i;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function px(s,e,t){let n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){s.setAttribute(a,l)})}for(let o in n){let a=Vp[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){let o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return qt.workingColorSpace!==Ai&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${qt.workingColorSpace}" not supported.`),ur(s,e),kb(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?Nb(s,e.targets,t):s})}var Wh,en,vp,yp,Mp,Sp,bp,Tp,Ep,wp,Ap,Rp,Cp,Pp,Ip,Lp,Dp,Up,Np,Fp,mx,Nl,ux,Op,Bp,zp,kp,Xh,Lb,Hp,gs,va,fx,dx,gp,Vp,Hr,Db,xp,zb,Wp,gx=Zi(()=>{Is();hx();Wh=class extends lr{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Sp(t)}),this.register(function(t){return new bp(t)}),this.register(function(t){return new Lp(t)}),this.register(function(t){return new Dp(t)}),this.register(function(t){return new Up(t)}),this.register(function(t){return new Ep(t)}),this.register(function(t){return new wp(t)}),this.register(function(t){return new Ap(t)}),this.register(function(t){return new Rp(t)}),this.register(function(t){return new Mp(t)}),this.register(function(t){return new Cp(t)}),this.register(function(t){return new Tp(t)}),this.register(function(t){return new Ip(t)}),this.register(function(t){return new Pp(t)}),this.register(function(t){return new vp(t)}),this.register(function(t){return new Np(t)}),this.register(function(t){return new Fp(t)})}load(e,t,n,i){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=zr.extractUrlBase(e);o=zr.resolveURL(c,this.path)}else o=zr.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){i?i(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Il(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===mx){try{o[en.KHR_BINARY_GLTF]=new Op(e)}catch(f){i&&i(f);return}r=JSON.parse(o[en.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Wp(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let f=this.pluginCallbacks[h](c);f.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[f.name]=f,o[f.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let f=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(f){case en.KHR_MATERIALS_UNLIT:o[f]=new yp;break;case en.KHR_DRACO_MESH_COMPRESSION:o[f]=new Bp(r,this.dracoLoader);break;case en.KHR_TEXTURE_TRANSFORM:o[f]=new zp;break;case en.KHR_MESH_QUANTIZATION:o[f]=new kp;break;default:d.indexOf(f)>=0&&a[f]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+f+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};en={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},vp=class{constructor(e){this.parser=e,this.name=en.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new ce(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],Ai);let f=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new cr(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new ms(h),c.distance=f;break;case"spot":c=new Nh(h),c.distance=f,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,ur(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},yp=class{constructor(){this.name=en.KHR_MATERIALS_UNLIT}getMaterialType(){return Ni}extendParams(e,t,n){let i=[];e.color=new ce(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Ai),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,Fn))}return Promise.all(i)}},Mp=class{constructor(e){this.parser=e,this.name=en.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},Sp=class{constructor(e){this.parser=e,this.name=en.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Fi}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Re(a,a)}return Promise.all(r)}},bp=class{constructor(e){this.parser=e,this.name=en.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Fi}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},Tp=class{constructor(e){this.parser=e,this.name=en.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Fi}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},Ep=class{constructor(e){this.parser=e,this.name=en.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Fi}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new ce(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Ai)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Fn)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},wp=class{constructor(e){this.parser=e,this.name=en.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Fi}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},Ap=class{constructor(e){this.parser=e,this.name=en.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Fi}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new ce().setRGB(a[0],a[1],a[2],Ai),Promise.all(r)}},Rp=class{constructor(e){this.parser=e,this.name=en.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Fi}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Cp=class{constructor(e){this.parser=e,this.name=en.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Fi}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new ce().setRGB(a[0],a[1],a[2],Ai),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,Fn)),Promise.all(r)}},Pp=class{constructor(e){this.parser=e,this.name=en.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Fi}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},Ip=class{constructor(e){this.parser=e,this.name=en.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Fi}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},Lp=class{constructor(e){this.parser=e,this.name=en.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Dp=class{constructor(e){this.parser=e,this.name=en.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Up=class{constructor(e){this.parser=e,this.name=en.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Np=class{constructor(e){this.name=en.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=i.byteOffset||0,c=i.byteLength||0,h=i.count,f=i.byteStride,d=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,f,d,i.mode,i.filter).then(function(m){return m.buffer}):o.ready.then(function(){let m=new ArrayBuffer(h*f);return o.decodeGltfBuffer(new Uint8Array(m),h,f,d,i.mode,i.filter),m})})}else return null}},Fp=class{constructor(e){this.name=en.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==gs.TRIANGLES&&c.mode!==gs.TRIANGLE_STRIP&&c.mode!==gs.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let h=c.pop(),f=h.isGroup?h.children:[h],d=c[0].count,m=[];for(let _ of f){let y=new Bt,p=new U,u=new Hi,T=new U(1,1,1),g=new Qi(_.geometry,_.material,d);for(let v=0;v<d;v++)l.TRANSLATION&&p.fromBufferAttribute(l.TRANSLATION,v),l.ROTATION&&u.fromBufferAttribute(l.ROTATION,v),l.SCALE&&T.fromBufferAttribute(l.SCALE,v),g.setMatrixAt(v,y.compose(p,u,T));for(let v in l)if(v==="_COLOR_0"){let B=l[v];g.instanceColor=new fo(B.array,B.itemSize,B.normalized)}else v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"&&_.geometry.setAttribute(v,l[v]);In.prototype.copy.call(g,_),this.parser.assignFinalMaterial(g),m.push(g)}return h.isGroup?(h.clear(),h.add(...m),h):m[0]}))}},mx="glTF",Nl=12,ux={JSON:1313821514,BIN:5130562},Op=class{constructor(e){this.name=en.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Nl),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==mx)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-Nl,r=new DataView(e,Nl),o=0;for(;o<i;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===ux.JSON){let c=new Uint8Array(e,Nl+o,a);this.content=n.decode(c)}else if(l===ux.BIN){let c=Nl+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Bp=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=en.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let h in o){let f=Vp[h]||h.toLowerCase();a[f]=o[h]}for(let h in e.attributes){let f=Vp[h]||h.toLowerCase();if(o[h]!==void 0){let d=n.accessors[e.attributes[h]],m=va[d.componentType];c[f]=m.name,l[f]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(f,d){i.decodeDracoFile(h,function(m){for(let _ in m.attributes){let y=m.attributes[_],p=l[_];p!==void 0&&(y.normalized=p)}f(m)},a,c,Ai,d)})})}},zp=class{constructor(){this.name=en.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},kp=class{constructor(){this.name=en.KHR_MESH_QUANTIZATION}},Xh=class extends Fr{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=i-t,f=(n-t)/h,d=f*f,m=d*f,_=e*c,y=_-c,p=-2*m+3*d,u=m-d,T=1-p,g=u-d+f;for(let v=0;v!==a;v++){let B=o[y+v+a],L=o[y+v+l]*h,D=o[_+v+a],F=o[_+v]*h;r[v]=T*B+g*L+p*D+u*F}return r}},Lb=new Hi,Hp=class extends Xh{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return Lb.fromArray(r).normalize().toArray(r),r}},gs={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},va={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},fx={9728:Ti,9729:ai,9984:np,9985:al,9986:Ko,9987:ki},dx={33071:As,33648:pl,10497:Cs},gp={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Vp={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Hr={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Db={CUBICSPLINE:void 0,LINEAR:la,STEP:aa},xp={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};zb=new Bt,Wp=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Ib,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator!="undefined"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap=="undefined"||n&&i<17||r&&o<98?this.textureLoader=new Dh(this.options.manager):this.textureLoader=new Oh(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Il(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return xo(r,a,i),ur(a,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let o=t[i].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,h]of o.children.entries())r(h,a.children[c])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[en.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,o){n.load(zr.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let o=gp[i.type],a=va[i.componentType],l=i.normalized===!0,c=new a(i.count*o);return Promise.resolve(new Zt(c,o,l))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=gp[i.type],c=va[i.componentType],h=c.BYTES_PER_ELEMENT,f=h*l,d=i.byteOffset||0,m=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,_=i.normalized===!0,y,p;if(m&&m!==f){let u=Math.floor(d/m),T="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+u+":"+i.count,g=t.cache.get(T);g||(y=new c(a,u*m,i.count*m/h),g=new vl(y,m/h),t.cache.add(T,g)),p=new yl(g,l,d%m/h,_)}else a===null?y=new c(i.count*l):y=new c(a,d,i.count*l),p=new Zt(y,l,_);if(i.sparse!==void 0){let u=gp.SCALAR,T=va[i.sparse.indices.componentType],g=i.sparse.indices.byteOffset||0,v=i.sparse.values.byteOffset||0,B=new T(o[1],g,i.sparse.count*u),L=new c(o[2],v,i.sparse.count*l);a!==null&&(p=new Zt(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let D=0,F=B.length;D<F;D++){let A=B[D];if(p.setX(A,L[D*l]),l>=2&&p.setY(A,L[D*l+1]),l>=3&&p.setZ(A,L[D*l+2]),l>=4&&p.setW(A,L[D*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}p.normalized=_}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let i=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let d=(r.samplers||{})[o.sampler]||{};return h.magFilter=fx[d.magFilter]||ai,h.minFilter=fx[d.minFilter]||ki,h.wrapS=dx[d.wrapS]||Cs,h.wrapT=dx[d.wrapT]||Cs,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Ti&&h.minFilter!==ai,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());let o=i.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(f){c=!0;let d=new Blob([f],{type:o.mimeType});return l=a.createObjectURL(d),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(f){return new Promise(function(d,m){let _=d;t.isImageBitmapLoader===!0&&(_=function(y){let p=new Xn(y);p.needsUpdate=!0,d(p)}),t.load(zr.resolveURL(f,r.path),_,void 0,m)})}).then(function(f){return c===!0&&a.revokeObjectURL(l),ur(f,o),f.userData.mimeType=o.mimeType||Bb(o.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),f});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[en.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[en.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[en.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new bl,ji.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Sl,ji.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return wi}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[en.KHR_MATERIALS_UNLIT]){let f=i[en.KHR_MATERIALS_UNLIT];o=f.getMaterialType(),c.push(f.extendParams(a,r,t))}else{let f=r.pbrMetallicRoughness||{};if(a.color=new ce(1,1,1),a.opacity=1,Array.isArray(f.baseColorFactor)){let d=f.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],Ai),a.opacity=d[3]}f.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",f.baseColorTexture,Fn)),a.metalness=f.metallicFactor!==void 0?f.metallicFactor:1,a.roughness=f.roughnessFactor!==void 0?f.roughnessFactor:1,f.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",f.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",f.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=bi);let h=r.alphaMode||xp.OPAQUE;if(h===xp.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===xp.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Ni&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Re(1,1),r.normalTexture.scale!==void 0)){let f=r.normalTexture.scale;a.normalScale.set(f,f)}if(r.occlusionTexture!==void 0&&o!==Ni&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Ni){let f=r.emissiveFactor;a.emissive=new ce().setRGB(f[0],f[1],f[2],Ai)}return r.emissiveTexture!==void 0&&o!==Ni&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Fn)),Promise.all(c).then(function(){let f=new o(a);return r.name&&(f.name=r.name),ur(f,r),t.associations.set(f,{materials:e}),r.extensions&&xo(i,f,r),f})}createUniqueName(e){let t=Cn.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[en.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return px(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],h=Ob(c),f=i[h];if(f)o.push(f.promise);else{let d;c.extensions&&c.extensions[en.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=px(new Dn,c,t),i[h]={primitive:c,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let h=o[l].material===void 0?Ub(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],f=[];for(let m=0,_=h.length;m<_;m++){let y=h[m],p=o[m],u,T=c[m];if(p.mode===gs.TRIANGLES||p.mode===gs.TRIANGLE_STRIP||p.mode===gs.TRIANGLE_FAN||p.mode===void 0)u=r.isSkinnedMesh===!0?new vh(y,T):new Vt(y,T),u.isSkinnedMesh===!0&&u.normalizeSkinWeights(),p.mode===gs.TRIANGLE_STRIP?u.geometry=mp(u.geometry,kh):p.mode===gs.TRIANGLE_FAN&&(u.geometry=mp(u.geometry,Ul));else if(p.mode===gs.LINES)u=new bh(y,T);else if(p.mode===gs.LINE_STRIP)u=new pa(y,T);else if(p.mode===gs.LINE_LOOP)u=new Th(y,T);else if(p.mode===gs.POINTS)u=new Nr(y,T);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(u.geometry.morphAttributes).length>0&&Fb(u,r),u.name=t.createUniqueName(r.name||"mesh_"+e),ur(u,r),p.extensions&&xo(i,u,p),t.assignFinalMaterial(u),f.push(u)}for(let m=0,_=f.length;m<_;m++)t.associations.set(f[m],{meshes:e,primitives:m});if(f.length===1)return r.extensions&&xo(i,f[0],r),f[0];let d=new Tn;r.extensions&&xo(i,d,r),t.associations.set(d,{meshes:e});for(let m=0,_=f.length;m<_;m++)d.add(f[m]);return d})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new $n(go.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Ur(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),ur(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),o=i,a=[],l=[];for(let c=0,h=o.length;c<h;c++){let f=o[c];if(f){a.push(f);let d=new Bt;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new yh(a,l)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],l=[],c=[],h=[];for(let f=0,d=i.channels.length;f<d;f++){let m=i.channels[f],_=i.samplers[m.sampler],y=m.target,p=y.node,u=i.parameters!==void 0?i.parameters[_.input]:_.input,T=i.parameters!==void 0?i.parameters[_.output]:_.output;y.node!==void 0&&(o.push(this.getDependency("node",p)),a.push(this.getDependency("accessor",u)),l.push(this.getDependency("accessor",T)),c.push(_),h.push(y))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(f){let d=f[0],m=f[1],_=f[2],y=f[3],p=f[4],u=[];for(let T=0,g=d.length;T<g;T++){let v=d[T],B=m[T],L=_[T],D=y[T],F=p[T];if(v===void 0)continue;v.updateMatrix&&v.updateMatrix();let A=n._createAnimationTracks(v,B,L,D,F);if(A)for(let b=0;b<A.length;b++)u.push(A[b])}return new Lh(r,void 0,u)})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=i.weights.length;l<c;l++)a.morphTargetInfluences[l]=i.weights[l]}),o})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));let l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let h=c[0],f=c[1],d=c[2];d!==null&&h.traverse(function(m){m.isSkinnedMesh&&m.bind(d,zb)});for(let m=0,_=f.length;m<_;m++)h.add(f[m]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(c){return i._getNodeRef(i.cameraCache,r.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let h;if(r.isBone===!0?h=new Ml:c.length>1?h=new Tn:c.length===1?h=c[0]:h=new In,h!==c[0])for(let f=0,d=c.length;f<d;f++)h.add(c[f]);if(r.name&&(h.userData.name=r.name,h.name=o),ur(h,r),r.extensions&&xo(n,h,r),r.matrix!==void 0){let f=new Bt;f.fromArray(r.matrix),h.applyMatrix4(f)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return i.associations.has(h)||i.associations.set(h,{}),i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new Tn;n.name&&(r.name=i.createUniqueName(n.name)),ur(r,n),n.extensions&&xo(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(i.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,f=l.length;h<f;h++)r.add(l[h]);let c=h=>{let f=new Map;for(let[d,m]of i.associations)(d instanceof ji||d instanceof Xn)&&f.set(d,m);return h.traverse(d=>{let m=i.associations.get(d);m!=null&&f.set(d,m)}),f};return i.associations=c(r),r})}_createAnimationTracks(e,t,n,i,r){let o=[],a=e.name?e.name:e.uuid,l=[];Hr[r.path]===Hr.weights?e.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(a);let c;switch(Hr[r.path]){case Hr.weights:c=rr;break;case Hr.rotation:c=or;break;case Hr.position:case Hr.scale:c=ar;break;default:n.itemSize===1?c=rr:c=ar;break}let h=i.interpolation!==void 0?Db[i.interpolation]:la,f=this._getArrayFromAccessor(n);for(let d=0,m=l.length;d<m;d++){let _=new c(l[d]+"."+Hr[r.path],t.array,f,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(_),o.push(_)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Gp(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof or?Hp:Xh;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}});var Yh,Xp=Zi(()=>{Yh={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`}});var es,Hb,Yp,Vb,Vr,ya=Zi(()=>{Is();es=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Hb=new Ur(-1,1,1,-1,0,1),Yp=class extends Dn{constructor(){super(),this.setAttribute("position",new _n([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new _n([0,2,0,0,2,0],2))}},Vb=new Yp,Vr=class{constructor(e){this._mesh=new Vt(Vb,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Hb)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}});var qh,xx=Zi(()=>{Is();ya();qh=class extends es{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof on?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=kr.clone(e.uniforms),this.material=new on({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Vr(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}});var Fl,Zh,qp=Zi(()=>{ya();Fl=class extends es{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let i=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),r.buffers.stencil.setFunc(i.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(i.EQUAL,1,4294967295),r.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),r.buffers.stencil.setLocked(!0)}},Zh=class extends es{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}});var Kh,_x=Zi(()=>{Is();Xp();xx();qp();qp();Kh=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new Re);this._width=n.width,this._height=n.height,t=new Ui(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Ps}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new qh(Yh),this.copyPass.material.blending=zs,this.clock=new Bh}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let i=0,r=this.passes.length;i<r;i++){let o=this.passes[i];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Fl!==void 0&&(o instanceof Fl?n=!0:o instanceof Zh&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Re);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,i)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}});var Jh,vx=Zi(()=>{Is();ya();Jh=class extends es{constructor(e,t,n=null,i=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new ce}render(e,t,n){let i=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=i}}});var yx,Mx=Zi(()=>{Is();yx={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ce(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`}});var Ma,Sx=Zi(()=>{Is();ya();Xp();Mx();Ma=class s extends es{constructor(e,t,n,i){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=i,this.resolution=e!==void 0?new Re(e.x,e.y):new Re(256,256),this.clearColor=new ce(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Ui(r,o,{type:Ps}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let f=0;f<this.nMips;f++){let d=new Ui(r,o,{type:Ps});d.texture.name="UnrealBloomPass.h"+f,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let m=new Ui(r,o,{type:Ps});m.texture.name="UnrealBloomPass.v"+f,m.texture.generateMipmaps=!1,this.renderTargetsVertical.push(m),r=Math.round(r/2),o=Math.round(o/2)}let a=yx;this.highPassUniforms=kr.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new on({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let f=0;f<this.nMips;f++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[f])),this.separableBlurMaterials[f].uniforms.invSize.value=new Re(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=Yh;this.copyUniforms=kr.clone(h.uniforms),this.blendMaterial=new on({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Ei,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new ce,this.oldClearAlpha=1,this.basic=new Ni,this.fsQuad=new Vr(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),i=Math.round(t/2);this.renderTargetBright.setSize(n,i);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,i),this.renderTargetsVertical[r].setSize(n,i),this.separableBlurMaterials[r].uniforms.invSize.value=new Re(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(e,t,n,i,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=o}getSeperableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new on({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new Re(.5,.5)},direction:{value:new Re(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(e){return new on({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}};Ma.BlurDirectionX=new Re(1,0);Ma.BlurDirectionY=new Re(0,1)});var bx,Tx=Zi(()=>{bx={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`
	
		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`}});var $h,Ex=Zi(()=>{Is();ya();Tx();$h=class extends es{constructor(){super();let e=bx;this.uniforms=kr.clone(e.uniforms),this.material=new Ph({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new Vr(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},qt.getTransfer(this._outputColorSpace)===xn&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===$d?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===jd?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Qd?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Dl?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===ep?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===tp&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}});var Gb=qx(()=>{Is();gx();_x();vx();Sx();Ex();(async function(){"use strict";let s=window.__BLENDER_ASSETS__||null,e=window.__BLENDER_ASSET_URLS__||null,t=window.__BLENDER_PACK_URLS__||null,n={},i=()=>new Promise(c=>requestAnimationFrame(c)),r=document.getElementById("stage");window.__XMAS_LOADING__=!0;function o(c,h){try{let f=document.getElementById("boot-bar"),d=document.getElementById("boot-pct");f&&(f.style.width=Math.min(100,Math.max(4,Math.round(c)))+"%"),d&&(d.textContent=h||Math.round(c)+"%")}catch(f){}}function a(){try{let c=document.getElementById("boot-loader");c&&!c.dataset.hidden&&(c.dataset.hidden="1",c.style.opacity="0",c.style.pointerEvents="none",setTimeout(()=>{c.parentNode&&c.parentNode.removeChild(c)},480))}catch(c){}}o(8);function l(){a(),typeof window.__START_ES5_FALLBACK__=="function"&&window.__START_ES5_FALLBACK__()}try{let _=function(x){return f?new wi({color:x.color,metalness:x.metalness!==void 0?Math.min(x.metalness,.85):.15,roughness:x.roughness!==void 0?x.roughness:.3,emissive:x.emissive||new ce(0),emissiveIntensity:x.emissiveIntensity!==void 0?x.emissiveIntensity:0,flatShading:!!x.flatShading}):new Fi(x)},p=function(){return y=y*1664525+1013904223>>>0,y/4294967296},u=function(x,R){return x+(R-x)*p()},T=function(x,R,S){return x<R?R:x>S?S:x},g=function(x,R,S){return x+(R-x)*S},v=function(x,R,S){let P=T((S-x)/(R-x),0,1);return P*P*(3-2*P)},B=function(x){return 1-Math.pow(1-T(x,0,1),3)},L=function(x){return x=T(x,0,1),x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2},me=function(x){try{let R=x.getExtension("EXT_color_buffer_float"),S=x.getExtension("EXT_color_buffer_half_float");if(!R&&!S)return!1;let P=x.createFramebuffer(),k=x.createTexture();x.bindTexture(x.TEXTURE_2D,k),x.texParameteri(x.TEXTURE_2D,x.TEXTURE_MIN_FILTER,x.LINEAR),x.texParameteri(x.TEXTURE_2D,x.TEXTURE_MAG_FILTER,x.LINEAR),x.texImage2D(x.TEXTURE_2D,0,x.RGBA16F||x.RGBA,4,4,0,x.RGBA,x.HALF_FLOAT||5131,null),x.bindFramebuffer(x.FRAMEBUFFER,P),x.framebufferTexture2D(x.FRAMEBUFFER,x.COLOR_ATTACHMENT0,x.TEXTURE_2D,k,0);let w=x.checkFramebufferStatus(x.FRAMEBUFFER);return x.bindFramebuffer(x.FRAMEBUFFER,null),x.bindTexture(x.TEXTURE_2D,null),x.deleteFramebuffer(P),x.deleteTexture(k),w===x.FRAMEBUFFER_COMPLETE}catch(R){return!1}},sn=function(x,R){let S=x/Math.max(R,1),P=S<.85?46:S<1.15?44:41,k=Math.tan(go.degToRad(P)*.5),w=k*S,q=T(Math.max(1.94/k,1.52/w),4.8,10.2),$=.08,G=T(Math.max(5.1/k,3.65/w),12.6,23),ue=S<.85?.16:.12;return{fov:P,aspect:S,giftDist:q,giftLookY:$,treeDist:G,treeLookY:ue}},Le=function(x){let R=new fa(x);R.compileEquirectangularShader();let S=new _l;S.background=new ce(329484);let P=[{pos:[6,8,6],rot:[-.6,.7,0],size:[4.2,7.5],col:16777215,intensity:3.2},{pos:[-7,5,4],rot:[-.3,-1,0],size:[3.6,6.5],col:13692159,intensity:2.2},{pos:[0,10,-5],rot:[1.1,0,0],size:[6.5,3.8],col:16770292,intensity:2.2},{pos:[5,-3,-6],rot:[.3,2.3,0],size:[4.2,3.2],col:16754898,intensity:1.5},{pos:[-5,-2,-5],rot:[.3,-2.3,0],size:[4.2,3.2],col:10933503,intensity:1.4}];for(let w of P){let q=new Vt(new Vi(w.size[0],w.size[1]),new Ni({color:new ce(w.col).multiplyScalar(w.intensity),side:bi}));q.position.set(...w.pos),q.rotation.set(...w.rot),S.add(q)}let k=R.fromScene(S,.02);return R.dispose(),k.texture},C=function(){st++,t||o(12+st/Et*80)},M=function(x){let R=atob(x),S=R.length,P=new Uint8Array(S);for(let k=0;k<S;k++)P[k]=R.charCodeAt(k);return P.buffer},oe=function(x){let R=document.createElement("canvas");R.width=R.height=128;let S=R.getContext("2d");if(S.clearRect(0,0,128,128),S.translate(64,64),x){let k=S.createLinearGradient(0,-48,0,48);k.addColorStop(0,"#fff2f9"),k.addColorStop(.5,"#ff7ab8"),k.addColorStop(1,"#c82868"),S.fillStyle=k,S.beginPath(),S.moveTo(0,-50),S.quadraticCurveTo(32,-8,0,48),S.quadraticCurveTo(-32,-8,0,-50),S.fill()}else{S.strokeStyle="#eef8ff",S.lineCap="round";for(let k=0;k<6;k++)S.save(),S.rotate(k*Math.PI/3),S.lineWidth=4,S.beginPath(),S.moveTo(0,0),S.lineTo(0,-52),S.stroke(),S.lineWidth=2.6,S.beginPath(),S.moveTo(0,-24),S.lineTo(-14,-36),S.moveTo(0,-24),S.lineTo(14,-36),S.moveTo(0,-38),S.lineTo(-10,-47),S.moveTo(0,-38),S.lineTo(10,-47),S.stroke(),S.restore()}let P=new ma(R);return P.colorSpace=Fn,P},rt=function(x,R="image/png",S=!0,P=!1){return new Promise(k=>{let w=x.includes("leaf"),q=()=>{P&&C(),k(oe(w))},$=n[x],G=!!($&&$.buf),ue=!G&&!(s&&s[x])&&!!(e&&e[x]),Q=null,W="";if(s&&s[x])W="data:"+R+";base64,"+s[x];else if(G)Q=URL.createObjectURL(new Blob([$.buf],{type:$.mime||R})),W=Q;else if(ue)W=e[x];else{q();return}let $e=0;function Be(){if(Q){try{URL.revokeObjectURL(Q)}catch(Ae){}Q=null}}function Je(){try{let Ae=new Image,Me=!1,lt=setTimeout(()=>{Me||(Me=!0,ue&&$e<2?($e++,Je()):(Be(),q()))},ue?16e3:4e3);Ae.onload=()=>{if(Me)return;Me=!0,clearTimeout(lt);let ft=new Xn(Ae);ft.colorSpace=S?Fn:Bs,ft.generateMipmaps=!0,ft.minFilter=ki,ft.magFilter=ai,ft.anisotropy=et,ft.needsUpdate=!0,Be(),P&&C(),k(ft)},Ae.onerror=()=>{Me||(Me=!0,clearTimeout(lt),ue&&$e<2?($e++,setTimeout(Je,350*$e)):(Be(),q()))},Ae.src=ue&&$e>0?W+(W.includes("?")?"&r=":"?r=")+$e:W}catch(Ae){Be(),q()}}Je()})},We=function(x){let R=null;return x.traverse(S=>{if(!R&&S.isMesh&&S.geometry){S.updateWorldMatrix(!0,!1);let P=S.geometry.clone();P.applyMatrix4(S.matrixWorld),R=P}}),R},tt=function(x,R){let S=null;return x.traverse(P=>{if(!S&&P.isMesh&&P.geometry&&((P.name||"").includes(R)||(P.material&&P.material.name||"").includes(R))){P.updateWorldMatrix(!0,!1);let k=P.geometry.clone();k.applyMatrix4(P.matrixWorld),S=k}}),S},Yt=function(x){let R=[];return x.traverse(S=>{if(S.isMesh&&S.geometry){S.updateWorldMatrix(!0,!1);let P=S.geometry.clone();P.applyMatrix4(S.matrixWorld),R.push({name:S.name||"",geo:P})}}),R.sort((S,P)=>S.name.localeCompare(P.name)),R},Ye=function(x,R,S=1,P=1){let k=new ma(x);return k.wrapS=Cs,k.wrapT=Cs,k.repeat.set(S,P),k.anisotropy=et,k.generateMipmaps=!0,k.minFilter=ki,k.magFilter=ai,R&&(k.colorSpace=Fn),k.needsUpdate=!0,k},je=function(){let x=d?256:512,R=document.createElement("canvas");R.width=R.height=x;let S=document.createElement("canvas");S.width=S.height=x;let P=document.createElement("canvas");P.width=P.height=x;let k=R.getContext("2d"),w=S.getContext("2d"),q=P.getContext("2d"),$=k.createLinearGradient(0,x,0,0);$.addColorStop(0,"#c8d6e4"),$.addColorStop(.45,"#e6eef7"),$.addColorStop(.82,"#f7fbff"),$.addColorStop(1,"#ffffff"),k.fillStyle=$,k.fillRect(0,0,x,x),w.fillStyle="#808080",w.fillRect(0,0,x,x);let G=q.createLinearGradient(0,x,0,0);G.addColorStop(0,"#5a5a5a"),G.addColorStop(.65,"#3a3a3a"),G.addColorStop(1,"#181818"),q.fillStyle=G,q.fillRect(0,0,x,x);for(let $e=0;$e<x;$e+=2){let Be=$e/x,Je=Math.sin(Be*Math.PI*18)*.5+.5,Ae=Math.exp(-Math.pow((Be-.5)*6,2)),Me=Math.round(95+Je*75+Ae*65);w.fillStyle=`rgb(${Me},${Me},${Me})`,w.fillRect($e,0,2,x);let lt=Math.round(230+Je*16+Ae*9);k.fillStyle=`rgba(${lt},${lt},255,0.22)`,k.fillRect($e,0,2,x)}let ue=13371,Q=()=>(ue=ue*16807%2147483647,(ue-1)/2147483646),W=d?1600:6500;for(let $e=0;$e<W;$e++){let Be=Q()*x,Je=Math.pow(Q(),1.35)*x,Ae=1-Je/x,Me=1+Q()*(2.6+Ae*2.8),lt=Math.round(170+Q()*85);w.fillStyle=`rgba(${lt},${lt},${lt},${.35+Ae*.55})`,w.fillRect(Be,Je,Me*.75,Me*1.45),Q()<.42+Ae*.45&&(k.fillStyle=`rgba(255,255,255,${.25+Ae*.5})`,k.fillRect(Be,Je,Me*.8,Me*1.2),q.fillStyle=`rgba(18,18,18,${.45+Ae*.4})`,q.fillRect(Be,Je,Me,Me))}return{map:Ye(R,!0,1,1),bumpMap:Ye(S,!1,1,1),roughnessMap:Ye(P,!1,1,1)}},Ft=function(){let x=d?128:256,R=document.createElement("canvas");R.width=R.height=x;let S=document.createElement("canvas");S.width=S.height=x;let P=R.getContext("2d"),k=S.getContext("2d"),w=P.createImageData(x,x),q=k.createImageData(x,x);for(let $=0;$<x;$++)for(let G=0;G<x;G++){let ue=Math.sin((G+$)*.785)*.5+.5,Q=Math.sin(G*1.57)*.25+Math.sin($*1.57)*.25+.5,W=Math.round(92+ue*96+Q*42),$e=Math.round(42+(1-ue)*58),Be=($*x+G)*4;w.data[Be]=w.data[Be+1]=w.data[Be+2]=W,w.data[Be+3]=255,q.data[Be]=q.data[Be+1]=q.data[Be+2]=$e,q.data[Be+3]=255}return P.putImageData(w,0,0),k.putImageData(q,0,0),{bumpMap:Ye(R,!1,8,8),roughnessMap:Ye(S,!1,8,8)}},Ln=function(){let x=d?1024:2048,R=d?256:512,S=R*.5,P=R/512,k=4*17.5/(2*Math.PI*29),w=document.createElement("canvas");w.width=x,w.height=R;let q=w.getContext("2d");q.clearRect(0,0,x,R);let $=Qe=>{let ht=Math.sin(Qe*127.1+31.7)*43758.5453;return ht-Math.floor(ht)},G=(Qe,ht)=>{let bt=Math.floor(Qe),De=Qe-bt,Se=De*De*(3-2*De),fe=(bt%ht+ht)%ht,pe=(fe+1)%ht;return g($(fe),$(pe),Se)},ue=(Qe,ht)=>{let bt=0,De=.56,Se=1;for(let fe=0;fe<5;fe++){let pe=1-Math.abs(G(Qe*Se,ht*Se)*2-1);bt+=pe*pe*De,Se*=2,De*=.48}return bt},Q=document.createElement("canvas");Q.width=x,Q.height=S;let W=Q.getContext("2d"),$e=[];for(let Qe=0;Qe<=x;Qe+=2){let ht=Qe/x,bt=(.14+.34*ue(ht*9+1.4,9))*S;$e.push([Qe,S-bt])}W.save(),W.beginPath(),W.moveTo(0,S);for(let Qe of $e)W.lineTo(Qe[0],Qe[1]);W.lineTo(x,S),W.closePath();let Be=W.createLinearGradient(0,S*.42,0,S);Be.addColorStop(0,"rgba(66, 98, 138, 0.78)"),Be.addColorStop(.24,"rgba(38, 66, 106, 0.86)"),Be.addColorStop(.65,"rgba(20, 40, 72, 0.92)"),Be.addColorStop(1,"rgba(13, 28, 52, 0.95)"),W.fillStyle=Be,W.fill(),W.clip();for(let Qe=0;Qe<28;Qe++){let ht=(Qe+.5)/28*x+($(Qe*7.3)-.5)*42,bt=T(Math.round(ht/2),0,$e.length-1),De=$e[bt][1],Se=18+$(Qe*3.1)*26,fe=16+$(Qe*5.9)*26,pe=W.createLinearGradient(ht,De,ht+Se*.3,De+fe);pe.addColorStop(0,"rgba(148, 184, 218, 0.34)"),pe.addColorStop(.55,"rgba(104, 144, 186, 0.14)"),pe.addColorStop(1,"rgba(40, 68, 108, 0.0)"),W.fillStyle=pe,W.beginPath(),W.moveTo(ht-Se*.45,De+fe*.95),W.lineTo(ht,De-2),W.lineTo(ht+Se*.55,De+fe*.82),W.closePath(),W.fill()}W.restore();let Je=W.createLinearGradient(0,S*.68,0,S);Je.addColorStop(0,"rgba(46, 76, 114, 0.0)"),Je.addColorStop(.6,"rgba(44, 72, 110, 0.16)"),Je.addColorStop(1,"rgba(26, 48, 82, 0.24)"),W.fillStyle=Je,W.fillRect(0,S*.68,x,S*.32);let Ae=W.createLinearGradient(0,S*.72,0,S);Ae.addColorStop(0,"rgba(18, 36, 66, 0.92)"),Ae.addColorStop(1,"rgba(10, 22, 44, 0.96)"),W.fillStyle=Ae,W.beginPath(),W.moveTo(0,S);for(let Qe=0;Qe<=x;Qe+=4){let ht=Qe/x,bt=(.07+.16*ue(ht*13+5.7,13))*S;W.lineTo(Qe,S-bt)}W.lineTo(x,S),W.closePath(),W.fill(),W.fillStyle="rgba(7, 16, 33, 0.98)",W.beginPath(),W.moveTo(0,S);for(let Qe=0;Qe<=x;Qe+=2){let ht=Qe/x,bt=.028+.044*G(ht*16+3.1,16),De=Math.pow(Math.max(0,G(ht*160+3.1,160)*.62+G(ht*320+11.3,320)*.38),1.4),Se=(bt+De*.1)*S;W.lineTo(Qe,S-Se)}W.lineTo(x,S),W.closePath(),W.fill();let Me=[],lt=(Qe,ht,bt)=>{let De=(Qe%1+1)%1*x,Se=(13.5+6.5*$(bt+1.7))*ht*P,fe=Se*(1.08+.34*$(bt+4.3))*k,pe=Se*(.68+.2*$(bt+8.1)),ve=S-(1.5+$(bt+2.9)*3.5)*P;Me.push({cx:De,cw:fe,ch:Se,baseY:ve}),W.save(),W.translate(De,ve-Se*.45),W.scale(k,1);let ze=Se*2.4,nt=W.createRadialGradient(0,0,1.5,0,0,ze);nt.addColorStop(0,"rgba(255, 206, 108, 0.62)"),nt.addColorStop(.45,"rgba(255, 174, 72, 0.22)"),nt.addColorStop(1,"rgba(255, 154, 58, 0.0)"),W.fillStyle=nt,W.beginPath(),W.arc(0,0,ze,0,Math.PI*2),W.fill(),W.restore();let Fe=Math.max(1.2,fe*.16),xt=De+($(bt+9.2)>.5?1:-1)*fe*.24;W.fillStyle="#241718",W.fillRect(xt-Fe*.5,ve-Se-pe*.92,Fe,pe*.58),W.fillStyle="#1f1417",W.fillRect(De-fe*.5,ve-Se,fe,Se+2),W.beginPath(),W.moveTo(De-fe*.68,ve-Se+1),W.lineTo(De,ve-Se-pe),W.lineTo(De+fe*.68,ve-Se+1),W.closePath(),W.fill(),W.strokeStyle="rgba(218, 234, 248, 0.88)",W.lineWidth=2,W.lineCap="round",W.lineJoin="round",W.beginPath(),W.moveTo(De-fe*.68,ve-Se+.5),W.lineTo(De,ve-Se-pe-.6),W.lineTo(De+fe*.68,ve-Se+.5),W.stroke(),W.fillStyle="#fff1be";let Lt=Math.max(1.8,fe*.2),zt=Math.max(3.6,Se*.34);W.fillRect(De-fe*.3,ve-Se*.68,Lt,zt),W.fillRect(De+fe*.1,ve-Se*.68,Lt,zt);let Ut=Math.max(1.4,fe*.15),Nt=Math.max(2.6,pe*.28);W.fillStyle="#ffe59c",W.fillRect(De-Ut*.5,ve-Se-pe*.52,Ut,Nt)},ft=[{u:.368,sc:.9,s:11},{u:.382,sc:1.18,s:12},{u:.397,sc:.86,s:13},{u:.422,sc:.78,s:14},{u:.578,sc:.8,s:21},{u:.602,sc:1.16,s:22},{u:.616,sc:.88,s:23},{u:.631,sc:.96,s:24},{u:.08,sc:.88,s:31},{u:.1,sc:1.05,s:32},{u:.22,sc:.92,s:33},{u:.24,sc:.78,s:34},{u:.76,sc:.86,s:35},{u:.78,sc:1.06,s:36},{u:.9,sc:.94,s:37},{u:.92,sc:.8,s:38}];for(let Qe of ft)lt(Qe.u,Qe.sc,Qe.s);for(let Qe of Me)for(let ht of[-1,1]){if($(Qe.cx*.13+ht*4.7)<.35)continue;let bt=Qe.cx+ht*(Qe.cw*.92+1.8),De=S-4.5-$(Qe.cx*.27+ht)*2.5;W.save(),W.translate(bt,De),W.scale(k,1);let Se=W.createRadialGradient(0,0,.5,0,0,9.5);Se.addColorStop(0,"rgba(255, 224, 140, 0.92)"),Se.addColorStop(.45,"rgba(255, 186, 86, 0.34)"),Se.addColorStop(1,"rgba(255, 160, 60, 0.0)"),W.fillStyle=Se,W.beginPath(),W.arc(0,0,9.5,0,Math.PI*2),W.fill(),W.restore()}let St=W.createLinearGradient(0,S-12,0,S);St.addColorStop(0,"rgba(54, 84, 122, 0.0)"),St.addColorStop(1,"rgba(78, 114, 156, 0.28)"),W.fillStyle=St,W.fillRect(0,S-12,x,12),q.drawImage(Q,0,0),q.save(),q.translate(0,R),q.scale(1,-1),q.globalAlpha=d?.24:.28,!d&&"filter"in q&&(q.filter="blur(2.5px)"),q.drawImage(Q,0,0),!d&&"filter"in q&&(q.filter="none"),q.restore();for(let Qe of Me)for(let ht=0;ht<14;ht++){let bt=S+(2.5+ht*6.2)*P,De=Math.exp(-ht*.21),Se=Qe.cw*(.72-ht*.018)+Math.sin(ht*2.1+Qe.cx)*1.2*P,fe=Math.sin(ht*1.7+Qe.cx*.1)*1.1*P;q.fillStyle=`rgba(255, 204, 98, ${(.56*De).toFixed(3)})`,q.fillRect(Qe.cx-Se*.5+fe,bt,Math.max(1.2,Se),Math.max(1.4,2.8*P))}q.save(),q.globalCompositeOperation="destination-in";let ln=q.createLinearGradient(0,0,0,R);ln.addColorStop(0,"rgba(255,255,255,1.0)"),ln.addColorStop(.5,"rgba(255,255,255,1.0)"),ln.addColorStop(.7,"rgba(255,255,255,0.45)"),ln.addColorStop(1,"rgba(255,255,255,0.0)"),q.fillStyle=ln,q.fillRect(0,0,x,R),q.restore();let gn=new ma(w);return gn.wrapS=Cs,gn.wrapT=As,gn.minFilter=ki,gn.magFilter=ai,gn.generateMipmaps=!0,gn.needsUpdate=!0,gn},ei=function(){let x=d?256:512,R=x/512,S=document.createElement("canvas");S.width=S.height=x;let P=S.getContext("2d");P.fillStyle="#000000",P.fillRect(0,0,x,x);let k=77123,w=()=>(k=k*16807%2147483647,(k-1)/2147483646),q=($e,Be,Je,Ae,Me,lt)=>{P.strokeStyle=Me,P.lineWidth=lt,P.lineCap="round";for(let ft of[-x,0,x])for(let St of[-x,0,x])Math.max($e+ft,Je+ft)<-20||Math.min($e+ft,Je+ft)>x+20||Math.max(Be+St,Ae+St)<-20||Math.min(Be+St,Ae+St)>x+20||(P.beginPath(),P.moveTo($e+ft,Be+St),P.lineTo(Je+ft,Ae+St),P.stroke())};P.globalCompositeOperation="lighter";let $=d?140:420;for(let $e=0;$e<$;$e++){let Be=w()*x,Je=w()*x,Ae=(2+w()*14)*R,Me=Math.round(18+w()*52),lt=P.createRadialGradient(Be,Je,0,Be,Je,Ae);lt.addColorStop(0,`rgb(0,0,${Me})`),lt.addColorStop(1,"rgb(0,0,0)"),P.fillStyle=lt;for(let ft of[-x,0,x])for(let St of[-x,0,x])Be+ft+Ae<0||Be+ft-Ae>x||Je+St+Ae<0||Je+St-Ae>x||(P.beginPath(),P.arc(Be+ft,Je+St,Ae,0,Math.PI*2),P.fill())}let G=d?600:2400;for(let $e=0;$e<G;$e++){let Be=w()*x,Je=w()*x,Ae=(.8+w()*2.2)*R;P.fillStyle=`rgb(0,0,${Math.round(80+w()*170)})`,P.fillRect(Be,Je,Math.max(1,Ae),Math.max(1,Ae))}let ue=d?75:210;for(let $e=0;$e<ue;$e++){let Be=w()*x,Je=w()*x,Ae=w()*Math.PI*2,Me=(w()-.5)*.14,lt=6+Math.floor(w()*10),ft=`rgb(0,${Math.round(35+w()*95)},0)`,St=(.6+w()*1.4)*Math.max(.65,R);for(let ln=0;ln<lt;ln++){let gn=(10+w()*18)*R,Qe=Be+Math.cos(Ae)*gn,ht=Je+Math.sin(Ae)*gn;q(Be,Je,Qe,ht,ft,St),Be=Qe,Je=ht,Ae+=Me+(w()-.5)*.08}}function Q($e,Be,Je,Ae,Me,lt){let ft=$e,St=Be,ln=Je;for(let gn=0;gn<Ae;gn++){let Qe=(14+w()*26)*R,ht=ft+Math.cos(ln)*Qe,bt=St+Math.sin(ln)*Qe;q(ft,St,ht,bt,`rgb(${Math.round(44/(lt+1))},0,0)`,Me*2.4),q(ft,St,ht,bt,`rgb(${Math.round(215/(lt*.6+1))},0,0)`,Me*.78),lt<2&&w()<.24&&Q(ht,bt,ln+(w()<.5?1:-1)*(.45+w()*.55),Math.max(3,Math.floor(Ae*.52)),Me*.58,lt+1),ft=ht,St=bt,ln+=(w()-.5)*.4}}let W=d?11:18;for(let $e=0;$e<W;$e++)Q(w()*x,w()*x,w()*Math.PI*2,7+Math.floor(w()*7),(1.15+w()*.9)*Math.max(.7,R),0);return P.globalCompositeOperation="source-over",Ye(S,!1,1,1)},xs=function(x,R,S){let P=R||ks,k=S||Hs;x.traverse(w=>{if(!w.isMesh)return;let q=w.material&&w.material.name||w.name||"";q.includes("Velvet")||q.includes("Inside")||q.includes("InP")||q.includes("InN")||q.includes("Liner")?w.material=Ol:q.includes("Ribbon")||q.includes("Bow")||q.includes("Silk")||q.includes("Rib")?w.material=k:w.material=P})},jh=function(x,R){let S={uFoilMap:{value:R},uFoilTime:{value:0},uFoilFlare:{value:0}};zl.push(S);let P=new wi({color:new ce(Ne?15459542:16777215),map:x,emissive:new ce(16777215),emissiveMap:x,emissiveIntensity:Ne?.16:.3,roughness:.86,metalness:0,envMapIntensity:2.4});return P.onBeforeCompile=k=>{k.uniforms.uFoilMap=S.uFoilMap,k.uniforms.uFoilTime=S.uFoilTime,k.uniforms.uFoilFlare=S.uFoilFlare,k.fragmentShader=k.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D uFoilMap;
uniform float uFoilTime;
uniform float uFoilFlare;`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
vec3 foilDat = texture2D(uFoilMap, vMapUv).rgb;
float foilMask = smoothstep(0.26, 0.72, foilDat.r);
roughnessFactor = mix(0.88, 0.14, foilMask);`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
metalnessFactor = mix(0.0, 0.95, foilMask);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
float hDx = dFdx(foilDat.g);
float hDy = dFdy(foilDat.g);
normal = normalize(normal + vec3(-hDx * 2.8, -hDy * 2.8, 0.0));`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
float sheenPos = sin(uFoilTime * 1.15) * 0.72 + 0.50;
float sheenWave = exp(-pow((vMapUv.x * 0.85 + vMapUv.y * 0.35 - sheenPos) * 5.0, 2.0));
totalEmissiveRadiance += vec3(1.0, 0.86, 0.50) * foilMask * (0.14 + 0.62 * sheenWave) + diffuseColor.rgb * uFoilFlare;`)},P},au=function(x){let R=(jl+1)*2,S=new Dn,P=new Float32Array(R*3),k=new Float32Array(R),w=new Float32Array(R),q=new Float32Array(R),$=[];for(let Q=0;Q<jl;Q++){let W=Q*2,$e=Q*2+1,Be=(Q+1)*2,Je=(Q+1)*2+1;$.push(W,$e,Be,$e,Je,Be)}S.setAttribute("position",new Zt(P,3)),S.setAttribute("aSide",new Zt(k,1)),S.setAttribute("aU",new Zt(w,1)),S.setAttribute("aAlpha",new Zt(q,1)),S.setIndex($);let G=new on({uniforms:{uTime:{value:0},uPinkMix:{value:0}},vertexShader:`
        attribute float aSide;
        attribute float aU;
        attribute float aAlpha;
        varying float vSide;
        varying float vU;
        varying float vAlpha;
        void main() {
          vSide = aSide; vU = aU; vAlpha = aAlpha;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,fragmentShader:`
        varying float vSide;
        varying float vU;
        varying float vAlpha;
        uniform float uTime;
        uniform float uPinkMix;
        void main() {
          if (vAlpha <= 0.002) discard;
          float d2 = vSide * vSide;
          float core = exp(-d2 * mix(26.0, 14.0, uPinkMix));
          float halo = exp(-d2 * mix(4.8, 3.0, uPinkMix)) * mix(0.55, 0.75, uPinkMix);
          float shimmer = 0.88 + 0.14 * sin(vU * 46.0 - uTime * 3.6);
          vec3 outerCol = mix(vec3(0.58, 0.88, 1.0), vec3(1.0, 0.45, 0.74), uPinkMix);
          vec3 innerCol = mix(vec3(1.0, 1.0, 1.0), vec3(1.0, 0.92, 0.97), uPinkMix);
          vec3 col = mix(outerCol, innerCol, core);
          float intensity = (core * 1.45 + halo) * shimmer * vAlpha;
          gl_FragColor = vec4(col * intensity, intensity);
        }
      `,transparent:!0,depthWrite:!1,blending:Ei,side:bi}),ue=new Vt(S,G);return ue.frustumCulled=!1,xe.add(ue),{mesh:ue,geo:S,mat:G,pos:P,side:k,uArr:w,alpha:q,isSecondary:x}},Aa=function(x,R,S,P){if(S){let w=x*Math.PI*2*5.2+Math.PI+R*1.06,q=ui*1.02*Math.pow(1-x,.86)+.08,$=an+.22+x*(Bn-.18);return[Math.cos(w)*q,$,Math.sin(w)*q]}else{let k=g(6,4.5,P),w=x*Math.PI*2*k+R,q=1+g(.14,.05,P)*Math.pow(1-x,1.8),$=g(1.16,1.04,P),G=ui*$*Math.pow(1-x,.84)*q+.09*(1-x),ue=an+.05+x*(Bn+.1)+Math.sin(x*Math.PI*10)*.035*(1-x);return[Math.cos(w)*G,ue,Math.sin(w)*G]}},hm=function(x,R){let P=O+.11,k=.38;if(x<=.27){let w=L(T((x-.16)/.11,0,1));return[g(Ra.x,0,w)+Math.sin(w*Math.PI)*.42,g(Ra.y,P,w)+Math.sin(w*Math.PI)*.28,g(Ra.z,k,w)+Math.sin(w*Math.PI)*.18]}else if(x<=.34){let w=L((x-.27)/.07),q=Aa(0,R,!1,0);return[g(0,q[0],w)+Math.sin(w*Math.PI)*.28,g(P,q[1],w)+Math.sin(w*Math.PI)*.14,g(k,q[2],w)]}else{let w=T((x-.34)/.66,0,1);return Aa(w,R,!1,0)}},lu=function(x,R,S,P,k,w,q,$,G){if(x.mat.uniforms.uTime.value=at,x.mat.uniforms.uPinkMix.value=$,R<=.002||q<=.003){x.mesh.visible=!1;return}x.mesh.visible=!0;let{pos:ue,side:Q,uArr:W,alpha:$e,isSecondary:Be}=x;for(let Je=0;Je<=jl;Je++){let Ae=Je/jl,Me=G?Ae<=Math.min(R,.56):Ae<=R,lt=Aa(Ae,k,Be,$),ft=Aa(Math.min(1,Ae+.0025),k,Be,$),St=lt,ln=ft;if(G){let yn=Math.sin(Ae*46+at*2.4)*.045,Mn=Math.sin((Ae+.0025)*46+at*2.4)*.045;St=[lt[0]+yn,2*O-lt[1],lt[2]],ln=[ft[0]+Mn,2*O-ft[1],ft[2]]}let gn=ln[0]-St[0],Qe=ln[1]-St[1],ht=ln[2]-St[2],bt=Math.hypot(gn,Qe,ht)||1;gn/=bt,Qe/=bt,ht/=bt;let De=w.x-St[0],Se=w.y-St[1],fe=w.z-St[2],pe=Math.hypot(De,Se,fe)||1;De/=pe,Se/=pe,fe/=pe;let ve=Qe*fe-ht*Se,ze=ht*De-gn*fe,nt=gn*Se-Qe*De,Fe=Math.hypot(ve,ze,nt)||1;ve/=Fe,ze/=Fe,nt/=Fe;let xt=!G&&R<.999?Math.exp(-(R-Ae)*18):0,Lt=G?v(0,.03,Ae)*Math.pow(T(1-Ae/.56,0,1),1.35):v(0,.03,Ae)*v(1,.96,Ae),zt=P*(G?1.55:1-.45*Ae)*(1+xt*.72),Ut=Me?q*Lt*g(S,1,v(Math.max(0,R-.35),R,Ae))*(.85+xt*.75):0,Nt=Je*2,Xt=Je*2+1;ue[Nt*3]=St[0]-ve*zt,ue[Nt*3+1]=St[1]-ze*zt,ue[Nt*3+2]=St[2]-nt*zt,ue[Xt*3]=St[0]+ve*zt,ue[Xt*3+1]=St[1]+ze*zt,ue[Xt*3+2]=St[2]+nt*zt,Q[Nt]=-1,Q[Xt]=1,W[Nt]=Ae,W[Xt]=Ae,$e[Nt]=Ut,$e[Xt]=Ut}x.geo.attributes.position.needsUpdate=!0,x.geo.attributes.aSide.needsUpdate=!0,x.geo.attributes.aU.needsUpdate=!0,x.geo.attributes.aAlpha.needsUpdate=!0},Gn=function(x){c&&(x=""),!(!pc||x===Xm)&&(Xm=x,x?(pc.textContent=x,pc.classList.add("show")):pc.classList.remove("show"))},wu=function(){_e==="IDLE"&&(ii.unlock(),_e="CARD_CLOSED",An=0,mi=0,Zn=0,Bm=performance.now(),qn=0,nn=0,xi=!1,Na=Fa=Oa=Ba=!1,Gn(""),ii.playGiftOpen())},Au=function(){_e==="CARD_CLOSED"&&(ii.unlock(),_e="CARD_OPEN",mi=0,zm=performance.now(),Gn(""),ii.playCardUnfold())},Ru=function(){if(!(_e!=="CARD_OPEN"||Ha)){if(ii.unlock(),Va="",!dr){Ha=!0,Gn("\u6B63\u5728\u5524\u9192\u5723\u8BDE\u6811 "+Math.max(5,Ea)+"%..."),(pr||(pr=ru())).then(()=>{Ha=!1,_e==="CARD_OPEN"&&(_e="CARD_CLOSING",Zn=0,Gn(""),ii.playCardDissolve())}).catch(()=>{Ha=!1,Va="\u7F51\u7EDC\u8F83\u6162\uFF0C\u8BF7\u518D\u8F7B\u70B9\u4E00\u6B21\u91CD\u8BD5",Gn(Va),pr=null});return}_e="CARD_CLOSING",Zn=0,Gn(""),ii.playCardDissolve()}},Ga=function(){ii.unlock(),si=(si+1)%xr,_e="TO_PINK",nn=0,dc=!1,ii.playScatterTransform(!0)},Cu=function(){ii.unlock(),si=(si+1)%xr,_e="TO_WHITE",nn=0,ii.playScatterTransform(!1)},Pu=function(){_e="IDLE",An=0,mi=0,Zn=0,qn=0,nn=0,xi=!1,_r=0,gi=.19,Un=X.giftDist,Vn=X.giftLookY,Gn(""),ii.stopMelody()},qm=function(){let x=performance.now();if(x-Ym<240)return;Ym=x;let R=_e==="WHITE"||_e==="TO_PINK"||_e==="TO_WHITE";if(x-Eu<280&&xi&&R){_r=0,gi=.11,Un=X.treeDist,Vn=X.treeLookY,Eu=0;return}Eu=x,_e==="IDLE"?wu():_e==="CARD_CLOSED"&&(x-Bm>=320||An>=.45)?Au():_e==="CARD_OPEN"&&(x-zm>=320||mi>=.35)?Ru():_e==="WHITE"&&qn>=11.8?Ga():_e==="TO_PINK"&&nn>=5.5?Cu():_e==="TO_WHITE"&&nn>=5.5&&Ga()},mc=function(){let{w:x,h:R}=D(),S=Math.min(window.devicePixelRatio||1,j);X=sn(x,R),ke.fov=X.fov,ke.aspect=X.aspect,ke.updateProjectionMatrix(),V.setPixelRatio(S),V.setSize(x,R),ct&&ct.setSize(x,R),be&&be.resolution.set(Math.max(1,Math.floor(x*.5)),Math.max(1,Math.floor(R*.5))),gr.uniforms.uPixelRatio.value=S,gr.uniforms.uViewportH.value=R*S,Ii.uniforms.uPixelRatio.value=S,Ii.uniforms.uViewportH.value=R*S,Yr&&(Yr.uniforms.uViewportH.value=R*S),xi||(_e==="IDLE"||_e==="CARD_CLOSED"||_e==="CARD_OPEN"||_e==="CARD_CLOSING"?(Un=X.giftDist,Vn=X.giftLookY):(Un=X.treeDist,Vn=X.treeLookY))},wo=function(){gc="",Iu=""},Ws=function(x,R,S,P,k,w,q,$,G,ue,Q,W,$e,Be,Je){let Ae=x<0?0:x%12;if(Q<=5e-4&&Mr<=5e-4)return Ns[0]=R,Ns[1]=S,Ns[2]=P,Ns[3]=0,Ns;let Me=R,lt=S,ft=P,St=Math.hypot(R,P)+.001,ln=Math.atan2(P,R),gn=(Be||0)+($e||0),Qe=Math.cos(gn),ht=Math.sin(gn),bt=(fe,pe)=>fe*Qe+pe*ht,De=(fe,pe)=>-fe*ht+pe*Qe;if(Ae===0){let fe=Q*(4.8+$*2.8),pe=Math.cos(fe),ve=Math.sin(fe),ze=St+(.6+$*4.4)*Q+Math.abs(k)*.25*Q,nt=R/St*ze,Fe=P/St*ze;Me=nt*pe-Fe*ve,ft=nt*ve+Fe*pe,lt=S+(.8+$*3.4)*Q+Math.sin(G)*.6*Q}else if(Ae===1){let fe=R,pe=S-.35,ve=P,ze=Math.hypot(fe,pe,ve)+.001,Fe=ue%5===0?2.5+.45*Math.sin(G*3):5.3+.85*Math.sin(G*3),xt=fe/ze*Fe+k*.14,Lt=.85+pe/ze*Fe-1.35*Q*Q+w*.12,zt=ve/ze*Fe+q*.14;Me=g(R,xt,Q),lt=g(S,Lt,Q),ft=g(P,zt,Q)}else if(Ae===2){let fe=ue%2,pe=.55+(1-$*.74)*5.6+Math.sin(G)*.42,ve=fe*Math.PI+pe*.74+W*1.45+Math.cos(G)*.26,ze=Math.cos(ve)*pe,nt=Math.sin(ve)*pe,Fe=.35+ze*.26-nt*.18+Math.sin(G*2)*.24;Me=g(R,bt(ze,nt),Q),lt=g(S,Fe,Q),ft=g(P,De(ze,nt),Q)}else if(Ae===3){let fe=(2.8+4.4*(.4+.6*(.5+.5*Math.sin(G))))*Q,pe=ln+Q*.9,ve=St*(1+.95*Q)+.45*Math.sin(G+W*1.8)*Q;Me=Math.cos(pe)*ve,ft=Math.sin(pe)*ve,lt=S+fe}else if(Ae===4){let fe=Math.min(3,Math.floor($*4)),pe=(1.8+fe*1.45)*(.7+.65*Q),ve=ln+(fe%2===0?1:-1)*Q*2.4,ze=an+.7+fe*1.45+Math.sin(ve*4+W*3)*.22*Q;Me=g(R,Math.cos(ve)*pe,Q),ft=g(P,Math.sin(ve)*pe,Q),lt=g(S,ze,Q)}else if(Ae===5){let fe=Math.sin(W*4.4)*.44,pe=Math.cos(fe),ve=Math.sin(fe),ze,nt,Fe;if(ue%16===0)ze=Math.sin(G)*.12,nt=-1.35+$*3.65,Fe=.22+Math.cos(G)*.12;else{let xt=ue%2===0?1:-1,Lt=.32+.68*Math.pow(.5+.5*Math.sin(G*3.7),.55),zt=ue%5<3,Ut,Nt;if(zt){let Mn=(.08+$*.86)*Math.PI*.52;Ut=(1.15+4.85*Math.pow(Math.sin(Mn*1.35),.68))*Lt,Nt=.35+Ut*(.34+.44*$)+Math.sin($*Math.PI)*.55}else{let Mn=(.12+$*.82)*Math.PI*.48;Ut=(.85+3.15*Math.pow(Math.sin(Mn*1.55),.72))*Lt,Nt=-.15-Ut*(.28+.42*(1-$))-Math.sin($*Math.PI)*.35}let Xt=xt*Ut,yn=Math.cos(G*2.1)*.18;ze=Xt*pe,Fe=Math.abs(Xt)*ve*.72+yn,nt=.45+Nt}Me=g(R,bt(ze,Fe),Q),lt=g(S,nt,Q),ft=g(P,De(ze,Fe),Q)}else if(Ae===6){let fe=ue%3-1,pe=($-.5)*12.2+Math.sin(G)*.9,ve=pe,ze=.45+pe*.42+fe*1.15+Math.sin(pe*.65-W*3.2)*.75+Math.cos(G)*.45,nt=Math.sin(pe*.45+G)*1.6;Me=g(R,bt(ve,nt),Q),lt=g(S,ze,Q),ft=g(P,De(ve,nt),Q)}else if(Ae===7){let fe=Math.sin(T(W/1.15,0,1)*Math.PI),pe=v(.85,1.85,W)*(1-v(2.15,4.35,W));if(W<1.05){let ve=1-fe*.92;Me=R*ve,lt=g(.35,S,ve),ft=P*ve}else{let ve=ln+pe*1.4,ze=St+(3.2+Math.hypot(k,q)*.65)*pe;Me=Math.cos(ve)*ze,ft=Math.sin(ve)*ze,lt=S+w*1.35*pe}}else if(Ae===8){let fe=1.2+(1-$)*4.8+Math.abs(k)*.38,pe=ln+Q*1.8,ve=Math.cos(pe)*fe,ze=Math.sin(pe)*fe,nt=O+.14+Math.abs(Math.sin(G+W*2.2))*.55;Me=g(R,ve,Q),lt=g(S,nt,Q),ft=g(P,ze,Q)}else if(Ae===9){let fe,pe,ve;if(ue%6===0){let ze=Math.acos(T(1-2*$,-1,1)),nt=G*2+W*1.5,Fe=1.35;fe=Fe*Math.sin(ze)*Math.cos(nt),pe=.55+Fe*Math.cos(ze),ve=Fe*Math.sin(ze)*Math.sin(nt)}else{let ze=ue%2,nt=3.4+(ze===0?1.4:.6)+Math.sin(G*3)*.42,Fe=ln+(ze===0?1:-1)*W*2.4,xt=Math.cos(Fe)*nt,Lt=Math.sin(Fe)*nt,zt=ze===0?.52:-.52;fe=xt*Math.cos(zt),pe=.55+xt*Math.sin(zt)+Math.cos(G)*.12,ve=Lt*.72}Me=g(R,bt(fe,ve),Q),lt=g(S,pe,Q),ft=g(P,De(fe,ve),Q)}else if(Ae===10){let fe=ue%6,pe=fe*(Math.PI/3)+W*.36,ve=Math.cos(pe),ze=Math.sin(pe),nt,Fe,xt,Lt=ue%10;if(Lt<4){let zt=.45+$*4.95,Ut=Math.sin(G*5)*.14;nt=ve*zt-ze*Ut,Fe=.55+ze*zt+ve*Ut,xt=Math.cos(G)*.28}else if(Lt<8){let zt=Lt<6?2.15:3.55,Ut=Lt%2===0?1:-1,Nt=(.15+$*.85)*(Lt<6?1.55:1.15),Xt=pe+Ut*(Math.PI/3);nt=ve*zt+Math.cos(Xt)*Nt+Math.sin(G)*.08,Fe=.55+ze*zt+Math.sin(Xt)*Nt+Math.cos(G)*.08,xt=Math.sin(G*2)*.25}else{let zt=(fe+1)%6*(Math.PI/3)+W*.36,Ut=1.65;nt=g(ve*Ut,Math.cos(zt)*Ut,$),Fe=.55+g(ze*Ut,Math.sin(zt)*Ut,$),xt=Math.sin(G)*.22}Me=g(R,bt(nt,xt),Q),lt=g(S,Fe,Q),ft=g(P,De(nt,xt),Q)}else{let fe=ue%2,pe=($-.5)*11.6+Math.sin(G)*.65,ve=(fe===0?1.35:-.55)+Math.sin(pe*.68-W*3.2+fe*1.8)*1.65+Math.cos(G*2)*.42,ze=Math.cos(pe*.52+W*2.2)*1.6+Math.sin(G)*.45;Me=g(R,bt(pe,ze),Q),lt=g(S,ve,Q),ft=g(P,De(pe,ze),Q)}let Se=0;if(Mr>.001){let fe=Jr(ue*.61803398875+.137),pe=Je===2?.38:Je===1?.085:zx;if(fe<pe){let ve=fe/pe,ze=Jr(ue*.7548776662+.311),nt=Jr(ue*.569840291+.773),Fe=Jr(ue*.4655712319+.529),xt=nt*.85,Lt=B(T((W-.05-xt*.72)/1.15,0,1)),zt=L(T((W-1.92-xt*.46)/1.9,0,1)),Ut=Lt*(1-zt);if(Ut>.002){let Nt;ve<.18?Nt=g(Je===1?2.45:Je===2?2.25:1.75,Je?3.95:3.25,ze):ve<.56?Nt=g(Je?3.95:3.25,6.45,ze):Nt=g(6.45,9.85,ze);let Xt=Nt*Lu,yn=Xt*Du,Mn=(Me-_c)*Mc+(lt-vc)*Uu+(ft-yc)*Sc,Kn=(Me-_c)*Nu+(lt-vc)*bc+(ft-yc)*Fu,zn=Math.atan2(Kn+(Fe-.5)*2.4,Mn+(ze-.5)*2.4)+(nt-.5)*.9,vi=ve<.18?.58:ve<.56?.34:.16,wn=ve<.18?1.18:1.08,un=g(vi,wn,Math.pow(Fe,.72)),yi=1+.26*Math.pow(Ut,1.8)*(ve<.18?1.15:.65),Jn=Math.cos(zn)*un*yi,Fs=Math.sin(zn)*un*yi,Sr=_c-Zm*Nt+Mc*(Jn*yn)+Nu*(Fs*Xt),ys=vc-Km*Nt+Uu*(Jn*yn)+bc*(Fs*Xt),br=yc-Jm*Nt+Sc*(Jn*yn)+Fu*(Fs*Xt),qa=Math.sin(Ut*Math.PI)*(.28+.38*ze)*(ue%2===0?1:-1),Ro=Ut*Ut*(3-2*Ut);Me=g(Me,Sr,Ro)+Mc*(Math.cos(zn+1.57)*qa*yn*.2),lt=g(lt,ys,Ro)+bc*(Math.sin(zn+1.57)*qa*Xt*.2),ft=g(ft,br,Ro)+Sc*(Math.cos(zn+1.57)*qa*yn*.2),Se=Ut*(ve<.18?1:ve<.56?.7:.35)}}}return Ns[0]=Me,Ns[1]=lt,Ns[2]=ft,Ns[3]=Se,Ns},Jr=function(x){return x-Math.floor(x)},kx=function(x,R,S,P,k){let w=S?v(.06,.36,x)*(1-v(1.55,2.35,x)):0,q=S?v(2.15,2.75,x)*(1-v(3.35,4.1,x))*.58:0,$=(P||0)*.85,G=Math.max(w,q,$);if(Ao.visible=G>.005,!Ao.visible)return;let ue=$>Math.max(w,q),Q=ue?0:R;Ou.uniforms.uColorA.value.setRGB(g(.68,1,Q),g(.9,.48,Q),g(1,.78,Q)),Ou.uniforms.uColorB.value.setRGB(1,g(.99,.88,Q),g(1,.95,Q));let W=Math.tan(go.degToRad(ke.fov)*.5),$e=ke.aspect,Be=ue?!0:w>=q,Je=ue?k||0:x;for(let Ae=0;Ae<$r;Ae++){let Me=$m[Ae],lt=Be?Jr(Me.phase+Je*Me.speed*(ue?.68:.82)):1-Jr(Me.phase+Je*Me.speed*.7),ft=-g(13.5,.65,Math.pow(lt,1.65)),St=ft-Me.len*(.55+1.15*lt),ln=Math.abs(ft)*W,gn=Math.abs(St)*W,Qe=Me.ring*(.65+.58*lt),ht=Me.cosA*Qe*ln*$e,bt=Me.sinA*Qe*ln,De=Me.cosA*Qe*.82*gn*$e,Se=Me.sinA*Qe*.82*gn,fe=-Me.sinA*Me.thick*Math.abs(ft)*.34,pe=Me.cosA*Me.thick*Math.abs(ft)*.34,ve=-Me.sinA*Me.thick*Math.abs(St)*.14,ze=Me.cosA*Me.thick*Math.abs(St)*.14,nt=Math.sin(lt*Math.PI)*G*(.24+.3*Me.tint),Fe=Ae*4;Xi[Fe*3]=De-ve,Xi[Fe*3+1]=Se-ze,Xi[Fe*3+2]=St,Xi[(Fe+1)*3]=De+ve,Xi[(Fe+1)*3+1]=Se+ze,Xi[(Fe+1)*3+2]=St,Xi[(Fe+2)*3]=ht-fe,Xi[(Fe+2)*3+1]=bt-pe,Xi[(Fe+2)*3+2]=ft,Xi[(Fe+3)*3]=ht+fe,Xi[(Fe+3)*3+1]=bt+pe,Xi[(Fe+3)*3+2]=ft,Xa[Fe]=Xa[Fe+1]=Xa[Fe+2]=Xa[Fe+3]=nt}Qr.attributes.position.needsUpdate=!0,Qr.attributes.aAlpha.needsUpdate=!0},Hx=function(){if(_e!=="TO_PINK"&&_e!=="TO_WHITE")return{scatter:0,pinkMix:0,whiteTreeVis:1,pinkLeafVis:0,pinkBloomWave:0,pinkCrownAppear:0,whiteCrownFade:1,ribbonProg:1,ribbonPink:0,ribbonFade:1};let x=nn,R=B(T(x/1.7,0,1)),S=L(T((x-1.85)/2.6,0,1)),P=R*(1-S);if(_e==="TO_PINK"){let k=v(.35,2.35,x),w=1-v(.75,1.85,x),q=v(1.15,2.45,x),$=T((x-1.8)/2.85,0,1.35),G=v(4,5.35,x),ue=1-v(0,.85,x),Q=1-v(0,.9,x),W=T((x-3.3)/2,0,1);return{scatter:P,pinkMix:k,whiteTreeVis:w,pinkLeafVis:q,pinkBloomWave:$,pinkCrownAppear:G,whiteCrownFade:ue,ribbonProg:x<2.2?1:W,ribbonPink:x<2.2?v(.4,1.4,x):1,ribbonFade:x<2.2?Q:v(3.3,3.8,x)}}else{let k=1-v(.35,2.35,x),w=v(1.15,2.45,x),q=1-v(.75,1.85,x),$=1.35,G=1-v(0,.85,x),ue=v(3.95,5.3,x),Q=1-v(0,.9,x),W=T((x-3.3)/2,0,1);return{scatter:P,pinkMix:k,whiteTreeVis:w,pinkLeafVis:q,pinkBloomWave:$,pinkCrownAppear:G,whiteCrownFade:ue,ribbonProg:x<2.2?1:W,ribbonPink:x<2.2?1-v(.4,1.4,x):0,ribbonFade:x<2.2?Q:v(3.3,3.8,x)}}},Rn=function(x,R,S,P,k,w,q,$,G,ue,Q,W=0){nc[x*3]=R,nc[x*3+1]=S,nc[x*3+2]=P,Ca[x*4]=w,Ca[x*4+1]=q,Ca[x*4+2]=$,Ca[x*4+3]=G,Sm[x]=k,bm[x]=ue,Tm[x]=Q,Em[x]=W},ku=function(x,R){R<=0||(typeof Pa.clearUpdateRanges=="function"&&(Pa.clearUpdateRanges(),Pa.addUpdateRange(x*3,R*3),ic.clearUpdateRanges(),ic.addUpdateRange(x*4,R*4),sc.clearUpdateRanges(),sc.addUpdateRange(x,R),rc.clearUpdateRanges(),rc.addUpdateRange(x,R),oc.clearUpdateRanges(),oc.addUpdateRange(x,R),ac.clearUpdateRanges(),ac.addUpdateRange(x,R)),Pa.needsUpdate=!0,ic.needsUpdate=!0,sc.needsUpdate=!0,rc.needsUpdate=!0,oc.needsUpdate=!0,ac.needsUpdate=!0)},Vx=function(){if(!d)try{let x=[Xe,ut,Wt,Ci,kn,mn,Us,Yn,_s,di,pi,Pi,ns,is,zi,Bi,fc,lc,...ss].filter(Boolean),R=x.map(S=>S.visible);for(let S of x)S.visible=!0;V.compile(xe,ke);for(let S=0;S<x.length;S++)x[S].visible=R[S]}catch(x){}},Vu=function(x){if(Ee)return;window.__XMAS_BOOTED__=!0,requestAnimationFrame(Vu);let R=Hu===null?16.6:T(x-Hu,1,100),S=T(R*.001,0,.05);Hu=x,Gu(S,R)},Gu=function(x,R=16.6){if(Ee)return;window.__XMAS_BOOTED__=!0,Ya++;let S=D();S.w>10&&S.h>10&&(S.w!==A||S.h!==b)&&(A=S.w,b=S.h,mc()),at+=x,xc=g(xc,R,.08);let P=d?.9:1.25,k=d?34:29.5;if(!c&&Ya>30&&j>P&&(xc>k?(Wa++,Wa>=(d?35:45)&&(d?j=j>1.15?1.1:.9:j=j>1.6?1.5:1.25,Wa=0,mc())):Wa=Math.max(0,Wa-1)),_e==="CARD_CLOSED")An+=x,An>=1.5&&Gn("\u70B9\u51FB\u706B\u6F06\uFF0C\u5C55\u5F00\u5723\u8BDE\u8D3A\u5361"),xi||(Un=X.giftDist,gi=.2,Vn=X.giftLookY);else if(_e==="CARD_OPEN")An+=x,mi+=x,Ha?Gn("\u6B63\u5728\u5524\u9192\u5723\u8BDE\u6811 "+Math.max(5,Ea)+"%..."):Va?Gn(Va):mi>=.65&&Gn("\u8F7B\u70B9\u6536\u8D77\u8D3A\u5361\uFF0C\u5F00\u542F\u5723\u8BDE\u6811"),xi||(Un=X.giftDist,gi=.2,Vn=X.giftLookY);else if(_e==="CARD_CLOSING")An+=x,Zn+=x,Gn(""),xi||(Un=X.giftDist,gi=.2,Vn=X.giftLookY),Zn>=1.65&&(Ra.copy(rs),wo(),_e="WHITE",qn=2.85);else if(_e==="WHITE"){if(qn+=x,Gn(""),!Na&&qn>=3.4&&(Na=!0,ii.playSnowflakeAscent()),!Fa&&qn>=5.8&&(Fa=!0,ii.playTreeBloom()),!Oa&&qn>=11.8&&(Oa=!0,ii.playTreeCrown()),!Ba&&qn>=12.8&&(Ba=!0,ii.startMelody()),!xi&&qn<10.5){let Ue=L(v(3.2,9.2,qn));Un=g(X.giftDist,X.treeDist,Ue),gi=g(.2,.11,Ue),Vn=g(X.giftLookY,X.treeLookY,Ue)}}else _e==="TO_PINK"||_e==="TO_WHITE"?(qn+=x,nn+=x,Gn(""),_e==="TO_PINK"&&!dc&&nn>=3.2&&(dc=!0,ii.playPinkBloom())):(Gn(""),xi||(Un=X.giftDist,gi=.2,Vn=X.giftLookY));let w=Hx(),q=_e==="CARD_CLOSED"||_e==="CARD_OPEN"||_e==="CARD_CLOSING",$=_e==="WHITE"||_e==="TO_PINK"||_e==="TO_WHITE",G=$?qn:0;za=g(za,_r,1-Math.exp(-x*6)),Zr=g(Zr,gi,1-Math.exp(-x*6)),vr=g(vr,Un,1-Math.exp(-x*3.8)),Kr=g(Kr,Vn,1-Math.exp(-x*3.8));let ue=_e==="TO_PINK"||_e==="TO_WHITE",Q=_e==="CARD_CLOSING"?Zn-.72:_e==="WHITE"?.93+(G-2.85):-1,W=Q>0&&Q<4.4?v(0,.65,Q)*(1-v(1.95,3.65,Q)):0,$e=Q>0&&Q<4.6?v(0,.75,Q)*(1-v(2.2,4.1,Q)):0,Be=Q>0&&Q<1.15?Math.exp(-Q*6.2)*Math.sin(Q*28)*.08:0;Mr=ue?v(.04,.82,nn)*(1-v(2.45,4.15,nn)):0;let Je=ue?v(.06,.65,nn)*(1-v(3.15,4.45,nn)):0,Ae=ue?Math.exp(-nn*6.8)*Math.sin(nn*34)*.14:0,Me=za+Math.sin(nn*1.45)*.16*Je+Math.sin(Math.max(0,Q)*1.35)*.12*$e,lt=Zr+Math.sin(nn*2.15)*.048*Je+Math.sin(Math.max(0,Q)*1.75)*.036*$e,ft=vr-1.65*Math.sin(T(nn/3,0,1)*Math.PI)*Je+(Ae+Be)*1.25,St=Kr+(Ae+Be)*.3;ke.position.set(Math.sin(Me)*Math.cos(lt)*ft,St+Math.sin(lt)*ft,Math.cos(Me)*Math.cos(lt)*ft),ke.lookAt(0,St,0);let ln=X.fov+13.5*Mr+9*W;Math.abs(ke.fov-ln)>.01&&(ke.fov=ln,ke.updateProjectionMatrix()),ke.updateMatrixWorld();let gn=Ne?1:0,Qe=$?_e==="WHITE"?B(T((G-3.9)/3.2,0,1))*30:30:0,ht=$?_e==="WHITE"?v(4.25,9.6,G):1:0,bt=$?_e==="WHITE"?v(5.05,10.2,G):1:0;xe.background.setRGB(g(.012,.056,w.pinkMix)*ht,g(.028,.016,w.pinkMix)*ht,g(.068,.064,w.pinkMix)*ht),Xe.visible=ht>.004,Xe.visible&&(Pe.uniforms.uTime.value=at,Pe.uniforms.uPinkMix.value=w.pinkMix,Pe.uniforms.uWorldVis.value=ht,Pe.uniforms.uLinearize.value=gn),ut.visible=bt>.004,ut.visible&&(pt.uniforms.uTime.value=at,pt.uniforms.uPinkMix.value=w.pinkMix,pt.uniforms.uWorldVis.value=bt,pt.uniforms.uLinearize.value=gn),Wt.visible=Qe>.02,Wt.visible&&(ni.uniforms.uTime.value=at,ni.uniforms.uPinkMix.value=w.pinkMix,ni.uniforms.uTreeGlow.value=g(.32,1,v(5.4,9.8,G)),ni.uniforms.uRippleT.value=_e==="WHITE"&&G>=3.9&&G<=7.5?T((G-3.9)/3.45,0,1):0,ni.uniforms.uFreezeR.value=Qe,ni.uniforms.uLinearize.value=gn),At.color.setRGB(1,g(.98,.78,w.pinkMix),g(1,.88,w.pinkMix)),Tt.color.setRGB(g(.62,1,w.pinkMix),g(.84,.28,w.pinkMix),g(1,.62,w.pinkMix)),Kt.color.setRGB(g(.75,.95,w.pinkMix),g(.86,.48,w.pinkMix),g(1,.7,w.pinkMix)),vt.color.setRGB(g(.86,1,w.pinkMix),g(.93,.8,w.pinkMix),g(1,.9,w.pinkMix)),vt.groundColor.setRGB(g(.12,.24,w.pinkMix),g(.18,.07,w.pinkMix),g(.28,.16,w.pinkMix)),ge.color.setRGB(1,g(.96,.84,w.pinkMix),g(1,.92,w.pinkMix)),Ce.color.setRGB(g(.7,1,w.pinkMix),g(.88,.32,w.pinkMix),g(1,.64,w.pinkMix)),Ce.intensity=$?(1.55+.35*Math.sin(at*2.2))*(1-w.scatter*.6):.65;let De=$?Math.max(0,qn-3.6)*.11:0,Se=Math.cos(De),fe=Math.sin(De),pe=$?T((G-1)/10.8,0,1):0,ve=_e==="WHITE"?T((pe-.34)/.66,0,1):w.ribbonProg,ze=$?T((G-5.8)/6,0,1.15):0,nt=$?v(11.35,12.95,G):0,Fe=$?v(5,8.2,G):0;Ii.uniforms.uTime.value=at,Ii.uniforms.uPinkMix.value=w.pinkMix,Ii.uniforms.uWorldVis.value=bt,Ii.uniforms.uSnowActVis.value=g(.38,1,ht),Ii.uniforms.uFreezeR.value=Qe,Ii.uniforms.uFloorVis.value=$?v(5.2,8.2,G):0,Ii.uniforms.uReflectVis.value=$?Fe*(1-w.scatter*.65):0,Ii.uniforms.uTreeWaveH.value=_e==="WHITE"?ze:1.5,Ii.uniforms.uSpinOffset.value=De;let xt=ke.matrixWorld.elements,Lt=xt[12],zt=xt[13],Ut=xt[14],Nt=xt[0],Xt=xt[1],yn=xt[2],Mn=xt[4],Kn=xt[5],zn=xt[6],vi=xt[8],wn=xt[9],un=xt[10];{let Ue=(ee,Ge)=>ee*Se+Ge*fe,ye=(ee,Ge)=>-ee*fe+Ge*Se;_c=Ue(Lt,Ut),vc=zt,yc=ye(Lt,Ut),Mc=Ue(Nt,yn),Uu=Xt,Sc=ye(Nt,yn),Nu=Ue(Mn,zn),bc=Kn,Fu=ye(Mn,zn),Zm=Ue(vi,un),Km=wn,Jm=ye(vi,un),Lu=Math.tan(go.degToRad(ke.fov)*.5),Du=ke.aspect}Tc.color.setRGB(g(.86,1,w.pinkMix),g(.95,.72,w.pinkMix),g(1,.88,w.pinkMix)),Tc.intensity=1.25*Mr+1.65*W,kx(nn,w.pinkMix,ue,W,Math.max(0,Q)),Wr.visible=!1;let yi=Math.sin(at*1.55)*.038,Jn=1,Fs=Math.sin(at*.45)*.28+.52,Sr=0,ys=.33,br=0,qa=0,Ro=0,e0=0,Wu=0,Xu=0;if(_e==="IDLE")Oi.visible=!0,Vm&&(Jn=1.04+Math.sin(at*5)*.008,ys=.37,Wu=.75);else if(_e==="CARD_CLOSED"&&An<1.24){if(Oi.visible=!0,An<.26){let ee=An/.26;Sr=Math.sin(ee*Math.PI*4)*.06*(1-ee*.3),Jn=1+Math.sin(ee*Math.PI)*.045}let Ue=B(T((An-.14)/.46,0,1)),ye=L(T((An-.42)/.78,0,1));ys=.33+Ue*.54,br=-Ue*.22,Ro=-Ue*.28,e0=Ue*.22,yi+=ye*.28,Fs+=ye*ye*Math.PI*1.65,Jn*=Math.max(1e-4,1-Math.pow(ye,1.35)),Xu=v(.38,.96,An)*1.45,Wu=v(.18,.58,An)*(1-v(.95,1.24,An))*2.6}else Oi.visible=!1,Jn=0;Oi.visible?(Oi.position.set(0,yi,0),Oi.rotation.set(0,Fs,Sr),Oi.scale.setScalar(Jn),Gr.position.set(br,ys,qa),Gr.rotation.set(Ro,0,e0),ks.color.setRGB(.86,.9,.96),ks.emissive.setRGB(1,.88,.56),ks.emissiveIntensity=Xu*.85,Hs.color.setRGB(.96,.98,1),Hs.emissive.setRGB(1,.9,.6),Hs.emissiveIntensity=Xu,fr.color.setRGB(1,.9,.66),fr.intensity=Wu):fr.intensity=0;let t0=$?B(v(7.8,10.6,G))*(1-w.scatter*.45):0;if(t0>.005){mt.color.setRGB(g(.82,.98,w.pinkMix),g(.9,.68,w.pinkMix),g(.98,.84,w.pinkMix)),Jt.color.setRGB(g(.94,1,w.pinkMix),g(.97,.82,w.pinkMix),g(1,.91,w.pinkMix)),cn.color.setRGB(1,g(.99,.88,w.pinkMix),g(1,.94,w.pinkMix)),cn.emissive.setRGB(g(.28,.62,w.pinkMix),g(.42,.22,w.pinkMix),g(.56,.4,w.pinkMix)),pn.color.setRGB(g(.74,.96,w.pinkMix),g(.85,.58,w.pinkMix),g(.98,.78,w.pinkMix)),pn.emissive.setRGB(g(.22,.56,w.pinkMix),g(.36,.16,w.pinkMix),g(.52,.36,w.pinkMix)),ti.color.setRGB(1,g(.96,.84,w.pinkMix),g(1,.92,w.pinkMix));let Ue=De*.35;Ct.rotation.y=Ue,Dt.rotation.y=Ue;for(let ye=0;ye<gt.length;ye++){let ee=gt[ye],Ge=ee.spec.sc*t0,ne=O+Ge*.42;ee.group.visible=!0,ee.group.scale.setScalar(Ge),ee.group.position.y=ne,ee.refGroup.visible=!0,ee.refGroup.scale.set(Ge,-Ge*.92,Ge),ee.refGroup.position.y=O-Ge*.4}}else for(let Ue=0;Ue<gt.length;Ue++)gt[Ue].group.visible=!1,gt[Ue].refGroup.visible=!1;Ci.visible=Fe>.005,Ci.visible&&(fi.uniforms.uTime.value=at,fi.uniforms.uPinkMix.value=w.pinkMix,fi.uniforms.uAlpha.value=Fe),kn.visible=bt>.005,kn.visible&&(Ls.uniforms.uPinkMix.value=w.pinkMix,Ls.uniforms.uAlpha.value=bt*.56);let n0=an+Bn+.16,Gx=Math.tan(go.degToRad(X.fov)*.5),Za=Math.min(vr*.58,3.25),Ec=Za*Gx,i0=Ec*ke.aspect,Ms=Math.min(i0*1.46/$t,Ec*1.24/rn),Tr=Math.min(i0*1.78/($t*2.04),Ec*1.26/rn);_i=Ms;let Yu=Ec*.02,Co=Lt-vi*Za+Mn*Yu,Po=zt-wn*Za+Kn*Yu,Io=Ut-un*Za+zn*Yu;if(q&&(_e!=="CARD_CLOSED"||An>=.8)){mn.visible=!0,ba.intensity=Ne?.52:.78,Mo.position.set(Math.sin(at*1.15)*1.35,.32+Math.cos(at*.85)*.34,1.35),Mo.intensity=Ne?1.15:1.45;let Ue=0,ye=-$t*.5,ee=Ms,Ge=1,ne=Ne?.16:.3,Ie=0,ae=0;if(_e==="CARD_CLOSED"){let Te=B(T((An-.8)/.92,0,1));mn.position.set(g(0,Co,Te),g(.26,Po,Te)+Math.sin(at*1.1)*.015*Te,g(0,Io,Te)),Qm.copy(ke.quaternion),mn.quaternion.copy(Qm),mn.rotateY((1-Te)*Math.PI*.58+Math.sin(at*.85)*.085*Te),mn.rotateX(Math.sin(at*1.1)*.032*Te),ee=g(.14,Ms,Te),Wi.scale.setScalar(ee),Wi.position.set(-$t*.5*ee,0,0),Ds.rotation.y=0,ts.visible=!0;let qe=1+Math.sin(at*3.4)*.045*v(1.3,1.8,An);ts.scale.setScalar(.132*qe),ts.position.set($t*.875,-.02,ci+.006),tm.emissiveIntensity=.24+.14*(.5+.5*Math.sin(at*3.4)),Us.visible=!1}else if(_e==="CARD_OPEN"){let Te=L(T((mi-.1)/1.02,0,1)),qe=T(mi/.32,0,1);if(mn.position.set(Co,Po+Math.sin(at*1.15)*.015,Io),mn.quaternion.copy(ke.quaternion),mn.rotateY(Math.sin(at*.65)*.055),mn.rotateX(Math.sin(at*.9)*.02),Ue=-Math.PI*.91*Te,ee=g(Ms,Tr,Te),ye=g(-$t*.5,0,Te),Wi.scale.setScalar(ee),Wi.position.set(ye*ee,0,0),Ds.rotation.y=Ue,qe<.99){ts.visible=!0;let le=.132*(1+Math.sin(qe*Math.PI)*.28)*(1-B(qe));ts.scale.setScalar(Math.max(1e-4,le)),ts.position.set($t*.875,-.02,ci+.006+qe*.14)}else ts.visible=!1;Us.visible=!1}else{let Te=L(T(Zn/.68,0,1));Ge=1-L(T((Zn-.78)/.56,0,1)),mn.position.set(Co,Po,Io),mn.quaternion.copy(ke.quaternion),mn.rotateY(Math.sin(Zn*4.5)*.05*(1-Te)),rs.copy(mn.position),Ue=g(-Math.PI*.91,0,Te),ee=g(Tr,Ms*.96,Te)*Math.max(1e-4,Ge),ye=g(0,-$t*.5,Te),Wi.scale.setScalar(ee),Wi.position.set(ye*ee,0,0),Ds.rotation.y=Ue,ts.visible=!1;let qe=v(.55,1.05,Zn),le=1-v(1.12,1.56,Zn);Ie=qe*1.25,ae=qe*le*.58,Us.visible=ae>.005,nm.uniforms.uAlpha.value=ae,Us.scale.setScalar(g(.55,1.18,v(.55,1.3,Zn))),ba.intensity=g(Ne?.52:.78,1.45,qe)*le,Mo.intensity*=le}for(let Te=0;Te<3;Te++)wx[Te].emissiveIntensity=ne;Qh.emissiveIntensity=(Ne?.34:.48)+Ie;for(let Te=0;Te<zl.length;Te++)zl[Te].uFoilTime.value=at,zl[Te].uFoilFlare.value=Ie}else mn.visible=!1,Us.visible=!1,ba.intensity=0,Mo.intensity=0;let wc=1-v(.28,.92,nt);if(_e==="CARD_CLOSING"&&Zn>=.98){let Ue=B(T((Zn-.98)/.52,0,1));Yn.visible=!0,Yn.position.copy(rs);let ye=1+.14*Math.sin(at*8);Yn.scale.setScalar(Ue*ye*1.05),Vl.lookAt(ke.position),Ta.uniforms.uTime.value=at,Ta.uniforms.uAlpha.value=Ue*1.15,Gl.intensity=2.6*Ue}else if(_e==="WHITE"&&wc>.005){let Ue=hm(pe,De);Yn.visible=!0,Yn.position.set(g(Ue[0],0,nt),g(Ue[1],n0,nt),g(Ue[2],.08,nt));let ye=1+.1*Math.sin(at*6.5);Yn.scale.setScalar(wc*ye*.96),Vl.lookAt(ke.position),Ta.uniforms.uTime.value=at,Ta.uniforms.uAlpha.value=wc*1.1,Gl.intensity=2.4*wc}else Yn.visible=!1,Gl.intensity=0;iu.visible=!1;let s0=_e==="WHITE"?v(.16,1,nt):Math.max(w.whiteCrownFade,w.pinkCrownAppear);if($&&s0>.005){let Ue=B(s0),ye=w.pinkMix;_s.visible=!0,_s.position.set(0,n0-.01,g(.15,.14,ye)),_s.scale.setScalar(g(.45,.38,ye)*Ue),_s.rotation.set(0,0,0),I.color.setRGB(g(.9,1,ye),g(.96,.72,ye),g(1,.88,ye)),I.intensity=1.38*Ue,So.color.setRGB(g(.97,1,ye),g(.99,.52,ye),g(1,.78,ye)),So.sheenColor&&So.sheenColor.setRGB(g(.84,1,ye),g(.94,.82,ye),g(1,.92,ye)),So.emissive.setRGB(g(.5,1,ye),g(.76,.28,ye),g(1,.62,ye)),So.emissiveIntensity=g(.27,.3,ye)+.04*Math.sin(at*2),bo.color.setRGB(1,g(1,.78,ye),g(1,.9,ye)),bo.sheenColor&&bo.sheenColor.setRGB(1,g(1,.92,ye),g(1,.97,ye)),bo.emissive.setRGB(g(.66,1,ye),g(.86,.5,ye),g(1,.76,ye)),bo.emissiveIntensity=g(.36,.38,ye)+.05*Math.sin(at*2.3),su.color.setRGB(g(.94,1,ye),g(.97,.84,ye),g(1,.78,ye)),su.emissive.setRGB(g(.45,.85,ye),g(.68,.48,ye),g(.9,.6,ye)),Wl.color.setRGB(1,g(1,.96,ye),g(1,.98,ye)),Wl.emissive.setRGB(g(.8,1,ye),g(.92,.76,ye),g(1,.88,ye)),Wl.emissiveIntensity=.56+.1*Math.sin(at*2.4),Yr&&(Yr.uniforms.uTime.value=at,Yr.uniforms.uPinkMix.value=ye)}else _s.visible=!1,I.intensity=0;let Pt=$&&(_e==="WHITE"&&G>=12.6||(_e==="TO_PINK"||_e==="TO_WHITE")&&nn>=5.5),r0=Pt?_e==="TO_PINK"?"PINK":"WHITE":"",Ka=!Pt||gc!==r0,o0=dr&&$&&ze>.001&&w.whiteTreeVis>.005;if(di&&(di.visible=o0),o0&&di)if(Pt&&!Ka)di.rotation.y=-De;else{di.rotation.y=Pt?-De:0;let Ue=Pt?1:Se,ye=Pt?0:fe,ee=Pt?0:De;for(let Ge=0;Ge<Yl;Ge++){let ne=sm[Ge],Ie=T(_e==="WHITE"?(ze-ne.t*.88)/.24:w.whiteTreeVis*1.35-ne.t*.4,0,1);if(Ie<=.002){_t.scale.setScalar(0),_t.updateMatrix(),di.setMatrixAt(Ge,_t.matrix);continue}let ae=B(Ie),Te=ne.cx,qe=ne.cy,le=ne.cz,yt=ne.scale*ae*w.whiteTreeVis,wt=0;if(_e==="WHITE"&&Ie<.999){let Qt=(1-ae)*2.1,Hn=Math.cos(Qt),os=Math.sin(Qt),Yi=Te*g(1.38,1,ae),qi=le*g(1.38,1,ae);Te=Yi*Hn-qi*os,le=Yi*os+qi*Hn,qe-=(1-ae)*.4}else if(w.scatter>.001||Mr>.001){let Qt=Ws(si,Te,qe,le,ne.scX,ne.scY,ne.scZ,ne.t,ne.phase,Ge,w.scatter,nn,De,Me,1);Te=Qt[0],qe=Qt[1],le=Qt[2],wt=Qt[3],yt*=g(1,.86,wt)}let It=Te*Ue-le*ye,jt=Te*ye+le*Ue,Sn=Pt?0:Math.sin(at*1.4+ne.phase)*.03,fn=ne.yaw+ee,Pn=ne.droopAng+Sn,Nn=Math.cos(Pn);_t.position.set(It,qe,jt),_t.up.set(0,1,0),_t.lookAt(It-Math.cos(fn)*Nn,qe-Math.sin(Pn),jt-Math.sin(fn)*Nn),_t.rotateZ(ne.roll+w.scatter*2.4+wt*2.8),(w.scatter>.001||wt>.001)&&_t.rotateX(w.scatter*2.2+wt*3.1),_t.scale.setScalar(yt),_t.updateMatrix(),di.setMatrixAt(Ge,_t.matrix)}di.instanceMatrix.needsUpdate=!0}let a0=dr&&$&&w.pinkLeafVis>.005;if(pi&&(pi.visible=a0),a0&&pi)if(Pt&&!Ka)pi.rotation.y=-De;else{pi.rotation.y=Pt?-De:0;let Ue=Pt?1:Se,ye=Pt?0:fe,ee=Pt?0:De;for(let Ge=0;Ge<ql;Ge++){let ne=rm[Ge],Ie=T((w.pinkBloomWave-ne.t*.78)/.34,0,1),ae=ne.scale*w.pinkLeafVis*g(.45,1,B(Ie));if(ae<=.003){_t.scale.setScalar(0),_t.updateMatrix(),pi.setMatrixAt(Ge,_t.matrix);continue}let Te=w.scatter,qe=Ws(si,ne.cx,ne.cy,ne.cz,ne.scX,ne.scY,ne.scZ,ne.t,ne.phase,Ge,Te,nn,De,Me,1),le=qe[0],yt=qe[1],wt=qe[2],It=qe[3],jt=le*Ue-wt*ye,Sn=le*ye+wt*Ue,fn=Pt?0:(1-Te)*Math.sin(at*1.5+ne.phase)*.03,Pn=ne.yaw+ee,Nn=ne.droopAng+fn,Qt=Math.cos(Nn);_t.position.set(jt,yt,Sn),_t.up.set(0,1,0),_t.lookAt(jt-Math.cos(Pn)*Qt,yt-Math.sin(Nn),Sn-Math.sin(Pn)*Qt),_t.rotateZ(ne.roll+Te*2.6+It*3),(Te>.001||It>.001)&&(_t.rotateX(Te*2.3+It*3.2),_t.rotateY(Te*1.7+It*2.4)),_t.scale.setScalar(ae*g(1,.86,It)),_t.updateMatrix(),pi.setMatrixAt(Ge,_t.matrix)}pi.instanceMatrix.needsUpdate=!0}let Lo=dr&&$&&ze>.2;if(Pi){Pi.visible=Lo,ns.visible=Lo,is.visible=Lo;for(let Ue=0;Ue<ss.length;Ue++)ss[Ue].visible=Lo}if(Lo&&Pi)if(Kl.uniforms.uPinkMix.value=w.pinkMix,Kl.uniforms.uTime.value=at,Jl.color.setRGB(1,g(.86,.74,w.pinkMix),g(.58,.68,w.pinkMix)),Jl.emissive.setRGB(g(.32,.44,w.pinkMix),g(.22,.16,w.pinkMix),g(.08,.18,w.pinkMix)),Pt&&!Ka){Pi.rotation.y=-De,ns.rotation.y=-De,is.rotation.y=-De;for(let Ue=0;Ue<ss.length;Ue++)ss[Ue].rotation.y=-De;for(let Ue=0;Ue<Vs;Ue++){let ye=$l[Ue];ye.liveX=ye.cx*Se-ye.cz*fe,ye.liveY=ye.cy,ye.liveZ=ye.cx*fe+ye.cz*Se,ye.liveSc=ye.scale}}else{let Ue=Pt?-De:0;Pi.rotation.y=Ue,ns.rotation.y=Ue,is.rotation.y=Ue;for(let ne=0;ne<ss.length;ne++)ss[ne].rotation.y=Ue;let ye=Pt?1:Se,ee=Pt?0:fe,Ge=Pt?0:De;for(let ne=0;ne<Vs;ne++){let Ie=$l[ne],ae=v(Ie.t*.88+.14,Ie.t*.88+.36,ze),Te=w.scatter,qe=Ws(si,Ie.cx,Ie.cy,Ie.cz,Ie.scX,Ie.scY,Ie.scZ,Ie.t,Ie.phase,ne,Te,nn,De,Me,2),le=qe[0],yt=qe[1],wt=qe[2],It=qe[3],jt=Ie.scale*B(ae)*g(1-w.scatter*.14,1.15,It);if(Ie.liveSc=jt,jt<=.002){_t.scale.setScalar(0),_t.updateMatrix(),Pi.setMatrixAt(ne,_t.matrix),ns.setMatrixAt(ne,_t.matrix),is.setMatrixAt(ne,_t.matrix),ss[Ie.kind].setMatrixAt(Ie.subIdx,_t.matrix);continue}let Sn=le*ye-wt*ee,fn=le*ee+wt*ye;Ie.liveX=le*Se-wt*fe,Ie.liveY=yt,Ie.liveZ=le*fe+wt*Se;let Pn=Pt?0:Math.sin(at*1.3+Ie.phase)*.065,Nn=Ie.faceYaw+Ge+(Pt?0:Math.sin(at*.55+Ie.phase)*.24)+It*2.4,Qt=It*.42;_t.position.set(Sn,yt,fn),_t.rotation.set(Qt,Nn,Pn),_t.scale.setScalar(jt),_t.updateMatrix(),Pi.setMatrixAt(ne,_t.matrix),ns.setMatrixAt(ne,_t.matrix),is.setMatrixAt(ne,_t.matrix),_t.position.set(Sn,yt-jt*.04,fn),_t.rotation.set(Qt,Nn+(Pt?0:Math.sin(at*.7+Ie.phase)*.14),Pn),_t.scale.setScalar(jt*.86),_t.updateMatrix(),ss[Ie.kind].setMatrixAt(Ie.subIdx,_t.matrix)}Pi.instanceMatrix.needsUpdate=!0,ns.instanceMatrix.needsUpdate=!0,is.instanceMatrix.needsUpdate=!0;for(let ne=0;ne<ss.length;ne++)ss[ne].instanceMatrix.needsUpdate=!0}let l0=$&&ze>.12;if(zi.visible=l0,l0)if(Pt&&!Ka)zi.rotation.y=-De;else{zi.rotation.y=Pt?-De:0;let Ue=Pt?1:Se,ye=Pt?0:fe;for(let ee=0;ee<lm;ee++){let Ge=ou[ee],ne=v(Ge.t*.88+.08,Ge.t*.88+.3,ze),Ie=Ge.scale*B(ne)*(1-w.scatter*.45);if(Ie<=.002){_t.scale.setScalar(0),_t.updateMatrix(),zi.setMatrixAt(ee,_t.matrix);continue}let ae=Ge.cx,Te=Ge.cy,qe=Ge.cz;if(w.scatter>.001){let le=Ws(si,ae,Te,qe,Ge.scX,Ge.scY,Ge.scZ,Ge.t,Ge.phase,ee+77,w.scatter,nn,De,Me,0);ae=le[0],Te=le[1],qe=le[2]}_t.position.set(ae*Ue-qe*ye,Te,ae*ye+qe*Ue),_t.rotation.set(0,0,0),_t.scale.setScalar(Ie),_t.updateMatrix(),zi.setMatrixAt(ee,_t.matrix),Ge.isGoldSpacer?(Bu.setRGB(1,.76,.34),zu.setRGB(1,.64,.5)):(Bu.setRGB(1,.95,.86),zu.setRGB(1,.88,.92)),jm.copy(Bu).lerp(zu,w.pinkMix),zi.setColorAt(ee,jm)}zi.instanceMatrix.needsUpdate=!0,zi.instanceColor&&(zi.instanceColor.needsUpdate=!0)}let c0=dr&&$&&ze>.25;if(Bi&&(Bi.visible=c0),c0&&Bi)if(wa.color.setRGB(g(.98,.76,w.pinkMix),g(.78,.18,w.pinkMix),g(.44,.36,w.pinkMix)),wa.emissive.setRGB(g(.52,.44,w.pinkMix),g(.36,.08,w.pinkMix),g(.12,.18,w.pinkMix)),wa.sheenColor&&wa.sheenColor.setRGB(1,g(.95,.68,w.pinkMix),g(.84,.8,w.pinkMix)),Pt&&!Ka)Bi.rotation.y=-De;else{Bi.rotation.y=Pt?-De:0;let Ue=Pt?1:Se,ye=Pt?0:fe,ee=Pt?0:De;for(let Ge=0;Ge<Zl;Ge++){let ne=om[Ge],Ie=v(ne.t*.88+.16,ne.t*.88+.38,ze),ae=ne.scale*B(Ie)*(1-w.scatter*.42);if(ae<=.002){_t.scale.setScalar(0),_t.updateMatrix(),Bi.setMatrixAt(Ge,_t.matrix);continue}let Te=ne.cx,qe=ne.cy,le=ne.cz;if(w.scatter>.001){let It=Ws(si,Te,qe,le,ne.scX,ne.scY,ne.scZ,ne.t,ne.phase,Ge+31,w.scatter,nn,De,Me,1);Te=It[0],qe=It[1],le=It[2]}let yt=Te*Ue-le*ye,wt=Te*ye+le*Ue;_t.position.set(yt,qe,wt),_t.rotation.set(.1,-ne.ang+Math.PI*.5+ee,Pt?0:Math.sin(at*1.4+ne.phase)*.04),_t.scale.setScalar(ae),_t.updateMatrix(),Bi.setMatrixAt(Ge,_t.matrix)}Bi.instanceMatrix.needsUpdate=!0}Pt?gc=r0:gc="";let h0=g(.044,.068,w.ribbonPink);lu(Ux,ve,.85,h0,De,ke.position,$?w.ribbonFade:0,w.ribbonPink,!1);let Wx=T((ve-.14)/.86,0,1),Xx=$?w.ribbonFade*g(.65,.24,w.ribbonPink):0;lu(Nx,Wx,.68,.026,De,ke.position,Xx,w.ribbonPink,!1),(!d||(Ya&1)===0||!$)&&lu(cm,ve,.82,h0*1.35,De,ke.position,$?w.ribbonFade*Fe*.55:0,w.ribbonPink,!0),gr.uniforms.uTime.value=at,gr.uniforms.uTreeSpin.value=De;let u0=_e==="CARD_CLOSED"&&An>=.4&&An<1.85?An-.4:-1,qu=_e==="CARD_OPEN"&&mi<1.35?mi:-1,eo=_e==="CARD_CLOSING"?Zn-.72:_e==="WHITE"&&G<4.3?.93+(G-2.85):-1;for(let Ue=0;Ue<mu;Ue++){let ye=fm+Ue,ee=Om[Ue];if(u0>.005){let Ge=T(u0/1.38,0,1),ne=B(T(Ge/.52,0,1)),Ie=L(T((Ge-.44)/.56,0,1)),ae=ee.swirlA+Ge*5.2,Te=(.18+ee.swirlR*.92)*ne*(1-Ie*.72),qe=Math.cos(ae)*Te,le=yi+ee.ly*.55+Ge*.45+Math.sin(ae*2)*.16*ne,yt=Math.sin(ae)*Te,wt=Co+Nt*(ee.lx*Ms*.85)+Mn*(ee.ly*Ms*.85),It=Po+Xt*(ee.lx*Ms*.85)+Kn*(ee.ly*Ms*.85),jt=Io+yn*(ee.lx*Ms*.85)+zn*(ee.ly*Ms*.85),Sn=v(0,.14,Ge)*(1-v(.76,1,Ge)),fn=ee.warmth<.62;Rn(ye,g(qe,wt,Ie),g(le,It,Ie),g(yt,jt,Ie),ee.size*g(.8,1.18,ne),1,fn?.86:.96,fn?.5:1,Sn*.92,ee.shape,at*ee.rotSpd+ee.phase)}else if(ee.isWax&&qu>.005&&qu<1.3){let Ge=T(qu/1.25,0,1),ne=B(Ge),Ie=Co+Nt*(ee.lx*_i)+Mn*(ee.ly*_i)+vi*(ee.lz*_i),ae=Po+Xt*(ee.lx*_i)+Kn*(ee.ly*_i)+wn*(ee.lz*_i),Te=Io+yn*(ee.lx*_i)+zn*(ee.ly*_i)+un*(ee.lz*_i),qe=Ie+(Nt*ee.vx+Mn*ee.vy+vi*ee.vz)*ne*.72,le=ae+(Xt*ee.vx+Kn*ee.vy+wn*ee.vz)*ne*.72-Ge*Ge*.22,yt=Te+(yn*ee.vx+zn*ee.vy+un*ee.vz)*ne*.72,wt=v(0,.08,Ge)*(1-v(.45,1,Ge)),It=ee.warmth<.36;Rn(ye,qe,le,yt,ee.size*g(1.15,.45,Ge),1,It?.24:.86,It?.3:.44,wt*.96,ee.shape,at*ee.rotSpd+ee.phase)}else if(!ee.isWax&&eo>.005&&eo<2.25){let Ge=B(T(eo/.78,0,1)),ne=L(T((eo-.58)/1.15,0,1)),Ie=rs.x+Nt*(ee.lx*_i)+Mn*(ee.ly*_i),ae=rs.y+Xt*(ee.lx*_i)+Kn*(ee.ly*_i),Te=rs.z+yn*(ee.lx*_i)+zn*(ee.ly*_i),qe=ee.swirlA+eo*3.6,le=Ge*(1-ne*.88),yt=Ie+(Nt*(ee.vx*.55+Math.cos(qe)*ee.swirlR*.45)+Mn*(ee.vy*.55+Math.sin(qe)*ee.swirlR*.45)+vi*ee.vz*.65)*le,wt=ae+(Xt*(ee.vx*.55+Math.cos(qe)*ee.swirlR*.45)+Kn*(ee.vy*.55+Math.sin(qe)*ee.swirlR*.45)+wn*ee.vz*.65)*le,It=Te+(yn*(ee.vx*.55+Math.cos(qe)*ee.swirlR*.45)+zn*(ee.vy*.55+Math.sin(qe)*ee.swirlR*.45)+un*ee.vz*.65)*le,jt=Yn.visible?Yn.position.x:rs.x,Sn=Yn.visible?Yn.position.y:rs.y,fn=Yn.visible?Yn.position.z:rs.z,Pn=v(0,.14,eo)*(1-v(1.38,2.22,eo)),Nn=ee.warmth<.54;Rn(ye,g(yt,jt,ne),g(wt,Sn,ne),g(It,fn,ne),ee.size*g(.85,1.25,Ge)*g(1,.55,ne),1,Nn?.88:.96,Nn?.56:1,Pn*.95,ee.shape,at*ee.rotSpd+ee.phase)}else if(_e==="CARD_OPEN"&&Ue>=Mu&&Ue<Mu+42){let Ge=Jr(ee.phase*.159+at*.16),ne=Co+Nt*(ee.lx*Tr*1.45)+Mn*((ee.ly*.35+Ge*.65)*Tr)+vi*.08,Ie=Po+Xt*(ee.lx*Tr*1.45)+Kn*((ee.ly*.35+Ge*.65)*Tr)+wn*.08,ae=Io+yn*(ee.lx*Tr*1.45)+zn*((ee.ly*.35+Ge*.65)*Tr)+un*.08,Te=Math.sin(Ge*Math.PI)*.55*v(.25,.9,mi);Rn(ye,ne,Ie,ae,.042,1,.88,.56,Te,1,at+ee.phase)}else Rn(ye,0,-99,0,0,0,0,0,0,0,0)}let Yx=Q>0&&Q<5.6;for(let Ue=0;Ue<Ql;Ue++){let ye=dm+Ue;if(!Yx){Rn(ye,0,-99,0,0,0,0,0,0,2,0);continue}let ee=Nm[Ue],Ge=(Q-ee.delay*.72)/ee.dur;if(Ge<=0||Ge>=1){Rn(ye,0,-99,0,0,0,0,0,0,2,0);continue}let ne=B(T((Ge-.03)/.76,0,1)),Ie=g(Math.max(ee.dNear+2.5,Za*1.05),ee.dNear*.76,Math.pow(ne,1.05)),ae=Ie*Lu,Te=ae*Du,qe=ee.ang+ee.swirlSgn*ne*.65,le=ee.rNdc*(.28+.96*Math.pow(ne,1.15)),yt=Math.cos(qe)*le,wt=Math.sin(qe)*le,It=rs.x+ee.boxOffX*1.2,jt=rs.y+ee.boxOffZ*1.4,Sn=rs.z,fn=Lt-vi*Ie+Nt*(yt*Te)+Mn*(wt*ae),Pn=zt-wn*Ie+Xt*(yt*Te)+Kn*(wt*ae),Nn=Ut-un*Ie+yn*(yt*Te)+zn*(wt*ae),Qt=v(0,.58,ne),Hn=v(0,.12,Ge)*(1-v(.68,1,Ge)),os=ee.shape===2?.96:ee.shape===1?.92:.45;Rn(ye,g(It,fn,Qt),g(jt,Pn,Qt),g(Sn,Nn,Qt),ee.size*g(.65,1.24,ne),.94,.97,1,Hn*os,ee.shape,at*ee.rotSpd+ee.phase)}if(!$)Gs.setDrawRange(0,yu),ku(0,yu);else{Gs.setDrawRange(0,mr);for(let ne=0;ne<uu;ne++){let Ie=pm+ne,ae=Rm[ne];if(_e!=="WHITE"){let Qt=T(nn/3.4,0,1);if(Qt>0&&Qt<1&&ne<1200){let Hn=ne%1200/1200,os=Math.cos(ae.swirlA)*(1.2*(1-Hn*.7)),Yi=an+Hn*Bn,qi=Math.sin(ae.swirlA)*(1.2*(1-Hn*.7)),Ss=Ws(si,os,Yi,qi,Math.cos(ae.swirlA)*5,(ae.dropRate-.55)*5,Math.sin(ae.swirlA)*5,Hn,ae.swirlA,ne,w.scatter,nn,De,Me,0),Ja=Ss[0]*Se-Ss[2]*fe,Do=Ss[0]*fe+Ss[2]*Se,Ys=v(0,.14,Qt)*(1-v(.55,1,Qt))*.88*Math.min(1,Math.max(w.scatter,Ss[3])*1.4),Ac=w.pinkMix>.35&&ae.shape===2?3:ae.shape;Rn(Ie,Ja,Ss[1],Do,ae.size*(1.12+Ss[3]*.65),g(.92,1,w.pinkMix),g(.96,.48,w.pinkMix),g(1,.74,w.pinkMix),Ys,Ac,at*ae.rotSpd+ae.swirlA)}else Rn(Ie,0,-99,0,0,0,0,0,0,0,0);continue}let Te=pe-ae.lag*.72,qe=1-v(11.7,13.4,G);if(Te<=.165||qe<=.002){Rn(Ie,0,-99,0,0,0,0,0,0,0,0);continue}let le=hm(T(Te,0,1),De),yt=T(ae.lag/.42,0,1),wt=ae.spread*Math.pow(yt,.72)*1.15,It=ae.swirlA+yt*7.5-at*2,jt=-ae.dropRate*yt*yt*1.05,Sn=Math.pow(1-yt,1.25)*v(.165,.21,Te)*qe,fn=le[0]+Math.cos(It)*wt,Pn=Math.max(O+.04,le[1]+jt+Math.sin(It*1.4)*wt*.42),Nn=le[2]+Math.sin(It)*wt;if(ne%5===0&&Te>.22){let Qt=Math.sin(yt*Math.PI)*.42;fn=g(fn,ke.position.x*.85+Math.cos(ae.swirlA)*1.8,Qt),Pn=g(Pn,ke.position.y+(ae.dropRate-.55)*1.9,Qt*.72),Nn=g(Nn,ke.position.z*.78,Qt)}Rn(Ie,fn,Pn,Nn,ae.size*(1.08-.28*yt),.94,.97,1,Sn*(ae.shape===2?.95:.72),ae.shape,at*ae.rotSpd+ae.swirlA)}for(let ne=0;ne<fu;ne++){let Ie=mm+ne,ae=Cm[ne];if(ve<=ae.uRib||w.ribbonFade<=.005){Rn(Ie,0,-99,0,0,0,0,0,0,0,0);continue}let Te=T((ve-ae.uRib)*7.5,0,1),qe=(at*.24+ae.phase)%1,le=ae.maxDrop*g(1,.55,w.ribbonPink)*B(Te)*(.25+.75*qe),yt=Aa(ae.uRib,De,!1,w.ribbonPink),wt=Math.hypot(yt[0],yt[2])||1,It=v(1,.22,qe)*v(0,.14,qe),jt=ae.shape>1.5&&w.ribbonPink>.5?3:ae.shape;Rn(Ie,yt[0]+yt[0]/wt*ae.radOff+Math.sin(at*1.3+ae.phase)*.025,yt[1]-le,yt[2]+yt[2]/wt*ae.radOff+Math.cos(at*1.1+ae.phase)*.025,ae.size,g(.84,1,w.ribbonPink),g(.95,.5,w.ribbonPink),g(1,.76,w.ribbonPink),Te*It*w.ribbonFade*.74*(1-.3*ae.uRib),jt,at*.9+ae.phase)}let Ue=v(6.2,9.6,G)*(1-w.scatter*.55),ye=Bn+1.5;for(let ne=0;ne<du;ne++){let Ie=gm+ne;if(Ue<=.004){Rn(Ie,0,-99,0,0,0,0,0,0,0,0);continue}let ae=Dm[ne],Te=ae.ang0+at*ae.orbSpd,qe=ae.y0+at*ae.riseSpd;qe=an-.1+((qe-(an-.1))%ye+ye)%ye;let le=T((qe-an)/ye,0,1),yt=v(0,.14,le)*v(1,.82,le),wt=ae.rad*(1.06-.34*le)+Math.sin(at*.7+ae.phase)*.22,It=.55+.45*Math.sin(at*2.5+ae.phase),jt=ae.shape===2&&w.pinkMix>.5?3:ae.shape,Sn=g(.92,1,w.pinkMix),fn=g(.97,ae.shape===2?.56:.78,w.pinkMix),Pn=g(1,ae.shape===2?.8:.9,w.pinkMix);Rn(Ie,Math.cos(Te)*wt,qe,Math.sin(Te)*wt,ae.size,Sn,fn,Pn,Ue*yt*ae.alpha*It,jt,at*ae.rotSpd+ae.phase)}for(let ne=0;ne<Vs;ne++){let Ie=$l[ne];for(let ae=0;ae<pu;ae++){let Te=xm+ne*pu+ae;if(!dr||!Lo||!Ie||Ie.liveSc<=.005){Rn(Te,0,-99,0,0,0,0,0,0,0,0);continue}let qe=at*(.9+ae*.25)+Ie.phase+ae*1.57,le=Ie.liveSc*(.36+.24*(ae%2?1:.5)),yt=Ie.liveX+Math.cos(qe)*le,wt=Ie.liveY+Math.sin(at*1.2+Ie.phase+ae*2.1)*Ie.liveSc*.42,It=Ie.liveZ+Math.sin(qe)*le,jt=.55+.45*Math.sin(at*3.5+Ie.phase+ae);Rn(Te,yt,wt,It,Ie.liveSc*.22,1,.96,.88,jt*.85,0,0)}}let ee=Pt?_e==="TO_PINK"?"PINK":"WHITE":"";if(!Pt||Iu!==ee){let ne=Pt?1:Se,Ie=Pt?0:fe;for(let Te=0;Te<ec;Te++){let qe=vm+Te;if(ze<=.05){Rn(qe,0,-99,0,0,0,0,0,0,0,0);continue}let le=Fm[Te],yt=_e==="WHITE"?T((ze-le.t*.88)/.24,0,1):1;if(yt<=.01){Rn(qe,0,-99,0,0,0,0,0,0,0,0);continue}let wt=le.x,It=le.y,jt=le.z,Sn=0;if(w.scatter>.001||Mr>.001){let qi=Ws(si,wt,It,jt,le.scX,le.scY,le.scZ,le.t,le.phase,Te+109,w.scatter,nn,De,Me,0);wt=qi[0],It=qi[1],jt=qi[2],Sn=qi[3]}let fn=wt*ne-jt*Ie,Pn=wt*Ie+jt*ne,Nn=Pt?.9:.62+.38*Math.sin(at*le.spd+le.phase),Qt=1,Hn=g(g(.66,.76,le.warmth),g(.64,.76,le.warmth),w.pinkMix),os=g(g(.14,.28,le.warmth),g(.24,.4,le.warmth),w.pinkMix),Yi=Te%3===0?1:4;Rn(qe,fn,It,Pn,le.size*(1+Sn*.35),Qt,Hn,os,B(yt)*Nn*(Yi>3?.68:.96),Yi,le.phase,Pt?le.phase+1:0)}for(let Te=0;Te<cu;Te++){let qe=ym+Te,le=wm[Te];if(ze<=.001){Rn(qe,0,-99,0,0,0,0,0,0,0,0);continue}let yt=T((ze-le.t*.88)/.26,0,1);if(yt<=.002){Rn(qe,0,-99,0,0,0,0,0,0,0,0);continue}let wt=B(yt),It=le.x,jt=le.y,Sn=le.z,fn=0;if(yt<.999){let Do=(1-wt)*2.1,Ys=Math.cos(Do),Ac=Math.sin(Do),f0=It*g(1.4,1,wt),d0=Sn*g(1.4,1,wt);It=f0*Ys-d0*Ac,Sn=f0*Ac+d0*Ys,jt-=(1-wt)*.42}else if(w.scatter>.001||Mr>.001){let Do=T(w.scatter*(.88+.26*Math.sin(le.phase+le.t*3)),0,1.12),Ys=Ws(si,It,jt,Sn,le.scX,le.scY,le.scZ,le.t,le.phase,Te,Do,nn,De,Me,0);It=Ys[0],jt=Ys[1],Sn=Ys[2],fn=Ys[3]}let Pn=It*ne-Sn*Ie,Nn=It*Ie+Sn*ne,Qt=T(w.pinkMix*1.35-(1-le.t)*.22,0,1),Hn=le.shape;Hn>1.5&&Qt>.45&&(Hn=3);let os=Pt?.96:Hn>.5?.45+.85*Math.pow(.5+.5*Math.sin(at*2.8+le.phase),2.2):.72+.28*Math.sin(at*1.9+le.phase),Yi=g(le.kind<.5?.96:.74,1,Qt),qi=g(le.kind<.5?.99:.91,le.kind<.4?.72:.42,Qt),Ss=g(1,le.kind<.4?.86:.68,Qt),Ja=(Hn>.5?.92:.62)*os*g(1,.55,Qt*(1-w.scatter))*v(0,.3,yt)*g(1,.88,fn);Rn(qe,Pn,jt,Nn,le.size*(d?1.16:1)*(1+w.scatter*.28+fn*.22),Yi,qi,Ss,Math.min(1,Ja),Hn,Pt?le.phase:at*le.rotSpd+le.phase,Pt?le.phase+1:0)}let ae=v(.15,1.25,w.pinkMix);for(let Te=0;Te<hu;Te++){let qe=Mm+Te;if(ae<=.005){Rn(qe,0,-99,0,0,0,0,0,0,3,0);continue}let le=Am[Te],yt=w.scatter,wt=Pt?le.phase:at*.22+le.phase,It=le.x+Math.cos(wt)*.08*(1-yt),jt=le.y+(Pt?0:Math.sin(at*.9+le.phase)*.07*(1-yt)),Sn=le.z+Math.sin(wt)*.08*(1-yt),fn=Ws(si,It,jt,Sn,le.scX,le.scY,le.scZ,le.t,le.phase,Te,yt,nn,De,Me,0),Pn=fn[0],Nn=fn[1],Qt=fn[2],Hn=fn[3],os=Pt?.88:.68+.32*Math.sin(at*2.2+le.phase),Yi=le.kind<.32,qi=Yi?1:.98,Ss=Yi?.72:le.kind<.72?.38:.22,Ja=Yi?.86:le.kind<.72?.68:.52;Rn(qe,Pn*ne-Qt*Ie,Nn,Pn*Ie+Qt*ne,le.size*g(.95,1.48,Math.max(yt,Hn)),qi,Ss,Ja,Math.min(1,ae*os*g(.76,1.05,Math.max(yt,Hn))),3,Pt?le.phase:at*le.rotSpd+le.phase+Hn*2.4,Pt?le.phase+1:0)}Iu=Pt?ee:"",ku(0,mr)}else ku(0,_m)}if(Ne&&ct)try{ct.render()}catch(Ue){Ne=!1,V.render(xe,ke)}else V.render(xe,ke);if(Ya===4&&_e==="IDLE"&&!Ee){try{let Ue=V.domElement.width,ye=V.domElement.height;if(Ue>=32&&ye>=32){let ne=new Uint8Array(2304);J.readPixels(Math.floor((Ue-24)*.5),Math.floor((ye-24)*.5),24,24,J.RGBA,J.UNSIGNED_BYTE,ne);let Ie=0;for(let ae=0;ae<ne.length;ae+=4)Ie+=ne[ae]+ne[ae+1]+ne[ae+2];if(Ie<80){if(Ne){Ne=!1,V.render(xe,ke),J.readPixels(Math.floor((Ue-24)*.5),Math.floor((ye-24)*.5),24,24,J.RGBA,J.UNSIGNED_BYTE,ne),Ie=0;for(let ae=0;ae<ne.length;ae+=4)Ie+=ne[ae]+ne[ae+1]+ne[ae+2]}if(Ie<80){Ee=!0;try{V.dispose()}catch(ae){}l();return}}}}catch(Ue){}window.__XMAS_BOOTED__=!0}else Ya>=4&&!Ee&&(window.__XMAS_BOOTED__=!0)},c=!!window.__VIDEO_EXPORT_MODE__,h=navigator.userAgent||"",f=c?!1:/MicroMessenger|QQ\/|Weibo|DingTalk/i.test(h),d=c?!1:/Android|iPhone|iPad|iPod|Mobile|MicroMessenger/i.test(h)||window.matchMedia&&window.matchMedia("(pointer: coarse)").matches||Math.min(window.innerWidth||9999,window.innerHeight||9999)<=680,m=d||f,y=20261225,D=()=>({w:Math.max(1,r.clientWidth||window.innerWidth||390),h:Math.max(1,r.clientHeight||window.innerHeight||844)}),F=D(),A=F.w,b=F.h,N=c?2:d?Math.min(window.devicePixelRatio||1.25,1.35):Math.min(window.devicePixelRatio||1.5,2),j=c?2:Math.min(window.devicePixelRatio||1,N),V;try{V=new _h({antialias:!m,powerPreference:m?"default":"high-performance",alpha:!1,preserveDrawingBuffer:c})}catch(x){l();return}let J=V.getContext();if(!J){V.dispose(),l();return}let te=me(J);V.setPixelRatio(Math.min(window.devicePixelRatio||1,N)),V.setSize(F.w,F.h),V.toneMapping=Dl,V.toneMappingExposure=m?1.04:.96,V.outputColorSpace=Fn,r.appendChild(V.domElement);let Ee=!1;V.domElement.addEventListener("webglcontextlost",x=>{x.preventDefault(),Ee||(Ee=!0,l())},!1);let ie=J.getParameter(J.ALIASED_POINT_SIZE_RANGE)||[1,128],Ve=Math.min(ie[1]||128,220),et=Math.min(V.capabilities&&V.capabilities.getMaxAnisotropy?V.capabilities.getMaxAnisotropy():4,16),xe=new _l;xe.background=new ce(0);let ke=new $n(42,F.w/F.h,.1,160),X=sn(F.w,F.h);ke.fov=X.fov,ke.aspect=X.aspect,ke.updateProjectionMatrix();let it=!1;if(te&&!f)try{xe.environment=Le(V),it=!0}catch(x){console.warn("PMREM fallback:",x)}let Oe=new Fh(10139872,it?.14:.34);xe.add(Oe);let vt=new Uh(14479103,2109512,it?0:.72);xe.add(vt);let At=new cr(16777215,it?2.15:2.65);At.position.set(5.5,7.2,5.8),xe.add(At);let Tt=new cr(9490175,it?1.55:1.95);Tt.position.set(-6,4.8,-4.5),xe.add(Tt);let Kt=new cr(12113141,it?.55:1.05);Kt.position.set(3.5,-2,-5.5),xe.add(Kt);let ge=new cr(15660799,it?0:.72);ge.position.set(-2.5,2.5,7),xe.add(ge);let Ce=new ms(12773119,1.55,10.5,1.6);Ce.position.set(0,.1,.25),xe.add(Ce);let I=new ms(15661311,0,4.8,1.4);I.position.set(.35,3.65,1.95),xe.add(I);let ct=null,be=null,Ne=!m&&te;if(Ne)try{ct=new Kh(V),ct.addPass(new Jh(xe,ke)),be=new Ma(new Re(Math.max(1,Math.floor(F.w*.5)),Math.max(1,Math.floor(F.h*.5))),.26,.3,.94),ct.addPass(be),ct.addPass(new $h)}catch(x){Ne=!1,ct=null}let He=new Wh,Et=11,st=0;async function Y(x,R=4,S=null){let P;for(let k=0;k<R;k++)try{let w=await fetch(x,{cache:"force-cache"});if(!w.ok)throw new Error("HTTP "+w.status);let q=parseInt(w.headers.get("content-length")||"0",10);if(S&&w.body&&typeof w.body.getReader=="function"){let G=w.body.getReader(),ue=[],Q=0;for(;;){let{done:Be,value:Je}=await G.read();if(Be)break;ue.push(Je),Q+=Je.byteLength;let Ae=q>0?q:56e4;S(Math.min(.99,Q/Ae))}let W=new Uint8Array(Q),$e=0;for(let Be of ue)W.set(Be,$e),$e+=Be.byteLength;return S(1),W.buffer}let $=await w.arrayBuffer();return S&&S(1),$}catch(w){P=w,k+1<R&&await new Promise(q=>setTimeout(q,400*(k+1)))}throw P}async function re(x,R,S,P,k=null){let w=await Y(x,4,P||k?W=>{P&&o(R+W*S),k&&k(W)}:null),$=new DataView(w).getUint32(0,!0),G=new TextDecoder("utf-8").decode(new Uint8Array(w,4,$)),ue=JSON.parse(G),Q=4+$;for(let W of ue)n[W.k]={buf:w.slice(Q+W.o,Q+W.o+W.l),mime:W.m||"application/octet-stream"}}async function de(x,R=!1){let S;if(s&&s[x])S=M(s[x]);else if(n[x])S=n[x].buf;else if(e&&e[x])S=await Y(e[x],3);else throw new Error("Missing GLB asset: "+x);return new Promise((P,k)=>{He.parse(S,"",w=>{R&&C(),P(w.scene)},k)})}t&&t.act1&&await re(t.act1,10,74,!0),o(88);let[we,ot,Mt,Rt,dt,tn,Ot,En,z,Ke,se]=await Promise.race([Promise.all([de("gift_base",!0),de("gift_lid",!0),de("wax_seal",!0),rt("card_window_bg","image/jpeg",!0,!0),rt("card_cover_frame","image/jpeg",!0,!0),rt("card_cover_foil","image/jpeg",!1,!0),rt("card_left","image/jpeg",!0,!0),rt("card_left_foil","image/jpeg",!1,!0),rt("card_right","image/jpeg",!0,!0),rt("card_right_foil","image/jpeg",!1,!0),rt("cycles_snowflake_sprite","image/png",!0,!0)]),new Promise((x,R)=>setTimeout(()=>R(new Error("STAGE1_TIMEOUT")),t?25e3:12e3))]),he=oe(!0);o(96);let Gt=Ft(),Ri=new da(new Uint8Array([0,0,0,0]),1,1);Ri.needsUpdate=!0;let li=null,_o=Ri,vo=Ri,an=-2.55,Bn=5.75,ui=2.48,Oi=new Tn;xe.add(Oi);let ks=_({color:new ce(14477045),metalness:.08,roughness:.28,bumpMap:Gt.bumpMap,bumpScale:.008,clearcoat:.65,clearcoatRoughness:.16,envMapIntensity:1.5}),Ol=new wi({color:new ce(1316900),metalness:.02,roughness:.88}),Hs=_({color:new ce(16054527),metalness:.45,roughness:.16,bumpMap:Gt.bumpMap,bumpScale:.015,roughnessMap:Gt.roughnessMap,clearcoat:1,clearcoatRoughness:.08,envMapIntensity:2});xs(we),xs(ot),Oi.add(we);let fr=new ms(13955327,0,2.8,1.8);fr.position.set(0,.04,0),Oi.add(fr);let Gr=new Tn;Gr.position.set(0,.33,0),Gr.add(ot),Oi.add(Gr);let Wr=new Tn;xe.add(Wr);let Bl=we.clone(!0),E=ot.clone(!0),H=new wi({color:new ce(10011372),emissive:new ce(3826836),emissiveIntensity:.22,roughness:.35,metalness:.14,transparent:!0,opacity:.21,depthWrite:!1}),Z=new wi({color:new ce(15660799),emissive:new ce(7379140),emissiveIntensity:.3,roughness:.22,metalness:.35,transparent:!0,opacity:.27,depthWrite:!1});xs(Bl,H,Z),xs(E,H,Z),Wr.add(Bl);let K=new Tn;K.position.set(0,.33,0),K.add(E),Wr.add(K),Wr.traverse(x=>{x.isMesh&&(x.renderOrder=-22)});let O=an-.16,Pe=new on({uniforms:{uTime:{value:0},uPinkMix:{value:0},uWorldVis:{value:0},uLinearize:{value:Ne?1:0}},vertexShader:`
      varying vec3 vDir;
      void main() {
        vDir = normalize(position);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      varying vec3 vDir;
      uniform float uTime;
      uniform float uPinkMix;
      uniform float uWorldVis;
      uniform float uLinearize;
      void main() {
        if (uWorldVis <= 0.003) { gl_FragColor = vec4(0.0, 0.0, 0.0, 1.0); return; }
        float h = vDir.y;
        float hPos = max(h, 0.0);

        // Rich velvety starlit Nordic Christmas night sky -> awakens smoothly out of pure obsidian black!
        vec3 wZenith  = vec3(0.035, 0.068, 0.145);
        vec3 wMid     = vec3(0.075, 0.145, 0.265);
        vec3 wHoriz   = vec3(0.155, 0.245, 0.355);
        vec3 wWarmRim = vec3(0.360, 0.240, 0.145);

        vec3 pZenith  = vec3(0.115, 0.042, 0.145);
        vec3 pMid     = vec3(0.215, 0.075, 0.195);
        vec3 pHoriz   = vec3(0.335, 0.145, 0.245);
        vec3 pWarmRim = vec3(0.420, 0.220, 0.215);

        vec3 zen = mix(wZenith,  pZenith,  uPinkMix);
        vec3 mid = mix(wMid,     pMid,     uPinkMix);
        vec3 hor = mix(wHoriz,   pHoriz,   uPinkMix);
        vec3 wrm = mix(wWarmRim, pWarmRim, uPinkMix);

        vec3 col = mix(hor, mid, smoothstep(0.0, 0.28, hPos));
        col = mix(col, zen, smoothstep(0.22, 0.80, hPos));

        float horBand = exp(-pow((h - 0.025) * 10.0, 2.0));
        col += wrm * horBand * 0.34;

        float az = atan(vDir.z, vDir.x);
        float aurBand = smoothstep(0.08, 0.28, hPos) * smoothstep(0.70, 0.34, hPos);
        float w1 = sin(az * 3.0 + uTime * 0.16 + sin(az * 2.0 - uTime * 0.11) * 1.45);
        float w2 = sin(az * 5.0 - uTime * 0.20 + hPos * 8.5);
        float curtain = pow(max(0.0, 0.54 + 0.46 * w1), 2.8) * (0.58 + 0.42 * w2) * aurBand;
        vec3 aurCol = mix(
          mix(vec3(0.16, 0.62, 0.68), vec3(0.36, 0.58, 0.95), smoothstep(0.20, 0.54, hPos)),
          mix(vec3(0.88, 0.34, 0.66), vec3(0.98, 0.62, 0.78), smoothstep(0.20, 0.54, hPos)),
          uPinkMix
        );
        col += aurCol * curtain * 0.26;

        float belowBlend = smoothstep(0.02, -0.22, h);
        col = mix(col, zen * 0.52, belowBlend);

        // Awaken gracefully from pure #000000 as the comet builds the Christmas tree!
        col *= uWorldVis;
        col = mix(col, pow(max(col, vec3(0.0)), vec3(2.2)), uLinearize);
        gl_FragColor = vec4(col, 1.0);
      }
    `,side:hi,depthWrite:!1}),Xe=new Vt(new xa(62,36,20),Pe);Xe.position.y=O,Xe.renderOrder=-50,Xe.visible=!1,xe.add(Xe);let pt=new on({uniforms:{uPanoTex:{value:vo},uTime:{value:0},uPinkMix:{value:0},uWorldVis:{value:0},uLinearize:{value:Ne?1:0}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform sampler2D uPanoTex;
      uniform float uTime;
      uniform float uPinkMix;
      uniform float uWorldVis;
      uniform float uLinearize;
      varying vec2 vUv;

      void main() {
        if (uWorldVis <= 0.003) discard;
        // Subtle water ripple distortion on lower ice-reflection hemisphere (vUv.y < 0.5)
        float isRef = step(vUv.y, 0.5);
        float ripple = isRef * sin((0.5 - vUv.y) * 140.0 + uTime * 2.1 + vUv.x * 48.0) * 0.0014;
        vec4 tex = texture2D(uPanoTex, vec2(fract(vUv.x + ripple), vUv.y));
        float a = tex.a * uWorldVis;
        if (a <= 0.004) discard;

        // Detect warm 2800K golden chalet windows & golden water reflections so they stay blazing warm even in Pink Mode!
        float isWarm = smoothstep(0.10, 0.34, tex.r - tex.b);
        float twinkle = mix(1.0, 0.86 + 0.14 * sin(uTime * 2.4 + vUv.x * 165.0), isWarm);

        // Harmonize cool alpine blue pixels -> romantic velvety twilight rose-plum in Pink Mode while preserving warm gold cabins!
        float lum = dot(tex.rgb, vec3(0.299, 0.587, 0.114));
        vec3 pinkTinted = vec3(lum * 1.18 + 0.025, lum * 0.44 + 0.008, lum * 0.90 + 0.022);
        vec3 col = mix(tex.rgb, pinkTinted, uPinkMix * (1.0 - isWarm));
        col *= twinkle;

        col = mix(col, pow(max(col, vec3(0.0)), vec3(2.2)), uLinearize);
        gl_FragColor = vec4(col, a);
      }
    `,transparent:!0,depthWrite:!1,side:hi}),ut=new Vt(new wl(29,29,17.5,64,1,!0),pt);ut.position.y=O,ut.renderOrder=-30,ut.visible=!1,xe.add(ut);let Ct=new Tn;xe.add(Ct);let Dt=new Tn;xe.add(Dt);let mt=_({color:new ce(13821176),metalness:.1,roughness:.26,clearcoat:.7,envMapIntensity:1.5}),Jt=_({color:new ce(15660543),metalness:.08,roughness:.24,clearcoat:.75,envMapIntensity:1.6}),cn=_({color:new ce(16777215),metalness:.48,roughness:.14,clearcoat:1,emissive:new ce(4876938),emissiveIntensity:.2,envMapIntensity:2}),pn=new wi({color:new ce(10406133),emissive:new ce(4880040),emissiveIntensity:.28,roughness:.42,metalness:.12,transparent:!0,opacity:.16,blending:Ei,depthWrite:!1}),ti=new wi({color:new ce(15661055),emissive:new ce(8169688),emissiveIntensity:.36,roughness:.25,metalness:.28,transparent:!0,opacity:.22,blending:Ei,depthWrite:!1}),gt=[{x:-2.42,z:1.88,sc:.46,yaw:.46,mat:mt},{x:2.36,z:1.94,sc:.5,yaw:-.58,mat:Jt},{x:-3.12,z:.88,sc:.36,yaw:.96,mat:Jt},{x:3.04,z:.76,sc:.38,yaw:-.92,mat:mt},{x:-1.32,z:2.42,sc:.32,yaw:.22,mat:Jt}].map(x=>{let R=new Tn,S=we.clone(!0),P=ot.clone(!0);P.position.set(0,.33,0),xs(S,x.mat,cn),xs(P,x.mat,cn),R.add(S),R.add(P),R.position.set(x.x,O+.14,x.z),R.rotation.y=x.yaw,R.scale.setScalar(1e-4),R.visible=!1,Ct.add(R);let k=new Tn,w=we.clone(!0),q=ot.clone(!0);return q.position.set(0,.33,0),xs(w,pn,ti),xs(q,pn,ti),k.add(w),k.add(q),k.position.set(x.x,O-.14,x.z),k.rotation.y=x.yaw,k.scale.set(1e-4,-1e-4,1e-4),k.visible=!1,k.traverse($=>{$.isMesh&&($.renderOrder=-20)}),Dt.add(k),{group:R,refGroup:k,spec:x}}),ni=new on({uniforms:{uIceTex:{value:_o},uTime:{value:0},uPinkMix:{value:0},uTreeGlow:{value:.25},uRippleT:{value:0},uFreezeR:{value:0},uLinearize:{value:Ne?1:0}},vertexShader:`
      varying vec3 vWorld;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorld = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      uniform sampler2D uIceTex;
      uniform float uTime;
      uniform float uPinkMix;
      uniform float uTreeGlow;
      uniform float uRippleT;
      uniform float uFreezeR;
      uniform float uLinearize;
      varying vec3 vWorld;

      void main() {
        if (uFreezeR <= 0.01) discard;
        vec2 xz = vWorld.xz;
        float r = length(xz);
        // Radial crystallization wave mask expanding from the comet's ice-kiss point!
        float freezeMask = smoothstep(uFreezeR + 0.85, max(uFreezeR - 1.45, 0.0), r);
        float outerFade  = smoothstep(28.6, 12.5, r) * freezeMask;
        if (outerFade <= 0.002) discard;

        // Crisp multi-scale Baikal glacier cracks & bubbles
        vec2 uv1 = xz * 0.165;
        vec2 uv2 = vec2(xz.x * 0.34 - xz.y * 0.20, xz.x * 0.20 + xz.y * 0.34) * 0.82;
        vec3 s1 = texture2D(uIceTex, uv1).rgb;
        vec3 s2 = texture2D(uIceTex, uv2).rgb;

        float crackDeep   = clamp(s1.r * 0.86 + s2.r * 0.42, 0.0, 1.0);
        float scratchFine = clamp(s1.g * 0.60 + s2.g * 0.65, 0.0, 1.0);
        float bubbles     = clamp(s1.b * 0.68 + s2.b * 0.58, 0.0, 1.0);

        vec3 V = normalize(cameraPosition - vWorld);
        float fresnel = pow(1.0 - clamp(V.y, 0.0, 1.0), 3.0);

        vec3 deepIce = mix(vec3(0.025, 0.068, 0.135), vec3(0.105, 0.035, 0.112), uPinkMix);
        vec3 midIce  = mix(vec3(0.075, 0.162, 0.278), vec3(0.225, 0.078, 0.198), uPinkMix);
        vec3 crackHi = mix(vec3(0.72,  0.88,  1.00),  vec3(1.00,  0.74,  0.88),  uPinkMix);
        vec3 frostHi = mix(vec3(0.54,  0.76,  0.94),  vec3(0.92,  0.64,  0.82),  uPinkMix);
        vec3 skyRef  = mix(vec3(0.12,  0.21,  0.34),  vec3(0.26,  0.11,  0.21),  uPinkMix);
        vec3 warmRef = vec3(0.98, 0.74, 0.38);

        float poolCenter = exp(-r * r * (0.28 - 0.16 * uTreeGlow));
        vec3 col = mix(deepIce, midIce, clamp(poolCenter * 1.05 + bubbles * 0.36, 0.0, 1.0));
        col += frostHi * (bubbles * 0.15) * (0.35 + 0.65 * poolCenter);

        float lightReach = 0.24 + 0.76 * exp(-r * r * 0.06);
        col += crackHi * pow(crackDeep, 1.38) * 0.48 * lightReach;
        col += frostHi * scratchFine * 0.22 * lightReach;

        col = mix(col, skyRef, fresnel * 0.48);
        col += warmRef * (poolCenter * 0.16 * uTreeGlow + fresnel * 0.09);

        // Blazing starlight crystallization frontier right along the expanding freeze edge!
        float freezeFront = exp(-pow((r - uFreezeR) * 1.35, 2.0)) * smoothstep(29.2, 20.0, uFreezeR) * smoothstep(0.1, 1.0, uFreezeR);
        col += mix(vec3(0.84, 0.96, 1.0), vec3(1.0, 0.88, 0.62), 0.32) * freezeFront * (1.05 + crackDeep * 1.15);

        if (uRippleT > 0.005) {
          float waveR = uRippleT * 10.5;
          float ring = exp(-pow((r - waveR) * 2.0, 2.0)) * (1.0 - smoothstep(0.55, 1.0, uRippleT));
          float ring2 = exp(-pow((r - waveR * 0.64) * 2.4, 2.0)) * (1.0 - smoothstep(0.65, 1.0, uRippleT)) * 0.62;
          col += mix(vec3(0.84, 0.95, 1.0), vec3(1.0, 0.86, 0.60), 0.35) * (ring + ring2) * (0.95 + crackDeep * 0.85);
        }

        float snowEdge = smoothstep(11.5, 24.5, r);
        col = mix(col, mix(vec3(0.14, 0.22, 0.34), vec3(0.28, 0.13, 0.24), uPinkMix), snowEdge * 0.36);

        col = mix(col, pow(max(col, vec3(0.0)), vec3(2.2)), uLinearize);
        gl_FragColor = vec4(col, outerFade * 0.96);
      }
    `,transparent:!0,depthWrite:!1}),Wt=new Vt(new El(28.8,64),ni);Wt.rotation.x=-Math.PI*.5,Wt.position.y=O-.012,Wt.renderOrder=-35,Wt.visible=!1,xe.add(Wt);let fi=new on({uniforms:{uTime:{value:0},uPinkMix:{value:0},uAlpha:{value:0}},vertexShader:`
      varying vec3 vWorld;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorld = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      varying vec3 vWorld;
      uniform float uTime;
      uniform float uPinkMix;
      uniform float uAlpha;
      void main() {
        if (uAlpha <= 0.003) discard;
        vec2 xz = vWorld.xz;
        float r = length(xz);
        float edgeFade = smoothstep(9.2, 2.0, r);
        if (edgeFade <= 0.002) discard;

        float rippleA = 0.5 + 0.5 * sin(r * 9.5 - uTime * 1.15);
        float rippleB = 0.5 + 0.5 * sin(xz.y * 15.0 + uTime * 1.65 + sin(xz.x * 2.4) * 1.2);
        float waveSheen = mix(0.55, 1.0, rippleB) * (0.65 + 0.35 * rippleA);

        float centerPool = exp(-r * r * 0.13) * 0.42;
        float ring1 = exp(-pow((r - 2.65) * 3.4, 2.0)) * 0.28;
        float ring2 = exp(-pow((r - 3.95) * 3.0, 2.0)) * 0.18;

        float inten = (centerPool * waveSheen + (ring1 + ring2) * (0.68 + 0.32 * rippleA)) * edgeFade * uAlpha;
        vec3 baseCol = mix(vec3(0.56, 0.80, 1.0), vec3(1.0, 0.50, 0.78), uPinkMix);
        vec3 hiCol   = mix(vec3(0.95, 0.97, 1.0), vec3(1.0, 0.86, 0.94), uPinkMix);
        vec3 col = mix(baseCol, hiCol, clamp(centerPool * 2.4 + ring1 * 2.0, 0.0, 1.0));
        gl_FragColor = vec4(col * inten, inten);
      }
    `,transparent:!0,depthWrite:!1,blending:Ei}),Ci=new Vt(new El(9.6,72),fi);Ci.rotation.x=-Math.PI*.5,Ci.position.y=O,Ci.renderOrder=-15,Ci.visible=!1,xe.add(Ci);let kn=new Tn;xe.add(kn);let Ls=new on({uniforms:{uPinkMix:{value:0},uAlpha:{value:0}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      varying vec2 vUv;
      uniform float uPinkMix;
      uniform float uAlpha;
      void main() {
        if (uAlpha <= 0.003) discard;
        // vUv.y = 0 at ground, 1 at tip; vUv.x = 0.5 centerline
        float y = vUv.y;
        float x = abs(vUv.x - 0.5) * 2.0;

        // Multi-tier conifer silhouette width envelope with soft f/1.4 DSLR bokeh blur!
        float tierWave = fract(y * 5.2);
        float tierFlare = 0.72 + 0.34 * pow(1.0 - tierWave, 0.65);
        float halfW = pow(max(1.0 - y, 0.0), 0.86) * 0.84 * tierFlare;

        // Soft feathered out-of-focus silhouette mask (genuine f/1.4 shallow DOF blur, ZERO crisp edges!)
        float blurEdge = 0.22 + 0.08 * y;
        float mask = smoothstep(halfW + blurEdge, max(halfW - blurEdge, 0.0), x) * smoothstep(0.0, 0.10, y) * smoothstep(1.0, 0.86, y);
        if (mask <= 0.004) discard;

        // Soft misty twilight pine silhouette blending seamlessly into alpine shoreline
        float rim = smoothstep(halfW * 0.36, halfW + 0.06, x) * mask;
        vec3 coreCol = mix(vec3(0.025, 0.055, 0.115), vec3(0.11, 0.035, 0.09), uPinkMix);
        vec3 rimCol  = mix(vec3(0.18, 0.34, 0.56), vec3(0.52, 0.20, 0.38), uPinkMix);
        vec3 col = mix(coreCol, rimCol, rim * 0.48 + y * 0.18);

        float a = mask * uAlpha * (0.34 + 0.16 * rim);
        gl_FragColor = vec4(col, a);
      }
    `,transparent:!0,depthWrite:!1,side:bi}),vn=[{x:-11.4,z:-11.8,h:3.3,w:1.95},{x:-9,z:-10.4,h:2.6,w:1.6},{x:-6.8,z:-9.4,h:3.1,w:1.85},{x:-4.6,z:-10.6,h:2.4,w:1.48},{x:-3.2,z:-12.4,h:2.7,w:1.62},{x:3.3,z:-12.2,h:2.6,w:1.58},{x:4.8,z:-10.5,h:2.4,w:1.48},{x:7,z:-9.2,h:3.2,w:1.9},{x:9.2,z:-10.5,h:2.7,w:1.64},{x:11.6,z:-11.6,h:3.4,w:2}],Gi=[];for(let x of vn){let R=new Vt(new Vi(x.w,x.h),Ls);R.position.set(x.x,O+x.h*.48,x.z),R.renderOrder=-18,kn.add(R),Gi.push(R);let S=new Vt(new Vi(x.w*1.05,x.h*.62),Ls);S.position.set(x.x,O-x.h*.3,x.z),S.scale.y=-1,S.renderOrder=-18,kn.add(S),Gi.push(S)}kn.visible=!1;let $t=1,rn=1140/840,ci=.022,mn=new Tn;mn.visible=!1,xe.add(mn);let Wi=new Tn;mn.add(Wi);let Sa=_({color:new ce(15517812),metalness:.94,roughness:.18,clearcoat:.85,clearcoatRoughness:.12,emissive:new ce(3811338),emissiveIntensity:.16,envMapIntensity:2.6}),zl=[],Qh=new wi({color:new ce(16777215),map:Rt,emissive:new ce(16777215),emissiveMap:Rt,emissiveIntensity:Ne?.34:.48,roughness:.72,metalness:.04}),eu=jh(dt,tn),Zp=jh(Ot,En),Kp=jh(z,Ke),wx=[eu,Zp,Kp,Qh],Jp=new Vt(new wl(.015,.015,rn+.006,12),Sa);Jp.position.set(0,0,.002),Wi.add(Jp);let kl=new Tn;Wi.add(kl);let $p=new Vt(new sr($t,rn,ci),Sa);$p.position.set($t*.5,0,-ci*.55),kl.add($p);let jp=new Vt(new Vi($t-.006,rn-.006),Kp);jp.position.set($t*.5,0,.002),kl.add(jp);let tu=new Vt(new Vi($t-.006,rn-.006),eu);tu.position.set($t*.5,0,-ci-.002),tu.rotation.y=Math.PI,kl.add(tu);let Ds=new Tn;Ds.position.set(0,0,.006),Wi.add(Ds);let Xr=new Al;Xr.moveTo(-$t*.5,-rn*.5),Xr.lineTo($t*.5,-rn*.5),Xr.lineTo($t*.5,rn*.5),Xr.lineTo(-$t*.5,rn*.5),Xr.closePath();let yo=new ga;yo.moveTo(-.28,-.175),yo.lineTo(-.28,.145),yo.absarc(0,.145,.28,Math.PI,0,!0),yo.lineTo(.28,-.175),yo.closePath(),Xr.holes.push(yo);let Hl=new Ch(Xr,{depth:ci,bevelEnabled:!0,bevelThickness:.0038,bevelSize:.0038,bevelSegments:2,curveSegments:36});{let x=Hl.attributes.position,R=Hl.attributes.uv;for(let S=0;S<x.count;S++)R.setXY(S,(x.getX(S)+$t*.5)/$t,(x.getY(S)+rn*.5)/rn);R.needsUpdate=!0,Hl.translate($t*.5,0,.002)}let Ax=new Vt(Hl,[eu,Sa]);Ds.add(Ax);let Qp=new Vi($t*.96,rn*.96);{let x=Qp.attributes.uv;for(let R=0;R<x.count;R++)x.setXY(R,g(.02,.98,x.getX(R)),g(.02,.98,x.getY(R)));x.needsUpdate=!0}let em=new Vt(Qp,Qh);em.position.set($t*.5,0,8e-4),Ds.add(em);let nu=new Vt(new Vi($t-.006,rn-.006),Zp);nu.position.set($t*.5,0,-.0025),nu.rotation.y=Math.PI,Ds.add(nu);let Rx=new sr(.115,.012,.006),Cx=new sr(.012,.115,.006),Px=[[.068,rn*.5-.068,1,-1],[$t-.068,rn*.5-.068,-1,-1],[.068,-rn*.5+.068,1,1],[$t-.068,-rn*.5+.068,-1,1]];for(let[x,R,S,P]of Px){let k=new Tn,w=new Vt(Rx,Sa);w.position.set(S*.052,0,0);let q=new Vt(Cx,Sa);q.position.set(0,P*.052,0),k.add(w,q),k.position.set(x,R,ci+.007),Ds.add(k)}let tm=_({color:new ce(9308436),metalness:.06,roughness:.17,clearcoat:1,clearcoatRoughness:.06,emissive:new ce(4850696),emissiveIntensity:.24,envMapIntensity:2}),Ix=_({color:new ce(16110206),metalness:.94,roughness:.2,clearcoat:.75,emissive:new ce(4994062),emissiveIntensity:.2,envMapIntensity:2.6});Mt.traverse(x=>{if(!x.isMesh)return;let R=(x.material&&x.material.name||"")+" "+(x.name||"");x.material=R.includes("Gold")?Ix:tm});let ts=new Tn;Mt.rotation.set(Math.PI*.5,0,0),ts.add(Mt),ts.position.set($t*.875,-.02,ci+.006),ts.scale.setScalar(.132),Ds.add(ts);let nm=new on({uniforms:{uAlpha:{value:0}},vertexShader:`
      varying vec2 vUv;
      void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
    `,fragmentShader:`
      varying vec2 vUv;
      uniform float uAlpha;
      void main() {
        if (uAlpha <= 0.004) discard;
        vec2 p = vUv * 2.0 - 1.0;
        float r2 = dot(p, p);
        if (r2 > 0.98) discard;
        float halo = exp(-r2 * 6.8) * 0.65 + exp(-r2 * 18.0) * 0.95;
        float ax = exp(-abs(p.y) * 14.0) * exp(-abs(p.x) * 3.0) * 0.45;
        float ay = exp(-abs(p.x) * 14.0) * exp(-abs(p.y) * 3.0) * 0.45;
        vec3 col = mix(vec3(1.0, 0.88, 0.58), vec3(1.0, 0.98, 0.94), exp(-r2 * 10.0));
        float a = (halo + ax + ay) * smoothstep(0.98, 0.50, sqrt(r2)) * uAlpha;
        gl_FragColor = vec4(col * a, a);
      }
    `,transparent:!0,depthWrite:!1,blending:Ei}),Us=new Vt(new Vi(1.9,1.9),nm);Us.position.set(0,0,.06),Us.renderOrder=12,Us.visible=!1,mn.add(Us);let ba=new ms(16774366,0,4.8,1.4);ba.position.set(-.25,.45,1.45),mn.add(ba);let Mo=new ms(16770736,0,4.5,1.2);Mo.position.set(.6,.35,1.35),mn.add(Mo);let Yn=new Tn;Yn.visible=!1,xe.add(Yn);let im=new Vt(new xa(.068,16,12),new Ni({color:16777215,transparent:!0,opacity:.96,blending:Ei,depthWrite:!1}));im.renderOrder=13,Yn.add(im);let Ta=new on({uniforms:{uTime:{value:0},uAlpha:{value:1}},vertexShader:`
      varying vec2 vUv;
      void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
    `,fragmentShader:`
      varying vec2 vUv;
      uniform float uTime;
      uniform float uAlpha;
      void main() {
        vec2 p = vUv * 2.0 - 1.0;
        float r2 = dot(p, p);
        if (r2 > 0.98) discard;
        float core = exp(-r2 * 12.0) * 1.35;
        float aura = exp(-r2 * 3.0) * 0.65;
        float ax = exp(-abs(p.y) * 16.0) * exp(-abs(p.x) * 2.6);
        float ay = exp(-abs(p.x) * 16.0) * exp(-abs(p.y) * 2.6);
        float i = (core + aura + (ax + ay) * 0.95) * smoothstep(0.98, 0.45, sqrt(r2)) * uAlpha;
        vec3 col = mix(vec3(0.76, 0.92, 1.0), vec3(1.0, 0.98, 0.92), clamp(core, 0.0, 1.0));
        gl_FragColor = vec4(col * i, i);
      }
    `,transparent:!0,depthWrite:!1,blending:Ei}),Vl=new Vt(new Vi(1.15,1.15),Ta);Vl.renderOrder=12,Yn.add(Vl);let Gl=new ms(14217471,0,7.5,1.5);Yn.add(Gl);let iu=new Tn;iu.visible=!1,xe.add(iu);let So=_({color:new ce(16777215),metalness:.12,roughness:.28,bumpMap:Gt.bumpMap,bumpScale:.018,roughnessMap:Gt.roughnessMap,clearcoat:.85,clearcoatRoughness:.14,sheen:1,sheenRoughness:.22,sheenColor:new ce(15005183),iridescence:.56,iridescenceIOR:1.35,emissive:new ce(10015487),emissiveIntensity:.44,envMapIntensity:2.35}),bo=_({color:new ce(16777215),metalness:.24,roughness:.14,bumpMap:Gt.bumpMap,bumpScale:.012,roughnessMap:Gt.roughnessMap,clearcoat:1,clearcoatRoughness:.06,sheen:.85,sheenRoughness:.18,sheenColor:new ce(16777215),iridescence:.78,iridescenceIOR:1.38,emissive:new ce(12773887),emissiveIntensity:.62,envMapIntensity:2.75}),su=_({color:new ce(16186111),metalness:.9,roughness:.1,clearcoat:.9,clearcoatRoughness:.05,emissive:new ce(8962800),emissiveIntensity:.3,envMapIntensity:2.7}),Wl=_({color:new ce(16777215),metalness:.1,roughness:.04,clearcoat:1,clearcoatRoughness:.03,iridescence:.6,emissive:new ce(14480639),emissiveIntensity:.85,envMapIntensity:2.5}),Xl=d?1.36:1,Yl=d?1500:4500,ql=d?1650:4800,Vs=d?36:54,Zl=d?14:18,dr=!1,pr=null,Ea=0,_s=new Tn;_s.position.set(0,an+Bn+.16,.08),_s.visible=!1,xe.add(_s);let Yr=null,di=null,sm=[],pi=null,rm=[],Pi=null,ns=null,is=null,Kl=null,Jl=null,$l=[],ss=[],Bi=null,om=[],wa=_({color:new ce(16179128),metalness:.18,roughness:.24,bumpMap:Gt.bumpMap,bumpScale:.016,roughnessMap:Gt.roughnessMap,clearcoat:.85,clearcoatRoughness:.12,sheen:.9,sheenRoughness:.24,sheenColor:new ce(16774366),emissive:new ce(5915170),emissiveIntensity:.24,envMapIntensity:2});async function ru(){if(dr)return;t&&t.act2&&await re(t.act2,0,0,!1,Se=>{Ea=Math.round(Se*92)}),Ea=95;let[x,R,S,P,k,w,q]=await Promise.all([de("oversized_couture_bow"),de("white_pine_sprig"),de("pink_sakura_leaf"),de("glass_globe_shell"),de("globe_minis"),de("mini_branch_bow"),rt("cycles_pink_leaf_sprite","image/png",!0)]);he=q,gr&&gr.uniforms.uTexPinkLeaf&&(gr.uniforms.uTexPinkLeaf.value=he),Ii&&Ii.uniforms.uTexPinkLeaf&&(Ii.uniforms.uTexPinkLeaf.value=he),d&&!c&&await i(),li=je(),d&&!c&&await i(),_o=ei(),ni.uniforms.uIceTex.value=_o,d&&!c&&await i(),vo=Ln(),pt.uniforms.uPanoTex.value=vo,d&&!c&&await i(),x.traverse(Se=>{if(!Se.isMesh)return;let fe=(Se.material&&Se.material.name||"")+" "+(Se.name||"");fe.includes("Pearl")?Se.material=Wl:fe.includes("Metal")||fe.includes("Gold")||fe.includes("Halo")?Se.material=su:fe.includes("Satin")||fe.includes("Inner")?Se.material=bo:Se.material=So}),_s.add(x);let $=[],G=[],ue=[];x.updateMatrixWorld(!0);let Q=new U;x.traverse(Se=>{if(!Se.isMesh||!Se.geometry||!Se.geometry.attributes.position)return;let fe=Se.geometry.attributes.position,pe=Math.max(1,Math.floor(fe.count/18));for(let ve=0;ve<fe.count;ve+=pe)Q.fromBufferAttribute(fe,ve).applyMatrix4(Se.matrixWorld),!(Q.z<-.02)&&($.push(Q.x,Q.y,Q.z+.025),G.push(p()*Math.PI*2),ue.push(u(.055,.115)))});let W=new Dn;W.setAttribute("position",new _n($,3)),W.setAttribute("aPhase",new _n(G,1)),W.setAttribute("aSize",new _n(ue,1)),Yr=new on({uniforms:{uTime:{value:0},uPinkMix:{value:0},uViewportH:{value:b*j}},vertexShader:`
        attribute float aPhase;
        attribute float aSize;
        uniform float uTime;
        uniform float uViewportH;
        varying float vTw;
        void main() {
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          gl_Position = projectionMatrix * mv;
          float dist = max(-mv.z, 0.4);
          float tw = pow(0.5 + 0.5 * sin(uTime * 3.1 + aPhase), 2.4);
          vTw = 0.25 + 0.75 * tw;
          gl_PointSize = clamp(aSize * (uViewportH * 0.46) / dist, 2.0, 28.0);
        }
      `,fragmentShader:`
        uniform float uPinkMix;
        varying float vTw;
        void main() {
          vec2 p = gl_PointCoord * 2.0 - 1.0;
          float r2 = dot(p, p);
          if (r2 > 0.95) discard;
          float core = exp(-r2 * 15.0) * 1.15;
          float ax = exp(-abs(p.y) * 16.0) * exp(-abs(p.x) * 3.4);
          float ay = exp(-abs(p.x) * 16.0) * exp(-abs(p.y) * 3.4);
          float inten = (core + (ax + ay) * 0.85) * vTw;
          vec3 col = mix(vec3(0.92, 0.98, 1.0), vec3(1.0, 0.84, 0.94), uPinkMix);
          gl_FragColor = vec4(col * inten, inten);
        }
      `,transparent:!0,depthWrite:!1,blending:Ei});let $e=new Nr(W,Yr);_s.add($e);let Be=We(R),Je=We(S),Ae=tt(P,"GlobeGlass")||We(P),Me=tt(P,"GlobeCrownMetal"),lt=tt(P,"GlobeSnowBed"),ft=Yt(k),St=We(w),ln=_({color:new ce(16777215),map:li.map,bumpMap:li.bumpMap,bumpScale:.044,roughnessMap:li.roughnessMap,metalness:.26,roughness:.28,clearcoat:.88,clearcoatRoughness:.12,iridescence:.28,emissive:new ce(661030),emissiveIntensity:.26,envMapIntensity:.96});di=new Qi(Be,ln,Yl),di.instanceMatrix.setUsage(hr),di.frustumCulled=!1,di.visible=!1,xe.add(di),(function(){let pe=new ce,ve=d?120:320,ze=Yl-ve;for(let nt=0;nt<Yl;nt++){let Fe,xt,Lt,zt,Ut,Nt,Xt,yn,Mn,Kn;if(nt>=ze){let un=(nt-ze)/ve;Fe=g(.84,1,un),xt=nt*2.3999632+u(-.18,.18);let yi=ui*.92*Math.pow(Math.max(1-Fe,0),.92);Lt=un>.86?.15:u(.25,1);let Jn=yi*Lt;zt=Math.cos(xt)*Jn,Ut=an+Fe*Bn+(un>.88?(un-.88)*.65:u(-.04,.04)),Nt=Math.sin(xt)*Jn,Xt=g(.32,.17,un)*u(.88,1.15)*Xl,yn=xt+u(-.22,.22),Mn=g(-.06,1.15,Math.pow(un,1.15))+u(-.12,.12),Kn=u(-.4,.4)}else{let un=1-Math.sqrt(1-p()*.985),yi=un*16,Jn=yi-Math.floor(yi);Fe=T(un,0,.94);let Fs=.66+.46*Math.pow(1-Jn,.54),Sr=ui*.88*Math.pow(1-Fe,.85)*Fs;xt=p()*Math.PI*2,Lt=.16+.84*Math.pow(p(),.48);let ys=Sr*Lt,br=-.28*Math.pow(Lt,1.5)*(1-.5*Fe);zt=Math.cos(xt)*ys,Ut=an+Fe*Bn+br+u(-.08,.08),Nt=Math.sin(xt)*ys,Xt=u(.32,.62)*(1.06-.54*Fe)*Xl,yn=xt+u(-.34,.34),Mn=u(-.42,-.02)*(1-.35*Fe),Kn=u(-.52,.52)}let zn=xt+u(-1,1),vi=u(2.8,6.8);sm.push({t:Fe,ang:xt,cx:zt,cy:Ut,cz:Nt,scale:Xt,yaw:yn,droopAng:Mn,roll:Kn,phase:p()*Math.PI*2,scX:Math.cos(zn)*vi,scY:u(-2.2,3.2),scZ:Math.sin(zn)*vi});let wn=p();nt>=ze?wn<.24?pe.setRGB(1,g(.92,.96,p()),g(.76,.86,p())):pe.setRGB(g(.8,.98,p()),g(.88,.99,p()),1):Lt<.44?pe.setRGB(g(.15,.28,p()),g(.24,.4,p()),g(.38,.56,p())):Lt<.78?pe.setRGB(g(.62,.84,p()),g(.72,.9,p()),g(.84,.97,p())):wn<.28?pe.setRGB(1,g(.9,.95,p()),g(.72,.84,p())):pe.setRGB(g(.88,.98,p()),g(.93,.99,p()),1),di.setColorAt(nt,pe)}di.instanceColor.needsUpdate=!0})();let gn=_({color:new ce(16777215),map:li.map,bumpMap:li.bumpMap,bumpScale:.046,roughnessMap:li.roughnessMap,metalness:.22,roughness:.22,clearcoat:.96,clearcoatRoughness:.1,iridescence:.5,iridescenceIOR:1.38,emissive:new ce(2623e3),emissiveIntensity:.3,envMapIntensity:1.02});pi=new Qi(Je,gn,ql),pi.instanceMatrix.setUsage(hr),pi.frustumCulled=!1,pi.visible=!1,xe.add(pi),(function(){let pe=new ce,ve=d?130:340,ze=ql-ve;for(let nt=0;nt<ql;nt++){let Fe,xt,Lt,zt,Ut,Nt,Xt,yn,Mn,Kn;if(nt>=ze){let un=(nt-ze)/ve;Fe=g(.84,1,un),xt=nt*2.3999632+u(-.18,.18);let yi=ui*.92*Math.pow(Math.max(1-Fe,0),.92);Lt=un>.86?.15:u(.25,1);let Jn=yi*Lt;zt=Math.cos(xt)*Jn,Ut=an+Fe*Bn+(un>.88?(un-.88)*.65:u(-.04,.04)),Nt=Math.sin(xt)*Jn,Xt=g(.34,.17,un)*u(.88,1.15)*Xl,yn=xt+u(-.22,.22),Mn=g(-.06,1.15,Math.pow(un,1.15))+u(-.12,.12),Kn=u(-.42,.42)}else{let un=1-Math.sqrt(1-p()*.985),yi=un*16,Jn=yi-Math.floor(yi);Fe=T(un,0,.94);let Fs=.66+.46*Math.pow(1-Jn,.54),Sr=ui*.88*Math.pow(1-Fe,.85)*Fs;xt=p()*Math.PI*2,Lt=.16+.84*Math.pow(p(),.48);let ys=Sr*Lt,br=-.28*Math.pow(Lt,1.5)*(1-.5*Fe);zt=Math.cos(xt)*ys,Ut=an+Fe*Bn+br+u(-.08,.08),Nt=Math.sin(xt)*ys,Xt=u(.34,.64)*(1.06-.54*Fe)*Xl,yn=xt+u(-.34,.34),Mn=u(-.4,.02)*(1-.35*Fe),Kn=u(-.55,.55)}let zn=xt+u(-1.15,1.15),vi=u(2.6,7.2);rm.push({t:Fe,ang:xt,cx:zt,cy:Ut,cz:Nt,scale:Xt,yaw:yn,droopAng:Mn,roll:Kn,phase:p()*Math.PI*2,scX:Math.cos(zn)*vi,scY:u(-2.4,3.4),scZ:Math.sin(zn)*vi});let wn=p();nt>=ze?wn<.3?pe.setRGB(1,g(.84,.92,p()),g(.74,.84,p())):pe.setRGB(1,g(.62,.86,wn),g(.8,.94,wn)):Lt<.44?pe.setRGB(g(.32,.5,wn),g(.06,.14,wn),g(.18,.3,wn)):Lt<.78?pe.setRGB(g(.8,.96,wn),g(.28,.48,wn),g(.52,.7,wn)):wn<.32?pe.setRGB(1,g(.82,.91,p()),g(.74,.84,p())):wn<.72?pe.setRGB(1,g(.58,.8,wn),g(.76,.9,wn)):pe.setRGB(1,g(.84,.95,wn),g(.9,.97,wn)),pi.setColorAt(nt,pe)}pi.instanceColor.needsUpdate=!0})(),d&&!c&&await i(),Kl=new on({uniforms:{uPinkMix:{value:0},uTime:{value:0}},vertexShader:`
        varying vec3 vNormalV;
        varying vec3 vViewDir;
        varying vec3 vLocalPos;
        void main() {
          vec4 lp = vec4(position, 1.0);
          vec3 ln = normal;
          #ifdef USE_INSTANCING
            lp = instanceMatrix * lp;
            ln = mat3(instanceMatrix) * ln;
          #endif
          vec4 mv = modelViewMatrix * lp;
          vNormalV = normalize(normalMatrix * ln);
          vViewDir = normalize(-mv.xyz);
          vLocalPos = position;
          gl_Position = projectionMatrix * mv;
        }
      `,fragmentShader:`
        uniform float uPinkMix;
        uniform float uTime;
        varying vec3 vNormalV;
        varying vec3 vViewDir;
        varying vec3 vLocalPos;
        void main() {
          vec3 N = normalize(vNormalV);
          vec3 V = normalize(vViewDir);
          float ndv = clamp(abs(dot(N, V)), 0.0, 1.0);
          float fresnel = pow(1.0 - ndv, 2.65);
          vec3 L1 = normalize(vec3(0.54, 0.74, 0.68));
          vec3 H1 = normalize(L1 + V);
          float spec1 = pow(max(dot(N, H1), 0.0), 110.0) * 1.35 + pow(max(dot(N, H1), 0.0), 22.0) * 0.22;
          vec3 L2 = normalize(vec3(-0.68, 0.36, 0.56));
          vec3 H2 = normalize(L2 + V);
          float spec2 = pow(max(dot(N, H2), 0.0), 48.0) * 0.52;
          float botGlow = smoothstep(-0.2, -0.95, vLocalPos.y) * 0.14;
          vec3 rimCol = mix(vec3(0.86, 0.95, 1.00), vec3(1.00, 0.84, 0.92), uPinkMix);
          vec3 warmRim = vec3(1.00, 0.90, 0.72);
          vec3 col = mix(rimCol, warmRim, 0.32 + 0.25 * botGlow) * (0.38 + fresnel * 1.15)
                   + vec3(1.00, 0.98, 0.94) * (spec1 + spec2);
          float alpha = clamp(0.055 + fresnel * 0.62 + spec1 * 0.88 + spec2 * 0.35 + botGlow * 0.35, 0.0, 0.94);
          gl_FragColor = vec4(col, alpha);
        }
      `,transparent:!0,depthWrite:!1,side:hs}),Jl=_({color:new ce(16309928),metalness:.94,roughness:.14,clearcoat:.9,emissive:new ce(4862996),emissiveIntensity:.22,envMapIntensity:2.6});let Qe=_({color:new ce(16317439),metalness:.04,roughness:.36,clearcoat:.7,emissive:new ce(5399674),emissiveIntensity:.22,envMapIntensity:1.3}),ht=new wi({color:new ce(16777215),vertexColors:!0,metalness:.18,roughness:.26,envMapIntensity:1.55});ht.onBeforeCompile=Se=>{Se.fragmentShader=Se.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
  totalEmissiveRadiance += vColor.rgb * 0.44;`)},Pi=new Qi(Ae,Kl,Vs),Pi.instanceMatrix.setUsage(hr),Pi.frustumCulled=!1,Pi.renderOrder=8,Pi.visible=!1,xe.add(Pi),ns=new Qi(Me,Jl,Vs),ns.instanceMatrix.setUsage(hr),ns.frustumCulled=!1,ns.visible=!1,xe.add(ns),is=new Qi(lt,Qe,Vs),is.instanceMatrix.setUsage(hr),is.frustumCulled=!1,is.visible=!1,xe.add(is);let bt=ft.map(()=>[]),De=Math.max(1,ft.length);for(let Se=0;Se<Vs;Se++){let fe=Se/Vs,pe=g(.08,.85,Math.pow(fe,.78))+u(-.012,.012),ve=Se*2.3999632297+u(-.1,.1),nt=ui*1.02*Math.pow(1-pe,.84)*u(.98,1.1),Fe=Math.cos(ve)*nt,xt=an+pe*Bn-.12*(1-.42*pe),Lt=Math.sin(ve)*nt,zt=u(.165,.22)*(1.06-.28*pe)*(d?1.06:1),Ut=ve+u(-.85,.85),Nt=u(3,6.4),Xt=Se%De,yn=bt[Xt].length,Mn={idx:Se,kind:Xt,subIdx:yn,t:pe,ang:ve,cx:Fe,cy:xt,cz:Lt,scale:zt,phase:p()*Math.PI*2,faceYaw:-ve+Math.PI*.5+u(-.45,.45),scX:Math.cos(Ut)*Nt,scY:u(-1.8,2.8),scZ:Math.sin(Ut)*Nt,liveX:Fe,liveY:xt,liveZ:Lt,liveSc:0};$l.push(Mn),bt[Xt].push(Mn)}ss=ft.map((Se,fe)=>{let pe=Math.max(1,bt[fe].length),ve=new Qi(Se.geo,ht,pe);return ve.instanceMatrix.setUsage(hr),ve.frustumCulled=!1,ve.visible=!1,xe.add(ve),ve}),Bi=new Qi(St,wa,Zl),Bi.instanceMatrix.setUsage(hr),Bi.frustumCulled=!1,Bi.visible=!1,xe.add(Bi);for(let Se=0;Se<Zl;Se++){let fe=g(.15,.78,Se/(Zl-1)),pe=Se*2.3999632+1.15,ve=ui*1.02*Math.pow(1-fe,.84)+.14,ze=Math.cos(pe)*ve,nt=an+fe*Bn-.06,Fe=Math.sin(pe)*ve,xt=pe+u(-.9,.9),Lt=u(3,6.4);om.push({t:fe,ang:pe,cx:ze,cy:nt,cz:Fe,scale:u(.24,.3)*(1.04-.28*fe),phase:p()*Math.PI*2,scX:Math.cos(xt)*Lt,scY:u(-1.8,2.8),scZ:Math.sin(xt)*Lt})}Ea=100,dr=!0,wo()}let am=d?[{t:.14,scallops:8,pts:44},{t:.3,scallops:7,pts:38},{t:.47,scallops:6,pts:34},{t:.63,scallops:5,pts:28},{t:.77,scallops:4,pts:22}]:[{t:.13,scallops:9,pts:90},{t:.28,scallops:8,pts:80},{t:.44,scallops:7,pts:70},{t:.6,scallops:6,pts:60},{t:.75,scallops:5,pts:48}],ou=[];(function(){for(let R=0;R<am.length;R++){let S=am[R],P=ui*1*Math.pow(1-S.t,.84)+.15,k=an+S.t*Bn,w=g(.42,.2,S.t);for(let q=0;q<S.pts;q++){let $=q/S.pts,G=$*Math.PI*2+R*.42,ue=$*S.scallops%1,Q=Math.sin(ue*Math.PI),W=P+Q*.1,$e=Math.cos(G)*W,Be=k-Q*w,Je=Math.sin(G)*W,Ae=q%2===0,Me=G+u(-.8,.8),lt=u(2.8,6.2);ou.push({t:S.t,cx:$e,cy:Be,cz:Je,scale:Ae?u(.032,.04):u(.044,.054),isGoldSpacer:Ae,phase:p()*Math.PI*2,scX:Math.cos(Me)*lt,scY:u(-1.6,2.6),scZ:Math.sin(Me)*lt})}}})();let lm=ou.length,Lx=new xa(1,d?8:10,d?6:8),Dx=_({color:new ce(16777215),metalness:.36,roughness:.14,clearcoat:1,clearcoatRoughness:.06,iridescence:.55,emissive:new ce(3813928),emissiveIntensity:.25,envMapIntensity:2.2}),zi=new Qi(Lx,Dx,lm);zi.instanceMatrix.setUsage(hr),zi.frustumCulled=!1,zi.visible=!1,xe.add(zi);let jl=d?140:420,Ux=au(!1),Nx=au(!0),cm=au(!1);cm.mesh.renderOrder=-12;let Ra=new U(0,O+1.05,1.85),cu=d?4200:18500,hu=d?1300:5e3,uu=d?850:2800,fu=d?1e3:4200,du=d?180:520,Ql=d?180:480,ec=d?150:280,pu=4,Fx=Vs*pu,mu=d?260:800,tc=d?650:2400,gu=d?700:2400,xu=d?160:380,_u=d?240:900,qr=d?150:480,um=3,vu=20,Ox=um*vu,fm=0,dm=fm+mu,yu=dm+Ql,pm=yu,mm=pm+uu,gm=mm+fu,xm=gm+du,_m=xm+Fx,vm=_m,ym=vm+ec,Mm=ym+cu,mr=Mm+hu,nc=new Float32Array(mr*3),Ca=new Float32Array(mr*4),Sm=new Float32Array(mr),bm=new Float32Array(mr),Tm=new Float32Array(mr),Em=new Float32Array(mr),Gs=new Dn,Pa=new Zt(nc,3),ic=new Zt(Ca,4),sc=new Zt(Sm,1),rc=new Zt(bm,1),oc=new Zt(Tm,1),ac=new Zt(Em,1);Gs.setAttribute("position",Pa),Gs.setAttribute("aColor",ic),Gs.setAttribute("aSize",sc),Gs.setAttribute("aShape",rc),Gs.setAttribute("aRot",oc),Gs.setAttribute("aFlags",ac);let gr=new on({uniforms:{uPixelRatio:{value:j},uViewportH:{value:F.h*j},uMaxPtSize:{value:Ve},uTime:{value:0},uTreeSpin:{value:0},uTexSnowflake:{value:se},uTexPinkLeaf:{value:he}},vertexShader:`
      attribute vec4 aColor;
      attribute float aSize;
      attribute float aShape;
      attribute float aRot;
      attribute float aFlags;
      uniform float uPixelRatio;
      uniform float uViewportH;
      uniform float uMaxPtSize;
      uniform float uTime;
      uniform float uTreeSpin;
      varying vec4 vColor;
      varying float vShape;
      varying float vRot;
      varying float vNearBokeh;
      varying float vNearFade;
      void main() {
        // Immediate early GPU cull for zero-alpha / hidden particles (zero rasterizer waste!)
        if (aColor.a <= 0.002 || aSize <= 0.0005) {
          gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
          gl_PointSize = 0.0;
          vColor = vec4(0.0);
          vShape = 0.0; vRot = 0.0; vNearBokeh = 0.0; vNearFade = 0.0;
          return;
        }
        vec3 p = position;
        float tw = 1.0;
        float rot = aRot;
        // Steady-state GPU spin & shimmer for tree dust/leaves/fairy lights (0 ms CPU, 100% identical visuals!)
        if (aFlags > 0.5) {
          float cs = cos(uTreeSpin), sn = sin(uTreeSpin);
          p.xz = vec2(p.x * cs - p.z * sn, p.x * sn + p.z * cs);
          float ph = aFlags;
          tw = aShape > 0.5
            ? (0.52 + 0.58 * pow(0.5 + 0.5 * sin(uTime * 2.5 + ph), 2.0))
            : (0.74 + 0.26 * sin(uTime * 2.0 + ph));
          rot = aRot + uTime * 0.55;
        }
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * mv;
        float zDist = -mv.z;
        float dist = max(zDist, 0.35);
        vNearBokeh = smoothstep(4.4, 1.35, zDist);
        vNearFade  = smoothstep(0.65, 1.45, zDist);
        float dofBoost = 1.0 + vNearBokeh * 0.28;
        gl_PointSize = clamp(aSize * dofBoost * (uViewportH * 0.56) / dist, 1.2 * uPixelRatio, uMaxPtSize);
        vColor = vec4(aColor.rgb, min(1.0, aColor.a * tw));
        vShape = aShape;
        vRot = rot;
      }
    `,fragmentShader:`
      uniform sampler2D uTexSnowflake;
      uniform sampler2D uTexPinkLeaf;
      varying vec4 vColor;
      varying float vShape;
      varying float vRot;
      varying float vNearBokeh;
      varying float vNearFade;

      void main() {
        float baseAlpha = vColor.a * vNearFade;
        if (baseAlpha <= 0.003) discard;
        vec2 p = gl_PointCoord * 2.0 - 1.0;

        if (vShape < 0.5) {
          float r2 = dot(p, p);
          if (r2 > 0.96) discard;
          float r = sqrt(max(r2, 0.0001));
          float sharp = (exp(-r2 * 11.5) + exp(-r2 * 3.4) * 0.42) * smoothstep(0.95, 0.50, r);
          float bokehDisc = smoothstep(0.96, 0.26, r) * (0.42 + 0.34 * smoothstep(0.45, 0.85, r) * smoothstep(0.96, 0.78, r) + 0.24 * exp(-r2 * 2.8));
          float intensity = mix(sharp, bokehDisc * 0.34, vNearBokeh);
          gl_FragColor = vec4(vColor.rgb * intensity * baseAlpha, intensity * baseAlpha);
        } else if (vShape < 1.5) {
          float r2 = dot(p, p);
          if (r2 > 0.96) discard;
          float r = sqrt(max(r2, 0.0001));
          float core = exp(-r2 * 16.0) * 1.15;
          float ax = exp(-abs(p.y) * 15.0) * exp(-abs(p.x) * 3.6);
          float ay = exp(-abs(p.x) * 15.0) * exp(-abs(p.y) * 3.6);
          vec2 d = vec2(p.x + p.y, p.x - p.y) * 0.7071;
          float diag = (exp(-abs(d.y) * 18.0) * exp(-abs(d.x) * 5.8) +
                        exp(-abs(d.x) * 18.0) * exp(-abs(d.y) * 5.8)) * 0.30;
          float star = (core + (ax + ay) * 0.85 + diag) * smoothstep(0.92, 0.48, r);
          float nearGlow = smoothstep(0.95, 0.24, r) * (0.38 + 0.32 * exp(-r2 * 3.2));
          float intensity = mix(star, max(star * 0.48, nearGlow * 0.42), vNearBokeh * 0.85);
          gl_FragColor = vec4(vColor.rgb * intensity * baseAlpha, intensity * baseAlpha);
        } else if (vShape < 3.5) {
          float c = cos(vRot), s = sin(vRot);
          vec2 uv = vec2(p.x * c - p.y * s, p.x * s + p.y * c) * 0.5 + 0.5;
          if (uv.x < 0.01 || uv.x > 0.99 || uv.y < 0.01 || uv.y > 0.99) discard;
          vec4 tex = vShape < 2.5 ? texture2D(uTexSnowflake, uv) : texture2D(uTexPinkLeaf, uv);
          if (tex.a <= 0.02) discard;
          float a = tex.a * baseAlpha * mix(1.0, 0.56, vNearBokeh);
          vec3 col = tex.rgb * vColor.rgb;
          gl_FragColor = vec4(col * a, a);
        } else {
          float r2 = dot(p, p);
          if (r2 > 0.98) discard;
          float r = sqrt(max(r2, 0.0001));
          float disc = smoothstep(0.96, 0.22, r);
          float softCenter = 0.62 + 0.38 * exp(-r2 * 3.2);
          float a = disc * softCenter * baseAlpha;
          gl_FragColor = vec4(vColor.rgb * a, a);
        }
      }
    `,transparent:!0,depthWrite:!1,blending:Ei}),lc=new Nr(Gs,gr);lc.frustumCulled=!1,lc.renderOrder=10,xe.add(lc);let wm=[];for(let x=0;x<cu;x++){let R=1-Math.sqrt(1-p()*.995),S=T(R,0,.995),P=R*16,k=P-Math.floor(P),w=.68+.46*Math.pow(1-k,.56),q=ui*Math.pow(1-S,.84)*w,$=p()*Math.PI*2,G=q*(.45+.62*Math.pow(p(),.55)),ue=-.32*Math.pow(G/Math.max(q,.1),1.5)*(1-.5*S),Q=Math.cos($)*G,W=an+S*Bn+ue+u(-.14,.14),$e=Math.sin($)*G,Be=$+u(-1.2,1.2),Je=u(2.4,7.6),Ae=p(),Me=Ae<.06?2:Ae<.24?1:0,lt=Me>1.5?u(.12,.21):Me>.5?u(.065,.135):u(.024,.056);wm.push({t:S,ang:$,x:Q,y:W,z:$e,shape:Me,size:lt,phase:p()*Math.PI*2,kind:p(),rotSpd:u(-1.2,1.2),scX:Math.cos(Be)*Je,scY:u(-2.6,3.6),scZ:Math.sin(Be)*Je})}let Am=[];for(let x=0;x<hu;x++){let R=1-Math.sqrt(1-p()*.994),S=T(R,0,.994),P=p()*Math.PI*2,k=ui*Math.pow(1-S,.83)*u(.88,1.32),w=Math.cos(P)*k,q=an+S*Bn+u(-.22,.22),$=Math.sin(P)*k,G=P+u(-1.3,1.3),ue=u(2.2,7.8);Am.push({t:S,ang:P,x:w,y:q,z:$,size:u(.11,.26)*(1.05-.35*S),phase:p()*Math.PI*2,kind:p(),rotSpd:u(-1.8,1.8),scX:Math.cos(G)*ue,scY:u(-2.5,3.8),scZ:Math.sin(G)*ue})}let Rm=[];for(let x=0;x<uu;x++){let R=Math.pow(p(),1.22)*.42,S=p(),P=S<.48?2:S<.64?1:4,k=P>3.5?u(.055,.11):P>1.5?u(.14,.28)*(1-R*.85):u(.06,.12);Rm.push({lag:R,swirlA:p()*Math.PI*2,spread:u(.06,.62),dropRate:u(.14,1.05),size:k,shape:P,rotSpd:u(-2,2)})}let Cm=[];for(let x=0;x<fu;x++){let R=p(),S=R<.08?2:R<.2?1:0;Cm.push({uRib:Math.pow(p(),.72),maxDrop:Math.pow(p(),1.55)*.82,radOff:(p()-.5)*.14,size:S>1.5?u(.11,.18):S>.5?u(.055,.105):u(.02,.044),shape:S,phase:p()*Math.PI*2})}let Pm=[];for(let x=0;x<tc;x++){let R=x/tc,S,P,k=!1,w=!1;if(R<.24)S=Math.pow(p(),.65)*2.15,P=p()*Math.PI*2,w=!0;else if(R<.52){let G=x%3;S=(G===0?2.65:G===1?3.72:4.88)+u(-.11,.11),P=p()*Math.PI*2,k=!0}else{let G=x%6;S=.85+Math.pow(p(),.7)*5.95,P=G*(Math.PI/3)+S*.54+u(-.46,.46)}let q=p(),$=q<.14?2:q<.34?1:0;Pm.push({x:Math.cos(P)*S,y:an-.16+u(-.02,.04),z:Math.sin(P)*S,rad:S,size:$>1.5?u(.16,.28):$>.5?u(.085,.165):u(.036,.072),shape:$,phase:p()*Math.PI*2,rotSpd:u(-.9,.9),isInner:w,isRing:k})}let Im=[];for(let x=0;x<gu;x++){let R=p(),S,P,k,w,q,$,G,ue,Q;if(x<(d?30:58)){let W=x%2===0?-1:1;S=x<(d?10:18)?u(-5.5,5.5):W*u(2.8,9.2),P=u(-3.8,6.8),k=u(-1.5,3.6),w=u(.18,.38),q=u(.4,.68),$=2,G=u(.5,.88),ue=u(.45,.95),Q=u(.28,.54)}else R<.16?(S=u(-8.5,8.5),P=u(-5,7.6),k=u(1.6,5.4),w=u(.36,.76),q=u(.24,.56),$=4,G=u(.16,.36),ue=u(.45,.95),Q=u(.32,.62)):R<.66?(S=u(-11.2,11.2),P=u(-5,7.8),k=u(-6,3),w=u(.22,.56),q=u(.19,.42),$=2,G=u(.44,.88),ue=u(.48,1.08),Q=u(.3,.6)):(S=u(-13.8,13.8),P=u(-5.2,8.2),k=u(-11.5,-2.5),w=u(.14,.36),q=u(.12,.26),$=4,G=u(.24,.52),ue=u(.32,.72),Q=u(.24,.48));Im.push({x:S,y:P,z:k,spd:w,size:q,shape:$,alpha:G,swayAmp:ue,swayFreq:Q,phase:p()*Math.PI*2,windDrift:u(.1,.28),rotSpd:u(-1.05,1.05)})}let Lm=[];for(let x=0;x<xu;x++){let R=p()<.3,S=u(-Math.PI*.52,Math.PI*.52),P=u(13.5,21.5),k=Math.sin(S)*P*u(.85,1.15),w=-Math.cos(S)*P,q=u(-2.8,12.2);Lm.push({x:k,y:q,z:w,shape:R?1:0,size:R?u(.28,.56):u(.085,.18),alpha:R?u(.62,.98):u(.4,.88),twSpd:u(1.1,3.2),phase:p()*Math.PI*2,tint:p()})}let Dm=[];for(let x=0;x<du;x++){let R=p()<.55;Dm.push({ang0:p()*Math.PI*2,orbSpd:u(.06,.16)*(p()<.5?1:-1),rad:u(2.65,5.45),y0:u(an-.1,an+Bn+1.2),riseSpd:u(.12,.3),shape:R?2:1,size:R?u(.17,.33):u(.08,.16),alpha:R?u(.45,.82):u(.5,.92),phase:p()*Math.PI*2,rotSpd:u(-1.2,1.2)})}let Um=[];for(let x=0;x<_u;x++){let R=Math.pow(p(),1.35)*.58,S=ui*.96*Math.pow(1-R,.84)*u(.32,1.05),P=p()*Math.PI*2,k=an+R*Bn+u(-.12,.12),w=Math.max(.04,k-O),q=p()<.65;Um.push({t:R,x:Math.cos(P)*S,y:O-w*.82,z:Math.sin(P)*S,depth:w,shape:q?4:0,size:q?u(.11,.26):u(.055,.11),phase:p()*Math.PI*2,kind:p()})}let cc=[];(function(){let R=[{x0:-13.8,x1:-2.2,y0:2.4,y1:.8,sag:1.15,z:-10.8,count:Math.floor(qr*.14)},{x0:-12.2,x1:-2,y0:.3,y1:-.9,sag:.78,z:-9.2,count:Math.floor(qr*.14)},{x0:2.2,x1:13.8,y0:.8,y1:2.3,sag:1.12,z:-10.8,count:Math.floor(qr*.14)},{x0:2,x1:12.2,y0:-.9,y1:.4,sag:.76,z:-9.2,count:Math.floor(qr*.14)}];for(let P of R)for(let k=0;k<P.count;k++){let w=(k+.5)/P.count,q=g(P.x0,P.x1,w)+u(-.08,.08),$=g(P.y0,P.y1,w)-Math.sin(w*Math.PI)*P.sag+u(-.06,.06),G=P.z+u(-.22,.22);cc.push({x:q,y:$,z:G,size:u(.32,.6),alpha:u(.46,.84),warmth:p(),twSpd:u(1,2.4),phase:p()*Math.PI*2,isGarland:!0})}let S=0;for(;cc.length<qr;){let P=vn[S%vn.length];S++;let k=Math.pow(p(),.78),w=P.w*.36*Math.pow(1-k,.85),q=P.x+u(-w,w),$=S%4===0,G=$?O-(.15+k*(P.h*.55)):O+.15+k*(P.h*.88),ue=P.z+.14;cc.push({x:q,y:G,z:ue,size:$?u(.18,.34):u(.2,.38),alpha:$?u(.18,.36):u(.42,.82),warmth:p(),twSpd:u(1.4,3),phase:p()*Math.PI*2,isGarland:!1})}})();let Nm=[];for(let x=0;x<Ql;x++){let R=x/Ql,S=x*2.399963229728653+u(-.24,.24),P=p(),k=P<.66?2:P<.86?1:4,w=R<.24?g(1.25,2.35,p()):R<.65?g(2.35,4.15,p()):g(4.15,6.45,p()),q=R<.24?.42:.14,$=R<.24?1.24:1.08,G=g(q,$,Math.pow(p(),.68));Nm.push({tier:R,ang:S,cosA:Math.cos(S),sinA:Math.sin(S),dNear:w,rNdc:G,delay:u(0,1.35),dur:u(2.4,3.8),size:k===2?u(.14,.29):k===1?u(.08,.16):u(.16,.3),shape:k,phase:p()*Math.PI*2,rotSpd:u(-1.7,1.7),swirlSgn:x%2===0?1:-1,boxOffX:u(-.24,.24),boxOffZ:u(-.24,.24)})}let Fm=[];for(let x=0;x<ec;x++){let R=x/ec,S=g(.04,.94,Math.pow(R,.74)),P=x*2.3999632+u(-.2,.2),k=ui*.99*Math.pow(1-S,.84)*u(.92,1.09),w=P+u(-1.1,1.1),q=u(2.8,6.8);Fm.push({t:S,x:Math.cos(P)*k,y:an+S*Bn+u(-.1,.1),z:Math.sin(P)*k,size:u(.15,.28)*(1.06-.26*S),phase:p()*Math.PI*2,spd:u(1.4,3.2),warmth:p(),scX:Math.cos(w)*q,scY:u(-2,3),scZ:Math.sin(w)*q})}let Om=[],Mu=d?90:140;for(let x=0;x<mu;x++){let R=x<Mu,S=p()*Math.PI*2,P=R?u(.45,1.65):u(.55,2.35),k=p(),w=k<.22?2:k<.66?1:0;Om.push({isWax:R,lx:R?$t*.37+Math.cos(S)*u(0,.09):u(-$t*.5,$t*.5),ly:R?-.02+Math.sin(S)*u(0,.09):u(-rn*.5,rn*.5),lz:R?u(.02,.06):u(-.02,.03),vx:Math.cos(S)*P+(R?.25:0),vy:Math.sin(S)*P+(R?.22:u(-.25,.55)),vz:u(.15,1.35)*(R?.7:1),swirlA:S,swirlR:u(.28,1.15),size:R?u(.045,.11):w===2?u(.11,.21):u(.055,.13),shape:w,warmth:p(),phase:p()*Math.PI*2,rotSpd:u(-2.2,2.2)})}let Bx=[{period:7.5,offset:1.2,sx:-9.5,sy:7.8,sz:-12.5,dx:4.8,dy:-2.4},{period:9.2,offset:4.8,sx:9.8,sy:8.4,sz:-13.5,dx:-5.2,dy:-2.5},{period:11.4,offset:7.9,sx:-7.5,sy:9.2,sz:-14,dx:4.4,dy:-2}],hc=gu+xu+qr+tc+_u+Ox,uc=new Float32Array(hc*3),Ia=new Float32Array(hc*4),La=new Float32Array(hc*4),Da=new Float32Array(hc*4);{let x=0,R=(S,P,k,w,q,$,G,ue,Q,W,$e,Be,Je,Ae,Me)=>{uc[x*3]=S,uc[x*3+1]=P,uc[x*3+2]=k,Ia[x*4]=w,Ia[x*4+1]=q,Ia[x*4+2]=$,Ia[x*4+3]=G,La[x*4]=ue,La[x*4+1]=Q,La[x*4+2]=W,La[x*4+3]=$e,Da[x*4]=Be,Da[x*4+1]=Je,Da[x*4+2]=Ae,Da[x*4+3]=Me,x++};for(let S=0;S<gu;S++){let P=Im[S];R(P.x,P.y,P.z,0,P.size,P.shape,P.alpha,P.phase,P.spd,P.swayAmp,P.swayFreq,P.windDrift,P.rotSpd,0,0)}for(let S=0;S<xu;S++){let P=Lm[S];R(P.x,P.y,P.z,1,P.size,P.shape,P.alpha,P.phase,P.twSpd,P.tint,0,0,0,0,0)}for(let S=0;S<qr;S++){let P=cc[S];R(P.x,P.y,P.z,2,P.size,4,P.alpha,P.phase,P.twSpd,P.warmth,0,0,0,0,0)}for(let S=0;S<tc;S++){let P=Pm[S],k=P.isRing?1:P.isInner?.92:.72;R(P.x,P.y,P.z,3,P.size,P.shape,k,P.phase,P.rotSpd,P.rad,0,0,0,0,0)}for(let S=0;S<_u;S++){let P=Um[S];R(P.x,P.y,P.z,4,P.size,P.shape,.62,P.phase,P.kind,P.depth,P.t,0,0,0,0)}for(let S=0;S<um;S++){let P=Bx[S];for(let k=0;k<vu;k++){let w=k/(vu-1);R(P.sx,P.sy,P.sz,5,k===0?.26:g(.085,.025,w),k===0?1:0,.92,P.offset,P.period,w,0,P.dx,P.dy,0,0)}}}let Ua=new Dn;Ua.setAttribute("position",new Zt(uc,3)),Ua.setAttribute("aP1",new Zt(Ia,4)),Ua.setAttribute("aP2",new Zt(La,4)),Ua.setAttribute("aP3",new Zt(Da,4));let Ii=new on({uniforms:{uPixelRatio:{value:j},uViewportH:{value:F.h*j},uMaxPtSize:{value:Ve},uTime:{value:0},uPinkMix:{value:0},uWorldVis:{value:0},uSnowActVis:{value:.42},uFreezeR:{value:0},uFloorVis:{value:0},uReflectVis:{value:0},uTreeWaveH:{value:0},uSpinOffset:{value:0},uTexSnowflake:{value:se},uTexPinkLeaf:{value:he}},vertexShader:`
      attribute vec4 aP1;
      attribute vec4 aP2;
      attribute vec4 aP3;
      uniform float uPixelRatio;
      uniform float uViewportH;
      uniform float uMaxPtSize;
      uniform float uTime;
      uniform float uPinkMix;
      uniform float uWorldVis;
      uniform float uSnowActVis;
      uniform float uFreezeR;
      uniform float uFloorVis;
      uniform float uReflectVis;
      uniform float uTreeWaveH;
      uniform float uSpinOffset;
      varying vec4 vColor;
      varying float vShape;
      varying float vRot;
      void main() {
        float kind = aP1.x;
        float sz   = aP1.y;
        float sh   = aP1.z;
        float al   = aP1.w;
        vec3 p = position;
        vec3 rgb = vec3(1.0);
        float a = 0.0;
        float rot = aP2.x;

        if (kind < 0.5) {
          // 0: Falling Winter Snowfall (gentle in Act I black stage -> lush full snowfall when world awakens!)
          float y = mod(p.y - uTime * aP2.y + 5.2, 13.4) - 5.2;
          float x = mod(p.x + sin(uTime * aP2.w + aP2.x) * aP2.z + uTime * aP3.x + 13.5, 27.0) - 13.5;
          float z = p.z + cos(uTime * aP2.w * 0.8 + aP2.x * 1.3) * (aP2.z * 0.5);
          p = vec3(x, y, z);
          float vFade = smoothstep(-5.2, -3.4, y) * smoothstep(8.2, 5.8, y);
          if (sh > 1.5 && sh < 2.5 && uPinkMix > 0.5) sh = 3.0;
          rgb = vec3(mix(0.94, 1.0, uPinkMix), mix(0.97, sh > 2.5 && sh < 3.5 ? 0.60 : 0.84, uPinkMix), mix(1.0, sh > 2.5 && sh < 3.5 ? 0.82 : 0.93, uPinkMix));
          a = vFade * al * uSnowActVis;
          rot = uTime * aP3.y + aP2.x;
        } else if (kind < 1.5) {
          // 1: Midnight Celestial Starfield
          float tw = 0.25 + 0.75 * pow(0.5 + 0.5 * sin(uTime * aP2.y + aP2.x), 2.4);
          float tint = aP2.z;
          rgb = vec3(
            mix(tint < 0.4 ? 0.82 : 0.98, 1.0, uPinkMix * 0.65),
            mix(tint < 0.4 ? 0.92 : 0.98, tint < 0.4 ? 0.80 : 0.90, uPinkMix * 0.65),
            mix(1.0, 0.96, uPinkMix * 0.65)
          );
          a = al * tw * mix(0.14, 1.0, uWorldVis);
        } else if (kind < 2.5) {
          // 2: Distant Bokeh Christmas Fairy-Light Garlands
          if (uWorldVis > 0.004) {
            float tw = 0.52 + 0.48 * sin(uTime * aP2.y + aP2.x);
            float isW = step(aP2.z, 0.58);
            vec3 wCol = mix(vec3(0.82, 0.93, 1.00), vec3(1.00, 0.90, 0.72), isW);
            vec3 pCol = mix(vec3(1.00, 0.62, 0.84), vec3(1.00, 0.84, 0.78), isW);
            rgb = mix(wCol, pCol, uPinkMix);
            a = uWorldVis * al * tw;
          }
        } else if (kind < 3.5) {
          // 3: Crystalline Starlight Ice Carpet (freezes radially with uFreezeR!)
          if (uFloorVis > 0.004 && aP2.z < uFreezeR) {
            float cf = cos(uTime * 0.04), sf = sin(uTime * 0.04);
            p.xz = vec2(p.x * cf - p.z * sf, p.x * sf + p.z * cf);
            float radFade = smoothstep(6.6, 0.75, aP2.z) * smoothstep(uFreezeR, max(uFreezeR - 1.2, 0.0), aP2.z);
            float tw = 0.56 + 0.44 * sin(uTime * 2.1 + aP2.x);
            if (sh > 1.5 && sh < 2.5 && uPinkMix > 0.5) sh = 3.0;
            rgb = mix(vec3(0.88, 0.97, 1.0), vec3(1.0, 0.60, 0.84), uPinkMix);
            a = uFloorVis * radFade * tw * al;
            rot = uTime * aP2.y + aP2.x;
          }
        } else if (kind < 4.5) {
          // 4: Rippling Upside-Down Mirror-Lake Tree Reflections
          if (uReflectVis > 0.005 && uTreeWaveH > 0.05) {
            float lp = clamp((uTreeWaveH - aP2.w * 0.88) / 0.26, 0.0, 1.0);
            if (lp > 0.01) {
              float cs = cos(uSpinOffset), sn = sin(uSpinOffset);
              float rx = p.x * cs - p.z * sn;
              float rz = p.x * sn + p.z * cs;
              float waveX = sin(uTime * 2.2 + aP2.z * 6.5 + aP2.x) * (0.04 + 0.03 * aP2.z);
              p = vec3(rx + waveX, p.y, rz);
              float depthFade = exp(-aP2.z * 0.72);
              float shimmer = 0.62 + 0.38 * sin(uTime * 2.8 + aP2.x);
              float k = aP2.y;
              rgb = vec3(
                mix(k < 0.5 ? 0.86 : 0.68, 1.0, uPinkMix),
                mix(k < 0.5 ? 0.95 : 0.88, k < 0.45 ? 0.68 : 0.40, uPinkMix),
                mix(1.0, k < 0.45 ? 0.84 : 0.68, uPinkMix)
              );
              float lpE = 1.0 - pow(1.0 - lp, 3.0);
              a = uReflectVis * lpE * depthFade * shimmer * al;
            }
          }
        } else {
          // 5: Periodic Shooting Stars streaking across awakened midnight sky
          if (uWorldVis > 0.05) {
            float cyc = mod(uTime + aP2.x, aP2.y) / aP2.y;
            if (cyc < 0.14) {
              float mpProg = cyc / 0.14;
              float u = mpProg - aP2.z * 0.22;
              if (u >= 0.0 && u <= 1.0) {
                p.x += aP3.x * u;
                p.y += aP3.y * u;
                rgb = mix(vec3(0.90, 0.97, 1.0), vec3(1.0, 0.82, 0.94), uPinkMix);
                a = pow(1.0 - aP2.z, 1.8) * sin(mpProg * 3.14159265) * al * uWorldVis;
              }
            }
          }
        }

        if (a <= 0.003) {
          gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
          gl_PointSize = 0.0;
          vColor = vec4(0.0); vShape = 0.0; vRot = 0.0;
          return;
        }
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * mv;
        float dist = max(-mv.z, 0.45);
        gl_PointSize = clamp(sz * (uViewportH * 0.56) / dist, 1.2 * uPixelRatio, uMaxPtSize);
        vColor = vec4(rgb, a);
        vShape = sh;
        vRot = rot;
      }
    `,fragmentShader:`
      uniform sampler2D uTexSnowflake;
      uniform sampler2D uTexPinkLeaf;
      varying vec4 vColor;
      varying float vShape;
      varying float vRot;
      void main() {
        float baseAlpha = vColor.a;
        if (baseAlpha <= 0.003) discard;
        vec2 p = gl_PointCoord * 2.0 - 1.0;
        if (vShape < 0.5) {
          float r2 = dot(p, p);
          if (r2 > 0.96) discard;
          float intensity = (exp(-r2 * 11.5) + exp(-r2 * 3.4) * 0.42) * smoothstep(0.95, 0.50, sqrt(max(r2, 0.0001)));
          gl_FragColor = vec4(vColor.rgb * intensity * baseAlpha, intensity * baseAlpha);
        } else if (vShape < 1.5) {
          float r2 = dot(p, p);
          if (r2 > 0.96) discard;
          float core = exp(-r2 * 16.0) * 1.15;
          float ax = exp(-abs(p.y) * 15.0) * exp(-abs(p.x) * 3.6);
          float ay = exp(-abs(p.x) * 15.0) * exp(-abs(p.y) * 3.6);
          float star = (core + (ax + ay) * 0.85) * smoothstep(0.92, 0.48, sqrt(max(r2, 0.0001)));
          gl_FragColor = vec4(vColor.rgb * star * baseAlpha, star * baseAlpha);
        } else if (vShape < 3.5) {
          float c = cos(vRot), s = sin(vRot);
          vec2 uv = vec2(p.x * c - p.y * s, p.x * s + p.y * c) * 0.5 + 0.5;
          if (uv.x < 0.01 || uv.x > 0.99 || uv.y < 0.01 || uv.y > 0.99) discard;
          vec4 tex = vShape < 2.5 ? texture2D(uTexSnowflake, uv) : texture2D(uTexPinkLeaf, uv);
          if (tex.a <= 0.02) discard;
          float a = tex.a * baseAlpha;
          gl_FragColor = vec4(tex.rgb * vColor.rgb * a, a);
        } else {
          float r2 = dot(p, p);
          if (r2 > 0.98) discard;
          float r = sqrt(max(r2, 0.0001));
          float a = smoothstep(0.96, 0.22, r) * (0.62 + 0.38 * exp(-r2 * 3.2)) * baseAlpha;
          gl_FragColor = vec4(vColor.rgb * a, a);
        }
      }
    `,transparent:!0,depthWrite:!1,blending:Ei}),fc=new Nr(Ua,Ii);fc.frustumCulled=!1,fc.renderOrder=5,xe.add(fc);let ii=(()=>{let x=null,R=null,S=!0,P=null,k=0;function w(){if(!x){let G=window.AudioContext||window.webkitAudioContext;if(!G)return null;x=new G,R=x.createGain(),R.gain.value=S?.32:0,R.connect(x.destination)}return x.state==="suspended"&&x.resume().catch(()=>{}),x}function q(G,ue,Q,W=0){if(!S)return;let $e=w();if(!$e)return;let Be=$e.currentTime+W,Je=$e.createOscillator(),Ae=$e.createOscillator(),Me=$e.createGain(),lt=$e.createGain();Je.type="sine",Je.frequency.setValueAtTime(G,Be),Ae.type="triangle",Ae.frequency.setValueAtTime(G*2,Be),lt.gain.setValueAtTime(.14,Be),Me.gain.setValueAtTime(1e-4,Be),Me.gain.exponentialRampToValueAtTime(Q,Be+.025),Me.gain.exponentialRampToValueAtTime(1e-4,Be+ue),Je.connect(Me),Ae.connect(lt),lt.connect(Me),Me.connect(R),Je.start(Be),Ae.start(Be),Je.stop(Be+ue+.05),Ae.stop(Be+ue+.05)}let $=[[783.99,392],[880,0],[783.99,0],[659.25,329.63],[783.99,392],[880,0],[783.99,0],[659.25,329.63],[1174.66,587.33],[1174.66,0],[987.77,493.88],[0,0],[1046.5,523.25],[1046.5,0],[783.99,392],[0,0],[880,440],[880,0],[1046.5,0],[987.77,0],[880,0],[783.99,392],[880,0],[783.99,0],[659.25,329.63],[0,0],[523.25,261.63],[0,0]];return{unlock:()=>{S&&w()},playGiftOpen:()=>[523.25,659.25,783.99,987.77,1318.5,1567.98].forEach((G,ue)=>q(G,2.4,.12-ue*.01,ue*.11)),playCardUnfold:()=>[659.25,783.99,987.77,1174.66,1567.98,1975.53].forEach((G,ue)=>q(G,2.3,.095,ue*.085)),playCardDissolve:()=>[587.33,783.99,987.77,1174.66,1318.5,1567.98,2093,2637.02].forEach((G,ue)=>q(G,2.6,.1,ue*.075)),playSnowflakeAscent:()=>[783.99,987.77,1174.66,1318.5,1567.98,1975.53,2349.32].forEach((G,ue)=>q(G,2.2,.085,ue*.42)),playTreeBloom:()=>[392,523.25,659.25,783.99,1046.5,1318.5].forEach((G,ue)=>q(G,3.2,.09,ue*.14)),playTreeCrown:()=>[261.63,392,523.25,659.25,783.99,1046.5,1567.98,2093].forEach((G,ue)=>q(G,3.8,.1,ue*.075)),playScatterTransform:G=>(G?[1567.98,1318.5,1174.66,987.77,880,1046.5,1318.5,1661.22,1975.53,2489.02]:[1975.53,1567.98,1318.5,1046.5,783.99,987.77,1174.66,1567.98,2093]).forEach((ue,Q)=>q(ue,2.4,.11,Q*.12)),playPinkBloom:()=>[311.13,392,466.16,587.33,698.46,932.33,1174.66,1567.98].forEach((G,ue)=>q(G,4.2,.095,ue*.075)),startMelody:()=>{P&&clearInterval(P),k=0,P=setInterval(()=>{if(!S)return;let G=$[k%$.length];G[0]&&q(G[0],2.4,.068,0),G[1]&&q(G[1],3,.04,.02),k++},720)},stopMelody:()=>{P&&(clearInterval(P),P=null)},setEnabled:G=>{S=G,R&&x&&R.gain.setTargetAtTime(G?.32:0,x.currentTime,.12),G&&w()},isEnabled:()=>S}})(),_e="IDLE",qn=0,nn=0,at=0,An=0,mi=0,Zn=0,Bm=0,zm=0,si=-1,xr=12,Na=!1,Fa=!1,Oa=!1,Ba=!1,dc=!1,za=0,_r=0,Zr=.19,gi=.19,vr=X.giftDist,Un=X.giftDist,Kr=X.giftLookY,Vn=X.giftLookY,xi=!1,To=!1,Eo=!1,ka=!1,km=0,Hm=0,Su=0,bu=0,Vm=!1,yr=0,Gm=0,Tu=0,Eu=0,Wm=document.getElementById("btn-replay"),pc=document.getElementById("card-hint"),vs=V.domElement,Xm="",Ha=!1,Va="";Wm&&Wm.addEventListener("click",Pu),vs.addEventListener("contextmenu",x=>x.preventDefault()),vs.addEventListener("touchstart",x=>{ii.unlock(),x.touches.length===2&&(To=!1,Eo=!0,xi=!0,yr=Math.hypot(x.touches[0].clientX-x.touches[1].clientX,x.touches[0].clientY-x.touches[1].clientY),Gm=Un,Tu=(x.touches[0].clientY+x.touches[1].clientY)*.5)},{passive:!0}),vs.addEventListener("touchmove",x=>{if(x.touches.length===2&&yr>0){x.preventDefault();let R=Math.hypot(x.touches[0].clientX-x.touches[1].clientX,x.touches[0].clientY-x.touches[1].clientY),S=yr/Math.max(R,10);Un=T(Gm*S,1.65,26);let P=(x.touches[0].clientY+x.touches[1].clientY)*.5,k=P-Tu;Tu=P,(_e==="WHITE"||_e==="TO_PINK"||_e==="TO_WHITE")&&(Vn=T(Vn+k*.0055*(Un/8),-2.2,3.6))}},{passive:!1}),vs.addEventListener("touchend",x=>{x.touches.length<2&&(yr=0)},{passive:!0});let Ym=0;vs.addEventListener("pointerdown",x=>{yr>0||(To=!0,Eo=!1,ka=x.button===2||x.shiftKey,km=Su=x.clientX,Hm=bu=x.clientY,(_e==="WHITE"||_e==="TO_PINK"||_e==="TO_WHITE")&&vs.classList.add("dragging"))}),window.addEventListener("pointermove",x=>{let R=x.clientX/window.innerWidth*2-1,S=x.clientY/window.innerHeight*2-1;if(Vm=_e==="IDLE"&&!d&&Math.hypot(R,S)<.36,!To||yr>0)return;let P=x.clientX-Su,k=x.clientY-bu,w=_e==="WHITE"||_e==="TO_PINK"||_e==="TO_WHITE",q=w?d?16:7:42;Math.hypot(x.clientX-km,x.clientY-Hm)>q&&(Eo=!0,w&&(xi=!0)),Su=x.clientX,bu=x.clientY,w&&(ka||x.shiftKey?Vn=T(Vn+k*.0065*Math.max(.35,Un/9),-2.2,3.6):(_r-=P*.0058,gi=T(gi+k*.0044,-.32,.78)))}),window.addEventListener("pointerup",()=>{To&&!Eo&&!ka&&yr===0&&qm(),To=!1,ka=!1,vs.classList.remove("dragging")}),window.addEventListener("pointercancel",()=>{To=!1,Eo=!1,ka=!1,vs.classList.remove("dragging")}),vs.addEventListener("click",()=>{!Eo&&yr===0&&qm()}),vs.addEventListener("dblclick",()=>{(_e==="WHITE"||_e==="TO_PINK"||_e==="TO_WHITE")&&(_r=0,gi=.11,Un=X.treeDist,Vn=X.treeLookY)}),vs.addEventListener("wheel",x=>{if(x.preventDefault(),_e==="CARD_CLOSED"||_e==="CARD_OPEN"||_e==="CARD_CLOSING")return;xi=!0;let R=_e==="IDLE"?1.85:1.65;Un=T(Un+x.deltaY*.0042*Math.max(.38,Un/10),R,26)},{passive:!1}),window.addEventListener("keydown",x=>{x.code==="Space"||x.code==="Enter"?(x.preventDefault(),_e==="IDLE"?wu():_e==="CARD_CLOSED"&&An>=.85?Au():_e==="CARD_OPEN"&&mi>=.75?Ru():_e==="WHITE"&&qn>=11.8?Ga():_e==="TO_PINK"&&nn>=5.5?Cu():_e==="TO_WHITE"&&nn>=5.5&&Ga()):x.code==="KeyR"&&Pu()}),window.addEventListener("resize",mc),window.addEventListener("orientationchange",()=>setTimeout(mc,120));let gc="",Iu="",xc=16.6,Wa=0;window.__whiteXmas={open:wu,openCard:Au,closeCard:Ru,triggerToPink:Ga,triggerToWhite:Cu,whenTreeReady:()=>pr||Promise.resolve(),stepFrame:x=>Gu(x),setCameraTarget:(x,R,S,P)=>{xi=!0,typeof x=="number"&&(Un=T(x,1.65,26)),typeof R=="number"&&(Vn=T(R,-2.5,3.6)),typeof S=="number"&&(_r=S),typeof P=="number"&&(gi=P)},releaseCamera:()=>{xi=!1},getCanvas:()=>V.domElement,replay:()=>{wo(),Pu()},seekCard:(x,R)=>{wo(),xi=!1,_e=x||"CARD_CLOSED",qn=0,nn=0,An=x==="CARD_CLOSED"?R||0:2.2,mi=x==="CARD_OPEN"?R||0:1.6,Zn=x==="CARD_CLOSING"&&R||0,za=_r=0,vr=Un=X.giftDist,Zr=gi=.2,Kr=Vn=X.giftLookY,_e==="CARD_CLOSED"&&An>=1.5?Gn("\u70B9\u51FB\u706B\u6F06\uFF0C\u5C55\u5F00\u5723\u8BDE\u8D3A\u5361"):_e==="CARD_OPEN"&&mi>=.85?Gn("\u8F7B\u70B9\u6536\u8D77\u8D3A\u5361\uFF0C\u5F00\u542F\u5723\u8BDE\u6811"):Gn("")},seek:x=>{wo(),Gn(""),_e="WHITE",qn=x,An=2.2,mi=1.6,Zn=1.65,Ra.set(0,.25,1.85);let R=L(v(3.2,9.2,x));vr=Un=g(X.giftDist,X.treeDist,R),Zr=gi=g(.2,.11,R),Kr=Vn=g(X.giftLookY,X.treeLookY,R),Na=x>=3.4,Fa=x>=5.8,Oa=x>=11.8,Ba=x>=12.8},seekPink:(x,R)=>{wo(),Gn(""),qn=14.5,_e="TO_PINK",nn=x,typeof R=="number"?si=(R%xr+xr)%xr:si<0&&(si=0),vr=Un=X.treeDist,Zr=gi=.11,Kr=Vn=X.treeLookY,Na=Fa=Oa=Ba=!0,dc=x>=3.2},setBurstMode:x=>{si=(x%xr+xr)%xr},zoom:(x,R,S,P)=>{xi=!0,typeof x=="number"&&(vr=Un=T(x,1.65,26)),typeof R=="number"&&(Kr=Vn=T(R,-2.5,3.6)),typeof S=="number"&&(za=_r=S),typeof P=="number"&&(Zr=gi=P)},getState:()=>({state:_e,cardTime:An,cardOpenTime:mi,cardCloseTime:Zn,seqTime:qn,morphTime:nn,burstMode:si,isMobile:d,isWeChat:f,useBloom:Ne,hasEnvMap:it,hasHalfFloatFBO:te,maxDpr:N,dynDpr:j,fpsAvgMs:Math.round(xc*10)/10,framing:X})};let Ns=[0,0,0,0],zx=.26,Mr=0,Lu=.38,Du=1,_c=0,vc=0,yc=14,Mc=1,Uu=0,Sc=0,Nu=0,bc=1,Fu=0,Zm=0,Km=0,Jm=1;ke.parent||xe.add(ke);let Tc=new ms(16777215,0,7.5,1.8);Tc.position.set(.25,.45,-.35),ke.add(Tc);let $r=d?96:168,$m=[];for(let x=0;x<$r;x++){let R=x*2.399963229728653+u(-.18,.18),S=.48+.72*Math.pow(p(),.65);$m.push({ang:R,cosA:Math.cos(R),sinA:Math.sin(R),ring:S,phase:p(),speed:u(.85,1.55),len:u(1.4,3.4),thick:u(.006,.015),tint:p()})}let Xi=new Float32Array($r*4*3),Xs=new Float32Array($r*4*2),Xa=new Float32Array($r*4),jr=new Uint16Array($r*6);for(let x=0;x<$r;x++){let R=x*4;Xs[R*2]=0,Xs[R*2+1]=0,Xs[(R+1)*2]=0,Xs[(R+1)*2+1]=1,Xs[(R+2)*2]=1,Xs[(R+2)*2+1]=0,Xs[(R+3)*2]=1,Xs[(R+3)*2+1]=1;let S=x*6;jr[S]=R,jr[S+1]=R+1,jr[S+2]=R+2,jr[S+3]=R+2,jr[S+4]=R+1,jr[S+5]=R+3}let Qr=new Dn;Qr.setAttribute("position",new Zt(Xi,3)),Qr.setAttribute("uv",new Zt(Xs,2)),Qr.setAttribute("aAlpha",new Zt(Xa,1)),Qr.setIndex(new Zt(jr,1));let Ou=new on({uniforms:{uColorA:{value:new ce(13167871)},uColorB:{value:new ce(16777215)}},vertexShader:`
      attribute float aAlpha;
      varying vec2 vUv;
      varying float vAlpha;
      void main() {
        vUv = uv;
        vAlpha = aAlpha;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform vec3 uColorA;
      uniform vec3 uColorB;
      varying vec2 vUv;
      varying float vAlpha;
      void main() {
        if (vAlpha <= 0.004) discard;
        // Diamond-tapered starlight needle: blazing bright head at vUv.x -> 1, silky feather tail toward 0!
        float across = 1.0 - abs(vUv.y * 2.0 - 1.0);
        float core = pow(max(across, 0.0), 2.1);
        float along = smoothstep(0.0, 0.72, vUv.x) * smoothstep(1.0, 0.88, vUv.x);
        float a = core * along * vAlpha;
        vec3 col = mix(uColorA, uColorB, smoothstep(0.45, 0.95, vUv.x) * core);
        gl_FragColor = vec4(col * a, a);
      }
    `,transparent:!0,depthWrite:!1,depthTest:!1,side:bi,blending:Ei}),Ao=new Vt(Qr,Ou);Ao.visible=!1,Ao.frustumCulled=!1,Ao.renderOrder=20,ke.add(Ao);let _t=new In,jm=new ce,Bu=new ce,zu=new ce,Hu=null,Ya=0,rs=new U(0,.25,1.85),_i=.92,Wb=new Hi,Qm=new Hi,Xb=new fs;t&&!c?(o(100),window.__XMAS_BOOTED__=!0,a(),requestAnimationFrame(Vu),pr=(async()=>(await i(),await i(),ru()))().catch(x=>{throw console.warn("Stage 2 preload retry deferred:",x),pr=null,x})):(pr=ru(),await pr,Vx(),o(100),window.__XMAS_BOOTED__=!0,a(),c?Gu(1/60):requestAnimationFrame(Vu))}catch(c){console.error("WebGL boot failed, engaging ES5 2D fallback:",c),l()}})()});Gb();})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
