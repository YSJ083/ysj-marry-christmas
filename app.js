(()=>{var Fi=(s,e,t)=>()=>{if(t)throw t[0];try{return s&&(e=s(s=0)),e}catch(n){throw t=[n],n}};var t_=(s,e)=>()=>{try{return e||s((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};function ji(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ui[s&255]+ui[s>>8&255]+ui[s>>16&255]+ui[s>>24&255]+"-"+ui[e&255]+ui[e>>8&255]+"-"+ui[e>>16&15|64]+ui[e>>24&255]+"-"+ui[t&63|128]+ui[t>>8&255]+"-"+ui[t>>16&255]+ui[t>>24&255]+ui[n&255]+ui[n>>8&255]+ui[n>>16&255]+ui[n>>24&255]).toLowerCase()}function Qn(s,e,t){return Math.max(e,Math.min(t,s))}function ap(s,e){return(s%e+e)%e}function B_(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function z_(s,e,t){return s!==e?(t-s)/(e-s):0}function Qa(s,e,t){return(1-t)*s+t*e}function k_(s,e,t,n){return Qa(s,e,1-Math.exp(-t*n))}function H_(s,e=1){return e-Math.abs(ap(s,e*2)-e)}function V_(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function G_(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function W_(s,e){return s+Math.floor(Math.random()*(e-s+1))}function X_(s,e){return s+Math.random()*(e-s)}function Y_(s){return s*(.5-Math.random())}function q_(s){s!==void 0&&(y0=s);let e=y0+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Z_(s){return s*ja}function K_(s){return s*ea}function J_(s){return(s&s-1)===0&&s!==0}function $_(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function j_(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Q_(s,e,t,n,i){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),u=o((e+n)/2),f=r((e-n)/2),p=o((e-n)/2),d=r((n-e)/2),m=o((n-e)/2);switch(i){case"XYX":s.set(a*u,c*f,c*p,a*l);break;case"YZY":s.set(c*p,a*u,c*f,a*l);break;case"ZXZ":s.set(c*f,c*p,a*u,a*l);break;case"XZX":s.set(a*u,c*m,c*d,a*l);break;case"YXY":s.set(c*d,a*u,c*m,a*l);break;case"ZYZ":s.set(c*m,c*d,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function gs(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function gn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}function Kg(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function oc(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function ev(){let s=oc("canvas");return s.style.display="block",s}function Ka(s){s in M0||(M0[s]=!0,console.warn(s))}function tv(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function nv(s){let e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function iv(s){let e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}function Js(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Xo(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}function qu(s){return typeof HTMLImageElement!="undefined"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&s instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&s instanceof ImageBitmap?ud.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}function Ku(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Jr.fromArray(s,r);let a=i.x*Math.abs(Jr.x)+i.y*Math.abs(Jr.y)+i.z*Math.abs(Jr.z),c=e.dot(Jr),l=t.dot(Jr),u=n.dot(Jr);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}function lf(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}function mv(s,e,t,n,i,r,o,a){let c;if(e.side===ii?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,e.side===Qi,a),c===null)return null;Fl.copy(a),Fl.applyMatrix4(s.matrixWorld);let l=t.ray.origin.distanceTo(Fl);return l<t.near||l>t.far?null:{distance:l,point:Fl.clone(),object:s}}function Ol(s,e,t,n,i,r,o,a,c,l){s.getVertexPosition(a,Ll),s.getVertexPosition(c,Dl),s.getVertexPosition(l,Nl);let u=mv(s,e,t,n,Ll,Dl,Nl,B0);if(u){let f=new N;io.getBarycoord(B0,Ll,Dl,Nl,f),i&&(u.uv=io.getInterpolatedAttribute(i,a,c,l,f,new Me)),r&&(u.uv1=io.getInterpolatedAttribute(r,a,c,l,f,new Me)),o&&(u.normal=io.getInterpolatedAttribute(o,a,c,l,f,new N),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let p={a,b:c,c:l,normal:new N,materialIndex:0};io.getNormal(Ll,Dl,Nl,p.normal),u.face=p,u.barycoord=f}return u}function na(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Mi(s){let e={};for(let t=0;t<s.length;t++){let n=na(s[t]);for(let i in n)e[i]=n[i]}return e}function gv(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function $g(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Wt.workingColorSpace}function jg(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Mv(s){let e=new WeakMap;function t(a,c){let l=a.array,u=a.usage,f=l.byteLength,p=s.createBuffer();s.bindBuffer(c,p),s.bufferData(c,l,u),a.onUploadCallback();let d;if(l instanceof Float32Array)d=s.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=s.SHORT;else if(l instanceof Uint32Array)d=s.UNSIGNED_INT;else if(l instanceof Int32Array)d=s.INT;else if(l instanceof Int8Array)d=s.BYTE;else if(l instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:p,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,c,l){let u=c.array,f=c.updateRanges;if(s.bindBuffer(l,a),f.length===0)s.bufferSubData(l,0,u);else{f.sort((d,m)=>d.start-m.start);let p=0;for(let d=1;d<f.length;d++){let m=f[p],_=f[d];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++p,f[p]=_)}f.length=p+1;for(let d=0,m=f.length;d<m;d++){let _=f[d];s.bufferSubData(l,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(s.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:r,update:o}}function n1(s,e,t,n,i,r,o){let a=new he(0),c=r===!0?0:1,l,u,f=null,p=0,d=null;function m(C){let E=C.isScene===!0?C.background:null;return E&&E.isTexture&&(E=(C.backgroundBlurriness>0?t:e).get(E)),E}function _(C){let E=!1,M=m(C);M===null?g(a,c):M&&M.isColor&&(g(M,1),E=!0);let k=s.xr.getEnvironmentBlendMode();k==="additive"?n.buffers.color.setClear(0,0,0,1,o):k==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||E)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function h(C,E){let M=m(E);M&&(M.isCubeTexture||M.mapping===Nh)?(u===void 0&&(u=new zt(new js(1,1,1),new nn({name:"BackgroundCubeMaterial",uniforms:na(Is.backgroundCube.uniforms),vertexShader:Is.backgroundCube.vertexShader,fragmentShader:Is.backgroundCube.fragmentShader,side:ii,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(k,I,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),Qr.copy(E.backgroundRotation),Qr.x*=-1,Qr.y*=-1,Qr.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Qr.y*=-1,Qr.z*=-1),u.material.uniforms.envMap.value=M,u.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(t1.makeRotationFromEuler(Qr)),u.material.toneMapped=Wt.getTransfer(M.colorSpace)!==un,(f!==M||p!==M.version||d!==s.toneMapping)&&(u.material.needsUpdate=!0,f=M,p=M.version,d=s.toneMapping),u.layers.enableAll(),C.unshift(u,u.geometry,u.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new zt(new Ri(2,2),new nn({name:"BackgroundMaterial",uniforms:na(Is.background.uniforms),vertexShader:Is.background.vertexShader,fragmentShader:Is.background.fragmentShader,side:Qi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=Wt.getTransfer(M.colorSpace)!==un,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(f!==M||p!==M.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,f=M,p=M.version,d=s.toneMapping),l.layers.enableAll(),C.unshift(l,l.geometry,l.material,0,0,null))}function g(C,E){C.getRGB(zl,$g(s)),n.buffers.color.setClear(zl.r,zl.g,zl.b,E,o)}return{getClearColor:function(){return a},setClearColor:function(C,E=1){a.set(C),c=E,g(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(C){c=C,g(a,c)},render:_,addToRenderList:h}}function i1(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=p(null),r=i,o=!1;function a(y,L,ne,q,$){let fe=!1,ee=f(q,ne,L);r!==ee&&(r=ee,l(r.object)),fe=d(y,q,ne,$),fe&&m(y,q,ne,$),$!==null&&e.update($,s.ELEMENT_ARRAY_BUFFER),(fe||o)&&(o=!1,M(y,L,ne,q),$!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get($).buffer))}function c(){return s.createVertexArray()}function l(y){return s.bindVertexArray(y)}function u(y){return s.deleteVertexArray(y)}function f(y,L,ne){let q=ne.wireframe===!0,$=n[y.id];$===void 0&&($={},n[y.id]=$);let fe=$[L.id];fe===void 0&&(fe={},$[L.id]=fe);let ee=fe[q];return ee===void 0&&(ee=p(c()),fe[q]=ee),ee}function p(y){let L=[],ne=[],q=[];for(let $=0;$<t;$++)L[$]=0,ne[$]=0,q[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:ne,attributeDivisors:q,object:y,attributes:{},index:null}}function d(y,L,ne,q){let $=r.attributes,fe=L.attributes,ee=0,Se=ne.getAttributes();for(let X in Se)if(Se[X].location>=0){let Ze=$[X],me=fe[X];if(me===void 0&&(X==="instanceMatrix"&&y.instanceMatrix&&(me=y.instanceMatrix),X==="instanceColor"&&y.instanceColor&&(me=y.instanceColor)),Ze===void 0||Ze.attribute!==me||me&&Ze.data!==me.data)return!0;ee++}return r.attributesNum!==ee||r.index!==q}function m(y,L,ne,q){let $={},fe=L.attributes,ee=0,Se=ne.getAttributes();for(let X in Se)if(Se[X].location>=0){let Ze=fe[X];Ze===void 0&&(X==="instanceMatrix"&&y.instanceMatrix&&(Ze=y.instanceMatrix),X==="instanceColor"&&y.instanceColor&&(Ze=y.instanceColor));let me={};me.attribute=Ze,Ze&&Ze.data&&(me.data=Ze.data),$[X]=me,ee++}r.attributes=$,r.attributesNum=ee,r.index=q}function _(){let y=r.newAttributes;for(let L=0,ne=y.length;L<ne;L++)y[L]=0}function h(y){g(y,0)}function g(y,L){let ne=r.newAttributes,q=r.enabledAttributes,$=r.attributeDivisors;ne[y]=1,q[y]===0&&(s.enableVertexAttribArray(y),q[y]=1),$[y]!==L&&(s.vertexAttribDivisor(y,L),$[y]=L)}function C(){let y=r.newAttributes,L=r.enabledAttributes;for(let ne=0,q=L.length;ne<q;ne++)L[ne]!==y[ne]&&(s.disableVertexAttribArray(ne),L[ne]=0)}function E(y,L,ne,q,$,fe,ee){ee===!0?s.vertexAttribIPointer(y,L,ne,$,fe):s.vertexAttribPointer(y,L,ne,q,$,fe)}function M(y,L,ne,q){_();let $=q.attributes,fe=ne.getAttributes(),ee=L.defaultAttributeValues;for(let Se in fe){let X=fe[Se];if(X.location>=0){let ce=$[Se];if(ce===void 0&&(Se==="instanceMatrix"&&y.instanceMatrix&&(ce=y.instanceMatrix),Se==="instanceColor"&&y.instanceColor&&(ce=y.instanceColor)),ce!==void 0){let Ze=ce.normalized,me=ce.itemSize,Lt=e.get(ce);if(Lt===void 0)continue;let kt=Lt.buffer,le=Lt.type,Ae=Lt.bytesPerElement,ot=le===s.INT||le===s.UNSIGNED_INT||ce.gpuType===ep;if(ce.isInterleavedBufferAttribute){let Pe=ce.data,gt=Pe.stride,wt=ce.offset;if(Pe.isInstancedInterleavedBuffer){for(let Mt=0;Mt<X.locationSize;Mt++)g(X.location+Mt,Pe.meshPerAttribute);y.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=Pe.meshPerAttribute*Pe.count)}else for(let Mt=0;Mt<X.locationSize;Mt++)h(X.location+Mt);s.bindBuffer(s.ARRAY_BUFFER,kt);for(let Mt=0;Mt<X.locationSize;Mt++)E(X.location+Mt,me/X.locationSize,le,Ze,gt*Ae,(wt+me/X.locationSize*Mt)*Ae,ot)}else{if(ce.isInstancedBufferAttribute){for(let Pe=0;Pe<X.locationSize;Pe++)g(X.location+Pe,ce.meshPerAttribute);y.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let Pe=0;Pe<X.locationSize;Pe++)h(X.location+Pe);s.bindBuffer(s.ARRAY_BUFFER,kt);for(let Pe=0;Pe<X.locationSize;Pe++)E(X.location+Pe,me/X.locationSize,le,Ze,me*Ae,me/X.locationSize*Pe*Ae,ot)}}else if(ee!==void 0){let Ze=ee[Se];if(Ze!==void 0)switch(Ze.length){case 2:s.vertexAttrib2fv(X.location,Ze);break;case 3:s.vertexAttrib3fv(X.location,Ze);break;case 4:s.vertexAttrib4fv(X.location,Ze);break;default:s.vertexAttrib1fv(X.location,Ze)}}}}C()}function k(){z();for(let y in n){let L=n[y];for(let ne in L){let q=L[ne];for(let $ in q)u(q[$].object),delete q[$];delete L[ne]}delete n[y]}}function I(y){if(n[y.id]===void 0)return;let L=n[y.id];for(let ne in L){let q=L[ne];for(let $ in q)u(q[$].object),delete q[$];delete L[ne]}delete n[y.id]}function U(y){for(let L in n){let ne=n[L];if(ne[y.id]===void 0)continue;let q=ne[y.id];for(let $ in q)u(q[$].object),delete q[$];delete ne[y.id]}}function z(){A(),o=!0,r!==i&&(r=i,l(r.object))}function A(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:z,resetDefaultState:A,dispose:k,releaseStatesOfGeometry:I,releaseStatesOfProgram:U,initAttributes:_,enableAttribute:h,disableUnusedAttributes:C}}function s1(s,e,t){let n;function i(l){n=l}function r(l,u){s.drawArrays(n,l,u),t.update(u,n,1)}function o(l,u,f){f!==0&&(s.drawArraysInstanced(n,l,u,f),t.update(u,n,f))}function a(l,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,f);let d=0;for(let m=0;m<f;m++)d+=u[m];t.update(d,n,1)}function c(l,u,f,p){if(f===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<l.length;m++)o(l[m],u[m],p[m]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,u,0,p,0,f);let m=0;for(let _=0;_<f;_++)m+=u[_]*p[_];t.update(m,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function r1(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let U=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(U.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(U){return!(U!==$i&&n.convert(U)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(U){let z=U===ys&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(U!==$s&&n.convert(U)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&U!==_s&&!z)}function c(U){if(U==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";U="mediump"}return U==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let f=t.logarithmicDepthBuffer===!0,p=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),h=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),C=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),E=s.getParameter(s.MAX_VARYING_VECTORS),M=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),k=m>0,I=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reverseDepthBuffer:p,maxTextures:d,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:h,maxAttributes:g,maxVertexUniforms:C,maxVaryings:E,maxFragmentUniforms:M,vertexTextures:k,maxSamples:I}}function o1(s){let e=this,t=null,n=0,i=!1,r=!1,o=new Zs,a=new Ft,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,p){let d=f.length!==0||p||n!==0||i;return i=p,n=f.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,p){t=u(f,p,0)},this.setState=function(f,p,d){let m=f.clippingPlanes,_=f.clipIntersection,h=f.clipShadows,g=s.get(f);if(!i||m===null||m.length===0||r&&!h)r?u(null):l();else{let C=r?0:n,E=C*4,M=g.clippingState||null;c.value=M,M=u(m,p,E,d);for(let k=0;k!==E;++k)M[k]=t[k];g.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=C}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,p,d,m){let _=f!==null?f.length:0,h=null;if(_!==0){if(h=c.value,m!==!0||h===null){let g=d+_*4,C=p.matrixWorldInverse;a.getNormalMatrix(C),(h===null||h.length<g)&&(h=new Float32Array(g));for(let E=0,M=d;E!==_;++E,M+=4)o.copy(f[E]).applyMatrix4(C,a),o.normal.toArray(h,M),h[M+3]=o.constant}c.value=h,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,h}}function a1(s){let e=new WeakMap;function t(o,a){return a===Ff?o.mapping=Zo:a===Of&&(o.mapping=Ko),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ff||a===Of)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new md(c.height);return l.fromEquirectangularTexture(s,o),e.set(o,l),o.addEventListener("dispose",i),t(l.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}function c1(s){let e=[],t=[],n=[],i=s,r=s-Ho+1+H0.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);t.push(a);let c=1/a;o>s-Ho?c=H0[o-s+Ho-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),u=-l,f=1+l,p=[u,u,f,u,f,f,u,u,f,f,u,f],d=6,m=6,_=3,h=2,g=1,C=new Float32Array(_*m*d),E=new Float32Array(h*m*d),M=new Float32Array(g*m*d);for(let I=0;I<d;I++){let U=I%3*2/3-1,z=I>2?0:-1,A=[U,z,0,U+2/3,z,0,U+2/3,z+1,0,U,z,0,U+2/3,z+1,0,U,z+1,0];C.set(A,_*m*I),E.set(p,h*m*I);let y=[I,I,I,I,I,I];M.set(y,g*m*I)}let k=new Cn;k.setAttribute("position",new Xt(C,_)),k.setAttribute("uv",new Xt(E,h)),k.setAttribute("faceIndex",new Xt(M,g)),e.push(k),i>Ho&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function W0(s,e,t){let n=new Si(s,e,t);return n.texture.mapping=Nh,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function kl(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function l1(s,e,t){let n=new Float32Array(so),i=new N(0,1,0);return new nn({name:"SphericalGaussianBlur",defines:{n:so,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:cp(),fragmentShader:`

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
		`,blending:Ds,depthTest:!1,depthWrite:!1})}function X0(){return new nn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:cp(),fragmentShader:`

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
		`,blending:Ds,depthTest:!1,depthWrite:!1})}function Y0(){return new nn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:cp(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ds,depthTest:!1,depthWrite:!1})}function cp(){return`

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
	`}function h1(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Ff||c===Of,u=c===Zo||c===Ko;if(l||u){let f=e.get(a),p=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return t===null&&(t=new ia(s)),f=l?t.fromEquirectangular(a,f):t.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{let d=a.image;return l&&d&&d.height>0||u&&d&&i(d)?(t===null&&(t=new ia(s)),f=l?t.fromEquirectangular(a):t.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function i(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function u1(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&Ka("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function f1(s,e,t,n){let i={},r=new WeakMap;function o(f){let p=f.target;p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);for(let m in p.morphAttributes){let _=p.morphAttributes[m];for(let h=0,g=_.length;h<g;h++)e.remove(_[h])}p.removeEventListener("dispose",o),delete i[p.id];let d=r.get(p);d&&(e.remove(d),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function a(f,p){return i[p.id]===!0||(p.addEventListener("dispose",o),i[p.id]=!0,t.memory.geometries++),p}function c(f){let p=f.attributes;for(let m in p)e.update(p[m],s.ARRAY_BUFFER);let d=f.morphAttributes;for(let m in d){let _=d[m];for(let h=0,g=_.length;h<g;h++)e.update(_[h],s.ARRAY_BUFFER)}}function l(f){let p=[],d=f.index,m=f.attributes.position,_=0;if(d!==null){let C=d.array;_=d.version;for(let E=0,M=C.length;E<M;E+=3){let k=C[E+0],I=C[E+1],U=C[E+2];p.push(k,I,I,U,U,k)}}else if(m!==void 0){let C=m.array;_=m.version;for(let E=0,M=C.length/3-1;E<M;E+=3){let k=E+0,I=E+1,U=E+2;p.push(k,I,I,U,U,k)}}else return;let h=new(Kg(p)?ch:ah)(p,1);h.version=_;let g=r.get(f);g&&e.remove(g),r.set(f,h)}function u(f){let p=r.get(f);if(p){let d=f.index;d!==null&&p.version<d.version&&l(f)}else l(f);return r.get(f)}return{get:a,update:c,getWireframeAttribute:u}}function d1(s,e,t){let n;function i(p){n=p}let r,o;function a(p){r=p.type,o=p.bytesPerElement}function c(p,d){s.drawElements(n,d,r,p*o),t.update(d,n,1)}function l(p,d,m){m!==0&&(s.drawElementsInstanced(n,d,r,p*o,m),t.update(d,n,m))}function u(p,d,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,p,0,m);let h=0;for(let g=0;g<m;g++)h+=d[g];t.update(h,n,1)}function f(p,d,m,_){if(m===0)return;let h=e.get("WEBGL_multi_draw");if(h===null)for(let g=0;g<p.length;g++)l(p[g]/o,d[g],_[g]);else{h.multiDrawElementsInstancedWEBGL(n,d,0,r,p,0,_,0,m);let g=0;for(let C=0;C<m;C++)g+=d[C]*_[C];t.update(g,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function p1(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function m1(s,e,t){let n=new WeakMap,i=new cn;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0,p=n.get(a);if(p===void 0||p.count!==f){let A=function(){U.dispose(),n.delete(a),a.removeEventListener("dispose",A)};p!==void 0&&p.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,h=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],C=a.morphAttributes.color||[],E=0;d===!0&&(E=1),m===!0&&(E=2),_===!0&&(E=3);let M=a.attributes.position.count*E,k=1;M>e.maxTextureSize&&(k=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let I=new Float32Array(M*k*4*f),U=new rh(I,M,k,f);U.type=_s,U.needsUpdate=!0;let z=E*4;for(let y=0;y<f;y++){let L=h[y],ne=g[y],q=C[y],$=M*k*4*y;for(let fe=0;fe<L.count;fe++){let ee=fe*z;d===!0&&(i.fromBufferAttribute(L,fe),I[$+ee+0]=i.x,I[$+ee+1]=i.y,I[$+ee+2]=i.z,I[$+ee+3]=0),m===!0&&(i.fromBufferAttribute(ne,fe),I[$+ee+4]=i.x,I[$+ee+5]=i.y,I[$+ee+6]=i.z,I[$+ee+7]=0),_===!0&&(i.fromBufferAttribute(q,fe),I[$+ee+8]=i.x,I[$+ee+9]=i.y,I[$+ee+10]=i.z,I[$+ee+11]=q.itemSize===4?i.w:1)}}p={count:f,texture:U,size:new Me(M,k)},n.set(a,p),a.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let d=0;for(let _=0;_<l.length;_++)d+=l[_];let m=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(s,"morphTargetBaseInfluence",m),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",p.texture,t),c.getUniforms().setValue(s,"morphTargetsTextureSize",p.size)}return{update:r}}function g1(s,e,t,n){let i=new WeakMap;function r(c){let l=n.render.frame,u=c.geometry,f=e.get(c,u);if(i.get(f)!==l&&(e.update(f),i.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){let p=c.skeleton;i.get(p)!==l&&(p.update(),i.set(p,l))}return f}function o(){i=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}function ca(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=Z0[i];if(r===void 0&&(r=new Float32Array(i),Z0[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function Yn(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function qn(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Oh(s,e){let t=K0[e];t===void 0&&(t=new Int32Array(e),K0[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function x1(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function _1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yn(t,e))return;s.uniform2fv(this.addr,e),qn(t,e)}}function v1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Yn(t,e))return;s.uniform3fv(this.addr,e),qn(t,e)}}function y1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yn(t,e))return;s.uniform4fv(this.addr,e),qn(t,e)}}function M1(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Yn(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),qn(t,e)}else{if(Yn(t,n))return;j0.set(n),s.uniformMatrix2fv(this.addr,!1,j0),qn(t,n)}}function S1(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Yn(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),qn(t,e)}else{if(Yn(t,n))return;$0.set(n),s.uniformMatrix3fv(this.addr,!1,$0),qn(t,n)}}function b1(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Yn(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),qn(t,e)}else{if(Yn(t,n))return;J0.set(n),s.uniformMatrix4fv(this.addr,!1,J0),qn(t,n)}}function T1(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function E1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yn(t,e))return;s.uniform2iv(this.addr,e),qn(t,e)}}function w1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Yn(t,e))return;s.uniform3iv(this.addr,e),qn(t,e)}}function A1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yn(t,e))return;s.uniform4iv(this.addr,e),qn(t,e)}}function R1(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function C1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yn(t,e))return;s.uniform2uiv(this.addr,e),qn(t,e)}}function P1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Yn(t,e))return;s.uniform3uiv(this.addr,e),qn(t,e)}}function I1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yn(t,e))return;s.uniform4uiv(this.addr,e),qn(t,e)}}function L1(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(q0.compareFunction=Zg,r=q0):r=Qg,t.setTexture2D(e||r,i)}function D1(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||tx,i)}function N1(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||nx,i)}function U1(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||ex,i)}function F1(s){switch(s){case 5126:return x1;case 35664:return _1;case 35665:return v1;case 35666:return y1;case 35674:return M1;case 35675:return S1;case 35676:return b1;case 5124:case 35670:return T1;case 35667:case 35671:return E1;case 35668:case 35672:return w1;case 35669:case 35673:return A1;case 5125:return R1;case 36294:return C1;case 36295:return P1;case 36296:return I1;case 35678:case 36198:case 36298:case 36306:case 35682:return L1;case 35679:case 36299:case 36307:return D1;case 35680:case 36300:case 36308:case 36293:return N1;case 36289:case 36303:case 36311:case 36292:return U1}}function O1(s,e){s.uniform1fv(this.addr,e)}function B1(s,e){let t=ca(e,this.size,2);s.uniform2fv(this.addr,t)}function z1(s,e){let t=ca(e,this.size,3);s.uniform3fv(this.addr,t)}function k1(s,e){let t=ca(e,this.size,4);s.uniform4fv(this.addr,t)}function H1(s,e){let t=ca(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function V1(s,e){let t=ca(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function G1(s,e){let t=ca(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function W1(s,e){s.uniform1iv(this.addr,e)}function X1(s,e){s.uniform2iv(this.addr,e)}function Y1(s,e){s.uniform3iv(this.addr,e)}function q1(s,e){s.uniform4iv(this.addr,e)}function Z1(s,e){s.uniform1uiv(this.addr,e)}function K1(s,e){s.uniform2uiv(this.addr,e)}function J1(s,e){s.uniform3uiv(this.addr,e)}function $1(s,e){s.uniform4uiv(this.addr,e)}function j1(s,e,t){let n=this.cache,i=e.length,r=Oh(t,i);Yn(n,r)||(s.uniform1iv(this.addr,r),qn(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||Qg,r[o])}function Q1(s,e,t){let n=this.cache,i=e.length,r=Oh(t,i);Yn(n,r)||(s.uniform1iv(this.addr,r),qn(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||tx,r[o])}function eS(s,e,t){let n=this.cache,i=e.length,r=Oh(t,i);Yn(n,r)||(s.uniform1iv(this.addr,r),qn(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||nx,r[o])}function tS(s,e,t){let n=this.cache,i=e.length,r=Oh(t,i);Yn(n,r)||(s.uniform1iv(this.addr,r),qn(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||ex,r[o])}function nS(s){switch(s){case 5126:return O1;case 35664:return B1;case 35665:return z1;case 35666:return k1;case 35674:return H1;case 35675:return V1;case 35676:return G1;case 5124:case 35670:return W1;case 35667:case 35671:return X1;case 35668:case 35672:return Y1;case 35669:case 35673:return q1;case 5125:return Z1;case 36294:return K1;case 36295:return J1;case 36296:return $1;case 35678:case 36198:case 36298:case 36306:case 35682:return j1;case 35679:case 36299:case 36307:return Q1;case 35680:case 36300:case 36308:case 36293:return eS;case 36289:case 36303:case 36311:case 36292:return tS}}function Q0(s,e){s.seq.push(e),s.map[e.id]=e}function iS(s,e,t){let n=s.name,i=n.length;for(_f.lastIndex=0;;){let r=_f.exec(n),o=_f.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){Q0(t,l===void 0?new gd(a,s,e):new xd(a,s,e));break}else{let f=t.map[a];f===void 0&&(f=new _d(a),Q0(t,f)),t=f}}}function eg(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}function oS(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}function aS(s){Wt._getMatrix(tg,Wt.workingColorSpace,s);let e=`mat3( ${tg.elements.map(t=>t.toFixed(4))} )`;switch(Wt.getTransfer(s)){case Fh:return[e,"LinearTransferOETF"];case un:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function ng(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),i=s.getShaderInfoLog(e).trim();if(n&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+oS(s.getShaderSource(e),o)}else return i}function cS(s,e){let t=aS(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function lS(s,e){let t;switch(e){case Zd:t="Linear";break;case Kd:t="Reinhard";break;case Jd:t="Cineon";break;case bc:t="ACESFilmic";break;case $d:t="AgX";break;case jd:t="Neutral";break;case E_:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function hS(){Wt.getLuminanceCoefficients(Hl);let s=Hl.x.toFixed(4),e=Hl.y.toFixed(4),t=Hl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function uS(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ja).join(`
`)}function fS(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function dS(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function Ja(s){return s!==""}function ig(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function sg(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function vd(s){return s.replace(pS,gS)}function gS(s,e){let t=Bt[e];if(t===void 0){let n=mS.get(e);if(n!==void 0)t=Bt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return vd(t)}function rg(s){return s.replace(xS,_S)}function _S(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function og(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}function vS(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Ng?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===s_?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===qs&&(e="SHADOWMAP_TYPE_VSM"),e}function yS(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Zo:case Ko:e="ENVMAP_TYPE_CUBE";break;case Nh:e="ENVMAP_TYPE_CUBE_UV";break}return e}function MS(s){let e="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===Ko&&(e="ENVMAP_MODE_REFRACTION"),e}function SS(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Ug:e="ENVMAP_BLENDING_MULTIPLY";break;case b_:e="ENVMAP_BLENDING_MIX";break;case T_:e="ENVMAP_BLENDING_ADD";break}return e}function bS(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function TS(s,e,t,n){let i=s.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=vS(t),l=yS(t),u=MS(t),f=SS(t),p=bS(t),d=uS(t),m=fS(r),_=i.createProgram(),h,g,C=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Ja).join(`
`),h.length>0&&(h+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Ja).join(`
`),g.length>0&&(g+=`
`)):(h=[og(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ja).join(`
`),g=[og(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Mr?"#define TONE_MAPPING":"",t.toneMapping!==Mr?Bt.tonemapping_pars_fragment:"",t.toneMapping!==Mr?lS("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Bt.colorspace_pars_fragment,cS("linearToOutputTexel",t.outputColorSpace),hS(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ja).join(`
`)),o=vd(o),o=ig(o,t),o=sg(o,t),a=vd(a),a=ig(a,t),a=sg(a,t),o=rg(o),a=rg(a),t.isRawShaderMaterial!==!0&&(C=`#version 300 es
`,h=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+h,g=["#define varying in",t.glslVersion===v0?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===v0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let E=C+h+o,M=C+g+a,k=eg(i,i.VERTEX_SHADER,E),I=eg(i,i.FRAGMENT_SHADER,M);i.attachShader(_,k),i.attachShader(_,I),t.index0AttributeName!==void 0?i.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function U(L){if(s.debug.checkShaderErrors){let ne=i.getProgramInfoLog(_).trim(),q=i.getShaderInfoLog(k).trim(),$=i.getShaderInfoLog(I).trim(),fe=!0,ee=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(fe=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,_,k,I);else{let Se=ng(i,k,"vertex"),X=ng(i,I,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+ne+`
`+Se+`
`+X)}else ne!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ne):(q===""||$==="")&&(ee=!1);ee&&(L.diagnostics={runnable:fe,programLog:ne,vertexShader:{log:q,prefix:h},fragmentShader:{log:$,prefix:g}})}i.deleteShader(k),i.deleteShader(I),z=new Yo(i,_),A=dS(i,_)}let z;this.getUniforms=function(){return z===void 0&&U(this),z};let A;this.getAttributes=function(){return A===void 0&&U(this),A};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=i.getProgramParameter(_,sS)),y},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=rS++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=k,this.fragmentShader=I,this}function wS(s,e,t,n,i,r,o){let a=new oh,c=new yd,l=new Set,u=[],f=i.logarithmicDepthBuffer,p=i.vertexTextures,d=i.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(A){return l.add(A),A===0?"uv":`uv${A}`}function h(A,y,L,ne,q){let $=ne.fog,fe=q.geometry,ee=A.isMeshStandardMaterial?ne.environment:null,Se=(A.isMeshStandardMaterial?t:e).get(A.envMap||ee),X=Se&&Se.mapping===Nh?Se.image.height:null,ce=m[A.type];A.precision!==null&&(d=i.getMaxPrecision(A.precision),d!==A.precision&&console.warn("THREE.WebGLProgram.getParameters:",A.precision,"not supported, using",d,"instead."));let Ze=fe.morphAttributes.position||fe.morphAttributes.normal||fe.morphAttributes.color,me=Ze!==void 0?Ze.length:0,Lt=0;fe.morphAttributes.position!==void 0&&(Lt=1),fe.morphAttributes.normal!==void 0&&(Lt=2),fe.morphAttributes.color!==void 0&&(Lt=3);let kt,le,Ae,ot;if(ce){let sn=Is[ce];kt=sn.vertexShader,le=sn.fragmentShader}else kt=A.vertexShader,le=A.fragmentShader,c.update(A),Ae=c.getVertexShaderID(A),ot=c.getFragmentShaderID(A);let Pe=s.getRenderTarget(),gt=s.state.buffers.depth.getReversed(),wt=q.isInstancedMesh===!0,Mt=q.isBatchedMesh===!0,Ht=!!A.map,ue=!!A.matcap,be=!!Se,P=!!A.aoMap,dt=!!A.lightMap,ye=!!A.bumpMap,je=!!A.normalMap,De=!!A.displacementMap,bt=!!A.emissiveMap,Qe=!!A.metalnessMap,R=!!A.roughnessMap,S=A.anisotropy>0,Y=A.clearcoat>0,se=A.dispersion>0,ge=A.iridescence>0,ae=A.sheen>0,rt=A.transmission>0,Fe=S&&!!A.anisotropyMap,Ke=Y&&!!A.clearcoatMap,Vt=Y&&!!A.clearcoatNormalMap,Te=Y&&!!A.clearcoatRoughnessMap,et=ge&&!!A.iridescenceMap,Tt=ge&&!!A.iridescenceThicknessMap,Pt=ae&&!!A.sheenColorMap,tt=ae&&!!A.sheenRoughnessMap,Yt=!!A.specularMap,Nt=!!A.specularColorMap,_n=!!A.specularIntensityMap,H=rt&&!!A.transmissionMap,Ge=rt&&!!A.thicknessMap,ie=!!A.gradientMap,de=!!A.alphaMap,Xe=A.alphaTest>0,We=!!A.alphaHash,At=!!A.extensions,wn=Mr;A.toneMapped&&(Pe===null||Pe.isXRRenderTarget===!0)&&(wn=s.toneMapping);let Zn={shaderID:ce,shaderType:A.type,shaderName:A.name,vertexShader:kt,fragmentShader:le,defines:A.defines,customVertexShaderID:Ae,customFragmentShaderID:ot,isRawShaderMaterial:A.isRawShaderMaterial===!0,glslVersion:A.glslVersion,precision:d,batching:Mt,batchingColor:Mt&&q._colorsTexture!==null,instancing:wt,instancingColor:wt&&q.instanceColor!==null,instancingMorph:wt&&q.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:Pe===null?s.outputColorSpace:Pe.isXRRenderTarget===!0?Pe.texture.colorSpace:xi,alphaToCoverage:!!A.alphaToCoverage,map:Ht,matcap:ue,envMap:be,envMapMode:be&&Se.mapping,envMapCubeUVHeight:X,aoMap:P,lightMap:dt,bumpMap:ye,normalMap:je,displacementMap:p&&De,emissiveMap:bt,normalMapObjectSpace:je&&A.normalMapType===P_,normalMapTangentSpace:je&&A.normalMapType===qg,metalnessMap:Qe,roughnessMap:R,anisotropy:S,anisotropyMap:Fe,clearcoat:Y,clearcoatMap:Ke,clearcoatNormalMap:Vt,clearcoatRoughnessMap:Te,dispersion:se,iridescence:ge,iridescenceMap:et,iridescenceThicknessMap:Tt,sheen:ae,sheenColorMap:Pt,sheenRoughnessMap:tt,specularMap:Yt,specularColorMap:Nt,specularIntensityMap:_n,transmission:rt,transmissionMap:H,thicknessMap:Ge,gradientMap:ie,opaque:A.transparent===!1&&A.blending===Go&&A.alphaToCoverage===!1,alphaMap:de,alphaTest:Xe,alphaHash:We,combine:A.combine,mapUv:Ht&&_(A.map.channel),aoMapUv:P&&_(A.aoMap.channel),lightMapUv:dt&&_(A.lightMap.channel),bumpMapUv:ye&&_(A.bumpMap.channel),normalMapUv:je&&_(A.normalMap.channel),displacementMapUv:De&&_(A.displacementMap.channel),emissiveMapUv:bt&&_(A.emissiveMap.channel),metalnessMapUv:Qe&&_(A.metalnessMap.channel),roughnessMapUv:R&&_(A.roughnessMap.channel),anisotropyMapUv:Fe&&_(A.anisotropyMap.channel),clearcoatMapUv:Ke&&_(A.clearcoatMap.channel),clearcoatNormalMapUv:Vt&&_(A.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Te&&_(A.clearcoatRoughnessMap.channel),iridescenceMapUv:et&&_(A.iridescenceMap.channel),iridescenceThicknessMapUv:Tt&&_(A.iridescenceThicknessMap.channel),sheenColorMapUv:Pt&&_(A.sheenColorMap.channel),sheenRoughnessMapUv:tt&&_(A.sheenRoughnessMap.channel),specularMapUv:Yt&&_(A.specularMap.channel),specularColorMapUv:Nt&&_(A.specularColorMap.channel),specularIntensityMapUv:_n&&_(A.specularIntensityMap.channel),transmissionMapUv:H&&_(A.transmissionMap.channel),thicknessMapUv:Ge&&_(A.thicknessMap.channel),alphaMapUv:de&&_(A.alphaMap.channel),vertexTangents:!!fe.attributes.tangent&&(je||S),vertexColors:A.vertexColors,vertexAlphas:A.vertexColors===!0&&!!fe.attributes.color&&fe.attributes.color.itemSize===4,pointsUvs:q.isPoints===!0&&!!fe.attributes.uv&&(Ht||de),fog:!!$,useFog:A.fog===!0,fogExp2:!!$&&$.isFogExp2,flatShading:A.flatShading===!0,sizeAttenuation:A.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:gt,skinning:q.isSkinnedMesh===!0,morphTargets:fe.morphAttributes.position!==void 0,morphNormals:fe.morphAttributes.normal!==void 0,morphColors:fe.morphAttributes.color!==void 0,morphTargetsCount:me,morphTextureStride:Lt,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:A.dithering,shadowMapEnabled:s.shadowMap.enabled&&L.length>0,shadowMapType:s.shadowMap.type,toneMapping:wn,decodeVideoTexture:Ht&&A.map.isVideoTexture===!0&&Wt.getTransfer(A.map.colorSpace)===un,decodeVideoTextureEmissive:bt&&A.emissiveMap.isVideoTexture===!0&&Wt.getTransfer(A.emissiveMap.colorSpace)===un,premultipliedAlpha:A.premultipliedAlpha,doubleSided:A.side===di,flipSided:A.side===ii,useDepthPacking:A.depthPacking>=0,depthPacking:A.depthPacking||0,index0AttributeName:A.index0AttributeName,extensionClipCullDistance:At&&A.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(At&&A.extensions.multiDraw===!0||Mt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:A.customProgramCacheKey()};return Zn.vertexUv1s=l.has(1),Zn.vertexUv2s=l.has(2),Zn.vertexUv3s=l.has(3),l.clear(),Zn}function g(A){let y=[];if(A.shaderID?y.push(A.shaderID):(y.push(A.customVertexShaderID),y.push(A.customFragmentShaderID)),A.defines!==void 0)for(let L in A.defines)y.push(L),y.push(A.defines[L]);return A.isRawShaderMaterial===!1&&(C(y,A),E(y,A),y.push(s.outputColorSpace)),y.push(A.customProgramCacheKey),y.join()}function C(A,y){A.push(y.precision),A.push(y.outputColorSpace),A.push(y.envMapMode),A.push(y.envMapCubeUVHeight),A.push(y.mapUv),A.push(y.alphaMapUv),A.push(y.lightMapUv),A.push(y.aoMapUv),A.push(y.bumpMapUv),A.push(y.normalMapUv),A.push(y.displacementMapUv),A.push(y.emissiveMapUv),A.push(y.metalnessMapUv),A.push(y.roughnessMapUv),A.push(y.anisotropyMapUv),A.push(y.clearcoatMapUv),A.push(y.clearcoatNormalMapUv),A.push(y.clearcoatRoughnessMapUv),A.push(y.iridescenceMapUv),A.push(y.iridescenceThicknessMapUv),A.push(y.sheenColorMapUv),A.push(y.sheenRoughnessMapUv),A.push(y.specularMapUv),A.push(y.specularColorMapUv),A.push(y.specularIntensityMapUv),A.push(y.transmissionMapUv),A.push(y.thicknessMapUv),A.push(y.combine),A.push(y.fogExp2),A.push(y.sizeAttenuation),A.push(y.morphTargetsCount),A.push(y.morphAttributeCount),A.push(y.numDirLights),A.push(y.numPointLights),A.push(y.numSpotLights),A.push(y.numSpotLightMaps),A.push(y.numHemiLights),A.push(y.numRectAreaLights),A.push(y.numDirLightShadows),A.push(y.numPointLightShadows),A.push(y.numSpotLightShadows),A.push(y.numSpotLightShadowsWithMaps),A.push(y.numLightProbes),A.push(y.shadowMapType),A.push(y.toneMapping),A.push(y.numClippingPlanes),A.push(y.numClipIntersection),A.push(y.depthPacking)}function E(A,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),A.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reverseDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),A.push(a.mask)}function M(A){let y=m[A.type],L;if(y){let ne=Is[y];L=Cr.clone(ne.uniforms)}else L=A.uniforms;return L}function k(A,y){let L;for(let ne=0,q=u.length;ne<q;ne++){let $=u[ne];if($.cacheKey===y){L=$,++L.usedTimes;break}}return L===void 0&&(L=new TS(s,y,A,r),u.push(L)),L}function I(A){if(--A.usedTimes===0){let y=u.indexOf(A);u[y]=u[u.length-1],u.pop(),A.destroy()}}function U(A){c.remove(A)}function z(){c.dispose()}return{getParameters:h,getProgramCacheKey:g,getUniforms:M,acquireProgram:k,releaseProgram:I,releaseShaderCache:U,programs:u,dispose:z}}function AS(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,c){s.get(o)[a]=c}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function RS(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function ag(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function cg(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(f,p,d,m,_,h){let g=s[e];return g===void 0?(g={id:f.id,object:f,geometry:p,material:d,groupOrder:m,renderOrder:f.renderOrder,z:_,group:h},s[e]=g):(g.id=f.id,g.object=f,g.geometry=p,g.material=d,g.groupOrder=m,g.renderOrder=f.renderOrder,g.z=_,g.group=h),e++,g}function a(f,p,d,m,_,h){let g=o(f,p,d,m,_,h);d.transmission>0?n.push(g):d.transparent===!0?i.push(g):t.push(g)}function c(f,p,d,m,_,h){let g=o(f,p,d,m,_,h);d.transmission>0?n.unshift(g):d.transparent===!0?i.unshift(g):t.unshift(g)}function l(f,p){t.length>1&&t.sort(f||RS),n.length>1&&n.sort(p||ag),i.length>1&&i.sort(p||ag)}function u(){for(let f=e,p=s.length;f<p;f++){let d=s[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:c,finish:u,sort:l}}function CS(){let s=new WeakMap;function e(n,i){let r=s.get(n),o;return r===void 0?(o=new cg,s.set(n,[o])):i>=r.length?(o=new cg,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function PS(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new N,color:new he};break;case"SpotLight":t={position:new N,direction:new N,color:new he,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new he,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new he,groundColor:new he};break;case"RectAreaLight":t={color:new he,position:new N,halfWidth:new N,halfHeight:new N};break}return s[e.id]=t,t}}}function IS(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}function DS(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function NS(s){let e=new PS,t=IS(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new N);let i=new N,r=new Ut,o=new Ut;function a(l){let u=0,f=0,p=0;for(let A=0;A<9;A++)n.probe[A].set(0,0,0);let d=0,m=0,_=0,h=0,g=0,C=0,E=0,M=0,k=0,I=0,U=0;l.sort(DS);for(let A=0,y=l.length;A<y;A++){let L=l[A],ne=L.color,q=L.intensity,$=L.distance,fe=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)u+=ne.r*q,f+=ne.g*q,p+=ne.b*q;else if(L.isLightProbe){for(let ee=0;ee<9;ee++)n.probe[ee].addScaledVector(L.sh.coefficients[ee],q);U++}else if(L.isDirectionalLight){let ee=e.get(L);if(ee.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let Se=L.shadow,X=t.get(L);X.shadowIntensity=Se.intensity,X.shadowBias=Se.bias,X.shadowNormalBias=Se.normalBias,X.shadowRadius=Se.radius,X.shadowMapSize=Se.mapSize,n.directionalShadow[d]=X,n.directionalShadowMap[d]=fe,n.directionalShadowMatrix[d]=L.shadow.matrix,C++}n.directional[d]=ee,d++}else if(L.isSpotLight){let ee=e.get(L);ee.position.setFromMatrixPosition(L.matrixWorld),ee.color.copy(ne).multiplyScalar(q),ee.distance=$,ee.coneCos=Math.cos(L.angle),ee.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),ee.decay=L.decay,n.spot[_]=ee;let Se=L.shadow;if(L.map&&(n.spotLightMap[k]=L.map,k++,Se.updateMatrices(L),L.castShadow&&I++),n.spotLightMatrix[_]=Se.matrix,L.castShadow){let X=t.get(L);X.shadowIntensity=Se.intensity,X.shadowBias=Se.bias,X.shadowNormalBias=Se.normalBias,X.shadowRadius=Se.radius,X.shadowMapSize=Se.mapSize,n.spotShadow[_]=X,n.spotShadowMap[_]=fe,M++}_++}else if(L.isRectAreaLight){let ee=e.get(L);ee.color.copy(ne).multiplyScalar(q),ee.halfWidth.set(L.width*.5,0,0),ee.halfHeight.set(0,L.height*.5,0),n.rectArea[h]=ee,h++}else if(L.isPointLight){let ee=e.get(L);if(ee.color.copy(L.color).multiplyScalar(L.intensity),ee.distance=L.distance,ee.decay=L.decay,L.castShadow){let Se=L.shadow,X=t.get(L);X.shadowIntensity=Se.intensity,X.shadowBias=Se.bias,X.shadowNormalBias=Se.normalBias,X.shadowRadius=Se.radius,X.shadowMapSize=Se.mapSize,X.shadowCameraNear=Se.camera.near,X.shadowCameraFar=Se.camera.far,n.pointShadow[m]=X,n.pointShadowMap[m]=fe,n.pointShadowMatrix[m]=L.shadow.matrix,E++}n.point[m]=ee,m++}else if(L.isHemisphereLight){let ee=e.get(L);ee.skyColor.copy(L.color).multiplyScalar(q),ee.groundColor.copy(L.groundColor).multiplyScalar(q),n.hemi[g]=ee,g++}}h>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ve.LTC_FLOAT_1,n.rectAreaLTC2=Ve.LTC_FLOAT_2):(n.rectAreaLTC1=Ve.LTC_HALF_1,n.rectAreaLTC2=Ve.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=p;let z=n.hash;(z.directionalLength!==d||z.pointLength!==m||z.spotLength!==_||z.rectAreaLength!==h||z.hemiLength!==g||z.numDirectionalShadows!==C||z.numPointShadows!==E||z.numSpotShadows!==M||z.numSpotMaps!==k||z.numLightProbes!==U)&&(n.directional.length=d,n.spot.length=_,n.rectArea.length=h,n.point.length=m,n.hemi.length=g,n.directionalShadow.length=C,n.directionalShadowMap.length=C,n.pointShadow.length=E,n.pointShadowMap.length=E,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=C,n.pointShadowMatrix.length=E,n.spotLightMatrix.length=M+k-I,n.spotLightMap.length=k,n.numSpotLightShadowsWithMaps=I,n.numLightProbes=U,z.directionalLength=d,z.pointLength=m,z.spotLength=_,z.rectAreaLength=h,z.hemiLength=g,z.numDirectionalShadows=C,z.numPointShadows=E,z.numSpotShadows=M,z.numSpotMaps=k,z.numLightProbes=U,n.version=LS++)}function c(l,u){let f=0,p=0,d=0,m=0,_=0,h=u.matrixWorldInverse;for(let g=0,C=l.length;g<C;g++){let E=l[g];if(E.isDirectionalLight){let M=n.directional[f];M.direction.setFromMatrixPosition(E.matrixWorld),i.setFromMatrixPosition(E.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(h),f++}else if(E.isSpotLight){let M=n.spot[d];M.position.setFromMatrixPosition(E.matrixWorld),M.position.applyMatrix4(h),M.direction.setFromMatrixPosition(E.matrixWorld),i.setFromMatrixPosition(E.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(h),d++}else if(E.isRectAreaLight){let M=n.rectArea[m];M.position.setFromMatrixPosition(E.matrixWorld),M.position.applyMatrix4(h),o.identity(),r.copy(E.matrixWorld),r.premultiply(h),o.extractRotation(r),M.halfWidth.set(E.width*.5,0,0),M.halfHeight.set(0,E.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),m++}else if(E.isPointLight){let M=n.point[p];M.position.setFromMatrixPosition(E.matrixWorld),M.position.applyMatrix4(h),p++}else if(E.isHemisphereLight){let M=n.hemi[_];M.direction.setFromMatrixPosition(E.matrixWorld),M.direction.transformDirection(h),_++}}}return{setup:a,setupView:c,state:n}}function lg(s){let e=new NS(s),t=[],n=[];function i(u){l.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function US(s){let e=new WeakMap;function t(i,r=0){let o=e.get(i),a;return o===void 0?(a=new lg(s),e.set(i,[a])):r>=o.length?(a=new lg(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}function BS(s,e,t){let n=new ac,i=new Me,r=new Me,o=new cn,a=new Sd({depthPacking:C_}),c=new bd,l={},u=t.maxTextureSize,f={[Qi]:ii,[ii]:Qi,[di]:di},p=new nn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Me},radius:{value:4}},vertexShader:FS,fragmentShader:OS}),d=p.clone();d.defines.HORIZONTAL_PASS=1;let m=new Cn;m.setAttribute("position",new Xt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new zt(m,p),h=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ng;let g=this.type;this.render=function(I,U,z){if(h.enabled===!1||h.autoUpdate===!1&&h.needsUpdate===!1||I.length===0)return;let A=s.getRenderTarget(),y=s.getActiveCubeFace(),L=s.getActiveMipmapLevel(),ne=s.state;ne.setBlending(Ds),ne.buffers.color.setClear(1,1,1,1),ne.buffers.depth.setTest(!0),ne.setScissorTest(!1);let q=g!==qs&&this.type===qs,$=g===qs&&this.type!==qs;for(let fe=0,ee=I.length;fe<ee;fe++){let Se=I[fe],X=Se.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",Se,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;i.copy(X.mapSize);let ce=X.getFrameExtents();if(i.multiply(ce),r.copy(X.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/ce.x),i.x=r.x*ce.x,X.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/ce.y),i.y=r.y*ce.y,X.mapSize.y=r.y)),X.map===null||q===!0||$===!0){let me=this.type!==qs?{minFilter:pi,magFilter:pi}:{};X.map!==null&&X.map.dispose(),X.map=new Si(i.x,i.y,me),X.map.texture.name=Se.name+".shadowMap",X.camera.updateProjectionMatrix()}s.setRenderTarget(X.map),s.clear();let Ze=X.getViewportCount();for(let me=0;me<Ze;me++){let Lt=X.getViewport(me);o.set(r.x*Lt.x,r.y*Lt.y,r.x*Lt.z,r.y*Lt.w),ne.viewport(o),X.updateMatrices(Se,me),n=X.getFrustum(),M(U,z,X.camera,Se,this.type)}X.isPointLightShadow!==!0&&this.type===qs&&C(X,z),X.needsUpdate=!1}g=this.type,h.needsUpdate=!1,s.setRenderTarget(A,y,L)};function C(I,U){let z=e.update(_);p.defines.VSM_SAMPLES!==I.blurSamples&&(p.defines.VSM_SAMPLES=I.blurSamples,d.defines.VSM_SAMPLES=I.blurSamples,p.needsUpdate=!0,d.needsUpdate=!0),I.mapPass===null&&(I.mapPass=new Si(i.x,i.y)),p.uniforms.shadow_pass.value=I.map.texture,p.uniforms.resolution.value=I.mapSize,p.uniforms.radius.value=I.radius,s.setRenderTarget(I.mapPass),s.clear(),s.renderBufferDirect(U,null,z,p,_,null),d.uniforms.shadow_pass.value=I.mapPass.texture,d.uniforms.resolution.value=I.mapSize,d.uniforms.radius.value=I.radius,s.setRenderTarget(I.map),s.clear(),s.renderBufferDirect(U,null,z,d,_,null)}function E(I,U,z,A){let y=null,L=z.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(L!==void 0)y=L;else if(y=z.isPointLight===!0?c:a,s.localClippingEnabled&&U.clipShadows===!0&&Array.isArray(U.clippingPlanes)&&U.clippingPlanes.length!==0||U.displacementMap&&U.displacementScale!==0||U.alphaMap&&U.alphaTest>0||U.map&&U.alphaTest>0){let ne=y.uuid,q=U.uuid,$=l[ne];$===void 0&&($={},l[ne]=$);let fe=$[q];fe===void 0&&(fe=y.clone(),$[q]=fe,U.addEventListener("dispose",k)),y=fe}if(y.visible=U.visible,y.wireframe=U.wireframe,A===qs?y.side=U.shadowSide!==null?U.shadowSide:U.side:y.side=U.shadowSide!==null?U.shadowSide:f[U.side],y.alphaMap=U.alphaMap,y.alphaTest=U.alphaTest,y.map=U.map,y.clipShadows=U.clipShadows,y.clippingPlanes=U.clippingPlanes,y.clipIntersection=U.clipIntersection,y.displacementMap=U.displacementMap,y.displacementScale=U.displacementScale,y.displacementBias=U.displacementBias,y.wireframeLinewidth=U.wireframeLinewidth,y.linewidth=U.linewidth,z.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let ne=s.properties.get(y);ne.light=z}return y}function M(I,U,z,A,y){if(I.visible===!1)return;if(I.layers.test(U.layers)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&y===qs)&&(!I.frustumCulled||n.intersectsObject(I))){I.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,I.matrixWorld);let q=e.update(I),$=I.material;if(Array.isArray($)){let fe=q.groups;for(let ee=0,Se=fe.length;ee<Se;ee++){let X=fe[ee],ce=$[X.materialIndex];if(ce&&ce.visible){let Ze=E(I,ce,A,y);I.onBeforeShadow(s,I,U,z,q,Ze,X),s.renderBufferDirect(z,null,q,Ze,I,X),I.onAfterShadow(s,I,U,z,q,Ze,X)}}}else if($.visible){let fe=E(I,$,A,y);I.onBeforeShadow(s,I,U,z,q,fe,null),s.renderBufferDirect(z,null,q,fe,I,null),I.onAfterShadow(s,I,U,z,q,fe,null)}}let ne=I.children;for(let q=0,$=ne.length;q<$;q++)M(ne[q],U,z,A,y)}function k(I){I.target.removeEventListener("dispose",k);for(let z in l){let A=l[z],y=I.target.uuid;y in A&&(A[y].dispose(),delete A[y])}}}function kS(s,e){function t(){let H=!1,Ge=new cn,ie=null,de=new cn(0,0,0,0);return{setMask:function(Xe){ie!==Xe&&!H&&(s.colorMask(Xe,Xe,Xe,Xe),ie=Xe)},setLocked:function(Xe){H=Xe},setClear:function(Xe,We,At,wn,Zn){Zn===!0&&(Xe*=wn,We*=wn,At*=wn),Ge.set(Xe,We,At,wn),de.equals(Ge)===!1&&(s.clearColor(Xe,We,At,wn),de.copy(Ge))},reset:function(){H=!1,ie=null,de.set(-1,0,0,0)}}}function n(){let H=!1,Ge=!1,ie=null,de=null,Xe=null;return{setReversed:function(We){if(Ge!==We){let At=e.get("EXT_clip_control");Ge?At.clipControlEXT(At.LOWER_LEFT_EXT,At.ZERO_TO_ONE_EXT):At.clipControlEXT(At.LOWER_LEFT_EXT,At.NEGATIVE_ONE_TO_ONE_EXT);let wn=Xe;Xe=null,this.setClear(wn)}Ge=We},getReversed:function(){return Ge},setTest:function(We){We?Pe(s.DEPTH_TEST):gt(s.DEPTH_TEST)},setMask:function(We){ie!==We&&!H&&(s.depthMask(We),ie=We)},setFunc:function(We){if(Ge&&(We=zS[We]),de!==We){switch(We){case Cf:s.depthFunc(s.NEVER);break;case Pf:s.depthFunc(s.ALWAYS);break;case If:s.depthFunc(s.LESS);break;case qo:s.depthFunc(s.LEQUAL);break;case Lf:s.depthFunc(s.EQUAL);break;case Df:s.depthFunc(s.GEQUAL);break;case Nf:s.depthFunc(s.GREATER);break;case Uf:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}de=We}},setLocked:function(We){H=We},setClear:function(We){Xe!==We&&(Ge&&(We=1-We),s.clearDepth(We),Xe=We)},reset:function(){H=!1,ie=null,de=null,Xe=null,Ge=!1}}}function i(){let H=!1,Ge=null,ie=null,de=null,Xe=null,We=null,At=null,wn=null,Zn=null;return{setTest:function(sn){H||(sn?Pe(s.STENCIL_TEST):gt(s.STENCIL_TEST))},setMask:function(sn){Ge!==sn&&!H&&(s.stencilMask(sn),Ge=sn)},setFunc:function(sn,Ci,si){(ie!==sn||de!==Ci||Xe!==si)&&(s.stencilFunc(sn,Ci,si),ie=sn,de=Ci,Xe=si)},setOp:function(sn,Ci,si){(We!==sn||At!==Ci||wn!==si)&&(s.stencilOp(sn,Ci,si),We=sn,At=Ci,wn=si)},setLocked:function(sn){H=sn},setClear:function(sn){Zn!==sn&&(s.clearStencil(sn),Zn=sn)},reset:function(){H=!1,Ge=null,ie=null,de=null,Xe=null,We=null,At=null,wn=null,Zn=null}}}let r=new t,o=new n,a=new i,c=new WeakMap,l=new WeakMap,u={},f={},p=new WeakMap,d=[],m=null,_=!1,h=null,g=null,C=null,E=null,M=null,k=null,I=null,U=new he(0,0,0),z=0,A=!1,y=null,L=null,ne=null,q=null,$=null,fe=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ee=!1,Se=0,X=s.getParameter(s.VERSION);X.indexOf("WebGL")!==-1?(Se=parseFloat(/^WebGL (\d)/.exec(X)[1]),ee=Se>=1):X.indexOf("OpenGL ES")!==-1&&(Se=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),ee=Se>=2);let ce=null,Ze={},me=s.getParameter(s.SCISSOR_BOX),Lt=s.getParameter(s.VIEWPORT),kt=new cn().fromArray(me),le=new cn().fromArray(Lt);function Ae(H,Ge,ie,de){let Xe=new Uint8Array(4),We=s.createTexture();s.bindTexture(H,We),s.texParameteri(H,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(H,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let At=0;At<ie;At++)H===s.TEXTURE_3D||H===s.TEXTURE_2D_ARRAY?s.texImage3D(Ge,0,s.RGBA,1,1,de,0,s.RGBA,s.UNSIGNED_BYTE,Xe):s.texImage2D(Ge+At,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Xe);return We}let ot={};ot[s.TEXTURE_2D]=Ae(s.TEXTURE_2D,s.TEXTURE_2D,1),ot[s.TEXTURE_CUBE_MAP]=Ae(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ot[s.TEXTURE_2D_ARRAY]=Ae(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ot[s.TEXTURE_3D]=Ae(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Pe(s.DEPTH_TEST),o.setFunc(qo),ye(!1),je(u0),Pe(s.CULL_FACE),P(Ds);function Pe(H){u[H]!==!0&&(s.enable(H),u[H]=!0)}function gt(H){u[H]!==!1&&(s.disable(H),u[H]=!1)}function wt(H,Ge){return f[H]!==Ge?(s.bindFramebuffer(H,Ge),f[H]=Ge,H===s.DRAW_FRAMEBUFFER&&(f[s.FRAMEBUFFER]=Ge),H===s.FRAMEBUFFER&&(f[s.DRAW_FRAMEBUFFER]=Ge),!0):!1}function Mt(H,Ge){let ie=d,de=!1;if(H){ie=p.get(Ge),ie===void 0&&(ie=[],p.set(Ge,ie));let Xe=H.textures;if(ie.length!==Xe.length||ie[0]!==s.COLOR_ATTACHMENT0){for(let We=0,At=Xe.length;We<At;We++)ie[We]=s.COLOR_ATTACHMENT0+We;ie.length=Xe.length,de=!0}}else ie[0]!==s.BACK&&(ie[0]=s.BACK,de=!0);de&&s.drawBuffers(ie)}function Ht(H){return m!==H?(s.useProgram(H),m=H,!0):!1}let ue={[no]:s.FUNC_ADD,[o_]:s.FUNC_SUBTRACT,[a_]:s.FUNC_REVERSE_SUBTRACT};ue[c_]=s.MIN,ue[l_]=s.MAX;let be={[h_]:s.ZERO,[u_]:s.ONE,[f_]:s.SRC_COLOR,[Af]:s.SRC_ALPHA,[__]:s.SRC_ALPHA_SATURATE,[g_]:s.DST_COLOR,[p_]:s.DST_ALPHA,[d_]:s.ONE_MINUS_SRC_COLOR,[Rf]:s.ONE_MINUS_SRC_ALPHA,[x_]:s.ONE_MINUS_DST_COLOR,[m_]:s.ONE_MINUS_DST_ALPHA,[v_]:s.CONSTANT_COLOR,[y_]:s.ONE_MINUS_CONSTANT_COLOR,[M_]:s.CONSTANT_ALPHA,[S_]:s.ONE_MINUS_CONSTANT_ALPHA};function P(H,Ge,ie,de,Xe,We,At,wn,Zn,sn){if(H===Ds){_===!0&&(gt(s.BLEND),_=!1);return}if(_===!1&&(Pe(s.BLEND),_=!0),H!==r_){if(H!==h||sn!==A){if((g!==no||M!==no)&&(s.blendEquation(s.FUNC_ADD),g=no,M=no),sn)switch(H){case Go:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case mi:s.blendFunc(s.ONE,s.ONE);break;case f0:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case d0:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case Go:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case mi:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case f0:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case d0:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}C=null,E=null,k=null,I=null,U.set(0,0,0),z=0,h=H,A=sn}return}Xe=Xe||Ge,We=We||ie,At=At||de,(Ge!==g||Xe!==M)&&(s.blendEquationSeparate(ue[Ge],ue[Xe]),g=Ge,M=Xe),(ie!==C||de!==E||We!==k||At!==I)&&(s.blendFuncSeparate(be[ie],be[de],be[We],be[At]),C=ie,E=de,k=We,I=At),(wn.equals(U)===!1||Zn!==z)&&(s.blendColor(wn.r,wn.g,wn.b,Zn),U.copy(wn),z=Zn),h=H,A=!1}function dt(H,Ge){H.side===di?gt(s.CULL_FACE):Pe(s.CULL_FACE);let ie=H.side===ii;Ge&&(ie=!ie),ye(ie),H.blending===Go&&H.transparent===!1?P(Ds):P(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),o.setFunc(H.depthFunc),o.setTest(H.depthTest),o.setMask(H.depthWrite),r.setMask(H.colorWrite);let de=H.stencilWrite;a.setTest(de),de&&(a.setMask(H.stencilWriteMask),a.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),a.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),bt(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?Pe(s.SAMPLE_ALPHA_TO_COVERAGE):gt(s.SAMPLE_ALPHA_TO_COVERAGE)}function ye(H){y!==H&&(H?s.frontFace(s.CW):s.frontFace(s.CCW),y=H)}function je(H){H!==n_?(Pe(s.CULL_FACE),H!==L&&(H===u0?s.cullFace(s.BACK):H===i_?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):gt(s.CULL_FACE),L=H}function De(H){H!==ne&&(ee&&s.lineWidth(H),ne=H)}function bt(H,Ge,ie){H?(Pe(s.POLYGON_OFFSET_FILL),(q!==Ge||$!==ie)&&(s.polygonOffset(Ge,ie),q=Ge,$=ie)):gt(s.POLYGON_OFFSET_FILL)}function Qe(H){H?Pe(s.SCISSOR_TEST):gt(s.SCISSOR_TEST)}function R(H){H===void 0&&(H=s.TEXTURE0+fe-1),ce!==H&&(s.activeTexture(H),ce=H)}function S(H,Ge,ie){ie===void 0&&(ce===null?ie=s.TEXTURE0+fe-1:ie=ce);let de=Ze[ie];de===void 0&&(de={type:void 0,texture:void 0},Ze[ie]=de),(de.type!==H||de.texture!==Ge)&&(ce!==ie&&(s.activeTexture(ie),ce=ie),s.bindTexture(H,Ge||ot[H]),de.type=H,de.texture=Ge)}function Y(){let H=Ze[ce];H!==void 0&&H.type!==void 0&&(s.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function se(){try{s.compressedTexImage2D.apply(s,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ge(){try{s.compressedTexImage3D.apply(s,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ae(){try{s.texSubImage2D.apply(s,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function rt(){try{s.texSubImage3D.apply(s,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Fe(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ke(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Vt(){try{s.texStorage2D.apply(s,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Te(){try{s.texStorage3D.apply(s,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function et(){try{s.texImage2D.apply(s,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Tt(){try{s.texImage3D.apply(s,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Pt(H){kt.equals(H)===!1&&(s.scissor(H.x,H.y,H.z,H.w),kt.copy(H))}function tt(H){le.equals(H)===!1&&(s.viewport(H.x,H.y,H.z,H.w),le.copy(H))}function Yt(H,Ge){let ie=l.get(Ge);ie===void 0&&(ie=new WeakMap,l.set(Ge,ie));let de=ie.get(H);de===void 0&&(de=s.getUniformBlockIndex(Ge,H.name),ie.set(H,de))}function Nt(H,Ge){let de=l.get(Ge).get(H);c.get(Ge)!==de&&(s.uniformBlockBinding(Ge,de,H.__bindingPointIndex),c.set(Ge,de))}function _n(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),u={},ce=null,Ze={},f={},p=new WeakMap,d=[],m=null,_=!1,h=null,g=null,C=null,E=null,M=null,k=null,I=null,U=new he(0,0,0),z=0,A=!1,y=null,L=null,ne=null,q=null,$=null,kt.set(0,0,s.canvas.width,s.canvas.height),le.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Pe,disable:gt,bindFramebuffer:wt,drawBuffers:Mt,useProgram:Ht,setBlending:P,setMaterial:dt,setFlipSided:ye,setCullFace:je,setLineWidth:De,setPolygonOffset:bt,setScissorTest:Qe,activeTexture:R,bindTexture:S,unbindTexture:Y,compressedTexImage2D:se,compressedTexImage3D:ge,texImage2D:et,texImage3D:Tt,updateUBOMapping:Yt,uniformBlockBinding:Nt,texStorage2D:Vt,texStorage3D:Te,texSubImage2D:ae,texSubImage3D:rt,compressedTexSubImage2D:Fe,compressedTexSubImage3D:Ke,scissor:Pt,viewport:tt,reset:_n}}function hg(s,e,t,n){let i=HS(n);switch(t){case kg:return s*e;case Vg:return s*e;case Gg:return s*e*2;case ip:return s*e/i.components*i.byteLength;case sp:return s*e/i.components*i.byteLength;case Wg:return s*e*2/i.components*i.byteLength;case rp:return s*e*2/i.components*i.byteLength;case Hg:return s*e*3/i.components*i.byteLength;case $i:return s*e*4/i.components*i.byteLength;case op:return s*e*4/i.components*i.byteLength;case jl:case Ql:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case eh:case th:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case zf:case Hf:return Math.max(s,16)*Math.max(e,8)/4;case Bf:case kf:return Math.max(s,8)*Math.max(e,8)/2;case Vf:case Gf:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Wf:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Xf:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Yf:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case qf:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Zf:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Kf:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Jf:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case $f:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case jf:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Qf:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case ed:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case td:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case nd:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case id:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case sd:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case nh:case rd:case od:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Xg:case ad:return Math.ceil(s/4)*Math.ceil(e/4)*8;case cd:case ld:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function HS(s){switch(s){case $s:case Og:return{byteLength:1,components:1};case rc:case Bg:case ys:return{byteLength:2,components:1};case tp:case np:return{byteLength:2,components:4};case ro:case ep:case _s:return{byteLength:4,components:1};case zg:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function VS(s,e,t,n,i,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Me,u=new WeakMap,f,p=new WeakMap,d=!1;try{d=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(R){}function m(R,S){return d?new OffscreenCanvas(R,S):oc("canvas")}function _(R,S,Y){let se=1,ge=Qe(R);if((ge.width>Y||ge.height>Y)&&(se=Y/Math.max(ge.width,ge.height)),se<1)if(typeof HTMLImageElement!="undefined"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&R instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&R instanceof ImageBitmap||typeof VideoFrame!="undefined"&&R instanceof VideoFrame){let ae=Math.floor(se*ge.width),rt=Math.floor(se*ge.height);f===void 0&&(f=m(ae,rt));let Fe=S?m(ae,rt):f;return Fe.width=ae,Fe.height=rt,Fe.getContext("2d").drawImage(R,0,0,ae,rt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ge.width+"x"+ge.height+") to ("+ae+"x"+rt+")."),Fe}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ge.width+"x"+ge.height+")."),R;return R}function h(R){return R.generateMipmaps}function g(R){s.generateMipmap(R)}function C(R){return R.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?s.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function E(R,S,Y,se,ge=!1){if(R!==null){if(s[R]!==void 0)return s[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let ae=S;if(S===s.RED&&(Y===s.FLOAT&&(ae=s.R32F),Y===s.HALF_FLOAT&&(ae=s.R16F),Y===s.UNSIGNED_BYTE&&(ae=s.R8)),S===s.RED_INTEGER&&(Y===s.UNSIGNED_BYTE&&(ae=s.R8UI),Y===s.UNSIGNED_SHORT&&(ae=s.R16UI),Y===s.UNSIGNED_INT&&(ae=s.R32UI),Y===s.BYTE&&(ae=s.R8I),Y===s.SHORT&&(ae=s.R16I),Y===s.INT&&(ae=s.R32I)),S===s.RG&&(Y===s.FLOAT&&(ae=s.RG32F),Y===s.HALF_FLOAT&&(ae=s.RG16F),Y===s.UNSIGNED_BYTE&&(ae=s.RG8)),S===s.RG_INTEGER&&(Y===s.UNSIGNED_BYTE&&(ae=s.RG8UI),Y===s.UNSIGNED_SHORT&&(ae=s.RG16UI),Y===s.UNSIGNED_INT&&(ae=s.RG32UI),Y===s.BYTE&&(ae=s.RG8I),Y===s.SHORT&&(ae=s.RG16I),Y===s.INT&&(ae=s.RG32I)),S===s.RGB_INTEGER&&(Y===s.UNSIGNED_BYTE&&(ae=s.RGB8UI),Y===s.UNSIGNED_SHORT&&(ae=s.RGB16UI),Y===s.UNSIGNED_INT&&(ae=s.RGB32UI),Y===s.BYTE&&(ae=s.RGB8I),Y===s.SHORT&&(ae=s.RGB16I),Y===s.INT&&(ae=s.RGB32I)),S===s.RGBA_INTEGER&&(Y===s.UNSIGNED_BYTE&&(ae=s.RGBA8UI),Y===s.UNSIGNED_SHORT&&(ae=s.RGBA16UI),Y===s.UNSIGNED_INT&&(ae=s.RGBA32UI),Y===s.BYTE&&(ae=s.RGBA8I),Y===s.SHORT&&(ae=s.RGBA16I),Y===s.INT&&(ae=s.RGBA32I)),S===s.RGB&&Y===s.UNSIGNED_INT_5_9_9_9_REV&&(ae=s.RGB9_E5),S===s.RGBA){let rt=ge?Fh:Wt.getTransfer(se);Y===s.FLOAT&&(ae=s.RGBA32F),Y===s.HALF_FLOAT&&(ae=s.RGBA16F),Y===s.UNSIGNED_BYTE&&(ae=rt===un?s.SRGB8_ALPHA8:s.RGBA8),Y===s.UNSIGNED_SHORT_4_4_4_4&&(ae=s.RGBA4),Y===s.UNSIGNED_SHORT_5_5_5_1&&(ae=s.RGB5_A1)}return(ae===s.R16F||ae===s.R32F||ae===s.RG16F||ae===s.RG32F||ae===s.RGBA16F||ae===s.RGBA32F)&&e.get("EXT_color_buffer_float"),ae}function M(R,S){let Y;return R?S===null||S===ro||S===Jo?Y=s.DEPTH24_STENCIL8:S===_s?Y=s.DEPTH32F_STENCIL8:S===rc&&(Y=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===ro||S===Jo?Y=s.DEPTH_COMPONENT24:S===_s?Y=s.DEPTH_COMPONENT32F:S===rc&&(Y=s.DEPTH_COMPONENT16),Y}function k(R,S){return h(R)===!0||R.isFramebufferTexture&&R.minFilter!==pi&&R.minFilter!==ei?Math.log2(Math.max(S.width,S.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?S.mipmaps.length:1}function I(R){let S=R.target;S.removeEventListener("dispose",I),z(S),S.isVideoTexture&&u.delete(S)}function U(R){let S=R.target;S.removeEventListener("dispose",U),y(S)}function z(R){let S=n.get(R);if(S.__webglInit===void 0)return;let Y=R.source,se=p.get(Y);if(se){let ge=se[S.__cacheKey];ge.usedTimes--,ge.usedTimes===0&&A(R),Object.keys(se).length===0&&p.delete(Y)}n.remove(R)}function A(R){let S=n.get(R);s.deleteTexture(S.__webglTexture);let Y=R.source,se=p.get(Y);delete se[S.__cacheKey],o.memory.textures--}function y(R){let S=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let se=0;se<6;se++){if(Array.isArray(S.__webglFramebuffer[se]))for(let ge=0;ge<S.__webglFramebuffer[se].length;ge++)s.deleteFramebuffer(S.__webglFramebuffer[se][ge]);else s.deleteFramebuffer(S.__webglFramebuffer[se]);S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer[se])}else{if(Array.isArray(S.__webglFramebuffer))for(let se=0;se<S.__webglFramebuffer.length;se++)s.deleteFramebuffer(S.__webglFramebuffer[se]);else s.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&s.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let se=0;se<S.__webglColorRenderbuffer.length;se++)S.__webglColorRenderbuffer[se]&&s.deleteRenderbuffer(S.__webglColorRenderbuffer[se]);S.__webglDepthRenderbuffer&&s.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let Y=R.textures;for(let se=0,ge=Y.length;se<ge;se++){let ae=n.get(Y[se]);ae.__webglTexture&&(s.deleteTexture(ae.__webglTexture),o.memory.textures--),n.remove(Y[se])}n.remove(R)}let L=0;function ne(){L=0}function q(){let R=L;return R>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+i.maxTextures),L+=1,R}function $(R){let S=[];return S.push(R.wrapS),S.push(R.wrapT),S.push(R.wrapR||0),S.push(R.magFilter),S.push(R.minFilter),S.push(R.anisotropy),S.push(R.internalFormat),S.push(R.format),S.push(R.type),S.push(R.generateMipmaps),S.push(R.premultiplyAlpha),S.push(R.flipY),S.push(R.unpackAlignment),S.push(R.colorSpace),S.join()}function fe(R,S){let Y=n.get(R);if(R.isVideoTexture&&De(R),R.isRenderTargetTexture===!1&&R.version>0&&Y.__version!==R.version){let se=R.image;if(se===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{le(Y,R,S);return}}t.bindTexture(s.TEXTURE_2D,Y.__webglTexture,s.TEXTURE0+S)}function ee(R,S){let Y=n.get(R);if(R.version>0&&Y.__version!==R.version){le(Y,R,S);return}t.bindTexture(s.TEXTURE_2D_ARRAY,Y.__webglTexture,s.TEXTURE0+S)}function Se(R,S){let Y=n.get(R);if(R.version>0&&Y.__version!==R.version){le(Y,R,S);return}t.bindTexture(s.TEXTURE_3D,Y.__webglTexture,s.TEXTURE0+S)}function X(R,S){let Y=n.get(R);if(R.version>0&&Y.__version!==R.version){Ae(Y,R,S);return}t.bindTexture(s.TEXTURE_CUBE_MAP,Y.__webglTexture,s.TEXTURE0+S)}let ce={[vs]:s.REPEAT,[xs]:s.CLAMP_TO_EDGE,[sc]:s.MIRRORED_REPEAT},Ze={[pi]:s.NEAREST,[Qd]:s.NEAREST_MIPMAP_NEAREST,[ko]:s.NEAREST_MIPMAP_LINEAR,[ei]:s.LINEAR,[$a]:s.LINEAR_MIPMAP_NEAREST,[wi]:s.LINEAR_MIPMAP_LINEAR},me={[I_]:s.NEVER,[O_]:s.ALWAYS,[L_]:s.LESS,[Zg]:s.LEQUAL,[D_]:s.EQUAL,[F_]:s.GEQUAL,[N_]:s.GREATER,[U_]:s.NOTEQUAL};function Lt(R,S){if(S.type===_s&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===ei||S.magFilter===$a||S.magFilter===ko||S.magFilter===wi||S.minFilter===ei||S.minFilter===$a||S.minFilter===ko||S.minFilter===wi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(R,s.TEXTURE_WRAP_S,ce[S.wrapS]),s.texParameteri(R,s.TEXTURE_WRAP_T,ce[S.wrapT]),(R===s.TEXTURE_3D||R===s.TEXTURE_2D_ARRAY)&&s.texParameteri(R,s.TEXTURE_WRAP_R,ce[S.wrapR]),s.texParameteri(R,s.TEXTURE_MAG_FILTER,Ze[S.magFilter]),s.texParameteri(R,s.TEXTURE_MIN_FILTER,Ze[S.minFilter]),S.compareFunction&&(s.texParameteri(R,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(R,s.TEXTURE_COMPARE_FUNC,me[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===pi||S.minFilter!==ko&&S.minFilter!==wi||S.type===_s&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let Y=e.get("EXT_texture_filter_anisotropic");s.texParameterf(R,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,i.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function kt(R,S){let Y=!1;R.__webglInit===void 0&&(R.__webglInit=!0,S.addEventListener("dispose",I));let se=S.source,ge=p.get(se);ge===void 0&&(ge={},p.set(se,ge));let ae=$(S);if(ae!==R.__cacheKey){ge[ae]===void 0&&(ge[ae]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),ge[ae].usedTimes++;let rt=ge[R.__cacheKey];rt!==void 0&&(ge[R.__cacheKey].usedTimes--,rt.usedTimes===0&&A(S)),R.__cacheKey=ae,R.__webglTexture=ge[ae].texture}return Y}function le(R,S,Y){let se=s.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(se=s.TEXTURE_2D_ARRAY),S.isData3DTexture&&(se=s.TEXTURE_3D);let ge=kt(R,S),ae=S.source;t.bindTexture(se,R.__webglTexture,s.TEXTURE0+Y);let rt=n.get(ae);if(ae.version!==rt.__version||ge===!0){t.activeTexture(s.TEXTURE0+Y);let Fe=Wt.getPrimaries(Wt.workingColorSpace),Ke=S.colorSpace===Ls?null:Wt.getPrimaries(S.colorSpace),Vt=S.colorSpace===Ls||Fe===Ke?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Vt);let Te=_(S.image,!1,i.maxTextureSize);Te=bt(S,Te);let et=r.convert(S.format,S.colorSpace),Tt=r.convert(S.type),Pt=E(S.internalFormat,et,Tt,S.colorSpace,S.isVideoTexture);Lt(se,S);let tt,Yt=S.mipmaps,Nt=S.isVideoTexture!==!0,_n=rt.__version===void 0||ge===!0,H=ae.dataReady,Ge=k(S,Te);if(S.isDepthTexture)Pt=M(S.format===$o,S.type),_n&&(Nt?t.texStorage2D(s.TEXTURE_2D,1,Pt,Te.width,Te.height):t.texImage2D(s.TEXTURE_2D,0,Pt,Te.width,Te.height,0,et,Tt,null));else if(S.isDataTexture)if(Yt.length>0){Nt&&_n&&t.texStorage2D(s.TEXTURE_2D,Ge,Pt,Yt[0].width,Yt[0].height);for(let ie=0,de=Yt.length;ie<de;ie++)tt=Yt[ie],Nt?H&&t.texSubImage2D(s.TEXTURE_2D,ie,0,0,tt.width,tt.height,et,Tt,tt.data):t.texImage2D(s.TEXTURE_2D,ie,Pt,tt.width,tt.height,0,et,Tt,tt.data);S.generateMipmaps=!1}else Nt?(_n&&t.texStorage2D(s.TEXTURE_2D,Ge,Pt,Te.width,Te.height),H&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Te.width,Te.height,et,Tt,Te.data)):t.texImage2D(s.TEXTURE_2D,0,Pt,Te.width,Te.height,0,et,Tt,Te.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Nt&&_n&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ge,Pt,Yt[0].width,Yt[0].height,Te.depth);for(let ie=0,de=Yt.length;ie<de;ie++)if(tt=Yt[ie],S.format!==$i)if(et!==null)if(Nt){if(H)if(S.layerUpdates.size>0){let Xe=hg(tt.width,tt.height,S.format,S.type);for(let We of S.layerUpdates){let At=tt.data.subarray(We*Xe/tt.data.BYTES_PER_ELEMENT,(We+1)*Xe/tt.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ie,0,0,We,tt.width,tt.height,1,et,At)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ie,0,0,0,tt.width,tt.height,Te.depth,et,tt.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ie,Pt,tt.width,tt.height,Te.depth,0,tt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Nt?H&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,ie,0,0,0,tt.width,tt.height,Te.depth,et,Tt,tt.data):t.texImage3D(s.TEXTURE_2D_ARRAY,ie,Pt,tt.width,tt.height,Te.depth,0,et,Tt,tt.data)}else{Nt&&_n&&t.texStorage2D(s.TEXTURE_2D,Ge,Pt,Yt[0].width,Yt[0].height);for(let ie=0,de=Yt.length;ie<de;ie++)tt=Yt[ie],S.format!==$i?et!==null?Nt?H&&t.compressedTexSubImage2D(s.TEXTURE_2D,ie,0,0,tt.width,tt.height,et,tt.data):t.compressedTexImage2D(s.TEXTURE_2D,ie,Pt,tt.width,tt.height,0,tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Nt?H&&t.texSubImage2D(s.TEXTURE_2D,ie,0,0,tt.width,tt.height,et,Tt,tt.data):t.texImage2D(s.TEXTURE_2D,ie,Pt,tt.width,tt.height,0,et,Tt,tt.data)}else if(S.isDataArrayTexture)if(Nt){if(_n&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ge,Pt,Te.width,Te.height,Te.depth),H)if(S.layerUpdates.size>0){let ie=hg(Te.width,Te.height,S.format,S.type);for(let de of S.layerUpdates){let Xe=Te.data.subarray(de*ie/Te.data.BYTES_PER_ELEMENT,(de+1)*ie/Te.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,de,Te.width,Te.height,1,et,Tt,Xe)}S.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Te.width,Te.height,Te.depth,et,Tt,Te.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Pt,Te.width,Te.height,Te.depth,0,et,Tt,Te.data);else if(S.isData3DTexture)Nt?(_n&&t.texStorage3D(s.TEXTURE_3D,Ge,Pt,Te.width,Te.height,Te.depth),H&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Te.width,Te.height,Te.depth,et,Tt,Te.data)):t.texImage3D(s.TEXTURE_3D,0,Pt,Te.width,Te.height,Te.depth,0,et,Tt,Te.data);else if(S.isFramebufferTexture){if(_n)if(Nt)t.texStorage2D(s.TEXTURE_2D,Ge,Pt,Te.width,Te.height);else{let ie=Te.width,de=Te.height;for(let Xe=0;Xe<Ge;Xe++)t.texImage2D(s.TEXTURE_2D,Xe,Pt,ie,de,0,et,Tt,null),ie>>=1,de>>=1}}else if(Yt.length>0){if(Nt&&_n){let ie=Qe(Yt[0]);t.texStorage2D(s.TEXTURE_2D,Ge,Pt,ie.width,ie.height)}for(let ie=0,de=Yt.length;ie<de;ie++)tt=Yt[ie],Nt?H&&t.texSubImage2D(s.TEXTURE_2D,ie,0,0,et,Tt,tt):t.texImage2D(s.TEXTURE_2D,ie,Pt,et,Tt,tt);S.generateMipmaps=!1}else if(Nt){if(_n){let ie=Qe(Te);t.texStorage2D(s.TEXTURE_2D,Ge,Pt,ie.width,ie.height)}H&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,et,Tt,Te)}else t.texImage2D(s.TEXTURE_2D,0,Pt,et,Tt,Te);h(S)&&g(se),rt.__version=ae.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function Ae(R,S,Y){if(S.image.length!==6)return;let se=kt(R,S),ge=S.source;t.bindTexture(s.TEXTURE_CUBE_MAP,R.__webglTexture,s.TEXTURE0+Y);let ae=n.get(ge);if(ge.version!==ae.__version||se===!0){t.activeTexture(s.TEXTURE0+Y);let rt=Wt.getPrimaries(Wt.workingColorSpace),Fe=S.colorSpace===Ls?null:Wt.getPrimaries(S.colorSpace),Ke=S.colorSpace===Ls||rt===Fe?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ke);let Vt=S.isCompressedTexture||S.image[0].isCompressedTexture,Te=S.image[0]&&S.image[0].isDataTexture,et=[];for(let de=0;de<6;de++)!Vt&&!Te?et[de]=_(S.image[de],!0,i.maxCubemapSize):et[de]=Te?S.image[de].image:S.image[de],et[de]=bt(S,et[de]);let Tt=et[0],Pt=r.convert(S.format,S.colorSpace),tt=r.convert(S.type),Yt=E(S.internalFormat,Pt,tt,S.colorSpace),Nt=S.isVideoTexture!==!0,_n=ae.__version===void 0||se===!0,H=ge.dataReady,Ge=k(S,Tt);Lt(s.TEXTURE_CUBE_MAP,S);let ie;if(Vt){Nt&&_n&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Ge,Yt,Tt.width,Tt.height);for(let de=0;de<6;de++){ie=et[de].mipmaps;for(let Xe=0;Xe<ie.length;Xe++){let We=ie[Xe];S.format!==$i?Pt!==null?Nt?H&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+de,Xe,0,0,We.width,We.height,Pt,We.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+de,Xe,Yt,We.width,We.height,0,We.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Nt?H&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+de,Xe,0,0,We.width,We.height,Pt,tt,We.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+de,Xe,Yt,We.width,We.height,0,Pt,tt,We.data)}}}else{if(ie=S.mipmaps,Nt&&_n){ie.length>0&&Ge++;let de=Qe(et[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Ge,Yt,de.width,de.height)}for(let de=0;de<6;de++)if(Te){Nt?H&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,et[de].width,et[de].height,Pt,tt,et[de].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,Yt,et[de].width,et[de].height,0,Pt,tt,et[de].data);for(let Xe=0;Xe<ie.length;Xe++){let At=ie[Xe].image[de].image;Nt?H&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+de,Xe+1,0,0,At.width,At.height,Pt,tt,At.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+de,Xe+1,Yt,At.width,At.height,0,Pt,tt,At.data)}}else{Nt?H&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,Pt,tt,et[de]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,Yt,Pt,tt,et[de]);for(let Xe=0;Xe<ie.length;Xe++){let We=ie[Xe];Nt?H&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+de,Xe+1,0,0,Pt,tt,We.image[de]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+de,Xe+1,Yt,Pt,tt,We.image[de])}}}h(S)&&g(s.TEXTURE_CUBE_MAP),ae.__version=ge.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function ot(R,S,Y,se,ge,ae){let rt=r.convert(Y.format,Y.colorSpace),Fe=r.convert(Y.type),Ke=E(Y.internalFormat,rt,Fe,Y.colorSpace),Vt=n.get(S),Te=n.get(Y);if(Te.__renderTarget=S,!Vt.__hasExternalTextures){let et=Math.max(1,S.width>>ae),Tt=Math.max(1,S.height>>ae);ge===s.TEXTURE_3D||ge===s.TEXTURE_2D_ARRAY?t.texImage3D(ge,ae,Ke,et,Tt,S.depth,0,rt,Fe,null):t.texImage2D(ge,ae,Ke,et,Tt,0,rt,Fe,null)}t.bindFramebuffer(s.FRAMEBUFFER,R),je(S)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,se,ge,Te.__webglTexture,0,ye(S)):(ge===s.TEXTURE_2D||ge>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ge<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,se,ge,Te.__webglTexture,ae),t.bindFramebuffer(s.FRAMEBUFFER,null)}function Pe(R,S,Y){if(s.bindRenderbuffer(s.RENDERBUFFER,R),S.depthBuffer){let se=S.depthTexture,ge=se&&se.isDepthTexture?se.type:null,ae=M(S.stencilBuffer,ge),rt=S.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Fe=ye(S);je(S)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Fe,ae,S.width,S.height):Y?s.renderbufferStorageMultisample(s.RENDERBUFFER,Fe,ae,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,ae,S.width,S.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,rt,s.RENDERBUFFER,R)}else{let se=S.textures;for(let ge=0;ge<se.length;ge++){let ae=se[ge],rt=r.convert(ae.format,ae.colorSpace),Fe=r.convert(ae.type),Ke=E(ae.internalFormat,rt,Fe,ae.colorSpace),Vt=ye(S);Y&&je(S)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Vt,Ke,S.width,S.height):je(S)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Vt,Ke,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,Ke,S.width,S.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function gt(R,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,R),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let se=n.get(S.depthTexture);se.__renderTarget=S,(!se.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),fe(S.depthTexture,0);let ge=se.__webglTexture,ae=ye(S);if(S.depthTexture.format===Wo)je(S)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ge,0,ae):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ge,0);else if(S.depthTexture.format===$o)je(S)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ge,0,ae):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ge,0);else throw new Error("Unknown depthTexture format")}function wt(R){let S=n.get(R),Y=R.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==R.depthTexture){let se=R.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),se){let ge=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,se.removeEventListener("dispose",ge)};se.addEventListener("dispose",ge),S.__depthDisposeCallback=ge}S.__boundDepthTexture=se}if(R.depthTexture&&!S.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");gt(S.__webglFramebuffer,R)}else if(Y){S.__webglDepthbuffer=[];for(let se=0;se<6;se++)if(t.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer[se]),S.__webglDepthbuffer[se]===void 0)S.__webglDepthbuffer[se]=s.createRenderbuffer(),Pe(S.__webglDepthbuffer[se],R,!1);else{let ge=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ae=S.__webglDepthbuffer[se];s.bindRenderbuffer(s.RENDERBUFFER,ae),s.framebufferRenderbuffer(s.FRAMEBUFFER,ge,s.RENDERBUFFER,ae)}}else if(t.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=s.createRenderbuffer(),Pe(S.__webglDepthbuffer,R,!1);else{let se=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ge=S.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ge),s.framebufferRenderbuffer(s.FRAMEBUFFER,se,s.RENDERBUFFER,ge)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Mt(R,S,Y){let se=n.get(R);S!==void 0&&ot(se.__webglFramebuffer,R,R.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),Y!==void 0&&wt(R)}function Ht(R){let S=R.texture,Y=n.get(R),se=n.get(S);R.addEventListener("dispose",U);let ge=R.textures,ae=R.isWebGLCubeRenderTarget===!0,rt=ge.length>1;if(rt||(se.__webglTexture===void 0&&(se.__webglTexture=s.createTexture()),se.__version=S.version,o.memory.textures++),ae){Y.__webglFramebuffer=[];for(let Fe=0;Fe<6;Fe++)if(S.mipmaps&&S.mipmaps.length>0){Y.__webglFramebuffer[Fe]=[];for(let Ke=0;Ke<S.mipmaps.length;Ke++)Y.__webglFramebuffer[Fe][Ke]=s.createFramebuffer()}else Y.__webglFramebuffer[Fe]=s.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){Y.__webglFramebuffer=[];for(let Fe=0;Fe<S.mipmaps.length;Fe++)Y.__webglFramebuffer[Fe]=s.createFramebuffer()}else Y.__webglFramebuffer=s.createFramebuffer();if(rt)for(let Fe=0,Ke=ge.length;Fe<Ke;Fe++){let Vt=n.get(ge[Fe]);Vt.__webglTexture===void 0&&(Vt.__webglTexture=s.createTexture(),o.memory.textures++)}if(R.samples>0&&je(R)===!1){Y.__webglMultisampledFramebuffer=s.createFramebuffer(),Y.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let Fe=0;Fe<ge.length;Fe++){let Ke=ge[Fe];Y.__webglColorRenderbuffer[Fe]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,Y.__webglColorRenderbuffer[Fe]);let Vt=r.convert(Ke.format,Ke.colorSpace),Te=r.convert(Ke.type),et=E(Ke.internalFormat,Vt,Te,Ke.colorSpace,R.isXRRenderTarget===!0),Tt=ye(R);s.renderbufferStorageMultisample(s.RENDERBUFFER,Tt,et,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Fe,s.RENDERBUFFER,Y.__webglColorRenderbuffer[Fe])}s.bindRenderbuffer(s.RENDERBUFFER,null),R.depthBuffer&&(Y.__webglDepthRenderbuffer=s.createRenderbuffer(),Pe(Y.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ae){t.bindTexture(s.TEXTURE_CUBE_MAP,se.__webglTexture),Lt(s.TEXTURE_CUBE_MAP,S);for(let Fe=0;Fe<6;Fe++)if(S.mipmaps&&S.mipmaps.length>0)for(let Ke=0;Ke<S.mipmaps.length;Ke++)ot(Y.__webglFramebuffer[Fe][Ke],R,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,Ke);else ot(Y.__webglFramebuffer[Fe],R,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0);h(S)&&g(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(rt){for(let Fe=0,Ke=ge.length;Fe<Ke;Fe++){let Vt=ge[Fe],Te=n.get(Vt);t.bindTexture(s.TEXTURE_2D,Te.__webglTexture),Lt(s.TEXTURE_2D,Vt),ot(Y.__webglFramebuffer,R,Vt,s.COLOR_ATTACHMENT0+Fe,s.TEXTURE_2D,0),h(Vt)&&g(s.TEXTURE_2D)}t.unbindTexture()}else{let Fe=s.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Fe=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Fe,se.__webglTexture),Lt(Fe,S),S.mipmaps&&S.mipmaps.length>0)for(let Ke=0;Ke<S.mipmaps.length;Ke++)ot(Y.__webglFramebuffer[Ke],R,S,s.COLOR_ATTACHMENT0,Fe,Ke);else ot(Y.__webglFramebuffer,R,S,s.COLOR_ATTACHMENT0,Fe,0);h(S)&&g(Fe),t.unbindTexture()}R.depthBuffer&&wt(R)}function ue(R){let S=R.textures;for(let Y=0,se=S.length;Y<se;Y++){let ge=S[Y];if(h(ge)){let ae=C(R),rt=n.get(ge).__webglTexture;t.bindTexture(ae,rt),g(ae),t.unbindTexture()}}}let be=[],P=[];function dt(R){if(R.samples>0){if(je(R)===!1){let S=R.textures,Y=R.width,se=R.height,ge=s.COLOR_BUFFER_BIT,ae=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,rt=n.get(R),Fe=S.length>1;if(Fe)for(let Ke=0;Ke<S.length;Ke++)t.bindFramebuffer(s.FRAMEBUFFER,rt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ke,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,rt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ke,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,rt.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,rt.__webglFramebuffer);for(let Ke=0;Ke<S.length;Ke++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ge|=s.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ge|=s.STENCIL_BUFFER_BIT)),Fe){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,rt.__webglColorRenderbuffer[Ke]);let Vt=n.get(S[Ke]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Vt,0)}s.blitFramebuffer(0,0,Y,se,0,0,Y,se,ge,s.NEAREST),c===!0&&(be.length=0,P.length=0,be.push(s.COLOR_ATTACHMENT0+Ke),R.depthBuffer&&R.resolveDepthBuffer===!1&&(be.push(ae),P.push(ae),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,P)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,be))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Fe)for(let Ke=0;Ke<S.length;Ke++){t.bindFramebuffer(s.FRAMEBUFFER,rt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ke,s.RENDERBUFFER,rt.__webglColorRenderbuffer[Ke]);let Vt=n.get(S[Ke]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,rt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ke,s.TEXTURE_2D,Vt,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,rt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&c){let S=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[S])}}}function ye(R){return Math.min(i.maxSamples,R.samples)}function je(R){let S=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function De(R){let S=o.render.frame;u.get(R)!==S&&(u.set(R,S),R.update())}function bt(R,S){let Y=R.colorSpace,se=R.format,ge=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||Y!==xi&&Y!==Ls&&(Wt.getTransfer(Y)===un?(se!==$i||ge!==$s)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),S}function Qe(R){return typeof HTMLImageElement!="undefined"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame!="undefined"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=q,this.resetTextureUnits=ne,this.setTexture2D=fe,this.setTexture2DArray=ee,this.setTexture3D=Se,this.setTextureCube=X,this.rebindTextures=Mt,this.setupRenderTarget=Ht,this.updateRenderTargetMipmap=ue,this.updateMultisampleRenderTarget=dt,this.setupDepthRenderbuffer=wt,this.setupFrameBufferTexture=ot,this.useMultisampledRTT=je}function GS(s,e){function t(n,i=Ls){let r,o=Wt.getTransfer(i);if(n===$s)return s.UNSIGNED_BYTE;if(n===tp)return s.UNSIGNED_SHORT_4_4_4_4;if(n===np)return s.UNSIGNED_SHORT_5_5_5_1;if(n===zg)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Og)return s.BYTE;if(n===Bg)return s.SHORT;if(n===rc)return s.UNSIGNED_SHORT;if(n===ep)return s.INT;if(n===ro)return s.UNSIGNED_INT;if(n===_s)return s.FLOAT;if(n===ys)return s.HALF_FLOAT;if(n===kg)return s.ALPHA;if(n===Hg)return s.RGB;if(n===$i)return s.RGBA;if(n===Vg)return s.LUMINANCE;if(n===Gg)return s.LUMINANCE_ALPHA;if(n===Wo)return s.DEPTH_COMPONENT;if(n===$o)return s.DEPTH_STENCIL;if(n===ip)return s.RED;if(n===sp)return s.RED_INTEGER;if(n===Wg)return s.RG;if(n===rp)return s.RG_INTEGER;if(n===op)return s.RGBA_INTEGER;if(n===jl||n===Ql||n===eh||n===th)if(o===un)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===jl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ql)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===eh)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===th)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===jl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ql)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===eh)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===th)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Bf||n===zf||n===kf||n===Hf)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Bf)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===zf)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===kf)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Hf)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Vf||n===Gf||n===Wf)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Vf||n===Gf)return o===un?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Wf)return o===un?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Xf||n===Yf||n===qf||n===Zf||n===Kf||n===Jf||n===$f||n===jf||n===Qf||n===ed||n===td||n===nd||n===id||n===sd)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Xf)return o===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Yf)return o===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===qf)return o===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Zf)return o===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Kf)return o===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Jf)return o===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===$f)return o===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===jf)return o===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Qf)return o===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ed)return o===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===td)return o===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===nd)return o===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===id)return o===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===sd)return o===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===nh||n===rd||n===od)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===nh)return o===un?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===rd)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===od)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Xg||n===ad||n===cd||n===ld)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===nh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ad)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===cd)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ld)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Jo?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}function ZS(s,e){function t(h,g){h.matrixAutoUpdate===!0&&h.updateMatrix(),g.value.copy(h.matrix)}function n(h,g){g.color.getRGB(h.fogColor.value,$g(s)),g.isFog?(h.fogNear.value=g.near,h.fogFar.value=g.far):g.isFogExp2&&(h.fogDensity.value=g.density)}function i(h,g,C,E,M){g.isMeshBasicMaterial||g.isMeshLambertMaterial?r(h,g):g.isMeshToonMaterial?(r(h,g),f(h,g)):g.isMeshPhongMaterial?(r(h,g),u(h,g)):g.isMeshStandardMaterial?(r(h,g),p(h,g),g.isMeshPhysicalMaterial&&d(h,g,M)):g.isMeshMatcapMaterial?(r(h,g),m(h,g)):g.isMeshDepthMaterial?r(h,g):g.isMeshDistanceMaterial?(r(h,g),_(h,g)):g.isMeshNormalMaterial?r(h,g):g.isLineBasicMaterial?(o(h,g),g.isLineDashedMaterial&&a(h,g)):g.isPointsMaterial?c(h,g,C,E):g.isSpriteMaterial?l(h,g):g.isShadowMaterial?(h.color.value.copy(g.color),h.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(h,g){h.opacity.value=g.opacity,g.color&&h.diffuse.value.copy(g.color),g.emissive&&h.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(h.map.value=g.map,t(g.map,h.mapTransform)),g.alphaMap&&(h.alphaMap.value=g.alphaMap,t(g.alphaMap,h.alphaMapTransform)),g.bumpMap&&(h.bumpMap.value=g.bumpMap,t(g.bumpMap,h.bumpMapTransform),h.bumpScale.value=g.bumpScale,g.side===ii&&(h.bumpScale.value*=-1)),g.normalMap&&(h.normalMap.value=g.normalMap,t(g.normalMap,h.normalMapTransform),h.normalScale.value.copy(g.normalScale),g.side===ii&&h.normalScale.value.negate()),g.displacementMap&&(h.displacementMap.value=g.displacementMap,t(g.displacementMap,h.displacementMapTransform),h.displacementScale.value=g.displacementScale,h.displacementBias.value=g.displacementBias),g.emissiveMap&&(h.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,h.emissiveMapTransform)),g.specularMap&&(h.specularMap.value=g.specularMap,t(g.specularMap,h.specularMapTransform)),g.alphaTest>0&&(h.alphaTest.value=g.alphaTest);let C=e.get(g),E=C.envMap,M=C.envMapRotation;E&&(h.envMap.value=E,eo.copy(M),eo.x*=-1,eo.y*=-1,eo.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(eo.y*=-1,eo.z*=-1),h.envMapRotation.value.setFromMatrix4(qS.makeRotationFromEuler(eo)),h.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,h.reflectivity.value=g.reflectivity,h.ior.value=g.ior,h.refractionRatio.value=g.refractionRatio),g.lightMap&&(h.lightMap.value=g.lightMap,h.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,h.lightMapTransform)),g.aoMap&&(h.aoMap.value=g.aoMap,h.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,h.aoMapTransform))}function o(h,g){h.diffuse.value.copy(g.color),h.opacity.value=g.opacity,g.map&&(h.map.value=g.map,t(g.map,h.mapTransform))}function a(h,g){h.dashSize.value=g.dashSize,h.totalSize.value=g.dashSize+g.gapSize,h.scale.value=g.scale}function c(h,g,C,E){h.diffuse.value.copy(g.color),h.opacity.value=g.opacity,h.size.value=g.size*C,h.scale.value=E*.5,g.map&&(h.map.value=g.map,t(g.map,h.uvTransform)),g.alphaMap&&(h.alphaMap.value=g.alphaMap,t(g.alphaMap,h.alphaMapTransform)),g.alphaTest>0&&(h.alphaTest.value=g.alphaTest)}function l(h,g){h.diffuse.value.copy(g.color),h.opacity.value=g.opacity,h.rotation.value=g.rotation,g.map&&(h.map.value=g.map,t(g.map,h.mapTransform)),g.alphaMap&&(h.alphaMap.value=g.alphaMap,t(g.alphaMap,h.alphaMapTransform)),g.alphaTest>0&&(h.alphaTest.value=g.alphaTest)}function u(h,g){h.specular.value.copy(g.specular),h.shininess.value=Math.max(g.shininess,1e-4)}function f(h,g){g.gradientMap&&(h.gradientMap.value=g.gradientMap)}function p(h,g){h.metalness.value=g.metalness,g.metalnessMap&&(h.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,h.metalnessMapTransform)),h.roughness.value=g.roughness,g.roughnessMap&&(h.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,h.roughnessMapTransform)),g.envMap&&(h.envMapIntensity.value=g.envMapIntensity)}function d(h,g,C){h.ior.value=g.ior,g.sheen>0&&(h.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),h.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(h.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,h.sheenColorMapTransform)),g.sheenRoughnessMap&&(h.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,h.sheenRoughnessMapTransform))),g.clearcoat>0&&(h.clearcoat.value=g.clearcoat,h.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(h.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,h.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(h.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,h.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(h.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,h.clearcoatNormalMapTransform),h.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===ii&&h.clearcoatNormalScale.value.negate())),g.dispersion>0&&(h.dispersion.value=g.dispersion),g.iridescence>0&&(h.iridescence.value=g.iridescence,h.iridescenceIOR.value=g.iridescenceIOR,h.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],h.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(h.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,h.iridescenceMapTransform)),g.iridescenceThicknessMap&&(h.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,h.iridescenceThicknessMapTransform))),g.transmission>0&&(h.transmission.value=g.transmission,h.transmissionSamplerMap.value=C.texture,h.transmissionSamplerSize.value.set(C.width,C.height),g.transmissionMap&&(h.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,h.transmissionMapTransform)),h.thickness.value=g.thickness,g.thicknessMap&&(h.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,h.thicknessMapTransform)),h.attenuationDistance.value=g.attenuationDistance,h.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(h.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(h.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,h.anisotropyMapTransform))),h.specularIntensity.value=g.specularIntensity,h.specularColor.value.copy(g.specularColor),g.specularColorMap&&(h.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,h.specularColorMapTransform)),g.specularIntensityMap&&(h.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,h.specularIntensityMapTransform))}function m(h,g){g.matcap&&(h.matcap.value=g.matcap)}function _(h,g){let C=e.get(g).light;h.referencePosition.value.setFromMatrixPosition(C.matrixWorld),h.nearDistance.value=C.shadow.camera.near,h.farDistance.value=C.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function KS(s,e,t,n){let i={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(C,E){let M=E.program;n.uniformBlockBinding(C,M)}function l(C,E){let M=i[C.id];M===void 0&&(m(C),M=u(C),i[C.id]=M,C.addEventListener("dispose",h));let k=E.program;n.updateUBOMapping(C,k);let I=e.render.frame;r[C.id]!==I&&(p(C),r[C.id]=I)}function u(C){let E=f();C.__bindingPointIndex=E;let M=s.createBuffer(),k=C.__size,I=C.usage;return s.bindBuffer(s.UNIFORM_BUFFER,M),s.bufferData(s.UNIFORM_BUFFER,k,I),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,E,M),M}function f(){for(let C=0;C<a;C++)if(o.indexOf(C)===-1)return o.push(C),C;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(C){let E=i[C.id],M=C.uniforms,k=C.__cache;s.bindBuffer(s.UNIFORM_BUFFER,E);for(let I=0,U=M.length;I<U;I++){let z=Array.isArray(M[I])?M[I]:[M[I]];for(let A=0,y=z.length;A<y;A++){let L=z[A];if(d(L,I,A,k)===!0){let ne=L.__offset,q=Array.isArray(L.value)?L.value:[L.value],$=0;for(let fe=0;fe<q.length;fe++){let ee=q[fe],Se=_(ee);typeof ee=="number"||typeof ee=="boolean"?(L.__data[0]=ee,s.bufferSubData(s.UNIFORM_BUFFER,ne+$,L.__data)):ee.isMatrix3?(L.__data[0]=ee.elements[0],L.__data[1]=ee.elements[1],L.__data[2]=ee.elements[2],L.__data[3]=0,L.__data[4]=ee.elements[3],L.__data[5]=ee.elements[4],L.__data[6]=ee.elements[5],L.__data[7]=0,L.__data[8]=ee.elements[6],L.__data[9]=ee.elements[7],L.__data[10]=ee.elements[8],L.__data[11]=0):(ee.toArray(L.__data,$),$+=Se.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,ne,L.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(C,E,M,k){let I=C.value,U=E+"_"+M;if(k[U]===void 0)return typeof I=="number"||typeof I=="boolean"?k[U]=I:k[U]=I.clone(),!0;{let z=k[U];if(typeof I=="number"||typeof I=="boolean"){if(z!==I)return k[U]=I,!0}else if(z.equals(I)===!1)return z.copy(I),!0}return!1}function m(C){let E=C.uniforms,M=0,k=16;for(let U=0,z=E.length;U<z;U++){let A=Array.isArray(E[U])?E[U]:[E[U]];for(let y=0,L=A.length;y<L;y++){let ne=A[y],q=Array.isArray(ne.value)?ne.value:[ne.value];for(let $=0,fe=q.length;$<fe;$++){let ee=q[$],Se=_(ee),X=M%k,ce=X%Se.boundary,Ze=X+ce;M+=ce,Ze!==0&&k-Ze<Se.storage&&(M+=k-Ze),ne.__data=new Float32Array(Se.storage/Float32Array.BYTES_PER_ELEMENT),ne.__offset=M,M+=Se.storage}}}let I=M%k;return I>0&&(M+=k-I),C.__size=M,C.__cache={},this}function _(C){let E={boundary:0,storage:0};return typeof C=="number"||typeof C=="boolean"?(E.boundary=4,E.storage=4):C.isVector2?(E.boundary=8,E.storage=8):C.isVector3||C.isColor?(E.boundary=16,E.storage=12):C.isVector4?(E.boundary=16,E.storage=16):C.isMatrix3?(E.boundary=48,E.storage=48):C.isMatrix4?(E.boundary=64,E.storage=64):C.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",C),E}function h(C){let E=C.target;E.removeEventListener("dispose",h);let M=o.indexOf(E.__bindingPointIndex);o.splice(M,1),s.deleteBuffer(i[E.id]),delete i[E.id],delete r[E.id]}function g(){for(let C in i)s.deleteBuffer(i[C]);o=[],i={},r={}}return{bind:c,update:l,dispose:g}}function Xl(s,e,t,n,i,r){let o=s.geometry.attributes.position;if(gh.fromBufferAttribute(o,i),xh.fromBufferAttribute(o,r),t.distanceSqToSegment(gh,xh,Mf,yg)>n)return;Mf.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Mf);if(!(c<e.near||c>e.far))return{distance:c,point:yg.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}function Tg(s,e,t,n,i,r,o){let a=Ad.distanceSqToPoint(s);if(a<t){let c=new N;Ad.closestPointToPoint(s,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}function lp(){let s=0,e=0,t=0,n=0;function i(r,o,a,c){s=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){i(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,f){let p=(o-r)/l-(a-r)/(l+u)+(a-o)/u,d=(a-o)/u-(c-o)/(u+f)+(c-a)/f;p*=u,d*=u,i(o,a,p,d)},calc:function(r){let o=r*r,a=o*r;return s+e*r+t*o+n*a}}}function Eg(s,e,t,n,i){let r=(n-e)*.5,o=(i-t)*.5,a=s*s,c=s*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*s+t}function QS(s,e){let t=1-s;return t*t*e}function eb(s,e){return 2*(1-s)*s*e}function tb(s,e){return s*s*e}function tc(s,e,t,n){return QS(s,e)+eb(s,t)+tb(s,n)}function nb(s,e){let t=1-s;return t*t*t*e}function ib(s,e){let t=1-s;return 3*t*t*s*e}function sb(s,e){return 3*(1-s)*s*s*e}function rb(s,e){return s*s*s*e}function nc(s,e,t,n,i){return nb(s,e)+ib(s,t)+sb(s,n)+rb(s,i)}function ix(s,e,t,n,i){let r,o;if(i===Sb(s,e,t,n)>0)for(r=e;r<t;r+=n)o=wg(r,s[r],s[r+1],o);else for(r=t-n;r>=e;r-=n)o=wg(r,s[r],s[r+1],o);return o&&Bh(o,o.next)&&(yc(o),o=o.next),o}function ao(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(Bh(t,t.next)||Dn(t.prev,t,t.next)===0)){if(yc(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function _c(s,e,t,n,i,r,o){if(!s)return;!o&&r&&gb(s,n,i,r);let a=s,c,l;for(;s.prev!==s.next;){if(c=s.prev,l=s.next,r?cb(s,n,i,r):ab(s)){e.push(c.i/t|0),e.push(s.i/t|0),e.push(l.i/t|0),yc(s),s=l.next,a=l.next;continue}if(s=l,s===a){o?o===1?(s=lb(ao(s),e,t),_c(s,e,t,n,i,r,2)):o===2&&hb(s,e,t,n,i,r):_c(ao(s),e,t,n,i,r,1);break}}}function ab(s){let e=s.prev,t=s,n=s.next;if(Dn(e,t,n)>=0)return!1;let i=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,u=i<r?i<o?i:o:r<o?r:o,f=a<c?a<l?a:l:c<l?c:l,p=i>r?i>o?i:o:r>o?r:o,d=a>c?a>l?a:l:c>l?c:l,m=n.next;for(;m!==e;){if(m.x>=u&&m.x<=p&&m.y>=f&&m.y<=d&&Vo(i,a,r,c,o,l,m.x,m.y)&&Dn(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function cb(s,e,t,n){let i=s.prev,r=s,o=s.next;if(Dn(i,r,o)>=0)return!1;let a=i.x,c=r.x,l=o.x,u=i.y,f=r.y,p=o.y,d=a<c?a<l?a:l:c<l?c:l,m=u<f?u<p?u:p:f<p?f:p,_=a>c?a>l?a:l:c>l?c:l,h=u>f?u>p?u:p:f>p?f:p,g=Ud(d,m,e,t,n),C=Ud(_,h,e,t,n),E=s.prevZ,M=s.nextZ;for(;E&&E.z>=g&&M&&M.z<=C;){if(E.x>=d&&E.x<=_&&E.y>=m&&E.y<=h&&E!==i&&E!==o&&Vo(a,u,c,f,l,p,E.x,E.y)&&Dn(E.prev,E,E.next)>=0||(E=E.prevZ,M.x>=d&&M.x<=_&&M.y>=m&&M.y<=h&&M!==i&&M!==o&&Vo(a,u,c,f,l,p,M.x,M.y)&&Dn(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;E&&E.z>=g;){if(E.x>=d&&E.x<=_&&E.y>=m&&E.y<=h&&E!==i&&E!==o&&Vo(a,u,c,f,l,p,E.x,E.y)&&Dn(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;M&&M.z<=C;){if(M.x>=d&&M.x<=_&&M.y>=m&&M.y<=h&&M!==i&&M!==o&&Vo(a,u,c,f,l,p,M.x,M.y)&&Dn(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function lb(s,e,t){let n=s;do{let i=n.prev,r=n.next.next;!Bh(i,r)&&sx(i,n,n.next,r)&&vc(i,r)&&vc(r,i)&&(e.push(i.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),yc(n),yc(n.next),n=s=r),n=n.next}while(n!==s);return ao(n)}function hb(s,e,t,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&vb(o,a)){let c=rx(o,a);o=ao(o,o.next),c=ao(c,c.next),_c(o,e,t,n,i,r,0),_c(c,e,t,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function ub(s,e,t,n){let i=[],r,o,a,c,l;for(r=0,o=e.length;r<o;r++)a=e[r]*n,c=r<o-1?e[r+1]*n:s.length,l=ix(s,a,c,n,!1),l===l.next&&(l.steiner=!0),i.push(_b(l));for(i.sort(fb),r=0;r<i.length;r++)t=db(i[r],t);return t}function fb(s,e){return s.x-e.x}function db(s,e){let t=pb(s,e);if(!t)return e;let n=rx(t,s);return ao(n,n.next),ao(t,t.next)}function pb(s,e){let t=e,n=-1/0,i,r=s.x,o=s.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){let p=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(p<=r&&p>n&&(n=p,i=t.x<t.next.x?t:t.next,p===r))return i}t=t.next}while(t!==e);if(!i)return null;let a=i,c=i.x,l=i.y,u=1/0,f;t=i;do r>=t.x&&t.x>=c&&r!==t.x&&Vo(o<l?r:n,o,c,l,o<l?n:r,o,t.x,t.y)&&(f=Math.abs(o-t.y)/(r-t.x),vc(t,s)&&(f<u||f===u&&(t.x>i.x||t.x===i.x&&mb(i,t)))&&(i=t,u=f)),t=t.next;while(t!==a);return i}function mb(s,e){return Dn(s.prev,s,e.prev)<0&&Dn(e.next,s,s.next)<0}function gb(s,e,t,n){let i=s;do i.z===0&&(i.z=Ud(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,xb(i)}function xb(s){let e,t,n,i,r,o,a,c,l=1;do{for(t=s,s=null,r=null,o=0;t;){for(o++,n=t,a=0,e=0;e<l&&(a++,n=n.nextZ,!!n);e++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||t.z<=n.z)?(i=t,t=t.nextZ,a--):(i=n,n=n.nextZ,c--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;t=n}r.nextZ=null,l*=2}while(o>1);return s}function Ud(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function _b(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function Vo(s,e,t,n,i,r,o,a){return(i-o)*(e-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(i-o)*(n-a)}function vb(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!yb(s,e)&&(vc(s,e)&&vc(e,s)&&Mb(s,e)&&(Dn(s.prev,s,e.prev)||Dn(s,e.prev,e))||Bh(s,e)&&Dn(s.prev,s,s.next)>0&&Dn(e.prev,e,e.next)>0)}function Dn(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function Bh(s,e){return s.x===e.x&&s.y===e.y}function sx(s,e,t,n){let i=Jl(Dn(s,e,t)),r=Jl(Dn(s,e,n)),o=Jl(Dn(t,n,s)),a=Jl(Dn(t,n,e));return!!(i!==r&&o!==a||i===0&&Kl(s,t,e)||r===0&&Kl(s,n,e)||o===0&&Kl(t,s,n)||a===0&&Kl(t,e,n))}function Kl(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function Jl(s){return s>0?1:s<0?-1:0}function yb(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&sx(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function vc(s,e){return Dn(s.prev,s,s.next)<0?Dn(s,e,s.next)>=0&&Dn(s,s.prev,e)>=0:Dn(s,e,s.prev)<0||Dn(s,s.next,e)<0}function Mb(s,e){let t=s,n=!1,i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function rx(s,e){let t=new Fd(s.i,s.x,s.y),n=new Fd(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function wg(s,e,t,n){let i=new Fd(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function yc(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Fd(s,e,t){this.i=s,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Sb(s,e,t,n){let i=0;for(let r=e,o=t-n;r<t;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}function Ag(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function Rg(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}function Tb(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}function $l(s,e,t){return!s||!t&&s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Eb(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function wb(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Cg(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let c=0;c!==e;++c)i[o++]=s[a+c]}return i}function ox(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push.apply(t,o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}function Ab(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Qs;case"vector":case"vector2":case"vector3":case"vector4":return tr;case"color":return wh;case"quaternion":return er;case"bool":case"boolean":return wr;case"string":return Ar}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Rb(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Ab(s.type);if(s.times===void 0){let t=[],n=[];ox(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}function Dg(){return performance.now()}var n_,u0,i_,Ng,s_,qs,Qi,ii,di,Ds,Go,mi,f0,d0,r_,no,o_,a_,c_,l_,h_,u_,f_,d_,Af,Rf,p_,m_,g_,x_,__,v_,y_,M_,S_,Cf,Pf,If,qo,Lf,Df,Nf,Uf,Ug,b_,T_,Mr,Zd,Kd,Jd,bc,E_,$d,jd,p0,w_,Fg,Zo,Ko,Ff,Of,Nh,vs,xs,sc,pi,Qd,ko,ei,$a,wi,$s,Og,Bg,rc,ep,ro,_s,ys,tp,np,Jo,zg,kg,Hg,$i,Vg,Gg,Wo,$o,ip,sp,Wg,rp,op,jl,Ql,eh,th,Bf,zf,kf,Hf,Vf,Gf,Wf,Xf,Yf,qf,Zf,Kf,Jf,$f,jf,Qf,ed,td,nd,id,sd,nh,rd,od,Xg,ad,cd,ld,jo,Qo,Xu,m0,g0,x0,A_,Yg,Uh,Tc,R_,C_,qg,P_,Ls,Ln,xi,Fh,un,Eo,_0,I_,L_,D_,Zg,N_,U_,F_,O_,hd,sr,v0,Ks,ih,Sr,ui,y0,ja,ea,lo,Me,Ft,Yu,M0,Wt,S0,b0,T0,E0,w0,wo,ud,sv,sh,rv,kn,cn,fd,Si,rh,dd,Ai,N,Zu,A0,es,Hs,ds,Sl,Ao,Ro,Co,pr,mr,Kr,Ha,bl,Tl,Jr,ov,Va,Ju,zi,Vs,$u,El,gr,ju,wl,Qu,ta,Ut,Po,ps,av,cv,xr,Al,Oi,R0,C0,ts,oh,lv,P0,Io,Gs,Rl,Ga,hv,uv,I0,L0,D0,N0,fv,Lo,ef,En,ms,Ws,tf,Xs,Do,No,U0,nf,sf,rf,of,af,cf,io,Jg,_r,Cl,he,fi,dv,ki,bi,zn,Pl,Xt,ah,ch,fn,pv,Ji,hf,Uo,Bi,Wa,jn,Cn,F0,$r,Il,O0,Ll,Dl,Nl,uf,Ul,B0,Fl,zt,js,Cr,xv,_v,nn,lh,vr,z0,k0,Xn,Fo,Oo,pd,hh,md,ff,vv,yv,Zs,jr,Bl,ac,Ri,Sv,bv,Tv,Ev,wv,Av,Rv,Cv,Pv,Iv,Lv,Dv,Nv,Uv,Fv,Ov,Bv,zv,kv,Hv,Vv,Gv,Wv,Xv,Yv,qv,Zv,Kv,Jv,$v,jv,Qv,ey,ty,ny,iy,sy,ry,oy,ay,cy,ly,hy,uy,fy,dy,py,my,gy,xy,_y,vy,yy,My,Sy,by,Ty,Ey,wy,Ay,Ry,Cy,Py,Iy,Ly,Dy,Ny,Uy,Fy,Oy,By,zy,ky,Hy,Vy,Gy,Wy,Xy,Yy,qy,Zy,Ky,Jy,$y,jy,Qy,eM,tM,nM,iM,sM,rM,oM,aM,cM,lM,hM,uM,fM,dM,pM,mM,gM,xM,_M,vM,yM,MM,SM,bM,TM,EM,wM,AM,RM,CM,PM,IM,LM,DM,NM,UM,FM,OM,BM,zM,kM,HM,VM,GM,WM,XM,YM,qM,ZM,KM,JM,$M,jM,QM,e1,Bt,Ve,Is,zl,Qr,t1,br,Ho,H0,so,df,V0,pf,mf,gf,xf,to,Bo,G0,ia,uh,Qg,q0,ex,tx,nx,Z0,K0,J0,$0,j0,gd,xd,_d,_f,Yo,sS,rS,tg,Hl,pS,mS,xS,ES,yd,Md,LS,Sd,bd,FS,OS,zS,Td,xn,WS,ec,XS,YS,Ed,wd,eo,qS,fh,cc,lc,yi,hc,ug,fg,dg,JS,pg,Vl,vf,mg,yf,dh,uc,ph,gg,$S,mh,oo,zo,xg,Gl,_g,jS,Xa,Ya,Hi,fc,gh,xh,vg,qa,Wl,Mf,yg,sa,Mg,Sg,_h,vh,dc,bg,Ad,Yl,ql,Tr,ra,ns,pc,Rd,Zl,Sf,bf,Tf,Cd,yh,Pd,Mh,Id,Sh,Ld,bh,Dd,Nd,oa,mc,gc,xc,ob,ic,Th,bb,aa,Eh,gi,Ti,Er,Od,Bd,zd,is,wr,wh,Qs,kd,er,Ar,tr,Ah,yr,Hd,Cb,nr,Ys,Vd,Mc,Gd,Rh,co,Ch,Ef,Pg,Ig,Sc,Wd,Ph,Lg,Za,wf,Xd,ss,Yd,ir,Ih,Rr,Lh,Dh,hp,Pb,up,Ib,Lb,Db,Nb,Ub,Fb,Ob,qd,Sn,nT,Ms=Fi(()=>{n_=0,u0=1,i_=2,Ng=1,s_=2,qs=3,Qi=0,ii=1,di=2,Ds=0,Go=1,mi=2,f0=3,d0=4,r_=5,no=100,o_=101,a_=102,c_=103,l_=104,h_=200,u_=201,f_=202,d_=203,Af=204,Rf=205,p_=206,m_=207,g_=208,x_=209,__=210,v_=211,y_=212,M_=213,S_=214,Cf=0,Pf=1,If=2,qo=3,Lf=4,Df=5,Nf=6,Uf=7,Ug=0,b_=1,T_=2,Mr=0,Zd=1,Kd=2,Jd=3,bc=4,E_=5,$d=6,jd=7,p0="attached",w_="detached",Fg=300,Zo=301,Ko=302,Ff=303,Of=304,Nh=306,vs=1e3,xs=1001,sc=1002,pi=1003,Qd=1004,ko=1005,ei=1006,$a=1007,wi=1008,$s=1009,Og=1010,Bg=1011,rc=1012,ep=1013,ro=1014,_s=1015,ys=1016,tp=1017,np=1018,Jo=1020,zg=35902,kg=1021,Hg=1022,$i=1023,Vg=1024,Gg=1025,Wo=1026,$o=1027,ip=1028,sp=1029,Wg=1030,rp=1031,op=1033,jl=33776,Ql=33777,eh=33778,th=33779,Bf=35840,zf=35841,kf=35842,Hf=35843,Vf=36196,Gf=37492,Wf=37496,Xf=37808,Yf=37809,qf=37810,Zf=37811,Kf=37812,Jf=37813,$f=37814,jf=37815,Qf=37816,ed=37817,td=37818,nd=37819,id=37820,sd=37821,nh=36492,rd=36494,od=36495,Xg=36283,ad=36284,cd=36285,ld=36286,jo=2300,Qo=2301,Xu=2302,m0=2400,g0=2401,x0=2402,A_=2500,Yg=0,Uh=1,Tc=2,R_=3200,C_=3201,qg=0,P_=1,Ls="",Ln="srgb",xi="srgb-linear",Fh="linear",un="srgb",Eo=7680,_0=519,I_=512,L_=513,D_=514,Zg=515,N_=516,U_=517,F_=518,O_=519,hd=35044,sr=35048,v0="300 es",Ks=2e3,ih=2001,Sr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}},ui=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],y0=1234567,ja=Math.PI/180,ea=180/Math.PI;lo={DEG2RAD:ja,RAD2DEG:ea,generateUUID:ji,clamp:Qn,euclideanModulo:ap,mapLinear:B_,inverseLerp:z_,lerp:Qa,damp:k_,pingpong:H_,smoothstep:V_,smootherstep:G_,randInt:W_,randFloat:X_,randFloatSpread:Y_,seededRandom:q_,degToRad:Z_,radToDeg:K_,isPowerOfTwo:J_,ceilPowerOfTwo:$_,floorPowerOfTwo:j_,setQuaternionFromProperEuler:Q_,normalize:gn,denormalize:gs},Me=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Qn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ft=class s{constructor(e,t,n,i,r,o,a,c,l){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l)}set(e,t,n,i,r,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=i,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],f=n[7],p=n[2],d=n[5],m=n[8],_=i[0],h=i[3],g=i[6],C=i[1],E=i[4],M=i[7],k=i[2],I=i[5],U=i[8];return r[0]=o*_+a*C+c*k,r[3]=o*h+a*E+c*I,r[6]=o*g+a*M+c*U,r[1]=l*_+u*C+f*k,r[4]=l*h+u*E+f*I,r[7]=l*g+u*M+f*U,r[2]=p*_+d*C+m*k,r[5]=p*h+d*E+m*I,r[8]=p*g+d*M+m*U,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*r*u+n*a*c+i*r*l-i*o*c}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],f=u*o-a*l,p=a*c-u*r,d=l*r-o*c,m=t*f+n*p+i*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/m;return e[0]=f*_,e[1]=(i*l-u*n)*_,e[2]=(a*n-i*o)*_,e[3]=p*_,e[4]=(u*t-i*c)*_,e[5]=(i*r-a*t)*_,e[6]=d*_,e[7]=(n*c-l*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-i*l,i*c,-i*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Yu.makeScale(e,t)),this}rotate(e){return this.premultiply(Yu.makeRotation(-e)),this}translate(e,t){return this.premultiply(Yu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Yu=new Ft;M0={};Wt={enabled:!0,workingColorSpace:xi,spaces:{},convert:function(s,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===un&&(s.r=Js(s.r),s.g=Js(s.g),s.b=Js(s.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(s.applyMatrix3(this.spaces[e].toXYZ),s.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===un&&(s.r=Xo(s.r),s.g=Xo(s.g),s.b=Xo(s.b))),s},fromWorkingColorSpace:function(s,e){return this.convert(s,this.workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ls?Fh:this.spaces[s].transfer},getLuminanceCoefficients:function(s,e=this.workingColorSpace){return s.fromArray(this.spaces[e].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,e,t){return s.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};S0=[.64,.33,.3,.6,.15,.06],b0=[.2126,.7152,.0722],T0=[.3127,.329],E0=new Ft().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),w0=new Ft().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Wt.define({[xi]:{primaries:S0,whitePoint:T0,transfer:Fh,toXYZ:E0,fromXYZ:w0,luminanceCoefficients:b0,workingColorSpaceConfig:{unpackColorSpace:Ln},outputColorSpaceConfig:{drawingBufferColorSpace:Ln}},[Ln]:{primaries:S0,whitePoint:T0,transfer:un,toXYZ:E0,fromXYZ:w0,luminanceCoefficients:b0,outputColorSpaceConfig:{drawingBufferColorSpace:Ln}}});ud=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{wo===void 0&&(wo=oc("canvas")),wo.width=e.width,wo.height=e.height;let n=wo.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=wo}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){let t=oc("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Js(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Js(t[n]/255)*255):t[n]=Js(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},sv=0,sh=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:sv++}),this.uuid=ji(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(qu(i[o].image)):r.push(qu(i[o]))}else r=qu(i);n.url=r}return t||(e.images[this.uuid]=n),n}};rv=0,kn=class s extends Sr{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=xs,i=xs,r=ei,o=wi,a=$i,c=$s,l=s.DEFAULT_ANISOTROPY,u=Ls){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:rv++}),this.uuid=ji(),this.name="",this.source=new sh(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Me(0,0),this.repeat=new Me(1,1),this.center=new Me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ft,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Fg)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case vs:e.x=e.x-Math.floor(e.x);break;case xs:e.x=e.x<0?0:1;break;case sc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case vs:e.y=e.y-Math.floor(e.y);break;case xs:e.y=e.y<0?0:1;break;case sc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};kn.DEFAULT_IMAGE=null;kn.DEFAULT_MAPPING=Fg;kn.DEFAULT_ANISOTROPY=1;cn=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,c=e.elements,l=c[0],u=c[4],f=c[8],p=c[1],d=c[5],m=c[9],_=c[2],h=c[6],g=c[10];if(Math.abs(u-p)<.01&&Math.abs(f-_)<.01&&Math.abs(m-h)<.01){if(Math.abs(u+p)<.1&&Math.abs(f+_)<.1&&Math.abs(m+h)<.1&&Math.abs(l+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(l+1)/2,M=(d+1)/2,k=(g+1)/2,I=(u+p)/4,U=(f+_)/4,z=(m+h)/4;return E>M&&E>k?E<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(E),i=I/n,r=U/n):M>k?M<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(M),n=I/i,r=z/i):k<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(k),n=U/r,i=z/r),this.set(n,i,r,t),this}let C=Math.sqrt((h-m)*(h-m)+(f-_)*(f-_)+(p-u)*(p-u));return Math.abs(C)<.001&&(C=1),this.x=(h-m)/C,this.y=(f-_)/C,this.z=(p-u)/C,this.w=Math.acos((l+d+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},fd=class extends Sr{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new cn(0,0,e,t),this.scissorTest=!1,this.viewport=new cn(0,0,e,t);let i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ei,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new kn(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new sh(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Si=class extends fd{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},rh=class extends kn{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=pi,this.minFilter=pi,this.wrapR=xs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},dd=class extends kn{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=pi,this.minFilter=pi,this.wrapR=xs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ai=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let c=n[i+0],l=n[i+1],u=n[i+2],f=n[i+3],p=r[o+0],d=r[o+1],m=r[o+2],_=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=f;return}if(a===1){e[t+0]=p,e[t+1]=d,e[t+2]=m,e[t+3]=_;return}if(f!==_||c!==p||l!==d||u!==m){let h=1-a,g=c*p+l*d+u*m+f*_,C=g>=0?1:-1,E=1-g*g;if(E>Number.EPSILON){let k=Math.sqrt(E),I=Math.atan2(k,g*C);h=Math.sin(h*I)/k,a=Math.sin(a*I)/k}let M=a*C;if(c=c*h+p*M,l=l*h+d*M,u=u*h+m*M,f=f*h+_*M,h===1-a){let k=1/Math.sqrt(c*c+l*l+u*u+f*f);c*=k,l*=k,u*=k,f*=k}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,i,r,o){let a=n[i],c=n[i+1],l=n[i+2],u=n[i+3],f=r[o],p=r[o+1],d=r[o+2],m=r[o+3];return e[t]=a*m+u*f+c*d-l*p,e[t+1]=c*m+u*p+l*f-a*d,e[t+2]=l*m+u*d+a*p-c*f,e[t+3]=u*m-a*f-c*p-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(i/2),f=a(r/2),p=c(n/2),d=c(i/2),m=c(r/2);switch(o){case"XYZ":this._x=p*u*f+l*d*m,this._y=l*d*f-p*u*m,this._z=l*u*m+p*d*f,this._w=l*u*f-p*d*m;break;case"YXZ":this._x=p*u*f+l*d*m,this._y=l*d*f-p*u*m,this._z=l*u*m-p*d*f,this._w=l*u*f+p*d*m;break;case"ZXY":this._x=p*u*f-l*d*m,this._y=l*d*f+p*u*m,this._z=l*u*m+p*d*f,this._w=l*u*f-p*d*m;break;case"ZYX":this._x=p*u*f-l*d*m,this._y=l*d*f+p*u*m,this._z=l*u*m-p*d*f,this._w=l*u*f+p*d*m;break;case"YZX":this._x=p*u*f+l*d*m,this._y=l*d*f+p*u*m,this._z=l*u*m-p*d*f,this._w=l*u*f-p*d*m;break;case"XZY":this._x=p*u*f-l*d*m,this._y=l*d*f-p*u*m,this._z=l*u*m+p*d*f,this._w=l*u*f+p*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],f=t[10],p=n+a+f;if(p>0){let d=.5/Math.sqrt(p+1);this._w=.25/d,this._x=(u-c)*d,this._y=(r-l)*d,this._z=(o-i)*d}else if(n>a&&n>f){let d=2*Math.sqrt(1+n-a-f);this._w=(u-c)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(r+l)/d}else if(a>f){let d=2*Math.sqrt(1+a-n-f);this._w=(r-l)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(c+u)/d}else{let d=2*Math.sqrt(1+f-n-a);this._w=(o-i)/d,this._x=(r+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Qn(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+i*l-r*c,this._y=i*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-i*a,this._w=o*u-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*i+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),f=Math.sin((1-t)*u)/l,p=Math.sin(t*u)/l;return this._w=o*f+this._w*p,this._x=n*f+this._x*p,this._y=i*f+this._y*p,this._z=r*f+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(A0.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(A0.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*i-a*n),u=2*(a*t-r*i),f=2*(r*n-o*t);return this.x=t+c*l+o*f-a*u,this.y=n+c*u+a*l-r*f,this.z=i+c*f+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Zu.copy(this).projectOnVector(e),this.sub(Zu)}reflect(e){return this.sub(Zu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Qn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Zu=new N,A0=new Ai,es=class{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ds.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ds.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ds.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ds):ds.fromBufferAttribute(r,o),ds.applyMatrix4(e.matrixWorld),this.expandByPoint(ds);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Sl.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Sl.copy(n.boundingBox)),Sl.applyMatrix4(e.matrixWorld),this.union(Sl)}let i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ds),ds.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ha),bl.subVectors(this.max,Ha),Ao.subVectors(e.a,Ha),Ro.subVectors(e.b,Ha),Co.subVectors(e.c,Ha),pr.subVectors(Ro,Ao),mr.subVectors(Co,Ro),Kr.subVectors(Ao,Co);let t=[0,-pr.z,pr.y,0,-mr.z,mr.y,0,-Kr.z,Kr.y,pr.z,0,-pr.x,mr.z,0,-mr.x,Kr.z,0,-Kr.x,-pr.y,pr.x,0,-mr.y,mr.x,0,-Kr.y,Kr.x,0];return!Ku(t,Ao,Ro,Co,bl)||(t=[1,0,0,0,1,0,0,0,1],!Ku(t,Ao,Ro,Co,bl))?!1:(Tl.crossVectors(pr,mr),t=[Tl.x,Tl.y,Tl.z],Ku(t,Ao,Ro,Co,bl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ds).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ds).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Hs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Hs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Hs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Hs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Hs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Hs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Hs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Hs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Hs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Hs=[new N,new N,new N,new N,new N,new N,new N,new N],ds=new N,Sl=new es,Ao=new N,Ro=new N,Co=new N,pr=new N,mr=new N,Kr=new N,Ha=new N,bl=new N,Tl=new N,Jr=new N;ov=new es,Va=new N,Ju=new N,zi=class{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):ov.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Va.subVectors(e,this.center);let t=Va.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Va,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ju.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Va.copy(e.center).add(Ju)),this.expandByPoint(Va.copy(e.center).sub(Ju))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Vs=new N,$u=new N,El=new N,gr=new N,ju=new N,wl=new N,Qu=new N,ta=class{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Vs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Vs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Vs.copy(this.origin).addScaledVector(this.direction,t),Vs.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){$u.copy(e).add(t).multiplyScalar(.5),El.copy(t).sub(e).normalize(),gr.copy(this.origin).sub($u);let r=e.distanceTo(t)*.5,o=-this.direction.dot(El),a=gr.dot(this.direction),c=-gr.dot(El),l=gr.lengthSq(),u=Math.abs(1-o*o),f,p,d,m;if(u>0)if(f=o*c-a,p=o*a-c,m=r*u,f>=0)if(p>=-m)if(p<=m){let _=1/u;f*=_,p*=_,d=f*(f+o*p+2*a)+p*(o*f+p+2*c)+l}else p=r,f=Math.max(0,-(o*p+a)),d=-f*f+p*(p+2*c)+l;else p=-r,f=Math.max(0,-(o*p+a)),d=-f*f+p*(p+2*c)+l;else p<=-m?(f=Math.max(0,-(-o*r+a)),p=f>0?-r:Math.min(Math.max(-r,-c),r),d=-f*f+p*(p+2*c)+l):p<=m?(f=0,p=Math.min(Math.max(-r,-c),r),d=p*(p+2*c)+l):(f=Math.max(0,-(o*r+a)),p=f>0?r:Math.min(Math.max(-r,-c),r),d=-f*f+p*(p+2*c)+l);else p=o>0?-r:r,f=Math.max(0,-(o*p+a)),d=-f*f+p*(p+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),i&&i.copy($u).addScaledVector(El,p),d}intersectSphere(e,t){Vs.subVectors(e.center,this.origin);let n=Vs.dot(this.direction),i=Vs.dot(Vs)-n*n,r=e.radius*e.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,p=this.origin;return l>=0?(n=(e.min.x-p.x)*l,i=(e.max.x-p.x)*l):(n=(e.max.x-p.x)*l,i=(e.min.x-p.x)*l),u>=0?(r=(e.min.y-p.y)*u,o=(e.max.y-p.y)*u):(r=(e.max.y-p.y)*u,o=(e.min.y-p.y)*u),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),f>=0?(a=(e.min.z-p.z)*f,c=(e.max.z-p.z)*f):(a=(e.max.z-p.z)*f,c=(e.min.z-p.z)*f),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Vs)!==null}intersectTriangle(e,t,n,i,r){ju.subVectors(t,e),wl.subVectors(n,e),Qu.crossVectors(ju,wl);let o=this.direction.dot(Qu),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;gr.subVectors(this.origin,e);let c=a*this.direction.dot(wl.crossVectors(gr,wl));if(c<0)return null;let l=a*this.direction.dot(ju.cross(gr));if(l<0||c+l>o)return null;let u=-a*gr.dot(Qu);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ut=class s{constructor(e,t,n,i,r,o,a,c,l,u,f,p,d,m,_,h){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l,u,f,p,d,m,_,h)}set(e,t,n,i,r,o,a,c,l,u,f,p,d,m,_,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=i,g[1]=r,g[5]=o,g[9]=a,g[13]=c,g[2]=l,g[6]=u,g[10]=f,g[14]=p,g[3]=d,g[7]=m,g[11]=_,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/Po.setFromMatrixColumn(e,0).length(),r=1/Po.setFromMatrixColumn(e,1).length(),o=1/Po.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),u=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let p=o*u,d=o*f,m=a*u,_=a*f;t[0]=c*u,t[4]=-c*f,t[8]=l,t[1]=d+m*l,t[5]=p-_*l,t[9]=-a*c,t[2]=_-p*l,t[6]=m+d*l,t[10]=o*c}else if(e.order==="YXZ"){let p=c*u,d=c*f,m=l*u,_=l*f;t[0]=p+_*a,t[4]=m*a-d,t[8]=o*l,t[1]=o*f,t[5]=o*u,t[9]=-a,t[2]=d*a-m,t[6]=_+p*a,t[10]=o*c}else if(e.order==="ZXY"){let p=c*u,d=c*f,m=l*u,_=l*f;t[0]=p-_*a,t[4]=-o*f,t[8]=m+d*a,t[1]=d+m*a,t[5]=o*u,t[9]=_-p*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let p=o*u,d=o*f,m=a*u,_=a*f;t[0]=c*u,t[4]=m*l-d,t[8]=p*l+_,t[1]=c*f,t[5]=_*l+p,t[9]=d*l-m,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let p=o*c,d=o*l,m=a*c,_=a*l;t[0]=c*u,t[4]=_-p*f,t[8]=m*f+d,t[1]=f,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=d*f+m,t[10]=p-_*f}else if(e.order==="XZY"){let p=o*c,d=o*l,m=a*c,_=a*l;t[0]=c*u,t[4]=-f,t[8]=l*u,t[1]=p*f+_,t[5]=o*u,t[9]=d*f-m,t[2]=m*f-d,t[6]=a*u,t[10]=_*f+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(av,e,cv)}lookAt(e,t,n){let i=this.elements;return Oi.subVectors(e,t),Oi.lengthSq()===0&&(Oi.z=1),Oi.normalize(),xr.crossVectors(n,Oi),xr.lengthSq()===0&&(Math.abs(n.z)===1?Oi.x+=1e-4:Oi.z+=1e-4,Oi.normalize(),xr.crossVectors(n,Oi)),xr.normalize(),Al.crossVectors(Oi,xr),i[0]=xr.x,i[4]=Al.x,i[8]=Oi.x,i[1]=xr.y,i[5]=Al.y,i[9]=Oi.y,i[2]=xr.z,i[6]=Al.z,i[10]=Oi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],f=n[5],p=n[9],d=n[13],m=n[2],_=n[6],h=n[10],g=n[14],C=n[3],E=n[7],M=n[11],k=n[15],I=i[0],U=i[4],z=i[8],A=i[12],y=i[1],L=i[5],ne=i[9],q=i[13],$=i[2],fe=i[6],ee=i[10],Se=i[14],X=i[3],ce=i[7],Ze=i[11],me=i[15];return r[0]=o*I+a*y+c*$+l*X,r[4]=o*U+a*L+c*fe+l*ce,r[8]=o*z+a*ne+c*ee+l*Ze,r[12]=o*A+a*q+c*Se+l*me,r[1]=u*I+f*y+p*$+d*X,r[5]=u*U+f*L+p*fe+d*ce,r[9]=u*z+f*ne+p*ee+d*Ze,r[13]=u*A+f*q+p*Se+d*me,r[2]=m*I+_*y+h*$+g*X,r[6]=m*U+_*L+h*fe+g*ce,r[10]=m*z+_*ne+h*ee+g*Ze,r[14]=m*A+_*q+h*Se+g*me,r[3]=C*I+E*y+M*$+k*X,r[7]=C*U+E*L+M*fe+k*ce,r[11]=C*z+E*ne+M*ee+k*Ze,r[15]=C*A+E*q+M*Se+k*me,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],f=e[6],p=e[10],d=e[14],m=e[3],_=e[7],h=e[11],g=e[15];return m*(+r*c*f-i*l*f-r*a*p+n*l*p+i*a*d-n*c*d)+_*(+t*c*d-t*l*p+r*o*p-i*o*d+i*l*u-r*c*u)+h*(+t*l*f-t*a*d-r*o*f+n*o*d+r*a*u-n*l*u)+g*(-i*a*u-t*c*f+t*a*p+i*o*f-n*o*p+n*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],f=e[9],p=e[10],d=e[11],m=e[12],_=e[13],h=e[14],g=e[15],C=f*h*l-_*p*l+_*c*d-a*h*d-f*c*g+a*p*g,E=m*p*l-u*h*l-m*c*d+o*h*d+u*c*g-o*p*g,M=u*_*l-m*f*l+m*a*d-o*_*d-u*a*g+o*f*g,k=m*f*c-u*_*c-m*a*p+o*_*p+u*a*h-o*f*h,I=t*C+n*E+i*M+r*k;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/I;return e[0]=C*U,e[1]=(_*p*r-f*h*r-_*i*d+n*h*d+f*i*g-n*p*g)*U,e[2]=(a*h*r-_*c*r+_*i*l-n*h*l-a*i*g+n*c*g)*U,e[3]=(f*c*r-a*p*r-f*i*l+n*p*l+a*i*d-n*c*d)*U,e[4]=E*U,e[5]=(u*h*r-m*p*r+m*i*d-t*h*d-u*i*g+t*p*g)*U,e[6]=(m*c*r-o*h*r-m*i*l+t*h*l+o*i*g-t*c*g)*U,e[7]=(o*p*r-u*c*r+u*i*l-t*p*l-o*i*d+t*c*d)*U,e[8]=M*U,e[9]=(m*f*r-u*_*r-m*n*d+t*_*d+u*n*g-t*f*g)*U,e[10]=(o*_*r-m*a*r+m*n*l-t*_*l-o*n*g+t*a*g)*U,e[11]=(u*a*r-o*f*r-u*n*l+t*f*l+o*n*d-t*a*d)*U,e[12]=k*U,e[13]=(u*_*i-m*f*i+m*n*p-t*_*p-u*n*h+t*f*h)*U,e[14]=(m*a*i-o*_*i-m*n*c+t*_*c+o*n*h-t*a*h)*U,e[15]=(o*f*i-u*a*i+u*n*c-t*f*c-o*n*p+t*a*p)*U,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,u*a+n,u*c-i*o,0,l*c-i*a,u*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,f=a+a,p=r*l,d=r*u,m=r*f,_=o*u,h=o*f,g=a*f,C=c*l,E=c*u,M=c*f,k=n.x,I=n.y,U=n.z;return i[0]=(1-(_+g))*k,i[1]=(d+M)*k,i[2]=(m-E)*k,i[3]=0,i[4]=(d-M)*I,i[5]=(1-(p+g))*I,i[6]=(h+C)*I,i[7]=0,i[8]=(m+E)*U,i[9]=(h-C)*U,i[10]=(1-(p+_))*U,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=Po.set(i[0],i[1],i[2]).length(),o=Po.set(i[4],i[5],i[6]).length(),a=Po.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],ps.copy(this);let l=1/r,u=1/o,f=1/a;return ps.elements[0]*=l,ps.elements[1]*=l,ps.elements[2]*=l,ps.elements[4]*=u,ps.elements[5]*=u,ps.elements[6]*=u,ps.elements[8]*=f,ps.elements[9]*=f,ps.elements[10]*=f,t.setFromRotationMatrix(ps),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=Ks){let c=this.elements,l=2*r/(t-e),u=2*r/(n-i),f=(t+e)/(t-e),p=(n+i)/(n-i),d,m;if(a===Ks)d=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===ih)d=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=Ks){let c=this.elements,l=1/(t-e),u=1/(n-i),f=1/(o-r),p=(t+e)*l,d=(n+i)*u,m,_;if(a===Ks)m=(o+r)*f,_=-2*f;else if(a===ih)m=r*f,_=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-p,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=_,c[14]=-m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Po=new N,ps=new Ut,av=new N(0,0,0),cv=new N(1,1,1),xr=new N,Al=new N,Oi=new N,R0=new Ut,C0=new Ai,ts=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],u=i[9],f=i[2],p=i[6],d=i[10];switch(t){case"XYZ":this._y=Math.asin(Qn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Qn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Qn(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Qn(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(p,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Qn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Qn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return R0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(R0,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return C0.setFromEuler(this),this.setFromQuaternion(C0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ts.DEFAULT_ORDER="XYZ";oh=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},lv=0,P0=new N,Io=new Ai,Gs=new Ut,Rl=new N,Ga=new N,hv=new N,uv=new Ai,I0=new N(1,0,0),L0=new N(0,1,0),D0=new N(0,0,1),N0={type:"added"},fv={type:"removed"},Lo={type:"childadded",child:null},ef={type:"childremoved",child:null},En=class s extends Sr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:lv++}),this.uuid=ji(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new N,t=new ts,n=new Ai,i=new N(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ut},normalMatrix:{value:new Ft}}),this.matrix=new Ut,this.matrixWorld=new Ut,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new oh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Io.setFromAxisAngle(e,t),this.quaternion.multiply(Io),this}rotateOnWorldAxis(e,t){return Io.setFromAxisAngle(e,t),this.quaternion.premultiply(Io),this}rotateX(e){return this.rotateOnAxis(I0,e)}rotateY(e){return this.rotateOnAxis(L0,e)}rotateZ(e){return this.rotateOnAxis(D0,e)}translateOnAxis(e,t){return P0.copy(e).applyQuaternion(this.quaternion),this.position.add(P0.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(I0,e)}translateY(e){return this.translateOnAxis(L0,e)}translateZ(e){return this.translateOnAxis(D0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Gs.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Rl.copy(e):Rl.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Ga.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Gs.lookAt(Ga,Rl,this.up):Gs.lookAt(Rl,Ga,this.up),this.quaternion.setFromRotationMatrix(Gs),i&&(Gs.extractRotation(i.matrixWorld),Io.setFromRotationMatrix(Gs),this.quaternion.premultiply(Io.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(N0),Lo.child=e,this.dispatchEvent(Lo),Lo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(fv),ef.child=e,this.dispatchEvent(ef),ef.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Gs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Gs.multiply(e.parent.matrixWorld)),e.applyMatrix4(Gs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(N0),Lo.child=e,this.dispatchEvent(Lo),Lo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ga,e,hv),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ga,uv,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let f=c[l];r(e.shapes,f)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];i.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),f=o(e.shapes),p=o(e.skeletons),d=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),p.length>0&&(n.skeletons=p),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=i,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};En.DEFAULT_UP=new N(0,1,0);En.DEFAULT_MATRIX_AUTO_UPDATE=!0;En.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;ms=new N,Ws=new N,tf=new N,Xs=new N,Do=new N,No=new N,U0=new N,nf=new N,sf=new N,rf=new N,of=new cn,af=new cn,cf=new cn,io=class s{constructor(e=new N,t=new N,n=new N){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),ms.subVectors(e,t),i.cross(ms);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){ms.subVectors(i,t),Ws.subVectors(n,t),tf.subVectors(e,t);let o=ms.dot(ms),a=ms.dot(Ws),c=ms.dot(tf),l=Ws.dot(Ws),u=Ws.dot(tf),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;let p=1/f,d=(l*c-a*u)*p,m=(o*u-a*c)*p;return r.set(1-d-m,m,d)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Xs)===null?!1:Xs.x>=0&&Xs.y>=0&&Xs.x+Xs.y<=1}static getInterpolation(e,t,n,i,r,o,a,c){return this.getBarycoord(e,t,n,i,Xs)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Xs.x),c.addScaledVector(o,Xs.y),c.addScaledVector(a,Xs.z),c)}static getInterpolatedAttribute(e,t,n,i,r,o){return of.setScalar(0),af.setScalar(0),cf.setScalar(0),of.fromBufferAttribute(e,t),af.fromBufferAttribute(e,n),cf.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(of,r.x),o.addScaledVector(af,r.y),o.addScaledVector(cf,r.z),o}static isFrontFacing(e,t,n,i){return ms.subVectors(n,t),Ws.subVectors(e,t),ms.cross(Ws).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ms.subVectors(this.c,this.b),Ws.subVectors(this.a,this.b),ms.cross(Ws).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,o,a;Do.subVectors(i,n),No.subVectors(r,n),nf.subVectors(e,n);let c=Do.dot(nf),l=No.dot(nf);if(c<=0&&l<=0)return t.copy(n);sf.subVectors(e,i);let u=Do.dot(sf),f=No.dot(sf);if(u>=0&&f<=u)return t.copy(i);let p=c*f-u*l;if(p<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(n).addScaledVector(Do,o);rf.subVectors(e,r);let d=Do.dot(rf),m=No.dot(rf);if(m>=0&&d<=m)return t.copy(r);let _=d*l-c*m;if(_<=0&&l>=0&&m<=0)return a=l/(l-m),t.copy(n).addScaledVector(No,a);let h=u*m-d*f;if(h<=0&&f-u>=0&&d-m>=0)return U0.subVectors(r,i),a=(f-u)/(f-u+(d-m)),t.copy(i).addScaledVector(U0,a);let g=1/(h+_+p);return o=_*g,a=p*g,t.copy(n).addScaledVector(Do,o).addScaledVector(No,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Jg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},_r={h:0,s:0,l:0},Cl={h:0,s:0,l:0};he=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ln){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Wt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=Wt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Wt.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=Wt.workingColorSpace){if(e=ap(e,1),t=Qn(t,0,1),n=Qn(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=lf(o,r,e+1/3),this.g=lf(o,r,e),this.b=lf(o,r,e-1/3)}return Wt.toWorkingColorSpace(this,i),this}setStyle(e,t=Ln){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ln){let n=Jg[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Js(e.r),this.g=Js(e.g),this.b=Js(e.b),this}copyLinearToSRGB(e){return this.r=Xo(e.r),this.g=Xo(e.g),this.b=Xo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ln){return Wt.fromWorkingColorSpace(fi.copy(this),e),Math.round(Qn(fi.r*255,0,255))*65536+Math.round(Qn(fi.g*255,0,255))*256+Math.round(Qn(fi.b*255,0,255))}getHexString(e=Ln){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Wt.workingColorSpace){Wt.fromWorkingColorSpace(fi.copy(this),t);let n=fi.r,i=fi.g,r=fi.b,o=Math.max(n,i,r),a=Math.min(n,i,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let f=o-a;switch(l=u<=.5?f/(o+a):f/(2-o-a),o){case n:c=(i-r)/f+(i<r?6:0);break;case i:c=(r-n)/f+2;break;case r:c=(n-i)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=Wt.workingColorSpace){return Wt.fromWorkingColorSpace(fi.copy(this),t),e.r=fi.r,e.g=fi.g,e.b=fi.b,e}getStyle(e=Ln){Wt.fromWorkingColorSpace(fi.copy(this),e);let t=fi.r,n=fi.g,i=fi.b;return e!==Ln?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(_r),this.setHSL(_r.h+e,_r.s+t,_r.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(_r),e.getHSL(Cl);let n=Qa(_r.h,Cl.h,t),i=Qa(_r.s,Cl.s,t),r=Qa(_r.l,Cl.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},fi=new he;he.NAMES=Jg;dv=0,ki=class extends Sr{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:dv++}),this.uuid=ji(),this.name="",this.blending=Go,this.side=Qi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Af,this.blendDst=Rf,this.blendEquation=no,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new he(0,0,0),this.blendAlpha=0,this.depthFunc=qo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=_0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Eo,this.stencilZFail=Eo,this.stencilZPass=Eo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Go&&(n.blending=this.blending),this.side!==Qi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Af&&(n.blendSrc=this.blendSrc),this.blendDst!==Rf&&(n.blendDst=this.blendDst),this.blendEquation!==no&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==qo&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==_0&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Eo&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Eo&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Eo&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},bi=class extends ki{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new he(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ts,this.combine=Ug,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},zn=new N,Pl=new Me,Xt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=hd,this.updateRanges=[],this.gpuType=_s,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Pl.fromBufferAttribute(this,t),Pl.applyMatrix3(e),this.setXY(t,Pl.x,Pl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)zn.fromBufferAttribute(this,t),zn.applyMatrix3(e),this.setXYZ(t,zn.x,zn.y,zn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)zn.fromBufferAttribute(this,t),zn.applyMatrix4(e),this.setXYZ(t,zn.x,zn.y,zn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)zn.fromBufferAttribute(this,t),zn.applyNormalMatrix(e),this.setXYZ(t,zn.x,zn.y,zn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)zn.fromBufferAttribute(this,t),zn.transformDirection(e),this.setXYZ(t,zn.x,zn.y,zn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=gs(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=gn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=gs(t,this.array)),t}setX(e,t){return this.normalized&&(t=gn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=gs(t,this.array)),t}setY(e,t){return this.normalized&&(t=gn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=gs(t,this.array)),t}setZ(e,t){return this.normalized&&(t=gn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=gs(t,this.array)),t}setW(e,t){return this.normalized&&(t=gn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=gn(t,this.array),n=gn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=gn(t,this.array),n=gn(n,this.array),i=gn(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=gn(t,this.array),n=gn(n,this.array),i=gn(i,this.array),r=gn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==hd&&(e.usage=this.usage),e}},ah=class extends Xt{constructor(e,t,n){super(new Uint16Array(e),t,n)}},ch=class extends Xt{constructor(e,t,n){super(new Uint32Array(e),t,n)}},fn=class extends Xt{constructor(e,t,n){super(new Float32Array(e),t,n)}},pv=0,Ji=new Ut,hf=new En,Uo=new N,Bi=new es,Wa=new es,jn=new N,Cn=class s extends Sr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:pv++}),this.uuid=ji(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Kg(e)?ch:ah)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ft().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ji.makeRotationFromQuaternion(e),this.applyMatrix4(Ji),this}rotateX(e){return Ji.makeRotationX(e),this.applyMatrix4(Ji),this}rotateY(e){return Ji.makeRotationY(e),this.applyMatrix4(Ji),this}rotateZ(e){return Ji.makeRotationZ(e),this.applyMatrix4(Ji),this}translate(e,t,n){return Ji.makeTranslation(e,t,n),this.applyMatrix4(Ji),this}scale(e,t,n){return Ji.makeScale(e,t,n),this.applyMatrix4(Ji),this}lookAt(e){return hf.lookAt(e),hf.updateMatrix(),this.applyMatrix4(hf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Uo).negate(),this.translate(Uo.x,Uo.y,Uo.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new fn(n,3))}else{for(let n=0,i=t.count;n<i;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new es);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];Bi.setFromBufferAttribute(r),this.morphTargetsRelative?(jn.addVectors(this.boundingBox.min,Bi.min),this.boundingBox.expandByPoint(jn),jn.addVectors(this.boundingBox.max,Bi.max),this.boundingBox.expandByPoint(jn)):(this.boundingBox.expandByPoint(Bi.min),this.boundingBox.expandByPoint(Bi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){let n=this.boundingSphere.center;if(Bi.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Wa.setFromBufferAttribute(a),this.morphTargetsRelative?(jn.addVectors(Bi.min,Wa.min),Bi.expandByPoint(jn),jn.addVectors(Bi.max,Wa.max),Bi.expandByPoint(jn)):(Bi.expandByPoint(Wa.min),Bi.expandByPoint(Wa.max))}Bi.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)jn.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(jn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)jn.fromBufferAttribute(a,l),c&&(Uo.fromBufferAttribute(e,l),jn.add(Uo)),i=Math.max(i,n.distanceToSquared(jn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Xt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let z=0;z<n.count;z++)a[z]=new N,c[z]=new N;let l=new N,u=new N,f=new N,p=new Me,d=new Me,m=new Me,_=new N,h=new N;function g(z,A,y){l.fromBufferAttribute(n,z),u.fromBufferAttribute(n,A),f.fromBufferAttribute(n,y),p.fromBufferAttribute(r,z),d.fromBufferAttribute(r,A),m.fromBufferAttribute(r,y),u.sub(l),f.sub(l),d.sub(p),m.sub(p);let L=1/(d.x*m.y-m.x*d.y);isFinite(L)&&(_.copy(u).multiplyScalar(m.y).addScaledVector(f,-d.y).multiplyScalar(L),h.copy(f).multiplyScalar(d.x).addScaledVector(u,-m.x).multiplyScalar(L),a[z].add(_),a[A].add(_),a[y].add(_),c[z].add(h),c[A].add(h),c[y].add(h))}let C=this.groups;C.length===0&&(C=[{start:0,count:e.count}]);for(let z=0,A=C.length;z<A;++z){let y=C[z],L=y.start,ne=y.count;for(let q=L,$=L+ne;q<$;q+=3)g(e.getX(q+0),e.getX(q+1),e.getX(q+2))}let E=new N,M=new N,k=new N,I=new N;function U(z){k.fromBufferAttribute(i,z),I.copy(k);let A=a[z];E.copy(A),E.sub(k.multiplyScalar(k.dot(A))).normalize(),M.crossVectors(I,A);let L=M.dot(c[z])<0?-1:1;o.setXYZW(z,E.x,E.y,E.z,L)}for(let z=0,A=C.length;z<A;++z){let y=C[z],L=y.start,ne=y.count;for(let q=L,$=L+ne;q<$;q+=3)U(e.getX(q+0)),U(e.getX(q+1)),U(e.getX(q+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Xt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let p=0,d=n.count;p<d;p++)n.setXYZ(p,0,0,0);let i=new N,r=new N,o=new N,a=new N,c=new N,l=new N,u=new N,f=new N;if(e)for(let p=0,d=e.count;p<d;p+=3){let m=e.getX(p+0),_=e.getX(p+1),h=e.getX(p+2);i.fromBufferAttribute(t,m),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,h),u.subVectors(o,r),f.subVectors(i,r),u.cross(f),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,h),a.add(u),c.add(u),l.add(u),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(h,l.x,l.y,l.z)}else for(let p=0,d=t.count;p<d;p+=3)i.fromBufferAttribute(t,p+0),r.fromBufferAttribute(t,p+1),o.fromBufferAttribute(t,p+2),u.subVectors(o,r),f.subVectors(i,r),u.cross(f),n.setXYZ(p+0,u.x,u.y,u.z),n.setXYZ(p+1,u.x,u.y,u.z),n.setXYZ(p+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)jn.fromBufferAttribute(e,t),jn.normalize(),e.setXYZ(t,jn.x,jn.y,jn.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,f=a.normalized,p=new l.constructor(c.length*u),d=0,m=0;for(let _=0,h=c.length;_<h;_++){a.isInterleavedBufferAttribute?d=c[_]*a.data.stride+a.offset:d=c[_]*u;for(let g=0;g<u;g++)p[m++]=l[d++]}return new Xt(p,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let a in i){let c=i[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,f=l.length;u<f;u++){let p=l[u],d=e(p,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let i={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let f=0,p=l.length;f<p;f++){let d=l[f];u.push(d.toJSON(e.data))}u.length>0&&(i[c]=u,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let i=e.attributes;for(let l in i){let u=i[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],f=r[l];for(let p=0,d=f.length;p<d;p++)u.push(f[p].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},F0=new Ut,$r=new ta,Il=new zi,O0=new N,Ll=new N,Dl=new N,Nl=new N,uf=new N,Ul=new N,B0=new N,Fl=new N,zt=class extends En{constructor(e=new Cn,t=new bi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(r&&a){Ul.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],f=r[c];u!==0&&(uf.fromBufferAttribute(f,e),o?Ul.addScaledVector(uf,u):Ul.addScaledVector(uf.sub(t),u))}t.add(Ul)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Il.copy(n.boundingSphere),Il.applyMatrix4(r),$r.copy(e.ray).recast(e.near),!(Il.containsPoint($r.origin)===!1&&($r.intersectSphere(Il,O0)===null||$r.origin.distanceToSquared(O0)>(e.far-e.near)**2))&&(F0.copy(r).invert(),$r.copy(e.ray).applyMatrix4(F0),!(n.boundingBox!==null&&$r.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,$r)))}_computeIntersections(e,t,n){let i,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,p=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,_=p.length;m<_;m++){let h=p[m],g=o[h.materialIndex],C=Math.max(h.start,d.start),E=Math.min(a.count,Math.min(h.start+h.count,d.start+d.count));for(let M=C,k=E;M<k;M+=3){let I=a.getX(M),U=a.getX(M+1),z=a.getX(M+2);i=Ol(this,g,e,n,l,u,f,I,U,z),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=h.materialIndex,t.push(i))}}else{let m=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let h=m,g=_;h<g;h+=3){let C=a.getX(h),E=a.getX(h+1),M=a.getX(h+2);i=Ol(this,o,e,n,l,u,f,C,E,M),i&&(i.faceIndex=Math.floor(h/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,_=p.length;m<_;m++){let h=p[m],g=o[h.materialIndex],C=Math.max(h.start,d.start),E=Math.min(c.count,Math.min(h.start+h.count,d.start+d.count));for(let M=C,k=E;M<k;M+=3){let I=M,U=M+1,z=M+2;i=Ol(this,g,e,n,l,u,f,I,U,z),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=h.materialIndex,t.push(i))}}else{let m=Math.max(0,d.start),_=Math.min(c.count,d.start+d.count);for(let h=m,g=_;h<g;h+=3){let C=h,E=h+1,M=h+2;i=Ol(this,o,e,n,l,u,f,C,E,M),i&&(i.faceIndex=Math.floor(h/3),t.push(i))}}}};js=class s extends Cn{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],f=[],p=0,d=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,i,o,2),m("x","z","y",1,-1,e,n,-t,i,o,3),m("x","y","z",1,-1,e,t,n,i,r,4),m("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new fn(l,3)),this.setAttribute("normal",new fn(u,3)),this.setAttribute("uv",new fn(f,2));function m(_,h,g,C,E,M,k,I,U,z,A){let y=M/U,L=k/z,ne=M/2,q=k/2,$=I/2,fe=U+1,ee=z+1,Se=0,X=0,ce=new N;for(let Ze=0;Ze<ee;Ze++){let me=Ze*L-q;for(let Lt=0;Lt<fe;Lt++){let kt=Lt*y-ne;ce[_]=kt*C,ce[h]=me*E,ce[g]=$,l.push(ce.x,ce.y,ce.z),ce[_]=0,ce[h]=0,ce[g]=I>0?1:-1,u.push(ce.x,ce.y,ce.z),f.push(Lt/U),f.push(1-Ze/z),Se+=1}}for(let Ze=0;Ze<z;Ze++)for(let me=0;me<U;me++){let Lt=p+me+fe*Ze,kt=p+me+fe*(Ze+1),le=p+(me+1)+fe*(Ze+1),Ae=p+(me+1)+fe*Ze;c.push(Lt,kt,Ae),c.push(kt,le,Ae),X+=6}a.addGroup(d,X,A),d+=X,p+=Se}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};Cr={clone:na,merge:Mi},xv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_v=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,nn=class extends ki{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=xv,this.fragmentShader=_v,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=na(e.uniforms),this.uniformsGroups=gv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},lh=class extends En{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ut,this.projectionMatrix=new Ut,this.projectionMatrixInverse=new Ut,this.coordinateSystem=Ks}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},vr=new N,z0=new Me,k0=new Me,Xn=class extends lh{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ea*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ja*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ea*2*Math.atan(Math.tan(ja*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){vr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(vr.x,vr.y).multiplyScalar(-e/vr.z),vr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(vr.x,vr.y).multiplyScalar(-e/vr.z)}getViewSize(e,t){return this.getViewBounds(e,z0,k0),t.subVectors(k0,z0)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ja*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,t-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Fo=-90,Oo=1,pd=class extends En{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Xn(Fo,Oo,e,t);i.layers=this.layers,this.add(i);let r=new Xn(Fo,Oo,e,t);r.layers=this.layers,this.add(r);let o=new Xn(Fo,Oo,e,t);o.layers=this.layers,this.add(o);let a=new Xn(Fo,Oo,e,t);a.layers=this.layers,this.add(a);let c=new Xn(Fo,Oo,e,t);c.layers=this.layers,this.add(c);let l=new Xn(Fo,Oo,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===Ks)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===ih)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,f=e.getRenderTarget(),p=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,i),e.render(t,u),e.setRenderTarget(f,p,d),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},hh=class extends kn{constructor(e,t,n,i,r,o,a,c,l,u){e=e!==void 0?e:[],t=t!==void 0?t:Zo,super(e,t,n,i,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},md=class extends Si{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new hh(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:ei}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new js(5,5,5),r=new nn({name:"CubemapFromEquirect",uniforms:na(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ii,blending:Ds});r.uniforms.tEquirect.value=t;let o=new zt(i,r),a=t.minFilter;return t.minFilter===wi&&(t.minFilter=ei),new pd(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,i){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}},ff=new N,vv=new N,yv=new Ft,Zs=class{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=ff.subVectors(n,t).cross(vv.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(ff),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||yv.getNormalMatrix(e),i=this.coplanarPoint(ff).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},jr=new zi,Bl=new N,ac=class{constructor(e=new Zs,t=new Zs,n=new Zs,i=new Zs,r=new Zs,o=new Zs){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ks){let n=this.planes,i=e.elements,r=i[0],o=i[1],a=i[2],c=i[3],l=i[4],u=i[5],f=i[6],p=i[7],d=i[8],m=i[9],_=i[10],h=i[11],g=i[12],C=i[13],E=i[14],M=i[15];if(n[0].setComponents(c-r,p-l,h-d,M-g).normalize(),n[1].setComponents(c+r,p+l,h+d,M+g).normalize(),n[2].setComponents(c+o,p+u,h+m,M+C).normalize(),n[3].setComponents(c-o,p-u,h-m,M-C).normalize(),n[4].setComponents(c-a,p-f,h-_,M-E).normalize(),t===Ks)n[5].setComponents(c+a,p+f,h+_,M+E).normalize();else if(t===ih)n[5].setComponents(a,f,_,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),jr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),jr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(jr)}intersectsSprite(e){return jr.center.set(0,0,0),jr.radius=.7071067811865476,jr.applyMatrix4(e.matrixWorld),this.intersectsSphere(jr)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Bl.x=i.normal.x>0?e.max.x:e.min.x,Bl.y=i.normal.y>0?e.max.y:e.min.y,Bl.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Bl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};Ri=class s extends Cn{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(i),l=a+1,u=c+1,f=e/a,p=t/c,d=[],m=[],_=[],h=[];for(let g=0;g<u;g++){let C=g*p-o;for(let E=0;E<l;E++){let M=E*f-r;m.push(M,-C,0),_.push(0,0,1),h.push(E/a),h.push(1-g/c)}}for(let g=0;g<c;g++)for(let C=0;C<a;C++){let E=C+l*g,M=C+l*(g+1),k=C+1+l*(g+1),I=C+1+l*g;d.push(E,M,I),d.push(M,k,I)}this.setIndex(d),this.setAttribute("position",new fn(m,3)),this.setAttribute("normal",new fn(_,3)),this.setAttribute("uv",new fn(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},Sv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,bv=`#ifdef USE_ALPHAHASH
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
#endif`,Tv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ev=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,wv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Av=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Rv=`#ifdef USE_AOMAP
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
#endif`,Cv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Pv=`#ifdef USE_BATCHING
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
#endif`,Iv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Lv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Dv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Nv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Uv=`#ifdef USE_IRIDESCENCE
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
#endif`,Fv=`#ifdef USE_BUMPMAP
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
#endif`,Ov=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Bv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,zv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,kv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Hv=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Vv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Gv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Wv=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Xv=`#define PI 3.141592653589793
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
} // validated`,Yv=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,qv=`vec3 transformedNormal = objectNormal;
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
#endif`,Zv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Kv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Jv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$v=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,jv="gl_FragColor = linearToOutputTexel( gl_FragColor );",Qv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ey=`#ifdef USE_ENVMAP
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
#endif`,ty=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ny=`#ifdef USE_ENVMAP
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
#endif`,iy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,sy=`#ifdef USE_ENVMAP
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
#endif`,ry=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,oy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ay=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,cy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ly=`#ifdef USE_GRADIENTMAP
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
}`,hy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,uy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,fy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,dy=`uniform bool receiveShadow;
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
#endif`,py=`#ifdef USE_ENVMAP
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
#endif`,my=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,gy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,xy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,_y=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,vy=`PhysicalMaterial material;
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
#endif`,yy=`struct PhysicalMaterial {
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
}`,My=`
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
#endif`,Sy=`#if defined( RE_IndirectDiffuse )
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
#endif`,by=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ty=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ey=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wy=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ay=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ry=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Cy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Py=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Iy=`#if defined( USE_POINTS_UV )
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
#endif`,Ly=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Dy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ny=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Uy=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Fy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Oy=`#ifdef USE_MORPHTARGETS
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
#endif`,By=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ky=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Hy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Wy=`#ifdef USE_NORMALMAP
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
#endif`,Xy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Yy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,qy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Zy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ky=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Jy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,$y=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,jy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Qy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,eM=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,tM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,nM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,iM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,oM=`float getShadowMask() {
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
}`,aM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,cM=`#ifdef USE_SKINNING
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
#endif`,lM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,hM=`#ifdef USE_SKINNING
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
#endif`,uM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,fM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,dM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,pM=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,mM=`#ifdef USE_TRANSMISSION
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
#endif`,gM=`#ifdef USE_TRANSMISSION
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
#endif`,xM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_M=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,MM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,SM=`uniform sampler2D t2D;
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
}`,bM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,TM=`#ifdef ENVMAP_TYPE_CUBE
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
}`,EM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,AM=`#include <common>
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
}`,RM=`#if DEPTH_PACKING == 3200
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
}`,CM=`#define DISTANCE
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
}`,PM=`#define DISTANCE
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
}`,IM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,LM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,DM=`uniform float scale;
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
}`,NM=`uniform vec3 diffuse;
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
}`,UM=`#include <common>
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
}`,FM=`uniform vec3 diffuse;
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
}`,OM=`#define LAMBERT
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
}`,BM=`#define LAMBERT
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
}`,zM=`#define MATCAP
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
}`,kM=`#define MATCAP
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
}`,HM=`#define NORMAL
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
}`,VM=`#define NORMAL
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
}`,GM=`#define PHONG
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
}`,WM=`#define PHONG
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
}`,XM=`#define STANDARD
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
}`,YM=`#define STANDARD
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
}`,qM=`#define TOON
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
}`,ZM=`#define TOON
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
}`,KM=`uniform float size;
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
}`,JM=`uniform vec3 diffuse;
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
}`,$M=`#include <common>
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
}`,jM=`uniform vec3 color;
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
}`,QM=`uniform float rotation;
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
}`,e1=`uniform vec3 diffuse;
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
}`,Bt={alphahash_fragment:Sv,alphahash_pars_fragment:bv,alphamap_fragment:Tv,alphamap_pars_fragment:Ev,alphatest_fragment:wv,alphatest_pars_fragment:Av,aomap_fragment:Rv,aomap_pars_fragment:Cv,batching_pars_vertex:Pv,batching_vertex:Iv,begin_vertex:Lv,beginnormal_vertex:Dv,bsdfs:Nv,iridescence_fragment:Uv,bumpmap_pars_fragment:Fv,clipping_planes_fragment:Ov,clipping_planes_pars_fragment:Bv,clipping_planes_pars_vertex:zv,clipping_planes_vertex:kv,color_fragment:Hv,color_pars_fragment:Vv,color_pars_vertex:Gv,color_vertex:Wv,common:Xv,cube_uv_reflection_fragment:Yv,defaultnormal_vertex:qv,displacementmap_pars_vertex:Zv,displacementmap_vertex:Kv,emissivemap_fragment:Jv,emissivemap_pars_fragment:$v,colorspace_fragment:jv,colorspace_pars_fragment:Qv,envmap_fragment:ey,envmap_common_pars_fragment:ty,envmap_pars_fragment:ny,envmap_pars_vertex:iy,envmap_physical_pars_fragment:py,envmap_vertex:sy,fog_vertex:ry,fog_pars_vertex:oy,fog_fragment:ay,fog_pars_fragment:cy,gradientmap_pars_fragment:ly,lightmap_pars_fragment:hy,lights_lambert_fragment:uy,lights_lambert_pars_fragment:fy,lights_pars_begin:dy,lights_toon_fragment:my,lights_toon_pars_fragment:gy,lights_phong_fragment:xy,lights_phong_pars_fragment:_y,lights_physical_fragment:vy,lights_physical_pars_fragment:yy,lights_fragment_begin:My,lights_fragment_maps:Sy,lights_fragment_end:by,logdepthbuf_fragment:Ty,logdepthbuf_pars_fragment:Ey,logdepthbuf_pars_vertex:wy,logdepthbuf_vertex:Ay,map_fragment:Ry,map_pars_fragment:Cy,map_particle_fragment:Py,map_particle_pars_fragment:Iy,metalnessmap_fragment:Ly,metalnessmap_pars_fragment:Dy,morphinstance_vertex:Ny,morphcolor_vertex:Uy,morphnormal_vertex:Fy,morphtarget_pars_vertex:Oy,morphtarget_vertex:By,normal_fragment_begin:zy,normal_fragment_maps:ky,normal_pars_fragment:Hy,normal_pars_vertex:Vy,normal_vertex:Gy,normalmap_pars_fragment:Wy,clearcoat_normal_fragment_begin:Xy,clearcoat_normal_fragment_maps:Yy,clearcoat_pars_fragment:qy,iridescence_pars_fragment:Zy,opaque_fragment:Ky,packing:Jy,premultiplied_alpha_fragment:$y,project_vertex:jy,dithering_fragment:Qy,dithering_pars_fragment:eM,roughnessmap_fragment:tM,roughnessmap_pars_fragment:nM,shadowmap_pars_fragment:iM,shadowmap_pars_vertex:sM,shadowmap_vertex:rM,shadowmask_pars_fragment:oM,skinbase_vertex:aM,skinning_pars_vertex:cM,skinning_vertex:lM,skinnormal_vertex:hM,specularmap_fragment:uM,specularmap_pars_fragment:fM,tonemapping_fragment:dM,tonemapping_pars_fragment:pM,transmission_fragment:mM,transmission_pars_fragment:gM,uv_pars_fragment:xM,uv_pars_vertex:_M,uv_vertex:vM,worldpos_vertex:yM,background_vert:MM,background_frag:SM,backgroundCube_vert:bM,backgroundCube_frag:TM,cube_vert:EM,cube_frag:wM,depth_vert:AM,depth_frag:RM,distanceRGBA_vert:CM,distanceRGBA_frag:PM,equirect_vert:IM,equirect_frag:LM,linedashed_vert:DM,linedashed_frag:NM,meshbasic_vert:UM,meshbasic_frag:FM,meshlambert_vert:OM,meshlambert_frag:BM,meshmatcap_vert:zM,meshmatcap_frag:kM,meshnormal_vert:HM,meshnormal_frag:VM,meshphong_vert:GM,meshphong_frag:WM,meshphysical_vert:XM,meshphysical_frag:YM,meshtoon_vert:qM,meshtoon_frag:ZM,points_vert:KM,points_frag:JM,shadow_vert:$M,shadow_frag:jM,sprite_vert:QM,sprite_frag:e1},Ve={common:{diffuse:{value:new he(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ft},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ft}},envmap:{envMap:{value:null},envMapRotation:{value:new Ft},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ft}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ft}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ft},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ft},normalScale:{value:new Me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ft},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ft}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ft}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ft}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new he(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new he(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0},uvTransform:{value:new Ft}},sprite:{diffuse:{value:new he(16777215)},opacity:{value:1},center:{value:new Me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ft},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0}}},Is={basic:{uniforms:Mi([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.fog]),vertexShader:Bt.meshbasic_vert,fragmentShader:Bt.meshbasic_frag},lambert:{uniforms:Mi([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,Ve.lights,{emissive:{value:new he(0)}}]),vertexShader:Bt.meshlambert_vert,fragmentShader:Bt.meshlambert_frag},phong:{uniforms:Mi([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,Ve.lights,{emissive:{value:new he(0)},specular:{value:new he(1118481)},shininess:{value:30}}]),vertexShader:Bt.meshphong_vert,fragmentShader:Bt.meshphong_frag},standard:{uniforms:Mi([Ve.common,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.roughnessmap,Ve.metalnessmap,Ve.fog,Ve.lights,{emissive:{value:new he(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Bt.meshphysical_vert,fragmentShader:Bt.meshphysical_frag},toon:{uniforms:Mi([Ve.common,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.gradientmap,Ve.fog,Ve.lights,{emissive:{value:new he(0)}}]),vertexShader:Bt.meshtoon_vert,fragmentShader:Bt.meshtoon_frag},matcap:{uniforms:Mi([Ve.common,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,{matcap:{value:null}}]),vertexShader:Bt.meshmatcap_vert,fragmentShader:Bt.meshmatcap_frag},points:{uniforms:Mi([Ve.points,Ve.fog]),vertexShader:Bt.points_vert,fragmentShader:Bt.points_frag},dashed:{uniforms:Mi([Ve.common,Ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Bt.linedashed_vert,fragmentShader:Bt.linedashed_frag},depth:{uniforms:Mi([Ve.common,Ve.displacementmap]),vertexShader:Bt.depth_vert,fragmentShader:Bt.depth_frag},normal:{uniforms:Mi([Ve.common,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,{opacity:{value:1}}]),vertexShader:Bt.meshnormal_vert,fragmentShader:Bt.meshnormal_frag},sprite:{uniforms:Mi([Ve.sprite,Ve.fog]),vertexShader:Bt.sprite_vert,fragmentShader:Bt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ft},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Bt.background_vert,fragmentShader:Bt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ft}},vertexShader:Bt.backgroundCube_vert,fragmentShader:Bt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Bt.cube_vert,fragmentShader:Bt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Bt.equirect_vert,fragmentShader:Bt.equirect_frag},distanceRGBA:{uniforms:Mi([Ve.common,Ve.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Bt.distanceRGBA_vert,fragmentShader:Bt.distanceRGBA_frag},shadow:{uniforms:Mi([Ve.lights,Ve.fog,{color:{value:new he(0)},opacity:{value:1}}]),vertexShader:Bt.shadow_vert,fragmentShader:Bt.shadow_frag}};Is.physical={uniforms:Mi([Is.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ft},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ft},clearcoatNormalScale:{value:new Me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ft},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ft},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ft},sheen:{value:0},sheenColor:{value:new he(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ft},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ft},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ft},transmissionSamplerSize:{value:new Me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ft},attenuationDistance:{value:0},attenuationColor:{value:new he(0)},specularColor:{value:new he(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ft},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ft},anisotropyVector:{value:new Me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ft}}]),vertexShader:Bt.meshphysical_vert,fragmentShader:Bt.meshphysical_frag};zl={r:0,b:0,g:0},Qr=new ts,t1=new Ut;br=class extends lh{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,o=n+e,a=i+t,c=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ho=4,H0=[.125,.215,.35,.446,.526,.582],so=20,df=new br,V0=new he,pf=null,mf=0,gf=0,xf=!1,to=(1+Math.sqrt(5))/2,Bo=1/to,G0=[new N(-to,Bo,0),new N(to,Bo,0),new N(-Bo,0,to),new N(Bo,0,to),new N(0,to,-Bo),new N(0,to,Bo),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)],ia=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){pf=this._renderer.getRenderTarget(),mf=this._renderer.getActiveCubeFace(),gf=this._renderer.getActiveMipmapLevel(),xf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,i,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Y0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=X0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(pf,mf,gf),this._renderer.xr.enabled=xf,e.scissorTest=!1,kl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Zo||e.mapping===Ko?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),pf=this._renderer.getRenderTarget(),mf=this._renderer.getActiveCubeFace(),gf=this._renderer.getActiveMipmapLevel(),xf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:ei,minFilter:ei,generateMipmaps:!1,type:ys,format:$i,colorSpace:xi,depthBuffer:!1},i=W0(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=W0(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=c1(r)),this._blurMaterial=l1(r,e,t)}return i}_compileMaterial(e){let t=new zt(this._lodPlanes[0],e);this._renderer.compile(t,df)}_sceneToCubeUV(e,t,n,i){let a=new Xn(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,p=u.toneMapping;u.getClearColor(V0),u.toneMapping=Mr,u.autoClear=!1;let d=new bi({name:"PMREM.Background",side:ii,depthWrite:!1,depthTest:!1}),m=new zt(new js,d),_=!1,h=e.background;h?h.isColor&&(d.color.copy(h),e.background=null,_=!0):(d.color.copy(V0),_=!0);for(let g=0;g<6;g++){let C=g%3;C===0?(a.up.set(0,c[g],0),a.lookAt(l[g],0,0)):C===1?(a.up.set(0,0,c[g]),a.lookAt(0,l[g],0)):(a.up.set(0,c[g],0),a.lookAt(0,0,l[g]));let E=this._cubeSize;kl(i,C*E,g>2?E:0,E,E),u.setRenderTarget(i),_&&u.render(m,a),u.render(e,a)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=p,u.autoClear=f,e.background=h}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===Zo||e.mapping===Ko;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Y0()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=X0());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new zt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;kl(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,df)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=G0[(i-r-1)%G0.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,f=new zt(this._lodPlanes[i],l),p=l.uniforms,d=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*so-1),_=r/m,h=isFinite(r)?1+Math.floor(u*_):so;h>so&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${h} samples when the maximum is set to ${so}`);let g=[],C=0;for(let U=0;U<so;++U){let z=U/_,A=Math.exp(-z*z/2);g.push(A),U===0?C+=A:U<h&&(C+=2*A)}for(let U=0;U<g.length;U++)g[U]=g[U]/C;p.envMap.value=e.texture,p.samples.value=h,p.weights.value=g,p.latitudinal.value=o==="latitudinal",a&&(p.poleAxis.value=a);let{_lodMax:E}=this;p.dTheta.value=m,p.mipInt.value=E-n;let M=this._sizeLods[i],k=3*M*(i>E-Ho?i-E+Ho:0),I=4*(this._cubeSize-M);kl(t,k,I,3*M,2*M),c.setRenderTarget(t),c.render(f,df)}};uh=class extends kn{constructor(e,t,n,i,r,o,a,c,l,u=Wo){if(u!==Wo&&u!==$o)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===Wo&&(n=ro),n===void 0&&u===$o&&(n=Jo),super(null,i,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:pi,this.minFilter=c!==void 0?c:pi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Qg=new kn,q0=new uh(1,1),ex=new rh,tx=new dd,nx=new hh,Z0=[],K0=[],J0=new Float32Array(16),$0=new Float32Array(9),j0=new Float32Array(4);gd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=F1(t.type)}},xd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=nS(t.type)}},_d=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(e,t[a.id],n)}}},_f=/(\w+)(\])?(\[|\.)?/g;Yo=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);iS(r,o,this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let o=e[i];o.id in t&&n.push(o)}return n}};sS=37297,rS=0;tg=new Ft;Hl=new N;pS=/^[ \t]*#include +<([\w\d./]+)>/gm;mS=new Map;xS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;ES=0,yd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Md(e),t.set(e,n)),n}},Md=class{constructor(e){this.id=ES++,this.code=e,this.usedTimes=0}};LS=0;Sd=class extends ki{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=R_,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},bd=class extends ki{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},FS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,OS=`uniform sampler2D shadow_pass;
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
}`;zS={[Cf]:Pf,[If]:Nf,[Lf]:Uf,[qo]:Df,[Pf]:Cf,[Nf]:If,[Uf]:Lf,[Df]:qo};Td=class extends Xn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},xn=class extends En{constructor(){super(),this.isGroup=!0,this.type="Group"}},WS={type:"move"},ec=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new xn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new xn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new xn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let _ of e.hand.values()){let h=t.getJointPose(_,n),g=this._getHandJoint(l,_);h!==null&&(g.matrix.fromArray(h.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=h.radius),g.visible=h!==null}let u=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],p=u.position.distanceTo(f.position),d=.02,m=.005;l.inputState.pinching&&p>d+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&p<=d-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(WS)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new xn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},XS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,YS=`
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

}`,Ed=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let i=new kn,r=e.properties.get(i);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new nn({vertexShader:XS,fragmentShader:YS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new zt(new Ri(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},wd=class extends Sr{constructor(e,t){super();let n=this,i=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,f=null,p=null,d=null,m=null,_=new Ed,h=t.getContextAttributes(),g=null,C=null,E=[],M=[],k=new Me,I=null,U=new Xn;U.viewport=new cn;let z=new Xn;z.viewport=new cn;let A=[U,z],y=new Td,L=null,ne=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(le){let Ae=E[le];return Ae===void 0&&(Ae=new ec,E[le]=Ae),Ae.getTargetRaySpace()},this.getControllerGrip=function(le){let Ae=E[le];return Ae===void 0&&(Ae=new ec,E[le]=Ae),Ae.getGripSpace()},this.getHand=function(le){let Ae=E[le];return Ae===void 0&&(Ae=new ec,E[le]=Ae),Ae.getHandSpace()};function q(le){let Ae=M.indexOf(le.inputSource);if(Ae===-1)return;let ot=E[Ae];ot!==void 0&&(ot.update(le.inputSource,le.frame,l||o),ot.dispatchEvent({type:le.type,data:le.inputSource}))}function $(){i.removeEventListener("select",q),i.removeEventListener("selectstart",q),i.removeEventListener("selectend",q),i.removeEventListener("squeeze",q),i.removeEventListener("squeezestart",q),i.removeEventListener("squeezeend",q),i.removeEventListener("end",$),i.removeEventListener("inputsourceschange",fe);for(let le=0;le<E.length;le++){let Ae=M[le];Ae!==null&&(M[le]=null,E[le].disconnect(Ae))}L=null,ne=null,_.reset(),e.setRenderTarget(g),d=null,p=null,f=null,i=null,C=null,kt.stop(),n.isPresenting=!1,e.setPixelRatio(I),e.setSize(k.width,k.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(le){r=le,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(le){a=le,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(le){l=le},this.getBaseLayer=function(){return p!==null?p:d},this.getBinding=function(){return f},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(le){if(i=le,i!==null){if(g=e.getRenderTarget(),i.addEventListener("select",q),i.addEventListener("selectstart",q),i.addEventListener("selectend",q),i.addEventListener("squeeze",q),i.addEventListener("squeezestart",q),i.addEventListener("squeezeend",q),i.addEventListener("end",$),i.addEventListener("inputsourceschange",fe),h.xrCompatible!==!0&&await t.makeXRCompatible(),I=e.getPixelRatio(),e.getSize(k),i.renderState.layers===void 0){let Ae={antialias:h.antialias,alpha:!0,depth:h.depth,stencil:h.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,t,Ae),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),C=new Si(d.framebufferWidth,d.framebufferHeight,{format:$i,type:$s,colorSpace:e.outputColorSpace,stencilBuffer:h.stencil})}else{let Ae=null,ot=null,Pe=null;h.depth&&(Pe=h.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ae=h.stencil?$o:Wo,ot=h.stencil?Jo:ro);let gt={colorFormat:t.RGBA8,depthFormat:Pe,scaleFactor:r};f=new XRWebGLBinding(i,t),p=f.createProjectionLayer(gt),i.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),C=new Si(p.textureWidth,p.textureHeight,{format:$i,type:$s,depthTexture:new uh(p.textureWidth,p.textureHeight,ot,void 0,void 0,void 0,void 0,void 0,void 0,Ae),stencilBuffer:h.stencil,colorSpace:e.outputColorSpace,samples:h.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1})}C.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),kt.setContext(i),kt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function fe(le){for(let Ae=0;Ae<le.removed.length;Ae++){let ot=le.removed[Ae],Pe=M.indexOf(ot);Pe>=0&&(M[Pe]=null,E[Pe].disconnect(ot))}for(let Ae=0;Ae<le.added.length;Ae++){let ot=le.added[Ae],Pe=M.indexOf(ot);if(Pe===-1){for(let wt=0;wt<E.length;wt++)if(wt>=M.length){M.push(ot),Pe=wt;break}else if(M[wt]===null){M[wt]=ot,Pe=wt;break}if(Pe===-1)break}let gt=E[Pe];gt&&gt.connect(ot)}}let ee=new N,Se=new N;function X(le,Ae,ot){ee.setFromMatrixPosition(Ae.matrixWorld),Se.setFromMatrixPosition(ot.matrixWorld);let Pe=ee.distanceTo(Se),gt=Ae.projectionMatrix.elements,wt=ot.projectionMatrix.elements,Mt=gt[14]/(gt[10]-1),Ht=gt[14]/(gt[10]+1),ue=(gt[9]+1)/gt[5],be=(gt[9]-1)/gt[5],P=(gt[8]-1)/gt[0],dt=(wt[8]+1)/wt[0],ye=Mt*P,je=Mt*dt,De=Pe/(-P+dt),bt=De*-P;if(Ae.matrixWorld.decompose(le.position,le.quaternion,le.scale),le.translateX(bt),le.translateZ(De),le.matrixWorld.compose(le.position,le.quaternion,le.scale),le.matrixWorldInverse.copy(le.matrixWorld).invert(),gt[10]===-1)le.projectionMatrix.copy(Ae.projectionMatrix),le.projectionMatrixInverse.copy(Ae.projectionMatrixInverse);else{let Qe=Mt+De,R=Ht+De,S=ye-bt,Y=je+(Pe-bt),se=ue*Ht/R*Qe,ge=be*Ht/R*Qe;le.projectionMatrix.makePerspective(S,Y,se,ge,Qe,R),le.projectionMatrixInverse.copy(le.projectionMatrix).invert()}}function ce(le,Ae){Ae===null?le.matrixWorld.copy(le.matrix):le.matrixWorld.multiplyMatrices(Ae.matrixWorld,le.matrix),le.matrixWorldInverse.copy(le.matrixWorld).invert()}this.updateCamera=function(le){if(i===null)return;let Ae=le.near,ot=le.far;_.texture!==null&&(_.depthNear>0&&(Ae=_.depthNear),_.depthFar>0&&(ot=_.depthFar)),y.near=z.near=U.near=Ae,y.far=z.far=U.far=ot,(L!==y.near||ne!==y.far)&&(i.updateRenderState({depthNear:y.near,depthFar:y.far}),L=y.near,ne=y.far),U.layers.mask=le.layers.mask|2,z.layers.mask=le.layers.mask|4,y.layers.mask=U.layers.mask|z.layers.mask;let Pe=le.parent,gt=y.cameras;ce(y,Pe);for(let wt=0;wt<gt.length;wt++)ce(gt[wt],Pe);gt.length===2?X(y,U,z):y.projectionMatrix.copy(U.projectionMatrix),Ze(le,y,Pe)};function Ze(le,Ae,ot){ot===null?le.matrix.copy(Ae.matrixWorld):(le.matrix.copy(ot.matrixWorld),le.matrix.invert(),le.matrix.multiply(Ae.matrixWorld)),le.matrix.decompose(le.position,le.quaternion,le.scale),le.updateMatrixWorld(!0),le.projectionMatrix.copy(Ae.projectionMatrix),le.projectionMatrixInverse.copy(Ae.projectionMatrixInverse),le.isPerspectiveCamera&&(le.fov=ea*2*Math.atan(1/le.projectionMatrix.elements[5]),le.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(p===null&&d===null))return c},this.setFoveation=function(le){c=le,p!==null&&(p.fixedFoveation=le),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=le)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(y)};let me=null;function Lt(le,Ae){if(u=Ae.getViewerPose(l||o),m=Ae,u!==null){let ot=u.views;d!==null&&(e.setRenderTargetFramebuffer(C,d.framebuffer),e.setRenderTarget(C));let Pe=!1;ot.length!==y.cameras.length&&(y.cameras.length=0,Pe=!0);for(let wt=0;wt<ot.length;wt++){let Mt=ot[wt],Ht=null;if(d!==null)Ht=d.getViewport(Mt);else{let be=f.getViewSubImage(p,Mt);Ht=be.viewport,wt===0&&(e.setRenderTargetTextures(C,be.colorTexture,p.ignoreDepthValues?void 0:be.depthStencilTexture),e.setRenderTarget(C))}let ue=A[wt];ue===void 0&&(ue=new Xn,ue.layers.enable(wt),ue.viewport=new cn,A[wt]=ue),ue.matrix.fromArray(Mt.transform.matrix),ue.matrix.decompose(ue.position,ue.quaternion,ue.scale),ue.projectionMatrix.fromArray(Mt.projectionMatrix),ue.projectionMatrixInverse.copy(ue.projectionMatrix).invert(),ue.viewport.set(Ht.x,Ht.y,Ht.width,Ht.height),wt===0&&(y.matrix.copy(ue.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),Pe===!0&&y.cameras.push(ue)}let gt=i.enabledFeatures;if(gt&&gt.includes("depth-sensing")){let wt=f.getDepthInformation(ot[0]);wt&&wt.isValid&&wt.texture&&_.init(e,wt,i.renderState)}}for(let ot=0;ot<E.length;ot++){let Pe=M[ot],gt=E[ot];Pe!==null&&gt!==void 0&&gt.update(Pe,Ae,l||o)}me&&me(le,Ae),Ae.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Ae}),m=null}let kt=new jg;kt.setAnimationLoop(Lt),this.setAnimationLoop=function(le){me=le},this.dispose=function(){}}},eo=new ts,qS=new Ut;fh=class{constructor(e={}){let{canvas:t=ev(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:p=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let m=new Uint32Array(4),_=new Int32Array(4),h=null,g=null,C=[],E=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ln,this.toneMapping=Mr,this.toneMappingExposure=1;let M=this,k=!1,I=0,U=0,z=null,A=-1,y=null,L=new cn,ne=new cn,q=null,$=new he(0),fe=0,ee=t.width,Se=t.height,X=1,ce=null,Ze=null,me=new cn(0,0,ee,Se),Lt=new cn(0,0,ee,Se),kt=!1,le=new ac,Ae=!1,ot=!1,Pe=new Ut,gt=new Ut,wt=new N,Mt=new cn,Ht={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ue=!1;function be(){return z===null?X:1}let P=n;function dt(T,V){return t.getContext(T,V)}try{let T={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",de,!1),t.addEventListener("webglcontextrestored",Xe,!1),t.addEventListener("webglcontextcreationerror",We,!1),P===null){let V="webgl2";if(P=dt(V,T),P===null)throw dt(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let ye,je,De,bt,Qe,R,S,Y,se,ge,ae,rt,Fe,Ke,Vt,Te,et,Tt,Pt,tt,Yt,Nt,_n,H;function Ge(){ye=new u1(P),ye.init(),Nt=new GS(P,ye),je=new r1(P,ye,e,Nt),De=new kS(P,ye),je.reverseDepthBuffer&&p&&De.buffers.depth.setReversed(!0),bt=new p1(P),Qe=new AS,R=new VS(P,ye,De,Qe,je,Nt,bt),S=new a1(M),Y=new h1(M),se=new Mv(P),_n=new i1(P,se),ge=new f1(P,se,bt,_n),ae=new g1(P,ge,se,bt),Pt=new m1(P,je,R),Te=new o1(Qe),rt=new wS(M,S,Y,ye,je,_n,Te),Fe=new ZS(M,Qe),Ke=new CS,Vt=new US(ye),Tt=new n1(M,S,Y,De,ae,d,c),et=new BS(M,ae,je),H=new KS(P,bt,je,De),tt=new s1(P,ye,bt),Yt=new d1(P,ye,bt),bt.programs=rt.programs,M.capabilities=je,M.extensions=ye,M.properties=Qe,M.renderLists=Ke,M.shadowMap=et,M.state=De,M.info=bt}Ge();let ie=new wd(M,P);this.xr=ie,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let T=ye.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=ye.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(T){T!==void 0&&(X=T,this.setSize(ee,Se,!1))},this.getSize=function(T){return T.set(ee,Se)},this.setSize=function(T,V,K=!0){if(ie.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}ee=T,Se=V,t.width=Math.floor(T*X),t.height=Math.floor(V*X),K===!0&&(t.style.width=T+"px",t.style.height=V+"px"),this.setViewport(0,0,T,V)},this.getDrawingBufferSize=function(T){return T.set(ee*X,Se*X).floor()},this.setDrawingBufferSize=function(T,V,K){ee=T,Se=V,X=K,t.width=Math.floor(T*K),t.height=Math.floor(V*K),this.setViewport(0,0,T,V)},this.getCurrentViewport=function(T){return T.copy(L)},this.getViewport=function(T){return T.copy(me)},this.setViewport=function(T,V,K,J){T.isVector4?me.set(T.x,T.y,T.z,T.w):me.set(T,V,K,J),De.viewport(L.copy(me).multiplyScalar(X).round())},this.getScissor=function(T){return T.copy(Lt)},this.setScissor=function(T,V,K,J){T.isVector4?Lt.set(T.x,T.y,T.z,T.w):Lt.set(T,V,K,J),De.scissor(ne.copy(Lt).multiplyScalar(X).round())},this.getScissorTest=function(){return kt},this.setScissorTest=function(T){De.setScissorTest(kt=T)},this.setOpaqueSort=function(T){ce=T},this.setTransparentSort=function(T){Ze=T},this.getClearColor=function(T){return T.copy(Tt.getClearColor())},this.setClearColor=function(){Tt.setClearColor.apply(Tt,arguments)},this.getClearAlpha=function(){return Tt.getClearAlpha()},this.setClearAlpha=function(){Tt.setClearAlpha.apply(Tt,arguments)},this.clear=function(T=!0,V=!0,K=!0){let J=0;if(T){let G=!1;if(z!==null){let pe=z.texture.format;G=pe===op||pe===rp||pe===sp}if(G){let pe=z.texture.type,Be=pe===$s||pe===ro||pe===rc||pe===Jo||pe===tp||pe===np,st=Tt.getClearColor(),at=Tt.getClearAlpha(),St=st.r,It=st.g,ht=st.b;Be?(m[0]=St,m[1]=It,m[2]=ht,m[3]=at,P.clearBufferuiv(P.COLOR,0,m)):(_[0]=St,_[1]=It,_[2]=ht,_[3]=at,P.clearBufferiv(P.COLOR,0,_))}else J|=P.COLOR_BUFFER_BIT}V&&(J|=P.DEPTH_BUFFER_BIT),K&&(J|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",de,!1),t.removeEventListener("webglcontextrestored",Xe,!1),t.removeEventListener("webglcontextcreationerror",We,!1),Ke.dispose(),Vt.dispose(),Qe.dispose(),S.dispose(),Y.dispose(),ae.dispose(),_n.dispose(),H.dispose(),rt.dispose(),ie.dispose(),ie.removeEventListener("sessionstart",Gi),ie.removeEventListener("sessionend",Ac),Ns.stop()};function de(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),k=!0}function Xe(){console.log("THREE.WebGLRenderer: Context Restored."),k=!1;let T=bt.autoReset,V=et.enabled,K=et.autoUpdate,J=et.needsUpdate,G=et.type;Ge(),bt.autoReset=T,et.enabled=V,et.autoUpdate=K,et.needsUpdate=J,et.type=G}function We(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function At(T){let V=T.target;V.removeEventListener("dispose",At),wn(V)}function wn(T){Zn(T),Qe.remove(T)}function Zn(T){let V=Qe.get(T).programs;V!==void 0&&(V.forEach(function(K){rt.releaseProgram(K)}),T.isShaderMaterial&&rt.releaseShaderCache(T))}this.renderBufferDirect=function(T,V,K,J,G,pe){V===null&&(V=Ht);let Be=G.isMesh&&G.matrixWorld.determinant()<0,st=Nr(T,V,K,J,G);De.setMaterial(J,Be);let at=K.index,St=1;if(J.wireframe===!0){if(at=ge.getWireframeAttribute(K),at===void 0)return;St=2}let It=K.drawRange,ht=K.attributes.position,jt=It.start*St,rn=(It.start+It.count)*St;pe!==null&&(jt=Math.max(jt,pe.start*St),rn=Math.min(rn,(pe.start+pe.count)*St)),at!==null?(jt=Math.max(jt,0),rn=Math.min(rn,at.count)):ht!=null&&(jt=Math.max(jt,0),rn=Math.min(rn,ht.count));let ln=rn-jt;if(ln<0||ln===1/0)return;_n.setup(G,J,st,K,at);let Hn,tn=tt;if(at!==null&&(Hn=se.get(at),tn=Yt,tn.setIndex(Hn)),G.isMesh)J.wireframe===!0?(De.setLineWidth(J.wireframeLinewidth*be()),tn.setMode(P.LINES)):tn.setMode(P.TRIANGLES);else if(G.isLine){let pt=J.linewidth;pt===void 0&&(pt=1),De.setLineWidth(pt*be()),G.isLineSegments?tn.setMode(P.LINES):G.isLineLoop?tn.setMode(P.LINE_LOOP):tn.setMode(P.LINE_STRIP)}else G.isPoints?tn.setMode(P.POINTS):G.isSprite&&tn.setMode(P.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)tn.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(ye.get("WEBGL_multi_draw"))tn.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let pt=G._multiDrawStarts,_i=G._multiDrawCounts,Gt=G._multiDrawCount,On=at?se.get(at).bytesPerElement:1,as=Qe.get(J).currentProgram.getUniforms();for(let Nn=0;Nn<Gt;Nn++)as.setValue(P,"_gl_DrawID",Nn),tn.render(pt[Nn]/On,_i[Nn])}else if(G.isInstancedMesh)tn.renderInstances(jt,ln,G.count);else if(K.isInstancedBufferGeometry){let pt=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,_i=Math.min(K.instanceCount,pt);tn.renderInstances(jt,ln,_i)}else tn.render(jt,ln)};function sn(T,V,K){T.transparent===!0&&T.side===di&&T.forceSinglePass===!1?(T.side=ii,T.needsUpdate=!0,uo(T,V,K),T.side=Qi,T.needsUpdate=!0,uo(T,V,K),T.side=di):uo(T,V,K)}this.compile=function(T,V,K=null){K===null&&(K=T),g=Vt.get(K),g.init(V),E.push(g),K.traverseVisible(function(G){G.isLight&&G.layers.test(V.layers)&&(g.pushLight(G),G.castShadow&&g.pushShadow(G))}),T!==K&&T.traverseVisible(function(G){G.isLight&&G.layers.test(V.layers)&&(g.pushLight(G),G.castShadow&&g.pushShadow(G))}),g.setupLights();let J=new Set;return T.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let pe=G.material;if(pe)if(Array.isArray(pe))for(let Be=0;Be<pe.length;Be++){let st=pe[Be];sn(st,K,G),J.add(st)}else sn(pe,K,G),J.add(pe)}),E.pop(),g=null,J},this.compileAsync=function(T,V,K=null){let J=this.compile(T,V,K);return new Promise(G=>{function pe(){if(J.forEach(function(Be){Qe.get(Be).currentProgram.isReady()&&J.delete(Be)}),J.size===0){G(T);return}setTimeout(pe,10)}ye.get("KHR_parallel_shader_compile")!==null?pe():setTimeout(pe,10)})};let Ci=null;function si(T){Ci&&Ci(T)}function Gi(){Ns.stop()}function Ac(){Ns.start()}let Ns=new jg;Ns.setAnimationLoop(si),typeof self!="undefined"&&Ns.setContext(self),this.setAnimationLoop=function(T){Ci=T,ie.setAnimationLoop(T),T===null?Ns.stop():Ns.start()},ie.addEventListener("sessionstart",Gi),ie.addEventListener("sessionend",Ac),this.render=function(T,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(k===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),ie.enabled===!0&&ie.isPresenting===!0&&(ie.cameraAutoUpdate===!0&&ie.updateCamera(V),V=ie.getCamera()),T.isScene===!0&&T.onBeforeRender(M,T,V,z),g=Vt.get(T,E.length),g.init(V),E.push(g),gt.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),le.setFromProjectionMatrix(gt),ot=this.localClippingEnabled,Ae=Te.init(this.clippingPlanes,ot),h=Ke.get(T,C.length),h.init(),C.push(h),ie.enabled===!0&&ie.isPresenting===!0){let pe=M.xr.getDepthSensingMesh();pe!==null&&vn(pe,V,-1/0,M.sortObjects)}vn(T,V,0,M.sortObjects),h.finish(),M.sortObjects===!0&&h.sort(ce,Ze),ue=ie.enabled===!1||ie.isPresenting===!1||ie.hasDepthSensing()===!1,ue&&Tt.addToRenderList(h,T),this.info.render.frame++,Ae===!0&&Te.beginShadows();let K=g.state.shadowsArray;et.render(K,T,V),Ae===!0&&Te.endShadows(),this.info.autoReset===!0&&this.info.reset();let J=h.opaque,G=h.transmissive;if(g.setupLights(),V.isArrayCamera){let pe=V.cameras;if(G.length>0)for(let Be=0,st=pe.length;Be<st;Be++){let at=pe[Be];ri(J,G,T,at)}ue&&Tt.render(T);for(let Be=0,st=pe.length;Be<st;Be++){let at=pe[Be];Un(h,T,at,at.viewport)}}else G.length>0&&ri(J,G,T,V),ue&&Tt.render(T),Un(h,T,V);z!==null&&(R.updateMultisampleRenderTarget(z),R.updateRenderTargetMipmap(z)),T.isScene===!0&&T.onAfterRender(M,T,V),_n.resetDefaultState(),A=-1,y=null,E.pop(),E.length>0?(g=E[E.length-1],Ae===!0&&Te.setGlobalState(M.clippingPlanes,g.state.camera)):g=null,C.pop(),C.length>0?h=C[C.length-1]:h=null};function vn(T,V,K,J){if(T.visible===!1)return;if(T.layers.test(V.layers)){if(T.isGroup)K=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(V);else if(T.isLight)g.pushLight(T),T.castShadow&&g.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||le.intersectsSprite(T)){J&&Mt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(gt);let Be=ae.update(T),st=T.material;st.visible&&h.push(T,Be,st,K,Mt.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||le.intersectsObject(T))){let Be=ae.update(T),st=T.material;if(J&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Mt.copy(T.boundingSphere.center)):(Be.boundingSphere===null&&Be.computeBoundingSphere(),Mt.copy(Be.boundingSphere.center)),Mt.applyMatrix4(T.matrixWorld).applyMatrix4(gt)),Array.isArray(st)){let at=Be.groups;for(let St=0,It=at.length;St<It;St++){let ht=at[St],jt=st[ht.materialIndex];jt&&jt.visible&&h.push(T,Be,jt,K,Mt.z,ht)}}else st.visible&&h.push(T,Be,st,K,Mt.z,null)}}let pe=T.children;for(let Be=0,st=pe.length;Be<st;Be++)vn(pe[Be],V,K,J)}function Un(T,V,K,J){let G=T.opaque,pe=T.transmissive,Be=T.transparent;g.setupLightsView(K),Ae===!0&&Te.setGlobalState(M.clippingPlanes,K),J&&De.viewport(L.copy(J)),G.length>0&&oi(G,V,K),pe.length>0&&oi(pe,V,K),Be.length>0&&oi(Be,V,K),De.buffers.depth.setTest(!0),De.buffers.depth.setMask(!0),De.buffers.color.setMask(!0),De.setPolygonOffset(!1)}function ri(T,V,K,J){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[J.id]===void 0&&(g.state.transmissionRenderTarget[J.id]=new Si(1,1,{generateMipmaps:!0,type:ye.has("EXT_color_buffer_half_float")||ye.has("EXT_color_buffer_float")?ys:$s,minFilter:wi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Wt.workingColorSpace}));let pe=g.state.transmissionRenderTarget[J.id],Be=J.viewport||L;pe.setSize(Be.z,Be.w);let st=M.getRenderTarget();M.setRenderTarget(pe),M.getClearColor($),fe=M.getClearAlpha(),fe<1&&M.setClearColor(16777215,.5),M.clear(),ue&&Tt.render(K);let at=M.toneMapping;M.toneMapping=Mr;let St=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),g.setupLightsView(J),Ae===!0&&Te.setGlobalState(M.clippingPlanes,J),oi(T,K,J),R.updateMultisampleRenderTarget(pe),R.updateRenderTargetMipmap(pe),ye.has("WEBGL_multisampled_render_to_texture")===!1){let It=!1;for(let ht=0,jt=V.length;ht<jt;ht++){let rn=V[ht],ln=rn.object,Hn=rn.geometry,tn=rn.material,pt=rn.group;if(tn.side===di&&ln.layers.test(J.layers)){let _i=tn.side;tn.side=ii,tn.needsUpdate=!0,Lr(ln,K,J,Hn,tn,pt),tn.side=_i,tn.needsUpdate=!0,It=!0}}It===!0&&(R.updateMultisampleRenderTarget(pe),R.updateRenderTargetMipmap(pe))}M.setRenderTarget(st),M.setClearColor($,fe),St!==void 0&&(J.viewport=St),M.toneMapping=at}function oi(T,V,K){let J=V.isScene===!0?V.overrideMaterial:null;for(let G=0,pe=T.length;G<pe;G++){let Be=T[G],st=Be.object,at=Be.geometry,St=J===null?Be.material:J,It=Be.group;st.layers.test(K.layers)&&Lr(st,V,K,at,St,It)}}function Lr(T,V,K,J,G,pe){T.onBeforeRender(M,V,K,J,G,pe),T.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),G.onBeforeRender(M,V,K,J,T,pe),G.transparent===!0&&G.side===di&&G.forceSinglePass===!1?(G.side=ii,G.needsUpdate=!0,M.renderBufferDirect(K,V,J,G,T,pe),G.side=Qi,G.needsUpdate=!0,M.renderBufferDirect(K,V,J,G,T,pe),G.side=di):M.renderBufferDirect(K,V,J,G,T,pe),T.onAfterRender(M,V,K,J,G,pe)}function uo(T,V,K){V.isScene!==!0&&(V=Ht);let J=Qe.get(T),G=g.state.lights,pe=g.state.shadowsArray,Be=G.state.version,st=rt.getParameters(T,G.state,pe,V,K),at=rt.getProgramCacheKey(st),St=J.programs;J.environment=T.isMeshStandardMaterial?V.environment:null,J.fog=V.fog,J.envMap=(T.isMeshStandardMaterial?Y:S).get(T.envMap||J.environment),J.envMapRotation=J.environment!==null&&T.envMap===null?V.environmentRotation:T.envMapRotation,St===void 0&&(T.addEventListener("dispose",At),St=new Map,J.programs=St);let It=St.get(at);if(It!==void 0){if(J.currentProgram===It&&J.lightsStateVersion===Be)return os(T,st),It}else st.uniforms=rt.getUniforms(T),T.onBeforeCompile(st,M),It=rt.acquireProgram(st,at),St.set(at,It),J.uniforms=st.uniforms;let ht=J.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(ht.clippingPlanes=Te.uniform),os(T,st),J.needsLights=Fr(T),J.lightsStateVersion=Be,J.needsLights&&(ht.ambientLightColor.value=G.state.ambient,ht.lightProbe.value=G.state.probe,ht.directionalLights.value=G.state.directional,ht.directionalLightShadows.value=G.state.directionalShadow,ht.spotLights.value=G.state.spot,ht.spotLightShadows.value=G.state.spotShadow,ht.rectAreaLights.value=G.state.rectArea,ht.ltc_1.value=G.state.rectAreaLTC1,ht.ltc_2.value=G.state.rectAreaLTC2,ht.pointLights.value=G.state.point,ht.pointLightShadows.value=G.state.pointShadow,ht.hemisphereLights.value=G.state.hemi,ht.directionalShadowMap.value=G.state.directionalShadowMap,ht.directionalShadowMatrix.value=G.state.directionalShadowMatrix,ht.spotShadowMap.value=G.state.spotShadowMap,ht.spotLightMatrix.value=G.state.spotLightMatrix,ht.spotLightMap.value=G.state.spotLightMap,ht.pointShadowMap.value=G.state.pointShadowMap,ht.pointShadowMatrix.value=G.state.pointShadowMatrix),J.currentProgram=It,J.uniformsList=null,It}function Dr(T){if(T.uniformsList===null){let V=T.currentProgram.getUniforms();T.uniformsList=Yo.seqWithValue(V.seq,T.uniforms)}return T.uniformsList}function os(T,V){let K=Qe.get(T);K.outputColorSpace=V.outputColorSpace,K.batching=V.batching,K.batchingColor=V.batchingColor,K.instancing=V.instancing,K.instancingColor=V.instancingColor,K.instancingMorph=V.instancingMorph,K.skinning=V.skinning,K.morphTargets=V.morphTargets,K.morphNormals=V.morphNormals,K.morphColors=V.morphColors,K.morphTargetsCount=V.morphTargetsCount,K.numClippingPlanes=V.numClippingPlanes,K.numIntersection=V.numClipIntersection,K.vertexAlphas=V.vertexAlphas,K.vertexTangents=V.vertexTangents,K.toneMapping=V.toneMapping}function Nr(T,V,K,J,G){V.isScene!==!0&&(V=Ht),R.resetTextureUnits();let pe=V.fog,Be=J.isMeshStandardMaterial?V.environment:null,st=z===null?M.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:xi,at=(J.isMeshStandardMaterial?Y:S).get(J.envMap||Be),St=J.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,It=!!K.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),ht=!!K.morphAttributes.position,jt=!!K.morphAttributes.normal,rn=!!K.morphAttributes.color,ln=Mr;J.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(ln=M.toneMapping);let Hn=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,tn=Hn!==void 0?Hn.length:0,pt=Qe.get(J),_i=g.state.lights;if(Ae===!0&&(ot===!0||T!==y)){let Dt=T===y&&J.id===A;Te.setState(J,T,Dt)}let Gt=!1;J.version===pt.__version?(pt.needsLights&&pt.lightsStateVersion!==_i.state.version||pt.outputColorSpace!==st||G.isBatchedMesh&&pt.batching===!1||!G.isBatchedMesh&&pt.batching===!0||G.isBatchedMesh&&pt.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&pt.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&pt.instancing===!1||!G.isInstancedMesh&&pt.instancing===!0||G.isSkinnedMesh&&pt.skinning===!1||!G.isSkinnedMesh&&pt.skinning===!0||G.isInstancedMesh&&pt.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&pt.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&pt.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&pt.instancingMorph===!1&&G.morphTexture!==null||pt.envMap!==at||J.fog===!0&&pt.fog!==pe||pt.numClippingPlanes!==void 0&&(pt.numClippingPlanes!==Te.numPlanes||pt.numIntersection!==Te.numIntersection)||pt.vertexAlphas!==St||pt.vertexTangents!==It||pt.morphTargets!==ht||pt.morphNormals!==jt||pt.morphColors!==rn||pt.toneMapping!==ln||pt.morphTargetsCount!==tn)&&(Gt=!0):(Gt=!0,pt.__version=J.version);let On=pt.currentProgram;Gt===!0&&(On=uo(J,V,G));let as=!1,Nn=!1,Pi=!1,hn=On.getUniforms(),Ei=pt.uniforms;if(De.useProgram(On.program)&&(as=!0,Nn=!0,Pi=!0),J.id!==A&&(A=J.id,Nn=!0),as||y!==T){De.buffers.depth.getReversed()?(Pe.copy(T.projectionMatrix),nv(Pe),iv(Pe),hn.setValue(P,"projectionMatrix",Pe)):hn.setValue(P,"projectionMatrix",T.projectionMatrix),hn.setValue(P,"viewMatrix",T.matrixWorldInverse);let dn=hn.map.cameraPosition;dn!==void 0&&dn.setValue(P,wt.setFromMatrixPosition(T.matrixWorld)),je.logarithmicDepthBuffer&&hn.setValue(P,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&hn.setValue(P,"isOrthographic",T.isOrthographicCamera===!0),y!==T&&(y=T,Nn=!0,Pi=!0)}if(G.isSkinnedMesh){hn.setOptional(P,G,"bindMatrix"),hn.setOptional(P,G,"bindMatrixInverse");let Dt=G.skeleton;Dt&&(Dt.boneTexture===null&&Dt.computeBoneTexture(),hn.setValue(P,"boneTexture",Dt.boneTexture,R))}G.isBatchedMesh&&(hn.setOptional(P,G,"batchingTexture"),hn.setValue(P,"batchingTexture",G._matricesTexture,R),hn.setOptional(P,G,"batchingIdTexture"),hn.setValue(P,"batchingIdTexture",G._indirectTexture,R),hn.setOptional(P,G,"batchingColorTexture"),G._colorsTexture!==null&&hn.setValue(P,"batchingColorTexture",G._colorsTexture,R));let or=K.morphAttributes;if((or.position!==void 0||or.normal!==void 0||or.color!==void 0)&&Pt.update(G,K,On),(Nn||pt.receiveShadow!==G.receiveShadow)&&(pt.receiveShadow=G.receiveShadow,hn.setValue(P,"receiveShadow",G.receiveShadow)),J.isMeshGouraudMaterial&&J.envMap!==null&&(Ei.envMap.value=at,Ei.flipEnvMap.value=at.isCubeTexture&&at.isRenderTargetTexture===!1?-1:1),J.isMeshStandardMaterial&&J.envMap===null&&V.environment!==null&&(Ei.envMapIntensity.value=V.environmentIntensity),Nn&&(hn.setValue(P,"toneMappingExposure",M.toneMappingExposure),pt.needsLights&&Ur(Ei,Pi),pe&&J.fog===!0&&Fe.refreshFogUniforms(Ei,pe),Fe.refreshMaterialUniforms(Ei,J,X,Se,g.state.transmissionRenderTarget[T.id]),Yo.upload(P,Dr(pt),Ei,R)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(Yo.upload(P,Dr(pt),Ei,R),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&hn.setValue(P,"center",G.center),hn.setValue(P,"modelViewMatrix",G.modelViewMatrix),hn.setValue(P,"normalMatrix",G.normalMatrix),hn.setValue(P,"modelMatrix",G.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){let Dt=J.uniformsGroups;for(let dn=0,ti=Dt.length;dn<ti;dn++){let An=Dt[dn];H.update(An,On),H.bind(An,On)}}return On}function Ur(T,V){T.ambientLightColor.needsUpdate=V,T.lightProbe.needsUpdate=V,T.directionalLights.needsUpdate=V,T.directionalLightShadows.needsUpdate=V,T.pointLights.needsUpdate=V,T.pointLightShadows.needsUpdate=V,T.spotLights.needsUpdate=V,T.spotLightShadows.needsUpdate=V,T.rectAreaLights.needsUpdate=V,T.hemisphereLights.needsUpdate=V}function Fr(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(T,V,K){Qe.get(T.texture).__webglTexture=V,Qe.get(T.depthTexture).__webglTexture=K;let J=Qe.get(T);J.__hasExternalTextures=!0,J.__autoAllocateDepthBuffer=K===void 0,J.__autoAllocateDepthBuffer||ye.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),J.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,V){let K=Qe.get(T);K.__webglFramebuffer=V,K.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(T,V=0,K=0){z=T,I=V,U=K;let J=!0,G=null,pe=!1,Be=!1;if(T){let at=Qe.get(T);if(at.__useDefaultFramebuffer!==void 0)De.bindFramebuffer(P.FRAMEBUFFER,null),J=!1;else if(at.__webglFramebuffer===void 0)R.setupRenderTarget(T);else if(at.__hasExternalTextures)R.rebindTextures(T,Qe.get(T.texture).__webglTexture,Qe.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let ht=T.depthTexture;if(at.__boundDepthTexture!==ht){if(ht!==null&&Qe.has(ht)&&(T.width!==ht.image.width||T.height!==ht.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(T)}}let St=T.texture;(St.isData3DTexture||St.isDataArrayTexture||St.isCompressedArrayTexture)&&(Be=!0);let It=Qe.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(It[V])?G=It[V][K]:G=It[V],pe=!0):T.samples>0&&R.useMultisampledRTT(T)===!1?G=Qe.get(T).__webglMultisampledFramebuffer:Array.isArray(It)?G=It[K]:G=It,L.copy(T.viewport),ne.copy(T.scissor),q=T.scissorTest}else L.copy(me).multiplyScalar(X).floor(),ne.copy(Lt).multiplyScalar(X).floor(),q=kt;if(De.bindFramebuffer(P.FRAMEBUFFER,G)&&J&&De.drawBuffers(T,G),De.viewport(L),De.scissor(ne),De.setScissorTest(q),pe){let at=Qe.get(T.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+V,at.__webglTexture,K)}else if(Be){let at=Qe.get(T.texture),St=V||0;P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,at.__webglTexture,K||0,St)}A=-1},this.readRenderTargetPixels=function(T,V,K,J,G,pe,Be){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let st=Qe.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Be!==void 0&&(st=st[Be]),st){De.bindFramebuffer(P.FRAMEBUFFER,st);try{let at=T.texture,St=at.format,It=at.type;if(!je.textureFormatReadable(St)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!je.textureTypeReadable(It)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=T.width-J&&K>=0&&K<=T.height-G&&P.readPixels(V,K,J,G,Nt.convert(St),Nt.convert(It),pe)}finally{let at=z!==null?Qe.get(z).__webglFramebuffer:null;De.bindFramebuffer(P.FRAMEBUFFER,at)}}},this.readRenderTargetPixelsAsync=async function(T,V,K,J,G,pe,Be){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let st=Qe.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Be!==void 0&&(st=st[Be]),st){let at=T.texture,St=at.format,It=at.type;if(!je.textureFormatReadable(St))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!je.textureTypeReadable(It))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(V>=0&&V<=T.width-J&&K>=0&&K<=T.height-G){De.bindFramebuffer(P.FRAMEBUFFER,st);let ht=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,ht),P.bufferData(P.PIXEL_PACK_BUFFER,pe.byteLength,P.STREAM_READ),P.readPixels(V,K,J,G,Nt.convert(St),Nt.convert(It),0);let jt=z!==null?Qe.get(z).__webglFramebuffer:null;De.bindFramebuffer(P.FRAMEBUFFER,jt);let rn=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await tv(P,rn,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,ht),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,pe),P.deleteBuffer(ht),P.deleteSync(rn),pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,V=null,K=0){T.isTexture!==!0&&(Ka("WebGLRenderer: copyFramebufferToTexture function signature has changed."),V=arguments[0]||null,T=arguments[1]);let J=Math.pow(2,-K),G=Math.floor(T.image.width*J),pe=Math.floor(T.image.height*J),Be=V!==null?V.x:0,st=V!==null?V.y:0;R.setTexture2D(T,0),P.copyTexSubImage2D(P.TEXTURE_2D,K,0,0,Be,st,G,pe),De.unbindTexture()},this.copyTextureToTexture=function(T,V,K=null,J=null,G=0){T.isTexture!==!0&&(Ka("WebGLRenderer: copyTextureToTexture function signature has changed."),J=arguments[0]||null,T=arguments[1],V=arguments[2],G=arguments[3]||0,K=null);let pe,Be,st,at,St,It,ht,jt,rn,ln=T.isCompressedTexture?T.mipmaps[G]:T.image;K!==null?(pe=K.max.x-K.min.x,Be=K.max.y-K.min.y,st=K.isBox3?K.max.z-K.min.z:1,at=K.min.x,St=K.min.y,It=K.isBox3?K.min.z:0):(pe=ln.width,Be=ln.height,st=ln.depth||1,at=0,St=0,It=0),J!==null?(ht=J.x,jt=J.y,rn=J.z):(ht=0,jt=0,rn=0);let Hn=Nt.convert(V.format),tn=Nt.convert(V.type),pt;V.isData3DTexture?(R.setTexture3D(V,0),pt=P.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(R.setTexture2DArray(V,0),pt=P.TEXTURE_2D_ARRAY):(R.setTexture2D(V,0),pt=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,V.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,V.unpackAlignment);let _i=P.getParameter(P.UNPACK_ROW_LENGTH),Gt=P.getParameter(P.UNPACK_IMAGE_HEIGHT),On=P.getParameter(P.UNPACK_SKIP_PIXELS),as=P.getParameter(P.UNPACK_SKIP_ROWS),Nn=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,ln.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,ln.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,at),P.pixelStorei(P.UNPACK_SKIP_ROWS,St),P.pixelStorei(P.UNPACK_SKIP_IMAGES,It);let Pi=T.isDataArrayTexture||T.isData3DTexture,hn=V.isDataArrayTexture||V.isData3DTexture;if(T.isRenderTargetTexture||T.isDepthTexture){let Ei=Qe.get(T),or=Qe.get(V),Dt=Qe.get(Ei.__renderTarget),dn=Qe.get(or.__renderTarget);De.bindFramebuffer(P.READ_FRAMEBUFFER,Dt.__webglFramebuffer),De.bindFramebuffer(P.DRAW_FRAMEBUFFER,dn.__webglFramebuffer);for(let ti=0;ti<st;ti++)Pi&&P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Qe.get(T).__webglTexture,G,It+ti),T.isDepthTexture?(hn&&P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Qe.get(V).__webglTexture,G,rn+ti),P.blitFramebuffer(at,St,pe,Be,ht,jt,pe,Be,P.DEPTH_BUFFER_BIT,P.NEAREST)):hn?P.copyTexSubImage3D(pt,G,ht,jt,rn+ti,at,St,pe,Be):P.copyTexSubImage2D(pt,G,ht,jt,rn+ti,at,St,pe,Be);De.bindFramebuffer(P.READ_FRAMEBUFFER,null),De.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else hn?T.isDataTexture||T.isData3DTexture?P.texSubImage3D(pt,G,ht,jt,rn,pe,Be,st,Hn,tn,ln.data):V.isCompressedArrayTexture?P.compressedTexSubImage3D(pt,G,ht,jt,rn,pe,Be,st,Hn,ln.data):P.texSubImage3D(pt,G,ht,jt,rn,pe,Be,st,Hn,tn,ln):T.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,G,ht,jt,pe,Be,Hn,tn,ln.data):T.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,G,ht,jt,ln.width,ln.height,Hn,ln.data):P.texSubImage2D(P.TEXTURE_2D,G,ht,jt,pe,Be,Hn,tn,ln);P.pixelStorei(P.UNPACK_ROW_LENGTH,_i),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Gt),P.pixelStorei(P.UNPACK_SKIP_PIXELS,On),P.pixelStorei(P.UNPACK_SKIP_ROWS,as),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Nn),G===0&&V.generateMipmaps&&P.generateMipmap(pt),De.unbindTexture()},this.copyTextureToTexture3D=function(T,V,K=null,J=null,G=0){return T.isTexture!==!0&&(Ka("WebGLRenderer: copyTextureToTexture3D function signature has changed."),K=arguments[0]||null,J=arguments[1]||null,T=arguments[2],V=arguments[3],G=arguments[4]||0),Ka('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,V,K,J,G)},this.initRenderTarget=function(T){Qe.get(T).__webglFramebuffer===void 0&&R.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?R.setTextureCube(T,0):T.isData3DTexture?R.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?R.setTexture2DArray(T,0):R.setTexture2D(T,0),De.unbindTexture()},this.resetState=function(){I=0,U=0,z=null,De.reset(),_n.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ks}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=Wt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Wt._getUnpackColorSpace()}},cc=class extends En{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ts,this.environmentIntensity=1,this.environmentRotation=new ts,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},lc=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=hd,this.updateRanges=[],this.version=0,this.uuid=ji()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ji()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ji()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},yi=new N,hc=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)yi.fromBufferAttribute(this,t),yi.applyMatrix4(e),this.setXYZ(t,yi.x,yi.y,yi.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)yi.fromBufferAttribute(this,t),yi.applyNormalMatrix(e),this.setXYZ(t,yi.x,yi.y,yi.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)yi.fromBufferAttribute(this,t),yi.transformDirection(e),this.setXYZ(t,yi.x,yi.y,yi.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=gs(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=gn(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=gn(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=gn(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=gn(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=gn(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=gs(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=gs(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=gs(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=gs(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=gn(t,this.array),n=gn(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=gn(t,this.array),n=gn(n,this.array),i=gn(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=gn(t,this.array),n=gn(n,this.array),i=gn(i,this.array),r=gn(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new Xt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},ug=new N,fg=new cn,dg=new cn,JS=new N,pg=new Ut,Vl=new N,vf=new zi,mg=new Ut,yf=new ta,dh=class extends zt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=p0,this.bindMatrix=new Ut,this.bindMatrixInverse=new Ut,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new es),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Vl),this.boundingBox.expandByPoint(Vl)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new zi),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Vl),this.boundingSphere.expandByPoint(Vl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),vf.copy(this.boundingSphere),vf.applyMatrix4(i),e.ray.intersectsSphere(vf)!==!1&&(mg.copy(i).invert(),yf.copy(e.ray).applyMatrix4(mg),!(this.boundingBox!==null&&yf.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,yf)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new cn,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===p0?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===w_?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;fg.fromBufferAttribute(i.attributes.skinIndex,e),dg.fromBufferAttribute(i.attributes.skinWeight,e),ug.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=dg.getComponent(r);if(o!==0){let a=fg.getComponent(r);pg.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(JS.copy(ug).applyMatrix4(pg),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},uc=class extends En{constructor(){super(),this.isBone=!0,this.type="Bone"}},ph=class extends kn{constructor(e=null,t=1,n=1,i,r,o,a,c,l=pi,u=pi,f,p){super(null,o,a,c,l,u,i,r,f,p),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},gg=new Ut,$S=new Ut,mh=class s{constructor(e=[],t=[]){this.uuid=ji(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Ut)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ut;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:$S;gg.multiplyMatrices(a,t[r]),gg.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new ph(t,e,e,$i,_s);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new uc),this.bones.push(o),this.boneInverses.push(new Ut().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let o=t[i];e.bones.push(o.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},oo=class extends Xt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},zo=new Ut,xg=new Ut,Gl=[],_g=new es,jS=new Ut,Xa=new zt,Ya=new zi,Hi=class extends zt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new oo(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,jS)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new es),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,zo),_g.copy(e.boundingBox).applyMatrix4(zo),this.boundingBox.union(_g)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new zi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,zo),Ya.copy(e.boundingSphere).applyMatrix4(zo),this.boundingSphere.union(Ya)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Xa.geometry=this.geometry,Xa.material=this.material,Xa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ya.copy(this.boundingSphere),Ya.applyMatrix4(n),e.ray.intersectsSphere(Ya)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,zo),xg.multiplyMatrices(n,zo),Xa.matrixWorld=xg,Xa.raycast(e,Gl);for(let o=0,a=Gl.length;o<a;o++){let c=Gl[o];c.instanceId=r,c.object=this,t.push(c)}Gl.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new oo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new ph(new Float32Array(i*this.count),i,this.count,ip,_s));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=i*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}},fc=class extends ki{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new he(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},gh=new N,xh=new N,vg=new Ut,qa=new ta,Wl=new zi,Mf=new N,yg=new N,sa=class extends En{constructor(e=new Cn,t=new fc){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)gh.fromBufferAttribute(t,i-1),xh.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=gh.distanceTo(xh);e.setAttribute("lineDistance",new fn(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Wl.copy(n.boundingSphere),Wl.applyMatrix4(i),Wl.radius+=r,e.ray.intersectsSphere(Wl)===!1)return;vg.copy(i).invert(),qa.copy(e.ray).applyMatrix4(vg);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=n.index,p=n.attributes.position;if(u!==null){let d=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let _=d,h=m-1;_<h;_+=l){let g=u.getX(_),C=u.getX(_+1),E=Xl(this,e,qa,c,g,C);E&&t.push(E)}if(this.isLineLoop){let _=u.getX(m-1),h=u.getX(d),g=Xl(this,e,qa,c,_,h);g&&t.push(g)}}else{let d=Math.max(0,o.start),m=Math.min(p.count,o.start+o.count);for(let _=d,h=m-1;_<h;_+=l){let g=Xl(this,e,qa,c,_,_+1);g&&t.push(g)}if(this.isLineLoop){let _=Xl(this,e,qa,c,m-1,d);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};Mg=new N,Sg=new N,_h=class extends sa{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)Mg.fromBufferAttribute(t,i),Sg.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Mg.distanceTo(Sg);e.setAttribute("lineDistance",new fn(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},vh=class extends sa{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},dc=class extends ki{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new he(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},bg=new Ut,Ad=new ta,Yl=new zi,ql=new N,Tr=class extends En{constructor(e=new Cn,t=new dc){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Yl.copy(n.boundingSphere),Yl.applyMatrix4(i),Yl.radius+=r,e.ray.intersectsSphere(Yl)===!1)return;bg.copy(i).invert(),Ad.copy(e.ray).applyMatrix4(bg);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,f=n.attributes.position;if(l!==null){let p=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let m=p,_=d;m<_;m++){let h=l.getX(m);ql.fromBufferAttribute(f,h),Tg(ql,h,c,i,e,t,this)}}else{let p=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let m=p,_=d;m<_;m++)ql.fromBufferAttribute(f,m),Tg(ql,m,c,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};ra=class extends kn{constructor(e,t,n,i,r,o,a,c,l){super(e,t,n,i,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},ns=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),i=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-o,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===o)return i/(r-1);let u=n[i],p=n[i+1]-u,d=(o-u)/p;return(i+d)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),c=t||(o.isVector2?new Me:new N);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new N,i=[],r=[],o=[],a=new N,c=new Ut;for(let d=0;d<=e;d++){let m=d/e;i[d]=this.getTangentAt(m,new N)}r[0]=new N,o[0]=new N;let l=Number.MAX_VALUE,u=Math.abs(i[0].x),f=Math.abs(i[0].y),p=Math.abs(i[0].z);u<=l&&(l=u,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),p<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(i[d-1],i[d]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(Qn(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,m))}o[d].crossVectors(i[d],r[d])}if(t===!0){let d=Math.acos(Qn(r[0].dot(r[e]),-1,1));d/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let m=1;m<=e;m++)r[m].applyMatrix4(c.makeRotationAxis(i[m],d*m)),o[m].crossVectors(i[m],r[m])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},pc=class extends ns{constructor(e=0,t=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new Me){let n=t,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),p=c-this.aX,d=l-this.aY;c=p*u-d*f+this.aX,l=p*f+d*u+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Rd=class extends pc{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};Zl=new N,Sf=new lp,bf=new lp,Tf=new lp,Cd=class extends ns{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new N){let n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=i[(a-1)%r]:(Zl.subVectors(i[0],i[1]).add(i[0]),l=Zl);let f=i[a%r],p=i[(a+1)%r];if(this.closed||a+2<r?u=i[(a+2)%r]:(Zl.subVectors(i[r-1],i[r-2]).add(i[r-1]),u=Zl),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(f),d),_=Math.pow(f.distanceToSquared(p),d),h=Math.pow(p.distanceToSquared(u),d);_<1e-4&&(_=1),m<1e-4&&(m=_),h<1e-4&&(h=_),Sf.initNonuniformCatmullRom(l.x,f.x,p.x,u.x,m,_,h),bf.initNonuniformCatmullRom(l.y,f.y,p.y,u.y,m,_,h),Tf.initNonuniformCatmullRom(l.z,f.z,p.z,u.z,m,_,h)}else this.curveType==="catmullrom"&&(Sf.initCatmullRom(l.x,f.x,p.x,u.x,this.tension),bf.initCatmullRom(l.y,f.y,p.y,u.y,this.tension),Tf.initCatmullRom(l.z,f.z,p.z,u.z,this.tension));return n.set(Sf.calc(c),bf.calc(c),Tf.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new N().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};yh=class extends ns{constructor(e=new Me,t=new Me,n=new Me,i=new Me){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new Me){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(nc(e,i.x,r.x,o.x,a.x),nc(e,i.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Pd=class extends ns{constructor(e=new N,t=new N,n=new N,i=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new N){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(nc(e,i.x,r.x,o.x,a.x),nc(e,i.y,r.y,o.y,a.y),nc(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Mh=class extends ns{constructor(e=new Me,t=new Me){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Me){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Me){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Id=class extends ns{constructor(e=new N,t=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new N){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new N){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Sh=class extends ns{constructor(e=new Me,t=new Me,n=new Me){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Me){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(tc(e,i.x,r.x,o.x),tc(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ld=class extends ns{constructor(e=new N,t=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new N){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(tc(e,i.x,r.x,o.x),tc(e,i.y,r.y,o.y),tc(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},bh=class extends ns{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Me){let n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),a=r-o,c=i[o===0?o:o-1],l=i[o],u=i[o>i.length-2?i.length-1:o+1],f=i[o>i.length-3?i.length-1:o+2];return n.set(Eg(a,c.x,l.x,u.x,f.x),Eg(a,c.y,l.y,u.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new Me().fromArray(i))}return this}},Dd=Object.freeze({__proto__:null,ArcCurve:Rd,CatmullRomCurve3:Cd,CubicBezierCurve:yh,CubicBezierCurve3:Pd,EllipseCurve:pc,LineCurve:Mh,LineCurve3:Id,QuadraticBezierCurve:Sh,QuadraticBezierCurve3:Ld,SplineCurve:bh}),Nd=class extends ns{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Dd[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let u=c[l];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new Dd[i.type]().fromJSON(i))}return this}},oa=class extends Nd{constructor(e){super(),this.type="Path",this.currentPoint=new Me,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Mh(this.currentPoint.clone(),new Me(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let r=new Sh(this.currentPoint.clone(),new Me(e,t),new Me(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,o){let a=new yh(this.currentPoint.clone(),new Me(e,t),new Me(n,i),new Me(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new bh(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,i,r,o),this}absarc(e,t,n,i,r,o){return this.absellipse(e,t,n,n,i,r,o),this}ellipse(e,t,n,i,r,o,a,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,n,i,r,o,a,c),this}absellipse(e,t,n,i,r,o,a,c){let l=new pc(e,t,n,i,r,o,a,c);if(this.curves.length>0){let f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},mc=class s extends Cn{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new N,u=new Me;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let f=0,p=3;f<=t;f++,p+=3){let d=n+f/t*i;l.x=e*Math.cos(d),l.y=e*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[p]/e+1)/2,u.y=(o[p+1]/e+1)/2,c.push(u.x,u.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new fn(o,3)),this.setAttribute("normal",new fn(a,3)),this.setAttribute("uv",new fn(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},gc=class s extends Cn{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;i=Math.floor(i),r=Math.floor(r);let u=[],f=[],p=[],d=[],m=0,_=[],h=n/2,g=0;C(),o===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(u),this.setAttribute("position",new fn(f,3)),this.setAttribute("normal",new fn(p,3)),this.setAttribute("uv",new fn(d,2));function C(){let M=new N,k=new N,I=0,U=(t-e)/n;for(let z=0;z<=r;z++){let A=[],y=z/r,L=y*(t-e)+e;for(let ne=0;ne<=i;ne++){let q=ne/i,$=q*c+a,fe=Math.sin($),ee=Math.cos($);k.x=L*fe,k.y=-y*n+h,k.z=L*ee,f.push(k.x,k.y,k.z),M.set(fe,U,ee).normalize(),p.push(M.x,M.y,M.z),d.push(q,1-y),A.push(m++)}_.push(A)}for(let z=0;z<i;z++)for(let A=0;A<r;A++){let y=_[A][z],L=_[A+1][z],ne=_[A+1][z+1],q=_[A][z+1];(e>0||A!==0)&&(u.push(y,L,q),I+=3),(t>0||A!==r-1)&&(u.push(L,ne,q),I+=3)}l.addGroup(g,I,0),g+=I}function E(M){let k=m,I=new Me,U=new N,z=0,A=M===!0?e:t,y=M===!0?1:-1;for(let ne=1;ne<=i;ne++)f.push(0,h*y,0),p.push(0,y,0),d.push(.5,.5),m++;let L=m;for(let ne=0;ne<=i;ne++){let $=ne/i*c+a,fe=Math.cos($),ee=Math.sin($);U.x=A*ee,U.y=h*y,U.z=A*fe,f.push(U.x,U.y,U.z),p.push(0,y,0),I.x=fe*.5+.5,I.y=ee*.5*y+.5,d.push(I.x,I.y),m++}for(let ne=0;ne<i;ne++){let q=k+ne,$=L+ne;M===!0?u.push($,$+1,q):u.push($+1,$,q),z+=3}l.addGroup(g,z,M===!0?1:2),g+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},xc=class extends oa{constructor(e){super(e),this.uuid=ji(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new oa().fromJSON(i))}return this}},ob={triangulate:function(s,e,t=2){let n=e&&e.length,i=n?e[0]*t:s.length,r=ix(s,0,i,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l,u,f,p,d;if(n&&(r=ub(s,e,r,t)),s.length>80*t){a=l=s[0],c=u=s[1];for(let m=t;m<i;m+=t)f=s[m],p=s[m+1],f<a&&(a=f),p<c&&(c=p),f>l&&(l=f),p>u&&(u=p);d=Math.max(l-a,u-c),d=d!==0?32767/d:0}return _c(r,o,t,a,c,d,0),o}};ic=class s{static area(e){let t=e.length,n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let n=[],i=[],r=[];Ag(e),Rg(n,e);let o=e.length;t.forEach(Ag);for(let c=0;c<t.length;c++)i.push(o),o+=t[c].length,Rg(n,t[c]);let a=ob.triangulate(n,i);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};Th=class s extends Cn{constructor(e=new xc([new Me(.5,.5),new Me(-.5,.5),new Me(-.5,-.5),new Me(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new fn(i,3)),this.setAttribute("uv",new fn(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,p=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:d-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,h=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,C=t.UVGenerator!==void 0?t.UVGenerator:bb,E,M=!1,k,I,U,z;g&&(E=g.getSpacedPoints(u),M=!0,p=!1,k=g.computeFrenetFrames(u,!1),I=new N,U=new N,z=new N),p||(h=0,d=0,m=0,_=0);let A=a.extractPoints(l),y=A.shape,L=A.holes;if(!ic.isClockWise(y)){y=y.reverse();for(let ue=0,be=L.length;ue<be;ue++){let P=L[ue];ic.isClockWise(P)&&(L[ue]=P.reverse())}}let q=ic.triangulateShape(y,L),$=y;for(let ue=0,be=L.length;ue<be;ue++){let P=L[ue];y=y.concat(P)}function fe(ue,be,P){return be||console.error("THREE.ExtrudeGeometry: vec does not exist"),ue.clone().addScaledVector(be,P)}let ee=y.length,Se=q.length;function X(ue,be,P){let dt,ye,je,De=ue.x-be.x,bt=ue.y-be.y,Qe=P.x-ue.x,R=P.y-ue.y,S=De*De+bt*bt,Y=De*R-bt*Qe;if(Math.abs(Y)>Number.EPSILON){let se=Math.sqrt(S),ge=Math.sqrt(Qe*Qe+R*R),ae=be.x-bt/se,rt=be.y+De/se,Fe=P.x-R/ge,Ke=P.y+Qe/ge,Vt=((Fe-ae)*R-(Ke-rt)*Qe)/(De*R-bt*Qe);dt=ae+De*Vt-ue.x,ye=rt+bt*Vt-ue.y;let Te=dt*dt+ye*ye;if(Te<=2)return new Me(dt,ye);je=Math.sqrt(Te/2)}else{let se=!1;De>Number.EPSILON?Qe>Number.EPSILON&&(se=!0):De<-Number.EPSILON?Qe<-Number.EPSILON&&(se=!0):Math.sign(bt)===Math.sign(R)&&(se=!0),se?(dt=-bt,ye=De,je=Math.sqrt(S)):(dt=De,ye=bt,je=Math.sqrt(S/2))}return new Me(dt/je,ye/je)}let ce=[];for(let ue=0,be=$.length,P=be-1,dt=ue+1;ue<be;ue++,P++,dt++)P===be&&(P=0),dt===be&&(dt=0),ce[ue]=X($[ue],$[P],$[dt]);let Ze=[],me,Lt=ce.concat();for(let ue=0,be=L.length;ue<be;ue++){let P=L[ue];me=[];for(let dt=0,ye=P.length,je=ye-1,De=dt+1;dt<ye;dt++,je++,De++)je===ye&&(je=0),De===ye&&(De=0),me[dt]=X(P[dt],P[je],P[De]);Ze.push(me),Lt=Lt.concat(me)}for(let ue=0;ue<h;ue++){let be=ue/h,P=d*Math.cos(be*Math.PI/2),dt=m*Math.sin(be*Math.PI/2)+_;for(let ye=0,je=$.length;ye<je;ye++){let De=fe($[ye],ce[ye],dt);Pe(De.x,De.y,-P)}for(let ye=0,je=L.length;ye<je;ye++){let De=L[ye];me=Ze[ye];for(let bt=0,Qe=De.length;bt<Qe;bt++){let R=fe(De[bt],me[bt],dt);Pe(R.x,R.y,-P)}}}let kt=m+_;for(let ue=0;ue<ee;ue++){let be=p?fe(y[ue],Lt[ue],kt):y[ue];M?(U.copy(k.normals[0]).multiplyScalar(be.x),I.copy(k.binormals[0]).multiplyScalar(be.y),z.copy(E[0]).add(U).add(I),Pe(z.x,z.y,z.z)):Pe(be.x,be.y,0)}for(let ue=1;ue<=u;ue++)for(let be=0;be<ee;be++){let P=p?fe(y[be],Lt[be],kt):y[be];M?(U.copy(k.normals[ue]).multiplyScalar(P.x),I.copy(k.binormals[ue]).multiplyScalar(P.y),z.copy(E[ue]).add(U).add(I),Pe(z.x,z.y,z.z)):Pe(P.x,P.y,f/u*ue)}for(let ue=h-1;ue>=0;ue--){let be=ue/h,P=d*Math.cos(be*Math.PI/2),dt=m*Math.sin(be*Math.PI/2)+_;for(let ye=0,je=$.length;ye<je;ye++){let De=fe($[ye],ce[ye],dt);Pe(De.x,De.y,f+P)}for(let ye=0,je=L.length;ye<je;ye++){let De=L[ye];me=Ze[ye];for(let bt=0,Qe=De.length;bt<Qe;bt++){let R=fe(De[bt],me[bt],dt);M?Pe(R.x,R.y+E[u-1].y,E[u-1].x+P):Pe(R.x,R.y,f+P)}}}le(),Ae();function le(){let ue=i.length/3;if(p){let be=0,P=ee*be;for(let dt=0;dt<Se;dt++){let ye=q[dt];gt(ye[2]+P,ye[1]+P,ye[0]+P)}be=u+h*2,P=ee*be;for(let dt=0;dt<Se;dt++){let ye=q[dt];gt(ye[0]+P,ye[1]+P,ye[2]+P)}}else{for(let be=0;be<Se;be++){let P=q[be];gt(P[2],P[1],P[0])}for(let be=0;be<Se;be++){let P=q[be];gt(P[0]+ee*u,P[1]+ee*u,P[2]+ee*u)}}n.addGroup(ue,i.length/3-ue,0)}function Ae(){let ue=i.length/3,be=0;ot($,be),be+=$.length;for(let P=0,dt=L.length;P<dt;P++){let ye=L[P];ot(ye,be),be+=ye.length}n.addGroup(ue,i.length/3-ue,1)}function ot(ue,be){let P=ue.length;for(;--P>=0;){let dt=P,ye=P-1;ye<0&&(ye=ue.length-1);for(let je=0,De=u+h*2;je<De;je++){let bt=ee*je,Qe=ee*(je+1),R=be+dt+bt,S=be+ye+bt,Y=be+ye+Qe,se=be+dt+Qe;wt(R,S,Y,se)}}}function Pe(ue,be,P){c.push(ue),c.push(be),c.push(P)}function gt(ue,be,P){Mt(ue),Mt(be),Mt(P);let dt=i.length/3,ye=C.generateTopUV(n,i,dt-3,dt-2,dt-1);Ht(ye[0]),Ht(ye[1]),Ht(ye[2])}function wt(ue,be,P,dt){Mt(ue),Mt(be),Mt(dt),Mt(be),Mt(P),Mt(dt);let ye=i.length/3,je=C.generateSideWallUV(n,i,ye-6,ye-3,ye-2,ye-1);Ht(je[0]),Ht(je[1]),Ht(je[3]),Ht(je[1]),Ht(je[2]),Ht(je[3])}function Mt(ue){i.push(c[ue*3+0]),i.push(c[ue*3+1]),i.push(c[ue*3+2])}function Ht(ue){r.push(ue.x),r.push(ue.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Tb(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new Dd[i.type]().fromJSON(i)),new s(n,e.options)}},bb={generateTopUV:function(s,e,t,n,i){let r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[i*3],u=e[i*3+1];return[new Me(r,o),new Me(a,c),new Me(l,u)]},generateSideWallUV:function(s,e,t,n,i,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],u=e[n*3+1],f=e[n*3+2],p=e[i*3],d=e[i*3+1],m=e[i*3+2],_=e[r*3],h=e[r*3+1],g=e[r*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new Me(o,1-c),new Me(l,1-f),new Me(p,1-m),new Me(_,1-g)]:[new Me(a,1-c),new Me(u,1-f),new Me(d,1-m),new Me(h,1-g)]}};aa=class s extends Cn{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,u=[],f=new N,p=new N,d=[],m=[],_=[],h=[];for(let g=0;g<=n;g++){let C=[],E=g/n,M=0;g===0&&o===0?M=.5/t:g===n&&c===Math.PI&&(M=-.5/t);for(let k=0;k<=t;k++){let I=k/t;f.x=-e*Math.cos(i+I*r)*Math.sin(o+E*a),f.y=e*Math.cos(o+E*a),f.z=e*Math.sin(i+I*r)*Math.sin(o+E*a),m.push(f.x,f.y,f.z),p.copy(f).normalize(),_.push(p.x,p.y,p.z),h.push(I+M,1-E),C.push(l++)}u.push(C)}for(let g=0;g<n;g++)for(let C=0;C<t;C++){let E=u[g][C+1],M=u[g][C],k=u[g+1][C],I=u[g+1][C+1];(g!==0||o>0)&&d.push(E,M,I),(g!==n-1||c<Math.PI)&&d.push(M,k,I)}this.setIndex(d),this.setAttribute("position",new fn(m,3)),this.setAttribute("normal",new fn(_,3)),this.setAttribute("uv",new fn(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Eh=class extends nn{static get type(){return"RawShaderMaterial"}constructor(e){super(e),this.isRawShaderMaterial=!0}},gi=class extends ki{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new he(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new he(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qg,this.normalScale=new Me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ts,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ti=class extends gi{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Me(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Qn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new he(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new he(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new he(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};Er=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Od=class extends Er{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:m0,endingEnd:m0}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,a=i[r],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case g0:r=e,a=2*t-n;break;case x0:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case g0:o=e,c=2*n-t;break;case x0:o=1,c=n+i[1]-i[0];break;default:o=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,f=this._offsetNext,p=this._weightPrev,d=this._weightNext,m=(n-t)/(i-t),_=m*m,h=_*m,g=-p*h+2*p*_-p*m,C=(1+p)*h+(-1.5-2*p)*_+(-.5+p)*m+1,E=(-1-d)*h+(1.5+d)*_+.5*m,M=d*h-d*_;for(let k=0;k!==a;++k)r[k]=g*o[u+k]+C*o[l+k]+E*o[c+k]+M*o[f+k];return r}},Bd=class extends Er{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(n-t)/(i-t),f=1-u;for(let p=0;p!==a;++p)r[p]=o[l+p]*f+o[c+p]*u;return r}},zd=class extends Er{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},is=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=$l(t,this.TimeBufferType),this.values=$l(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:$l(e.times,Array),values:$l(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new zd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Bd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Od(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case jo:t=this.InterpolantFactoryMethodDiscrete;break;case Qo:t=this.InterpolantFactoryMethodLinear;break;case Xu:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return jo;case this.InterpolantFactoryMethodLinear:return Qo;case this.InterpolantFactoryMethodSmooth:return Xu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(i!==void 0&&Eb(i))for(let a=0,c=i.length;a!==c;++a){let l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Xu,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(i)c=!0;else{let f=a*n,p=f-n,d=f+n;for(let m=0;m!==n;++m){let _=t[f+m];if(_!==t[p+m]||_!==t[d+m]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let f=a*n,p=o*n;for(let d=0;d!==n;++d)t[p+d]=t[f+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};is.prototype.TimeBufferType=Float32Array;is.prototype.ValueBufferType=Float32Array;is.prototype.DefaultInterpolation=Qo;wr=class extends is{constructor(e,t,n){super(e,t,n)}};wr.prototype.ValueTypeName="bool";wr.prototype.ValueBufferType=Array;wr.prototype.DefaultInterpolation=jo;wr.prototype.InterpolantFactoryMethodLinear=void 0;wr.prototype.InterpolantFactoryMethodSmooth=void 0;wh=class extends is{};wh.prototype.ValueTypeName="color";Qs=class extends is{};Qs.prototype.ValueTypeName="number";kd=class extends Er{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(i-t),l=e*a;for(let u=l+a;l!==u;l+=4)Ai.slerpFlat(r,0,o,l-a,o,l,c);return r}},er=class extends is{InterpolantFactoryMethodLinear(e){return new kd(this.times,this.values,this.getValueSize(),e)}};er.prototype.ValueTypeName="quaternion";er.prototype.InterpolantFactoryMethodSmooth=void 0;Ar=class extends is{constructor(e,t,n){super(e,t,n)}};Ar.prototype.ValueTypeName="string";Ar.prototype.ValueBufferType=Array;Ar.prototype.DefaultInterpolation=jo;Ar.prototype.InterpolantFactoryMethodLinear=void 0;Ar.prototype.InterpolantFactoryMethodSmooth=void 0;tr=class extends is{};tr.prototype.ValueTypeName="vector";Ah=class{constructor(e="",t=-1,n=[],i=A_){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=ji(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Rb(n[o]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=n.length;r!==o;++r)t.push(is.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let u=wb(c);c=Cg(c,1,u),l=Cg(l,1,u),!i&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new Qs(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],u=l.name.match(r);if(u&&u.length>1){let f=u[1],p=i[f];p||(i[f]=p=[]),p.push(l)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(f,p,d,m,_){if(d.length!==0){let h=[],g=[];ox(d,h,g,m),h.length!==0&&_.push(new f(p,h,g))}},i=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let f=0;f<l.length;f++){let p=l[f].keys;if(!(!p||p.length===0))if(p[0].morphTargets){let d={},m;for(m=0;m<p.length;m++)if(p[m].morphTargets)for(let _=0;_<p[m].morphTargets.length;_++)d[p[m].morphTargets[_]]=-1;for(let _ in d){let h=[],g=[];for(let C=0;C!==p[m].morphTargets.length;++C){let E=p[m];h.push(E.time),g.push(E.morphTarget===_?1:0)}i.push(new Qs(".morphTargetInfluence["+_+"]",h,g))}c=d.length*o}else{let d=".bones["+t[f].name+"]";n(tr,d+".position",p,"pos",i),n(er,d+".quaternion",p,"rot",i),n(tr,d+".scale",p,"scl",i)}}return i.length===0?null:new this(r,c,i,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};yr={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},Hd=class{constructor(e,t,n){let i=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(u){a++,r===!1&&i.onStart!==void 0&&i.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,f){return l.push(u,f),this},this.removeHandler=function(u){let f=l.indexOf(u);return f!==-1&&l.splice(f,2),this},this.getHandler=function(u){for(let f=0,p=l.length;f<p;f+=2){let d=l[f],m=l[f+1];if(d.global&&(d.lastIndex=0),d.test(u))return m}return null}}},Cb=new Hd,nr=class{constructor(e){this.manager=e!==void 0?e:Cb,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};nr.DEFAULT_MATERIAL_NAME="__DEFAULT";Ys={},Vd=class extends Error{constructor(e,t){super(e),this.response=t}},Mc=class extends nr{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=yr.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Ys[e]!==void 0){Ys[e].push({onLoad:t,onProgress:n,onError:i});return}Ys[e]=[],Ys[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream=="undefined"||l.body===void 0||l.body.getReader===void 0)return l;let u=Ys[e],f=l.body.getReader(),p=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=p?parseInt(p):0,m=d!==0,_=0,h=new ReadableStream({start(g){C();function C(){f.read().then(({done:E,value:M})=>{if(E)g.close();else{_+=M.byteLength;let k=new ProgressEvent("progress",{lengthComputable:m,loaded:_,total:d});for(let I=0,U=u.length;I<U;I++){let z=u[I];z.onProgress&&z.onProgress(k)}g.enqueue(M),C()}},E=>{g.error(E)})}}});return new Response(h)}else throw new Vd(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return l.json();default:if(a===void 0)return l.text();{let f=/charset="?([^;"\s]*)"?/i.exec(a),p=f&&f[1]?f[1].toLowerCase():void 0,d=new TextDecoder(p);return l.arrayBuffer().then(m=>d.decode(m))}}}).then(l=>{yr.add(e,l);let u=Ys[e];delete Ys[e];for(let f=0,p=u.length;f<p;f++){let d=u[f];d.onLoad&&d.onLoad(l)}}).catch(l=>{let u=Ys[e];if(u===void 0)throw this.manager.itemError(e),l;delete Ys[e];for(let f=0,p=u.length;f<p;f++){let d=u[f];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}},Gd=class extends nr{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=yr.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;let a=oc("img");function c(){u(),yr.add(e,this),t&&t(this),r.manager.itemEnd(e)}function l(f){u(),i&&i(f),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}},Rh=class extends nr{constructor(e){super(e)}load(e,t,n,i){let r=new kn,o=new Gd(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},co=class extends En{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new he(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Ch=class extends co{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(En.DEFAULT_UP),this.updateMatrix(),this.groundColor=new he(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Ef=new Ut,Pg=new N,Ig=new N,Sc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Me(512,512),this.map=null,this.mapPass=null,this.matrix=new Ut,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ac,this._frameExtents=new Me(1,1),this._viewportCount=1,this._viewports=[new cn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Pg.setFromMatrixPosition(e.matrixWorld),t.position.copy(Pg),Ig.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ig),t.updateMatrixWorld(),Ef.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ef),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ef)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Wd=class extends Sc{constructor(){super(new Xn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=ea*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Ph=class extends co{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(En.DEFAULT_UP),this.updateMatrix(),this.target=new En,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Wd}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Lg=new Ut,Za=new N,wf=new N,Xd=class extends Sc{constructor(){super(new Xn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Me(4,2),this._viewportCount=6,this._viewports=[new cn(2,1,1,1),new cn(0,1,1,1),new cn(3,1,1,1),new cn(1,1,1,1),new cn(3,0,1,1),new cn(1,0,1,1)],this._cubeDirections=[new N(1,0,0),new N(-1,0,0),new N(0,0,1),new N(0,0,-1),new N(0,1,0),new N(0,-1,0)],this._cubeUps=[new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,0,1),new N(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Za.setFromMatrixPosition(e.matrixWorld),n.position.copy(Za),wf.copy(n.position),wf.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(wf),n.updateMatrixWorld(),i.makeTranslation(-Za.x,-Za.y,-Za.z),Lg.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Lg)}},ss=class extends co{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Xd}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Yd=class extends Sc{constructor(){super(new br(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ir=class extends co{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(En.DEFAULT_UP),this.updateMatrix(),this.target=new En,this.shadow=new Yd}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Ih=class extends co{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}},Rr=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder!="undefined")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch(n){return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Lh=class extends nr{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap=="undefined"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch=="undefined"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=yr.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{t&&t(l),r.manager.itemEnd(e)}).catch(l=>{i&&i(l)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return yr.add(e,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){i&&i(l),yr.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});yr.add(e,c),r.manager.itemStart(e)}},Dh=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Dg(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=Dg();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};hp="\\[\\]\\.:\\/",Pb=new RegExp("["+hp+"]","g"),up="[^"+hp+"]",Ib="[^"+hp.replace("\\.","")+"]",Lb=/((?:WC+[\/:])*)/.source.replace("WC",up),Db=/(WCOD+)?/.source.replace("WCOD",Ib),Nb=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",up),Ub=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",up),Fb=new RegExp("^"+Lb+Db+Nb+Ub+"$"),Ob=["material","materials","bones","map"],qd=class{constructor(e,t,n){let i=n||Sn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Sn=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Pb,"")}static parseTrackName(e){let t=Fb.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Ob.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[i];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Sn.Composite=qd;Sn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Sn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Sn.prototype.GetterByBindingType=[Sn.prototype._getValue_direct,Sn.prototype._getValue_array,Sn.prototype._getValue_arrayElement,Sn.prototype._getValue_toArray];Sn.prototype.SetterByBindingTypeAndVersioning=[[Sn.prototype._setValue_direct,Sn.prototype._setValue_direct_setNeedsUpdate,Sn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Sn.prototype._setValue_array,Sn.prototype._setValue_array_setNeedsUpdate,Sn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Sn.prototype._setValue_arrayElement,Sn.prototype._setValue_arrayElement_setNeedsUpdate,Sn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Sn.prototype._setValue_fromArray,Sn.prototype._setValue_fromArray_setNeedsUpdate,Sn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];nT=new Float32Array(1);typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170")});function fp(s,e){if(e===Yg)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===Tc||e===Uh){let t=s.getIndex();if(t===null){let o=[],a=s.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);s.setIndex(o),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===Tc)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}var ax=Fi(()=>{Ms()});function zb(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}function Vb(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new gi({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Qi})),s.DefaultMaterial}function ho(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function rr(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Gb(s,e,t){let n=!1,i=!1,r=!1;for(let l=0,u=e.length;l<u;l++){let f=e[l];if(f.POSITION!==void 0&&(n=!0),f.NORMAL!==void 0&&(i=!0),f.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let o=[],a=[],c=[];for(let l=0,u=e.length;l<u;l++){let f=e[l];if(n){let p=f.POSITION!==void 0?t.getDependency("accessor",f.POSITION):s.attributes.position;o.push(p)}if(i){let p=f.NORMAL!==void 0?t.getDependency("accessor",f.NORMAL):s.attributes.normal;a.push(p)}if(r){let p=f.COLOR_0!==void 0?t.getDependency("accessor",f.COLOR_0):s.attributes.color;c.push(p)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let u=l[0],f=l[1],p=l[2];return n&&(s.morphAttributes.position=u),i&&(s.morphAttributes.normal=f),r&&(s.morphAttributes.color=p),s.morphTargetsRelative=!0,s})}function Wb(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Xb(s){let e,t=s.extensions&&s.extensions[$t.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+mp(t.attributes):e=s.indices+":"+mp(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+mp(s.targets[n]);return e}function mp(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function kp(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Yb(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}function Zb(s,e,t){let n=e.attributes,i=new es;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(i.set(new N(c[0],c[1],c[2]),new N(l[0],l[1],l[2])),a.normalized){let u=kp(la[a.componentType]);i.min.multiplyScalar(u),i.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new N,c=new N;for(let l=0,u=r.length;l<u;l++){let f=r[l];if(f.POSITION!==void 0){let p=t.json.accessors[f.POSITION],d=p.min,m=p.max;if(d!==void 0&&m!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(m[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(m[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(m[2]))),p.normalized){let _=kp(la[p.componentType]);c.multiplyScalar(_)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;let o=new zi;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function ux(s,e,t){let n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){s.setAttribute(a,c)})}for(let o in n){let a=zp[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){let o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return Wt.workingColorSpace!==xi&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Wt.workingColorSpace}" not supported.`),rr(s,e),Zb(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?Gb(s,e.targets,t):s})}var zh,$t,gp,xp,_p,vp,yp,Mp,Sp,bp,Tp,Ep,wp,Ap,Rp,Cp,Pp,Ip,Lp,Dp,fx,Ec,cx,Np,Up,Fp,Op,kh,kb,Bp,rs,la,lx,hx,dp,zp,Pr,Hb,pp,qb,Hp,dx=Fi(()=>{Ms();ax();zh=class extends nr{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new vp(t)}),this.register(function(t){return new yp(t)}),this.register(function(t){return new Cp(t)}),this.register(function(t){return new Pp(t)}),this.register(function(t){return new Ip(t)}),this.register(function(t){return new Sp(t)}),this.register(function(t){return new bp(t)}),this.register(function(t){return new Tp(t)}),this.register(function(t){return new Ep(t)}),this.register(function(t){return new _p(t)}),this.register(function(t){return new wp(t)}),this.register(function(t){return new Mp(t)}),this.register(function(t){return new Rp(t)}),this.register(function(t){return new Ap(t)}),this.register(function(t){return new gp(t)}),this.register(function(t){return new Lp(t)}),this.register(function(t){return new Dp(t)})}load(e,t,n,i){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=Rr.extractUrlBase(e);o=Rr.resolveURL(l,this.path)}else o=Rr.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){i?i(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Mc(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===fx){try{o[$t.KHR_BINARY_GLTF]=new Np(e)}catch(f){i&&i(f);return}r=JSON.parse(o[$t.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Hp(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let f=this.pluginCallbacks[u](l);f.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[f.name]=f,o[f.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let f=r.extensionsUsed[u],p=r.extensionsRequired||[];switch(f){case $t.KHR_MATERIALS_UNLIT:o[f]=new xp;break;case $t.KHR_DRACO_MESH_COMPRESSION:o[f]=new Up(r,this.dracoLoader);break;case $t.KHR_TEXTURE_TRANSFORM:o[f]=new Fp;break;case $t.KHR_MESH_QUANTIZATION:o[f]=new Op;break;default:p.indexOf(f)>=0&&a[f]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+f+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};$t={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},gp=class{constructor(e){this.parser=e,this.name=$t.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,u=new he(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],xi);let f=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new ir(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new ss(u),l.distance=f;break;case"spot":l=new Ph(u),l.distance=f,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,rr(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}},xp=class{constructor(){this.name=$t.KHR_MATERIALS_UNLIT}getMaterialType(){return bi}extendParams(e,t,n){let i=[];e.color=new he(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],xi),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,Ln))}return Promise.all(i)}},_p=class{constructor(e){this.parser=e,this.name=$t.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},vp=class{constructor(e){this.parser=e,this.name=$t.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ti}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Me(a,a)}return Promise.all(r)}},yp=class{constructor(e){this.parser=e,this.name=$t.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ti}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},Mp=class{constructor(e){this.parser=e,this.name=$t.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ti}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},Sp=class{constructor(e){this.parser=e,this.name=$t.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ti}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new he(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],xi)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Ln)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},bp=class{constructor(e){this.parser=e,this.name=$t.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ti}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},Tp=class{constructor(e){this.parser=e,this.name=$t.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ti}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new he().setRGB(a[0],a[1],a[2],xi),Promise.all(r)}},Ep=class{constructor(e){this.parser=e,this.name=$t.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ti}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},wp=class{constructor(e){this.parser=e,this.name=$t.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ti}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new he().setRGB(a[0],a[1],a[2],xi),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,Ln)),Promise.all(r)}},Ap=class{constructor(e){this.parser=e,this.name=$t.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ti}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},Rp=class{constructor(e){this.parser=e,this.name=$t.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ti}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},Cp=class{constructor(e){this.parser=e,this.name=$t.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Pp=class{constructor(e){this.parser=e,this.name=$t.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Ip=class{constructor(e){this.parser=e,this.name=$t.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Lp=class{constructor(e){this.name=$t.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=i.byteOffset||0,l=i.byteLength||0,u=i.count,f=i.byteStride,p=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,f,p,i.mode,i.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(u*f);return o.decodeGltfBuffer(new Uint8Array(d),u,f,p,i.mode,i.filter),d})})}else return null}},Dp=class{constructor(e){this.name=$t.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let l of i.primitives)if(l.mode!==rs.TRIANGLES&&l.mode!==rs.TRIANGLE_STRIP&&l.mode!==rs.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(u=>(c[l]=u,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let u=l.pop(),f=u.isGroup?u.children:[u],p=l[0].count,d=[];for(let m of f){let _=new Ut,h=new N,g=new Ai,C=new N(1,1,1),E=new Hi(m.geometry,m.material,p);for(let M=0;M<p;M++)c.TRANSLATION&&h.fromBufferAttribute(c.TRANSLATION,M),c.ROTATION&&g.fromBufferAttribute(c.ROTATION,M),c.SCALE&&C.fromBufferAttribute(c.SCALE,M),E.setMatrixAt(M,_.compose(h,g,C));for(let M in c)if(M==="_COLOR_0"){let k=c[M];E.instanceColor=new oo(k.array,k.itemSize,k.normalized)}else M!=="TRANSLATION"&&M!=="ROTATION"&&M!=="SCALE"&&m.geometry.setAttribute(M,c[M]);En.prototype.copy.call(E,m),this.parser.assignFinalMaterial(E),d.push(E)}return u.isGroup?(u.clear(),u.add(...d),u):d[0]}))}},fx="glTF",Ec=12,cx={JSON:1313821514,BIN:5130562},Np=class{constructor(e){this.name=$t.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Ec),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==fx)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-Ec,r=new DataView(e,Ec),o=0;for(;o<i;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===cx.JSON){let l=new Uint8Array(e,Ec+o,a);this.content=n.decode(l)}else if(c===cx.BIN){let l=Ec+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Up=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=$t.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let u in o){let f=zp[u]||u.toLowerCase();a[f]=o[u]}for(let u in e.attributes){let f=zp[u]||u.toLowerCase();if(o[u]!==void 0){let p=n.accessors[e.attributes[u]],d=la[p.componentType];l[f]=d.name,c[f]=p.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(f,p){i.decodeDracoFile(u,function(d){for(let m in d.attributes){let _=d.attributes[m],h=c[m];h!==void 0&&(_.normalized=h)}f(d)},a,l,xi,p)})})}},Fp=class{constructor(){this.name=$t.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Op=class{constructor(){this.name=$t.KHR_MESH_QUANTIZATION}},kh=class extends Er{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,u=i-t,f=(n-t)/u,p=f*f,d=p*f,m=e*l,_=m-l,h=-2*d+3*p,g=d-p,C=1-h,E=g-p+f;for(let M=0;M!==a;M++){let k=o[_+M+a],I=o[_+M+c]*u,U=o[m+M+a],z=o[m+M]*u;r[M]=C*k+E*I+h*U+g*z}return r}},kb=new Ai,Bp=class extends kh{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return kb.fromArray(r).normalize().toArray(r),r}},rs={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},la={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},lx={9728:pi,9729:ei,9984:Qd,9985:$a,9986:ko,9987:wi},hx={33071:xs,33648:sc,10497:vs},dp={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},zp={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Pr={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Hb={CUBICSPLINE:void 0,LINEAR:Qo,STEP:jo},pp={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};qb=new Ut,Hp=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new zb,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator!="undefined"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap=="undefined"||n&&i<17||r&&o<98?this.textureLoader=new Rh(this.options.manager):this.textureLoader=new Lh(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Mc(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return ho(r,a,i),rr(a,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let o=t[i].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,u]of o.children.entries())r(u,a.children[l])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[$t.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,o){n.load(Rr.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let o=dp[i.type],a=la[i.componentType],c=i.normalized===!0,l=new a(i.count*o);return Promise.resolve(new Xt(l,o,c))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=dp[i.type],l=la[i.componentType],u=l.BYTES_PER_ELEMENT,f=u*c,p=i.byteOffset||0,d=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,m=i.normalized===!0,_,h;if(d&&d!==f){let g=Math.floor(p/d),C="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+g+":"+i.count,E=t.cache.get(C);E||(_=new l(a,g*d,i.count*d/u),E=new lc(_,d/u),t.cache.add(C,E)),h=new hc(E,c,p%d/u,m)}else a===null?_=new l(i.count*c):_=new l(a,p,i.count*c),h=new Xt(_,c,m);if(i.sparse!==void 0){let g=dp.SCALAR,C=la[i.sparse.indices.componentType],E=i.sparse.indices.byteOffset||0,M=i.sparse.values.byteOffset||0,k=new C(o[1],E,i.sparse.count*g),I=new l(o[2],M,i.sparse.count*c);a!==null&&(h=new Xt(h.array.slice(),h.itemSize,h.normalized)),h.normalized=!1;for(let U=0,z=k.length;U<z;U++){let A=k[U];if(h.setX(A,I[U*c]),c>=2&&h.setY(A,I[U*c+1]),c>=3&&h.setZ(A,I[U*c+2]),c>=4&&h.setW(A,I[U*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}h.normalized=m}return h})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let i=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let p=(r.samplers||{})[o.sampler]||{};return u.magFilter=lx[p.magFilter]||ei,u.minFilter=lx[p.minFilter]||wi,u.wrapS=hx[p.wrapS]||vs,u.wrapT=hx[p.wrapT]||vs,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==pi&&u.minFilter!==ei,i.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());let o=i.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(f){l=!0;let p=new Blob([f],{type:o.mimeType});return c=a.createObjectURL(p),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(c).then(function(f){return new Promise(function(p,d){let m=p;t.isImageBitmapLoader===!0&&(m=function(_){let h=new kn(_);h.needsUpdate=!0,p(h)}),t.load(Rr.resolveURL(f,r.path),m,void 0,d)})}).then(function(f){return l===!0&&a.revokeObjectURL(c),rr(f,o),f.userData.mimeType=o.mimeType||Yb(o.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),f});return this.sourceCache[e]=u,u}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[$t.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[$t.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[$t.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new dc,ki.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new fc,ki.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return gi}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],o,a={},c=r.extensions||{},l=[];if(c[$t.KHR_MATERIALS_UNLIT]){let f=i[$t.KHR_MATERIALS_UNLIT];o=f.getMaterialType(),l.push(f.extendParams(a,r,t))}else{let f=r.pbrMetallicRoughness||{};if(a.color=new he(1,1,1),a.opacity=1,Array.isArray(f.baseColorFactor)){let p=f.baseColorFactor;a.color.setRGB(p[0],p[1],p[2],xi),a.opacity=p[3]}f.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",f.baseColorTexture,Ln)),a.metalness=f.metallicFactor!==void 0?f.metallicFactor:1,a.roughness=f.roughnessFactor!==void 0?f.roughnessFactor:1,f.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",f.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",f.metallicRoughnessTexture))),o=this._invokeOne(function(p){return p.getMaterialType&&p.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(p){return p.extendMaterialParams&&p.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=di);let u=r.alphaMode||pp.OPAQUE;if(u===pp.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===pp.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==bi&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Me(1,1),r.normalTexture.scale!==void 0)){let f=r.normalTexture.scale;a.normalScale.set(f,f)}if(r.occlusionTexture!==void 0&&o!==bi&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==bi){let f=r.emissiveFactor;a.emissive=new he().setRGB(f[0],f[1],f[2],xi)}return r.emissiveTexture!==void 0&&o!==bi&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Ln)),Promise.all(l).then(function(){let f=new o(a);return r.name&&(f.name=r.name),rr(f,r),t.associations.set(f,{materials:e}),r.extensions&&ho(i,f,r),f})}createUniqueName(e){let t=Sn.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[$t.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return ux(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],u=Xb(l),f=i[u];if(f)o.push(f.promise);else{let p;l.extensions&&l.extensions[$t.KHR_DRACO_MESH_COMPRESSION]?p=r(l):p=ux(new Cn,l,t),i[u]={primitive:l,promise:p},o.push(p)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let u=o[c].material===void 0?Vb(this.cache):this.getDependency("material",o[c].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),u=c[c.length-1],f=[];for(let d=0,m=u.length;d<m;d++){let _=u[d],h=o[d],g,C=l[d];if(h.mode===rs.TRIANGLES||h.mode===rs.TRIANGLE_STRIP||h.mode===rs.TRIANGLE_FAN||h.mode===void 0)g=r.isSkinnedMesh===!0?new dh(_,C):new zt(_,C),g.isSkinnedMesh===!0&&g.normalizeSkinWeights(),h.mode===rs.TRIANGLE_STRIP?g.geometry=fp(g.geometry,Uh):h.mode===rs.TRIANGLE_FAN&&(g.geometry=fp(g.geometry,Tc));else if(h.mode===rs.LINES)g=new _h(_,C);else if(h.mode===rs.LINE_STRIP)g=new sa(_,C);else if(h.mode===rs.LINE_LOOP)g=new vh(_,C);else if(h.mode===rs.POINTS)g=new Tr(_,C);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+h.mode);Object.keys(g.geometry.morphAttributes).length>0&&Wb(g,r),g.name=t.createUniqueName(r.name||"mesh_"+e),rr(g,r),h.extensions&&ho(i,g,h),t.assignFinalMaterial(g),f.push(g)}for(let d=0,m=f.length;d<m;d++)t.associations.set(f[d],{meshes:e,primitives:d});if(f.length===1)return r.extensions&&ho(i,f[0],r),f[0];let p=new xn;r.extensions&&ho(i,p,r),t.associations.set(p,{meshes:e});for(let d=0,m=f.length;d<m;d++)p.add(f[d]);return p})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Xn(lo.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new br(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),rr(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),o=i,a=[],c=[];for(let l=0,u=o.length;l<u;l++){let f=o[l];if(f){a.push(f);let p=new Ut;r!==null&&p.fromArray(r.array,l*16),c.push(p)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new mh(a,c)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],c=[],l=[],u=[];for(let f=0,p=i.channels.length;f<p;f++){let d=i.channels[f],m=i.samplers[d.sampler],_=d.target,h=_.node,g=i.parameters!==void 0?i.parameters[m.input]:m.input,C=i.parameters!==void 0?i.parameters[m.output]:m.output;_.node!==void 0&&(o.push(this.getDependency("node",h)),a.push(this.getDependency("accessor",g)),c.push(this.getDependency("accessor",C)),l.push(m),u.push(_))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(f){let p=f[0],d=f[1],m=f[2],_=f[3],h=f[4],g=[];for(let C=0,E=p.length;C<E;C++){let M=p[C],k=d[C],I=m[C],U=_[C],z=h[C];if(M===void 0)continue;M.updateMatrix&&M.updateMatrix();let A=n._createAnimationTracks(M,k,I,U,z);if(A)for(let y=0;y<A.length;y++)g.push(A[y])}return new Ah(r,void 0,g)})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=i.weights.length;c<l;c++)a.morphTargetInfluences[c]=i.weights[c]}),o})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let l=0,u=a.length;l<u;l++)o.push(n.getDependency("node",a[l]));let c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let u=l[0],f=l[1],p=l[2];p!==null&&u.traverse(function(d){d.isSkinnedMesh&&d.bind(p,qb)});for(let d=0,m=f.length;d<m;d++)u.add(f[d]);return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(l){return i._getNodeRef(i.cameraCache,r.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let u;if(r.isBone===!0?u=new uc:l.length>1?u=new xn:l.length===1?u=l[0]:u=new En,u!==l[0])for(let f=0,p=l.length;f<p;f++)u.add(l[f]);if(r.name&&(u.userData.name=r.name,u.name=o),rr(u,r),r.extensions&&ho(n,u,r),r.matrix!==void 0){let f=new Ut;f.fromArray(r.matrix),u.applyMatrix4(f)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);return i.associations.has(u)||i.associations.set(u,{}),i.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new xn;n.name&&(r.name=i.createUniqueName(n.name)),rr(r,n),n.extensions&&ho(t,r,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(i.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let u=0,f=c.length;u<f;u++)r.add(c[u]);let l=u=>{let f=new Map;for(let[p,d]of i.associations)(p instanceof ki||p instanceof kn)&&f.set(p,d);return u.traverse(p=>{let d=i.associations.get(p);d!=null&&f.set(p,d)}),f};return i.associations=l(r),r})}_createAnimationTracks(e,t,n,i,r){let o=[],a=e.name?e.name:e.uuid,c=[];Pr[r.path]===Pr.weights?e.traverse(function(p){p.morphTargetInfluences&&c.push(p.name?p.name:p.uuid)}):c.push(a);let l;switch(Pr[r.path]){case Pr.weights:l=Qs;break;case Pr.rotation:l=er;break;case Pr.position:case Pr.scale:l=tr;break;default:n.itemSize===1?l=Qs:l=tr;break}let u=i.interpolation!==void 0?Hb[i.interpolation]:Qo,f=this._getArrayFromAccessor(n);for(let p=0,d=c.length;p<d;p++){let m=new l(c[p]+"."+Pr[r.path],t.array,f,u);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),o.push(m)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=kp(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof er?Bp:kh;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}});var Hh,Vp=Fi(()=>{Hh={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`}});var Vi,Kb,Gp,Jb,Ir,ha=Fi(()=>{Ms();Vi=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Kb=new br(-1,1,1,-1,0,1),Gp=class extends Cn{constructor(){super(),this.setAttribute("position",new fn([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new fn([0,2,0,0,2,0],2))}},Jb=new Gp,Ir=class{constructor(e){this._mesh=new zt(Jb,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Kb)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}});var Vh,px=Fi(()=>{Ms();ha();Vh=class extends Vi{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof nn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Cr.clone(e.uniforms),this.material=new nn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Ir(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}});var wc,Gh,Wp=Fi(()=>{ha();wc=class extends Vi{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let i=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),r.buffers.stencil.setFunc(i.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(i.EQUAL,1,4294967295),r.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),r.buffers.stencil.setLocked(!0)}},Gh=class extends Vi{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}});var Wh,mx=Fi(()=>{Ms();Vp();px();Wp();Wp();Wh=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new Me);this._width=n.width,this._height=n.height,t=new Si(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:ys}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Vh(Hh),this.copyPass.material.blending=Ds,this.clock=new Dh}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let i=0,r=this.passes.length;i<r;i++){let o=this.passes[i];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){let a=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}wc!==void 0&&(o instanceof wc?n=!0:o instanceof Gh&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Me);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,i)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}});var Xh,gx=Fi(()=>{Ms();ha();Xh=class extends Vi{constructor(e,t,n=null,i=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new he}render(e,t,n){let i=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=i}}});var xx,_x=Fi(()=>{Ms();xx={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new he(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`}});var ua,vx=Fi(()=>{Ms();ha();Vp();_x();ua=class s extends Vi{constructor(e,t,n,i){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=i,this.resolution=e!==void 0?new Me(e.x,e.y):new Me(256,256),this.clearColor=new he(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Si(r,o,{type:ys}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let f=0;f<this.nMips;f++){let p=new Si(r,o,{type:ys});p.texture.name="UnrealBloomPass.h"+f,p.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(p);let d=new Si(r,o,{type:ys});d.texture.name="UnrealBloomPass.v"+f,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}let a=xx;this.highPassUniforms=Cr.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new nn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let c=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let f=0;f<this.nMips;f++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(c[f])),this.separableBlurMaterials[f].uniforms.invSize.value=new Me(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new N(1,1,1),new N(1,1,1),new N(1,1,1),new N(1,1,1),new N(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let u=Hh;this.copyUniforms=Cr.clone(u.uniforms),this.blendMaterial=new nn({uniforms:this.copyUniforms,vertexShader:u.vertexShader,fragmentShader:u.fragmentShader,blending:mi,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new he,this.oldClearAlpha=1,this.basic=new bi,this.fsQuad=new Ir(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),i=Math.round(t/2);this.renderTargetBright.setSize(n,i);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,i),this.renderTargetsVertical[r].setSize(n,i),this.separableBlurMaterials[r].uniforms.invSize.value=new Me(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(e,t,n,i,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let a=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this.fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[c].uniforms.direction.value=s.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=s.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this.fsQuad.render(e),a=this.renderTargetsVertical[c];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=o}getSeperableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new nn({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new Me(.5,.5)},direction:{value:new Me(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new nn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};ua.BlurDirectionX=new Me(1,0);ua.BlurDirectionY=new Me(0,1)});var yx,Mx=Fi(()=>{yx={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`}});var Yh,Sx=Fi(()=>{Ms();ha();Mx();Yh=class extends Vi{constructor(){super();let e=yx;this.uniforms=Cr.clone(e.uniforms),this.material=new Eh({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new Ir(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Wt.getTransfer(this._outputColorSpace)===un&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Zd?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Kd?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Jd?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===bc?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===$d?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===jd&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}});var $b=t_(()=>{Ms();dx();mx();gx();vx();Sx();(async function(){"use strict";let s=window.__BLENDER_ASSETS__||null,e=window.__BLENDER_ASSET_URLS__||null,t=document.getElementById("stage");window.__XMAS_LOADING__=!0;function n(o,a){try{let c=document.getElementById("boot-bar"),l=document.getElementById("boot-pct");c&&(c.style.width=Math.min(100,Math.max(4,Math.round(o)))+"%"),l&&(l.textContent=a||Math.round(o)+"%")}catch(c){}}function i(){try{let o=document.getElementById("boot-loader");o&&!o.dataset.hidden&&(o.dataset.hidden="1",o.style.opacity="0",o.style.pointerEvents="none",setTimeout(()=>{o.parentNode&&o.parentNode.removeChild(o)},480))}catch(o){}}n(8);function r(){i(),typeof window.__START_ES5_FALLBACK__=="function"&&window.__START_ES5_FALLBACK__()}try{let f=function(x){return c?new gi({color:x.color,metalness:x.metalness!==void 0?Math.min(x.metalness,.85):.15,roughness:x.roughness!==void 0?x.roughness:.3,emissive:x.emissive||new he(0),emissiveIntensity:x.emissiveIntensity!==void 0?x.emissiveIntensity:0,flatShading:!!x.flatShading}):new Ti(x)},d=function(){return p=p*1664525+1013904223>>>0,p/4294967296},m=function(x,w){return x+(w-x)*d()},_=function(x,w,b){return x<w?w:x>b?b:x},h=function(x,w,b){return x+(w-x)*b},g=function(x,w,b){let v=_((b-x)/(w-x),0,1);return v*v*(3-2*v)},C=function(x){return 1-Math.pow(1-_(x,0,1),3)},E=function(x){return x=_(x,0,1),x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2},ne=function(x){try{let w=x.getExtension("EXT_color_buffer_float"),b=x.getExtension("EXT_color_buffer_half_float");if(!w&&!b)return!1;let v=x.createFramebuffer(),D=x.createTexture();x.bindTexture(x.TEXTURE_2D,D),x.texParameteri(x.TEXTURE_2D,x.TEXTURE_MIN_FILTER,x.LINEAR),x.texParameteri(x.TEXTURE_2D,x.TEXTURE_MAG_FILTER,x.LINEAR),x.texImage2D(x.TEXTURE_2D,0,x.RGBA16F||x.RGBA,4,4,0,x.RGBA,x.HALF_FLOAT||5131,null),x.bindFramebuffer(x.FRAMEBUFFER,v),x.framebufferTexture2D(x.FRAMEBUFFER,x.COLOR_ATTACHMENT0,x.TEXTURE_2D,D,0);let O=x.checkFramebufferStatus(x.FRAMEBUFFER);return x.bindFramebuffer(x.FRAMEBUFFER,null),x.bindTexture(x.TEXTURE_2D,null),x.deleteFramebuffer(v),x.deleteTexture(D),O===x.FRAMEBUFFER_COMPLETE}catch(w){return!1}},Ze=function(x,w){let b=x/Math.max(w,1),v=b<.85?46:b<1.15?44:41,D=Math.tan(lo.degToRad(v)*.5),O=D*b,W=_(Math.max(1.94/D,1.52/O),4.8,10.2),Z=.08,B=_(Math.max(5.1/D,3.65/O),12.6,23),Q=b<.85?.16:.12;return{fov:v,aspect:b,giftDist:W,giftLookY:Z,treeDist:B,treeLookY:Q}},Lt=function(x){let w=new ia(x);w.compileEquirectangularShader();let b=new cc;b.background=new he(329484);let v=[{pos:[6,8,6],rot:[-.6,.7,0],size:[4.2,7.5],col:16777215,intensity:3.2},{pos:[-7,5,4],rot:[-.3,-1,0],size:[3.6,6.5],col:13692159,intensity:2.2},{pos:[0,10,-5],rot:[1.1,0,0],size:[6.5,3.8],col:16770292,intensity:2.2},{pos:[5,-3,-6],rot:[.3,2.3,0],size:[4.2,3.2],col:16754898,intensity:1.5},{pos:[-5,-2,-5],rot:[.3,-2.3,0],size:[4.2,3.2],col:10933503,intensity:1.4}];for(let O of v){let W=new zt(new Ri(O.size[0],O.size[1]),new bi({color:new he(O.col).multiplyScalar(O.intensity),side:di}));W.position.set(...O.pos),W.rotation.set(...O.rot),b.add(W)}let D=w.fromScene(b,.02);return w.dispose(),D.texture},De=function(){je++,n(12+je/ye*80)},bt=function(x){let w=atob(x),b=w.length,v=new Uint8Array(b);for(let D=0;D<b;D++)v[D]=w.charCodeAt(D);return v.buffer},S=function(x){let w=document.createElement("canvas");w.width=w.height=128;let b=w.getContext("2d");if(b.clearRect(0,0,128,128),b.translate(64,64),x){let D=b.createLinearGradient(0,-48,0,48);D.addColorStop(0,"#fff2f9"),D.addColorStop(.5,"#ff7ab8"),D.addColorStop(1,"#c82868"),b.fillStyle=D,b.beginPath(),b.moveTo(0,-50),b.quadraticCurveTo(32,-8,0,48),b.quadraticCurveTo(-32,-8,0,-50),b.fill()}else{b.strokeStyle="#eef8ff",b.lineCap="round";for(let D=0;D<6;D++)b.save(),b.rotate(D*Math.PI/3),b.lineWidth=4,b.beginPath(),b.moveTo(0,0),b.lineTo(0,-52),b.stroke(),b.lineWidth=2.6,b.beginPath(),b.moveTo(0,-24),b.lineTo(-14,-36),b.moveTo(0,-24),b.lineTo(14,-36),b.moveTo(0,-38),b.lineTo(-10,-47),b.moveTo(0,-38),b.lineTo(10,-47),b.stroke(),b.restore()}let v=new ra(w);return v.colorSpace=Ln,v},Y=function(x,w="image/png",b=!0){return new Promise(v=>{let D=x.includes("leaf"),O=()=>{De(),v(S(D))},W=!(s&&s[x])&&!!(e&&e[x]),Z=W?e[x]:"data:"+w+";base64,"+(s?s[x]:""),B=0;function Q(){try{let F=new Image,Ee=!1,$e=setTimeout(()=>{Ee||(Ee=!0,W&&B<2?(B++,Q()):O())},W?16e3:3500);F.onload=()=>{if(Ee)return;Ee=!0,clearTimeout($e);let we=new kn(F);we.colorSpace=b?Ln:Ls,we.generateMipmaps=!0,we.minFilter=wi,we.magFilter=ei,we.anisotropy=Se,we.needsUpdate=!0,De(),v(we)},F.onerror=()=>{Ee||(Ee=!0,clearTimeout($e),W&&B<2?(B++,setTimeout(Q,350*B)):O())},F.src=W&&B>0?Z+(Z.includes("?")?"&r=":"?r=")+B:Z}catch(F){O()}}Q()})},se=function(x){let w=null;return x.traverse(b=>{if(!w&&b.isMesh&&b.geometry){b.updateWorldMatrix(!0,!1);let v=b.geometry.clone();v.applyMatrix4(b.matrixWorld),w=v}}),w},ge=function(x,w){let b=null;return x.traverse(v=>{if(!b&&v.isMesh&&v.geometry&&((v.name||"").includes(w)||(v.material&&v.material.name||"").includes(w))){v.updateWorldMatrix(!0,!1);let D=v.geometry.clone();D.applyMatrix4(v.matrixWorld),b=D}}),b},ae=function(x){let w=[];return x.traverse(b=>{if(b.isMesh&&b.geometry){b.updateWorldMatrix(!0,!1);let v=b.geometry.clone();v.applyMatrix4(b.matrixWorld),w.push({name:b.name||"",geo:v})}}),w.sort((b,v)=>b.name.localeCompare(v.name)),w},At=function(x,w,b=1,v=1){let D=new ra(x);return D.wrapS=vs,D.wrapT=vs,D.repeat.set(b,v),D.anisotropy=Se,D.generateMipmaps=!0,D.minFilter=wi,D.magFilter=ei,w&&(D.colorSpace=Ln),D.needsUpdate=!0,D},wn=function(){let w=document.createElement("canvas");w.width=w.height=512;let b=document.createElement("canvas");b.width=b.height=512;let v=document.createElement("canvas");v.width=v.height=512;let D=w.getContext("2d"),O=b.getContext("2d"),W=v.getContext("2d"),Z=D.createLinearGradient(0,512,0,0);Z.addColorStop(0,"#c8d6e4"),Z.addColorStop(.45,"#e6eef7"),Z.addColorStop(.82,"#f7fbff"),Z.addColorStop(1,"#ffffff"),D.fillStyle=Z,D.fillRect(0,0,512,512),O.fillStyle="#808080",O.fillRect(0,0,512,512);let B=W.createLinearGradient(0,512,0,0);B.addColorStop(0,"#5a5a5a"),B.addColorStop(.65,"#3a3a3a"),B.addColorStop(1,"#181818"),W.fillStyle=B,W.fillRect(0,0,512,512);for(let Ee=0;Ee<512;Ee+=2){let $e=Ee/512,we=Math.sin($e*Math.PI*18)*.5+.5,Ne=Math.exp(-Math.pow(($e-.5)*6,2)),Ie=Math.round(95+we*75+Ne*65);O.fillStyle=`rgb(${Ie},${Ie},${Ie})`,O.fillRect(Ee,0,2,512);let Ue=Math.round(230+we*16+Ne*9);D.fillStyle=`rgba(${Ue},${Ue},255,0.22)`,D.fillRect(Ee,0,2,512)}let Q=13371,F=()=>(Q=Q*16807%2147483647,(Q-1)/2147483646);for(let Ee=0;Ee<6500;Ee++){let $e=F()*512,we=Math.pow(F(),1.35)*512,Ne=1-we/512,Ie=1+F()*(2.6+Ne*2.8),Ue=Math.round(170+F()*85);O.fillStyle=`rgba(${Ue},${Ue},${Ue},${.35+Ne*.55})`,O.fillRect($e,we,Ie*.75,Ie*1.45),F()<.42+Ne*.45&&(D.fillStyle=`rgba(255,255,255,${.25+Ne*.5})`,D.fillRect($e,we,Ie*.8,Ie*1.2),W.fillStyle=`rgba(18,18,18,${.45+Ne*.4})`,W.fillRect($e,we,Ie,Ie))}return{map:At(w,!0,1,1),bumpMap:At(b,!1,1,1),roughnessMap:At(v,!1,1,1)}},Zn=function(){let w=document.createElement("canvas");w.width=w.height=256;let b=document.createElement("canvas");b.width=b.height=256;let v=w.getContext("2d"),D=b.getContext("2d"),O=v.createImageData(256,256),W=D.createImageData(256,256);for(let Z=0;Z<256;Z++)for(let B=0;B<256;B++){let Q=Math.sin((B+Z)*.785)*.5+.5,F=Math.sin(B*1.57)*.25+Math.sin(Z*1.57)*.25+.5,Ee=Math.round(92+Q*96+F*42),$e=Math.round(42+(1-Q)*58),we=(Z*256+B)*4;O.data[we]=O.data[we+1]=O.data[we+2]=Ee,O.data[we+3]=255,W.data[we]=W.data[we+1]=W.data[we+2]=$e,W.data[we+3]=255}return v.putImageData(O,0,0),D.putImageData(W,0,0),{bumpMap:At(w,!1,8,8),roughnessMap:At(b,!1,8,8)}},sn=function(){let v=70/(2*Math.PI*29),D=document.createElement("canvas");D.width=2048,D.height=512;let O=D.getContext("2d");O.clearRect(0,0,2048,512);let W=ke=>{let ut=Math.sin(ke*127.1+31.7)*43758.5453;return ut-Math.floor(ut)},Z=(ke,ut)=>{let ze=Math.floor(ke),nt=ke-ze,Ye=nt*nt*(3-2*nt),Ot=(ze%ut+ut)%ut,qe=(Ot+1)%ut;return h(W(Ot),W(qe),Ye)},B=(ke,ut)=>{let ze=0,nt=.56,Ye=1;for(let Ot=0;Ot<5;Ot++){let qe=1-Math.abs(Z(ke*Ye,ut*Ye)*2-1);ze+=qe*qe*nt,Ye*=2,nt*=.48}return ze},Q=document.createElement("canvas");Q.width=2048,Q.height=256;let F=Q.getContext("2d"),Ee=[];for(let ke=0;ke<=2048;ke+=2){let ut=ke/2048,ze=(.14+.34*B(ut*9+1.4,9))*256;Ee.push([ke,256-ze])}F.save(),F.beginPath(),F.moveTo(0,256);for(let ke of Ee)F.lineTo(ke[0],ke[1]);F.lineTo(2048,256),F.closePath();let $e=F.createLinearGradient(0,256*.42,0,256);$e.addColorStop(0,"rgba(66, 98, 138, 0.78)"),$e.addColorStop(.24,"rgba(38, 66, 106, 0.86)"),$e.addColorStop(.65,"rgba(20, 40, 72, 0.92)"),$e.addColorStop(1,"rgba(13, 28, 52, 0.95)"),F.fillStyle=$e,F.fill(),F.clip();for(let ke=0;ke<28;ke++){let ut=(ke+.5)/28*2048+(W(ke*7.3)-.5)*42,ze=_(Math.round(ut/2),0,Ee.length-1),nt=Ee[ze][1],Ye=18+W(ke*3.1)*26,Ot=16+W(ke*5.9)*26,qe=F.createLinearGradient(ut,nt,ut+Ye*.3,nt+Ot);qe.addColorStop(0,"rgba(148, 184, 218, 0.34)"),qe.addColorStop(.55,"rgba(104, 144, 186, 0.14)"),qe.addColorStop(1,"rgba(40, 68, 108, 0.0)"),F.fillStyle=qe,F.beginPath(),F.moveTo(ut-Ye*.45,nt+Ot*.95),F.lineTo(ut,nt-2),F.lineTo(ut+Ye*.55,nt+Ot*.82),F.closePath(),F.fill()}F.restore();let we=F.createLinearGradient(0,256*.68,0,256);we.addColorStop(0,"rgba(46, 76, 114, 0.0)"),we.addColorStop(.6,"rgba(44, 72, 110, 0.16)"),we.addColorStop(1,"rgba(26, 48, 82, 0.24)"),F.fillStyle=we,F.fillRect(0,256*.68,2048,256*.32);let Ne=F.createLinearGradient(0,256*.72,0,256);Ne.addColorStop(0,"rgba(18, 36, 66, 0.92)"),Ne.addColorStop(1,"rgba(10, 22, 44, 0.96)"),F.fillStyle=Ne,F.beginPath(),F.moveTo(0,256);for(let ke=0;ke<=2048;ke+=4){let ut=ke/2048,ze=(.07+.16*B(ut*13+5.7,13))*256;F.lineTo(ke,256-ze)}F.lineTo(2048,256),F.closePath(),F.fill(),F.fillStyle="rgba(7, 16, 33, 0.98)",F.beginPath(),F.moveTo(0,256);for(let ke=0;ke<=2048;ke+=2){let ut=ke/2048,ze=.028+.044*Z(ut*16+3.1,16),nt=Math.pow(Math.max(0,Z(ut*160+3.1,160)*.62+Z(ut*320+11.3,320)*.38),1.4),Ye=(ze+nt*.1)*256;F.lineTo(ke,256-Ye)}F.lineTo(2048,256),F.closePath(),F.fill();let Ie=[],Ue=(ke,ut,ze)=>{let nt=(ke%1+1)%1*2048,Ye=(13.5+6.5*W(ze+1.7))*ut,Ot=Ye*(1.08+.34*W(ze+4.3))*v,qe=Ye*(.68+.2*W(ze+8.1)),Le=256-1.5-W(ze+2.9)*3.5;Ie.push({cx:nt,cw:Ot,ch:Ye,baseY:Le}),F.save(),F.translate(nt,Le-Ye*.45),F.scale(v,1);let it=Ye*2.4,lt=F.createRadialGradient(0,0,1.5,0,0,it);lt.addColorStop(0,"rgba(255, 206, 108, 0.62)"),lt.addColorStop(.45,"rgba(255, 174, 72, 0.22)"),lt.addColorStop(1,"rgba(255, 154, 58, 0.0)"),F.fillStyle=lt,F.beginPath(),F.arc(0,0,it,0,Math.PI*2),F.fill(),F.restore();let yt=Math.max(1.2,Ot*.16),xt=nt+(W(ze+9.2)>.5?1:-1)*Ot*.24;F.fillStyle="#241718",F.fillRect(xt-yt*.5,Le-Ye-qe*.92,yt,qe*.58),F.fillStyle="#1f1417",F.fillRect(nt-Ot*.5,Le-Ye,Ot,Ye+2),F.beginPath(),F.moveTo(nt-Ot*.68,Le-Ye+1),F.lineTo(nt,Le-Ye-qe),F.lineTo(nt+Ot*.68,Le-Ye+1),F.closePath(),F.fill(),F.strokeStyle="rgba(218, 234, 248, 0.88)",F.lineWidth=2,F.lineCap="round",F.lineJoin="round",F.beginPath(),F.moveTo(nt-Ot*.68,Le-Ye+.5),F.lineTo(nt,Le-Ye-qe-.6),F.lineTo(nt+Ot*.68,Le-Ye+.5),F.stroke(),F.fillStyle="#fff1be";let bn=Math.max(1.8,Ot*.2),Rn=Math.max(3.6,Ye*.34);F.fillRect(nt-Ot*.3,Le-Ye*.68,bn,Rn),F.fillRect(nt+Ot*.1,Le-Ye*.68,bn,Rn);let qt=Math.max(1.4,Ot*.15),Zt=Math.max(2.6,qe*.28);F.fillStyle="#ffe59c",F.fillRect(nt-qt*.5,Le-Ye-qe*.52,qt,Zt)},vt=[{u:.368,sc:.9,s:11},{u:.382,sc:1.18,s:12},{u:.397,sc:.86,s:13},{u:.422,sc:.78,s:14},{u:.578,sc:.8,s:21},{u:.602,sc:1.16,s:22},{u:.616,sc:.88,s:23},{u:.631,sc:.96,s:24},{u:.08,sc:.88,s:31},{u:.1,sc:1.05,s:32},{u:.22,sc:.92,s:33},{u:.24,sc:.78,s:34},{u:.76,sc:.86,s:35},{u:.78,sc:1.06,s:36},{u:.9,sc:.94,s:37},{u:.92,sc:.8,s:38}];for(let ke of vt)Ue(ke.u,ke.sc,ke.s);for(let ke of Ie)for(let ut of[-1,1]){if(W(ke.cx*.13+ut*4.7)<.35)continue;let ze=ke.cx+ut*(ke.cw*.92+1.8),nt=256-4.5-W(ke.cx*.27+ut)*2.5;F.save(),F.translate(ze,nt),F.scale(v,1);let Ye=F.createRadialGradient(0,0,.5,0,0,9.5);Ye.addColorStop(0,"rgba(255, 224, 140, 0.92)"),Ye.addColorStop(.45,"rgba(255, 186, 86, 0.34)"),Ye.addColorStop(1,"rgba(255, 160, 60, 0.0)"),F.fillStyle=Ye,F.beginPath(),F.arc(0,0,9.5,0,Math.PI*2),F.fill(),F.restore()}let ct=F.createLinearGradient(0,244,0,256);ct.addColorStop(0,"rgba(54, 84, 122, 0.0)"),ct.addColorStop(1,"rgba(78, 114, 156, 0.28)"),F.fillStyle=ct,F.fillRect(0,244,2048,12),O.drawImage(Q,0,0),O.save(),O.translate(0,512),O.scale(1,-1),O.globalAlpha=.28,"filter"in O&&(O.filter="blur(2.5px)"),O.drawImage(Q,0,0),"filter"in O&&(O.filter="none"),O.restore();for(let ke of Ie)for(let ut=0;ut<16;ut++){let ze=258.5+ut*5.8,nt=Math.exp(-ut*.2),Ye=ke.cw*(.72-ut*.018)+Math.sin(ut*2.1+ke.cx)*1.2,Ot=Math.sin(ut*1.7+ke.cx*.1)*1.1;O.fillStyle=`rgba(255, 204, 98, ${(.56*nt).toFixed(3)})`,O.fillRect(ke.cx-Ye*.5+Ot,ze,Math.max(1.2,Ye),2.8)}O.save(),O.globalCompositeOperation="destination-in";let ft=O.createLinearGradient(0,0,0,512);ft.addColorStop(0,"rgba(255,255,255,1.0)"),ft.addColorStop(.5,"rgba(255,255,255,1.0)"),ft.addColorStop(.7,"rgba(255,255,255,0.45)"),ft.addColorStop(1,"rgba(255,255,255,0.0)"),O.fillStyle=ft,O.fillRect(0,0,2048,512),O.restore();let en=new ra(D);return en.wrapS=vs,en.wrapT=xs,en.minFilter=wi,en.magFilter=ei,en.generateMipmaps=!0,en.needsUpdate=!0,en},Ci=function(){let w=document.createElement("canvas");w.width=w.height=512;let b=w.getContext("2d");b.fillStyle="#000000",b.fillRect(0,0,512,512);let v=77123,D=()=>(v=v*16807%2147483647,(v-1)/2147483646),O=(Z,B,Q,F,Ee,$e)=>{b.strokeStyle=Ee,b.lineWidth=$e,b.lineCap="round";for(let we of[-512,0,512])for(let Ne of[-512,0,512])Math.max(Z+we,Q+we)<-20||Math.min(Z+we,Q+we)>532||Math.max(B+Ne,F+Ne)<-20||Math.min(B+Ne,F+Ne)>532||(b.beginPath(),b.moveTo(Z+we,B+Ne),b.lineTo(Q+we,F+Ne),b.stroke())};b.globalCompositeOperation="lighter";for(let Z=0;Z<420;Z++){let B=D()*512,Q=D()*512,F=2+D()*14,Ee=Math.round(18+D()*52),$e=b.createRadialGradient(B,Q,0,B,Q,F);$e.addColorStop(0,`rgb(0,0,${Ee})`),$e.addColorStop(1,"rgb(0,0,0)"),b.fillStyle=$e;for(let we of[-512,0,512])for(let Ne of[-512,0,512])B+we+F<0||B+we-F>512||Q+Ne+F<0||Q+Ne-F>512||(b.beginPath(),b.arc(B+we,Q+Ne,F,0,Math.PI*2),b.fill())}for(let Z=0;Z<2400;Z++){let B=D()*512,Q=D()*512,F=.8+D()*2.2;b.fillStyle=`rgb(0,0,${Math.round(80+D()*170)})`,b.fillRect(B,Q,F,F)}for(let Z=0;Z<210;Z++){let B=D()*512,Q=D()*512,F=D()*Math.PI*2,Ee=(D()-.5)*.14,$e=6+Math.floor(D()*10),we=`rgb(0,${Math.round(35+D()*95)},0)`,Ne=.6+D()*1.4;for(let Ie=0;Ie<$e;Ie++){let Ue=10+D()*18,vt=B+Math.cos(F)*Ue,ct=Q+Math.sin(F)*Ue;O(B,Q,vt,ct,we,Ne),B=vt,Q=ct,F+=Ee+(D()-.5)*.08}}function W(Z,B,Q,F,Ee,$e){let we=Z,Ne=B,Ie=Q;for(let Ue=0;Ue<F;Ue++){let vt=14+D()*26,ct=we+Math.cos(Ie)*vt,ft=Ne+Math.sin(Ie)*vt;O(we,Ne,ct,ft,`rgb(${Math.round(44/($e+1))},0,0)`,Ee*2.4),O(we,Ne,ct,ft,`rgb(${Math.round(215/($e*.6+1))},0,0)`,Ee*.78),$e<2&&D()<.24&&W(ct,ft,Ie+(D()<.5?1:-1)*(.45+D()*.55),Math.max(3,Math.floor(F*.52)),Ee*.58,$e+1),we=ct,Ne=ft,Ie+=(D()-.5)*.4}}for(let Z=0;Z<18;Z++)W(D()*512,D()*512,D()*Math.PI*2,7+Math.floor(D()*7),1.15+D()*.9,0);return b.globalCompositeOperation="source-over",At(w,!1,1,1)},os=function(x,w,b){let v=w||Lr,D=b||Dr;x.traverse(O=>{if(!O.isMesh)return;let W=O.material&&O.material.name||O.name||"";W.includes("Velvet")||W.includes("Inside")||W.includes("InP")||W.includes("InN")||W.includes("Liner")?O.material=uo:W.includes("Ribbon")||W.includes("Bow")||W.includes("Silk")||W.includes("Rib")?O.material=D:O.material=v})},qh=function(x,w){let b={uFoilMap:{value:w},uFoilTime:{value:0},uFoilFlare:{value:0}};Rc.push(b);let v=new gi({color:new he(P?15459542:16777215),map:x,emissive:new he(16777215),emissiveMap:x,emissiveIntensity:P?.16:.3,roughness:.86,metalness:0,envMapIntensity:2.4});return v.onBeforeCompile=D=>{D.uniforms.uFoilMap=b.uFoilMap,D.uniforms.uFoilTime=b.uFoilTime,D.uniforms.uFoilFlare=b.uFoilFlare,D.fragmentShader=D.fragmentShader.replace("#include <common>",`#include <common>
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
totalEmissiveRadiance += vec3(1.0, 0.86, 0.50) * foilMask * (0.14 + 0.62 * sheenWave) + diffuseColor.rgb * uFoilFlare;`)},v},ru=function(x){let w=(Hc+1)*2,b=new Cn,v=new Float32Array(w*3),D=new Float32Array(w),O=new Float32Array(w),W=new Float32Array(w),Z=[];for(let F=0;F<Hc;F++){let Ee=F*2,$e=F*2+1,we=(F+1)*2,Ne=(F+1)*2+1;Z.push(Ee,$e,we,$e,Ne,we)}b.setAttribute("position",new Xt(v,3)),b.setAttribute("aSide",new Xt(D,1)),b.setAttribute("aU",new Xt(O,1)),b.setAttribute("aAlpha",new Xt(W,1)),b.setIndex(Z);let B=new nn({uniforms:{uTime:{value:0},uPinkMix:{value:0}},vertexShader:`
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
      `,transparent:!0,depthWrite:!1,blending:mi,side:di}),Q=new zt(b,B);return Q.frustumCulled=!1,X.add(Q),{mesh:Q,geo:b,mat:B,pos:v,side:D,uArr:O,alpha:W,isSecondary:x}},xa=function(x,w,b,v){if(b){let O=x*Math.PI*2*5.2+Math.PI+w*1.06,W=ri*1.02*Math.pow(1-x,.86)+.08,Z=vn+.22+x*(Un-.18);return[Math.cos(O)*W,Z,Math.sin(O)*W]}else{let D=h(6,4.5,v),O=x*Math.PI*2*D+w,W=1+h(.14,.05,v)*Math.pow(1-x,1.8),Z=h(1.16,1.04,v),B=ri*Z*Math.pow(1-x,.84)*W+.09*(1-x),Q=vn+.05+x*(Un+.1)+Math.sin(x*Math.PI*10)*.035*(1-x);return[Math.cos(O)*B,Q,Math.sin(O)*B]}},um=function(x,w){let v=pe+.11,D=.38;if(x<=.27){let O=E(_((x-.16)/.11,0,1));return[h(_a.x,0,O)+Math.sin(O*Math.PI)*.42,h(_a.y,v,O)+Math.sin(O*Math.PI)*.28,h(_a.z,D,O)+Math.sin(O*Math.PI)*.18]}else if(x<=.34){let O=E((x-.27)/.07),W=xa(0,w,!1,0);return[h(0,W[0],O)+Math.sin(O*Math.PI)*.28,h(v,W[1],O)+Math.sin(O*Math.PI)*.14,h(D,W[2],O)]}else{let O=_((x-.34)/.66,0,1);return xa(O,w,!1,0)}},ou=function(x,w,b,v,D,O,W,Z,B){if(x.mat.uniforms.uTime.value=Je,x.mat.uniforms.uPinkMix.value=Z,w<=.002||W<=.003){x.mesh.visible=!1;return}x.mesh.visible=!0;let{pos:Q,side:F,uArr:Ee,alpha:$e,isSecondary:we}=x;for(let Ne=0;Ne<=Hc;Ne++){let Ie=Ne/Hc,Ue=B?Ie<=Math.min(w,.56):Ie<=w,vt=xa(Ie,D,we,Z),ct=xa(Math.min(1,Ie+.0025),D,we,Z),ft=vt,en=ct;if(B){let Wn=Math.sin(Ie*46+Je*2.4)*.045,$n=Math.sin((Ie+.0025)*46+Je*2.4)*.045;ft=[vt[0]+Wn,2*pe-vt[1],vt[2]],en=[ct[0]+$n,2*pe-ct[1],ct[2]]}let ke=en[0]-ft[0],ut=en[1]-ft[1],ze=en[2]-ft[2],nt=Math.hypot(ke,ut,ze)||1;ke/=nt,ut/=nt,ze/=nt;let Ye=O.x-ft[0],Ot=O.y-ft[1],qe=O.z-ft[2],Le=Math.hypot(Ye,Ot,qe)||1;Ye/=Le,Ot/=Le,qe/=Le;let it=ut*qe-ze*Ot,lt=ze*Ye-ke*qe,yt=ke*Ot-ut*Ye,xt=Math.hypot(it,lt,yt)||1;it/=xt,lt/=xt,yt/=xt;let bn=!B&&w<.999?Math.exp(-(w-Ie)*18):0,Rn=B?g(0,.03,Ie)*Math.pow(_(1-Ie/.56,0,1),1.35):g(0,.03,Ie)*g(1,.96,Ie),qt=v*(B?1.55:1-.45*Ie)*(1+bn*.72),Zt=Ue?W*Rn*h(b,1,g(Math.max(0,w-.35),w,Ie))*(.85+bn*.75):0,on=Ne*2,pn=Ne*2+1;Q[on*3]=ft[0]-it*qt,Q[on*3+1]=ft[1]-lt*qt,Q[on*3+2]=ft[2]-yt*qt,Q[pn*3]=ft[0]+it*qt,Q[pn*3+1]=ft[1]+lt*qt,Q[pn*3+2]=ft[2]+yt*qt,F[on]=-1,F[pn]=1,Ee[on]=Ie,Ee[pn]=Ie,$e[on]=Zt,$e[pn]=Zt}x.geo.attributes.position.needsUpdate=!0,x.geo.attributes.aSide.needsUpdate=!0,x.geo.attributes.aU.needsUpdate=!0,x.geo.attributes.aAlpha.needsUpdate=!0},vi=function(x){o&&(x=""),!(!rl||x===Wm)&&(Wm=x,x?(rl.textContent=x,rl.classList.add("show")):rl.classList.remove("show"))},Tu=function(){_e==="IDLE"&&(ni.unlock(),_e="CARD_CLOSED",yn=0,ai=0,Kn=0,Gn=0,Qt=0,li=!1,wa=Aa=Ra=Ca=!1,vi(""),ni.playGiftOpen())},Eu=function(){_e==="CARD_CLOSED"&&(ni.unlock(),_e="CARD_OPEN",ai=0,vi(""),ni.playCardUnfold())},wu=function(){_e==="CARD_OPEN"&&(ni.unlock(),_e="CARD_CLOSING",Kn=0,vi(""),ni.playCardDissolve())},La=function(){ni.unlock(),Jn=(Jn+1)%cr,_e="TO_PINK",Qt=0,nl=!1,ni.playScatterTransform(!0)},Au=function(){ni.unlock(),Jn=(Jn+1)%cr,_e="TO_WHITE",Qt=0,ni.playScatterTransform(!1)},Ru=function(){_e="IDLE",yn=0,ai=0,Kn=0,Gn=0,Qt=0,li=!1,lr=0,ci=.19,Pn=me.giftDist,Bn=me.giftLookY,vi(""),ni.stopMelody()},ol=function(){let{w:x,h:w}=M(),b=Math.min(window.devicePixelRatio||1,A);me=Ze(x,w),ce.fov=me.fov,ce.aspect=me.aspect,ce.updateProjectionMatrix(),y.setPixelRatio(b),y.setSize(x,w),ue&&ue.setSize(x,w),be&&be.resolution.set(Math.max(1,Math.floor(x*.5)),Math.max(1,Math.floor(w*.5))),Ma.uniforms.uPixelRatio.value=b,Ma.uniforms.uViewportH.value=w*b,qi.uniforms.uPixelRatio.value=b,qi.uniforms.uViewportH.value=w*b,Uc.uniforms.uViewportH.value=w*b,li||(_e==="IDLE"||_e==="CARD_CLOSED"||_e==="CARD_OPEN"||_e==="CARD_CLOSING"?(Pn=me.giftDist,Bn=me.giftLookY):(Pn=me.treeDist,Bn=me.treeLookY))},Na=function(){al="",Cu=""},Bs=function(x,w,b,v,D,O,W,Z,B,Q,F,Ee,$e,we,Ne){let Ie=x<0?0:x%12;if(F<=5e-4&&ur<=5e-4)return Rs[0]=w,Rs[1]=b,Rs[2]=v,Rs[3]=0,Rs;let Ue=w,vt=b,ct=v,ft=Math.hypot(w,v)+.001,en=Math.atan2(v,w),ke=(we||0)+($e||0),ut=Math.cos(ke),ze=Math.sin(ke),nt=(qe,Le)=>qe*ut+Le*ze,Ye=(qe,Le)=>-qe*ze+Le*ut;if(Ie===0){let qe=F*(4.8+Z*2.8),Le=Math.cos(qe),it=Math.sin(qe),lt=ft+(.6+Z*4.4)*F+Math.abs(D)*.25*F,yt=w/ft*lt,xt=v/ft*lt;Ue=yt*Le-xt*it,ct=yt*it+xt*Le,vt=b+(.8+Z*3.4)*F+Math.sin(B)*.6*F}else if(Ie===1){let qe=w,Le=b-.35,it=v,lt=Math.hypot(qe,Le,it)+.001,xt=Q%5===0?2.5+.45*Math.sin(B*3):5.3+.85*Math.sin(B*3),bn=qe/lt*xt+D*.14,Rn=.85+Le/lt*xt-1.35*F*F+O*.12,qt=it/lt*xt+W*.14;Ue=h(w,bn,F),vt=h(b,Rn,F),ct=h(v,qt,F)}else if(Ie===2){let qe=Q%2,Le=.55+(1-Z*.74)*5.6+Math.sin(B)*.42,it=qe*Math.PI+Le*.74+Ee*1.45+Math.cos(B)*.26,lt=Math.cos(it)*Le,yt=Math.sin(it)*Le,xt=.35+lt*.26-yt*.18+Math.sin(B*2)*.24;Ue=h(w,nt(lt,yt),F),vt=h(b,xt,F),ct=h(v,Ye(lt,yt),F)}else if(Ie===3){let qe=(2.8+4.4*(.4+.6*(.5+.5*Math.sin(B))))*F,Le=en+F*.9,it=ft*(1+.95*F)+.45*Math.sin(B+Ee*1.8)*F;Ue=Math.cos(Le)*it,ct=Math.sin(Le)*it,vt=b+qe}else if(Ie===4){let qe=Math.min(3,Math.floor(Z*4)),Le=(1.8+qe*1.45)*(.7+.65*F),it=en+(qe%2===0?1:-1)*F*2.4,lt=vn+.7+qe*1.45+Math.sin(it*4+Ee*3)*.22*F;Ue=h(w,Math.cos(it)*Le,F),ct=h(v,Math.sin(it)*Le,F),vt=h(b,lt,F)}else if(Ie===5){let qe=Math.sin(Ee*4.4)*.44,Le=Math.cos(qe),it=Math.sin(qe),lt,yt,xt;if(Q%16===0)lt=Math.sin(B)*.12,yt=-1.35+Z*3.65,xt=.22+Math.cos(B)*.12;else{let bn=Q%2===0?1:-1,Rn=.32+.68*Math.pow(.5+.5*Math.sin(B*3.7),.55),qt=Q%5<3,Zt,on;if(qt){let $n=(.08+Z*.86)*Math.PI*.52;Zt=(1.15+4.85*Math.pow(Math.sin($n*1.35),.68))*Rn,on=.35+Zt*(.34+.44*Z)+Math.sin(Z*Math.PI)*.55}else{let $n=(.12+Z*.82)*Math.PI*.48;Zt=(.85+3.15*Math.pow(Math.sin($n*1.55),.72))*Rn,on=-.15-Zt*(.28+.42*(1-Z))-Math.sin(Z*Math.PI)*.35}let pn=bn*Zt,Wn=Math.cos(B*2.1)*.18;lt=pn*Le,xt=Math.abs(pn)*it*.72+Wn,yt=.45+on}Ue=h(w,nt(lt,xt),F),vt=h(b,yt,F),ct=h(v,Ye(lt,xt),F)}else if(Ie===6){let qe=Q%3-1,Le=(Z-.5)*12.2+Math.sin(B)*.9,it=Le,lt=.45+Le*.42+qe*1.15+Math.sin(Le*.65-Ee*3.2)*.75+Math.cos(B)*.45,yt=Math.sin(Le*.45+B)*1.6;Ue=h(w,nt(it,yt),F),vt=h(b,lt,F),ct=h(v,Ye(it,yt),F)}else if(Ie===7){let qe=Math.sin(_(Ee/1.15,0,1)*Math.PI),Le=g(.85,1.85,Ee)*(1-g(2.15,4.35,Ee));if(Ee<1.05){let it=1-qe*.92;Ue=w*it,vt=h(.35,b,it),ct=v*it}else{let it=en+Le*1.4,lt=ft+(3.2+Math.hypot(D,W)*.65)*Le;Ue=Math.cos(it)*lt,ct=Math.sin(it)*lt,vt=b+O*1.35*Le}}else if(Ie===8){let qe=1.2+(1-Z)*4.8+Math.abs(D)*.38,Le=en+F*1.8,it=Math.cos(Le)*qe,lt=Math.sin(Le)*qe,yt=pe+.14+Math.abs(Math.sin(B+Ee*2.2))*.55;Ue=h(w,it,F),vt=h(b,yt,F),ct=h(v,lt,F)}else if(Ie===9){let qe,Le,it;if(Q%6===0){let lt=Math.acos(_(1-2*Z,-1,1)),yt=B*2+Ee*1.5,xt=1.35;qe=xt*Math.sin(lt)*Math.cos(yt),Le=.55+xt*Math.cos(lt),it=xt*Math.sin(lt)*Math.sin(yt)}else{let lt=Q%2,yt=3.4+(lt===0?1.4:.6)+Math.sin(B*3)*.42,xt=en+(lt===0?1:-1)*Ee*2.4,bn=Math.cos(xt)*yt,Rn=Math.sin(xt)*yt,qt=lt===0?.52:-.52;qe=bn*Math.cos(qt),Le=.55+bn*Math.sin(qt)+Math.cos(B)*.12,it=Rn*.72}Ue=h(w,nt(qe,it),F),vt=h(b,Le,F),ct=h(v,Ye(qe,it),F)}else if(Ie===10){let qe=Q%6,Le=qe*(Math.PI/3)+Ee*.36,it=Math.cos(Le),lt=Math.sin(Le),yt,xt,bn,Rn=Q%10;if(Rn<4){let qt=.45+Z*4.95,Zt=Math.sin(B*5)*.14;yt=it*qt-lt*Zt,xt=.55+lt*qt+it*Zt,bn=Math.cos(B)*.28}else if(Rn<8){let qt=Rn<6?2.15:3.55,Zt=Rn%2===0?1:-1,on=(.15+Z*.85)*(Rn<6?1.55:1.15),pn=Le+Zt*(Math.PI/3);yt=it*qt+Math.cos(pn)*on+Math.sin(B)*.08,xt=.55+lt*qt+Math.sin(pn)*on+Math.cos(B)*.08,bn=Math.sin(B*2)*.25}else{let qt=(qe+1)%6*(Math.PI/3)+Ee*.36,Zt=1.65;yt=h(it*Zt,Math.cos(qt)*Zt,Z),xt=.55+h(lt*Zt,Math.sin(qt)*Zt,Z),bn=Math.sin(B)*.22}Ue=h(w,nt(yt,bn),F),vt=h(b,xt,F),ct=h(v,Ye(yt,bn),F)}else{let qe=Q%2,Le=(Z-.5)*11.6+Math.sin(B)*.65,it=(qe===0?1.35:-.55)+Math.sin(Le*.68-Ee*3.2+qe*1.8)*1.65+Math.cos(B*2)*.42,lt=Math.cos(Le*.52+Ee*2.2)*1.6+Math.sin(B)*.45;Ue=h(w,nt(Le,lt),F),vt=h(b,it,F),ct=h(v,Ye(Le,lt),F)}let Ot=0;if(ur>.001){let qe=Vr(Q*.61803398875+.137),Le=Ne===2?.38:Ne===1?.085:qx;if(qe<Le){let it=qe/Le,lt=Vr(Q*.7548776662+.311),yt=Vr(Q*.569840291+.773),xt=Vr(Q*.4655712319+.529),bn=yt*.85,Rn=C(_((Ee-.05-bn*.72)/1.15,0,1)),qt=E(_((Ee-1.92-bn*.46)/1.9,0,1)),Zt=Rn*(1-qt);if(Zt>.002){let on;it<.18?on=h(Ne===1?2.45:Ne===2?2.25:1.75,Ne?3.95:3.25,lt):it<.56?on=h(Ne?3.95:3.25,6.45,lt):on=h(6.45,9.85,lt);let pn=on*Pu,Wn=pn*Iu,$n=(Ue-ll)*fl+(vt-hl)*Lu+(ct-ul)*dl,Cs=(Ue-ll)*Du+(vt-hl)*pl+(ct-ul)*Nu,Di=Math.atan2(Cs+(xt-.5)*2.4,$n+(lt-.5)*2.4)+(yt-.5)*.9,Ps=it<.18?.58:it<.56?.34:.16,Fa=it<.18?1.18:1.08,fr=h(Ps,Fa,Math.pow(xt,.72)),Oa=1+.26*Math.pow(Zt,1.8)*(it<.18?1.15:.65),_o=Math.cos(Di)*fr*Oa,Yr=Math.sin(Di)*fr*Oa,xl=ll-Xm*on+fl*(_o*Wn)+Du*(Yr*pn),Hu=hl-Ym*on+Lu*(_o*Wn)+pl*(Yr*pn),_l=ul-qm*on+dl*(_o*Wn)+Nu*(Yr*pn),vo=Math.sin(Zt*Math.PI)*(.28+.38*lt)*(Q%2===0?1:-1),qr=Zt*Zt*(3-2*Zt);Ue=h(Ue,xl,qr)+fl*(Math.cos(Di+1.57)*vo*Wn*.2),vt=h(vt,Hu,qr)+pl*(Math.sin(Di+1.57)*vo*pn*.2),ct=h(ct,_l,qr)+dl*(Math.cos(Di+1.57)*vo*Wn*.2),Ot=Zt*(it<.18?1:it<.56?.7:.35)}}}return Rs[0]=Ue,Rs[1]=vt,Rs[2]=ct,Rs[3]=Ot,Rs},Vr=function(x){return x-Math.floor(x)},Zx=function(x,w,b,v,D){let O=b?g(.06,.36,x)*(1-g(1.55,2.35,x)):0,W=b?g(2.15,2.75,x)*(1-g(3.35,4.1,x))*.58:0,Z=(v||0)*.85,B=Math.max(O,W,Z);if(xo.visible=B>.005,!xo.visible)return;let Q=Z>Math.max(O,W),F=Q?0:w;Uu.uniforms.uColorA.value.setRGB(h(.68,1,F),h(.9,.48,F),h(1,.78,F)),Uu.uniforms.uColorB.value.setRGB(1,h(.99,.88,F),h(1,.95,F));let Ee=Math.tan(lo.degToRad(ce.fov)*.5),$e=ce.aspect,we=Q?!0:O>=W,Ne=Q?D||0:x;for(let Ie=0;Ie<Gr;Ie++){let Ue=Zm[Ie],vt=we?Vr(Ue.phase+Ne*Ue.speed*(Q?.68:.82)):1-Vr(Ue.phase+Ne*Ue.speed*.7),ct=-h(13.5,.65,Math.pow(vt,1.65)),ft=ct-Ue.len*(.55+1.15*vt),en=Math.abs(ct)*Ee,ke=Math.abs(ft)*Ee,ut=Ue.ring*(.65+.58*vt),ze=Ue.cosA*ut*en*$e,nt=Ue.sinA*ut*en,Ye=Ue.cosA*ut*.82*ke*$e,Ot=Ue.sinA*ut*.82*ke,qe=-Ue.sinA*Ue.thick*Math.abs(ct)*.34,Le=Ue.cosA*Ue.thick*Math.abs(ct)*.34,it=-Ue.sinA*Ue.thick*Math.abs(ft)*.14,lt=Ue.cosA*Ue.thick*Math.abs(ft)*.14,yt=Math.sin(vt*Math.PI)*B*(.24+.3*Ue.tint),xt=Ie*4;Li[xt*3]=Ye-it,Li[xt*3+1]=Ot-lt,Li[xt*3+2]=ft,Li[(xt+1)*3]=Ye+it,Li[(xt+1)*3+1]=Ot+lt,Li[(xt+1)*3+2]=ft,Li[(xt+2)*3]=ze-qe,Li[(xt+2)*3+1]=nt-Le,Li[(xt+2)*3+2]=ct,Li[(xt+3)*3]=ze+qe,Li[(xt+3)*3+1]=nt+Le,Li[(xt+3)*3+2]=ct,Ua[xt]=Ua[xt+1]=Ua[xt+2]=Ua[xt+3]=yt}Xr.attributes.position.needsUpdate=!0,Xr.attributes.aAlpha.needsUpdate=!0},Kx=function(){if(_e!=="TO_PINK"&&_e!=="TO_WHITE")return{scatter:0,pinkMix:0,whiteTreeVis:1,pinkLeafVis:0,pinkBloomWave:0,pinkCrownAppear:0,whiteCrownFade:1,ribbonProg:1,ribbonPink:0,ribbonFade:1};let x=Qt,w=C(_(x/1.7,0,1)),b=E(_((x-1.85)/2.6,0,1)),v=w*(1-b);if(_e==="TO_PINK"){let D=g(.35,2.35,x),O=1-g(.75,1.85,x),W=g(1.15,2.45,x),Z=_((x-1.8)/2.85,0,1.35),B=g(4,5.35,x),Q=1-g(0,.85,x),F=1-g(0,.9,x),Ee=_((x-3.3)/2,0,1);return{scatter:v,pinkMix:D,whiteTreeVis:O,pinkLeafVis:W,pinkBloomWave:Z,pinkCrownAppear:B,whiteCrownFade:Q,ribbonProg:x<2.2?1:Ee,ribbonPink:x<2.2?g(.4,1.4,x):1,ribbonFade:x<2.2?F:g(3.3,3.8,x)}}else{let D=1-g(.35,2.35,x),O=g(1.15,2.45,x),W=1-g(.75,1.85,x),Z=1.35,B=1-g(0,.85,x),Q=g(3.95,5.3,x),F=1-g(0,.9,x),Ee=_((x-3.3)/2,0,1);return{scatter:v,pinkMix:D,whiteTreeVis:O,pinkLeafVis:W,pinkBloomWave:Z,pinkCrownAppear:B,whiteCrownFade:Q,ribbonProg:x<2.2?1:Ee,ribbonPink:x<2.2?1-g(.4,1.4,x):0,ribbonFade:x<2.2?F:g(3.3,3.8,x)}}},Mn=function(x,w,b,v,D,O,W,Z,B,Q,F,Ee=0){Xc[x*3]=w,Xc[x*3+1]=b,Xc[x*3+2]=v,va[x*4]=O,va[x*4+1]=W,va[x*4+2]=Z,va[x*4+3]=B,bm[x]=D,Tm[x]=Q,Em[x]=F,wm[x]=Ee},Bu=function(x,w){w<=0||(typeof ya.clearUpdateRanges=="function"&&(ya.clearUpdateRanges(),ya.addUpdateRange(x*3,w*3),Yc.clearUpdateRanges(),Yc.addUpdateRange(x*4,w*4),qc.clearUpdateRanges(),qc.addUpdateRange(x,w),Zc.clearUpdateRanges(),Zc.addUpdateRange(x,w),Kc.clearUpdateRanges(),Kc.addUpdateRange(x,w),Jc.clearUpdateRanges(),Jc.addUpdateRange(x,w)),ya.needsUpdate=!0,Yc.needsUpdate=!0,qc.needsUpdate=!0,Zc.needsUpdate=!0,Kc.needsUpdate=!0,Jc.needsUpdate=!0)},Jx=function(){try{let x=[st,St,On,Nn,Pi,An,Ts,Vn,cs,Xi,Yi,ls,Es,ws,Ii,As,tl,$c,...hs],w=x.map(b=>b.visible);for(let b of x)b.visible=!0;y.compile(X,ce);for(let b=0;b<x.length;b++)x[b].visible=w[b]}catch(x){}},$m=function(x){if($)return;window.__XMAS_BOOTED__=!0,requestAnimationFrame($m);let w=zu===null?16.6:_(x-zu,1,100),b=_(w*.001,0,.05);zu=x,ku(b,w)},ku=function(x,w=16.6){if($)return;window.__XMAS_BOOTED__=!0,gl++;let b=M();if(b.w>10&&b.h>10&&(b.w!==I||b.h!==U)&&(I=b.w,U=b.h,ol()),Je+=x,cl=h(cl,w,.08),!o&&!l&&gl>30&&A>1.25&&(cl>29.5?(Da++,Da>=45&&(A=A>1.6?1.5:1.25,Da=0,ol())):Da=Math.max(0,Da-1)),_e==="CARD_CLOSED")yn+=x,yn>=1.5&&vi("\u70B9\u51FB\u706B\u6F06\uFF0C\u5C55\u5F00\u5723\u8BDE\u8D3A\u5361"),li||(Pn=me.giftDist,ci=.2,Bn=me.giftLookY);else if(_e==="CARD_OPEN")yn+=x,ai+=x,ai>=.85&&vi("\u8F7B\u70B9\u6536\u8D77\u8D3A\u5361\uFF0C\u5F00\u542F\u5723\u8BDE\u6811"),li||(Pn=me.giftDist,ci=.2,Bn=me.giftLookY);else if(_e==="CARD_CLOSING")yn+=x,Kn+=x,vi(""),li||(Pn=me.giftDist,ci=.2,Bn=me.giftLookY),Kn>=1.65&&(_a.copy(Zi),Na(),_e="WHITE",Gn=2.85);else if(_e==="WHITE"){if(Gn+=x,vi(""),!wa&&Gn>=3.4&&(wa=!0,ni.playSnowflakeAscent()),!Aa&&Gn>=5.8&&(Aa=!0,ni.playTreeBloom()),!Ra&&Gn>=11.8&&(Ra=!0,ni.playTreeCrown()),!Ca&&Gn>=12.8&&(Ca=!0,ni.startMelody()),!li&&Gn<10.5){let Ce=E(g(3.2,9.2,Gn));Pn=h(me.giftDist,me.treeDist,Ce),ci=h(.2,.11,Ce),Bn=h(me.giftLookY,me.treeLookY,Ce)}}else _e==="TO_PINK"||_e==="TO_WHITE"?(Gn+=x,Qt+=x,vi(""),_e==="TO_PINK"&&!nl&&Qt>=3.2&&(nl=!0,ni.playPinkBloom())):(vi(""),li||(Pn=me.giftDist,ci=.2,Bn=me.giftLookY));let v=Kx(),D=_e==="CARD_CLOSED"||_e==="CARD_OPEN"||_e==="CARD_CLOSING",O=_e==="WHITE"||_e==="TO_PINK"||_e==="TO_WHITE",W=O?Gn:0;Pa=h(Pa,lr,1-Math.exp(-x*6)),zr=h(zr,ci,1-Math.exp(-x*6)),hr=h(hr,Pn,1-Math.exp(-x*3.8)),kr=h(kr,Bn,1-Math.exp(-x*3.8));let Z=_e==="TO_PINK"||_e==="TO_WHITE",B=_e==="CARD_CLOSING"?Kn-.72:_e==="WHITE"?.93+(W-2.85):-1,Q=B>0&&B<4.4?g(0,.65,B)*(1-g(1.95,3.65,B)):0,F=B>0&&B<4.6?g(0,.75,B)*(1-g(2.2,4.1,B)):0,Ee=B>0&&B<1.15?Math.exp(-B*6.2)*Math.sin(B*28)*.08:0;ur=Z?g(.04,.82,Qt)*(1-g(2.45,4.15,Qt)):0;let $e=Z?g(.06,.65,Qt)*(1-g(3.15,4.45,Qt)):0,we=Z?Math.exp(-Qt*6.8)*Math.sin(Qt*34)*.14:0,Ne=Pa+Math.sin(Qt*1.45)*.16*$e+Math.sin(Math.max(0,B)*1.35)*.12*F,Ie=zr+Math.sin(Qt*2.15)*.048*$e+Math.sin(Math.max(0,B)*1.75)*.036*F,Ue=hr-1.65*Math.sin(_(Qt/3,0,1)*Math.PI)*$e+(we+Ee)*1.25,vt=kr+(we+Ee)*.3;ce.position.set(Math.sin(Ne)*Math.cos(Ie)*Ue,vt+Math.sin(Ie)*Ue,Math.cos(Ne)*Math.cos(Ie)*Ue),ce.lookAt(0,vt,0);let ct=me.fov+13.5*ur+9*Q;Math.abs(ce.fov-ct)>.01&&(ce.fov=ct,ce.updateProjectionMatrix()),ce.updateMatrixWorld();let ft=P?1:0,en=O?_e==="WHITE"?C(_((W-3.9)/3.2,0,1))*30:30:0,ke=O?_e==="WHITE"?g(4.25,9.6,W):1:0,ut=O?_e==="WHITE"?g(5.05,10.2,W):1:0;X.background.setRGB(h(.012,.056,v.pinkMix)*ke,h(.028,.016,v.pinkMix)*ke,h(.068,.064,v.pinkMix)*ke),st.visible=ke>.004,st.visible&&(Be.uniforms.uTime.value=Je,Be.uniforms.uPinkMix.value=v.pinkMix,Be.uniforms.uWorldVis.value=ke,Be.uniforms.uLinearize.value=ft),St.visible=ut>.004,St.visible&&(at.uniforms.uTime.value=Je,at.uniforms.uPinkMix.value=v.pinkMix,at.uniforms.uWorldVis.value=ut,at.uniforms.uLinearize.value=ft),On.visible=en>.02,On.visible&&(Gt.uniforms.uTime.value=Je,Gt.uniforms.uPinkMix.value=v.pinkMix,Gt.uniforms.uTreeGlow.value=h(.32,1,g(5.4,9.8,W)),Gt.uniforms.uRippleT.value=_e==="WHITE"&&W>=3.9&&W<=7.5?_((W-3.9)/3.45,0,1):0,Gt.uniforms.uFreezeR.value=en,Gt.uniforms.uLinearize.value=ft),ot.color.setRGB(1,h(.98,.78,v.pinkMix),h(1,.88,v.pinkMix)),Pe.color.setRGB(h(.62,1,v.pinkMix),h(.84,.28,v.pinkMix),h(1,.62,v.pinkMix)),gt.color.setRGB(h(.75,.95,v.pinkMix),h(.86,.48,v.pinkMix),h(1,.7,v.pinkMix)),Ae.color.setRGB(h(.86,1,v.pinkMix),h(.93,.8,v.pinkMix),h(1,.9,v.pinkMix)),Ae.groundColor.setRGB(h(.12,.24,v.pinkMix),h(.18,.07,v.pinkMix),h(.28,.16,v.pinkMix)),wt.color.setRGB(1,h(.96,.84,v.pinkMix),h(1,.92,v.pinkMix)),Mt.color.setRGB(h(.7,1,v.pinkMix),h(.88,.32,v.pinkMix),h(1,.64,v.pinkMix)),Mt.intensity=O?(1.55+.35*Math.sin(Je*2.2))*(1-v.scatter*.6):.65;let ze=O?Math.max(0,Gn-3.6)*.11:0,nt=Math.cos(ze),Ye=Math.sin(ze),Ot=O?_((W-1)/10.8,0,1):0,qe=_e==="WHITE"?_((Ot-.34)/.66,0,1):v.ribbonProg,Le=O?_((W-5.8)/6,0,1.15):0,it=O?g(11.35,12.95,W):0,lt=O?g(5,8.2,W):0;qi.uniforms.uTime.value=Je,qi.uniforms.uPinkMix.value=v.pinkMix,qi.uniforms.uWorldVis.value=ut,qi.uniforms.uSnowActVis.value=h(.38,1,ke),qi.uniforms.uFreezeR.value=en,qi.uniforms.uFloorVis.value=O?g(5.2,8.2,W):0,qi.uniforms.uReflectVis.value=O?lt*(1-v.scatter*.65):0,qi.uniforms.uTreeWaveH.value=_e==="WHITE"?Le:1.5,qi.uniforms.uSpinOffset.value=ze;let yt=ce.matrixWorld.elements,xt=yt[12],bn=yt[13],Rn=yt[14],qt=yt[0],Zt=yt[1],on=yt[2],pn=yt[4],Wn=yt[5],$n=yt[6],Cs=yt[8],Di=yt[9],Ps=yt[10];{let Ce=(j,Oe)=>j*nt+Oe*Ye,xe=(j,Oe)=>-j*Ye+Oe*nt;ll=Ce(xt,Rn),hl=bn,ul=xe(xt,Rn),fl=Ce(qt,on),Lu=Zt,dl=xe(qt,on),Du=Ce(pn,$n),pl=Wn,Nu=xe(pn,$n),Xm=Ce(Cs,Ps),Ym=Di,qm=xe(Cs,Ps),Pu=Math.tan(lo.degToRad(ce.fov)*.5),Iu=ce.aspect}ml.color.setRGB(h(.86,1,v.pinkMix),h(.95,.72,v.pinkMix),h(1,.88,v.pinkMix)),ml.intensity=1.25*ur+1.65*Q,Zx(Qt,v.pinkMix,Z,Q,Math.max(0,B)),Fr.visible=!1;let Fa=Math.sin(Je*1.55)*.038,fr=1,Oa=Math.sin(Je*.45)*.28+.52,_o=0,Yr=.33,xl=0,Hu=0,_l=0,vo=0,qr=0,Vu=0;if(_e==="IDLE")oi.visible=!0,Hm&&(fr=1.04+Math.sin(Je*5)*.008,Yr=.37,qr=.75);else if(_e==="CARD_CLOSED"&&yn<1.24){if(oi.visible=!0,yn<.26){let j=yn/.26;_o=Math.sin(j*Math.PI*4)*.06*(1-j*.3),fr=1+Math.sin(j*Math.PI)*.045}let Ce=C(_((yn-.14)/.46,0,1)),xe=E(_((yn-.42)/.78,0,1));Yr=.33+Ce*.54,xl=-Ce*.22,_l=-Ce*.28,vo=Ce*.22,Fa+=xe*.28,Oa+=xe*xe*Math.PI*1.65,fr*=Math.max(1e-4,1-Math.pow(xe,1.35)),Vu=g(.38,.96,yn)*1.45,qr=g(.18,.58,yn)*(1-g(.95,1.24,yn))*2.6}else oi.visible=!1,fr=0;oi.visible?(oi.position.set(0,Fa,0),oi.rotation.set(0,Oa,_o),oi.scale.setScalar(fr),Ur.position.set(xl,Yr,Hu),Ur.rotation.set(_l,0,vo),Lr.color.setRGB(.86,.9,.96),Lr.emissive.setRGB(1,.88,.56),Lr.emissiveIntensity=Vu*.85,Dr.color.setRGB(.96,.98,1),Dr.emissive.setRGB(1,.9,.6),Dr.emissiveIntensity=Vu,Nr.color.setRGB(1,.9,.66),Nr.intensity=qr):Nr.intensity=0;let jm=O?C(g(7.8,10.6,W))*(1-v.scatter*.45):0;if(jm>.005){jt.color.setRGB(h(.82,.98,v.pinkMix),h(.9,.68,v.pinkMix),h(.98,.84,v.pinkMix)),rn.color.setRGB(h(.94,1,v.pinkMix),h(.97,.82,v.pinkMix),h(1,.91,v.pinkMix)),ln.color.setRGB(1,h(.99,.88,v.pinkMix),h(1,.94,v.pinkMix)),ln.emissive.setRGB(h(.28,.62,v.pinkMix),h(.42,.22,v.pinkMix),h(.56,.4,v.pinkMix)),Hn.color.setRGB(h(.74,.96,v.pinkMix),h(.85,.58,v.pinkMix),h(.98,.78,v.pinkMix)),Hn.emissive.setRGB(h(.22,.56,v.pinkMix),h(.36,.16,v.pinkMix),h(.52,.36,v.pinkMix)),tn.color.setRGB(1,h(.96,.84,v.pinkMix),h(1,.92,v.pinkMix));let Ce=ze*.35;It.rotation.y=Ce,ht.rotation.y=Ce;for(let xe=0;xe<_i.length;xe++){let j=_i[xe],Oe=j.spec.sc*jm,te=pe+Oe*.42;j.group.visible=!0,j.group.scale.setScalar(Oe),j.group.position.y=te,j.refGroup.visible=!0,j.refGroup.scale.set(Oe,-Oe*.92,Oe),j.refGroup.position.y=pe-Oe*.4}}else for(let Ce=0;Ce<_i.length;Ce++)_i[Ce].group.visible=!1,_i[Ce].refGroup.visible=!1;Nn.visible=lt>.005,Nn.visible&&(as.uniforms.uTime.value=Je,as.uniforms.uPinkMix.value=v.pinkMix,as.uniforms.uAlpha.value=lt),Pi.visible=ut>.005,Pi.visible&&(hn.uniforms.uPinkMix.value=v.pinkMix,hn.uniforms.uAlpha.value=ut*.56);let Qm=vn+Un+.16,$x=Math.tan(lo.degToRad(me.fov)*.5),Ba=Math.min(hr*.58,3.25),vl=Ba*$x,e0=vl*ce.aspect,us=Math.min(e0*1.46/Dt,vl*1.24/dn),dr=Math.min(e0*1.78/(Dt*2.04),vl*1.26/dn);hi=us;let Gu=vl*.02,yo=xt-Cs*Ba+pn*Gu,Mo=bn-Di*Ba+Wn*Gu,So=Rn-Ps*Ba+$n*Gu;if(D&&(_e!=="CARD_CLOSED"||yn>=.8)){An.visible=!0,da.intensity=P?.52:.78,po.position.set(Math.sin(Je*1.15)*1.35,.32+Math.cos(Je*.85)*.34,1.35),po.intensity=P?1.15:1.45;let Ce=0,xe=-Dt*.5,j=us,Oe=1,te=P?.16:.3,Re=0,re=0;if(_e==="CARD_CLOSED"){let ve=C(_((yn-.8)/.92,0,1));An.position.set(h(0,yo,ve),h(.26,Mo,ve)+Math.sin(Je*1.1)*.015*ve,h(0,So,ve)),Jm.copy(ce.quaternion),An.quaternion.copy(Jm),An.rotateY((1-ve)*Math.PI*.58+Math.sin(Je*.85)*.085*ve),An.rotateX(Math.sin(Je*1.1)*.032*ve),j=h(.14,us,ve),Ss.scale.setScalar(j),Ss.position.set(-Dt*.5*j,0,0),bs.rotation.y=0,Wi.visible=!0;let He=1+Math.sin(Je*3.4)*.045*g(1.3,1.8,yn);Wi.scale.setScalar(.132*He),Wi.position.set(Dt*.875,-.02,ti+.006),jp.emissiveIntensity=.24+.14*(.5+.5*Math.sin(Je*3.4)),Ts.visible=!1}else if(_e==="CARD_OPEN"){let ve=E(_((ai-.1)/1.02,0,1)),He=_(ai/.32,0,1);if(An.position.set(yo,Mo+Math.sin(Je*1.15)*.015,So),An.quaternion.copy(ce.quaternion),An.rotateY(Math.sin(Je*.65)*.055),An.rotateX(Math.sin(Je*.9)*.02),Ce=-Math.PI*.91*ve,j=h(us,dr,ve),xe=h(-Dt*.5,0,ve),Ss.scale.setScalar(j),Ss.position.set(xe*j,0,0),bs.rotation.y=Ce,He<.99){Wi.visible=!0;let oe=.132*(1+Math.sin(He*Math.PI)*.28)*(1-C(He));Wi.scale.setScalar(Math.max(1e-4,oe)),Wi.position.set(Dt*.875,-.02,ti+.006+He*.14)}else Wi.visible=!1;Ts.visible=!1}else{let ve=E(_(Kn/.68,0,1));Oe=1-E(_((Kn-.78)/.56,0,1)),An.position.set(yo,Mo,So),An.quaternion.copy(ce.quaternion),An.rotateY(Math.sin(Kn*4.5)*.05*(1-ve)),Zi.copy(An.position),Ce=h(-Math.PI*.91,0,ve),j=h(dr,us*.96,ve)*Math.max(1e-4,Oe),xe=h(0,-Dt*.5,ve),Ss.scale.setScalar(j),Ss.position.set(xe*j,0,0),bs.rotation.y=Ce,Wi.visible=!1;let He=g(.55,1.05,Kn),oe=1-g(1.12,1.56,Kn);Re=He*1.25,re=He*oe*.58,Ts.visible=re>.005,Qp.uniforms.uAlpha.value=re,Ts.scale.setScalar(h(.55,1.18,g(.55,1.3,Kn))),da.intensity=h(P?.52:.78,1.45,He)*oe,po.intensity*=oe}for(let ve=0;ve<3;ve++)bx[ve].emissiveIntensity=te;Zh.emissiveIntensity=(P?.34:.48)+Re;for(let ve=0;ve<Rc.length;ve++)Rc[ve].uFoilTime.value=Je,Rc[ve].uFoilFlare.value=Re}else An.visible=!1,Ts.visible=!1,da.intensity=0,po.intensity=0;let yl=1-g(.28,.92,it);if(_e==="CARD_CLOSING"&&Kn>=.98){let Ce=C(_((Kn-.98)/.52,0,1));Vn.visible=!0,Vn.position.copy(Zi);let xe=1+.14*Math.sin(Je*8);Vn.scale.setScalar(Ce*xe*1.05),Ic.lookAt(ce.position),pa.uniforms.uTime.value=Je,pa.uniforms.uAlpha.value=Ce*1.15,Lc.intensity=2.6*Ce}else if(_e==="WHITE"&&yl>.005){let Ce=um(Ot,ze);Vn.visible=!0,Vn.position.set(h(Ce[0],0,it),h(Ce[1],Qm,it),h(Ce[2],.08,it));let xe=1+.1*Math.sin(Je*6.5);Vn.scale.setScalar(yl*xe*.96),Ic.lookAt(ce.position),pa.uniforms.uTime.value=Je,pa.uniforms.uAlpha.value=yl*1.1,Lc.intensity=2.4*yl}else Vn.visible=!1,Lc.intensity=0;jh.visible=!1;let t0=_e==="WHITE"?g(.16,1,it):Math.max(v.whiteCrownFade,v.pinkCrownAppear);if(O&&t0>.005){let Ce=C(t0),xe=v.pinkMix;cs.visible=!0,cs.position.set(0,Qm-.01,h(.15,.14,xe)),cs.scale.setScalar(h(.45,.38,xe)*Ce),cs.rotation.set(0,0,0),Ht.color.setRGB(h(.9,1,xe),h(.96,.72,xe),h(1,.88,xe)),Ht.intensity=1.38*Ce,mo.color.setRGB(h(.97,1,xe),h(.99,.52,xe),h(1,.78,xe)),mo.sheenColor&&mo.sheenColor.setRGB(h(.84,1,xe),h(.94,.82,xe),h(1,.92,xe)),mo.emissive.setRGB(h(.5,1,xe),h(.76,.28,xe),h(1,.62,xe)),mo.emissiveIntensity=h(.27,.3,xe)+.04*Math.sin(Je*2),go.color.setRGB(1,h(1,.78,xe),h(1,.9,xe)),go.sheenColor&&go.sheenColor.setRGB(1,h(1,.92,xe),h(1,.97,xe)),go.emissive.setRGB(h(.66,1,xe),h(.86,.5,xe),h(1,.76,xe)),go.emissiveIntensity=h(.36,.38,xe)+.05*Math.sin(Je*2.3),Qh.color.setRGB(h(.94,1,xe),h(.97,.84,xe),h(1,.78,xe)),Qh.emissive.setRGB(h(.45,.85,xe),h(.68,.48,xe),h(.9,.6,xe)),Dc.color.setRGB(1,h(1,.96,xe),h(1,.98,xe)),Dc.emissive.setRGB(h(.8,1,xe),h(.92,.76,xe),h(1,.88,xe)),Dc.emissiveIntensity=.56+.1*Math.sin(Je*2.4),Uc.uniforms.uTime.value=Je,Uc.uniforms.uPinkMix.value=xe}else cs.visible=!1,Ht.intensity=0;let Rt=O&&(_e==="WHITE"&&W>=12.6||(_e==="TO_PINK"||_e==="TO_WHITE")&&Qt>=5.5),n0=Rt?_e==="TO_PINK"?"PINK":"WHITE":"",za=!Rt||al!==n0,i0=O&&Le>.001&&v.whiteTreeVis>.005;if(Xi.visible=i0,i0)if(Rt&&!za)Xi.rotation.y=-ze;else{Xi.rotation.y=Rt?-ze:0;let Ce=Rt?1:nt,xe=Rt?0:Ye,j=Rt?0:ze;for(let Oe=0;Oe<Oc;Oe++){let te=sm[Oe],Re=_(_e==="WHITE"?(Le-te.t*.88)/.24:v.whiteTreeVis*1.35-te.t*.4,0,1);if(Re<=.002){mt.scale.setScalar(0),mt.updateMatrix(),Xi.setMatrixAt(Oe,mt.matrix);continue}let re=C(Re),ve=te.cx,He=te.cy,oe=te.cz,_t=te.scale*re*v.whiteTreeVis,Et=0;if(_e==="WHITE"&&Re<.999){let Jt=(1-re)*2.1,Fn=Math.cos(Jt),Ki=Math.sin(Jt),Ni=ve*h(1.38,1,re),Ui=oe*h(1.38,1,re);ve=Ni*Fn-Ui*Ki,oe=Ni*Ki+Ui*Fn,He-=(1-re)*.4}else if(v.scatter>.001||ur>.001){let Jt=Bs(Jn,ve,He,oe,te.scX,te.scY,te.scZ,te.t,te.phase,Oe,v.scatter,Qt,ze,Ne,1);ve=Jt[0],He=Jt[1],oe=Jt[2],Et=Jt[3],_t*=h(1,.86,Et)}let Ct=ve*Ce-oe*xe,Kt=ve*xe+oe*Ce,mn=Rt?0:Math.sin(Je*1.4+te.phase)*.03,an=te.yaw+j,Tn=te.droopAng+mn,In=Math.cos(Tn);mt.position.set(Ct,He,Kt),mt.up.set(0,1,0),mt.lookAt(Ct-Math.cos(an)*In,He-Math.sin(Tn),Kt-Math.sin(an)*In),mt.rotateZ(te.roll+v.scatter*2.4+Et*2.8),(v.scatter>.001||Et>.001)&&mt.rotateX(v.scatter*2.2+Et*3.1),mt.scale.setScalar(_t),mt.updateMatrix(),Xi.setMatrixAt(Oe,mt.matrix)}Xi.instanceMatrix.needsUpdate=!0}let s0=O&&v.pinkLeafVis>.005;if(Yi.visible=s0,s0)if(Rt&&!za)Yi.rotation.y=-ze;else{Yi.rotation.y=Rt?-ze:0;let Ce=Rt?1:nt,xe=Rt?0:Ye,j=Rt?0:ze;for(let Oe=0;Oe<Bc;Oe++){let te=rm[Oe],Re=_((v.pinkBloomWave-te.t*.78)/.34,0,1),re=te.scale*v.pinkLeafVis*h(.45,1,C(Re));if(re<=.003){mt.scale.setScalar(0),mt.updateMatrix(),Yi.setMatrixAt(Oe,mt.matrix);continue}let ve=v.scatter,He=Bs(Jn,te.cx,te.cy,te.cz,te.scX,te.scY,te.scZ,te.t,te.phase,Oe,ve,Qt,ze,Ne,1),oe=He[0],_t=He[1],Et=He[2],Ct=He[3],Kt=oe*Ce-Et*xe,mn=oe*xe+Et*Ce,an=Rt?0:(1-ve)*Math.sin(Je*1.5+te.phase)*.03,Tn=te.yaw+j,In=te.droopAng+an,Jt=Math.cos(In);mt.position.set(Kt,_t,mn),mt.up.set(0,1,0),mt.lookAt(Kt-Math.cos(Tn)*Jt,_t-Math.sin(In),mn-Math.sin(Tn)*Jt),mt.rotateZ(te.roll+ve*2.6+Ct*3),(ve>.001||Ct>.001)&&(mt.rotateX(ve*2.3+Ct*3.2),mt.rotateY(ve*1.7+Ct*2.4)),mt.scale.setScalar(re*h(1,.86,Ct)),mt.updateMatrix(),Yi.setMatrixAt(Oe,mt.matrix)}Yi.instanceMatrix.needsUpdate=!0}let bo=O&&Le>.2;ls.visible=bo,Es.visible=bo,ws.visible=bo;for(let Ce=0;Ce<hs.length;Ce++)hs[Ce].visible=bo;if(bo)if(tu.uniforms.uPinkMix.value=v.pinkMix,tu.uniforms.uTime.value=Je,nu.color.setRGB(1,h(.86,.74,v.pinkMix),h(.58,.68,v.pinkMix)),nu.emissive.setRGB(h(.32,.44,v.pinkMix),h(.22,.16,v.pinkMix),h(.08,.18,v.pinkMix)),Rt&&!za){ls.rotation.y=-ze,Es.rotation.y=-ze,ws.rotation.y=-ze;for(let Ce=0;Ce<hs.length;Ce++)hs[Ce].rotation.y=-ze;for(let Ce=0;Ce<Us;Ce++){let xe=zc[Ce];xe.liveX=xe.cx*nt-xe.cz*Ye,xe.liveY=xe.cy,xe.liveZ=xe.cx*Ye+xe.cz*nt,xe.liveSc=xe.scale}}else{let Ce=Rt?-ze:0;ls.rotation.y=Ce,Es.rotation.y=Ce,ws.rotation.y=Ce;for(let te=0;te<hs.length;te++)hs[te].rotation.y=Ce;let xe=Rt?1:nt,j=Rt?0:Ye,Oe=Rt?0:ze;for(let te=0;te<Us;te++){let Re=zc[te],re=g(Re.t*.88+.14,Re.t*.88+.36,Le),ve=v.scatter,He=Bs(Jn,Re.cx,Re.cy,Re.cz,Re.scX,Re.scY,Re.scZ,Re.t,Re.phase,te,ve,Qt,ze,Ne,2),oe=He[0],_t=He[1],Et=He[2],Ct=He[3],Kt=Re.scale*C(re)*h(1-v.scatter*.14,1.15,Ct);if(Re.liveSc=Kt,Kt<=.002){mt.scale.setScalar(0),mt.updateMatrix(),ls.setMatrixAt(te,mt.matrix),Es.setMatrixAt(te,mt.matrix),ws.setMatrixAt(te,mt.matrix),hs[Re.kind].setMatrixAt(Re.subIdx,mt.matrix);continue}let mn=oe*xe-Et*j,an=oe*j+Et*xe;Re.liveX=oe*nt-Et*Ye,Re.liveY=_t,Re.liveZ=oe*Ye+Et*nt;let Tn=Rt?0:Math.sin(Je*1.3+Re.phase)*.065,In=Re.faceYaw+Oe+(Rt?0:Math.sin(Je*.55+Re.phase)*.24)+Ct*2.4,Jt=Ct*.42;mt.position.set(mn,_t,an),mt.rotation.set(Jt,In,Tn),mt.scale.setScalar(Kt),mt.updateMatrix(),ls.setMatrixAt(te,mt.matrix),Es.setMatrixAt(te,mt.matrix),ws.setMatrixAt(te,mt.matrix),mt.position.set(mn,_t-Kt*.04,an),mt.rotation.set(Jt,In+(Rt?0:Math.sin(Je*.7+Re.phase)*.14),Tn),mt.scale.setScalar(Kt*.86),mt.updateMatrix(),hs[Re.kind].setMatrixAt(Re.subIdx,mt.matrix)}ls.instanceMatrix.needsUpdate=!0,Es.instanceMatrix.needsUpdate=!0,ws.instanceMatrix.needsUpdate=!0;for(let te=0;te<hs.length;te++)hs[te].instanceMatrix.needsUpdate=!0}let r0=O&&Le>.12;if(Ii.visible=r0,r0)if(Rt&&!za)Ii.rotation.y=-ze;else{Ii.rotation.y=Rt?-ze:0;let Ce=Rt?1:nt,xe=Rt?0:Ye;for(let j=0;j<cm;j++){let Oe=su[j],te=g(Oe.t*.88+.08,Oe.t*.88+.3,Le),Re=Oe.scale*C(te)*(1-v.scatter*.45);if(Re<=.002){mt.scale.setScalar(0),mt.updateMatrix(),Ii.setMatrixAt(j,mt.matrix);continue}let re=Oe.cx,ve=Oe.cy,He=Oe.cz;if(v.scatter>.001){let oe=Bs(Jn,re,ve,He,Oe.scX,Oe.scY,Oe.scZ,Oe.t,Oe.phase,j+77,v.scatter,Qt,ze,Ne,0);re=oe[0],ve=oe[1],He=oe[2]}mt.position.set(re*Ce-He*xe,ve,re*xe+He*Ce),mt.rotation.set(0,0,0),mt.scale.setScalar(Re),mt.updateMatrix(),Ii.setMatrixAt(j,mt.matrix),Oe.isGoldSpacer?(Fu.setRGB(1,.76,.34),Ou.setRGB(1,.64,.5)):(Fu.setRGB(1,.95,.86),Ou.setRGB(1,.88,.92)),Km.copy(Fu).lerp(Ou,v.pinkMix),Ii.setColorAt(j,Km)}Ii.instanceMatrix.needsUpdate=!0,Ii.instanceColor&&(Ii.instanceColor.needsUpdate=!0)}let o0=O&&Le>.25;if(As.visible=o0,o0)if(ga.color.setRGB(h(.98,.76,v.pinkMix),h(.78,.18,v.pinkMix),h(.44,.36,v.pinkMix)),ga.emissive.setRGB(h(.52,.44,v.pinkMix),h(.36,.08,v.pinkMix),h(.12,.18,v.pinkMix)),ga.sheenColor&&ga.sheenColor.setRGB(1,h(.95,.68,v.pinkMix),h(.84,.8,v.pinkMix)),Rt&&!za)As.rotation.y=-ze;else{As.rotation.y=Rt?-ze:0;let Ce=Rt?1:nt,xe=Rt?0:Ye,j=Rt?0:ze;for(let Oe=0;Oe<kc;Oe++){let te=lm[Oe],Re=g(te.t*.88+.16,te.t*.88+.38,Le),re=te.scale*C(Re)*(1-v.scatter*.42);if(re<=.002){mt.scale.setScalar(0),mt.updateMatrix(),As.setMatrixAt(Oe,mt.matrix);continue}let ve=te.cx,He=te.cy,oe=te.cz;if(v.scatter>.001){let Ct=Bs(Jn,ve,He,oe,te.scX,te.scY,te.scZ,te.t,te.phase,Oe+31,v.scatter,Qt,ze,Ne,1);ve=Ct[0],He=Ct[1],oe=Ct[2]}let _t=ve*Ce-oe*xe,Et=ve*xe+oe*Ce;mt.position.set(_t,He,Et),mt.rotation.set(.1,-te.ang+Math.PI*.5+j,Rt?0:Math.sin(Je*1.4+te.phase)*.04),mt.scale.setScalar(re),mt.updateMatrix(),As.setMatrixAt(Oe,mt.matrix)}As.instanceMatrix.needsUpdate=!0}Rt?al=n0:al="";let a0=h(.044,.068,v.ribbonPink);ou(Vx,qe,.85,a0,ze,ce.position,O?v.ribbonFade:0,v.ribbonPink,!1);let jx=_((qe-.14)/.86,0,1),Qx=O?v.ribbonFade*h(.65,.24,v.ribbonPink):0;ou(Gx,jx,.68,.026,ze,ce.position,Qx,v.ribbonPink,!1),ou(hm,qe,.82,a0*1.35,ze,ce.position,O?v.ribbonFade*lt*.55:0,v.ribbonPink,!0),Ma.uniforms.uTime.value=Je,Ma.uniforms.uTreeSpin.value=ze;let c0=_e==="CARD_CLOSED"&&yn>=.4&&yn<1.85?yn-.4:-1,Wu=_e==="CARD_OPEN"&&ai<1.35?ai:-1,Zr=_e==="CARD_CLOSING"?Kn-.72:_e==="WHITE"&&W<4.3?.93+(W-2.85):-1;for(let Ce=0;Ce<du;Ce++){let xe=dm+Ce,j=Bm[Ce];if(c0>.005){let Oe=_(c0/1.38,0,1),te=C(_(Oe/.52,0,1)),Re=E(_((Oe-.44)/.56,0,1)),re=j.swirlA+Oe*5.2,ve=(.18+j.swirlR*.92)*te*(1-Re*.72),He=Math.cos(re)*ve,oe=Fa+j.ly*.55+Oe*.45+Math.sin(re*2)*.16*te,_t=Math.sin(re)*ve,Et=yo+qt*(j.lx*us*.85)+pn*(j.ly*us*.85),Ct=Mo+Zt*(j.lx*us*.85)+Wn*(j.ly*us*.85),Kt=So+on*(j.lx*us*.85)+$n*(j.ly*us*.85),mn=g(0,.14,Oe)*(1-g(.76,1,Oe)),an=j.warmth<.62;Mn(xe,h(He,Et,Re),h(oe,Ct,Re),h(_t,Kt,Re),j.size*h(.8,1.18,te),1,an?.86:.96,an?.5:1,mn*.92,j.shape,Je*j.rotSpd+j.phase)}else if(j.isWax&&Wu>.005&&Wu<1.3){let Oe=_(Wu/1.25,0,1),te=C(Oe),Re=yo+qt*(j.lx*hi)+pn*(j.ly*hi)+Cs*(j.lz*hi),re=Mo+Zt*(j.lx*hi)+Wn*(j.ly*hi)+Di*(j.lz*hi),ve=So+on*(j.lx*hi)+$n*(j.ly*hi)+Ps*(j.lz*hi),He=Re+(qt*j.vx+pn*j.vy+Cs*j.vz)*te*.72,oe=re+(Zt*j.vx+Wn*j.vy+Di*j.vz)*te*.72-Oe*Oe*.22,_t=ve+(on*j.vx+$n*j.vy+Ps*j.vz)*te*.72,Et=g(0,.08,Oe)*(1-g(.45,1,Oe)),Ct=j.warmth<.36;Mn(xe,He,oe,_t,j.size*h(1.15,.45,Oe),1,Ct?.24:.86,Ct?.3:.44,Et*.96,j.shape,Je*j.rotSpd+j.phase)}else if(!j.isWax&&Zr>.005&&Zr<2.25){let Oe=C(_(Zr/.78,0,1)),te=E(_((Zr-.58)/1.15,0,1)),Re=Zi.x+qt*(j.lx*hi)+pn*(j.ly*hi),re=Zi.y+Zt*(j.lx*hi)+Wn*(j.ly*hi),ve=Zi.z+on*(j.lx*hi)+$n*(j.ly*hi),He=j.swirlA+Zr*3.6,oe=Oe*(1-te*.88),_t=Re+(qt*(j.vx*.55+Math.cos(He)*j.swirlR*.45)+pn*(j.vy*.55+Math.sin(He)*j.swirlR*.45)+Cs*j.vz*.65)*oe,Et=re+(Zt*(j.vx*.55+Math.cos(He)*j.swirlR*.45)+Wn*(j.vy*.55+Math.sin(He)*j.swirlR*.45)+Di*j.vz*.65)*oe,Ct=ve+(on*(j.vx*.55+Math.cos(He)*j.swirlR*.45)+$n*(j.vy*.55+Math.sin(He)*j.swirlR*.45)+Ps*j.vz*.65)*oe,Kt=Vn.visible?Vn.position.x:Zi.x,mn=Vn.visible?Vn.position.y:Zi.y,an=Vn.visible?Vn.position.z:Zi.z,Tn=g(0,.14,Zr)*(1-g(1.38,2.22,Zr)),In=j.warmth<.54;Mn(xe,h(_t,Kt,te),h(Et,mn,te),h(Ct,an,te),j.size*h(.85,1.25,Oe)*h(1,.55,te),1,In?.88:.96,In?.56:1,Tn*.95,j.shape,Je*j.rotSpd+j.phase)}else if(_e==="CARD_OPEN"&&Ce>=vu&&Ce<vu+42){let Oe=Vr(j.phase*.159+Je*.16),te=yo+qt*(j.lx*dr*1.45)+pn*((j.ly*.35+Oe*.65)*dr)+Cs*.08,Re=Mo+Zt*(j.lx*dr*1.45)+Wn*((j.ly*.35+Oe*.65)*dr)+Di*.08,re=So+on*(j.lx*dr*1.45)+$n*((j.ly*.35+Oe*.65)*dr)+Ps*.08,ve=Math.sin(Oe*Math.PI)*.55*g(.25,.9,ai);Mn(xe,te,Re,re,.042,1,.88,.56,ve,1,Je+j.phase)}else Mn(xe,0,-99,0,0,0,0,0,0,0,0)}let e_=B>0&&B<5.6;for(let Ce=0;Ce<Vc;Ce++){let xe=pm+Ce;if(!e_){Mn(xe,0,-99,0,0,0,0,0,0,2,0);continue}let j=Fm[Ce],Oe=(B-j.delay*.72)/j.dur;if(Oe<=0||Oe>=1){Mn(xe,0,-99,0,0,0,0,0,0,2,0);continue}let te=C(_((Oe-.03)/.76,0,1)),Re=h(Math.max(j.dNear+2.5,Ba*1.05),j.dNear*.76,Math.pow(te,1.05)),re=Re*Pu,ve=re*Iu,He=j.ang+j.swirlSgn*te*.65,oe=j.rNdc*(.28+.96*Math.pow(te,1.15)),_t=Math.cos(He)*oe,Et=Math.sin(He)*oe,Ct=Zi.x+j.boxOffX*1.2,Kt=Zi.y+j.boxOffZ*1.4,mn=Zi.z,an=xt-Cs*Re+qt*(_t*ve)+pn*(Et*re),Tn=bn-Di*Re+Zt*(_t*ve)+Wn*(Et*re),In=Rn-Ps*Re+on*(_t*ve)+$n*(Et*re),Jt=g(0,.58,te),Fn=g(0,.12,Oe)*(1-g(.68,1,Oe)),Ki=j.shape===2?.96:j.shape===1?.92:.45;Mn(xe,h(Ct,an,Jt),h(Kt,Tn,Jt),h(mn,In,Jt),j.size*h(.65,1.24,te),.94,.97,1,Fn*Ki,j.shape,Je*j.rotSpd+j.phase)}if(!O)Fs.setDrawRange(0,_u),Bu(0,_u);else{Fs.setDrawRange(0,ar);for(let te=0;te<lu;te++){let Re=mm+te,re=Cm[te];if(_e!=="WHITE"){let Jt=_(Qt/3.4,0,1);if(Jt>0&&Jt<1&&te<1200){let Fn=te%1200/1200,Ki=Math.cos(re.swirlA)*(1.2*(1-Fn*.7)),Ni=vn+Fn*Un,Ui=Math.sin(re.swirlA)*(1.2*(1-Fn*.7)),fs=Bs(Jn,Ki,Ni,Ui,Math.cos(re.swirlA)*5,(re.dropRate-.55)*5,Math.sin(re.swirlA)*5,Fn,re.swirlA,te,v.scatter,Qt,ze,Ne,0),ka=fs[0]*nt-fs[2]*Ye,To=fs[0]*Ye+fs[2]*nt,ks=g(0,.14,Jt)*(1-g(.55,1,Jt))*.88*Math.min(1,Math.max(v.scatter,fs[3])*1.4),Ml=v.pinkMix>.35&&re.shape===2?3:re.shape;Mn(Re,ka,fs[1],To,re.size*(1.12+fs[3]*.65),h(.92,1,v.pinkMix),h(.96,.48,v.pinkMix),h(1,.74,v.pinkMix),ks,Ml,Je*re.rotSpd+re.swirlA)}else Mn(Re,0,-99,0,0,0,0,0,0,0,0);continue}let ve=Ot-re.lag*.72,He=1-g(11.7,13.4,W);if(ve<=.165||He<=.002){Mn(Re,0,-99,0,0,0,0,0,0,0,0);continue}let oe=um(_(ve,0,1),ze),_t=_(re.lag/.42,0,1),Et=re.spread*Math.pow(_t,.72)*1.15,Ct=re.swirlA+_t*7.5-Je*2,Kt=-re.dropRate*_t*_t*1.05,mn=Math.pow(1-_t,1.25)*g(.165,.21,ve)*He,an=oe[0]+Math.cos(Ct)*Et,Tn=Math.max(pe+.04,oe[1]+Kt+Math.sin(Ct*1.4)*Et*.42),In=oe[2]+Math.sin(Ct)*Et;if(te%5===0&&ve>.22){let Jt=Math.sin(_t*Math.PI)*.42;an=h(an,ce.position.x*.85+Math.cos(re.swirlA)*1.8,Jt),Tn=h(Tn,ce.position.y+(re.dropRate-.55)*1.9,Jt*.72),In=h(In,ce.position.z*.78,Jt)}Mn(Re,an,Tn,In,re.size*(1.08-.28*_t),.94,.97,1,mn*(re.shape===2?.95:.72),re.shape,Je*re.rotSpd+re.swirlA)}for(let te=0;te<hu;te++){let Re=gm+te,re=Pm[te];if(qe<=re.uRib||v.ribbonFade<=.005){Mn(Re,0,-99,0,0,0,0,0,0,0,0);continue}let ve=_((qe-re.uRib)*7.5,0,1),He=(Je*.24+re.phase)%1,oe=re.maxDrop*h(1,.55,v.ribbonPink)*C(ve)*(.25+.75*He),_t=xa(re.uRib,ze,!1,v.ribbonPink),Et=Math.hypot(_t[0],_t[2])||1,Ct=g(1,.22,He)*g(0,.14,He),Kt=re.shape>1.5&&v.ribbonPink>.5?3:re.shape;Mn(Re,_t[0]+_t[0]/Et*re.radOff+Math.sin(Je*1.3+re.phase)*.025,_t[1]-oe,_t[2]+_t[2]/Et*re.radOff+Math.cos(Je*1.1+re.phase)*.025,re.size,h(.84,1,v.ribbonPink),h(.95,.5,v.ribbonPink),h(1,.76,v.ribbonPink),ve*Ct*v.ribbonFade*.74*(1-.3*re.uRib),Kt,Je*.9+re.phase)}let Ce=g(6.2,9.6,W)*(1-v.scatter*.55),xe=Un+1.5;for(let te=0;te<uu;te++){let Re=xm+te;if(Ce<=.004){Mn(Re,0,-99,0,0,0,0,0,0,0,0);continue}let re=Nm[te],ve=re.ang0+Je*re.orbSpd,He=re.y0+Je*re.riseSpd;He=vn-.1+((He-(vn-.1))%xe+xe)%xe;let oe=_((He-vn)/xe,0,1),_t=g(0,.14,oe)*g(1,.82,oe),Et=re.rad*(1.06-.34*oe)+Math.sin(Je*.7+re.phase)*.22,Ct=.55+.45*Math.sin(Je*2.5+re.phase),Kt=re.shape===2&&v.pinkMix>.5?3:re.shape,mn=h(.92,1,v.pinkMix),an=h(.97,re.shape===2?.56:.78,v.pinkMix),Tn=h(1,re.shape===2?.8:.9,v.pinkMix);Mn(Re,Math.cos(ve)*Et,He,Math.sin(ve)*Et,re.size,mn,an,Tn,Ce*_t*re.alpha*Ct,Kt,Je*re.rotSpd+re.phase)}for(let te=0;te<Us;te++){let Re=zc[te];for(let re=0;re<fu;re++){let ve=_m+te*fu+re;if(!bo||Re.liveSc<=.005){Mn(ve,0,-99,0,0,0,0,0,0,0,0);continue}let He=Je*(.9+re*.25)+Re.phase+re*1.57,oe=Re.liveSc*(.36+.24*(re%2?1:.5)),_t=Re.liveX+Math.cos(He)*oe,Et=Re.liveY+Math.sin(Je*1.2+Re.phase+re*2.1)*Re.liveSc*.42,Ct=Re.liveZ+Math.sin(He)*oe,Kt=.55+.45*Math.sin(Je*3.5+Re.phase+re);Mn(ve,_t,Et,Ct,Re.liveSc*.22,1,.96,.88,Kt*.85,0,0)}}let j=Rt?_e==="TO_PINK"?"PINK":"WHITE":"";if(!Rt||Cu!==j){let te=Rt?1:nt,Re=Rt?0:Ye;for(let ve=0;ve<Gc;ve++){let He=ym+ve;if(Le<=.05){Mn(He,0,-99,0,0,0,0,0,0,0,0);continue}let oe=Om[ve],_t=_e==="WHITE"?_((Le-oe.t*.88)/.24,0,1):1;if(_t<=.01){Mn(He,0,-99,0,0,0,0,0,0,0,0);continue}let Et=oe.x,Ct=oe.y,Kt=oe.z,mn=0;if(v.scatter>.001||ur>.001){let Ui=Bs(Jn,Et,Ct,Kt,oe.scX,oe.scY,oe.scZ,oe.t,oe.phase,ve+109,v.scatter,Qt,ze,Ne,0);Et=Ui[0],Ct=Ui[1],Kt=Ui[2],mn=Ui[3]}let an=Et*te-Kt*Re,Tn=Et*Re+Kt*te,In=Rt?.9:.62+.38*Math.sin(Je*oe.spd+oe.phase),Jt=1,Fn=h(h(.66,.76,oe.warmth),h(.64,.76,oe.warmth),v.pinkMix),Ki=h(h(.14,.28,oe.warmth),h(.24,.4,oe.warmth),v.pinkMix),Ni=ve%3===0?1:4;Mn(He,an,Ct,Tn,oe.size*(1+mn*.35),Jt,Fn,Ki,C(_t)*In*(Ni>3?.68:.96),Ni,oe.phase,Rt?oe.phase+1:0)}for(let ve=0;ve<au;ve++){let He=Mm+ve,oe=Am[ve];if(Le<=.001){Mn(He,0,-99,0,0,0,0,0,0,0,0);continue}let _t=_((Le-oe.t*.88)/.26,0,1);if(_t<=.002){Mn(He,0,-99,0,0,0,0,0,0,0,0);continue}let Et=C(_t),Ct=oe.x,Kt=oe.y,mn=oe.z,an=0;if(_t<.999){let To=(1-Et)*2.1,ks=Math.cos(To),Ml=Math.sin(To),l0=Ct*h(1.4,1,Et),h0=mn*h(1.4,1,Et);Ct=l0*ks-h0*Ml,mn=l0*Ml+h0*ks,Kt-=(1-Et)*.42}else if(v.scatter>.001||ur>.001){let To=_(v.scatter*(.88+.26*Math.sin(oe.phase+oe.t*3)),0,1.12),ks=Bs(Jn,Ct,Kt,mn,oe.scX,oe.scY,oe.scZ,oe.t,oe.phase,ve,To,Qt,ze,Ne,0);Ct=ks[0],Kt=ks[1],mn=ks[2],an=ks[3]}let Tn=Ct*te-mn*Re,In=Ct*Re+mn*te,Jt=_(v.pinkMix*1.35-(1-oe.t)*.22,0,1),Fn=oe.shape;Fn>1.5&&Jt>.45&&(Fn=3);let Ki=Rt?.96:Fn>.5?.45+.85*Math.pow(.5+.5*Math.sin(Je*2.8+oe.phase),2.2):.72+.28*Math.sin(Je*1.9+oe.phase),Ni=h(oe.kind<.5?.96:.74,1,Jt),Ui=h(oe.kind<.5?.99:.91,oe.kind<.4?.72:.42,Jt),fs=h(1,oe.kind<.4?.86:.68,Jt),ka=(Fn>.5?.92:.62)*Ki*h(1,.55,Jt*(1-v.scatter))*g(0,.3,_t)*h(1,.88,an);Mn(He,Tn,Kt,In,oe.size*(1+v.scatter*.28+an*.22),Ni,Ui,fs,Math.min(1,ka),Fn,Rt?oe.phase:Je*oe.rotSpd+oe.phase,Rt?oe.phase+1:0)}let re=g(.15,1.25,v.pinkMix);for(let ve=0;ve<cu;ve++){let He=Sm+ve;if(re<=.005){Mn(He,0,-99,0,0,0,0,0,0,3,0);continue}let oe=Rm[ve],_t=v.scatter,Et=Rt?oe.phase:Je*.22+oe.phase,Ct=oe.x+Math.cos(Et)*.08*(1-_t),Kt=oe.y+(Rt?0:Math.sin(Je*.9+oe.phase)*.07*(1-_t)),mn=oe.z+Math.sin(Et)*.08*(1-_t),an=Bs(Jn,Ct,Kt,mn,oe.scX,oe.scY,oe.scZ,oe.t,oe.phase,ve,_t,Qt,ze,Ne,0),Tn=an[0],In=an[1],Jt=an[2],Fn=an[3],Ki=Rt?.88:.68+.32*Math.sin(Je*2.2+oe.phase),Ni=oe.kind<.32,Ui=Ni?1:.98,fs=Ni?.72:oe.kind<.72?.38:.22,ka=Ni?.86:oe.kind<.72?.68:.52;Mn(He,Tn*te-Jt*Re,In,Tn*Re+Jt*te,oe.size*h(.95,1.48,Math.max(_t,Fn)),Ui,fs,ka,Math.min(1,re*Ki*h(.76,1.05,Math.max(_t,Fn))),3,Rt?oe.phase:Je*oe.rotSpd+oe.phase+Fn*2.4,Rt?oe.phase+1:0)}Cu=Rt?j:"",Bu(0,ar)}else Bu(0,vm)}if(P&&ue)try{ue.render()}catch(Ce){P=!1,y.render(X,ce)}else y.render(X,ce);if(gl===4&&_e==="IDLE"&&!$){try{let Ce=y.domElement.width,xe=y.domElement.height;if(Ce>=32&&xe>=32){let te=new Uint8Array(2304);L.readPixels(Math.floor((Ce-24)*.5),Math.floor((xe-24)*.5),24,24,L.RGBA,L.UNSIGNED_BYTE,te);let Re=0;for(let re=0;re<te.length;re+=4)Re+=te[re]+te[re+1]+te[re+2];if(Re<80){if(P){P=!1,y.render(X,ce),L.readPixels(Math.floor((Ce-24)*.5),Math.floor((xe-24)*.5),24,24,L.RGBA,L.UNSIGNED_BYTE,te),Re=0;for(let re=0;re<te.length;re+=4)Re+=te[re]+te[re+1]+te[re+2]}if(Re<80){$=!0;try{y.dispose()}catch(re){}r();return}}}}catch(Ce){}window.__XMAS_BOOTED__=!0}else gl>=4&&!$&&(window.__XMAS_BOOTED__=!0)},o=!!window.__VIDEO_EXPORT_MODE__,a=navigator.userAgent||"",c=o?!1:/MicroMessenger|QQ\/|Weibo|DingTalk/i.test(a),l=o?!1:/Android|iPhone|iPad|iPod|Mobile|MicroMessenger/i.test(a)||window.matchMedia&&window.matchMedia("(pointer: coarse)").matches||Math.min(window.innerWidth||9999,window.innerHeight||9999)<=680,u=l||c,p=20261225,M=()=>({w:Math.max(1,t.clientWidth||window.innerWidth||390),h:Math.max(1,t.clientHeight||window.innerHeight||844)}),k=M(),I=k.w,U=k.h,z=o?2:c?1.85:Math.min(window.devicePixelRatio||1.5,2),A=o?2:Math.min(window.devicePixelRatio||1,z),y;try{y=new fh({antialias:!u,powerPreference:u?"default":"high-performance",alpha:!1,preserveDrawingBuffer:o})}catch(x){r();return}let L=y.getContext();if(!L){y.dispose(),r();return}let q=ne(L);y.setPixelRatio(Math.min(window.devicePixelRatio||1,z)),y.setSize(k.w,k.h),y.toneMapping=bc,y.toneMappingExposure=u?1.04:.96,y.outputColorSpace=Ln,t.appendChild(y.domElement);let $=!1;y.domElement.addEventListener("webglcontextlost",x=>{x.preventDefault(),$||($=!0,r())},!1);let fe=L.getParameter(L.ALIASED_POINT_SIZE_RANGE)||[1,128],ee=Math.min(fe[1]||128,220),Se=Math.min(y.capabilities&&y.capabilities.getMaxAnisotropy?y.capabilities.getMaxAnisotropy():4,16),X=new cc;X.background=new he(0);let ce=new Xn(42,k.w/k.h,.1,160),me=Ze(k.w,k.h);ce.fov=me.fov,ce.aspect=me.aspect,ce.updateProjectionMatrix();let kt=!1;if(q&&!c)try{X.environment=Lt(y),kt=!0}catch(x){console.warn("PMREM fallback:",x)}let le=new Ih(10139872,kt?.14:.34);X.add(le);let Ae=new Ch(14479103,2109512,kt?0:.72);X.add(Ae);let ot=new ir(16777215,kt?2.15:2.65);ot.position.set(5.5,7.2,5.8),X.add(ot);let Pe=new ir(9490175,kt?1.55:1.95);Pe.position.set(-6,4.8,-4.5),X.add(Pe);let gt=new ir(12113141,kt?.55:1.05);gt.position.set(3.5,-2,-5.5),X.add(gt);let wt=new ir(15660799,kt?0:.72);wt.position.set(-2.5,2.5,7),X.add(wt);let Mt=new ss(12773119,1.55,10.5,1.6);Mt.position.set(0,.1,.25),X.add(Mt);let Ht=new ss(15661311,0,4.8,1.4);Ht.position.set(.35,3.65,1.95),X.add(Ht);let ue=null,be=null,P=!u&&q;if(P)try{ue=new Wh(y),ue.addPass(new Xh(X,ce)),be=new ua(new Me(Math.max(1,Math.floor(k.w*.5)),Math.max(1,Math.floor(k.h*.5))),.26,.3,.94),ue.addPass(be),ue.addPass(new Yh)}catch(x){P=!1,ue=null}let dt=new zh,ye=18,je=0;async function Qe(x,w=3){let b;for(let v=0;v<w;v++)try{let D=await fetch(x,{cache:"force-cache"});if(!D.ok)throw new Error("HTTP "+D.status);return await D.arrayBuffer()}catch(D){b=D,v+1<w&&await new Promise(O=>setTimeout(O,350*(v+1)))}throw b}async function R(x){let w;if(s&&s[x])w=bt(s[x]);else if(e&&e[x])w=await Qe(e[x],3);else throw new Error("Missing GLB asset: "+x);return new Promise((b,v)=>{dt.parse(w,"",D=>{De(),b(D.scene)},v)})}let[rt,Fe,Ke,Vt,Te,et,Tt,Pt,tt,Yt,Nt,_n,H,Ge,ie,de,Xe,We]=await Promise.race([Promise.all([R("gift_base"),R("gift_lid"),R("oversized_couture_bow"),R("white_pine_sprig"),R("pink_sakura_leaf"),R("glass_globe_shell"),R("globe_minis"),R("mini_branch_bow"),R("wax_seal"),Y("card_window_bg","image/jpeg",!0),Y("card_cover_frame","image/jpeg",!0),Y("card_cover_foil","image/jpeg",!1),Y("card_left","image/jpeg",!0),Y("card_left_foil","image/jpeg",!1),Y("card_right","image/jpeg",!0),Y("card_right_foil","image/jpeg",!1),Y("cycles_snowflake_sprite","image/png",!0),Y("cycles_pink_leaf_sprite","image/png",!0)]),new Promise((x,w)=>setTimeout(()=>w(new Error("GLB_TIMEOUT")),e?3e4:9e3))]);n(96);let si=wn(),Gi=Zn(),Ac=Ci(),Ns=sn(),vn=-2.55,Un=5.75,ri=2.48,oi=new xn;X.add(oi);let Lr=f({color:new he(14477045),metalness:.08,roughness:.28,bumpMap:Gi.bumpMap,bumpScale:.008,clearcoat:.65,clearcoatRoughness:.16,envMapIntensity:1.5}),uo=new gi({color:new he(1316900),metalness:.02,roughness:.88}),Dr=f({color:new he(16054527),metalness:.45,roughness:.16,bumpMap:Gi.bumpMap,bumpScale:.015,roughnessMap:Gi.roughnessMap,clearcoat:1,clearcoatRoughness:.08,envMapIntensity:2});os(rt),os(Fe),oi.add(rt);let Nr=new ss(13955327,0,2.8,1.8);Nr.position.set(0,.04,0),oi.add(Nr);let Ur=new xn;Ur.position.set(0,.33,0),Ur.add(Fe),oi.add(Ur);let Fr=new xn;X.add(Fr);let T=rt.clone(!0),V=Fe.clone(!0),K=new gi({color:new he(10011372),emissive:new he(3826836),emissiveIntensity:.22,roughness:.35,metalness:.14,transparent:!0,opacity:.21,depthWrite:!1}),J=new gi({color:new he(15660799),emissive:new he(7379140),emissiveIntensity:.3,roughness:.22,metalness:.35,transparent:!0,opacity:.27,depthWrite:!1});os(T,K,J),os(V,K,J),Fr.add(T);let G=new xn;G.position.set(0,.33,0),G.add(V),Fr.add(G),Fr.traverse(x=>{x.isMesh&&(x.renderOrder=-22)});let pe=vn-.16,Be=new nn({uniforms:{uTime:{value:0},uPinkMix:{value:0},uWorldVis:{value:0},uLinearize:{value:P?1:0}},vertexShader:`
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
    `,side:ii,depthWrite:!1}),st=new zt(new aa(62,36,20),Be);st.position.y=pe,st.renderOrder=-50,st.visible=!1,X.add(st);let at=new nn({uniforms:{uPanoTex:{value:Ns},uTime:{value:0},uPinkMix:{value:0},uWorldVis:{value:0},uLinearize:{value:P?1:0}},vertexShader:`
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
    `,transparent:!0,depthWrite:!1,side:ii}),St=new zt(new gc(29,29,17.5,64,1,!0),at);St.position.y=pe,St.renderOrder=-30,St.visible=!1,X.add(St);let It=new xn;X.add(It);let ht=new xn;X.add(ht);let jt=f({color:new he(13821176),metalness:.1,roughness:.26,clearcoat:.7,envMapIntensity:1.5}),rn=f({color:new he(15660543),metalness:.08,roughness:.24,clearcoat:.75,envMapIntensity:1.6}),ln=f({color:new he(16777215),metalness:.48,roughness:.14,clearcoat:1,emissive:new he(4876938),emissiveIntensity:.2,envMapIntensity:2}),Hn=new gi({color:new he(10406133),emissive:new he(4880040),emissiveIntensity:.28,roughness:.42,metalness:.12,transparent:!0,opacity:.16,blending:mi,depthWrite:!1}),tn=new gi({color:new he(15661055),emissive:new he(8169688),emissiveIntensity:.36,roughness:.25,metalness:.28,transparent:!0,opacity:.22,blending:mi,depthWrite:!1}),_i=[{x:-2.42,z:1.88,sc:.46,yaw:.46,mat:jt},{x:2.36,z:1.94,sc:.5,yaw:-.58,mat:rn},{x:-3.12,z:.88,sc:.36,yaw:.96,mat:rn},{x:3.04,z:.76,sc:.38,yaw:-.92,mat:jt},{x:-1.32,z:2.42,sc:.32,yaw:.22,mat:rn}].map(x=>{let w=new xn,b=rt.clone(!0),v=Fe.clone(!0);v.position.set(0,.33,0),os(b,x.mat,ln),os(v,x.mat,ln),w.add(b),w.add(v),w.position.set(x.x,pe+.14,x.z),w.rotation.y=x.yaw,w.scale.setScalar(1e-4),w.visible=!1,It.add(w);let D=new xn,O=rt.clone(!0),W=Fe.clone(!0);return W.position.set(0,.33,0),os(O,Hn,tn),os(W,Hn,tn),D.add(O),D.add(W),D.position.set(x.x,pe-.14,x.z),D.rotation.y=x.yaw,D.scale.set(1e-4,-1e-4,1e-4),D.visible=!1,D.traverse(Z=>{Z.isMesh&&(Z.renderOrder=-20)}),ht.add(D),{group:w,refGroup:D,spec:x}}),Gt=new nn({uniforms:{uIceTex:{value:Ac},uTime:{value:0},uPinkMix:{value:0},uTreeGlow:{value:.25},uRippleT:{value:0},uFreezeR:{value:0},uLinearize:{value:P?1:0}},vertexShader:`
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
    `,transparent:!0,depthWrite:!1}),On=new zt(new mc(28.8,64),Gt);On.rotation.x=-Math.PI*.5,On.position.y=pe-.012,On.renderOrder=-35,On.visible=!1,X.add(On);let as=new nn({uniforms:{uTime:{value:0},uPinkMix:{value:0},uAlpha:{value:0}},vertexShader:`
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
    `,transparent:!0,depthWrite:!1,blending:mi}),Nn=new zt(new mc(9.6,72),as);Nn.rotation.x=-Math.PI*.5,Nn.position.y=pe,Nn.renderOrder=-15,Nn.visible=!1,X.add(Nn);let Pi=new xn;X.add(Pi);let hn=new nn({uniforms:{uPinkMix:{value:0},uAlpha:{value:0}},vertexShader:`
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
    `,transparent:!0,depthWrite:!1,side:di}),Ei=[{x:-11.4,z:-11.8,h:3.3,w:1.95},{x:-9,z:-10.4,h:2.6,w:1.6},{x:-6.8,z:-9.4,h:3.1,w:1.85},{x:-4.6,z:-10.6,h:2.4,w:1.48},{x:-3.2,z:-12.4,h:2.7,w:1.62},{x:3.3,z:-12.2,h:2.6,w:1.58},{x:4.8,z:-10.5,h:2.4,w:1.48},{x:7,z:-9.2,h:3.2,w:1.9},{x:9.2,z:-10.5,h:2.7,w:1.64},{x:11.6,z:-11.6,h:3.4,w:2}],or=[];for(let x of Ei){let w=new zt(new Ri(x.w,x.h),hn);w.position.set(x.x,pe+x.h*.48,x.z),w.renderOrder=-18,Pi.add(w),or.push(w);let b=new zt(new Ri(x.w*1.05,x.h*.62),hn);b.position.set(x.x,pe-x.h*.3,x.z),b.scale.y=-1,b.renderOrder=-18,Pi.add(b),or.push(b)}Pi.visible=!1;let Dt=1,dn=1140/840,ti=.022,An=new xn;An.visible=!1,X.add(An);let Ss=new xn;An.add(Ss);let fa=f({color:new he(15517812),metalness:.94,roughness:.18,clearcoat:.85,clearcoatRoughness:.12,emissive:new he(3811338),emissiveIntensity:.16,envMapIntensity:2.6}),Rc=[],Zh=new gi({color:new he(16777215),map:Yt,emissive:new he(16777215),emissiveMap:Yt,emissiveIntensity:P?.34:.48,roughness:.72,metalness:.04}),Kh=qh(Nt,_n),Xp=qh(H,Ge),Yp=qh(ie,de),bx=[Kh,Xp,Yp,Zh],qp=new zt(new gc(.015,.015,dn+.006,12),fa);qp.position.set(0,0,.002),Ss.add(qp);let Cc=new xn;Ss.add(Cc);let Zp=new zt(new js(Dt,dn,ti),fa);Zp.position.set(Dt*.5,0,-ti*.55),Cc.add(Zp);let Kp=new zt(new Ri(Dt-.006,dn-.006),Yp);Kp.position.set(Dt*.5,0,.002),Cc.add(Kp);let Jh=new zt(new Ri(Dt-.006,dn-.006),Kh);Jh.position.set(Dt*.5,0,-ti-.002),Jh.rotation.y=Math.PI,Cc.add(Jh);let bs=new xn;bs.position.set(0,0,.006),Ss.add(bs);let Or=new xc;Or.moveTo(-Dt*.5,-dn*.5),Or.lineTo(Dt*.5,-dn*.5),Or.lineTo(Dt*.5,dn*.5),Or.lineTo(-Dt*.5,dn*.5),Or.closePath();let fo=new oa;fo.moveTo(-.28,-.175),fo.lineTo(-.28,.145),fo.absarc(0,.145,.28,Math.PI,0,!0),fo.lineTo(.28,-.175),fo.closePath(),Or.holes.push(fo);let Pc=new Th(Or,{depth:ti,bevelEnabled:!0,bevelThickness:.0038,bevelSize:.0038,bevelSegments:2,curveSegments:36});{let x=Pc.attributes.position,w=Pc.attributes.uv;for(let b=0;b<x.count;b++)w.setXY(b,(x.getX(b)+Dt*.5)/Dt,(x.getY(b)+dn*.5)/dn);w.needsUpdate=!0,Pc.translate(Dt*.5,0,.002)}let Tx=new zt(Pc,[Kh,fa]);bs.add(Tx);let Jp=new Ri(Dt*.96,dn*.96);{let x=Jp.attributes.uv;for(let w=0;w<x.count;w++)x.setXY(w,h(.02,.98,x.getX(w)),h(.02,.98,x.getY(w)));x.needsUpdate=!0}let $p=new zt(Jp,Zh);$p.position.set(Dt*.5,0,8e-4),bs.add($p);let $h=new zt(new Ri(Dt-.006,dn-.006),Xp);$h.position.set(Dt*.5,0,-.0025),$h.rotation.y=Math.PI,bs.add($h);let Ex=new js(.115,.012,.006),wx=new js(.012,.115,.006),Ax=[[.068,dn*.5-.068,1,-1],[Dt-.068,dn*.5-.068,-1,-1],[.068,-dn*.5+.068,1,1],[Dt-.068,-dn*.5+.068,-1,1]];for(let[x,w,b,v]of Ax){let D=new xn,O=new zt(Ex,fa);O.position.set(b*.052,0,0);let W=new zt(wx,fa);W.position.set(0,v*.052,0),D.add(O,W),D.position.set(x,w,ti+.007),bs.add(D)}let jp=f({color:new he(9308436),metalness:.06,roughness:.17,clearcoat:1,clearcoatRoughness:.06,emissive:new he(4850696),emissiveIntensity:.24,envMapIntensity:2}),Rx=f({color:new he(16110206),metalness:.94,roughness:.2,clearcoat:.75,emissive:new he(4994062),emissiveIntensity:.2,envMapIntensity:2.6});tt.traverse(x=>{if(!x.isMesh)return;let w=(x.material&&x.material.name||"")+" "+(x.name||"");x.material=w.includes("Gold")?Rx:jp});let Wi=new xn;tt.rotation.set(Math.PI*.5,0,0),Wi.add(tt),Wi.position.set(Dt*.875,-.02,ti+.006),Wi.scale.setScalar(.132),bs.add(Wi);let Qp=new nn({uniforms:{uAlpha:{value:0}},vertexShader:`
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
    `,transparent:!0,depthWrite:!1,blending:mi}),Ts=new zt(new Ri(1.9,1.9),Qp);Ts.position.set(0,0,.06),Ts.renderOrder=12,Ts.visible=!1,An.add(Ts);let da=new ss(16774366,0,4.8,1.4);da.position.set(-.25,.45,1.45),An.add(da);let po=new ss(16770736,0,4.5,1.2);po.position.set(.6,.35,1.35),An.add(po);let Vn=new xn;Vn.visible=!1,X.add(Vn);let em=new zt(new aa(.068,16,12),new bi({color:16777215,transparent:!0,opacity:.96,blending:mi,depthWrite:!1}));em.renderOrder=13,Vn.add(em);let pa=new nn({uniforms:{uTime:{value:0},uAlpha:{value:1}},vertexShader:`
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
    `,transparent:!0,depthWrite:!1,blending:mi}),Ic=new zt(new Ri(1.15,1.15),pa);Ic.renderOrder=12,Vn.add(Ic);let Lc=new ss(14217471,0,7.5,1.5);Vn.add(Lc);let jh=new xn;jh.visible=!1,X.add(jh);let mo=f({color:new he(16777215),metalness:.12,roughness:.28,bumpMap:Gi.bumpMap,bumpScale:.018,roughnessMap:Gi.roughnessMap,clearcoat:.85,clearcoatRoughness:.14,sheen:1,sheenRoughness:.22,sheenColor:new he(15005183),iridescence:.56,iridescenceIOR:1.35,emissive:new he(10015487),emissiveIntensity:.44,envMapIntensity:2.35}),go=f({color:new he(16777215),metalness:.24,roughness:.14,bumpMap:Gi.bumpMap,bumpScale:.012,roughnessMap:Gi.roughnessMap,clearcoat:1,clearcoatRoughness:.06,sheen:.85,sheenRoughness:.18,sheenColor:new he(16777215),iridescence:.78,iridescenceIOR:1.38,emissive:new he(12773887),emissiveIntensity:.62,envMapIntensity:2.75}),Qh=f({color:new he(16186111),metalness:.9,roughness:.1,clearcoat:.9,clearcoatRoughness:.05,emissive:new he(8962800),emissiveIntensity:.3,envMapIntensity:2.7}),Dc=f({color:new he(16777215),metalness:.1,roughness:.04,clearcoat:1,clearcoatRoughness:.03,iridescence:.6,emissive:new he(14480639),emissiveIntensity:.85,envMapIntensity:2.5});Ke.traverse(x=>{if(!x.isMesh)return;let w=(x.material&&x.material.name||"")+" "+(x.name||"");w.includes("Pearl")?x.material=Dc:w.includes("Metal")||w.includes("Gold")||w.includes("Halo")?x.material=Qh:w.includes("Satin")||w.includes("Inner")?x.material=go:x.material=mo});let cs=new xn;cs.add(Ke);let tm=[],nm=[],im=[];Ke.updateMatrixWorld(!0);let ma=new N;Ke.traverse(x=>{if(!x.isMesh||!x.geometry||!x.geometry.attributes.position)return;let w=x.geometry.attributes.position,b=Math.max(1,Math.floor(w.count/18));for(let v=0;v<w.count;v+=b)ma.fromBufferAttribute(w,v).applyMatrix4(x.matrixWorld),!(ma.z<-.02)&&(tm.push(ma.x,ma.y,ma.z+.025),nm.push(d()*Math.PI*2),im.push(m(.055,.115)))});let Nc=new Cn;Nc.setAttribute("position",new fn(tm,3)),Nc.setAttribute("aPhase",new fn(nm,1)),Nc.setAttribute("aSize",new fn(im,1));let Uc=new nn({uniforms:{uTime:{value:0},uPinkMix:{value:0},uViewportH:{value:k.h*Math.min(window.devicePixelRatio||1,z)}},vertexShader:`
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
    `,transparent:!0,depthWrite:!1,blending:mi}),Cx=new Tr(Nc,Uc);cs.add(Cx),cs.position.set(0,vn+Un+.16,.08),cs.visible=!1,X.add(cs);let Px=se(Vt),Ix=se(Te),Lx=ge(et,"GlobeGlass")||se(et),Dx=ge(et,"GlobeCrownMetal"),Nx=ge(et,"GlobeSnowBed"),eu=ae(Tt),Ux=se(Pt),Fc=l?1.18:1,Oc=l?2600:4500,Fx=f({color:new he(16777215),map:si.map,bumpMap:si.bumpMap,bumpScale:.044,roughnessMap:si.roughnessMap,metalness:.26,roughness:.28,clearcoat:.88,clearcoatRoughness:.12,iridescence:.28,emissive:new he(661030),emissiveIntensity:.26,envMapIntensity:.96}),Xi=new Hi(Px,Fx,Oc);Xi.instanceMatrix.setUsage(sr),Xi.frustumCulled=!1,X.add(Xi);let sm=[];(function(){let b=new he,v=l?200:320,D=Oc-v;for(let O=0;O<Oc;O++){let W,Z,B,Q,F,Ee,$e,we,Ne,Ie;if(O>=D){let ft=(O-D)/v;W=h(.84,1,ft),Z=O*2.3999632+m(-.18,.18);let en=ri*.92*Math.pow(Math.max(1-W,0),.92);B=ft>.86?.15:m(.25,1);let ke=en*B;Q=Math.cos(Z)*ke,F=vn+W*Un+(ft>.88?(ft-.88)*.65:m(-.04,.04)),Ee=Math.sin(Z)*ke,$e=h(.32,.17,ft)*m(.88,1.15)*Fc,we=Z+m(-.22,.22),Ne=h(-.06,1.15,Math.pow(ft,1.15))+m(-.12,.12),Ie=m(-.4,.4)}else{let ft=1-Math.sqrt(1-d()*.985),en=ft*16,ke=en-Math.floor(en);W=_(ft,0,.94);let ut=.66+.46*Math.pow(1-ke,.54),ze=ri*.88*Math.pow(1-W,.85)*ut;Z=d()*Math.PI*2,B=.16+.84*Math.pow(d(),.48);let nt=ze*B,Ye=-.28*Math.pow(B,1.5)*(1-.5*W);Q=Math.cos(Z)*nt,F=vn+W*Un+Ye+m(-.08,.08),Ee=Math.sin(Z)*nt,$e=m(.32,.62)*(1.06-.54*W)*Fc,we=Z+m(-.34,.34),Ne=m(-.42,-.02)*(1-.35*W),Ie=m(-.52,.52)}let Ue=Z+m(-1,1),vt=m(2.8,6.8);sm.push({t:W,ang:Z,cx:Q,cy:F,cz:Ee,scale:$e,yaw:we,droopAng:Ne,roll:Ie,phase:d()*Math.PI*2,scX:Math.cos(Ue)*vt,scY:m(-2.2,3.2),scZ:Math.sin(Ue)*vt});let ct=d();O>=D?ct<.24?b.setRGB(1,h(.92,.96,d()),h(.76,.86,d())):b.setRGB(h(.8,.98,d()),h(.88,.99,d()),1):B<.44?b.setRGB(h(.15,.28,d()),h(.24,.4,d()),h(.38,.56,d())):B<.78?b.setRGB(h(.62,.84,d()),h(.72,.9,d()),h(.84,.97,d())):ct<.28?b.setRGB(1,h(.9,.95,d()),h(.72,.84,d())):b.setRGB(h(.88,.98,d()),h(.93,.99,d()),1),Xi.setColorAt(O,b)}Xi.instanceColor.needsUpdate=!0})();let Bc=l?2800:4800,Ox=f({color:new he(16777215),map:si.map,bumpMap:si.bumpMap,bumpScale:.046,roughnessMap:si.roughnessMap,metalness:.22,roughness:.22,clearcoat:.96,clearcoatRoughness:.1,iridescence:.5,iridescenceIOR:1.38,emissive:new he(2623e3),emissiveIntensity:.3,envMapIntensity:1.02}),Yi=new Hi(Ix,Ox,Bc);Yi.instanceMatrix.setUsage(sr),Yi.frustumCulled=!1,X.add(Yi);let rm=[];(function(){let b=new he,v=l?210:340,D=Bc-v;for(let O=0;O<Bc;O++){let W,Z,B,Q,F,Ee,$e,we,Ne,Ie;if(O>=D){let ft=(O-D)/v;W=h(.84,1,ft),Z=O*2.3999632+m(-.18,.18);let en=ri*.92*Math.pow(Math.max(1-W,0),.92);B=ft>.86?.15:m(.25,1);let ke=en*B;Q=Math.cos(Z)*ke,F=vn+W*Un+(ft>.88?(ft-.88)*.65:m(-.04,.04)),Ee=Math.sin(Z)*ke,$e=h(.34,.17,ft)*m(.88,1.15)*Fc,we=Z+m(-.22,.22),Ne=h(-.06,1.15,Math.pow(ft,1.15))+m(-.12,.12),Ie=m(-.42,.42)}else{let ft=1-Math.sqrt(1-d()*.985),en=ft*16,ke=en-Math.floor(en);W=_(ft,0,.94);let ut=.66+.46*Math.pow(1-ke,.54),ze=ri*.88*Math.pow(1-W,.85)*ut;Z=d()*Math.PI*2,B=.16+.84*Math.pow(d(),.48);let nt=ze*B,Ye=-.28*Math.pow(B,1.5)*(1-.5*W);Q=Math.cos(Z)*nt,F=vn+W*Un+Ye+m(-.08,.08),Ee=Math.sin(Z)*nt,$e=m(.34,.64)*(1.06-.54*W)*Fc,we=Z+m(-.34,.34),Ne=m(-.4,.02)*(1-.35*W),Ie=m(-.55,.55)}let Ue=Z+m(-1.15,1.15),vt=m(2.6,7.2);rm.push({t:W,ang:Z,cx:Q,cy:F,cz:Ee,scale:$e,yaw:we,droopAng:Ne,roll:Ie,phase:d()*Math.PI*2,scX:Math.cos(Ue)*vt,scY:m(-2.4,3.4),scZ:Math.sin(Ue)*vt});let ct=d();O>=D?ct<.3?b.setRGB(1,h(.84,.92,d()),h(.74,.84,d())):b.setRGB(1,h(.62,.86,ct),h(.8,.94,ct)):B<.44?b.setRGB(h(.32,.5,ct),h(.06,.14,ct),h(.18,.3,ct)):B<.78?b.setRGB(h(.8,.96,ct),h(.28,.48,ct),h(.52,.7,ct)):ct<.32?b.setRGB(1,h(.82,.91,d()),h(.74,.84,d())):ct<.72?b.setRGB(1,h(.58,.8,ct),h(.76,.9,ct)):b.setRGB(1,h(.84,.95,ct),h(.9,.97,ct)),Yi.setColorAt(O,b)}Yi.instanceColor.needsUpdate=!0})();let Us=l?42:54,tu=new nn({uniforms:{uPinkMix:{value:0},uTime:{value:0}},vertexShader:`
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
        // Ultra-clear hand-blown glass: crystal-transparent center (~0.06) so miniature figurines inside are razor-visible,
        // paired with gleaming Fresnel rim + crisp curved studio window highlights!
        float fresnel = pow(1.0 - ndv, 2.65);
        vec3 L1 = normalize(vec3(0.54, 0.74, 0.68));
        vec3 H1 = normalize(L1 + V);
        float spec1 = pow(max(dot(N, H1), 0.0), 110.0) * 1.35 + pow(max(dot(N, H1), 0.0), 22.0) * 0.22;
        vec3 L2 = normalize(vec3(-0.68, 0.36, 0.56));
        vec3 H2 = normalize(L2 + V);
        float spec2 = pow(max(dot(N, H2), 0.0), 48.0) * 0.52;
        // Subtle warm bottom internal glow caustics
        float botGlow = smoothstep(-0.2, -0.95, vLocalPos.y) * 0.14;
        vec3 rimCol = mix(vec3(0.86, 0.95, 1.00), vec3(1.00, 0.84, 0.92), uPinkMix);
        vec3 warmRim = vec3(1.00, 0.90, 0.72);
        vec3 col = mix(rimCol, warmRim, 0.32 + 0.25 * botGlow) * (0.38 + fresnel * 1.15)
                 + vec3(1.00, 0.98, 0.94) * (spec1 + spec2);
        float alpha = clamp(0.055 + fresnel * 0.62 + spec1 * 0.88 + spec2 * 0.35 + botGlow * 0.35, 0.0, 0.94);
        gl_FragColor = vec4(col, alpha);
      }
    `,transparent:!0,depthWrite:!1,side:Qi}),nu=f({color:new he(16309928),metalness:.94,roughness:.14,clearcoat:.9,emissive:new he(4862996),emissiveIntensity:.22,envMapIntensity:2.6}),Bx=f({color:new he(16317439),metalness:.04,roughness:.36,clearcoat:.7,emissive:new he(5399674),emissiveIntensity:.22,envMapIntensity:1.3}),om=new gi({color:new he(16777215),vertexColors:!0,metalness:.18,roughness:.26,envMapIntensity:1.55});om.onBeforeCompile=x=>{x.fragmentShader=x.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
  totalEmissiveRadiance += vColor.rgb * 0.44;`)};let ls=new Hi(Lx,tu,Us);ls.instanceMatrix.setUsage(sr),ls.frustumCulled=!1,ls.renderOrder=8,X.add(ls);let Es=new Hi(Dx,nu,Us);Es.instanceMatrix.setUsage(sr),Es.frustumCulled=!1,X.add(Es);let ws=new Hi(Nx,Bx,Us);ws.instanceMatrix.setUsage(sr),ws.frustumCulled=!1,X.add(ws);let zc=[],iu=eu.map(()=>[]),zx=Math.max(1,eu.length);(function(){for(let w=0;w<Us;w++){let b=w/Us,v=h(.08,.85,Math.pow(b,.78))+m(-.012,.012),D=w*2.3999632297+m(-.1,.1),W=ri*1.02*Math.pow(1-v,.84)*m(.98,1.1),Z=Math.cos(D)*W,B=vn+v*Un-.12*(1-.42*v),Q=Math.sin(D)*W,F=m(.165,.22)*(1.06-.28*v),Ee=D+m(-.85,.85),$e=m(3,6.4),we=w%zx,Ne=iu[we].length,Ie={idx:w,kind:we,subIdx:Ne,t:v,ang:D,cx:Z,cy:B,cz:Q,scale:F,phase:d()*Math.PI*2,faceYaw:-D+Math.PI*.5+m(-.45,.45),scX:Math.cos(Ee)*$e,scY:m(-1.8,2.8),scZ:Math.sin(Ee)*$e,liveX:Z,liveY:B,liveZ:Q,liveSc:0};zc.push(Ie),iu[we].push(Ie)}})();let hs=eu.map((x,w)=>{let b=Math.max(1,iu[w].length),v=new Hi(x.geo,om,b);return v.instanceMatrix.setUsage(sr),v.frustumCulled=!1,X.add(v),v}),am=l?[{t:.14,scallops:8,pts:64},{t:.3,scallops:7,pts:56},{t:.47,scallops:6,pts:48},{t:.63,scallops:5,pts:40},{t:.77,scallops:4,pts:32}]:[{t:.13,scallops:9,pts:90},{t:.28,scallops:8,pts:80},{t:.44,scallops:7,pts:70},{t:.6,scallops:6,pts:60},{t:.75,scallops:5,pts:48}],su=[];(function(){for(let w=0;w<am.length;w++){let b=am[w],v=ri*1*Math.pow(1-b.t,.84)+.15,D=vn+b.t*Un,O=h(.42,.2,b.t);for(let W=0;W<b.pts;W++){let Z=W/b.pts,B=Z*Math.PI*2+w*.42,Q=Z*b.scallops%1,F=Math.sin(Q*Math.PI),Ee=v+F*.1,$e=Math.cos(B)*Ee,we=D-F*O,Ne=Math.sin(B)*Ee,Ie=W%2===0,Ue=B+m(-.8,.8),vt=m(2.8,6.2);su.push({t:b.t,cx:$e,cy:we,cz:Ne,scale:Ie?m(.032,.04):m(.044,.054),isGoldSpacer:Ie,phase:d()*Math.PI*2,scX:Math.cos(Ue)*vt,scY:m(-1.6,2.6),scZ:Math.sin(Ue)*vt})}}})();let cm=su.length,kx=new aa(1,10,8),Hx=f({color:new he(16777215),metalness:.36,roughness:.14,clearcoat:1,clearcoatRoughness:.06,iridescence:.55,emissive:new he(3813928),emissiveIntensity:.25,envMapIntensity:2.2}),Ii=new Hi(kx,Hx,cm);Ii.instanceMatrix.setUsage(sr),Ii.frustumCulled=!1,X.add(Ii);let kc=18,ga=f({color:new he(16179128),metalness:.18,roughness:.24,bumpMap:Gi.bumpMap,bumpScale:.016,roughnessMap:Gi.roughnessMap,clearcoat:.85,clearcoatRoughness:.12,sheen:.9,sheenRoughness:.24,sheenColor:new he(16774366),emissive:new he(5915170),emissiveIntensity:.24,envMapIntensity:2}),As=new Hi(Ux,ga,kc);As.instanceMatrix.setUsage(sr),As.frustumCulled=!1,X.add(As);let lm=[];(function(){for(let w=0;w<kc;w++){let b=h(.15,.78,w/(kc-1)),v=w*2.3999632+1.15,D=ri*1.02*Math.pow(1-b,.84)+.14,O=Math.cos(v)*D,W=vn+b*Un-.06,Z=Math.sin(v)*D,B=v+m(-.9,.9),Q=m(3,6.4);lm.push({t:b,ang:v,cx:O,cy:W,cz:Z,scale:m(.24,.3)*(1.04-.28*b),phase:d()*Math.PI*2,scX:Math.cos(B)*Q,scY:m(-1.8,2.8),scZ:Math.sin(B)*Q})}})();let Hc=l?280:420,Vx=ru(!1),Gx=ru(!0),hm=ru(!1);hm.mesh.renderOrder=-12;let _a=new N(0,pe+1.05,1.85),au=l?8500:18500,cu=l?2200:5e3,lu=l?1600:2800,hu=l?2e3:4200,uu=l?280:520,Vc=l?260:480,Gc=l?190:280,fu=4,Wx=Us*fu,du=l?420:800,Wc=l?1200:2400,pu=l?1200:2400,mu=l?220:380,gu=l?450:900,Br=l?240:480,fm=3,xu=20,Xx=fm*xu,dm=0,pm=dm+du,_u=pm+Vc,mm=_u,gm=mm+lu,xm=gm+hu,_m=xm+uu,vm=_m+Wx,ym=vm,Mm=ym+Gc,Sm=Mm+au,ar=Sm+cu,Xc=new Float32Array(ar*3),va=new Float32Array(ar*4),bm=new Float32Array(ar),Tm=new Float32Array(ar),Em=new Float32Array(ar),wm=new Float32Array(ar),Fs=new Cn,ya=new Xt(Xc,3),Yc=new Xt(va,4),qc=new Xt(bm,1),Zc=new Xt(Tm,1),Kc=new Xt(Em,1),Jc=new Xt(wm,1);Fs.setAttribute("position",ya),Fs.setAttribute("aColor",Yc),Fs.setAttribute("aSize",qc),Fs.setAttribute("aShape",Zc),Fs.setAttribute("aRot",Kc),Fs.setAttribute("aFlags",Jc);let Ma=new nn({uniforms:{uPixelRatio:{value:A},uViewportH:{value:k.h*A},uMaxPtSize:{value:ee},uTime:{value:0},uTreeSpin:{value:0},uTexSnowflake:{value:Xe},uTexPinkLeaf:{value:We}},vertexShader:`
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
    `,transparent:!0,depthWrite:!1,blending:mi}),$c=new Tr(Fs,Ma);$c.frustumCulled=!1,$c.renderOrder=10,X.add($c);let Am=[];for(let x=0;x<au;x++){let w=1-Math.sqrt(1-d()*.995),b=_(w,0,.995),v=w*16,D=v-Math.floor(v),O=.68+.46*Math.pow(1-D,.56),W=ri*Math.pow(1-b,.84)*O,Z=d()*Math.PI*2,B=W*(.45+.62*Math.pow(d(),.55)),Q=-.32*Math.pow(B/Math.max(W,.1),1.5)*(1-.5*b),F=Math.cos(Z)*B,Ee=vn+b*Un+Q+m(-.14,.14),$e=Math.sin(Z)*B,we=Z+m(-1.2,1.2),Ne=m(2.4,7.6),Ie=d(),Ue=Ie<.06?2:Ie<.24?1:0,vt=Ue>1.5?m(.12,.21):Ue>.5?m(.065,.135):m(.024,.056);Am.push({t:b,ang:Z,x:F,y:Ee,z:$e,shape:Ue,size:vt,phase:d()*Math.PI*2,kind:d(),rotSpd:m(-1.2,1.2),scX:Math.cos(we)*Ne,scY:m(-2.6,3.6),scZ:Math.sin(we)*Ne})}let Rm=[];for(let x=0;x<cu;x++){let w=1-Math.sqrt(1-d()*.994),b=_(w,0,.994),v=d()*Math.PI*2,D=ri*Math.pow(1-b,.83)*m(.88,1.32),O=Math.cos(v)*D,W=vn+b*Un+m(-.22,.22),Z=Math.sin(v)*D,B=v+m(-1.3,1.3),Q=m(2.2,7.8);Rm.push({t:b,ang:v,x:O,y:W,z:Z,size:m(.11,.26)*(1.05-.35*b),phase:d()*Math.PI*2,kind:d(),rotSpd:m(-1.8,1.8),scX:Math.cos(B)*Q,scY:m(-2.5,3.8),scZ:Math.sin(B)*Q})}let Cm=[];for(let x=0;x<lu;x++){let w=Math.pow(d(),1.22)*.42,b=d(),v=b<.48?2:b<.64?1:4,D=v>3.5?m(.055,.11):v>1.5?m(.14,.28)*(1-w*.85):m(.06,.12);Cm.push({lag:w,swirlA:d()*Math.PI*2,spread:m(.06,.62),dropRate:m(.14,1.05),size:D,shape:v,rotSpd:m(-2,2)})}let Pm=[];for(let x=0;x<hu;x++){let w=d(),b=w<.08?2:w<.2?1:0;Pm.push({uRib:Math.pow(d(),.72),maxDrop:Math.pow(d(),1.55)*.82,radOff:(d()-.5)*.14,size:b>1.5?m(.11,.18):b>.5?m(.055,.105):m(.02,.044),shape:b,phase:d()*Math.PI*2})}let Im=[];for(let x=0;x<Wc;x++){let w=x/Wc,b,v,D=!1,O=!1;if(w<.24)b=Math.pow(d(),.65)*2.15,v=d()*Math.PI*2,O=!0;else if(w<.52){let B=x%3;b=(B===0?2.65:B===1?3.72:4.88)+m(-.11,.11),v=d()*Math.PI*2,D=!0}else{let B=x%6;b=.85+Math.pow(d(),.7)*5.95,v=B*(Math.PI/3)+b*.54+m(-.46,.46)}let W=d(),Z=W<.14?2:W<.34?1:0;Im.push({x:Math.cos(v)*b,y:vn-.16+m(-.02,.04),z:Math.sin(v)*b,rad:b,size:Z>1.5?m(.16,.28):Z>.5?m(.085,.165):m(.036,.072),shape:Z,phase:d()*Math.PI*2,rotSpd:m(-.9,.9),isInner:O,isRing:D})}let Lm=[];for(let x=0;x<pu;x++){let w=d(),b,v,D,O,W,Z,B,Q,F;if(x<(l?30:58)){let Ee=x%2===0?-1:1;b=x<(l?10:18)?m(-5.5,5.5):Ee*m(2.8,9.2),v=m(-3.8,6.8),D=m(-1.5,3.6),O=m(.18,.38),W=m(.4,.68),Z=2,B=m(.5,.88),Q=m(.45,.95),F=m(.28,.54)}else w<.16?(b=m(-8.5,8.5),v=m(-5,7.6),D=m(1.6,5.4),O=m(.36,.76),W=m(.24,.56),Z=4,B=m(.16,.36),Q=m(.45,.95),F=m(.32,.62)):w<.66?(b=m(-11.2,11.2),v=m(-5,7.8),D=m(-6,3),O=m(.22,.56),W=m(.19,.42),Z=2,B=m(.44,.88),Q=m(.48,1.08),F=m(.3,.6)):(b=m(-13.8,13.8),v=m(-5.2,8.2),D=m(-11.5,-2.5),O=m(.14,.36),W=m(.12,.26),Z=4,B=m(.24,.52),Q=m(.32,.72),F=m(.24,.48));Lm.push({x:b,y:v,z:D,spd:O,size:W,shape:Z,alpha:B,swayAmp:Q,swayFreq:F,phase:d()*Math.PI*2,windDrift:m(.1,.28),rotSpd:m(-1.05,1.05)})}let Dm=[];for(let x=0;x<mu;x++){let w=d()<.3,b=m(-Math.PI*.52,Math.PI*.52),v=m(13.5,21.5),D=Math.sin(b)*v*m(.85,1.15),O=-Math.cos(b)*v,W=m(-2.8,12.2);Dm.push({x:D,y:W,z:O,shape:w?1:0,size:w?m(.28,.56):m(.085,.18),alpha:w?m(.62,.98):m(.4,.88),twSpd:m(1.1,3.2),phase:d()*Math.PI*2,tint:d()})}let Nm=[];for(let x=0;x<uu;x++){let w=d()<.55;Nm.push({ang0:d()*Math.PI*2,orbSpd:m(.06,.16)*(d()<.5?1:-1),rad:m(2.65,5.45),y0:m(vn-.1,vn+Un+1.2),riseSpd:m(.12,.3),shape:w?2:1,size:w?m(.17,.33):m(.08,.16),alpha:w?m(.45,.82):m(.5,.92),phase:d()*Math.PI*2,rotSpd:m(-1.2,1.2)})}let Um=[];for(let x=0;x<gu;x++){let w=Math.pow(d(),1.35)*.58,b=ri*.96*Math.pow(1-w,.84)*m(.32,1.05),v=d()*Math.PI*2,D=vn+w*Un+m(-.12,.12),O=Math.max(.04,D-pe),W=d()<.65;Um.push({t:w,x:Math.cos(v)*b,y:pe-O*.82,z:Math.sin(v)*b,depth:O,shape:W?4:0,size:W?m(.11,.26):m(.055,.11),phase:d()*Math.PI*2,kind:d()})}let jc=[];(function(){let w=[{x0:-13.8,x1:-2.2,y0:2.4,y1:.8,sag:1.15,z:-10.8,count:Math.floor(Br*.14)},{x0:-12.2,x1:-2,y0:.3,y1:-.9,sag:.78,z:-9.2,count:Math.floor(Br*.14)},{x0:2.2,x1:13.8,y0:.8,y1:2.3,sag:1.12,z:-10.8,count:Math.floor(Br*.14)},{x0:2,x1:12.2,y0:-.9,y1:.4,sag:.76,z:-9.2,count:Math.floor(Br*.14)}];for(let v of w)for(let D=0;D<v.count;D++){let O=(D+.5)/v.count,W=h(v.x0,v.x1,O)+m(-.08,.08),Z=h(v.y0,v.y1,O)-Math.sin(O*Math.PI)*v.sag+m(-.06,.06),B=v.z+m(-.22,.22);jc.push({x:W,y:Z,z:B,size:m(.32,.6),alpha:m(.46,.84),warmth:d(),twSpd:m(1,2.4),phase:d()*Math.PI*2,isGarland:!0})}let b=0;for(;jc.length<Br;){let v=Ei[b%Ei.length];b++;let D=Math.pow(d(),.78),O=v.w*.36*Math.pow(1-D,.85),W=v.x+m(-O,O),Z=b%4===0,B=Z?pe-(.15+D*(v.h*.55)):pe+.15+D*(v.h*.88),Q=v.z+.14;jc.push({x:W,y:B,z:Q,size:Z?m(.18,.34):m(.2,.38),alpha:Z?m(.18,.36):m(.42,.82),warmth:d(),twSpd:m(1.4,3),phase:d()*Math.PI*2,isGarland:!1})}})();let Fm=[];for(let x=0;x<Vc;x++){let w=x/Vc,b=x*2.399963229728653+m(-.24,.24),v=d(),D=v<.66?2:v<.86?1:4,O=w<.24?h(1.25,2.35,d()):w<.65?h(2.35,4.15,d()):h(4.15,6.45,d()),W=w<.24?.42:.14,Z=w<.24?1.24:1.08,B=h(W,Z,Math.pow(d(),.68));Fm.push({tier:w,ang:b,cosA:Math.cos(b),sinA:Math.sin(b),dNear:O,rNdc:B,delay:m(0,1.35),dur:m(2.4,3.8),size:D===2?m(.14,.29):D===1?m(.08,.16):m(.16,.3),shape:D,phase:d()*Math.PI*2,rotSpd:m(-1.7,1.7),swirlSgn:x%2===0?1:-1,boxOffX:m(-.24,.24),boxOffZ:m(-.24,.24)})}let Om=[];for(let x=0;x<Gc;x++){let w=x/Gc,b=h(.04,.94,Math.pow(w,.74)),v=x*2.3999632+m(-.2,.2),D=ri*.99*Math.pow(1-b,.84)*m(.92,1.09),O=v+m(-1.1,1.1),W=m(2.8,6.8);Om.push({t:b,x:Math.cos(v)*D,y:vn+b*Un+m(-.1,.1),z:Math.sin(v)*D,size:m(.15,.28)*(1.06-.26*b),phase:d()*Math.PI*2,spd:m(1.4,3.2),warmth:d(),scX:Math.cos(O)*W,scY:m(-2,3),scZ:Math.sin(O)*W})}let Bm=[],vu=l?90:140;for(let x=0;x<du;x++){let w=x<vu,b=d()*Math.PI*2,v=w?m(.45,1.65):m(.55,2.35),D=d(),O=D<.22?2:D<.66?1:0;Bm.push({isWax:w,lx:w?Dt*.37+Math.cos(b)*m(0,.09):m(-Dt*.5,Dt*.5),ly:w?-.02+Math.sin(b)*m(0,.09):m(-dn*.5,dn*.5),lz:w?m(.02,.06):m(-.02,.03),vx:Math.cos(b)*v+(w?.25:0),vy:Math.sin(b)*v+(w?.22:m(-.25,.55)),vz:m(.15,1.35)*(w?.7:1),swirlA:b,swirlR:m(.28,1.15),size:w?m(.045,.11):O===2?m(.11,.21):m(.055,.13),shape:O,warmth:d(),phase:d()*Math.PI*2,rotSpd:m(-2.2,2.2)})}let Yx=[{period:7.5,offset:1.2,sx:-9.5,sy:7.8,sz:-12.5,dx:4.8,dy:-2.4},{period:9.2,offset:4.8,sx:9.8,sy:8.4,sz:-13.5,dx:-5.2,dy:-2.5},{period:11.4,offset:7.9,sx:-7.5,sy:9.2,sz:-14,dx:4.4,dy:-2}],Qc=pu+mu+Br+Wc+gu+Xx,el=new Float32Array(Qc*3),Sa=new Float32Array(Qc*4),ba=new Float32Array(Qc*4),Ta=new Float32Array(Qc*4);{let x=0,w=(b,v,D,O,W,Z,B,Q,F,Ee,$e,we,Ne,Ie,Ue)=>{el[x*3]=b,el[x*3+1]=v,el[x*3+2]=D,Sa[x*4]=O,Sa[x*4+1]=W,Sa[x*4+2]=Z,Sa[x*4+3]=B,ba[x*4]=Q,ba[x*4+1]=F,ba[x*4+2]=Ee,ba[x*4+3]=$e,Ta[x*4]=we,Ta[x*4+1]=Ne,Ta[x*4+2]=Ie,Ta[x*4+3]=Ue,x++};for(let b=0;b<pu;b++){let v=Lm[b];w(v.x,v.y,v.z,0,v.size,v.shape,v.alpha,v.phase,v.spd,v.swayAmp,v.swayFreq,v.windDrift,v.rotSpd,0,0)}for(let b=0;b<mu;b++){let v=Dm[b];w(v.x,v.y,v.z,1,v.size,v.shape,v.alpha,v.phase,v.twSpd,v.tint,0,0,0,0,0)}for(let b=0;b<Br;b++){let v=jc[b];w(v.x,v.y,v.z,2,v.size,4,v.alpha,v.phase,v.twSpd,v.warmth,0,0,0,0,0)}for(let b=0;b<Wc;b++){let v=Im[b],D=v.isRing?1:v.isInner?.92:.72;w(v.x,v.y,v.z,3,v.size,v.shape,D,v.phase,v.rotSpd,v.rad,0,0,0,0,0)}for(let b=0;b<gu;b++){let v=Um[b];w(v.x,v.y,v.z,4,v.size,v.shape,.62,v.phase,v.kind,v.depth,v.t,0,0,0,0)}for(let b=0;b<fm;b++){let v=Yx[b];for(let D=0;D<xu;D++){let O=D/(xu-1);w(v.sx,v.sy,v.sz,5,D===0?.26:h(.085,.025,O),D===0?1:0,.92,v.offset,v.period,O,0,v.dx,v.dy,0,0)}}}let Ea=new Cn;Ea.setAttribute("position",new Xt(el,3)),Ea.setAttribute("aP1",new Xt(Sa,4)),Ea.setAttribute("aP2",new Xt(ba,4)),Ea.setAttribute("aP3",new Xt(Ta,4));let qi=new nn({uniforms:{uPixelRatio:{value:A},uViewportH:{value:k.h*A},uMaxPtSize:{value:ee},uTime:{value:0},uPinkMix:{value:0},uWorldVis:{value:0},uSnowActVis:{value:.42},uFreezeR:{value:0},uFloorVis:{value:0},uReflectVis:{value:0},uTreeWaveH:{value:0},uSpinOffset:{value:0},uTexSnowflake:{value:Xe},uTexPinkLeaf:{value:We}},vertexShader:`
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
    `,transparent:!0,depthWrite:!1,blending:mi}),tl=new Tr(Ea,qi);tl.frustumCulled=!1,tl.renderOrder=5,X.add(tl);let ni=(()=>{let x=null,w=null,b=!0,v=null,D=0;function O(){if(!x){let B=window.AudioContext||window.webkitAudioContext;if(!B)return null;x=new B,w=x.createGain(),w.gain.value=b?.32:0,w.connect(x.destination)}return x.state==="suspended"&&x.resume().catch(()=>{}),x}function W(B,Q,F,Ee=0){if(!b)return;let $e=O();if(!$e)return;let we=$e.currentTime+Ee,Ne=$e.createOscillator(),Ie=$e.createOscillator(),Ue=$e.createGain(),vt=$e.createGain();Ne.type="sine",Ne.frequency.setValueAtTime(B,we),Ie.type="triangle",Ie.frequency.setValueAtTime(B*2,we),vt.gain.setValueAtTime(.14,we),Ue.gain.setValueAtTime(1e-4,we),Ue.gain.exponentialRampToValueAtTime(F,we+.025),Ue.gain.exponentialRampToValueAtTime(1e-4,we+Q),Ne.connect(Ue),Ie.connect(vt),vt.connect(Ue),Ue.connect(w),Ne.start(we),Ie.start(we),Ne.stop(we+Q+.05),Ie.stop(we+Q+.05)}let Z=[[783.99,392],[880,0],[783.99,0],[659.25,329.63],[783.99,392],[880,0],[783.99,0],[659.25,329.63],[1174.66,587.33],[1174.66,0],[987.77,493.88],[0,0],[1046.5,523.25],[1046.5,0],[783.99,392],[0,0],[880,440],[880,0],[1046.5,0],[987.77,0],[880,0],[783.99,392],[880,0],[783.99,0],[659.25,329.63],[0,0],[523.25,261.63],[0,0]];return{unlock:()=>{b&&O()},playGiftOpen:()=>[523.25,659.25,783.99,987.77,1318.5,1567.98].forEach((B,Q)=>W(B,2.4,.12-Q*.01,Q*.11)),playCardUnfold:()=>[659.25,783.99,987.77,1174.66,1567.98,1975.53].forEach((B,Q)=>W(B,2.3,.095,Q*.085)),playCardDissolve:()=>[587.33,783.99,987.77,1174.66,1318.5,1567.98,2093,2637.02].forEach((B,Q)=>W(B,2.6,.1,Q*.075)),playSnowflakeAscent:()=>[783.99,987.77,1174.66,1318.5,1567.98,1975.53,2349.32].forEach((B,Q)=>W(B,2.2,.085,Q*.42)),playTreeBloom:()=>[392,523.25,659.25,783.99,1046.5,1318.5].forEach((B,Q)=>W(B,3.2,.09,Q*.14)),playTreeCrown:()=>[261.63,392,523.25,659.25,783.99,1046.5,1567.98,2093].forEach((B,Q)=>W(B,3.8,.1,Q*.075)),playScatterTransform:B=>(B?[1567.98,1318.5,1174.66,987.77,880,1046.5,1318.5,1661.22,1975.53,2489.02]:[1975.53,1567.98,1318.5,1046.5,783.99,987.77,1174.66,1567.98,2093]).forEach((Q,F)=>W(Q,2.4,.11,F*.12)),playPinkBloom:()=>[311.13,392,466.16,587.33,698.46,932.33,1174.66,1567.98].forEach((B,Q)=>W(B,4.2,.095,Q*.075)),startMelody:()=>{v&&clearInterval(v),D=0,v=setInterval(()=>{if(!b)return;let B=Z[D%Z.length];B[0]&&W(B[0],2.4,.068,0),B[1]&&W(B[1],3,.04,.02),D++},720)},stopMelody:()=>{v&&(clearInterval(v),v=null)},setEnabled:B=>{b=B,w&&x&&w.gain.setTargetAtTime(B?.32:0,x.currentTime,.12),B&&O()},isEnabled:()=>b}})(),_e="IDLE",Gn=0,Qt=0,Je=0,yn=0,ai=0,Kn=0,Jn=-1,cr=12,wa=!1,Aa=!1,Ra=!1,Ca=!1,nl=!1,Pa=0,lr=0,zr=.19,ci=.19,hr=me.giftDist,Pn=me.giftDist,kr=me.giftLookY,Bn=me.giftLookY,li=!1,Ia=!1,il=!1,sl=!1,zm=0,km=0,yu=0,Mu=0,Hm=!1,Hr=0,Vm=0,Su=0,bu=0,Gm=document.getElementById("btn-replay"),rl=document.getElementById("card-hint"),Os=y.domElement,Wm="";Gm&&Gm.addEventListener("click",Ru),Os.addEventListener("contextmenu",x=>x.preventDefault()),Os.addEventListener("touchstart",x=>{ni.unlock(),x.touches.length===2&&(Ia=!1,il=!0,li=!0,Hr=Math.hypot(x.touches[0].clientX-x.touches[1].clientX,x.touches[0].clientY-x.touches[1].clientY),Vm=Pn,Su=(x.touches[0].clientY+x.touches[1].clientY)*.5)},{passive:!0}),Os.addEventListener("touchmove",x=>{if(x.touches.length===2&&Hr>0){x.preventDefault();let w=Math.hypot(x.touches[0].clientX-x.touches[1].clientX,x.touches[0].clientY-x.touches[1].clientY),b=Hr/Math.max(w,10);Pn=_(Vm*b,1.65,26);let v=(x.touches[0].clientY+x.touches[1].clientY)*.5,D=v-Su;Su=v,(_e==="WHITE"||_e==="TO_PINK"||_e==="TO_WHITE")&&(Bn=_(Bn+D*.0055*(Pn/8),-2.2,3.6))}},{passive:!1}),Os.addEventListener("touchend",x=>{x.touches.length<2&&(Hr=0)},{passive:!0}),Os.addEventListener("pointerdown",x=>{Hr>0||(Ia=!0,il=!1,sl=x.button===2||x.shiftKey,zm=yu=x.clientX,km=Mu=x.clientY,(_e==="WHITE"||_e==="TO_PINK"||_e==="TO_WHITE")&&Os.classList.add("dragging"))}),window.addEventListener("pointermove",x=>{let w=x.clientX/window.innerWidth*2-1,b=x.clientY/window.innerHeight*2-1;if(Hm=_e==="IDLE"&&!l&&Math.hypot(w,b)<.36,!Ia||Hr>0)return;let v=x.clientX-yu,D=x.clientY-Mu,O=_e==="WHITE"||_e==="TO_PINK"||_e==="TO_WHITE";Math.hypot(x.clientX-zm,x.clientY-km)>7&&(il=!0,O&&(li=!0)),yu=x.clientX,Mu=x.clientY,O&&(sl||x.shiftKey?Bn=_(Bn+D*.0065*Math.max(.35,Pn/9),-2.2,3.6):(lr-=v*.0058,ci=_(ci+D*.0044,-.32,.78)))}),window.addEventListener("pointerup",()=>{if(Ia&&!il&&!sl&&Hr===0){let x=performance.now(),w=_e==="WHITE"||_e==="TO_PINK"||_e==="TO_WHITE";x-bu<280&&li&&w?(lr=0,ci=.11,Pn=me.treeDist,Bn=me.treeLookY,bu=0):(bu=x,_e==="IDLE"?Tu():_e==="CARD_CLOSED"&&yn>=.85?Eu():_e==="CARD_OPEN"&&ai>=.75?wu():_e==="WHITE"&&Gn>=11.8?La():_e==="TO_PINK"&&Qt>=5.5?Au():_e==="TO_WHITE"&&Qt>=5.5&&La())}Ia=!1,sl=!1,Os.classList.remove("dragging")}),Os.addEventListener("dblclick",()=>{(_e==="WHITE"||_e==="TO_PINK"||_e==="TO_WHITE")&&(lr=0,ci=.11,Pn=me.treeDist,Bn=me.treeLookY)}),Os.addEventListener("wheel",x=>{if(x.preventDefault(),_e==="CARD_CLOSED"||_e==="CARD_OPEN"||_e==="CARD_CLOSING")return;li=!0;let w=_e==="IDLE"?1.85:1.65;Pn=_(Pn+x.deltaY*.0042*Math.max(.38,Pn/10),w,26)},{passive:!1}),window.addEventListener("keydown",x=>{x.code==="Space"||x.code==="Enter"?(x.preventDefault(),_e==="IDLE"?Tu():_e==="CARD_CLOSED"&&yn>=.85?Eu():_e==="CARD_OPEN"&&ai>=.75?wu():_e==="WHITE"&&Gn>=11.8?La():_e==="TO_PINK"&&Qt>=5.5?Au():_e==="TO_WHITE"&&Qt>=5.5&&La()):x.code==="KeyR"&&Ru()}),window.addEventListener("resize",ol),window.addEventListener("orientationchange",()=>setTimeout(ol,120));let al="",Cu="",cl=16.6,Da=0;window.__whiteXmas={open:Tu,openCard:Eu,closeCard:wu,triggerToPink:La,triggerToWhite:Au,stepFrame:x=>ku(x),setCameraTarget:(x,w,b,v)=>{li=!0,typeof x=="number"&&(Pn=_(x,1.65,26)),typeof w=="number"&&(Bn=_(w,-2.5,3.6)),typeof b=="number"&&(lr=b),typeof v=="number"&&(ci=v)},releaseCamera:()=>{li=!1},getCanvas:()=>y.domElement,replay:()=>{Na(),Ru()},seekCard:(x,w)=>{Na(),li=!1,_e=x||"CARD_CLOSED",Gn=0,Qt=0,yn=x==="CARD_CLOSED"?w||0:2.2,ai=x==="CARD_OPEN"?w||0:1.6,Kn=x==="CARD_CLOSING"&&w||0,Pa=lr=0,hr=Pn=me.giftDist,zr=ci=.2,kr=Bn=me.giftLookY,_e==="CARD_CLOSED"&&yn>=1.5?vi("\u70B9\u51FB\u706B\u6F06\uFF0C\u5C55\u5F00\u5723\u8BDE\u8D3A\u5361"):_e==="CARD_OPEN"&&ai>=.85?vi("\u8F7B\u70B9\u6536\u8D77\u8D3A\u5361\uFF0C\u5F00\u542F\u5723\u8BDE\u6811"):vi("")},seek:x=>{Na(),vi(""),_e="WHITE",Gn=x,yn=2.2,ai=1.6,Kn=1.65,_a.set(0,.25,1.85);let w=E(g(3.2,9.2,x));hr=Pn=h(me.giftDist,me.treeDist,w),zr=ci=h(.2,.11,w),kr=Bn=h(me.giftLookY,me.treeLookY,w),wa=x>=3.4,Aa=x>=5.8,Ra=x>=11.8,Ca=x>=12.8},seekPink:(x,w)=>{Na(),vi(""),Gn=14.5,_e="TO_PINK",Qt=x,typeof w=="number"?Jn=(w%cr+cr)%cr:Jn<0&&(Jn=0),hr=Pn=me.treeDist,zr=ci=.11,kr=Bn=me.treeLookY,wa=Aa=Ra=Ca=!0,nl=x>=3.2},setBurstMode:x=>{Jn=(x%cr+cr)%cr},zoom:(x,w,b,v)=>{li=!0,typeof x=="number"&&(hr=Pn=_(x,1.65,26)),typeof w=="number"&&(kr=Bn=_(w,-2.5,3.6)),typeof b=="number"&&(Pa=lr=b),typeof v=="number"&&(zr=ci=v)},getState:()=>({state:_e,cardTime:yn,cardOpenTime:ai,cardCloseTime:Kn,seqTime:Gn,morphTime:Qt,burstMode:Jn,isMobile:l,isWeChat:c,useBloom:P,hasEnvMap:kt,hasHalfFloatFBO:q,maxDpr:z,dynDpr:A,fpsAvgMs:Math.round(cl*10)/10,framing:me})};let Rs=[0,0,0,0],qx=.26,ur=0,Pu=.38,Iu=1,ll=0,hl=0,ul=14,fl=1,Lu=0,dl=0,Du=0,pl=1,Nu=0,Xm=0,Ym=0,qm=1;ce.parent||X.add(ce);let ml=new ss(16777215,0,7.5,1.8);ml.position.set(.25,.45,-.35),ce.add(ml);let Gr=l?96:168,Zm=[];for(let x=0;x<Gr;x++){let w=x*2.399963229728653+m(-.18,.18),b=.48+.72*Math.pow(d(),.65);Zm.push({ang:w,cosA:Math.cos(w),sinA:Math.sin(w),ring:b,phase:d(),speed:m(.85,1.55),len:m(1.4,3.4),thick:m(.006,.015),tint:d()})}let Li=new Float32Array(Gr*4*3),zs=new Float32Array(Gr*4*2),Ua=new Float32Array(Gr*4),Wr=new Uint16Array(Gr*6);for(let x=0;x<Gr;x++){let w=x*4;zs[w*2]=0,zs[w*2+1]=0,zs[(w+1)*2]=0,zs[(w+1)*2+1]=1,zs[(w+2)*2]=1,zs[(w+2)*2+1]=0,zs[(w+3)*2]=1,zs[(w+3)*2+1]=1;let b=x*6;Wr[b]=w,Wr[b+1]=w+1,Wr[b+2]=w+2,Wr[b+3]=w+2,Wr[b+4]=w+1,Wr[b+5]=w+3}let Xr=new Cn;Xr.setAttribute("position",new Xt(Li,3)),Xr.setAttribute("uv",new Xt(zs,2)),Xr.setAttribute("aAlpha",new Xt(Ua,1)),Xr.setIndex(new Xt(Wr,1));let Uu=new nn({uniforms:{uColorA:{value:new he(13167871)},uColorB:{value:new he(16777215)}},vertexShader:`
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
    `,transparent:!0,depthWrite:!1,depthTest:!1,side:di,blending:mi}),xo=new zt(Xr,Uu);xo.visible=!1,xo.frustumCulled=!1,xo.renderOrder=20,ce.add(xo);let mt=new En,Km=new he,Fu=new he,Ou=new he,zu=null,gl=0,Zi=new N(0,.25,1.85),hi=.92,jb=new Ai,Jm=new Ai,Qb=new ts;Jx(),n(100),window.__XMAS_BOOTED__=!0,i(),o?ku(1/60):requestAnimationFrame($m)}catch(o){console.error("WebGL boot failed, engaging ES5 2D fallback:",o),r()}})()});$b();})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
