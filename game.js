import{$ as Un,$a as Xa,$b as Kl,A as dl,Ab as Eo,Ac as Zl,B as ul,Ba as En,Bb as To,Bc as yo,Bd as oc,C as pl,Ca as Hl,Cb as Ao,Cc as Ql,D as hl,Da as kl,Db as bo,Dc as jl,Dd as An,E as ml,Ea as fa,Eb as Ro,Ec as Do,Ed as ua,Ee as Wo,Eg as nr,F as _l,Fa as Xr,Fb as Ya,Fc as Uo,Fd as sc,Fe as Xo,Ff as mc,Fg as vc,G as gl,Ga as ii,Gb as Co,Gf as _c,H as vl,Ha as Nn,Hd as ai,He as Oi,I as Sl,Ia as In,Id as Qa,Ie as qo,J as Ml,Ja as qr,Jd as Ue,Je as Ko,K as xl,Ka as Kr,Ke as $n,L as El,La as Si,Ld as Go,Le as pa,M as Tl,Ma as Vl,Md as Ii,Me as Yo,N as Al,Na as zl,Ne as Fi,O as bl,Oa as Wl,Oe as Ja,P as Rl,Pa as Xl,Pd as bn,Q as Cl,Qa as Kn,Qc as No,R as wl,Ra as Mi,Rc as Io,S as Ll,Sa as Yn,T as Fr,Ta as ql,U as Pl,Ua as Yr,Ud as lc,V as yl,Va as xi,W as Dl,Wa as $r,Wd as cc,X as Ul,Y as Nl,Ya as Zr,Yd as ri,Z as Il,Za as za,Zc as Jl,_ as Ol,_a as Wa,_b as wo,_c as ec,_d as sn,a as Zf,aa as Br,ab as qa,ac as Ei,b as il,ba as Gr,bb as Qr,bc as $a,bd as Oo,be as fc,ca as Hr,cb as jr,cc as Lo,cd as lt,da as kr,db as Jr,dc as Po,dd as vt,de as Ho,df as ha,e as al,ea as Vr,eb as eo,ec as ut,ed as Fo,ee as ko,f as Ur,fa as zr,fb as to,ff as ma,g as rl,ga as sa,gb as no,gd as tc,gf as $o,hb as io,hd as nc,he as On,hf as Zo,ib as ao,id as ic,ie as mt,if as Qo,ig as tr,j as _i,jb as ro,jd as ac,jf as oi,k as ol,ka as vi,kb as Ka,l as Di,la as ni,lb as oo,ld as Za,le as dc,lg as Ti,m as ti,ma as la,mb as so,mf as zt,n as $t,na as ca,nb as lo,nd as Lt,o as Zt,oa as Fl,ob as co,od as da,oe as ja,of as Fn,og as gc,p as gi,pa as ka,pb as fo,pd as et,pe as Vo,pg as _a,ph as Jo,q as oa,qa as Bl,qb as uo,qd as je,qe as uc,r as Nr,ra as cn,rb as po,rd as Tt,s as Ir,sa as Va,sb as ho,t as Or,tb as mo,tf as er,u as sl,ua as Wr,ub as _o,uf as tn,vb as go,vd as rc,vf as jo,w as Ui,wa as _n,wb as vo,wd as en,wf as pc,x as ll,xa as Gl,xb as So,xe as zo,xf as nn,y as cl,yb as Mo,yc as Yl,yd as Tn,yf as hc,z as fl,za as Ni,zb as xo,zc as $l,zd as Bo,zf as Rn}from"./part-GZZEWIV6.js";function Hc(){let e=null,n=!1,t=null,i=null;function a(r,o){i=e.requestAnimationFrame(a),t(r,o)}return{start:function(){n!==!0&&t!==null&&e!==null&&(i=e.requestAnimationFrame(a),n=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(i),n=!1},setAnimationLoop:function(r){t=r},setContext:function(r){e=r}}}function Qf(e){let n=new WeakMap;function t(c,_){let E=c.array,b=c.usage,M=E.byteLength,A=e.createBuffer();e.bindBuffer(_,A),e.bufferData(_,E,b),c.onUploadCallback();let u;if(E instanceof Float32Array)u=e.FLOAT;else if(typeof Float16Array<"u"&&E instanceof Float16Array)u=e.HALF_FLOAT;else if(E instanceof Uint16Array)u=e.UNSIGNED_SHORT;else if(E instanceof Int16Array)u=e.SHORT;else if(E instanceof Uint32Array)u=e.UNSIGNED_INT;else if(E instanceof Int32Array)u=e.INT;else if(E instanceof Int8Array)u=e.BYTE;else if(E instanceof Uint8Array)u=e.UNSIGNED_BYTE;else if(E instanceof Uint8ClampedArray)u=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+E);return{buffer:A,type:u,bytesPerElement:E.BYTES_PER_ELEMENT,version:c.version,size:M}}function i(c,_,E){let b=_.array,M=_.updateRanges;if(e.bindBuffer(E,c),M.length===0)e.bufferSubData(E,0,b);else{M.sort(a);let A=0;for(let u=1;u<M.length;u++){let v=M[A],p=M[u];p.start<=v.start+v.count+1?v.count=Math.max(v.count,p.start+p.count-v.start):(++A,M[A]=p)}M.length=A+1;for(let u=0,v=M.length;u<v;u++){let p=M[u];e.bufferSubData(E,p.start*b.BYTES_PER_ELEMENT,b,p.start,p.count)}_.clearUpdateRanges()}_.onUploadCallback()}function a(c,_){return c.start-_.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),n.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let _=n.get(c);_&&(e.deleteBuffer(_.buffer),n.delete(c))}function h(c,_){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let b=n.get(c);(!b||b.version<c.version)&&n.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let E=n.get(c);if(E===void 0)n.set(c,t(c,_));else if(E.version<c.version){if(E.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(E.buffer,c,_),E.version=c.version}}return{get:r,remove:o,update:h}}var jf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Jf=`#ifdef USE_ALPHAHASH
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
#endif`,ed=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,td=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,nd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,id=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ad=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,rd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,od=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,sd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ld=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,cd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,fd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,dd=`#ifdef USE_IRIDESCENCE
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
#endif`,ud=`#ifdef USE_BUMPMAP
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
#endif`,pd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,hd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,md=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,_d=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,gd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,vd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Sd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Md=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,xd=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,Ed=`vec3 transformedNormal = objectNormal;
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
#endif`,Td=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ad=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,bd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Rd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Cd="gl_FragColor = linearToOutputTexel( gl_FragColor );",wd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ld=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Pd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,yd=`#ifdef USE_ENVMAP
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
#endif`,Dd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ud=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Nd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Id=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Od=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Fd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Bd=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Gd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Hd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,kd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Vd=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,zd=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Wd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Xd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,qd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Kd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Yd=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,$d=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Zd=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Qd=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,jd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Jd=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,eu=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,tu=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,nu=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,iu=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,au=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ru=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ou=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,su=`#if defined( USE_POINTS_UV )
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
#endif`,lu=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,cu=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,fu=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,du=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,uu=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pu=`#ifdef USE_MORPHTARGETS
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
#endif`,hu=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mu=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,_u=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,gu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Su=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Mu=`#ifdef USE_NORMALMAP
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
#endif`,xu=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Eu=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Tu=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Au=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,bu=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ru=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Cu=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,wu=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Lu=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Pu=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,yu=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Du=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Uu=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Nu=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,Iu=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,Ou=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,Fu=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Bu=`#ifdef USE_SKINNING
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
#endif`,Gu=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Hu=`#ifdef USE_SKINNING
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
#endif`,ku=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Vu=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,zu=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Wu=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Xu=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,qu=`#ifdef USE_TRANSMISSION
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
#endif`,Ku=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,Yu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,$u=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,Zu=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Qu=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ju=`uniform sampler2D t2D;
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
}`,Ju=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ep=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,np=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ip=`#include <common>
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
}`,ap=`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,rp=`#define DISTANCE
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
}`,op=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,sp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,lp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cp=`uniform float scale;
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
}`,fp=`uniform vec3 diffuse;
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
}`,dp=`#include <common>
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
}`,up=`uniform vec3 diffuse;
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
}`,pp=`#define LAMBERT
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
}`,hp=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,mp=`#define MATCAP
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
}`,_p=`#define MATCAP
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
}`,gp=`#define NORMAL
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
}`,vp=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Sp=`#define PHONG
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
}`,Mp=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,xp=`#define STANDARD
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
}`,Ep=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,Tp=`#define TOON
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
}`,Ap=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,bp=`uniform float size;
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
}`,Rp=`uniform vec3 diffuse;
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
}`,Cp=`#include <common>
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
}`,wp=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,Lp=`uniform float rotation;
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
}`,Pp=`uniform vec3 diffuse;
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
}`,ze={alphahash_fragment:jf,alphahash_pars_fragment:Jf,alphamap_fragment:ed,alphamap_pars_fragment:td,alphatest_fragment:nd,alphatest_pars_fragment:id,aomap_fragment:ad,aomap_pars_fragment:rd,batching_pars_vertex:od,batching_vertex:sd,begin_vertex:ld,beginnormal_vertex:cd,bsdfs:fd,iridescence_fragment:dd,bumpmap_pars_fragment:ud,clipping_planes_fragment:pd,clipping_planes_pars_fragment:hd,clipping_planes_pars_vertex:md,clipping_planes_vertex:_d,color_fragment:gd,color_pars_fragment:vd,color_pars_vertex:Sd,color_vertex:Md,common:xd,defaultnormal_vertex:Ed,displacementmap_pars_vertex:Td,displacementmap_vertex:Ad,emissivemap_fragment:bd,emissivemap_pars_fragment:Rd,colorspace_fragment:Cd,colorspace_pars_fragment:wd,envmap_fragment:Ld,envmap_common_pars_fragment:Pd,envmap_pars_fragment:yd,envmap_pars_vertex:Dd,envmap_physical_pars_fragment:zd,envmap_vertex:Ud,fog_vertex:Nd,fog_pars_vertex:Id,fog_fragment:Od,fog_pars_fragment:Fd,gradientmap_pars_fragment:Bd,lightmap_pars_fragment:Gd,lights_lambert_fragment:Hd,lights_lambert_pars_fragment:kd,lights_pars_begin:Vd,lights_toon_fragment:Wd,lights_toon_pars_fragment:Xd,lights_phong_fragment:qd,lights_phong_pars_fragment:Kd,lights_physical_fragment:Yd,lights_physical_pars_fragment:$d,lights_fragment_begin:Zd,lights_fragment_maps:Qd,lights_fragment_end:jd,lightprobes_pars_fragment:Jd,logdepthbuf_fragment:eu,logdepthbuf_pars_fragment:tu,logdepthbuf_pars_vertex:nu,logdepthbuf_vertex:iu,map_fragment:au,map_pars_fragment:ru,map_particle_fragment:ou,map_particle_pars_fragment:su,metalnessmap_fragment:lu,metalnessmap_pars_fragment:cu,morphinstance_vertex:fu,morphcolor_vertex:du,morphnormal_vertex:uu,morphtarget_pars_vertex:pu,morphtarget_vertex:hu,normal_fragment_begin:mu,normal_fragment_maps:_u,normal_pars_fragment:gu,normal_pars_vertex:vu,normal_vertex:Su,normalmap_pars_fragment:Mu,clearcoat_normal_fragment_begin:xu,clearcoat_normal_fragment_maps:Eu,clearcoat_pars_fragment:Tu,iridescence_pars_fragment:Au,opaque_fragment:bu,packing:Ru,premultiplied_alpha_fragment:Cu,project_vertex:wu,dithering_fragment:Lu,dithering_pars_fragment:Pu,roughnessmap_fragment:yu,roughnessmap_pars_fragment:Du,shadowmap_pars_fragment:Uu,shadowmap_pars_vertex:Nu,shadowmap_vertex:Iu,shadowmask_pars_fragment:Ou,skinbase_vertex:Fu,skinning_pars_vertex:Bu,skinning_vertex:Gu,skinnormal_vertex:Hu,specularmap_fragment:ku,specularmap_pars_fragment:Vu,tonemapping_fragment:zu,tonemapping_pars_fragment:Wu,transmission_fragment:Xu,transmission_pars_fragment:qu,uv_pars_fragment:Ku,uv_pars_vertex:Yu,uv_vertex:$u,worldpos_vertex:Zu,background_vert:Qu,background_frag:ju,backgroundCube_vert:Ju,backgroundCube_frag:ep,cube_vert:tp,cube_frag:np,depth_vert:ip,depth_frag:ap,distance_vert:rp,distance_frag:op,equirect_vert:sp,equirect_frag:lp,linedashed_vert:cp,linedashed_frag:fp,meshbasic_vert:dp,meshbasic_frag:up,meshlambert_vert:pp,meshlambert_frag:hp,meshmatcap_vert:mp,meshmatcap_frag:_p,meshnormal_vert:gp,meshnormal_frag:vp,meshphong_vert:Sp,meshphong_frag:Mp,meshphysical_vert:xp,meshphysical_frag:Ep,meshtoon_vert:Tp,meshtoon_frag:Ap,points_vert:bp,points_frag:Rp,shadow_vert:Cp,shadow_frag:wp,sprite_vert:Lp,sprite_frag:Pp},Sa=class extends Tn{constructor(n=1,t={}){super(n,n,t),this.isWebGLCubeRenderTarget=!0;let i={width:n,height:n,depth:1},a=[i,i,i,i,i,i];this.texture=new Wo(a),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(n,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},a=new $n(5,5,5),r=new nn({name:"CubemapFromEquirect",uniforms:er(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:$t,blending:gi});r.uniforms.tEquirect.value=t;let o=new mt(a,r),h=t.minFilter;return t.minFilter===Ni&&(t.minFilter=_n),new nr(1,10,this).update(n,o),t.minFilter=h,o.geometry.dispose(),o.material.dispose(),this}clear(n,t=!0,i=!0,a=!0){let r=n.getRenderTarget();for(let o=0;o<6;o++)n.setRenderTarget(this,o),n.clear(t,i,a);n.setRenderTarget(r)}},rr=class{constructor(n,t){this._renderer=n,this._name=t,this._cubeCamera=new nr(1,10,null),this._boxMesh=new mt(new $n(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(n,t){let i;return n.mapping===vi||n.mapping===ni?(this._cubemapMaterial===null&&(this._cubemapMaterial=Mc(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=n.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Sc(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=n,this.render(t,0,i),t}render(n,t,i){let a=this._boxMesh,r=this._cubeCamera;a.material=i,r.renderTarget=n,r.activeMipmapLevel=t;let o=n.width>>t;n.viewport.set(0,0,o,o),r.update(this._renderer,a),n.viewport.set(0,0,n.width,n.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Mc(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sc(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(n){this._boxMesh.material=n,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function or(e,n,t){return new Sa(e,{minFilter:Ni,generateMipmaps:n,type:In,colorSpace:Lo,depthBuffer:t})}function Hi(e,n,t){return new nn({name:e,uniforms:n,vertexShader:ze.cube_vert,fragmentShader:t,side:$t,blending:gi,depthTest:!1,depthWrite:!1})}function Sc(e){return Hi(e+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Mc(e){return Hi(e+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var yp=256,xc=256,Dp=512,ns=class{constructor(n){this._cubeMapGenerator=new rr(n,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(n,t,i=null){let a=t*9-1,r=(a<0?Math.max(a+1,0):Math.pow(2,a))/64,o=Math.min(Math.max(Za(6/r),16),yp),h=Math.min(2*o,xc),c=2/h,_=2/o,E=Math.max(Math.sqrt(Math.max(r*r-_*_/3-c*c/6,0)),.25*_);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=or(o,!1,!1),i.texture.minFilter=_n);let b=this._getSourceTarget(n);this._blurMaterial===null&&(this._blurMaterial=Up());let M=this._blurMaterial.uniforms;return M.envMap.value=b.texture,M.falloff.value=-.5/(E*E),M.level.value=Math.log2(b.width/h),M.sourceSize.value=h,M.radius.value=o>16?Math.ceil(4*E/c):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(n){let t=n.image,a=n.mapping===vi||n.mapping===ni?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Za(a),xc),Dp);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=or(r,!0,!1)),this._cubeMapGenerator.fromTexture(n,this._sourceTarget),this._sourceTarget}};function Up(){return Hi("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var pe={common:{diffuse:{value:new Ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new je}},envmap:{envMap:{value:null},envMapRotation:{value:new je},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new je},normalScale:{value:new Lt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ue(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0},uvTransform:{value:new je}},sprite:{diffuse:{value:new Ue(16777215)},opacity:{value:1},center:{value:new Lt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}}},fn={basic:{uniforms:tn([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.fog]),vertexShader:ze.meshbasic_vert,fragmentShader:ze.meshbasic_frag},lambert:{uniforms:tn([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new Ue(0)},envMapIntensity:{value:1}}]),vertexShader:ze.meshlambert_vert,fragmentShader:ze.meshlambert_frag},phong:{uniforms:tn([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new Ue(0)},specular:{value:new Ue(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ze.meshphong_vert,fragmentShader:ze.meshphong_frag},standard:{uniforms:tn([pe.common,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.roughnessmap,pe.metalnessmap,pe.fog,pe.lights,{emissive:{value:new Ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ze.meshphysical_vert,fragmentShader:ze.meshphysical_frag},toon:{uniforms:tn([pe.common,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.gradientmap,pe.fog,pe.lights,{emissive:{value:new Ue(0)}}]),vertexShader:ze.meshtoon_vert,fragmentShader:ze.meshtoon_frag},matcap:{uniforms:tn([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,{matcap:{value:null}}]),vertexShader:ze.meshmatcap_vert,fragmentShader:ze.meshmatcap_frag},points:{uniforms:tn([pe.points,pe.fog]),vertexShader:ze.points_vert,fragmentShader:ze.points_frag},dashed:{uniforms:tn([pe.common,pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ze.linedashed_vert,fragmentShader:ze.linedashed_frag},depth:{uniforms:tn([pe.common,pe.displacementmap]),vertexShader:ze.depth_vert,fragmentShader:ze.depth_frag},normal:{uniforms:tn([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,{opacity:{value:1}}]),vertexShader:ze.meshnormal_vert,fragmentShader:ze.meshnormal_frag},sprite:{uniforms:tn([pe.sprite,pe.fog]),vertexShader:ze.sprite_vert,fragmentShader:ze.sprite_frag},background:{uniforms:{uvTransform:{value:new je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ze.background_vert,fragmentShader:ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new je}},vertexShader:ze.backgroundCube_vert,fragmentShader:ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ze.cube_vert,fragmentShader:ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ze.equirect_vert,fragmentShader:ze.equirect_frag},distance:{uniforms:tn([pe.common,pe.displacementmap,{referencePosition:{value:new et},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ze.distance_vert,fragmentShader:ze.distance_frag},shadow:{uniforms:tn([pe.lights,pe.fog,{color:{value:new Ue(0)},opacity:{value:1}}]),vertexShader:ze.shadow_vert,fragmentShader:ze.shadow_frag}};fn.physical={uniforms:tn([fn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new je},clearcoatNormalScale:{value:new Lt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new je},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new je},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new je},sheen:{value:0},sheenColor:{value:new Ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new je},transmissionSamplerSize:{value:new Lt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new je},attenuationDistance:{value:0},attenuationColor:{value:new Ue(0)},specularColor:{value:new Ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new je},anisotropyVector:{value:new Lt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new je}}]),vertexShader:ze.meshphysical_vert,fragmentShader:ze.meshphysical_frag};var ir={r:0,b:0,g:0},Np=new An,kc=new je;kc.set(-1,0,0,0,1,0,0,0,1);function Ip(e,n,t,i,a,r){let o=new Ue(0),h=a===!0?0:1,c,_,E=null,b=0,M=null,A=new WeakMap,u=null;function v(P){let S=P.isScene===!0?P.background:null;if(S&&S.isTexture){let s=S.mapping;(s===vi||s===ni||s===la||s===ca)&&P.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=p(P):S=n.get(S)}return S}function p(P){let S=P.background,s=A.get(P);s===void 0&&(s={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){s.texture.removeEventListener("dispose",s.onTextureDispose),s.texture=null,s.renderTarget.dispose(),s.renderTarget=null}},A.set(P,s));let m=P.backgroundBlurriness;if(s.texture!==S||s.version!==S.pmremVersion||s.blurriness!==m){let y=S.image;if(!(y&&(S.isCubeTexture===!0?y.length===6&&y.includes(void 0)===!1:y.height>0)))return null;u===null&&(u=new ns(e)),s.renderTarget=u.fromTexture(S,m,s.renderTarget),s.texture!==S&&(s.texture!==null&&s.texture.removeEventListener("dispose",s.onTextureDispose),S.addEventListener("dispose",s.onTextureDispose),s.texture=S),s.version=S.pmremVersion,s.blurriness=m}return s.renderTarget.texture}function d(P){let S=!1,s=v(P);s===null?N(o,h):s&&s.isColor&&(N(s,1),S=!0);let m=e.xr.getEnvironmentBlendMode();m==="additive"?t.buffers.color.setClear(0,0,0,1,r):m==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(e.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function T(P,S){let s=v(S);s&&s.isCubeTexture?(_===void 0&&(_=new mt(new $n(1,1,1),new nn({name:"BackgroundCubeMaterial",uniforms:er(fn.backgroundCube.uniforms),vertexShader:fn.backgroundCube.vertexShader,fragmentShader:fn.backgroundCube.fragmentShader,side:$t,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),_.geometry.deleteAttribute("normal"),_.geometry.deleteAttribute("uv"),_.onBeforeRender=function(m,y,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(_.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(_)),_.material.uniforms.envMap.value=s,_.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,_.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,_.material.uniforms.backgroundRotation.value.setFromMatrix4(Np.makeRotationFromEuler(S.backgroundRotation)).transpose(),s.isRenderTargetTexture===!1&&_.material.uniforms.backgroundRotation.value.premultiply(kc),_.material.toneMapped=Tt.getTransfer(s.colorSpace)!==ut,(E!==s||b!==s.version||M!==e.toneMapping)&&(_.material.needsUpdate=!0,E=s,b=s.version,M=e.toneMapping),_.layers.enableAll(),P.unshift(_,_.geometry,_.material,0,0,null)):s&&s.isTexture&&(c===void 0&&(c=new mt(new oi(2,2),new nn({name:"BackgroundMaterial",uniforms:er(fn.background.uniforms),vertexShader:fn.background.vertexShader,fragmentShader:fn.background.fragmentShader,side:ti,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=s,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=Tt.getTransfer(s.colorSpace)!==ut,s.matrixAutoUpdate===!0&&s.updateMatrix(),c.material.uniforms.uvTransform.value.copy(s.matrix),(E!==s||b!==s.version||M!==e.toneMapping)&&(c.material.needsUpdate=!0,E=s,b=s.version,M=e.toneMapping),c.layers.enableAll(),P.unshift(c,c.geometry,c.material,0,0,null))}function N(P,S){P.getRGB(ir,jo(e)),t.buffers.color.setClear(ir.r,ir.g,ir.b,S,r)}function L(){_!==void 0&&(_.geometry.dispose(),_.material.dispose(),_=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),A=new WeakMap,u!==null&&(u.dispose(),u=null)}return{getClearColor:function(){return o},setClearColor:function(P,S=1){o.set(P),h=S,N(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(P){h=P,N(o,h)},render:d,addToRenderList:T,dispose:L}}function Op(e,n){let t=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},a=M(null),r=a,o=!1;function h(F,k,I,W,Q){let j=!1,H=b(F,W,I,k);r!==H&&(r=H,_(r.object)),j=A(F,W,I,Q),j&&u(F,W,I,Q),Q!==null&&n.update(Q,e.ELEMENT_ARRAY_BUFFER),(j||o)&&(o=!1,L(F,k,I,W),Q!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,n.get(Q).buffer))}function c(){return e.createVertexArray()}function _(F){return e.bindVertexArray(F)}function E(F){return e.deleteVertexArray(F)}function b(F,k,I,W){let Q=W.wireframe===!0,j=i[k.id];j===void 0&&(j={},i[k.id]=j);let H=F.isInstancedMesh===!0?F.id:0,J=j[H];J===void 0&&(J={},j[H]=J);let K=J[I.id];K===void 0&&(K={},J[I.id]=K);let te=K[Q];return te===void 0&&(te=M(c()),K[Q]=te),te}function M(F){let k=[],I=[],W=[];for(let Q=0;Q<t;Q++)k[Q]=0,I[Q]=0,W[Q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:I,attributeDivisors:W,object:F,attributes:{},index:null}}function A(F,k,I,W){let Q=r.attributes,j=k.attributes,H=0,J=I.getAttributes();for(let K in J)if(J[K].location>=0){let Re=Q[K],ye=j[K];if(ye===void 0&&(K==="instanceMatrix"&&F.instanceMatrix&&(ye=F.instanceMatrix),K==="instanceColor"&&F.instanceColor&&(ye=F.instanceColor)),Re===void 0||Re.attribute!==ye||ye&&Re.data!==ye.data)return!0;H++}return r.attributesNum!==H||r.index!==W}function u(F,k,I,W){let Q={},j=k.attributes,H=0,J=I.getAttributes();for(let K in J)if(J[K].location>=0){let Re=j[K];Re===void 0&&(K==="instanceMatrix"&&F.instanceMatrix&&(Re=F.instanceMatrix),K==="instanceColor"&&F.instanceColor&&(Re=F.instanceColor));let ye={};ye.attribute=Re,Re&&Re.data&&(ye.data=Re.data),Q[K]=ye,H++}r.attributes=Q,r.attributesNum=H,r.index=W}function v(){let F=r.newAttributes;for(let k=0,I=F.length;k<I;k++)F[k]=0}function p(F){d(F,0)}function d(F,k){let I=r.newAttributes,W=r.enabledAttributes,Q=r.attributeDivisors;I[F]=1,W[F]===0&&(e.enableVertexAttribArray(F),W[F]=1),Q[F]!==k&&(e.vertexAttribDivisor(F,k),Q[F]=k)}function T(){let F=r.newAttributes,k=r.enabledAttributes;for(let I=0,W=k.length;I<W;I++)k[I]!==F[I]&&(e.disableVertexAttribArray(I),k[I]=0)}function N(F,k,I,W,Q,j,H){H===!0?e.vertexAttribIPointer(F,k,I,Q,j):e.vertexAttribPointer(F,k,I,W,Q,j)}function L(F,k,I,W){v();let Q=W.attributes,j=I.getAttributes(),H=k.defaultAttributeValues;for(let J in j){let K=j[J];if(K.location>=0){let te=Q[J];if(te===void 0&&(J==="instanceMatrix"&&F.instanceMatrix&&(te=F.instanceMatrix),J==="instanceColor"&&F.instanceColor&&(te=F.instanceColor)),te!==void 0){let Re=te.normalized,ye=te.itemSize,st=n.get(te);if(st===void 0)continue;let q=st.buffer,_e=st.type,Te=st.bytesPerElement,Oe=_e===e.INT||_e===e.UNSIGNED_INT||te.gpuType===Xr;if(te.isInterleavedBufferAttribute){let ge=te.data,$e=ge.isInterleavedBuffer===!0?ge.stride:ge.itemSize,on=te.offset;if(ge.isInstancedInterleavedBuffer||ge.isInstancedBufferAttribute){for(let ke=0;ke<K.locationSize;ke++)d(K.location+ke,ge.meshPerAttribute);F.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=ge.meshPerAttribute*ge.count)}else for(let ke=0;ke<K.locationSize;ke++)p(K.location+ke);e.bindBuffer(e.ARRAY_BUFFER,q);for(let ke=0;ke<K.locationSize;ke++)N(K.location+ke,ye/K.locationSize,_e,Re,$e*Te,(on+ye/K.locationSize*ke)*Te,Oe)}else{if(te.isInstancedBufferAttribute){for(let ge=0;ge<K.locationSize;ge++)d(K.location+ge,te.meshPerAttribute);F.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let ge=0;ge<K.locationSize;ge++)p(K.location+ge);e.bindBuffer(e.ARRAY_BUFFER,q);for(let ge=0;ge<K.locationSize;ge++)N(K.location+ge,ye/K.locationSize,_e,Re,ye*Te,ye/K.locationSize*ge*Te,Oe)}}else if(H!==void 0){let Re=H[J];if(Re!==void 0)switch(Re.length){case 2:e.vertexAttrib2fv(K.location,Re);break;case 3:e.vertexAttrib3fv(K.location,Re);break;case 4:e.vertexAttrib4fv(K.location,Re);break;default:e.vertexAttrib1fv(K.location,Re)}}}}T()}function P(){y();for(let F in i){let k=i[F];for(let I in k){let W=k[I];for(let Q in W){let j=W[Q];for(let H in j)E(j[H].object),delete j[H];delete W[Q]}}delete i[F]}}function S(F){if(i[F.id]===void 0)return;let k=i[F.id];for(let I in k){let W=k[I];for(let Q in W){let j=W[Q];for(let H in j)E(j[H].object),delete j[H];delete W[Q]}}delete i[F.id]}function s(F){for(let k in i){let I=i[k];for(let W in I){let Q=I[W];if(Q[F.id]===void 0)continue;let j=Q[F.id];for(let H in j)E(j[H].object),delete j[H];delete Q[F.id]}}}function m(F){for(let k in i){let I=i[k],W=F.isInstancedMesh===!0?F.id:0,Q=I[W];if(Q!==void 0){for(let j in Q){let H=Q[j];for(let J in H)E(H[J].object),delete H[J];delete Q[j]}delete I[W],Object.keys(I).length===0&&delete i[k]}}}function y(){C(),o=!0,r!==a&&(r=a,_(r.object))}function C(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:h,reset:y,resetDefaultState:C,dispose:P,releaseStatesOfGeometry:S,releaseStatesOfObject:m,releaseStatesOfProgram:s,initAttributes:v,enableAttribute:p,disableUnusedAttributes:T}}function Fp(e,n,t){let i;function a(c){i=c}function r(c,_){e.drawArrays(i,c,_),t.update(_,i,1)}function o(c,_,E){E!==0&&(e.drawArraysInstanced(i,c,_,E),t.update(_,i,E))}function h(c,_,E){if(E===0)return;n.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,_,0,E);let M=0;for(let A=0;A<E;A++)M+=_[A];t.update(M,i,1)}this.setMode=a,this.render=r,this.renderInstances=o,this.renderMultiDraw=h}function Bp(e,n,t,i){let a;function r(){if(a!==void 0)return a;if(n.has("EXT_texture_filter_anisotropic")===!0){let s=n.get("EXT_texture_filter_anisotropic");a=e.getParameter(s.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function o(s){return!(s!==Kn&&i.convert(s)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function h(s){let m=s===In&&(n.has("EXT_color_buffer_half_float")||n.has("EXT_color_buffer_float"));return!(s!==En&&s!==Nn&&!m&&i.convert(s)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(s){if(s==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";s="mediump"}return s==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let _=t.precision!==void 0?t.precision:"highp",E=c(_);E!==_&&(lt("WebGLRenderer:",_,"not supported, using",E,"instead."),_=E);let b=t.reversedDepthBuffer===!0&&n.has("EXT_clip_control"),M=t.logarithmicDepthBuffer===!0&&b===!1;t.reversedDepthBuffer===!0&&b===!1&&lt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&b===!0&&lt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let A=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),u=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),d=e.getParameter(e.MAX_VERTEX_ATTRIBS),T=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),N=e.getParameter(e.MAX_VARYING_VECTORS),L=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),P=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:h,precision:_,logarithmicDepthBuffer:M,reversedDepthBuffer:b,maxTextures:A,maxVertexTextures:u,maxTextureSize:v,maxCubemapSize:p,maxAttributes:d,maxVertexUniforms:T,maxVaryings:N,maxFragmentUniforms:L,maxSamples:P,samples:S}}function Gp(e){let n=this,t=null,i=0,a=!1,r=!1,o=new fc,h=new je,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(b,M){let A=b.length!==0||M||i!==0||a;return a=M,i=b.length,A},this.beginShadows=function(){r=!0,E(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(b,M){t=E(b,M,0)},this.setState=function(b,M,A){let u=b.clippingPlanes,v=b.clipIntersection,p=b.clipShadows,d=e.get(b);if(!a||u===null||u.length===0||r&&!p)r?E(null):_();else{let T=r?0:i,N=T*4,L=d.clippingState||null;c.value=L,L=E(u,M,N,A);for(let P=0;P!==N;++P)L[P]=t[P];d.clippingState=L,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=T}};function _(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),n.numPlanes=i,n.numIntersection=0}function E(b,M,A,u){let v=b!==null?b.length:0,p=null;if(v!==0){if(p=c.value,u!==!0||p===null){let d=A+v*4,T=M.matrixWorldInverse;h.getNormalMatrix(T),(p===null||p.length<d)&&(p=new Float32Array(d));for(let N=0,L=A;N!==v;++N,L+=4)o.copy(b[N]).applyMatrix4(T,h),o.normal.toArray(p,L),p[L+3]=o.constant}c.value=p,c.needsUpdate=!0}return n.numPlanes=v,n.numIntersection=0,p}}var Ec=256,Hp=3,kp=20,Vc=256,zc=16,Vp=3,zp=new et,Wp=new Ue,Gi=class e{constructor(n){this._renderer=n,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new rr(n,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(n,t=0,i=.1,a=100,r={}){let{size:o=256,position:h=zp}=r,c=this._renderer;this._setSize(o);let _=this._allocateTarget(),E=this._getSourceTarget(!0);t>0&&(E.texture.mipmapsAutoUpdate=!1);let b=c.autoClear,M=c.autoClearColor,A=c.autoClearDepth,u=c.autoClearStencil,v=n.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,v===null&&(n.background=c.getClearColor(Wp));let p=new nr(i,a,E);return p.position.copy(h),p.update(c,n),c.autoClear=b,c.autoClearColor=M,c.autoClearDepth=A,c.autoClearStencil=u,n.background=v,t>0&&(E.texture.mipmapsAutoUpdate=!0,this._blur(_,t)),this._applyPMREM(_),_}fromEquirectangular(n,t=null){return this._fromTexture(n,t)}fromCubemap(n,t=null){return this._fromTexture(n,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(n,t){return t>0?1-Math.sqrt(1-n/t):0}_setSize(n){this._cubeSize=Math.max(Ec,Za(n))}_fromTexture(n,t){n.mapping===vi||n.mapping===ni?this._setSize(n.image.length===0?Ec:n.image[0].width||n.image[0].image.width):this._setSize(n.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(n,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let n=this._cubeSize,t=or(n,!1,!1),i=Math.log2(n)-Hp;for(let a=0;a<=i;a++)t.texture.mipmaps.push({width:n>>a,height:n>>a});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(n=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||n&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=or(t,!0,n)),this._sourceTarget}_applyPMREM(n){this._ggxMaterial===null&&(this._ggxMaterial=Xp(),this._integrationMaterial=qp());let t=this._cubeSize,i=n.texture.mipmaps.length-1,a=this._ggxMaterial.uniforms;a.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/zc);for(let o=0;o<=i;o++){let h=e.lodToRoughness(o,i);if(o>i-Vp)r.roughness.value=h,this._cubeMapGenerator.render(n,o,this._integrationMaterial);else{let c=h>0?Math.log2(t)+.5*Math.log2(6/(Vc*Math.pow(h,4)))+.5:0;a.roughness.value=h,a.lodBias.value=c,this._cubeMapGenerator.render(n,o,this._ggxMaterial)}}}_blur(n,t){this._blurMaterial===null&&(this._blurMaterial=Kp());let i=this._blurMaterial,a=i.uniforms,r=this._sourceTarget;a.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,a.envMap.value=r.texture,this._cubeMapGenerator.render(n,0,i),a.envMap.value=n.texture,this._cubeMapGenerator.render(r,0,i)}};function Xp(){return Hi("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Vc}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function qp(){return Hi("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:zc}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Kp(){return Hi("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${kp}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Yp(e){let n=new WeakMap,t=new WeakMap,i=null;function a(M,A=!1){return M==null?null:A?o(M):r(M)}function r(M){if(M&&M.isTexture){let A=M.mapping;if(A===la||A===ca)if(n.has(M)){let u=n.get(M).texture;return h(u,M.mapping)}else{let u=M.image;if(u&&u.height>0){let v=new Sa(u.height);return v.fromEquirectangularTexture(e,M),n.set(M,v),M.addEventListener("dispose",_),h(v.texture,M.mapping)}else return null}}return M}function o(M){if(M&&M.isTexture&&M.isPMREMTexture!==!0){let A=M.mapping,u=A===la||A===ca,v=A===vi||A===ni;if(u||v){let p=t.get(M),d=p!==void 0?p.texture.pmremVersion:0;if(M.isRenderTargetTexture&&M.pmremVersion!==d)return i===null&&(i=new Gi(e)),p=u?i.fromEquirectangular(M,p):i.fromCubemap(M,p),p.texture.pmremVersion=M.pmremVersion,t.set(M,p),p.texture;if(p!==void 0)return p.texture;{let T=M.image;return u&&T&&T.height>0||v&&T&&c(T)?(i===null&&(i=new Gi(e)),p=u?i.fromEquirectangular(M):i.fromCubemap(M),p.texture.pmremVersion=M.pmremVersion,t.set(M,p),M.addEventListener("dispose",E),p.texture):null}}}return M}function h(M,A){return A===la?M.mapping=vi:A===ca&&(M.mapping=ni),M}function c(M){let A=0,u=6;for(let v=0;v<u;v++)M[v]!==void 0&&A++;return A===u}function _(M){let A=M.target;A.removeEventListener("dispose",_);let u=n.get(A);u!==void 0&&(n.delete(A),u.dispose())}function E(M){let A=M.target;A.removeEventListener("dispose",E);let u=t.get(A);u!==void 0&&(t.delete(A),u.dispose())}function b(){n=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:a,dispose:b}}function $p(e){let n={};function t(i){if(n[i]!==void 0)return n[i];let a=e.getExtension(i);return n[i]=a,a}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let a=t(i);return a===null&&Fo("WebGLRenderer: "+i+" extension not supported."),a}}}function Zp(e,n,t,i){let a={},r=new WeakMap,o=new FinalizationRegistry(u=>delete a[u]);function h(u){c(u.target)}function c(u){u.index!==null&&n.remove(u.index);for(let p in u.attributes)n.remove(u.attributes[p]);u.removeEventListener("dispose",h),delete a[u.id],o.unregister(u);let v=r.get(u);v&&(n.remove(v),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function _(u,v){return a[v.id]!==void 0||(v.addEventListener("dispose",h),a[v.id]=new WeakRef(v),o.register(v,v.id,v),t.memory.geometries++),v}function E(u){let v=u.attributes;for(let p in v)n.update(v[p],e.ARRAY_BUFFER)}function b(u){let v=u.index,p=u.attributes.position,d=0;if(p===void 0)return;let T=v!==null?v.count:p.count-1,N=p.count>=65535?cc:lc,L=new N(Math.ceil(T/3)*6,1),P=L.array;if(v!==null){let s=v.array;d=v.version;for(let m=0,y=0;m<T;m+=3){let C=s[m+0],F=s[m+1],k=s[m+2];P[y++]=C,P[y++]=F,P[y++]=F,P[y++]=k,P[y++]=k,P[y++]=C}}else{d=p.version;for(let s=0,m=0;s<T;s+=3){let y=s+0,C=s+1,F=s+2;P[m++]=y,P[m++]=C,P[m++]=C,P[m++]=F,P[m++]=F,P[m++]=y}}L.version=d;let S=r.get(u);S&&n.remove(S),r.set(u,L)}function M(u){let v=r.get(u);if(v){let p=u.index;p!==null&&v.version<p.version&&b(u)}else b(u);return r.get(u)}function A(){for(let u in a){let v=a[u].deref();v!==void 0&&c(v)}}return{get:_,update:E,getWireframeAttribute:M,dispose:A}}function Qp(e,n,t){let i;function a(b){i=b}let r,o;function h(b){r=b.type,o=b.bytesPerElement}function c(b,M){e.drawElements(i,M,r,b*o),t.update(M,i,1)}function _(b,M,A){A!==0&&(e.drawElementsInstanced(i,M,r,b*o,A),t.update(M,i,A))}function E(b,M,A){if(A===0)return;n.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,M,0,r,b,0,A);let v=0;for(let p=0;p<A;p++)v+=M[p];t.update(v,i,1)}this.setMode=a,this.setIndex=h,this.render=c,this.renderInstances=_,this.renderMultiDraw=E}function jp(e){let n={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,h){switch(t.calls++,o){case e.TRIANGLES:t.triangles+=h*(r/3);break;case e.LINES:t.lines+=h*(r/2);break;case e.LINE_STRIP:t.lines+=h*(r-1);break;case e.LINE_LOOP:t.lines+=h*r;break;case e.POINTS:t.points+=h*r;break;default:vt("WebGLInfo: Unknown draw mode:",o);break}}function a(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:n,render:t,programs:null,autoReset:!0,reset:a,update:i}}function Jp(e,n,t){let i=new WeakMap,a=new en;function r(o,h,c){let _=o.morphTargetInfluences,E=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,b=E!==void 0?E.length:0,M=i.get(h);if(M===void 0||M.count!==b){let y=function(){s.dispose(),i.delete(h),h.removeEventListener("dispose",y)};M!==void 0&&M.texture.dispose();let A=h.morphAttributes.position!==void 0,u=h.morphAttributes.normal!==void 0,v=h.morphAttributes.color!==void 0,p=h.morphAttributes.position||[],d=h.morphAttributes.normal||[],T=h.morphAttributes.color||[],N=0;A===!0&&(N=1),u===!0&&(N=2),v===!0&&(N=3);let L=h.attributes.position.count*N,P=1;L>n.maxTextureSize&&(P=Math.ceil(L/n.maxTextureSize),L=n.maxTextureSize);let S=new Float32Array(L*P*4*b),s=new Bo(S,L,P,b);s.type=Nn,s.needsUpdate=!0;let m=N*4;for(let C=0;C<b;C++){let F=p[C],k=d[C],I=T[C],W=L*P*4*C;for(let Q=0;Q<F.count;Q++){let j=Q*m;A===!0&&(a.fromBufferAttribute(F,Q),S[W+j+0]=a.x,S[W+j+1]=a.y,S[W+j+2]=a.z,S[W+j+3]=0),u===!0&&(a.fromBufferAttribute(k,Q),S[W+j+4]=a.x,S[W+j+5]=a.y,S[W+j+6]=a.z,S[W+j+7]=0),v===!0&&(a.fromBufferAttribute(I,Q),S[W+j+8]=a.x,S[W+j+9]=a.y,S[W+j+10]=a.z,S[W+j+11]=I.itemSize===4?a.w:1)}}M={count:b,texture:s,size:new Lt(L,P)},i.set(h,M),h.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(e,"morphTexture",o.morphTexture,t);else{let A=0;for(let v=0;v<_.length;v++)A+=_[v];let u=h.morphTargetsRelative?1:1-A;c.getUniforms().setValue(e,"morphTargetBaseInfluence",u),c.getUniforms().setValue(e,"morphTargetInfluences",_)}c.getUniforms().setValue(e,"morphTargetsTexture",M.texture,t),c.getUniforms().setValue(e,"morphTargetsTextureSize",M.size)}return{update:r}}function eh(e,n,t,i,a){let r=new WeakMap;function o(_){let E=a.render.frame,b=_.geometry,M=n.get(_,b);if(r.get(M)!==E&&(n.update(M),r.set(M,E)),_.isInstancedMesh&&(_.hasEventListener("dispose",c)===!1&&_.addEventListener("dispose",c),r.get(_)!==E&&(t.update(_.instanceMatrix,e.ARRAY_BUFFER),_.instanceColor!==null&&t.update(_.instanceColor,e.ARRAY_BUFFER),r.set(_,E))),_.isSkinnedMesh){let A=_.skeleton;r.get(A)!==E&&(A.update(),r.set(A,E))}return M}function h(){r=new WeakMap}function c(_){let E=_.target;E.removeEventListener("dispose",c),i.releaseStatesOfObject(E),t.remove(E.instanceMatrix),E.instanceColor!==null&&t.remove(E.instanceColor)}return{update:o,dispose:h}}var th={[Br]:"LINEAR_TONE_MAPPING",[Gr]:"REINHARD_TONE_MAPPING",[Hr]:"CINEON_TONE_MAPPING",[kr]:"ACES_FILMIC_TONE_MAPPING",[zr]:"AGX_TONE_MAPPING",[sa]:"NEUTRAL_TONE_MAPPING",[Vr]:"CUSTOM_TONE_MAPPING"};function nh(e,n,t,i,a,r){let o=new Tn(n,t,{type:e,depthBuffer:a,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),h=null,c=null,_=null,E=new sn;E.setAttribute("position",new ri([-1,3,0,-1,-1,0,3,-1,0],3)),E.setAttribute("uv",new ri([0,2,0,0,2,0],2));let b=new hc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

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
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),M=new mt(E,b),A=new gc(-1,1,1,-1,0,1),u=null,v=null,p=!1,d,T=null,N=[],L=!1,P=performance.now();this.setSize=function(S,s){o.setSize(S,s),h!==null&&h.setSize(S,s),c!==null&&c.setSize(S,s);for(let m=0;m<N.length;m++){let y=N[m];y.setSize&&y.setSize(S,s)}},this.setEffects=function(S){N=S,L=N.length>0&&N[0].isRenderPass===!0;let s=o.width,m=o.height;N.length>0&&h===null&&(h=new Tn(s,m,{type:In,depthBuffer:!1,stencilBuffer:!1}),c=new Tn(s,m,{type:In,depthBuffer:!1,stencilBuffer:!1}));let y=a===!0&&N.some(C=>C.needsDepthTexture===!0);y!==(o.depthTexture!==null)&&(y===!0&&_===null&&(_=new Oi(s,m),r===!0&&(_.format=Yn,_.type=Si)),o.dispose(),o.depthTexture=y?_:null,o.resolveDepthBuffer=y,o.storeMultisampledDepthBuffer=y);for(let C=0;C<N.length;C++){let F=N[C];F.setSize&&F.setSize(s,m),y&&F.needsDepthTexture===!0&&F.setDepthTexture&&F.setDepthTexture(_)}},this.begin=function(S,s){if(p||S.toneMapping===Un&&N.length===0)return!1;if(T=s,s!==null){let m=s.width,y=s.height;(o.width!==m||o.height!==y)&&this.setSize(m,y)}return L===!1&&S.setRenderTarget(o),d=S.toneMapping,S.toneMapping=Un,!0},this.hasRenderPass=function(){return L},this.end=function(S){S.toneMapping=d,p=!0;let s=performance.now(),m=(s-P)/1e3;P=s;let y=o,C=h;for(let F=0;F<N.length;F++){let k=N[F];k.enabled!==!1&&(k.render(S,C,y,m),k.needsSwap!==!1&&(y=C,C=C===h?c:h))}if(u!==S.outputColorSpace||v!==S.toneMapping){u=S.outputColorSpace,v=S.toneMapping,b.defines={},Tt.getTransfer(u)===ut&&(b.defines.SRGB_TRANSFER="");let F=th[v];F&&(b.defines[F]=""),b.needsUpdate=!0}b.uniforms.tDiffuse.value=y.texture,S.setRenderTarget(T),S.render(M,A),T=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),h!==null&&h.dispose(),c!==null&&c.dispose(),_!==null&&_.dispose(),E.dispose(),b.dispose()}}var Wc=new rc,Xc=new Oi(1,1),qc=new qo(1),Kc=new Bo,Yc=new oc,$c=new Wo,Tc=[],Ac=[],bc=new Float32Array(16),Rc=new Float32Array(9),Cc=new Float32Array(4);function ki(e,n,t){let i=e[0];if(i<=0||i>0)return e;let a=n*t,r=Tc[a];if(r===void 0&&(r=new Float32Array(a),Tc[a]=r),n!==0){i.toArray(r,0);for(let o=1,h=0;o!==n;++o)h+=t,e[o].toArray(r,h)}return r}function Dt(e,n){if(e.length!==n.length)return!1;for(let t=0,i=e.length;t<i;t++)if(e[t]!==n[t])return!1;return!0}function Ut(e,n){for(let t=0,i=n.length;t<i;t++)e[t]=n[t]}function lr(e,n){let t=Ac[n];t===void 0&&(t=new Int32Array(n),Ac[n]=t);for(let i=0;i!==n;++i)t[i]=e.allocateTextureUnit();return t}function ih(e,n){let t=this.cache;t[0]!==n&&(e.uniform1f(this.addr,n),t[0]=n)}function ah(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2f(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(Dt(t,n))return;e.uniform2fv(this.addr,n),Ut(t,n)}}function rh(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3f(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else if(n.r!==void 0)(t[0]!==n.r||t[1]!==n.g||t[2]!==n.b)&&(e.uniform3f(this.addr,n.r,n.g,n.b),t[0]=n.r,t[1]=n.g,t[2]=n.b);else{if(Dt(t,n))return;e.uniform3fv(this.addr,n),Ut(t,n)}}function oh(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4f(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(Dt(t,n))return;e.uniform4fv(this.addr,n),Ut(t,n)}}function sh(e,n){let t=this.cache,i=n.elements;if(i===void 0){if(Dt(t,n))return;e.uniformMatrix2fv(this.addr,!1,n),Ut(t,n)}else{if(Dt(t,i))return;Cc.set(i),e.uniformMatrix2fv(this.addr,!1,Cc),Ut(t,i)}}function lh(e,n){let t=this.cache,i=n.elements;if(i===void 0){if(Dt(t,n))return;e.uniformMatrix3fv(this.addr,!1,n),Ut(t,n)}else{if(Dt(t,i))return;Rc.set(i),e.uniformMatrix3fv(this.addr,!1,Rc),Ut(t,i)}}function ch(e,n){let t=this.cache,i=n.elements;if(i===void 0){if(Dt(t,n))return;e.uniformMatrix4fv(this.addr,!1,n),Ut(t,n)}else{if(Dt(t,i))return;bc.set(i),e.uniformMatrix4fv(this.addr,!1,bc),Ut(t,i)}}function fh(e,n){let t=this.cache;n=Number(n),t[0]!==n&&(e.uniform1i(this.addr,n),t[0]=n)}function dh(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2i(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(Dt(t,n))return;e.uniform2iv(this.addr,n),Ut(t,n)}}function uh(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3i(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(Dt(t,n))return;e.uniform3iv(this.addr,n),Ut(t,n)}}function ph(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4i(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(Dt(t,n))return;e.uniform4iv(this.addr,n),Ut(t,n)}}function hh(e,n){let t=this.cache;t[0]!==n&&(e.uniform1ui(this.addr,n),t[0]=n)}function mh(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2ui(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(Dt(t,n))return;e.uniform2uiv(this.addr,n),Ut(t,n)}}function _h(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3ui(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(Dt(t,n))return;e.uniform3uiv(this.addr,n),Ut(t,n)}}function gh(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4ui(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(Dt(t,n))return;e.uniform4uiv(this.addr,n),Ut(t,n)}}function cr(e){return e.version===0&&(e.compareFunction=Uo,e.needsUpdate=!0),e}function vh(e,n,t){let i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a);let r;this.type===e.SAMPLER_2D_SHADOW?r=cr(Xc):r=Wc,t.setTexture2D(n||r,a)}function Sh(e,n,t){let i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a),t.setTexture3D(n||Yc,a)}function Mh(e,n,t){let i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a);let r;this.type===e.SAMPLER_CUBE_SHADOW?r=cr(qc):r=$c,t.setTextureCube(n||r,a)}function xh(e,n,t){let i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a),t.setTexture2DArray(n||Kc,a)}function Eh(e){switch(e){case 5126:return ih;case 35664:return ah;case 35665:return rh;case 35666:return oh;case 35674:return sh;case 35675:return lh;case 35676:return ch;case 5124:case 35670:return fh;case 35667:case 35671:return dh;case 35668:case 35672:return uh;case 35669:case 35673:return ph;case 5125:return hh;case 36294:return mh;case 36295:return _h;case 36296:return gh;case 35678:case 36198:case 36298:case 36306:case 35682:return vh;case 35679:case 36299:case 36307:return Sh;case 35680:case 36300:case 36308:case 36293:return Mh;case 36289:case 36303:case 36311:case 36292:return xh}}function Th(e,n){e.uniform1fv(this.addr,n)}function Ah(e,n){let t=ki(n,this.size,2);e.uniform2fv(this.addr,t)}function bh(e,n){let t=ki(n,this.size,3);e.uniform3fv(this.addr,t)}function Rh(e,n){let t=ki(n,this.size,4);e.uniform4fv(this.addr,t)}function Ch(e,n){let t=ki(n,this.size,4);e.uniformMatrix2fv(this.addr,!1,t)}function wh(e,n){let t=ki(n,this.size,9);e.uniformMatrix3fv(this.addr,!1,t)}function Lh(e,n){let t=ki(n,this.size,16);e.uniformMatrix4fv(this.addr,!1,t)}function Ph(e,n){e.uniform1iv(this.addr,n)}function yh(e,n){e.uniform2iv(this.addr,n)}function Dh(e,n){e.uniform3iv(this.addr,n)}function Uh(e,n){e.uniform4iv(this.addr,n)}function Nh(e,n){e.uniform1uiv(this.addr,n)}function Ih(e,n){e.uniform2uiv(this.addr,n)}function Oh(e,n){e.uniform3uiv(this.addr,n)}function Fh(e,n){e.uniform4uiv(this.addr,n)}function Bh(e,n,t){let i=this.cache,a=n.length,r=lr(t,a);Dt(i,r)||(e.uniform1iv(this.addr,r),Ut(i,r));let o;this.type===e.SAMPLER_2D_SHADOW?o=cr(Xc):o=Wc;for(let h=0;h!==a;++h)t.setTexture2D(n[h]||o,r[h])}function Gh(e,n,t){let i=this.cache,a=n.length,r=lr(t,a);Dt(i,r)||(e.uniform1iv(this.addr,r),Ut(i,r));for(let o=0;o!==a;++o)t.setTexture3D(n[o]||Yc,r[o])}function Hh(e,n,t){let i=this.cache,a=n.length,r=lr(t,a);Dt(i,r)||(e.uniform1iv(this.addr,r),Ut(i,r));let o;this.type===e.SAMPLER_CUBE_SHADOW?o=cr(qc):o=$c;for(let h=0;h!==a;++h)t.setTextureCube(n[h]||o,r[h])}function kh(e,n,t){let i=this.cache,a=n.length,r=lr(t,a);Dt(i,r)||(e.uniform1iv(this.addr,r),Ut(i,r));for(let o=0;o!==a;++o)t.setTexture2DArray(n[o]||Kc,r[o])}function Vh(e){switch(e){case 5126:return Th;case 35664:return Ah;case 35665:return bh;case 35666:return Rh;case 35674:return Ch;case 35675:return wh;case 35676:return Lh;case 5124:case 35670:return Ph;case 35667:case 35671:return yh;case 35668:case 35672:return Dh;case 35669:case 35673:return Uh;case 5125:return Nh;case 36294:return Ih;case 36295:return Oh;case 36296:return Fh;case 35678:case 36198:case 36298:case 36306:case 35682:return Bh;case 35679:case 36299:case 36307:return Gh;case 35680:case 36300:case 36308:case 36293:return Hh;case 36289:case 36303:case 36311:case 36292:return kh}}var is=class{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Eh(t.type)}},as=class{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Vh(t.type)}},rs=class{constructor(n){this.id=n,this.seq=[],this.map={}}setValue(n,t,i){let a=this.seq;for(let r=0,o=a.length;r!==o;++r){let h=a[r];h.setValue(n,t[h.id],i)}}},es=/(\w+)(\])?(\[|\.)?/g;function wc(e,n){e.seq.push(n),e.map[n.id]=n}function zh(e,n,t){let i=e.name,a=i.length;for(es.lastIndex=0;;){let r=es.exec(i),o=es.lastIndex,h=r[1],c=r[2]==="]",_=r[3];if(c&&(h=h|0),_===void 0||_==="["&&o+2===a){wc(t,_===void 0?new is(h,e,n):new as(h,e,n));break}else{let b=t.map[h];b===void 0&&(b=new rs(h),wc(t,b)),t=b}}}var Bi=class{constructor(n,t){this.seq=[],this.map={};let i=n.getProgramParameter(t,n.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let h=n.getActiveUniform(t,o),c=n.getUniformLocation(t,h.name);zh(h,c,this)}let a=[],r=[];for(let o of this.seq)o.type===n.SAMPLER_2D_SHADOW||o.type===n.SAMPLER_CUBE_SHADOW||o.type===n.SAMPLER_2D_ARRAY_SHADOW?a.push(o):r.push(o);a.length>0&&(this.seq=a.concat(r))}setValue(n,t,i,a){let r=this.map[t];r!==void 0&&r.setValue(n,i,a)}setOptional(n,t,i){let a=t[i];a!==void 0&&this.setValue(n,i,a)}static upload(n,t,i,a){for(let r=0,o=t.length;r!==o;++r){let h=t[r],c=i[h.id];c.needsUpdate!==!1&&h.setValue(n,c.value,a)}}static seqWithValue(n,t){let i=[];for(let a=0,r=n.length;a!==r;++a){let o=n[a];o.id in t&&i.push(o)}return i}};function Lc(e,n,t){let i=e.createShader(n);return e.shaderSource(i,t),e.compileShader(i),i}var Wh=37297,Xh=0;function qh(e,n){let t=e.split(`
`),i=[],a=Math.max(n-6,0),r=Math.min(n+6,t.length);for(let o=a;o<r;o++){let h=o+1;i.push(`${h===n?">":" "} ${h}: ${t[o]}`)}return i.join(`
`)}var Pc=new je;function Kh(e){Tt._getMatrix(Pc,Tt.workingColorSpace,e);let n=`mat3( ${Pc.elements.map(t=>t.toFixed(4))} )`;switch(Tt.getTransfer(e)){case Po:return[n,"LinearTransferOETF"];case ut:return[n,"sRGBTransferOETF"];default:return lt("WebGLProgram: Unsupported color space: ",e),[n,"LinearTransferOETF"]}}function yc(e,n,t){let i=e.getShaderParameter(n,e.COMPILE_STATUS),r=(e.getShaderInfoLog(n)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let h=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+qh(e.getShaderSource(n),h)}else return r}function Yh(e,n){let t=Kh(n);return[`vec4 ${e}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var $h={[Br]:"Linear",[Gr]:"Reinhard",[Hr]:"Cineon",[kr]:"ACESFilmic",[zr]:"AgX",[sa]:"Neutral",[Vr]:"Custom"};function Zh(e,n){let t=$h[n];return t===void 0?(lt("WebGLProgram: Unsupported toneMapping:",n),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ar=new et;function Qh(){Tt.getLuminanceCoefficients(ar);let e=ar.x.toFixed(4),n=ar.y.toFixed(4),t=ar.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${n}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function jh(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(va).join(`
`)}function Jh(e){let n=[];for(let t in e){let i=e[t];i!==!1&&n.push("#define "+t+" "+i)}return n.join(`
`)}function em(e,n){let t={},i=e.getProgramParameter(n,e.ACTIVE_ATTRIBUTES);for(let a=0;a<i;a++){let r=e.getActiveAttrib(n,a),o=r.name,h=1;r.type===e.FLOAT_MAT2&&(h=2),r.type===e.FLOAT_MAT3&&(h=3),r.type===e.FLOAT_MAT4&&(h=4),t[o]={type:r.type,location:e.getAttribLocation(n,o),locationSize:h}}return t}function va(e){return e!==""}function Dc(e,n){let t=n.numSpotLightShadows+n.numSpotLightMaps-n.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,n.numSunLights).replace(/NUM_DIR_LIGHTS/g,n.numDirLights).replace(/NUM_SPOT_LIGHTS/g,n.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,n.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,n.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,n.numPointLights).replace(/NUM_HEMI_LIGHTS/g,n.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,n.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,n.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,n.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,n.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,n.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,n.numLightProbeGrids)}function Uc(e,n){return e.replace(/NUM_CLIPPING_PLANES/g,n.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,n.numClippingPlanes-n.numClipIntersection)}var tm=/^[ \t]*#include +<([\w\d./]+)>/gm;function os(e){return e.replace(tm,nm)}function nm(e,n){let t=ze[n];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+n+">");return os(t)}var im=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Nc(e){return e.replace(im,am)}function am(e,n,t,i){let a="";for(let r=parseInt(n);r<parseInt(t);r++)a+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return a}function Ic(e){let n=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision==="highp"?n+=`
#define HIGH_PRECISION`:e.precision==="mediump"?n+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(n+=`
#define LOW_PRECISION`),n}var rm={[_i]:"SHADOWMAP_TYPE_PCF",[Di]:"SHADOWMAP_TYPE_VSM"};function om(e){return rm[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var sm={[ni]:"ENVMAP_MODE_REFRACTION"};function lm(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":sm[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var cm={[Nl]:"ENVMAP_BLENDING_MULTIPLY",[Il]:"ENVMAP_BLENDING_MIX",[Ol]:"ENVMAP_BLENDING_ADD"};function fm(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":cm[e.combine]||"ENVMAP_BLENDING_NONE"}function dm(e,n,t,i){let a=e.getContext(),r=t.defines,o=t.vertexShader,h=t.fragmentShader,c=om(t),_=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",E=lm(t),b=fm(t),M=jh(t),A=Jh(r),u=a.createProgram(),v,p,d=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,A].filter(va).join(`
`),v.length>0&&(v+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,A].filter(va).join(`
`),p.length>0&&(p+=`
`)):(v=[Ic(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,A,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+E:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(va).join(`
`),p=[Ic(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,A,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+_:"",t.envMap?"#define "+E:"",t.envMap?"#define "+b:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Un?"#define TONE_MAPPING":"",t.toneMapping!==Un?ze.tonemapping_pars_fragment:"",t.toneMapping!==Un?Zh("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ze.colorspace_pars_fragment,Yh("linearToOutputTexel",t.outputColorSpace),Qh(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(va).join(`
`)),o=os(o),o=Dc(o,t),o=Uc(o,t),h=os(h),h=Dc(h,t),h=Uc(h,t),o=Nc(o),h=Nc(h),t.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,v=[M,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,p=["#define varying in",t.glslVersion===No?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===No?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let T=d+v+o,N=d+p+h,L=Lc(a,a.VERTEX_SHADER,T),P=Lc(a,a.FRAGMENT_SHADER,N);a.attachShader(u,L),a.attachShader(u,P),t.index0AttributeName!==void 0?a.bindAttribLocation(u,0,t.index0AttributeName):t.hasPositionAttribute===!0&&a.bindAttribLocation(u,0,"position"),a.linkProgram(u);function S(C){if(e.debug.checkShaderErrors){let F=a.getProgramInfoLog(u)||"",k=a.getShaderInfoLog(L)||"",I=a.getShaderInfoLog(P)||"",W=F.trim(),Q=k.trim(),j=I.trim(),H=!0,J=!0;if(a.getProgramParameter(u,a.LINK_STATUS)===!1)if(H=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(a,u,L,P);else{let K=yc(a,L,"vertex"),te=yc(a,P,"fragment");vt("WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(u,a.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+W+`
`+K+`
`+te)}else W!==""?lt("WebGLProgram: Program Info Log:",W):(Q===""||j==="")&&(J=!1);J&&(C.diagnostics={runnable:H,programLog:W,vertexShader:{log:Q,prefix:v},fragmentShader:{log:j,prefix:p}})}a.deleteShader(L),a.deleteShader(P),s=new Bi(a,u),m=em(a,u)}let s;this.getUniforms=function(){return s===void 0&&S(this),s};let m;this.getAttributes=function(){return m===void 0&&S(this),m};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=a.getProgramParameter(u,Wh)),y},this.destroy=function(){i.releaseStatesOfProgram(this),a.deleteProgram(u),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Xh++,this.cacheKey=n,this.usedTimes=1,this.program=u,this.vertexShader=L,this.fragmentShader=P,this}var um=0,ss=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(n,t,i){let a=this._getShaderCacheForMaterial(n);return a.has(t)===!1&&(a.add(t),t.usedTimes++),a.has(i)===!1&&(a.add(i),i.usedTimes++),this}remove(n){let t=this.materialCache.get(n);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(n),this}getVertexShaderStage(n){return this._getShaderStage(n.vertexShader)}getFragmentShaderStage(n){return this._getShaderStage(n.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(n){let t=this.materialCache,i=t.get(n);return i===void 0&&(i=new Set,t.set(n,i)),i}_getShaderStage(n){let t=this.shaderCache,i=t.get(n);return i===void 0&&(i=new ls(n),t.set(n,i)),i}},ls=class{constructor(n){this.id=um++,this.code=n,this.usedTimes=0}};function pm(e){return e===xi||e===Ka||e===Ya}function hm(e,n,t,i,a,r){let o=new sc,h=new ss,c=new Set,_=[],E=new Map,b=i.logarithmicDepthBuffer,M={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function A(s){return c.add(s),s===0?"uv":`uv${s}`}function u(s,m,y,C,F,k){let I=C.fog,W=F.geometry,Q=s.isMeshStandardMaterial||s.isMeshLambertMaterial||s.isMeshPhongMaterial?C.environment:null,j=s.isMeshStandardMaterial||s.isMeshLambertMaterial&&!s.envMap||s.isMeshPhongMaterial&&!s.envMap,H=n.get(s.envMap||Q,j),J=M[s.type],K=i.precision;s.precision!==null&&(K=i.getMaxPrecision(s.precision),K!==s.precision&&lt("WebGLProgram.getParameters:",s.precision,"not supported, using",K,"instead."));let te=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Re=te!==void 0?te.length:0,ye=0;W.morphAttributes.position!==void 0&&(ye=1),W.morphAttributes.normal!==void 0&&(ye=2),W.morphAttributes.color!==void 0&&(ye=3);let st,q,_e,Te;if(J){let ue=fn[J];st=ue.vertexShader,q=ue.fragmentShader}else{st=s.vertexShader,q=s.fragmentShader;let ue=h.getVertexShaderStage(s),Ke=h.getFragmentShaderStage(s);h.update(s,ue,Ke),_e=ue.id,Te=Ke.id}let Oe=e.getRenderTarget(),ge=e.state.buffers.depth.getReversed(),$e=F.isInstancedMesh===!0,on=F.isBatchedMesh===!0,ke=!!s.map,_t=!!s.matcap,St=!!H,Ze=St&&H.isPMREMTexture===!0,kt=!!s.aoMap,At=!!s.lightMap,un=!!s.bumpMap&&s.wireframe===!1,Mt=!!s.normalMap,Sn=!!s.displacementMap,Vt=!!s.emissiveMap,ln=!!s.metalnessMap,pn=!!s.roughnessMap,hn=s.anisotropy>0,w=s.clearcoat>0,mn=s.diffuseRoughness>0,xt=s.dispersion>0,Et=s.retroreflectivity>0,ae=s.iridescence>0,Pt=s.sheen>0,Ne=s.transmission>0,Ve=hn&&!!s.anisotropyMap,g=w&&!!s.clearcoatMap,l=w&&!!s.clearcoatNormalMap,D=w&&!!s.clearcoatRoughnessMap,Y=mn&&!!s.diffuseRoughnessMap,X=ae&&!!s.iridescenceMap,ne=ae&&!!s.iridescenceThicknessMap,re=Pt&&!!s.sheenColorMap,V=Pt&&!!s.sheenRoughnessMap,z=!!s.specularMap,ie=!!s.specularColorMap,ve=!!s.specularIntensityMap,x=Ne&&!!s.transmissionMap,G=Ne&&!!s.thicknessMap,$=!!s.gradientMap,ee=!!s.alphaMap,le=s.alphaTest>0,de=!!s.alphaHash,Ie=!!s.extensions,Z=Un;s.toneMapped&&(Oe===null||Oe.isXRRenderTarget===!0)&&(Z=e.toneMapping);let qe=Ze?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,be={shaderID:J,shaderType:s.type,shaderName:s.name,vertexShader:st,fragmentShader:q,defines:s.defines,customVertexShaderID:_e,customFragmentShaderID:Te,isRawShaderMaterial:s.isRawShaderMaterial===!0,glslVersion:s.glslVersion,precision:K,batching:on,batchingColor:on&&F._colorsTexture!==null,instancing:$e,instancingColor:$e&&F.instanceColor!==null,instancingMorph:$e&&F.morphTexture!==null,outputColorSpace:Oe===null?e.outputColorSpace:Oe.isXRRenderTarget===!0?Oe.texture.colorSpace:Tt.workingColorSpace,alphaToCoverage:!!s.alphaToCoverage,map:ke,matcap:_t,envMap:St,envMapMode:St&&H.mapping,envMapPMREM:Ze,envMapMaxLod:Ze?qe.length-1:null,envMapSize:Ze?qe[0].width:null,aoMap:kt,lightMap:At,bumpMap:un,normalMap:Mt,displacementMap:Sn,emissiveMap:Vt,normalMapObjectSpace:Mt&&s.normalMapType===Kl,normalMapTangentSpace:Mt&&s.normalMapType===wo,packedNormalMap:Mt&&s.normalMapType===wo&&pm(s.normalMap.format),metalnessMap:ln,roughnessMap:pn,anisotropy:hn,anisotropyMap:Ve,clearcoat:w,clearcoatMap:g,clearcoatNormalMap:l,clearcoatRoughnessMap:D,diffuseRoughness:mn,diffuseRoughnessMap:Y,dispersion:xt,retroreflection:Et,iridescence:ae,iridescenceMap:X,iridescenceThicknessMap:ne,sheen:Pt,sheenColorMap:re,sheenRoughnessMap:V,specularMap:z,specularColorMap:ie,specularIntensityMap:ve,transmission:Ne,transmissionMap:x,thicknessMap:G,gradientMap:$,opaque:s.transparent===!1&&s.blending===oa&&s.alphaToCoverage===!1,alphaMap:ee,alphaTest:le,alphaHash:de,combine:s.combine,mapUv:ke&&A(s.map.channel),aoMapUv:kt&&A(s.aoMap.channel),lightMapUv:At&&A(s.lightMap.channel),bumpMapUv:un&&A(s.bumpMap.channel),normalMapUv:Mt&&A(s.normalMap.channel),displacementMapUv:Sn&&A(s.displacementMap.channel),emissiveMapUv:Vt&&A(s.emissiveMap.channel),metalnessMapUv:ln&&A(s.metalnessMap.channel),roughnessMapUv:pn&&A(s.roughnessMap.channel),anisotropyMapUv:Ve&&A(s.anisotropyMap.channel),clearcoatMapUv:g&&A(s.clearcoatMap.channel),clearcoatNormalMapUv:l&&A(s.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:D&&A(s.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Y&&A(s.diffuseRoughnessMap.channel),iridescenceMapUv:X&&A(s.iridescenceMap.channel),iridescenceThicknessMapUv:ne&&A(s.iridescenceThicknessMap.channel),sheenColorMapUv:re&&A(s.sheenColorMap.channel),sheenRoughnessMapUv:V&&A(s.sheenRoughnessMap.channel),specularMapUv:z&&A(s.specularMap.channel),specularColorMapUv:ie&&A(s.specularColorMap.channel),specularIntensityMapUv:ve&&A(s.specularIntensityMap.channel),transmissionMapUv:x&&A(s.transmissionMap.channel),thicknessMapUv:G&&A(s.thicknessMap.channel),alphaMapUv:ee&&A(s.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(Mt||hn),vertexNormals:!!W.attributes.normal,vertexColors:s.vertexColors,vertexAlphas:s.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!W.attributes.uv&&(ke||ee),fog:!!I,useFog:s.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:s.wireframe===!1&&(s.flatShading===!0||W.attributes.normal===void 0&&Mt===!1&&(s.isMeshLambertMaterial||s.isMeshPhongMaterial||s.isMeshStandardMaterial||s.isMeshPhysicalMaterial)),sizeAttenuation:s.sizeAttenuation===!0,logarithmicDepthBuffer:b,reversedDepthBuffer:ge,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:W.attributes.position!==void 0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:Re,morphTextureStride:ye,numSunLights:m.sun.length,numDirLights:m.directional.length,numPointLights:m.point.length,numSpotLights:m.spot.length,numSpotLightMaps:m.spotLightMap.length,numRectAreaLights:m.rectArea.length,numHemiLights:m.hemi.length,numSunLightShadows:m.sunShadowMap.length,numDirLightShadows:m.directionalShadowMap.length,numPointLightShadows:m.pointShadowMap.length,numSpotLightShadows:m.spotShadowMap.length,numSpotLightShadowsWithMaps:m.numSpotLightShadowsWithMaps,numLightProbeGrids:k.filter(ue=>ue.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:s.dithering,shadowMapEnabled:e.shadowMap.enabled&&y.length>0,shadowMapType:e.shadowMap.type,toneMapping:Z,decodeVideoTexture:ke&&s.map.isVideoTexture===!0&&Tt.getTransfer(s.map.colorSpace)===ut,decodeVideoTextureEmissive:Vt&&s.emissiveMap.isVideoTexture===!0&&Tt.getTransfer(s.emissiveMap.colorSpace)===ut,premultipliedAlpha:s.premultipliedAlpha,doubleSided:s.side===Zt,flipSided:s.side===$t,useDepthPacking:s.depthPacking>=0,depthPacking:s.depthPacking||0,index0AttributeName:s.index0AttributeName,extensionClipCullDistance:Ie&&s.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ie&&s.extensions.multiDraw===!0||on)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:s.customProgramCacheKey()};return be.vertexUv1s=c.has(1),be.vertexUv2s=c.has(2),be.vertexUv3s=c.has(3),c.clear(),be}function v(s){let m=[];if(s.shaderID?m.push(s.shaderID):(m.push(s.customVertexShaderID),m.push(s.customFragmentShaderID)),s.defines!==void 0)for(let y in s.defines)m.push(y),m.push(s.defines[y]);return s.isRawShaderMaterial===!1&&(p(m,s),d(m,s)),m.push(s.customProgramCacheKey),m.join()}function p(s,m){s.push(m.precision),s.push(m.outputColorSpace),s.push(m.envMapMode),s.push(m.envMapPMREM),s.push(m.envMapMaxLod),s.push(m.envMapSize),s.push(m.mapUv),s.push(m.alphaMapUv),s.push(m.lightMapUv),s.push(m.aoMapUv),s.push(m.bumpMapUv),s.push(m.normalMapUv),s.push(m.displacementMapUv),s.push(m.emissiveMapUv),s.push(m.metalnessMapUv),s.push(m.roughnessMapUv),s.push(m.anisotropyMapUv),s.push(m.clearcoatMapUv),s.push(m.clearcoatNormalMapUv),s.push(m.clearcoatRoughnessMapUv),s.push(m.diffuseRoughnessMapUv),s.push(m.iridescenceMapUv),s.push(m.iridescenceThicknessMapUv),s.push(m.sheenColorMapUv),s.push(m.sheenRoughnessMapUv),s.push(m.specularMapUv),s.push(m.specularColorMapUv),s.push(m.specularIntensityMapUv),s.push(m.transmissionMapUv),s.push(m.thicknessMapUv),s.push(m.combine),s.push(m.fogExp2),s.push(m.sizeAttenuation),s.push(m.morphTargetsCount),s.push(m.numSunLights),s.push(m.numDirLights),s.push(m.numPointLights),s.push(m.numSpotLights),s.push(m.numSpotLightMaps),s.push(m.numHemiLights),s.push(m.numRectAreaLights),s.push(m.numSunLightShadows),s.push(m.numDirLightShadows),s.push(m.numPointLightShadows),s.push(m.numSpotLightShadows),s.push(m.numSpotLightShadowsWithMaps),s.push(m.numLightProbeGrids),s.push(m.shadowMapType),s.push(m.toneMapping),s.push(m.numClippingPlanes),s.push(m.numClipIntersection),s.push(m.depthPacking)}function d(s,m){o.disableAll(),m.instancing&&o.enable(0),m.instancingColor&&o.enable(1),m.instancingMorph&&o.enable(2),m.matcap&&o.enable(3),m.envMap&&o.enable(4),m.normalMapObjectSpace&&o.enable(5),m.normalMapTangentSpace&&o.enable(6),m.clearcoat&&o.enable(7),m.iridescence&&o.enable(8),m.alphaTest&&o.enable(9),m.vertexColors&&o.enable(10),m.vertexAlphas&&o.enable(11),m.vertexUv1s&&o.enable(12),m.vertexUv2s&&o.enable(13),m.vertexUv3s&&o.enable(14),m.vertexTangents&&o.enable(15),m.anisotropy&&o.enable(16),m.alphaHash&&o.enable(17),m.batching&&o.enable(18),m.dispersion&&o.enable(19),m.retroreflection&&o.enable(24),m.diffuseRoughness&&o.enable(25),m.batchingColor&&o.enable(20),m.gradientMap&&o.enable(21),m.packedNormalMap&&o.enable(22),m.vertexNormals&&o.enable(23),s.push(o.mask),o.disableAll(),m.fog&&o.enable(0),m.useFog&&o.enable(1),m.flatShading&&o.enable(2),m.logarithmicDepthBuffer&&o.enable(3),m.reversedDepthBuffer&&o.enable(4),m.skinning&&o.enable(5),m.morphTargets&&o.enable(6),m.morphNormals&&o.enable(7),m.morphColors&&o.enable(8),m.premultipliedAlpha&&o.enable(9),m.shadowMapEnabled&&o.enable(10),m.doubleSided&&o.enable(11),m.flipSided&&o.enable(12),m.useDepthPacking&&o.enable(13),m.dithering&&o.enable(14),m.transmission&&o.enable(15),m.sheen&&o.enable(16),m.opaque&&o.enable(17),m.pointsUvs&&o.enable(18),m.decodeVideoTexture&&o.enable(19),m.decodeVideoTextureEmissive&&o.enable(20),m.alphaToCoverage&&o.enable(21),m.numLightProbeGrids>0&&o.enable(22),m.hasPositionAttribute&&o.enable(23),s.push(o.mask)}function T(s){let m=M[s.type],y;if(m){let C=fn[m];y=pc.clone(C.uniforms)}else y=s.uniforms;return y}function N(s,m){let y=E.get(m);return y!==void 0?++y.usedTimes:(y=new dm(e,m,s,a),_.push(y),E.set(m,y)),y}function L(s){if(--s.usedTimes===0){let m=_.indexOf(s);_[m]=_[_.length-1],_.pop(),E.delete(s.cacheKey),s.destroy()}}function P(s){h.remove(s)}function S(){h.dispose()}return{getParameters:u,getProgramCacheKey:v,getUniforms:T,acquireProgram:N,releaseProgram:L,releaseShaderCache:P,programs:_,dispose:S}}function mm(){let e=new WeakMap;function n(o){return e.has(o)}function t(o){let h=e.get(o);return h===void 0&&(h={},e.set(o,h)),h}function i(o){e.delete(o)}function a(o,h,c){e.get(o)[h]=c}function r(){e=new WeakMap}return{has:n,get:t,remove:i,update:a,dispose:r}}function _m(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.material.id!==n.material.id?e.material.id-n.material.id:e.materialVariant!==n.materialVariant?e.materialVariant-n.materialVariant:e.z!==n.z?e.z-n.z:e.id-n.id}function Oc(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.z!==n.z?n.z-e.z:e.id-n.id}function Fc(){let e=[],n=0,t=[],i=[],a=[];function r(){n=0,t.length=0,i.length=0,a.length=0}function o(M){let A=0;return M.isInstancedMesh&&(A+=2),M.isSkinnedMesh&&(A+=1),A}function h(M,A,u,v,p,d){let T=e[n];return T===void 0?(T={id:M.id,object:M,geometry:A,material:u,materialVariant:o(M),groupOrder:v,renderOrder:M.renderOrder,z:p,group:d},e[n]=T):(T.id=M.id,T.object=M,T.geometry=A,T.material=u,T.materialVariant=o(M),T.groupOrder=v,T.renderOrder=M.renderOrder,T.z=p,T.group=d),n++,T}function c(M,A,u,v,p,d,T){T.reversedDepth===!0&&(p=-p);let N=h(M,A,u,v,p,d);u.transmission>0?i.push(N):u.transparent===!0?a.push(N):t.push(N)}function _(M,A,u,v,p,d){let T=h(M,A,u,v,p,d);u.transmission>0?i.unshift(T):u.transparent===!0?a.unshift(T):t.unshift(T)}function E(M,A){t.length>1&&t.sort(M||_m),i.length>1&&i.sort(A||Oc),a.length>1&&a.sort(A||Oc)}function b(){for(let M=n,A=e.length;M<A;M++){let u=e[M];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:t,transmissive:i,transparent:a,init:r,push:c,unshift:_,finish:b,sort:E}}function gm(){let e=new WeakMap;function n(i,a){let r=e.get(i),o;return r===void 0?(o=new Fc,e.set(i,[o])):a>=r.length?(o=new Fc,r.push(o)):o=r[a],o}function t(){e=new WeakMap}return{get:n,dispose:t}}function vm(){let e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"SunLight":case"DirectionalLight":t={direction:new et,color:new Ue};break;case"SpotLight":t={position:new et,direction:new et,color:new Ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new et,color:new Ue,distance:0,decay:0};break;case"HemisphereLight":t={direction:new et,skyColor:new Ue,groundColor:new Ue};break;case"RectAreaLight":t={color:new Ue,position:new et,halfWidth:new et,halfHeight:new et};break}return e[n.id]=t,t}}}function Sm(){let e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Lt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Lt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Lt,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[n.id]=t,t}}}var Mm=0;function xm(e,n){return(n.castShadow?2:0)-(e.castShadow?2:0)+(n.map?1:0)-(e.map?1:0)}function Em(e){let n=new vm,t=Sm(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},a=new et,r=new An,o=new An;function h(_){let E=0,b=0,M=0,A=0,u=0,v=0,p=0,d=0,T=0,N=0,L=0,P=0,S=0,s=0,m=0,y=0;_.sort(xm);for(let F=0,k=_.length;F<k;F++){let I=_[F],W=I.color,Q=I.intensity,j=I.distance,H=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===xi?H=I.shadow.map.texture:H=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)E+=W.r*Q,b+=W.g*Q,M+=W.b*Q;else if(I.isSunLight){let J=n.get(I);if(J.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let K=I.shadow,te=t.get(I);te.shadowIntensity=K.intensity,te.shadowBias=K.bias,te.shadowNormalBias=K.normalBias,te.shadowRadius=K.radius,te.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),i.sunShadow[u]=te,i.sunShadowMap[u]=H;let Re=K.getViewportCount();for(let ye=0;ye<Re;ye++)i.sunShadowMatrix[v+ye]=K.getMatrix(ye),i.sunShadowCascade[v+ye]=K._cascadeData[ye];v+=Re,u++}i.sun[A]=J,A++}else if(I.isDirectionalLight){let J=n.get(I);if(J.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let K=I.shadow,te=t.get(I);te.shadowIntensity=K.intensity,te.shadowBias=K.bias,te.shadowNormalBias=K.normalBias,te.shadowRadius=K.radius,te.shadowMapSize=K.mapSize,i.directionalShadow[p]=te,i.directionalShadowMap[p]=H,i.directionalShadowMatrix[p]=I.shadow.matrix,P++}i.directional[p]=J,p++}else if(I.isSpotLight){let J=n.get(I);J.position.setFromMatrixPosition(I.matrixWorld),J.color.copy(W).multiplyScalar(Q),J.distance=j,J.coneCos=Math.cos(I.angle),J.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),J.decay=I.decay,i.spot[T]=J;let K=I.shadow;if(I.map&&(i.spotLightMap[m]=I.map,m++,K.updateMatrices(I),I.castShadow&&y++),i.spotLightMatrix[T]=K.matrix,I.castShadow){let te=t.get(I);te.shadowIntensity=K.intensity,te.shadowBias=K.bias,te.shadowNormalBias=K.normalBias,te.shadowRadius=K.radius,te.shadowMapSize=K.mapSize,i.spotShadow[T]=te,i.spotShadowMap[T]=H,s++}T++}else if(I.isRectAreaLight){let J=n.get(I);J.color.copy(W).multiplyScalar(Q),J.halfWidth.set(I.width*.5,0,0),J.halfHeight.set(0,I.height*.5,0),i.rectArea[N]=J,N++}else if(I.isPointLight){let J=n.get(I);if(J.color.copy(I.color).multiplyScalar(I.intensity),J.distance=I.distance,J.decay=I.decay,I.castShadow){let K=I.shadow,te=t.get(I);te.shadowIntensity=K.intensity,te.shadowBias=K.bias,te.shadowNormalBias=K.normalBias,te.shadowRadius=K.radius,te.shadowMapSize=K.mapSize,te.shadowCameraNear=K.camera.near,te.shadowCameraFar=K.camera.far,i.pointShadow[d]=te,i.pointShadowMap[d]=H,i.pointShadowMatrix[d]=I.shadow.matrix,S++}i.point[d]=J,d++}else if(I.isHemisphereLight){let J=n.get(I);J.skyColor.copy(I.color).multiplyScalar(Q),J.groundColor.copy(I.groundColor).multiplyScalar(Q),i.hemi[L]=J,L++}}N>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=pe.LTC_FLOAT_1,i.rectAreaLTC2=pe.LTC_FLOAT_2):(i.rectAreaLTC1=pe.LTC_HALF_1,i.rectAreaLTC2=pe.LTC_HALF_2)),i.ambient[0]=E,i.ambient[1]=b,i.ambient[2]=M;let C=i.hash;(C.sunLength!==A||C.directionalLength!==p||C.pointLength!==d||C.spotLength!==T||C.rectAreaLength!==N||C.hemiLength!==L||C.numSunShadows!==u||C.numDirectionalShadows!==P||C.numPointShadows!==S||C.numSpotShadows!==s||C.numSpotMaps!==m)&&(i.sun.length=A,i.directional.length=p,i.spot.length=T,i.rectArea.length=N,i.point.length=d,i.hemi.length=L,i.sunShadow.length=u,i.sunShadowMap.length=u,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=P,i.directionalShadowMap.length=P,i.directionalShadowMatrix.length=P,i.pointShadow.length=S,i.pointShadowMap.length=S,i.pointShadowMatrix.length=S,i.spotShadow.length=s,i.spotShadowMap.length=s,i.spotLightMatrix.length=s+m-y,i.spotLightMap.length=m,i.numSpotLightShadowsWithMaps=y,C.sunLength=A,C.directionalLength=p,C.pointLength=d,C.spotLength=T,C.rectAreaLength=N,C.hemiLength=L,C.numSunShadows=u,C.numDirectionalShadows=P,C.numPointShadows=S,C.numSpotShadows=s,C.numSpotMaps=m,i.version=Mm++)}function c(_,E){let b=0,M=0,A=0,u=0,v=0,p=0,d=E.matrixWorldInverse;for(let T=0,N=_.length;T<N;T++){let L=_[T];if(L.isSunLight){let P=i.sun[b];P.direction.setFromMatrixPosition(L.matrixWorld),P.direction.transformDirection(d),b++}else if(L.isDirectionalLight){let P=i.directional[M];P.direction.setFromMatrixPosition(L.matrixWorld),a.setFromMatrixPosition(L.target.matrixWorld),P.direction.sub(a),P.direction.transformDirection(d),M++}else if(L.isSpotLight){let P=i.spot[u];P.position.setFromMatrixPosition(L.matrixWorld),P.position.applyMatrix4(d),P.direction.setFromMatrixPosition(L.matrixWorld),a.setFromMatrixPosition(L.target.matrixWorld),P.direction.sub(a),P.direction.transformDirection(d),u++}else if(L.isRectAreaLight){let P=i.rectArea[v];P.position.setFromMatrixPosition(L.matrixWorld),P.position.applyMatrix4(d),o.identity(),r.copy(L.matrixWorld),r.premultiply(d),o.extractRotation(r),P.halfWidth.set(L.width*.5,0,0),P.halfHeight.set(0,L.height*.5,0),P.halfWidth.applyMatrix4(o),P.halfHeight.applyMatrix4(o),v++}else if(L.isPointLight){let P=i.point[A];P.position.setFromMatrixPosition(L.matrixWorld),P.position.applyMatrix4(d),A++}else if(L.isHemisphereLight){let P=i.hemi[p];P.direction.setFromMatrixPosition(L.matrixWorld),P.direction.transformDirection(d),p++}}}return{setup:h,setupView:c,state:i}}function Bc(e){let n=new Em(e),t=[],i=[],a=[];function r(b){E.camera=b,t.length=0,i.length=0,a.length=0}function o(b){b.isLightProbeGrid?a.push(b):t.push(b)}function h(b){i.push(b)}function c(){n.setup(t),a.sort((b,M)=>b.priority-M.priority||b.id-M.id)}function _(b){n.setupView(t,b)}let E={lightsArray:t,shadowsArray:i,lightProbeGridArray:a,camera:null,lights:n,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:E,setupLights:c,setupLightsView:_,pushLight:o,pushShadow:h}}function Tm(e){let n=new WeakMap;function t(a,r=0){let o=n.get(a),h;return o===void 0?(h=new Bc(e),n.set(a,[h])):r>=o.length?(h=new Bc(e),o.push(h)):h=o[r],h}function i(){n=new WeakMap}return{get:t,dispose:i}}var Am=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,bm=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Rm=[new et(1,0,0),new et(-1,0,0),new et(0,1,0),new et(0,-1,0),new et(0,0,1),new et(0,0,-1)],Cm=[new et(0,-1,0),new et(0,-1,0),new et(0,0,1),new et(0,0,-1),new et(0,-1,0),new et(0,-1,0)],Gc=new An,ga=new et,ts=new et;function wm(e,n,t){let i=new Vo,a=new Lt,r=new Lt,o=new en,h=new mc,c=new _c,_={},E=t.maxTextureSize,b={[ti]:$t,[$t]:ti,[Zt]:Zt},M=new nn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Lt},radius:{value:4}},vertexShader:Am,fragmentShader:bm}),A=M.clone();A.defines.HORIZONTAL_PASS=1;let u=new sn;u.setAttribute("position",new bn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new mt(u,M),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_i;let d=this.type;this.render=function(S,s,m){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||S.length===0)return;this.type===ol&&(lt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=_i);let y=e.getRenderTarget(),C=e.getActiveCubeFace(),F=e.getActiveMipmapLevel(),k=e.state;k.setBlending(gi),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let I=d!==this.type;I&&s.traverse(function(W){W.material&&(Array.isArray(W.material)?W.material.forEach(Q=>Q.needsUpdate=!0):W.material.needsUpdate=!0)});for(let W=0,Q=S.length;W<Q;W++){let j=S[W],H=j.shadow;if(H===void 0){lt("WebGLShadowMap:",j,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;a.copy(H.mapSize);let J=H.getFrameExtents();a.multiply(J),r.copy(H.mapSize),(a.x>E||a.y>E)&&(a.x>E&&(r.x=Math.floor(E/J.x),a.x=r.x*J.x,H.mapSize.x=r.x),a.y>E&&(r.y=Math.floor(E/J.y),a.y=r.y*J.y,H.mapSize.y=r.y));let K=e.state.buffers.depth.getReversed();if(H.camera._reversedDepth=K,H.map===null||I===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===Di){if(j.isPointLight){lt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new Tn(a.x,a.y,{format:xi,type:In,minFilter:_n,magFilter:_n,generateMipmaps:!1}),H.map.texture.name=j.name+".shadowMap",H.map.depthTexture=new Oi(a.x,a.y,Nn),H.map.depthTexture.name=j.name+".shadowMapDepth",H.map.depthTexture.format=Mi,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=cn,H.map.depthTexture.magFilter=cn}else j.isPointLight?(H.map=new Sa(a.x),H.map.depthTexture=new qo(a.x,ii)):(H.map=new Tn(a.x,a.y),H.map.depthTexture=new Oi(a.x,a.y,ii)),H.map.depthTexture.name=j.name+".shadowMap",H.map.depthTexture.format=Mi,this.type===_i?(H.map.depthTexture.compareFunction=K?Do:yo,H.map.depthTexture.minFilter=_n,H.map.depthTexture.magFilter=_n):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=cn,H.map.depthTexture.magFilter=cn);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==a.x||H.map.height!==a.y)&&H.map.setSize(a.x,a.y);let te=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();j.isPointLight!==!0&&H.updateMatrices(j,m);let Re=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:m.layers;for(let ye=0;ye<te;ye++){let st=H.getCamera(ye);if(j.isPointLight){let q=H.camera,_e=H.matrix,Te=j.distance||q.far;Te!==q.far&&(q.far=Te,q.updateProjectionMatrix()),ga.setFromMatrixPosition(j.matrixWorld),q.position.copy(ga),ts.copy(q.position),ts.add(Rm[ye]),q.up.copy(Cm[ye]),q.lookAt(ts),q.updateMatrixWorld(),_e.makeTranslation(-ga.x,-ga.y,-ga.z),Gc.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),H._frustum.setFromProjectionMatrix(Gc,q.coordinateSystem,q.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)e.setRenderTarget(H.map,ye),e.clear();else{ye===0&&(e.setRenderTarget(H.map),e.clear());let q=H.getViewport(ye);o.set(r.x*q.x,r.y*q.y,r.x*q.z,r.y*q.w),k.viewport(o)}i=H.getFrustum(ye),L(s,m,st,j,Re,this.type)}H.isPointLightShadow!==!0&&this.type===Di&&T(H,m),H.needsUpdate=!1}d=this.type,p.needsUpdate=!1,e.setRenderTarget(y,C,F)};function T(S,s){let m=n.update(v);M.defines.VSM_SAMPLES!==S.blurSamples&&(M.defines.VSM_SAMPLES=S.blurSamples,A.defines.VSM_SAMPLES=S.blurSamples,M.needsUpdate=!0,A.needsUpdate=!0),S.mapPass===null?S.mapPass=new Tn(a.x,a.y,{format:xi,type:In}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),M.uniforms.shadow_pass.value=S.map.depthTexture,M.uniforms.resolution.value.set(S.map.width,S.map.height),M.uniforms.radius.value=S.radius,e.setRenderTarget(S.mapPass),e.clear(),e.renderBufferDirect(s,null,m,M,v,null),A.uniforms.shadow_pass.value=S.mapPass.texture,A.uniforms.resolution.value.set(S.map.width,S.map.height),A.uniforms.radius.value=S.radius,e.setRenderTarget(S.map),e.clear(),e.renderBufferDirect(s,null,m,A,v,null)}function N(S,s,m,y){let C=null,F=m.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(F!==void 0)C=F;else if(C=m.isPointLight===!0?c:h,e.localClippingEnabled&&s.clipShadows===!0&&Array.isArray(s.clippingPlanes)&&s.clippingPlanes.length!==0||s.displacementMap&&s.displacementScale!==0||s.alphaMap&&s.alphaTest>0||s.map&&s.alphaTest>0||s.alphaToCoverage===!0){let k=C.uuid,I=s.uuid,W=_[k];W===void 0&&(W={},_[k]=W);let Q=W[I];Q===void 0&&(Q=C.clone(),W[I]=Q,s.addEventListener("dispose",P)),C=Q}if(C.visible=s.visible,C.wireframe=s.wireframe,y===Di?C.side=s.shadowSide!==null?s.shadowSide:s.side:C.side=s.shadowSide!==null?s.shadowSide:b[s.side],C.alphaMap=s.alphaMap,C.alphaTest=s.alphaToCoverage===!0?.5:s.alphaTest,C.map=s.map,C.clipShadows=s.clipShadows,C.clippingPlanes=s.clippingPlanes,C.clipIntersection=s.clipIntersection,C.displacementMap=s.displacementMap,C.displacementScale=s.displacementScale,C.displacementBias=s.displacementBias,C.wireframeLinewidth=s.wireframeLinewidth,C.linewidth=s.linewidth,m.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let k=e.properties.get(C);k.light=m}return C}function L(S,s,m,y,C,F){if(S.visible===!1)return;if(S.layers.test(C)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&F===Di)&&(!S.frustumCulled||S.intersectsFrustum(i))){S.modelViewMatrix.multiplyMatrices(m.matrixWorldInverse,S.matrixWorld);let W=n.update(S),Q=S.material;if(Array.isArray(Q)){let j=W.groups;for(let H=0,J=j.length;H<J;H++){let K=j[H],te=Q[K.materialIndex];if(te&&te.visible){let Re=N(S,te,y,F);S.onBeforeShadow(e,S,s,m,W,Re,K),e.renderBufferDirect(m,null,W,Re,S,K),S.onAfterShadow(e,S,s,m,W,Re,K)}}}else if(Q.visible){let j=N(S,Q,y,F);S.onBeforeShadow(e,S,s,m,W,j,null),e.renderBufferDirect(m,null,W,j,S,null),S.onAfterShadow(e,S,s,m,W,j,null)}}let I=S.children;for(let W=0,Q=I.length;W<Q;W++)L(I[W],s,m,y,C,F)}function P(S){S.target.removeEventListener("dispose",P);for(let m in _){let y=_[m],C=S.target.uuid;C in y&&(y[C].dispose(),delete y[C])}}}function Lm(e,n){function t(){let x=!1,G=new en,$=null,ee=new en(0,0,0,0);return{setMask:function(le){$!==le&&!x&&(e.colorMask(le,le,le,le),$=le)},setLocked:function(le){x=le},setClear:function(le,de,Ie,Z,qe){qe===!0&&(le*=Z,de*=Z,Ie*=Z),G.set(le,de,Ie,Z),ee.equals(G)===!1&&(e.clearColor(le,de,Ie,Z),ee.copy(G))},reset:function(){x=!1,$=null,ee.set(-1,0,0,0)}}}function i(){let x=!1,G=!1,$=null,ee=null,le=null;return{setReversed:function(de){if(G!==de){let Ie=n.get("EXT_clip_control");de?Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.ZERO_TO_ONE_EXT):Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.NEGATIVE_ONE_TO_ONE_EXT),G=de;let Z=le;le=null,this.setClear(Z)}},getReversed:function(){return G},setTest:function(de){de?ge(e.DEPTH_TEST):$e(e.DEPTH_TEST)},setMask:function(de){$!==de&&!x&&(e.depthMask(de),$=de)},setFunc:function(de){if(G&&(de=nc[de]),ee!==de){switch(de){case Cl:e.depthFunc(e.NEVER);break;case wl:e.depthFunc(e.ALWAYS);break;case Ll:e.depthFunc(e.LESS);break;case Fr:e.depthFunc(e.LEQUAL);break;case Pl:e.depthFunc(e.EQUAL);break;case yl:e.depthFunc(e.GEQUAL);break;case Dl:e.depthFunc(e.GREATER);break;case Ul:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}ee=de}},setLocked:function(de){x=de},setClear:function(de){le!==de&&(le=de,G&&(de=1-de),e.clearDepth(de))},reset:function(){x=!1,$=null,ee=null,le=null,G=!1}}}function a(){let x=!1,G=null,$=null,ee=null,le=null,de=null,Ie=null,Z=null,qe=null;return{setTest:function(be){x||(be?ge(e.STENCIL_TEST):$e(e.STENCIL_TEST))},setMask:function(be){G!==be&&!x&&(e.stencilMask(be),G=be)},setFunc:function(be,ue,Ke){($!==be||ee!==ue||le!==Ke)&&(e.stencilFunc(be,ue,Ke),$=be,ee=ue,le=Ke)},setOp:function(be,ue,Ke){(de!==be||Ie!==ue||Z!==Ke)&&(e.stencilOp(be,ue,Ke),de=be,Ie=ue,Z=Ke)},setLocked:function(be){x=be},setClear:function(be){qe!==be&&(e.clearStencil(be),qe=be)},reset:function(){x=!1,G=null,$=null,ee=null,le=null,de=null,Ie=null,Z=null,qe=null}}}let r=new t,o=new i,h=new a,c={},_=new WeakMap,E={},b={},M={},A=new WeakMap,u=[],v=null,p=!1,d=null,T=null,N=null,L=null,P=null,S=null,s=null,m=new Ue(0,0,0),y=0,C=!1,F=null,k=null,I=null,W=null,Q=null,j=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,J=0,K=e.getParameter(e.VERSION);K.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(K)[1]),H=J>=1):K.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),H=J>=2);let te=null,Re={},ye=e.getParameter(e.SCISSOR_BOX),st=e.getParameter(e.VIEWPORT),q=new en().fromArray(ye),_e=new en().fromArray(st);function Te(x,G,$,ee){let le=new Uint8Array(4),de=e.createTexture();e.bindTexture(x,de),e.texParameteri(x,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(x,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Ie=0;Ie<$;Ie++)x===e.TEXTURE_3D||x===e.TEXTURE_2D_ARRAY?e.texImage3D(G,0,e.RGBA,1,1,ee,0,e.RGBA,e.UNSIGNED_BYTE,le):e.texImage2D(G+Ie,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,le);return de}let Oe={};Oe[e.TEXTURE_2D]=Te(e.TEXTURE_2D,e.TEXTURE_2D,1),Oe[e.TEXTURE_CUBE_MAP]=Te(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),Oe[e.TEXTURE_2D_ARRAY]=Te(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),Oe[e.TEXTURE_3D]=Te(e.TEXTURE_3D,e.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),h.setClear(0),ge(e.DEPTH_TEST),o.setFunc(Fr),Mt(!1),Sn(Ur),ge(e.CULL_FACE),At(gi);function ge(x){E[x]!==!0&&(e.enable(x),E[x]=!0)}function $e(x){E[x]!==!1&&(e.disable(x),E[x]=!1)}function on(x,G){return x===e.FRAMEBUFFER?M[e.DRAW_FRAMEBUFFER]===G&&M[e.READ_FRAMEBUFFER]===G?!1:(e.bindFramebuffer(e.FRAMEBUFFER,G),M[e.DRAW_FRAMEBUFFER]=G,M[e.READ_FRAMEBUFFER]=G,!0):M[x]===G?!1:(e.bindFramebuffer(x,G),M[x]=G,!0)}function ke(x){return x===e.FRAMEBUFFER&&(x=e.DRAW_FRAMEBUFFER),M[x]||null}function _t(x,G){let $=u,ee=!1;if(x){$=A.get(G),$===void 0&&($=[],A.set(G,$));let le=x.textures;if($.length!==le.length||$[0]!==e.COLOR_ATTACHMENT0){for(let de=0,Ie=le.length;de<Ie;de++)$[de]=e.COLOR_ATTACHMENT0+de;$.length=le.length,ee=!0}}else $[0]!==e.BACK&&($[0]=e.BACK,ee=!0);ee&&e.drawBuffers($)}function St(x){return v!==x?(e.useProgram(x),v=x,!0):!1}let Ze={[Ui]:e.FUNC_ADD,[ll]:e.FUNC_SUBTRACT,[cl]:e.FUNC_REVERSE_SUBTRACT};Ze[fl]=e.MIN,Ze[dl]=e.MAX;let kt={[ul]:e.ZERO,[pl]:e.ONE,[hl]:e.SRC_COLOR,[_l]:e.SRC_ALPHA,[El]:e.SRC_ALPHA_SATURATE,[Ml]:e.DST_COLOR,[vl]:e.DST_ALPHA,[ml]:e.ONE_MINUS_SRC_COLOR,[gl]:e.ONE_MINUS_SRC_ALPHA,[xl]:e.ONE_MINUS_DST_COLOR,[Sl]:e.ONE_MINUS_DST_ALPHA,[Tl]:e.CONSTANT_COLOR,[Al]:e.ONE_MINUS_CONSTANT_COLOR,[bl]:e.CONSTANT_ALPHA,[Rl]:e.ONE_MINUS_CONSTANT_ALPHA};function At(x,G,$,ee,le,de,Ie,Z,qe,be){if(x===gi){p===!0&&($e(e.BLEND),p=!1);return}if(p===!1&&(ge(e.BLEND),p=!0),x!==sl){if(x!==d||be!==C){if((T!==Ui||P!==Ui)&&(e.blendEquation(e.FUNC_ADD),T=Ui,P=Ui),be)switch(x){case oa:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Nr:e.blendFunc(e.ONE,e.ONE);break;case Ir:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Or:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:vt("WebGLState: Invalid blending: ",x);break}else switch(x){case oa:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Nr:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case Ir:vt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Or:vt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:vt("WebGLState: Invalid blending: ",x);break}N=null,L=null,S=null,s=null,m.set(0,0,0),y=0,d=x,C=be}return}le=le||G,de=de||$,Ie=Ie||ee,(G!==T||le!==P)&&(e.blendEquationSeparate(Ze[G],Ze[le]),T=G,P=le),($!==N||ee!==L||de!==S||Ie!==s)&&(e.blendFuncSeparate(kt[$],kt[ee],kt[de],kt[Ie]),N=$,L=ee,S=de,s=Ie),(Z.equals(m)===!1||qe!==y)&&(e.blendColor(Z.r,Z.g,Z.b,qe),m.copy(Z),y=qe),d=x,C=!1}function un(x,G){x.side===Zt?$e(e.CULL_FACE):ge(e.CULL_FACE);let $=x.side===$t;G&&($=!$),Mt($),x.blending===oa&&x.transparent===!1?At(gi):At(x.blending,x.blendEquation,x.blendSrc,x.blendDst,x.blendEquationAlpha,x.blendSrcAlpha,x.blendDstAlpha,x.blendColor,x.blendAlpha,x.premultipliedAlpha),o.setFunc(x.depthFunc),o.setTest(x.depthTest),o.setMask(x.depthWrite),r.setMask(x.colorWrite);let ee=x.stencilWrite;h.setTest(ee),ee&&(h.setMask(x.stencilWriteMask),h.setFunc(x.stencilFunc,x.stencilRef,x.stencilFuncMask),h.setOp(x.stencilFail,x.stencilZFail,x.stencilZPass)),ln(x.polygonOffset,x.polygonOffsetFactor,x.polygonOffsetUnits),x.alphaToCoverage===!0?ge(e.SAMPLE_ALPHA_TO_COVERAGE):$e(e.SAMPLE_ALPHA_TO_COVERAGE)}function Mt(x){F!==x&&(x?e.frontFace(e.CW):e.frontFace(e.CCW),F=x)}function Sn(x){x!==al?(ge(e.CULL_FACE),x!==k&&(x===Ur?e.cullFace(e.BACK):x===rl?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):$e(e.CULL_FACE),k=x}function Vt(x){x!==I&&(H&&e.lineWidth(x),I=x)}function ln(x,G,$){x?(ge(e.POLYGON_OFFSET_FILL),(W!==G||Q!==$)&&(W=G,Q=$,o.getReversed()&&(G=-G,$=-$),e.polygonOffset(G,$))):$e(e.POLYGON_OFFSET_FILL)}function pn(x){x?ge(e.SCISSOR_TEST):$e(e.SCISSOR_TEST)}function hn(x){x===void 0&&(x=e.TEXTURE0+j-1),te!==x&&(e.activeTexture(x),te=x)}function w(x,G,$){$===void 0&&(te===null?$=e.TEXTURE0+j-1:$=te);let ee=Re[$];ee===void 0&&(ee={type:void 0,texture:void 0},Re[$]=ee),(ee.type!==x||ee.texture!==G)&&(te!==$&&(e.activeTexture($),te=$),e.bindTexture(x,G||Oe[x]),ee.type=x,ee.texture=G)}function mn(){let x=Re[te];x!==void 0&&x.type!==void 0&&(e.bindTexture(x.type,null),x.type=void 0,x.texture=void 0)}function xt(){try{e.compressedTexImage2D(...arguments)}catch(x){vt("WebGLState:",x)}}function Et(){try{e.compressedTexImage3D(...arguments)}catch(x){vt("WebGLState:",x)}}function ae(){try{e.texSubImage2D(...arguments)}catch(x){vt("WebGLState:",x)}}function Pt(){try{e.texSubImage3D(...arguments)}catch(x){vt("WebGLState:",x)}}function Ne(){try{e.compressedTexSubImage2D(...arguments)}catch(x){vt("WebGLState:",x)}}function Ve(){try{e.compressedTexSubImage3D(...arguments)}catch(x){vt("WebGLState:",x)}}function g(){try{e.texStorage2D(...arguments)}catch(x){vt("WebGLState:",x)}}function l(){try{e.texStorage3D(...arguments)}catch(x){vt("WebGLState:",x)}}function D(){try{e.texImage2D(...arguments)}catch(x){vt("WebGLState:",x)}}function Y(){try{e.texImage3D(...arguments)}catch(x){vt("WebGLState:",x)}}function X(x){return b[x]!==void 0?b[x]:e.getParameter(x)}function ne(x,G){b[x]!==G&&(e.pixelStorei(x,G),b[x]=G)}function re(x){q.equals(x)===!1&&(e.scissor(x.x,x.y,x.z,x.w),q.copy(x))}function V(x){_e.equals(x)===!1&&(e.viewport(x.x,x.y,x.z,x.w),_e.copy(x))}function z(x,G){let $=_.get(G);$===void 0&&($=new WeakMap,_.set(G,$));let ee=$.get(x);ee===void 0&&(ee=e.getUniformBlockIndex(G,x.name),e.uniformBlockBinding(G,ee,ee),$.set(x,ee))}function ie(x,G,$){let le=_.get(G).get(x);c[le]!==$&&(e.bindBufferBase(e.UNIFORM_BUFFER,le,$),c[le]=$)}function ve(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),E={},b={},te=null,Re={},M={},c={},A=new WeakMap,u=[],v=null,p=!1,d=null,T=null,N=null,L=null,P=null,S=null,s=null,m=new Ue(0,0,0),y=0,C=!1,F=null,k=null,I=null,W=null,Q=null,q.set(0,0,e.canvas.width,e.canvas.height),_e.set(0,0,e.canvas.width,e.canvas.height),r.reset(),o.reset(),h.reset()}return{buffers:{color:r,depth:o,stencil:h},enable:ge,disable:$e,bindFramebuffer:on,getBoundFramebuffer:ke,drawBuffers:_t,useProgram:St,setBlending:At,setMaterial:un,setFlipSided:Mt,setCullFace:Sn,setLineWidth:Vt,setPolygonOffset:ln,setScissorTest:pn,activeTexture:hn,bindTexture:w,unbindTexture:mn,compressedTexImage2D:xt,compressedTexImage3D:Et,texImage2D:D,texImage3D:Y,pixelStorei:ne,getParameter:X,updateUBOMapping:z,uniformBlockBinding:ie,texStorage2D:g,texStorage3D:l,texSubImage2D:ae,texSubImage3D:Pt,compressedTexSubImage2D:Ne,compressedTexSubImage3D:Ve,scissor:re,viewport:V,reset:ve}}function Pm(e,n,t,i,a,r,o){let h=n.has("WEBGL_multisampled_render_to_texture")?n.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),_=new Lt,E=new WeakMap,b=new Set,M,A=new WeakMap,u=new Set,v=new FinalizationRegistry(g=>u.delete(g)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(g,l){return p?new OffscreenCanvas(g,l):Jl("canvas")}function T(g,l,D){let Y=1,X=Ve(g);if((X.width>D||X.height>D)&&(Y=D/Math.max(X.width,X.height)),Y<1)if(typeof HTMLImageElement<"u"&&g instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&g instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&g instanceof ImageBitmap||typeof VideoFrame<"u"&&g instanceof VideoFrame){let ne=Math.floor(Y*X.width),re=Math.floor(Y*X.height);M===void 0&&(M=d(ne,re));let V=l?d(ne,re):M;return V.width=ne,V.height=re,V.getContext("2d").drawImage(g,0,0,ne,re),lt("WebGLRenderer: Texture has been resized from ("+X.width+"x"+X.height+") to ("+ne+"x"+re+")."),V}else return"data"in g&&lt("WebGLRenderer: Image in DataTexture is too big ("+X.width+"x"+X.height+")."),g;return g}function N(g){return g.type===Nn&&(n.has("OES_texture_float_linear")===!1||n.has("EXT_color_buffer_float")===!1)?!1:g.generateMipmaps}function L(g){e.generateMipmap(g)}function P(g){return g.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:g.isWebGL3DRenderTarget?e.TEXTURE_3D:g.isWebGLArrayRenderTarget||g.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(g,l,D,Y,X,ne=!1){if(g!==null){if(e[g]!==void 0)return e[g];lt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+g+"'")}let re;Y&&(re=n.get("EXT_texture_norm16"),re||lt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let V=l;if(l===e.RED&&(D===e.FLOAT&&(V=e.R32F),D===e.HALF_FLOAT&&(V=e.R16F),D===e.UNSIGNED_BYTE&&(V=e.R8),D===e.UNSIGNED_SHORT&&re&&(V=re.R16_EXT),D===e.SHORT&&re&&(V=re.R16_SNORM_EXT)),l===e.RED_INTEGER&&(D===e.UNSIGNED_BYTE&&(V=e.R8UI),D===e.UNSIGNED_SHORT&&(V=e.R16UI),D===e.UNSIGNED_INT&&(V=e.R32UI),D===e.BYTE&&(V=e.R8I),D===e.SHORT&&(V=e.R16I),D===e.INT&&(V=e.R32I)),l===e.RG&&(D===e.FLOAT&&(V=e.RG32F),D===e.HALF_FLOAT&&(V=e.RG16F),D===e.UNSIGNED_BYTE&&(V=e.RG8),D===e.UNSIGNED_SHORT&&re&&(V=re.RG16_EXT),D===e.SHORT&&re&&(V=re.RG16_SNORM_EXT)),l===e.RG_INTEGER&&(D===e.UNSIGNED_BYTE&&(V=e.RG8UI),D===e.UNSIGNED_SHORT&&(V=e.RG16UI),D===e.UNSIGNED_INT&&(V=e.RG32UI),D===e.BYTE&&(V=e.RG8I),D===e.SHORT&&(V=e.RG16I),D===e.INT&&(V=e.RG32I)),l===e.RGB_INTEGER&&(D===e.UNSIGNED_BYTE&&(V=e.RGB8UI),D===e.UNSIGNED_SHORT&&(V=e.RGB16UI),D===e.UNSIGNED_INT&&(V=e.RGB32UI),D===e.BYTE&&(V=e.RGB8I),D===e.SHORT&&(V=e.RGB16I),D===e.INT&&(V=e.RGB32I)),l===e.RGBA_INTEGER&&(D===e.UNSIGNED_BYTE&&(V=e.RGBA8UI),D===e.UNSIGNED_SHORT&&(V=e.RGBA16UI),D===e.UNSIGNED_INT&&(V=e.RGBA32UI),D===e.BYTE&&(V=e.RGBA8I),D===e.SHORT&&(V=e.RGBA16I),D===e.INT&&(V=e.RGBA32I)),l===e.RGB&&(D===e.UNSIGNED_SHORT&&re&&(V=re.RGB16_EXT),D===e.SHORT&&re&&(V=re.RGB16_SNORM_EXT),D===e.UNSIGNED_INT_5_9_9_9_REV&&(V=e.RGB9_E5),D===e.UNSIGNED_INT_10F_11F_11F_REV&&(V=e.R11F_G11F_B10F)),l===e.RGBA){let z=ne?Po:Tt.getTransfer(X);D===e.FLOAT&&(V=e.RGBA32F),D===e.HALF_FLOAT&&(V=e.RGBA16F),D===e.UNSIGNED_BYTE&&(V=z===ut?e.SRGB8_ALPHA8:e.RGBA8),D===e.UNSIGNED_SHORT&&re&&(V=re.RGBA16_EXT),D===e.SHORT&&re&&(V=re.RGBA16_SNORM_EXT),D===e.UNSIGNED_SHORT_4_4_4_4&&(V=e.RGBA4),D===e.UNSIGNED_SHORT_5_5_5_1&&(V=e.RGB5_A1)}return(V===e.R16F||V===e.R32F||V===e.RG16F||V===e.RG32F||V===e.RGBA16F||V===e.RGBA32F)&&n.get("EXT_color_buffer_float"),V}function s(g,l){let D;return g?l===null||l===ii||l===Si?D=e.DEPTH24_STENCIL8:l===Nn?D=e.DEPTH32F_STENCIL8:l===fa&&(D=e.DEPTH24_STENCIL8,lt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):l===null||l===ii||l===Si?D=e.DEPTH_COMPONENT24:l===Nn?D=e.DEPTH_COMPONENT32F:l===fa&&(D=e.DEPTH_COMPONENT16),D}function m(g,l){return N(g)===!0||g.isFramebufferTexture&&g.minFilter!==cn&&g.minFilter!==_n?Math.log2(Math.max(l.width,l.height))+1:g.mipmaps.length>0?g.mipmaps.length:g.isCompressedTexture&&Array.isArray(g.image)?l.mipmaps.length:1}function y(g){let l=new WeakRef(g);i.get(g).__ref=l,u.add(l),v.register(g,l,l)}function C(g){let l=i.get(g).__ref;l!==void 0&&(u.delete(l),v.unregister(l))}function F(g){I(g.target)}function k(g){W(g.target)}function I(g){g.removeEventListener("dispose",F),C(g),j(g),g.isVideoTexture&&E.delete(g),g.isHTMLTexture&&b.delete(g)}function W(g){g.removeEventListener("dispose",k),C(g),J(g)}function Q(){for(let g of u){let l=g.deref();l!==void 0&&(l.isRenderTarget===!0?W(l):I(l))}u.clear(),b.clear()}function j(g){let l=i.get(g);if(l.__webglInit===void 0)return;let D=g.source,Y=A.get(D);if(Y){let X=Y[l.__cacheKey];X.usedTimes--,X.usedTimes===0&&H(g),Object.keys(Y).length===0&&A.delete(D)}i.remove(g)}function H(g){let l=i.get(g);e.deleteTexture(l.__webglTexture);let D=g.source,Y=A.get(D);delete Y[l.__cacheKey],o.memory.textures--}function J(g){let l=i.get(g);l.__depthDisposeCallback&&l.__depthDisposeCallback();let D=g.depthTexture;if(D&&D.renderTarget===g&&I(D),g.isWebGLCubeRenderTarget)for(let X=0;X<6;X++){if(Array.isArray(l.__webglFramebuffer[X]))for(let ne=0;ne<l.__webglFramebuffer[X].length;ne++)e.deleteFramebuffer(l.__webglFramebuffer[X][ne]);else e.deleteFramebuffer(l.__webglFramebuffer[X]);l.__webglDepthbuffer&&e.deleteRenderbuffer(l.__webglDepthbuffer[X])}else{if(Array.isArray(l.__webglFramebuffer))for(let X=0;X<l.__webglFramebuffer.length;X++)e.deleteFramebuffer(l.__webglFramebuffer[X]);else e.deleteFramebuffer(l.__webglFramebuffer);if(l.__webglDepthbuffer&&e.deleteRenderbuffer(l.__webglDepthbuffer),l.__webglMultisampledFramebuffer&&e.deleteFramebuffer(l.__webglMultisampledFramebuffer),l.__webglColorRenderbuffer)for(let X=0;X<l.__webglColorRenderbuffer.length;X++)l.__webglColorRenderbuffer[X]&&e.deleteRenderbuffer(l.__webglColorRenderbuffer[X]);l.__webglDepthRenderbuffer&&e.deleteRenderbuffer(l.__webglDepthRenderbuffer)}let Y=g.textures;for(let X=0,ne=Y.length;X<ne;X++){let re=i.get(Y[X]);re.__webglTexture&&(e.deleteTexture(re.__webglTexture),o.memory.textures--),i.remove(Y[X])}i.remove(g)}let K=0;function te(){K=0}function Re(){return K}function ye(g){K=g}function st(){let g=K;return g>=a.maxTextures&&lt("WebGLTextures: Trying to use "+(g+1)+" texture units while this GPU supports only "+a.maxTextures),K+=1,g}function q(g){let l=[];return l.push(g.wrapS),l.push(g.wrapT),l.push(g.wrapR||0),l.push(g.magFilter),l.push(g.minFilter),l.push(g.anisotropy),l.push(g.internalFormat),l.push(g.format),l.push(g.type),l.push(g.generateMipmaps),l.push(g.mipmapsAutoUpdate),l.push(g.premultiplyAlpha),l.push(g.flipY),l.push(g.unpackAlignment),l.push(g.colorSpace),l.join()}function _e(g,l){let D=i.get(g);if(g.isVideoTexture&&Pt(g),g.isRenderTargetTexture===!1&&g.isExternalTexture!==!0&&g.version>0&&D.__version!==g.version){let Y=g.image;if(Y===null)lt("WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)lt("WebGLRenderer: Texture marked for update but image is incomplete");else{At(D,g,l);return}}else g.isExternalTexture&&(D.__webglTexture=g.sourceTexture?g.sourceTexture:null);t.bindTexture(e.TEXTURE_2D,D.__webglTexture,e.TEXTURE0+l)}function Te(g,l){let D=i.get(g);if(g.isRenderTargetTexture===!1&&g.version>0&&D.__version!==g.version){At(D,g,l);return}else g.isExternalTexture&&(D.__webglTexture=g.sourceTexture?g.sourceTexture:null);t.bindTexture(e.TEXTURE_2D_ARRAY,D.__webglTexture,e.TEXTURE0+l)}function Oe(g,l){let D=i.get(g);if(g.isRenderTargetTexture===!1&&g.version>0&&D.__version!==g.version){At(D,g,l);return}t.bindTexture(e.TEXTURE_3D,D.__webglTexture,e.TEXTURE0+l)}function ge(g,l){let D=i.get(g);if(g.version>0&&D.__version!==g.version){un(D,g,l);return}t.bindTexture(e.TEXTURE_CUBE_MAP,D.__webglTexture,e.TEXTURE0+l)}let $e={[Fl]:e.REPEAT,[ka]:e.CLAMP_TO_EDGE,[Bl]:e.MIRRORED_REPEAT},on={[cn]:e.NEAREST,[Va]:e.NEAREST_MIPMAP_NEAREST,[Wr]:e.NEAREST_MIPMAP_LINEAR,[_n]:e.LINEAR,[Gl]:e.LINEAR_MIPMAP_NEAREST,[Ni]:e.LINEAR_MIPMAP_LINEAR},ke={[Yl]:e.NEVER,[Uo]:e.ALWAYS,[$l]:e.LESS,[yo]:e.LEQUAL,[Zl]:e.EQUAL,[Do]:e.GEQUAL,[Ql]:e.GREATER,[jl]:e.NOTEQUAL};function _t(g,l){let D=l.magFilter,Y=l.minFilter;if(l.type===Nn&&l.format!==Mi&&l.format!==Yn&&n.has("OES_texture_float_linear")===!1&&((D!==cn||Y!==cn&&Y!==Va)&&Fo("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),D=cn,Y=Y!==cn&&Y!==_n&&l.mipmaps.length>0?Va:cn),e.texParameteri(g,e.TEXTURE_WRAP_S,$e[l.wrapS]),e.texParameteri(g,e.TEXTURE_WRAP_T,$e[l.wrapT]),(g===e.TEXTURE_3D||g===e.TEXTURE_2D_ARRAY)&&e.texParameteri(g,e.TEXTURE_WRAP_R,$e[l.wrapR]),e.texParameteri(g,e.TEXTURE_MAG_FILTER,on[D]),e.texParameteri(g,e.TEXTURE_MIN_FILTER,on[Y]),l.compareFunction&&(e.texParameteri(g,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(g,e.TEXTURE_COMPARE_FUNC,ke[l.compareFunction])),n.has("EXT_texture_filter_anisotropic")===!0){if(l.magFilter===cn||l.minFilter!==Wr&&l.minFilter!==Ni||l.type===Nn&&n.has("OES_texture_float_linear")===!1)return;if(l.anisotropy>1||i.get(l).__currentAnisotropy){let X=n.get("EXT_texture_filter_anisotropic");e.texParameterf(g,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(l.anisotropy,a.getMaxAnisotropy())),i.get(l).__currentAnisotropy=l.anisotropy}}}function St(g,l){let D=!1;g.__webglInit===void 0&&(g.__webglInit=!0,l.addEventListener("dispose",F),y(l));let Y=l.source,X=A.get(Y);X===void 0&&(X={},A.set(Y,X));let ne=q(l);if(ne!==g.__cacheKey){X[ne]===void 0&&(X[ne]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,D=!0),X[ne].usedTimes++;let re=X[g.__cacheKey];re!==void 0&&(X[g.__cacheKey].usedTimes--,re.usedTimes===0&&H(l)),g.__cacheKey=ne,g.__webglTexture=X[ne].texture}return D}function Ze(g,l,D){return Math.floor(Math.floor(g/D)/l)}function kt(g,l,D,Y){let ne=g.updateRanges;if(ne.length===0)t.texSubImage2D(e.TEXTURE_2D,0,0,0,l.width,l.height,D,Y,l.data);else{ne.sort((ve,x)=>ve.start-x.start);let re=0;for(let ve=1;ve<ne.length;ve++){let x=ne[re],G=ne[ve],$=x.start+x.count,ee=Ze(G.start,l.width,4),le=Ze(x.start,l.width,4);G.start<=$+1&&ee===le&&Ze(G.start+G.count-1,l.width,4)===ee?x.count=Math.max(x.count,G.start+G.count-x.start):(++re,ne[re]=G)}ne.length=re+1;let V=t.getParameter(e.UNPACK_ROW_LENGTH),z=t.getParameter(e.UNPACK_SKIP_PIXELS),ie=t.getParameter(e.UNPACK_SKIP_ROWS);t.pixelStorei(e.UNPACK_ROW_LENGTH,l.width);for(let ve=0,x=ne.length;ve<x;ve++){let G=ne[ve],$=Math.floor(G.start/4),ee=Math.ceil(G.count/4),le=$%l.width,de=Math.floor($/l.width),Ie=ee,Z=1;t.pixelStorei(e.UNPACK_SKIP_PIXELS,le),t.pixelStorei(e.UNPACK_SKIP_ROWS,de),t.texSubImage2D(e.TEXTURE_2D,0,le,de,Ie,Z,D,Y,l.data)}g.clearUpdateRanges(),t.pixelStorei(e.UNPACK_ROW_LENGTH,V),t.pixelStorei(e.UNPACK_SKIP_PIXELS,z),t.pixelStorei(e.UNPACK_SKIP_ROWS,ie)}}function At(g,l,D){let Y=e.TEXTURE_2D;(l.isDataArrayTexture||l.isCompressedArrayTexture)&&(Y=e.TEXTURE_2D_ARRAY),l.isData3DTexture&&(Y=e.TEXTURE_3D);let X=St(g,l),ne=l.source;t.bindTexture(Y,g.__webglTexture,e.TEXTURE0+D);let re=i.get(ne);if(ne.version!==re.__version||X===!0){if(t.activeTexture(e.TEXTURE0+D),(typeof ImageBitmap<"u"&&l.image instanceof ImageBitmap)===!1){let Z=Tt.getPrimaries(Tt.workingColorSpace),qe=l.colorSpace===Ei?null:Tt.getPrimaries(l.colorSpace),be=l.colorSpace===Ei||Z===qe?e.NONE:e.BROWSER_DEFAULT_WEBGL;t.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,l.flipY),t.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,l.premultiplyAlpha),t.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,be)}t.pixelStorei(e.UNPACK_ALIGNMENT,l.unpackAlignment);let z=T(l.image,!1,a.maxTextureSize);z=Ne(l,z);let ie=r.convert(l.format,l.colorSpace),ve=r.convert(l.type),x=S(l.internalFormat,ie,ve,l.normalized,l.colorSpace,l.isVideoTexture);_t(Y,l);let G,$=l.mipmaps,ee=l.isVideoTexture!==!0,le=re.__version===void 0||X===!0,de=ne.dataReady,Ie=m(l,z);if(l.isDepthTexture)x=s(l.format===Yn,l.type),le&&(ee?t.texStorage2D(e.TEXTURE_2D,1,x,z.width,z.height):t.texImage2D(e.TEXTURE_2D,0,x,z.width,z.height,0,ie,ve,null));else if(l.isDataTexture)if($.length>0){ee&&le&&t.texStorage2D(e.TEXTURE_2D,Ie,x,$[0].width,$[0].height);for(let Z=0,qe=$.length;Z<qe;Z++)G=$[Z],ee?de&&t.texSubImage2D(e.TEXTURE_2D,Z,0,0,G.width,G.height,ie,ve,G.data):t.texImage2D(e.TEXTURE_2D,Z,x,G.width,G.height,0,ie,ve,G.data);l.generateMipmaps=!1}else ee?(le&&t.texStorage2D(e.TEXTURE_2D,Ie,x,z.width,z.height),de&&kt(l,z,ie,ve)):t.texImage2D(e.TEXTURE_2D,0,x,z.width,z.height,0,ie,ve,z.data);else if(l.isCompressedTexture)if(l.isCompressedArrayTexture){ee&&le&&t.texStorage3D(e.TEXTURE_2D_ARRAY,Ie,x,$[0].width,$[0].height,z.depth);for(let Z=0,qe=$.length;Z<qe;Z++)if(G=$[Z],l.format!==Kn)if(ie!==null)if(ee){if(de)if(l.layerUpdates.size>0){let be=Jo(G.width,G.height,l.format,l.type);for(let ue of l.layerUpdates){let Ke=G.data.subarray(ue*be/G.data.BYTES_PER_ELEMENT,(ue+1)*be/G.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,Z,0,0,ue,G.width,G.height,1,ie,Ke)}}else t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,Z,0,0,0,G.width,G.height,z.depth,ie,G.data)}else t.compressedTexImage3D(e.TEXTURE_2D_ARRAY,Z,x,G.width,G.height,z.depth,0,G.data,0,0);else lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ee?de&&t.texSubImage3D(e.TEXTURE_2D_ARRAY,Z,0,0,0,G.width,G.height,z.depth,ie,ve,G.data):t.texImage3D(e.TEXTURE_2D_ARRAY,Z,x,G.width,G.height,z.depth,0,ie,ve,G.data);l.layerUpdates.size>0&&l.clearLayerUpdates()}else{ee&&le&&t.texStorage2D(e.TEXTURE_2D,Ie,x,$[0].width,$[0].height);for(let Z=0,qe=$.length;Z<qe;Z++)G=$[Z],l.format!==Kn?ie!==null?ee?de&&t.compressedTexSubImage2D(e.TEXTURE_2D,Z,0,0,G.width,G.height,ie,G.data):t.compressedTexImage2D(e.TEXTURE_2D,Z,x,G.width,G.height,0,G.data):lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ee?de&&t.texSubImage2D(e.TEXTURE_2D,Z,0,0,G.width,G.height,ie,ve,G.data):t.texImage2D(e.TEXTURE_2D,Z,x,G.width,G.height,0,ie,ve,G.data)}else if(l.isDataArrayTexture)if(ee){if(le&&t.texStorage3D(e.TEXTURE_2D_ARRAY,Ie,x,z.width,z.height,z.depth),de)if(l.layerUpdates.size>0){let Z=Jo(z.width,z.height,l.format,l.type);for(let qe of l.layerUpdates){let be=z.data.subarray(qe*Z/z.data.BYTES_PER_ELEMENT,(qe+1)*Z/z.data.BYTES_PER_ELEMENT);t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,qe,z.width,z.height,1,ie,ve,be)}l.clearLayerUpdates()}else t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,z.width,z.height,z.depth,ie,ve,z.data)}else t.texImage3D(e.TEXTURE_2D_ARRAY,0,x,z.width,z.height,z.depth,0,ie,ve,z.data);else if(l.isData3DTexture)ee?(le&&t.texStorage3D(e.TEXTURE_3D,Ie,x,z.width,z.height,z.depth),de&&t.texSubImage3D(e.TEXTURE_3D,0,0,0,0,z.width,z.height,z.depth,ie,ve,z.data)):t.texImage3D(e.TEXTURE_3D,0,x,z.width,z.height,z.depth,0,ie,ve,z.data);else if(l.isFramebufferTexture){if(le)if(ee)t.texStorage2D(e.TEXTURE_2D,Ie,x,z.width,z.height);else{let Z=z.width,qe=z.height;for(let be=0;be<Ie;be++)t.texImage2D(e.TEXTURE_2D,be,x,Z,qe,0,ie,ve,null),Z>>=1,qe>>=1}}else if(l.isHTMLTexture){if(typeof e.texElementSubImage2D=="function"){let Z=e.canvas;if(Z.getAttribute("content")!=="drawable"&&Z.setAttribute("content","drawable"),z.hasAttribute("drawable")||z.setAttribute("drawable",""),z.parentNode!==Z){Z.appendChild(z),b.add(l),Z.onpaint=Ke=>{let wt=Ke.changedElements;for(let Mn of b)wt.includes(Mn.image)&&(Mn.needsUpdate=!0)},Z.requestPaint();return}let qe;try{qe=Z.getElementImageDefaultSize(z)}catch(Ke){if(Ke.name!=="InvalidStateError")throw Ke;Z.requestPaint();return}let be=Math.ceil(qe.width),ue=Math.ceil(qe.height);if(be===0||ue===0)return;(le||g.__width!==be||g.__height!==ue)&&(t.texImage2D(e.TEXTURE_2D,0,e.RGBA8,be,ue,0,e.RGBA,e.UNSIGNED_BYTE,null),g.__width=be,g.__height=ue),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,z,{width:be,height:ue}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if($.length>0){if(ee&&le){let Z=Ve($[0]);t.texStorage2D(e.TEXTURE_2D,Ie,x,Z.width,Z.height)}for(let Z=0,qe=$.length;Z<qe;Z++)G=$[Z],ee?de&&t.texSubImage2D(e.TEXTURE_2D,Z,0,0,ie,ve,G):t.texImage2D(e.TEXTURE_2D,Z,x,ie,ve,G);l.generateMipmaps=!1}else if(ee){if(le){let Z=Ve(z);t.texStorage2D(e.TEXTURE_2D,Ie,x,Z.width,Z.height)}de&&t.texSubImage2D(e.TEXTURE_2D,0,0,0,ie,ve,z)}else t.texImage2D(e.TEXTURE_2D,0,x,ie,ve,z);N(l)&&l.mipmapsAutoUpdate===!0&&L(Y),re.__version=ne.version,l.onUpdate&&l.onUpdate(l)}g.__version=l.version}function un(g,l,D){if(l.image.length!==6)return;let Y=St(g,l),X=l.source;t.bindTexture(e.TEXTURE_CUBE_MAP,g.__webglTexture,e.TEXTURE0+D);let ne=i.get(X);if(X.version!==ne.__version||Y===!0){t.activeTexture(e.TEXTURE0+D);let re=Tt.getPrimaries(Tt.workingColorSpace),V=l.colorSpace===Ei?null:Tt.getPrimaries(l.colorSpace),z=l.colorSpace===Ei||re===V?e.NONE:e.BROWSER_DEFAULT_WEBGL;t.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,l.flipY),t.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,l.premultiplyAlpha),t.pixelStorei(e.UNPACK_ALIGNMENT,l.unpackAlignment),t.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,z);let ie=l.isCompressedTexture||l.image[0].isCompressedTexture,ve=l.image[0]&&l.image[0].isDataTexture,x=[];for(let ue=0;ue<6;ue++)!ie&&!ve?x[ue]=T(l.image[ue],!0,a.maxCubemapSize):x[ue]=ve?l.image[ue].image:l.image[ue],x[ue]=Ne(l,x[ue]);let G=x[0],$=r.convert(l.format,l.colorSpace),ee=r.convert(l.type),le=S(l.internalFormat,$,ee,l.normalized,l.colorSpace),de=l.isVideoTexture!==!0,Ie=ne.__version===void 0||Y===!0,Z=X.dataReady,qe=m(l,G);_t(e.TEXTURE_CUBE_MAP,l);let be;if(l.isDepthTexture){if(le=s(l.format===Yn,l.type),Ie)if(de)t.texStorage2D(e.TEXTURE_CUBE_MAP,1,le,G.width,G.height);else for(let ue=0;ue<6;ue++)t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,le,G.width,G.height,0,$,ee,null)}else if(ie){de&&Ie&&t.texStorage2D(e.TEXTURE_CUBE_MAP,qe,le,G.width,G.height);for(let ue=0;ue<6;ue++){be=x[ue].mipmaps;for(let Ke=0;Ke<be.length;Ke++){let wt=be[Ke];l.format!==Kn?$!==null?de?Z&&t.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ke,0,0,wt.width,wt.height,$,wt.data):t.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ke,le,wt.width,wt.height,0,wt.data):lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):de?Z&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ke,0,0,wt.width,wt.height,$,ee,wt.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ke,le,wt.width,wt.height,0,$,ee,wt.data)}}}else{if(be=l.mipmaps,de&&Ie){be.length>0&&qe++;let ue=Ve(x[0]);t.texStorage2D(e.TEXTURE_CUBE_MAP,qe,le,ue.width,ue.height)}for(let ue=0;ue<6;ue++)if(ve){de?Z&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,x[ue].width,x[ue].height,$,ee,x[ue].data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,le,x[ue].width,x[ue].height,0,$,ee,x[ue].data);for(let Ke=0;Ke<be.length;Ke++){let Mn=be[Ke].image[ue].image;de?Z&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ke+1,0,0,Mn.width,Mn.height,$,ee,Mn.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ke+1,le,Mn.width,Mn.height,0,$,ee,Mn.data)}}else{de?Z&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,$,ee,x[ue]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,le,$,ee,x[ue]);for(let Ke=0;Ke<be.length;Ke++){let wt=be[Ke];de?Z&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ke+1,0,0,$,ee,wt.image[ue]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ke+1,le,$,ee,wt.image[ue])}}}N(l)&&l.mipmapsAutoUpdate===!0&&L(e.TEXTURE_CUBE_MAP),ne.__version=X.version,l.onUpdate&&l.onUpdate(l)}g.__version=l.version}function Mt(g,l,D,Y,X,ne){let re=r.convert(D.format,D.colorSpace),V=r.convert(D.type),z=S(D.internalFormat,re,V,D.normalized,D.colorSpace),ie=i.get(l),ve=i.get(D);if(ve.__renderTarget=l,!ie.__hasExternalTextures){let x=Math.max(1,l.width>>ne),G=Math.max(1,l.height>>ne);X===e.TEXTURE_3D||X===e.TEXTURE_2D_ARRAY?t.texImage3D(X,ne,z,x,G,l.depth,0,re,V,null):t.texImage2D(X,ne,z,x,G,0,re,V,null)}t.bindFramebuffer(e.FRAMEBUFFER,g),ae(l)?h.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Y,X,ve.__webglTexture,0,Et(l)):(X===e.TEXTURE_2D||X>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&X<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,Y,X,ve.__webglTexture,ne),t.bindFramebuffer(e.FRAMEBUFFER,null)}function Sn(g,l,D){if(e.bindRenderbuffer(e.RENDERBUFFER,g),l.depthBuffer){let Y=l.depthTexture,X=Y&&Y.isDepthTexture?Y.type:null,ne=s(l.stencilBuffer,X),re=l.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ae(l)?h.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Et(l),ne,l.width,l.height):D?e.renderbufferStorageMultisample(e.RENDERBUFFER,Et(l),ne,l.width,l.height):e.renderbufferStorage(e.RENDERBUFFER,ne,l.width,l.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,re,e.RENDERBUFFER,g)}else{let Y=l.textures;for(let X=0;X<Y.length;X++){let ne=Y[X],re=r.convert(ne.format,ne.colorSpace),V=r.convert(ne.type),z=S(ne.internalFormat,re,V,ne.normalized,ne.colorSpace);ae(l)?h.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Et(l),z,l.width,l.height):D?e.renderbufferStorageMultisample(e.RENDERBUFFER,Et(l),z,l.width,l.height):e.renderbufferStorage(e.RENDERBUFFER,z,l.width,l.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Vt(g,l,D){let Y=l.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(e.FRAMEBUFFER,g),!(l.depthTexture&&l.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let X=i.get(l.depthTexture);X.__renderTarget=l;let ne=Y?l.depthTexture.image[0]:l.depthTexture.image;(!X.__webglTexture||ne.width!==l.width||ne.height!==l.height)&&(ne.width=l.width,ne.height=l.height,l.depthTexture.needsUpdate=!0),Y?ge(l.depthTexture,0):_e(l.depthTexture,0);let re=X.__webglTexture,V=Et(l),z=Y?e.TEXTURE_CUBE_MAP_POSITIVE_X+D:e.TEXTURE_2D,ie=l.depthTexture.format===Yn?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(l.depthTexture.format===Mi)ae(l)?h.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ie,z,re,0,V):e.framebufferTexture2D(e.FRAMEBUFFER,ie,z,re,0);else if(l.depthTexture.format===Yn)ae(l)?h.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ie,z,re,0,V):e.framebufferTexture2D(e.FRAMEBUFFER,ie,z,re,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ln(g){let l=i.get(g),D=g.isWebGLCubeRenderTarget===!0;if(l.__boundDepthTexture!==g.depthTexture){let Y=g.depthTexture;if(l.__depthDisposeCallback&&l.__depthDisposeCallback(),Y){let X=()=>{delete l.__boundDepthTexture,delete l.__depthDisposeCallback,Y.removeEventListener("dispose",X)};Y.addEventListener("dispose",X),l.__depthDisposeCallback=X}l.__boundDepthTexture=Y}if(g.depthTexture&&!l.__autoAllocateDepthBuffer)if(D)for(let Y=0;Y<6;Y++)Vt(l.__webglFramebuffer[Y],g,Y);else g.texture.mipmaps.length>0?Vt(l.__webglFramebuffer[0],g,0):Vt(l.__webglFramebuffer,g,0);else if(D){l.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(t.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer[Y]),l.__webglDepthbuffer[Y]===void 0)l.__webglDepthbuffer[Y]=e.createRenderbuffer(),Sn(l.__webglDepthbuffer[Y],g,!1);else{let X=g.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ne=l.__webglDepthbuffer[Y];e.bindRenderbuffer(e.RENDERBUFFER,ne),e.framebufferRenderbuffer(e.FRAMEBUFFER,X,e.RENDERBUFFER,ne)}}else if(g.texture.mipmaps.length>0?t.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer[0]):t.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),l.__webglDepthbuffer===void 0)l.__webglDepthbuffer=e.createRenderbuffer(),Sn(l.__webglDepthbuffer,g,!1);else{let X=g.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ne=l.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,ne),e.framebufferRenderbuffer(e.FRAMEBUFFER,X,e.RENDERBUFFER,ne)}t.bindFramebuffer(e.FRAMEBUFFER,null)}function pn(g,l,D){let Y=i.get(g);l!==void 0&&Mt(Y.__webglFramebuffer,g,g.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),D!==void 0&&ln(g)}function hn(g){let l=g.texture,D=i.get(g),Y=i.get(l);g.addEventListener("dispose",k),y(g);let X=g.textures,ne=g.isWebGLCubeRenderTarget===!0,re=X.length>1;if(re||(Y.__webglTexture===void 0&&(Y.__webglTexture=e.createTexture()),Y.__version=l.version,o.memory.textures++),ne){D.__webglFramebuffer=[];for(let V=0;V<6;V++)if(l.mipmaps.length>0){D.__webglFramebuffer[V]=[];for(let z=0;z<l.mipmaps.length;z++)D.__webglFramebuffer[V][z]=e.createFramebuffer()}else D.__webglFramebuffer[V]=e.createFramebuffer()}else{if(l.mipmaps.length>0){D.__webglFramebuffer=[];for(let V=0;V<l.mipmaps.length;V++)D.__webglFramebuffer[V]=e.createFramebuffer()}else D.__webglFramebuffer=e.createFramebuffer();if(re)for(let V=0,z=X.length;V<z;V++){let ie=i.get(X[V]);ie.__webglTexture===void 0&&(ie.__webglTexture=e.createTexture(),o.memory.textures++)}if(g.samples>0&&ae(g)===!1){D.__webglMultisampledFramebuffer=e.createFramebuffer(),D.__webglColorRenderbuffer=[],t.bindFramebuffer(e.FRAMEBUFFER,D.__webglMultisampledFramebuffer);for(let V=0;V<X.length;V++){let z=X[V];D.__webglColorRenderbuffer[V]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,D.__webglColorRenderbuffer[V]);let ie=r.convert(z.format,z.colorSpace),ve=r.convert(z.type),x=S(z.internalFormat,ie,ve,z.normalized,z.colorSpace,g.isXRRenderTarget===!0),G=Et(g);e.renderbufferStorageMultisample(e.RENDERBUFFER,G,x,g.width,g.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+V,e.RENDERBUFFER,D.__webglColorRenderbuffer[V])}e.bindRenderbuffer(e.RENDERBUFFER,null),g.depthBuffer&&(D.__webglDepthRenderbuffer=e.createRenderbuffer(),Sn(D.__webglDepthRenderbuffer,g,!0)),t.bindFramebuffer(e.FRAMEBUFFER,null)}}if(ne){t.bindTexture(e.TEXTURE_CUBE_MAP,Y.__webglTexture),_t(e.TEXTURE_CUBE_MAP,l);for(let V=0;V<6;V++)if(l.mipmaps.length>0)for(let z=0;z<l.mipmaps.length;z++)Mt(D.__webglFramebuffer[V][z],g,l,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+V,z);else Mt(D.__webglFramebuffer[V],g,l,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+V,0);N(l)?L(e.TEXTURE_CUBE_MAP):l.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,l.mipmaps.length-1),t.unbindTexture()}else if(re){for(let V=0,z=X.length;V<z;V++){let ie=X[V],ve=i.get(ie),x=e.TEXTURE_2D;(g.isWebGL3DRenderTarget||g.isWebGLArrayRenderTarget)&&(x=g.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(x,ve.__webglTexture),_t(x,ie),Mt(D.__webglFramebuffer,g,ie,e.COLOR_ATTACHMENT0+V,x,0),N(ie)&&L(x)}t.unbindTexture()}else{let V=e.TEXTURE_2D;if((g.isWebGL3DRenderTarget||g.isWebGLArrayRenderTarget)&&(V=g.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(V,Y.__webglTexture),_t(V,l),l.mipmaps.length>0)for(let z=0;z<l.mipmaps.length;z++)Mt(D.__webglFramebuffer[z],g,l,e.COLOR_ATTACHMENT0,V,z);else Mt(D.__webglFramebuffer,g,l,e.COLOR_ATTACHMENT0,V,0);N(l)?L(V):l.mipmaps.length>0&&e.texParameteri(V,e.TEXTURE_MAX_LEVEL,l.mipmaps.length-1),t.unbindTexture()}g.depthBuffer&&ln(g)}function w(g){let l=g.textures;for(let D=0,Y=l.length;D<Y;D++){let X=l[D];if(N(X)&&X.mipmapsAutoUpdate===!0){let ne=P(g),re=i.get(X).__webglTexture;t.bindTexture(ne,re),L(ne),t.unbindTexture()}}}let mn=[];function xt(g){if(g.samples>0){if(ae(g)===!1){let l=g.textures,D=g.width,Y=g.height,X=e.COLOR_BUFFER_BIT,ne=g.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,re=i.get(g),V=l.length>1;if(V)for(let ie=0;ie<l.length;ie++)t.bindFramebuffer(e.FRAMEBUFFER,re.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ie,e.RENDERBUFFER,null),t.bindFramebuffer(e.FRAMEBUFFER,re.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ie,e.TEXTURE_2D,null,0);t.bindFramebuffer(e.READ_FRAMEBUFFER,re.__webglMultisampledFramebuffer),g.texture.mipmaps.length>0?t.bindFramebuffer(e.DRAW_FRAMEBUFFER,re.__webglFramebuffer[0]):t.bindFramebuffer(e.DRAW_FRAMEBUFFER,re.__webglFramebuffer);for(let ie=0;ie<l.length;ie++){if(g.resolveDepthBuffer&&(g.depthBuffer&&(X|=e.DEPTH_BUFFER_BIT),g.stencilBuffer&&g.resolveStencilBuffer&&(X|=e.STENCIL_BUFFER_BIT)),V){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,re.__webglColorRenderbuffer[ie]);let ve=i.get(l[ie]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,ve,0)}e.blitFramebuffer(0,0,D,Y,0,0,D,Y,X,e.NEAREST),c===!0&&(mn.length=0,mn.push(e.COLOR_ATTACHMENT0+ie),g.depthBuffer&&g.storeMultisampledDepthBuffer===!1&&mn.push(ne),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,mn))}if(t.bindFramebuffer(e.READ_FRAMEBUFFER,null),t.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),V)for(let ie=0;ie<l.length;ie++){t.bindFramebuffer(e.FRAMEBUFFER,re.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ie,e.RENDERBUFFER,re.__webglColorRenderbuffer[ie]);let ve=i.get(l[ie]).__webglTexture;t.bindFramebuffer(e.FRAMEBUFFER,re.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ie,e.TEXTURE_2D,ve,0)}t.bindFramebuffer(e.DRAW_FRAMEBUFFER,re.__webglMultisampledFramebuffer)}else if(g.depthBuffer&&g.storeMultisampledDepthBuffer===!1&&c){let l=g.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[l])}}}function Et(g){return Math.min(a.maxSamples,g.samples)}function ae(g){let l=i.get(g);return g.samples>0&&n.has("WEBGL_multisampled_render_to_texture")===!0&&l.__useRenderToTexture!==!1}function Pt(g){let l=o.render.frame;E.get(g)!==l&&(E.set(g,l),g.update())}function Ne(g,l){let D=g.colorSpace,Y=g.format,X=g.type;return g.isCompressedTexture===!0||g.isVideoTexture===!0||D!==Lo&&D!==Ei&&(Tt.getTransfer(D)===ut?(Y!==Kn||X!==En)&&lt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):vt("WebGLTextures: Unsupported texture color space:",D)),l}function Ve(g){return typeof HTMLImageElement<"u"&&g instanceof HTMLImageElement?(_.width=g.naturalWidth||g.width,_.height=g.naturalHeight||g.height):typeof VideoFrame<"u"&&g instanceof VideoFrame?(_.width=g.displayWidth,_.height=g.displayHeight):(_.width=g.width,_.height=g.height),_}this.allocateTextureUnit=st,this.resetTextureUnits=te,this.getTextureUnits=Re,this.setTextureUnits=ye,this.setTexture2D=_e,this.setTexture2DArray=Te,this.setTexture3D=Oe,this.setTextureCube=ge,this.rebindTextures=pn,this.setupRenderTarget=hn,this.updateRenderTargetMipmap=w,this.updateMultisampleRenderTarget=xt,this.setupDepthRenderbuffer=ln,this.setupFrameBufferTexture=Mt,this.useMultisampledRTT=ae,this.dispose=Q}function ym(e,n){function t(i,a=Ei){let r,o=Tt.getTransfer(a);if(i===En)return e.UNSIGNED_BYTE;if(i===qr)return e.UNSIGNED_SHORT_4_4_4_4;if(i===Kr)return e.UNSIGNED_SHORT_5_5_5_1;if(i===Vl)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===zl)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===Hl)return e.BYTE;if(i===kl)return e.SHORT;if(i===fa)return e.UNSIGNED_SHORT;if(i===Xr)return e.INT;if(i===ii)return e.UNSIGNED_INT;if(i===Nn)return e.FLOAT;if(i===In)return e.HALF_FLOAT;if(i===Wl)return e.ALPHA;if(i===Xl)return e.RGB;if(i===Kn)return e.RGBA;if(i===Mi)return e.DEPTH_COMPONENT;if(i===Yn)return e.DEPTH_STENCIL;if(i===ql)return e.RED;if(i===Yr)return e.RED_INTEGER;if(i===xi)return e.RG;if(i===$r)return e.RG_INTEGER;if(i===Zr)return e.RGBA_INTEGER;if(i===za||i===Wa||i===Xa||i===qa)if(o===ut)if(r=n.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===za)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=n.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===za)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Wa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Xa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===qa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Qr||i===jr||i===Jr||i===eo)if(r=n.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Qr)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===jr)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Jr)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===eo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===to||i===no||i===io||i===ao||i===ro||i===Ka||i===oo)if(r=n.get("WEBGL_compressed_texture_etc"),r!==null){if(i===to||i===no)return o===ut?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===io)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===ao)return r.COMPRESSED_R11_EAC;if(i===ro)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Ka)return r.COMPRESSED_RG11_EAC;if(i===oo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===so||i===lo||i===co||i===fo||i===uo||i===po||i===ho||i===mo||i===_o||i===go||i===vo||i===So||i===Mo||i===xo)if(r=n.get("WEBGL_compressed_texture_astc"),r!==null){if(i===so)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===lo)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===co)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===fo)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===uo)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===po)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ho)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===mo)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===_o)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===go)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===vo)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===So)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Mo)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===xo)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Eo||i===To||i===Ao)if(r=n.get("EXT_texture_compression_bptc"),r!==null){if(i===Eo)return o===ut?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===To)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ao)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===bo||i===Ro||i===Ya||i===Co)if(r=n.get("EXT_texture_compression_rgtc"),r!==null){if(i===bo)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Ro)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ya)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Co)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Si?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:t}}var Dm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Um=`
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

}`,cs=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(n,t){if(this.texture===null){let i=new Ko(n.texture);(n.depthNear!==t.depthNear||n.depthFar!==t.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=i}}getMesh(n){if(this.texture!==null&&this.mesh===null){let t=n.cameras[0].viewport,i=new nn({vertexShader:Dm,fragmentShader:Um,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new mt(new oi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},fs=class extends ic{constructor(n,t){super();let i=this,a=null,r=1,o=null,h="local-floor",c=1,_=null,E=null,b=null,M=null,A=null,u=null,v=typeof XRWebGLBinding<"u",p=new cs,d={},T=t.getContextAttributes(),N=null,L=null,P=[],S=[],s=new Lt,m=null,y=null,C=new Ti;C.viewport=new en;let F=new Ti;F.viewport=new en;let k=[C,F],I=new vc,W=null,Q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let _e=P[q];return _e===void 0&&(_e=new Qa,P[q]=_e),_e.getTargetRaySpace()},this.getControllerGrip=function(q){let _e=P[q];return _e===void 0&&(_e=new Qa,P[q]=_e),_e.getGripSpace()},this.getHand=function(q){let _e=P[q];return _e===void 0&&(_e=new Qa,P[q]=_e),_e.getHandSpace()};function j(q){let _e=S.indexOf(q.inputSource);if(_e===-1)return;let Te=P[_e];Te!==void 0&&(Te.update(q.inputSource,q.frame,_||o),Te.dispatchEvent({type:q.type,data:q.inputSource}))}function H(){a.removeEventListener("select",j),a.removeEventListener("selectstart",j),a.removeEventListener("selectend",j),a.removeEventListener("squeeze",j),a.removeEventListener("squeezestart",j),a.removeEventListener("squeezeend",j),a.removeEventListener("end",H),a.removeEventListener("inputsourceschange",J);for(let q=0;q<P.length;q++){let _e=S[q];_e!==null&&(S[q]=null,P[q].disconnect(_e))}W=null,Q=null,p.reset();for(let q in d)delete d[q];if(n.setRenderTarget(N),A=null,M=null,b=null,a=null,L=null,st.stop(),i.isPresenting=!1,n.setPixelRatio(m),n.setSize(s.width,s.height,!1),y!==null){let q=y.camera;q.fov=y.fov,q.zoom=y.zoom,q.updateProjectionMatrix(),y=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,i.isPresenting===!0&&lt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){h=q,i.isPresenting===!0&&lt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return _||o},this.setReferenceSpace=function(q){_=q},this.getBaseLayer=function(){return M!==null?M:A},this.getBinding=function(){return b===null&&v&&(b=new XRWebGLBinding(a,t)),b},this.getFrame=function(){return u},this.getSession=function(){return a},this.setSession=async function(q){if(a=q,a!==null){if(N=n.getRenderTarget(),a.addEventListener("select",j),a.addEventListener("selectstart",j),a.addEventListener("selectend",j),a.addEventListener("squeeze",j),a.addEventListener("squeezestart",j),a.addEventListener("squeezeend",j),a.addEventListener("end",H),a.addEventListener("inputsourceschange",J),T.xrCompatible!==!0&&await t.makeXRCompatible(),m=n.getPixelRatio(),n.getSize(s),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Te=null,Oe=null,ge=null;T.depth&&(ge=T.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Te=T.stencil?Yn:Mi,Oe=T.stencil?Si:ii);let $e={colorFormat:t.RGBA8,depthFormat:ge,scaleFactor:r};b=this.getBinding(),M=b.createProjectionLayer($e),a.updateRenderState({layers:[M]}),n.setPixelRatio(1),n.setSize(M.textureWidth,M.textureHeight,!1),L=new Tn(M.textureWidth,M.textureHeight,{format:Kn,type:En,depthTexture:new Oi(M.textureWidth,M.textureHeight,Oe,void 0,void 0,void 0,void 0,void 0,void 0,Te),stencilBuffer:T.stencil,colorSpace:n.outputColorSpace,samples:T.antialias?4:0,resolveDepthBuffer:M.ignoreDepthValues===!1,resolveStencilBuffer:M.ignoreDepthValues===!1,storeMultisampledDepthBuffer:M.ignoreDepthValues===!1,storeMultisampledStencilBuffer:M.ignoreDepthValues===!1})}else{let Te={antialias:T.antialias,alpha:!0,depth:T.depth,stencil:T.stencil,framebufferScaleFactor:r};A=new XRWebGLLayer(a,t,Te),a.updateRenderState({baseLayer:A}),n.setPixelRatio(1),n.setSize(A.framebufferWidth,A.framebufferHeight,!1),L=new Tn(A.framebufferWidth,A.framebufferHeight,{format:Kn,type:En,colorSpace:n.outputColorSpace,stencilBuffer:T.stencil,resolveDepthBuffer:A.ignoreDepthValues===!1,resolveStencilBuffer:A.ignoreDepthValues===!1,storeMultisampledDepthBuffer:A.ignoreDepthValues===!1,storeMultisampledStencilBuffer:A.ignoreDepthValues===!1})}L.isXRRenderTarget=!0,this.setFoveation(c),_=null,o=await a.requestReferenceSpace(h),st.setContext(a),st.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function J(q){for(let _e=0;_e<q.removed.length;_e++){let Te=q.removed[_e],Oe=S.indexOf(Te);Oe>=0&&(S[Oe]=null,P[Oe].disconnect(Te))}for(let _e=0;_e<q.added.length;_e++){let Te=q.added[_e],Oe=S.indexOf(Te);if(Oe===-1){for(let $e=0;$e<P.length;$e++)if($e>=S.length){S.push(Te),Oe=$e;break}else if(S[$e]===null){S[$e]=Te,Oe=$e;break}if(Oe===-1)break}let ge=P[Oe];ge&&ge.connect(Te)}}function K(q,_e){_e===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(_e.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(a===null)return;let _e=q.near,Te=q.far;p.texture!==null&&(p.depthNear>0&&(_e=p.depthNear),p.depthFar>0&&(Te=p.depthFar)),I.near=F.near=C.near=_e,I.far=F.far=C.far=Te,(W!==I.near||Q!==I.far)&&(a.updateRenderState({depthNear:I.near,depthFar:I.far}),W=I.near,Q=I.far),I.layers.mask=q.layers.mask|6,C.layers.mask=I.layers.mask&-5,F.layers.mask=I.layers.mask&-3;let Oe=q.parent,ge=I.cameras;K(I,Oe);for(let $e=0;$e<ge.length;$e++)K(ge[$e],Oe);I.projectionMatrix.copy(C.projectionMatrix),I.projectionMatrixInverse.copy(C.projectionMatrixInverse),y===null&&q.isPerspectiveCamera&&(y={camera:q,fov:q.fov,zoom:q.zoom}),te(q,I,Oe)};function te(q,_e,Te){Te===null?q.matrix.copy(_e.matrixWorld):(q.matrix.copy(Te.matrixWorld),q.matrix.invert(),q.matrix.multiply(_e.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(_e.projectionMatrix),q.projectionMatrixInverse.copy(_e.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=ac*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(M===null&&A===null))return c},this.setFoveation=function(q){c=q,M!==null&&(M.fixedFoveation=q),A!==null&&A.fixedFoveation!==void 0&&(A.fixedFoveation=q)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(I)},this.getCameraTexture=function(q){return d[q]};let Re=null;function ye(q,_e){if(E=_e.getViewerPose(_||o),u=_e,E!==null){let Te=E.views;A!==null&&(n.setRenderTargetFramebuffer(L,A.framebuffer),n.setRenderTarget(L));let Oe=!1;Te.length!==I.cameras.length&&(I.cameras.length=0,Oe=!0);for(let ke=0;ke<Te.length;ke++){let _t=Te[ke],St=null;if(A!==null)St=A.getViewport(_t);else{let kt=b.getViewSubImage(M,_t);St=kt.viewport,ke===0&&(n.setRenderTargetTextures(L,kt.colorTexture,kt.depthStencilTexture),n.setRenderTarget(L))}let Ze=k[ke];Ze===void 0&&(Ze=new Ti,Ze.layers.enable(ke),Ze.viewport=new en,k[ke]=Ze),Ze.matrix.fromArray(_t.transform.matrix),Ze.matrix.decompose(Ze.position,Ze.quaternion,Ze.scale),Ze.projectionMatrix.fromArray(_t.projectionMatrix),Ze.projectionMatrixInverse.copy(Ze.projectionMatrix).invert(),Ze.viewport.set(St.x,St.y,St.width,St.height),ke===0&&(I.matrix.copy(Ze.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Oe===!0&&I.cameras.push(Ze)}let ge=a.enabledFeatures;if(ge&&ge.includes("depth-sensing")&&a.depthUsage=="gpu-optimized"&&v){b=i.getBinding();let ke=b.getDepthInformation(Te[0]);ke&&ke.isValid&&ke.texture&&p.init(ke,a.renderState)}if(ge&&ge.includes("camera-access")&&v){n.state.unbindTexture(),b=i.getBinding();for(let ke=0;ke<Te.length;ke++){let _t=Te[ke].camera;if(_t){let St=d[_t];St||(St=new Ko,d[_t]=St);let Ze=b.getCameraImage(_t);St.sourceTexture=Ze}}}}for(let Te=0;Te<P.length;Te++){let Oe=S[Te],ge=P[Te];Oe!==null&&ge!==void 0&&ge.update(Oe,_e,_||o)}Re&&Re(q,_e),_e.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:_e}),u=null}let st=new Hc;st.setAnimationLoop(ye),this.setAnimationLoop=function(q){Re=q},this.dispose=function(){}}},Nm=new An,Zc=new je;Zc.set(-1,0,0,0,1,0,0,0,1);function Im(e,n){function t(p,d){p.matrixAutoUpdate===!0&&p.updateMatrix(),d.value.copy(p.matrix)}function i(p,d){d.color.getRGB(p.fogColor.value,jo(e)),d.isFog?(p.fogNear.value=d.near,p.fogFar.value=d.far):d.isFogExp2&&(p.fogDensity.value=d.density)}function a(p,d,T,N,L){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?r(p,d):d.isMeshLambertMaterial?(r(p,d),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(r(p,d),b(p,d)):d.isMeshPhongMaterial?(r(p,d),E(p,d),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(r(p,d),M(p,d),d.isMeshPhysicalMaterial&&A(p,d,L)):d.isMeshMatcapMaterial?(r(p,d),u(p,d)):d.isMeshDepthMaterial?r(p,d):d.isMeshDistanceMaterial?(r(p,d),v(p,d)):d.isMeshNormalMaterial?r(p,d):d.isLineBasicMaterial?(o(p,d),d.isLineDashedMaterial&&h(p,d)):d.isPointsMaterial?c(p,d,T,N):d.isSpriteMaterial?_(p,d):d.isShadowMaterial?(p.color.value.copy(d.color),p.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(p,d){p.opacity.value=d.opacity,d.color&&p.diffuse.value.copy(d.color),d.emissive&&p.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(p.map.value=d.map,t(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.bumpMap&&(p.bumpMap.value=d.bumpMap,t(d.bumpMap,p.bumpMapTransform),p.bumpScale.value=d.bumpScale,d.side===$t&&(p.bumpScale.value*=-1)),d.normalMap&&(p.normalMap.value=d.normalMap,t(d.normalMap,p.normalMapTransform),p.normalScale.value.copy(d.normalScale),d.side===$t&&p.normalScale.value.negate()),d.displacementMap&&(p.displacementMap.value=d.displacementMap,t(d.displacementMap,p.displacementMapTransform),p.displacementScale.value=d.displacementScale,p.displacementBias.value=d.displacementBias),d.emissiveMap&&(p.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,p.emissiveMapTransform)),d.specularMap&&(p.specularMap.value=d.specularMap,t(d.specularMap,p.specularMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest);let T=n.get(d),N=T.envMap,L=T.envMapRotation;N&&(p.envMap.value=N,p.envMapRotation.value.setFromMatrix4(Nm.makeRotationFromEuler(L)).transpose(),N.isCubeTexture&&N.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Zc),p.reflectivity.value=d.reflectivity,p.ior.value=d.ior,p.refractionRatio.value=d.refractionRatio),d.lightMap&&(p.lightMap.value=d.lightMap,p.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,p.lightMapTransform)),d.aoMap&&(p.aoMap.value=d.aoMap,p.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,p.aoMapTransform))}function o(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,d.map&&(p.map.value=d.map,t(d.map,p.mapTransform))}function h(p,d){p.dashSize.value=d.dashSize,p.totalSize.value=d.dashSize+d.gapSize,p.scale.value=d.scale}function c(p,d,T,N){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.size.value=d.size*T,p.scale.value=N*.5,d.map&&(p.map.value=d.map,t(d.map,p.uvTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function _(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.rotation.value=d.rotation,d.map&&(p.map.value=d.map,t(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function E(p,d){p.specular.value.copy(d.specular),p.shininess.value=Math.max(d.shininess,1e-4)}function b(p,d){d.gradientMap&&(p.gradientMap.value=d.gradientMap)}function M(p,d){p.metalness.value=d.metalness,d.metalnessMap&&(p.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,p.metalnessMapTransform)),p.roughness.value=d.roughness,d.roughnessMap&&(p.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,p.roughnessMapTransform)),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)}function A(p,d,T){p.ior.value=d.ior,d.diffuseRoughness>0&&(p.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=d.diffuseRoughnessMap,t(d.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),d.sheen>0&&(p.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),p.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(p.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,p.sheenColorMapTransform)),d.sheenRoughnessMap&&(p.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,p.sheenRoughnessMapTransform))),d.clearcoat>0&&(p.clearcoat.value=d.clearcoat,p.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(p.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,p.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(p.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===$t&&p.clearcoatNormalScale.value.negate())),d.dispersion>0&&(p.dispersion.value=d.dispersion),d.retroreflectivity>0&&(p.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(p.iridescence.value=d.iridescence,p.iridescenceIOR.value=d.iridescenceIOR,p.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(p.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,p.iridescenceMapTransform)),d.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),d.transmission>0&&(p.transmission.value=d.transmission,p.transmissionSamplerMap.value=T.texture,p.transmissionSamplerSize.value.set(T.width,T.height),d.transmissionMap&&(p.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,p.transmissionMapTransform)),p.thickness.value=d.thickness,d.thicknessMap&&(p.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=d.attenuationDistance,p.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(p.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(p.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=d.specularIntensity,p.specularColor.value.copy(d.specularColor),d.specularColorMap&&(p.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,p.specularColorMapTransform)),d.specularIntensityMap&&(p.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,p.specularIntensityMapTransform))}function u(p,d){d.matcap&&(p.matcap.value=d.matcap)}function v(p,d){let T=n.get(d).light;p.referencePosition.value.setFromMatrixPosition(T.matrixWorld),p.nearDistance.value=T.shadow.camera.near,p.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:a}}function Om(e,n,t,i){let a={},r={};function o(T,N){let L=N.program;i.uniformBlockBinding(T,L,a[T.id])}function h(T,N){let L=a[T.id];L===void 0&&(u(T),L=c(T),a[T.id]=L,T.addEventListener("dispose",p));let P=N.program;i.updateUBOMapping(T,P);let S=n.render.frame;r[T.id]!==S&&(_(T),r[T.id]=S)}function c(T){let N=e.createBuffer(),L=T.__size,P=T.usage;return e.bindBuffer(e.UNIFORM_BUFFER,N),e.bufferData(e.UNIFORM_BUFFER,L,P),e.bindBuffer(e.UNIFORM_BUFFER,null),N}function _(T){let N=a[T.id],L=T.uniforms,P=T.__cache;e.bindBuffer(e.UNIFORM_BUFFER,N);for(let S=0,s=L.length;S<s;S++){let m=L[S];if(Array.isArray(m))for(let y=0,C=m.length;y<C;y++)E(m[y],S,y,P);else E(m,S,0,P)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function E(T,N,L,P){if(M(T,N,L,P)===!0){let S=T.__offset,s=T.value;if(Array.isArray(s)){let m=0;for(let y=0;y<s.length;y++){let C=s[y],F=v(C,!0);b(C,T.__data,m),m+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else b(s,T.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,S,T.__data)}}function b(T,N,L){typeof T=="number"||typeof T=="boolean"?N[L]=T:T.isMatrix3?(N[L]=T.elements[0],N[L+1]=T.elements[1],N[L+2]=T.elements[2],N[L+3]=0,N[L+4]=T.elements[3],N[L+5]=T.elements[4],N[L+6]=T.elements[5],N[L+7]=0,N[L+8]=T.elements[6],N[L+9]=T.elements[7],N[L+10]=T.elements[8],N[L+11]=0):ArrayBuffer.isView(T)?N.set(T.subarray(0,N.length-L),L):T.toArray(N,L)}function M(T,N,L,P){let S=T.value,s=N+"_"+L;if(Array.isArray(S)){P[s]===void 0&&(P[s]=[]);let m=P[s],y=!1;for(let C=0;C<S.length;C++)A(S[C],m,C)===!0&&(y=!0);return y}return A(S,P,s)}function A(T,N,L){if(N[L]===void 0)return typeof T=="number"||typeof T=="boolean"?N[L]=T:ArrayBuffer.isView(T)?N[L]=T.slice():N[L]=T.clone(),!0;{let P=N[L];if(typeof T=="number"||typeof T=="boolean"){if(P!==T)return N[L]=T,!0}else{if(ArrayBuffer.isView(T))return!0;if(P.equals(T)===!1)return P.copy(T),!0}}return!1}function u(T){let N=T.uniforms,L=0,P=16;for(let s=0,m=N.length;s<m;s++){let y=Array.isArray(N[s])?N[s]:[N[s]];for(let C=0,F=y.length;C<F;C++){let k=y[C],I=Array.isArray(k.value)?k.value:[k.value],W=Array.isArray(N[s])||Array.isArray(k.value),Q=L;for(let H=0,J=I.length;H<J;H++){let K=I[H],te=v(K,W),Re=L%P,ye=Re%te.boundary,st=Re+ye;L+=ye,st!==0&&P-st<te.storage&&(L+=P-st),H===0&&(Q=L),L+=te.storage}let j=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new j((L-Q)/Float32Array.BYTES_PER_ELEMENT),k.__offset=Q}}let S=L%P;return S>0&&(L+=P-S),T.__size=L,T.__cache={},this}function v(T,N){let L={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(L.boundary=4,L.storage=4):T.isVector2?(L.boundary=8,L.storage=8):T.isVector3||T.isColor?(L.boundary=16,L.storage=12):T.isVector4?(L.boundary=16,L.storage=16):T.isMatrix3?(L.boundary=16,L.storage=48):T.isMatrix4?(L.boundary=16,L.storage=64):T.isTexture?lt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(T)?(L.boundary=16,L.storage=T.byteLength):lt("WebGLRenderer: Unsupported uniform value type.",T),N===!0&&(L.boundary=16,L.storage=Math.ceil(L.storage/16)*16),L}function p(T){let N=T.target;N.removeEventListener("dispose",p),e.deleteBuffer(a[N.id]),delete a[N.id],delete r[N.id]}function d(){for(let T in a)e.deleteBuffer(a[T]);a={},r={}}return{bind:o,update:h,dispose:d}}var Fm=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Bn=null;function Bm(){return Bn===null&&(Bn=new dc(Fm,16,16,xi,In),Bn.name="DFG_LUT",Bn.minFilter=_n,Bn.magFilter=_n,Bn.wrapS=ka,Bn.wrapT=ka,Bn.generateMipmaps=!1,Bn.needsUpdate=!0),Bn}var sr=class{constructor(n={}){let{canvas:t=ec(),context:i=null,depth:a=!0,stencil:r=!1,alpha:o=!1,antialias:h=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:_=!1,powerPreference:E="default",failIfMajorPerformanceCaveat:b=!1,reversedDepthBuffer:M=!1,outputBufferType:A=En}=n;this.isWebGLRenderer=!0;let u;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=i.getContextAttributes().alpha}else u=o;let v=A,p=new Set([Zr,$r,Yr]),d=new Set([En,ii,fa,Si,qr,Kr]),T=new Uint32Array(4),N=new Int32Array(4),L={textures:[],min:[],max:[],resolution:[],intensity:[]},P=null,S=null,s=[],m=[],y=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Un,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,F=!1,k=null,I=null,W=null,Q=null;this._outputColorSpace=$a;let j=0,H=0,J=null,K=-1,te=null,Re=new en,ye=new en,st=null,q=new Ue(0),_e=0,Te=t.width,Oe=t.height,ge=1,$e=null,on=null,ke=new en(0,0,Te,Oe),_t=new en(0,0,Te,Oe),St=!1,Ze=new Vo,kt=new uc,At=!1,un=!1,Mt=new An,Sn=new et,Vt=new en,ln={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},pn=!1;function hn(){return J===null?ge:1}let w=i;function mn(f,R){return t.getContext(f,R)}let xt,Et,ae,Pt,Ne,Ve,g,l,D,Y,X,ne,re,V,z,ie,ve,x,G,$,ee,le,de;try{let f={alpha:!0,depth:a,stencil:r,antialias:h,premultipliedAlpha:c,preserveDrawingBuffer:_,powerPreference:E,failIfMajorPerformanceCaveat:b};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",qe,!1),t.addEventListener("webglcontextrestored",be,!1),t.addEventListener("webglcontextcreationerror",ue,!1),w===null){let R="webgl2";if(w=mn(R,f),w===null)throw mn(R)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ie()}catch(f){throw t.removeEventListener("webglcontextlost",qe,!1),t.removeEventListener("webglcontextrestored",be,!1),t.removeEventListener("webglcontextcreationerror",ue,!1),vt("WebGLRenderer: "+f.message),f}function Ie(){xt=new $p(w),xt.init(),ee=new ym(w,xt),Et=new Bp(w,xt,n,ee),ae=new Lm(w,xt),Et.reversedDepthBuffer&&M&&ae.buffers.depth.setReversed(!0),I=w.createFramebuffer(),W=w.createFramebuffer(),Q=w.createFramebuffer(),Pt=new jp(w),Ne=new mm,Ve=new Pm(w,xt,ae,Ne,Et,ee,Pt),g=new Yp(C),l=new Qf(w),le=new Op(w,l),D=new Zp(w,l,Pt,le),Y=new eh(w,D,l,le,Pt),x=new Jp(w,Et,Ve),z=new Gp(Ne),X=new hm(C,g,xt,Et,le,z),ne=new Im(C,Ne),re=new gm,V=new Tm(xt),ve=new Ip(C,g,ae,Y,u,c),ie=new wm(C,Y,Et),de=new Om(w,Pt,Et,ae),G=new Fp(w,xt,Pt),$=new Qp(w,xt,Pt),Pt.programs=X.programs,C.capabilities=Et,C.extensions=xt,C.properties=Ne,C.renderLists=re,C.shadowMap=ie,C.state=ae,C.info=Pt}v!==En&&(y=new nh(v,t.width,t.height,h,a,r));let Z=new fs(C,w);this.xr=Z,this.getContext=function(){return w},this.getContextAttributes=function(){return w.getContextAttributes()},this.forceContextLoss=function(){let f=xt.get("WEBGL_lose_context");f&&f.loseContext()},this.forceContextRestore=function(){let f=xt.get("WEBGL_lose_context");f&&f.restoreContext()},this.getPixelRatio=function(){return ge},this.setPixelRatio=function(f){f===void 0||f===ge||(ge=f,this.setSize(Te,Oe,!1))},this.getSize=function(f){return f.set(Te,Oe)},this.setSize=function(f,R,B=!0){if(Z.isPresenting){lt("WebGLRenderer: Can't change size while VR device is presenting.");return}Te=f,Oe=R,t.width=Math.floor(f*ge),t.height=Math.floor(R*ge),B===!0&&(t.style.width=f+"px",t.style.height=R+"px"),y!==null&&y.setSize(t.width,t.height),this.setViewport(0,0,f,R)},this.getDrawingBufferSize=function(f){return f.set(Te*ge,Oe*ge).floor()},this.setDrawingBufferSize=function(f,R,B){Te=f,Oe=R,ge=B,t.width=Math.floor(f*B),t.height=Math.floor(R*B),y!==null&&y.setSize(t.width,t.height),this.setViewport(0,0,f,R)},this.setEffects=function(f){if(v===En){vt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(f){for(let R=0;R<f.length;R++)if(f[R].isOutputPass===!0){lt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}y.setEffects(f||[])},this.getCurrentViewport=function(f){return f.copy(Re)},this.getViewport=function(f){return f.copy(ke)},this.setViewport=function(f,R,B,U){f.isVector4?ke.set(f.x,f.y,f.z,f.w):ke.set(f,R,B,U),ae.viewport(Re.copy(ke).multiplyScalar(hn()).round())},this.getScissor=function(f){return f.copy(_t)},this.setScissor=function(f,R,B,U){f.isVector4?_t.set(f.x,f.y,f.z,f.w):_t.set(f,R,B,U),ae.scissor(ye.copy(_t).multiplyScalar(hn()).round())},this.getScissorTest=function(){return St},this.setScissorTest=function(f){ae.setScissorTest(St=f)},this.setOpaqueSort=function(f){$e=f},this.setTransparentSort=function(f){on=f},this.getClearColor=function(f){return f.copy(ve.getClearColor())},this.setClearColor=function(){ve.setClearColor(...arguments)},this.getClearAlpha=function(){return ve.getClearAlpha()},this.setClearAlpha=function(){ve.setClearAlpha(...arguments)},this.clear=function(f=!0,R=!0,B=!0){let U=0;if(f){let O=!1;if(J!==null){let oe=J.texture.format;O=p.has(oe)}if(O){let oe=J.texture.type,Me=d.has(oe),se=ve.getClearColor(),he=ve.getClearAlpha(),De=se.r,Fe=se.g,Qe=se.b;Me?(T[0]=De,T[1]=Fe,T[2]=Qe,T[3]=he,w.clearBufferuiv(w.COLOR,0,T)):(N[0]=De,N[1]=Fe,N[2]=Qe,N[3]=he,w.clearBufferiv(w.COLOR,0,N))}else U|=w.COLOR_BUFFER_BIT}R&&(U|=w.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),B&&(U|=w.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U!==0&&w.clear(U)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(f){f.setRenderer(this),k=f},this.dispose=function(){t.removeEventListener("webglcontextlost",qe,!1),t.removeEventListener("webglcontextrestored",be,!1),t.removeEventListener("webglcontextcreationerror",ue,!1),y!==null&&y.dispose(),ve.dispose(),re.dispose(),V.dispose(),Ve.dispose(),Ne.dispose(),g.dispose(),Y.dispose(),D.dispose(),le.dispose(),de.dispose(),X.dispose(),Z.dispose(),Z.removeEventListener("sessionstart",Ks),Z.removeEventListener("sessionend",Ys),pi.stop()};function qe(f){f.preventDefault(),Oo("WebGLRenderer: Context Lost."),F=!0}function be(){Oo("WebGLRenderer: Context Restored."),F=!1;let f=Pt.autoReset,R=ie.enabled,B=ie.autoUpdate,U=ie.needsUpdate,O=ie.type;Ie(),Pt.autoReset=f,ie.enabled=R,ie.autoUpdate=B,ie.needsUpdate=U,ie.type=O}function ue(f){vt("WebGLRenderer: A WebGL context could not be created. Reason: ",f.statusMessage)}function Ke(f){let R=f.target;R.removeEventListener("dispose",Ke),wt(R)}function wt(f){Mn(f),Ne.remove(f)}function Mn(f){let R=Ne.get(f).programs;R!==void 0&&(R.forEach(function(B){X.releaseProgram(B)}),(f.isShaderMaterial||f.isNodeMaterial)&&X.releaseShaderCache(f))}this.renderBufferDirect=function(f,R,B,U,O,oe){R===null&&(R=ln);let Me=O.isMesh&&O.matrixWorld.determinantAffine()<0,se=Kf(f,R,B,U,O);ae.setMaterial(U,Me);let he=B.index,De=1;if(U.wireframe===!0){if(he=D.getWireframeAttribute(B),he===void 0)return;De=2}let Fe=B.drawRange,Qe=B.attributes.position,Ae=Fe.start*De,Ye=(Fe.start+Fe.count)*De;oe!==null&&(Ae=Math.max(Ae,oe.start*De),Ye=Math.min(Ye,(oe.start+oe.count)*De)),he!==null?(Ae=Math.max(Ae,0),Ye=Math.min(Ye,he.count)):Qe!=null&&(Ae=Math.max(Ae,0),Ye=Math.min(Ye,Qe.count));let bt=Ye-Ae;if(bt<0||bt===1/0)return;le.setup(O,U,se,B,he);let ht,dt=G;if(he!==null&&(ht=l.get(he),dt=$,dt.setIndex(ht)),O.isMesh)U.wireframe===!0?(ae.setLineWidth(U.wireframeLinewidth*hn()),dt.setMode(w.LINES)):dt.setMode(w.TRIANGLES);else if(O.isLine){let Kt=U.linewidth;Kt===void 0&&(Kt=1),ae.setLineWidth(Kt*hn()),O.isLineSegments?dt.setMode(w.LINES):O.isLineLoop?dt.setMode(w.LINE_LOOP):dt.setMode(w.LINE_STRIP)}else O.isPoints?dt.setMode(w.POINTS):O.isSprite&&dt.setMode(w.TRIANGLES);if(O.isBatchedMesh)if(xt.get("WEBGL_multi_draw"))dt.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{let Kt=O._multiDrawStarts,xe=O._multiDrawCounts,Jt=O._multiDrawCount,rt=he?l.get(he).bytesPerElement:1,hi=Ne.get(U).currentProgram.getUniforms();for(let Yt=0;Yt<Jt;Yt++)hi.setValue(w,"_gl_DrawID",Yt),dt.render(Kt[Yt]/rt,xe[Yt])}else if(O.isInstancedMesh)dt.renderInstances(Ae,bt,O.count);else if(B.isInstancedBufferGeometry){let Kt=B._maxInstanceCount!==void 0?B._maxInstanceCount:1/0,xe=Math.min(B.instanceCount,Kt);dt.renderInstances(Ae,bt,xe)}else dt.render(Ae,bt)};function qs(f,R,B,U){k!==null&&f.isNodeMaterial&&k.setObject(U,f),At===!0&&z.setState(f,B,!1),f.transparent===!0&&f.side===Zt&&f.forceSinglePass===!1?(f.side=$t,f.needsUpdate=!0,ra(f,R,U),f.side=ti,f.needsUpdate=!0,ra(f,R,U),f.side=Zt):ra(f,R,U)}this.compile=function(f,R,B=null){B===null&&(B=f),k!==null&&k.renderStart(f,R,B),S=V.get(B),S.init(R),m.push(S),B.traverseVisible(function(O){O.isLight&&O.layers.test(R.layers)&&(S.pushLight(O),O.castShadow&&S.pushShadow(O))}),f!==B&&f.traverseVisible(function(O){O.isLight&&O.layers.test(R.layers)&&(S.pushLight(O),O.castShadow&&S.pushShadow(O))}),S.setupLights(),k!==null&&k.updateLights(S.state.lightsArray),un=this.localClippingEnabled,At=z.init(this.clippingPlanes,un),At===!0&&z.setGlobalState(this.clippingPlanes,R),k!==null&&ie.render(S.state.shadowsArray,B,R);let U=new Set;return f.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;let oe=O.material;if(oe)if(Array.isArray(oe))for(let Me=0;Me<oe.length;Me++){let se=oe[Me];qs(se,B,R,O),U.add(se)}else qs(oe,B,R,O),U.add(oe)}),S=m.pop(),k!==null&&k.renderEnd(),U},this.compileAsync=function(f,R,B=null){let U=this.compile(f,R,B);return new Promise(O=>{function oe(){if(U.forEach(function(Me){let he=Ne.get(Me).currentProgram;(he===void 0||he.isReady())&&U.delete(Me)}),U.size===0){O(f);return}setTimeout(oe,10)}xt.get("KHR_parallel_shader_compile")!==null?oe():setTimeout(oe,10)})};let yr=null;function Xf(f){yr&&yr(f)}function Ks(){pi.stop()}function Ys(){pi.start()}let pi=new Hc;pi.setAnimationLoop(Xf),typeof self<"u"&&pi.setContext(self),this.setAnimationLoop=function(f){yr=f,Z.setAnimationLoop(f),f===null?pi.stop():pi.start()},Z.addEventListener("sessionstart",Ks),Z.addEventListener("sessionend",Ys),this.render=function(f,R){if(R!==void 0&&R.isCamera!==!0){vt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;k!==null&&k.renderStart(f,R);let B=Z.enabled===!0&&Z.isPresenting===!0,U=y!==null&&(J===null||B)&&y.begin(C,J);if(f.matrixWorldAutoUpdate===!0&&f.updateMatrixWorld(),R.parent===null&&R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),Z.enabled===!0&&Z.isPresenting===!0&&(y===null||y.isCompositing()===!1)&&(Z.cameraAutoUpdate===!0&&Z.updateCamera(R),R=Z.getCamera()),f.isScene===!0&&f.onBeforeRender(C,f,R,J),S=V.get(f,m.length),S.init(R),S.state.textureUnits=Ve.getTextureUnits(),m.push(S),Mt.multiplyMatrices(R.projectionMatrix,R.matrixWorldInverse),R.isArrayCamera?kt.setFromArrayCamera(R):Ze.setFromProjectionMatrix(Mt,Io,R.reversedDepth),un=this.localClippingEnabled,At=z.init(this.clippingPlanes,un),P=re.get(f,s.length),P.init(),s.push(P),this.info.render.frame++,Z.enabled===!0&&Z.isPresenting===!0){let Me=C.xr.getDepthSensingMesh();Me!==null&&Dr(Me,R,-1/0,C.sortObjects)}Dr(f,R,0,C.sortObjects),P.finish(),k!==null&&k.updateLights(S.state.lightsArray),C.sortObjects===!0&&P.sort($e,on),pn=Z.enabled===!1||Z.isPresenting===!1||Z.hasDepthSensing()===!1,pn&&ve.addToRenderList(P,f),this.info.autoReset===!0&&this.info.reset(),At===!0&&z.beginShadows();let O=S.state.shadowsArray;if(ie.render(O,f,R),At===!0&&z.endShadows(),(U&&y.hasRenderPass())===!1){let Me=P.opaque,se=P.transmissive;if(S.setupLights(),R.isArrayCamera){let he=R.cameras;if(se.length>0)for(let De=0,Fe=he.length;De<Fe;De++){let Qe=he[De];Zs(Me,se,f,Qe)}pn&&ve.render(f);for(let De=0,Fe=he.length;De<Fe;De++){let Qe=he[De];$s(P,f,Qe,Qe.viewport)}}else se.length>0&&Zs(Me,se,f,R),pn&&ve.render(f),$s(P,f,R)}J!==null&&H===0&&(Ve.updateMultisampleRenderTarget(J),Ve.updateRenderTargetMipmap(J)),U&&y.end(C),f.isScene===!0&&f.onAfterRender(C,f,R),le.resetDefaultState(),K=-1,te=null,m.pop(),m.length>0?(S=m[m.length-1],Ve.setTextureUnits(S.state.textureUnits),At===!0&&z.setGlobalState(C.clippingPlanes,S.state.camera)):S=null,s.pop(),s.length>0?P=s[s.length-1]:P=null,k!==null&&k.renderEnd()};function Dr(f,R,B,U){if(f.visible===!1)return;if(f.layers.test(R.layers)){if(f.isGroup)B=f.renderOrder;else if(f.isLOD)f.autoUpdate===!0&&f.update(R);else if(f.isLight)S.pushLight(f),f.castShadow&&S.pushShadow(f);else if(f.isSprite){let Me=R.isArrayCamera?kt:Ze;if(!f.frustumCulled||f.intersectsFrustum(Me)){U&&Vt.setFromMatrixPosition(f.matrixWorld).applyMatrix4(Mt);let se=Y.update(f),he=f.material;he.visible&&P.push(f,se,he,B,Vt.z,null,R)}}else if(f.isMesh||f.isLine||f.isPoints){let Me=R.isArrayCamera?kt:Ze;if(!f.frustumCulled||f.intersectsFrustum(Me)){let se=Y.update(f),he=f.material;if(U&&(f.boundingSphere!==void 0?(f.boundingSphere===null&&f.computeBoundingSphere(),Vt.copy(f.boundingSphere.center)):(se.boundingSphere===null&&se.computeBoundingSphere(),Vt.copy(se.boundingSphere.center)),Vt.applyMatrix4(f.matrixWorld).applyMatrix4(Mt)),Array.isArray(he)){let De=se.groups;for(let Fe=0,Qe=De.length;Fe<Qe;Fe++){let Ae=De[Fe],Ye=he[Ae.materialIndex];Ye&&Ye.visible&&P.push(f,se,Ye,B,Vt.z,Ae,R)}}else he.visible&&P.push(f,se,he,B,Vt.z,null,R)}}}let oe=f.children;for(let Me=0,se=oe.length;Me<se;Me++)Dr(oe[Me],R,B,U)}function $s(f,R,B,U){let{opaque:O,transmissive:oe,transparent:Me}=f;S.setupLightsView(B),At===!0&&z.setGlobalState(C.clippingPlanes,B),U&&ae.viewport(Re.copy(U)),O.length>0&&Ga(O,R,B),oe.length>0&&Ga(oe,R,B),Me.length>0&&Ga(Me,R,B),ae.buffers.depth.setTest(!0),ae.buffers.depth.setMask(!0),ae.buffers.color.setMask(!0),ae.setPolygonOffset(!1)}function Zs(f,R,B,U){if((B.isScene===!0?B.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[U.id]===void 0){let Ae=xt.has("EXT_color_buffer_half_float")||xt.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[U.id]=new Tn(1,1,{generateMipmaps:!0,type:Ae?In:En,minFilter:Ni,samples:Math.max(4,Et.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Tt.workingColorSpace})}let oe=S.state.transmissionRenderTarget[U.id],Me=U.viewport||Re;oe.setSize(Me.z*C.transmissionResolutionScale,Me.w*C.transmissionResolutionScale);let se=C.getRenderTarget(),he=C.getActiveCubeFace(),De=C.getActiveMipmapLevel();C.setRenderTarget(oe),C.getClearColor(q),_e=C.getClearAlpha(),_e<1&&C.setClearColor(16777215,.5),C.clear(),pn&&ve.render(B);let Fe=C.toneMapping;C.toneMapping=Un;let Qe=U.viewport;if(U.viewport!==void 0&&(U.viewport=void 0),S.setupLightsView(U),At===!0&&z.setGlobalState(C.clippingPlanes,U),Ga(f,B,U),Ve.updateMultisampleRenderTarget(oe),Ve.updateRenderTargetMipmap(oe),xt.has("WEBGL_multisampled_render_to_texture")===!1){let Ae=!1;for(let Ye=0,bt=R.length;Ye<bt;Ye++){let ht=R[Ye],{object:dt,geometry:Kt,material:xe,group:Jt}=ht;if(xe.side===Zt&&dt.layers.test(U.layers)){let rt=xe.side;xe.side=$t,xe.needsUpdate=!0,Qs(dt,B,U,Kt,xe,Jt),xe.side=rt,xe.needsUpdate=!0,Ae=!0}}Ae===!0&&(Ve.updateMultisampleRenderTarget(oe),Ve.updateRenderTargetMipmap(oe))}C.setRenderTarget(se,he,De),C.setClearColor(q,_e),Qe!==void 0&&(U.viewport=Qe),C.toneMapping=Fe}function Ga(f,R,B){let U=R.isScene===!0?R.overrideMaterial:null;for(let O=0,oe=f.length;O<oe;O++){let Me=f[O],{object:se,geometry:he,group:De}=Me,Fe=Me.material;Fe.allowOverride===!0&&U!==null&&(Fe=U),se.layers.test(B.layers)&&Qs(se,R,B,he,Fe,De)}}function Qs(f,R,B,U,O,oe){k!==null&&O.isNodeMaterial&&k.setObject(f,O),f.onBeforeRender(C,R,B,U,O,oe),f.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,f.matrixWorld),f.normalMatrix.getNormalMatrix(f.modelViewMatrix),O.onBeforeRender(C,R,B,U,f,oe),O.transparent===!0&&O.side===Zt&&O.forceSinglePass===!1?(O.side=$t,O.needsUpdate=!0,C.renderBufferDirect(B,R,U,O,f,oe),O.side=ti,O.needsUpdate=!0,C.renderBufferDirect(B,R,U,O,f,oe),O.side=Zt):C.renderBufferDirect(B,R,U,O,f,oe),f.onAfterRender(C,R,B,U,O,oe)}function js(f){let R=0;for(let B of f)B.texture!==null&&R++;return R}function ra(f,R,B){R.isScene!==!0&&(R=ln);let U=Ne.get(f),O=S.state.lights,oe=S.state.shadowsArray,Me=O.state.version,se=X.getParameters(f,O.state,oe,R,B,S.state.lightProbeGridArray),he=X.getProgramCacheKey(se),De=U.programs;U.environment=f.isMeshStandardMaterial||f.isMeshLambertMaterial||f.isMeshPhongMaterial?R.environment:null,U.fog=R.fog;let Fe=f.isMeshStandardMaterial||f.isMeshLambertMaterial&&!f.envMap||f.isMeshPhongMaterial&&!f.envMap;U.envMap=g.get(f.envMap||U.environment,Fe),U.envMapRotation=U.environment!==null&&f.envMap===null?R.environmentRotation:f.envMapRotation,De===void 0&&(f.addEventListener("dispose",Ke),De=new Map,U.programs=De,U.programVariants=new Map);let Qe=De.get(he);if(Qe!==void 0){if(U.currentProgram===Qe&&U.lightsStateVersion===Me)return el(f,se),Qe}else se.uniforms=X.getUniforms(f),k!==null&&f.isNodeMaterial&&k.build(f,B,se),f.onBeforeCompile(se,C),Qe=X.acquireProgram(se,he),De.set(he,Qe),U.uniforms=se.uniforms;let Ae=U.uniforms;return(!f.isShaderMaterial&&!f.isRawShaderMaterial||f.clipping===!0)&&(Ae.clippingPlanes=z.uniform),el(f,se),U.needsLights=$f(f),U.lightsStateVersion=Me,U.needsLights&&(Ae.ambientLightColor.value=O.state.ambient,Ae.sunLights.value=O.state.sun,Ae.sunLightShadows.value=O.state.sunShadow,Ae.directionalLights.value=O.state.directional,Ae.directionalLightShadows.value=O.state.directionalShadow,Ae.spotLights.value=O.state.spot,Ae.spotLightShadows.value=O.state.spotShadow,Ae.rectAreaLights.value=O.state.rectArea,Ae.ltc_1.value=O.state.rectAreaLTC1,Ae.ltc_2.value=O.state.rectAreaLTC2,Ae.pointLights.value=O.state.point,Ae.pointLightShadows.value=O.state.pointShadow,Ae.hemisphereLights.value=O.state.hemi,Ae.sunShadowMatrix.value=O.state.sunShadowMatrix,Ae.sunShadowCascade.value=O.state.sunShadowCascade,Ae.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Ae.spotLightMatrix.value=O.state.spotLightMatrix,Ae.spotLightMap.value=O.state.spotLightMap,Ae.pointShadowMatrix.value=O.state.pointShadowMatrix),U.numLightProbeGrids=js(S.state.lightProbeGridArray),U.currentProgram=Qe,U.uniformsList=null,Qe}function qf(f,R,B,U,O){let oe=Ne.get(f),Me=oe.currentProgram.id+","+U+","+O,se=oe.programVariants.get(Me);return se===void 0?(se=ra(f,R,B),oe.programVariants.set(Me,se)):(oe.currentProgram=se,oe.uniformsList=null,oe.outputColorSpace=U,oe.toneMapping=O),se}function Js(f){if(f.uniformsList===null){let R=f.currentProgram.getUniforms();f.uniformsList=Bi.seqWithValue(R.seq,f.uniforms)}return f.uniformsList}function el(f,R){let B=Ne.get(f);B.outputColorSpace=R.outputColorSpace,B.batching=R.batching,B.batchingColor=R.batchingColor,B.instancing=R.instancing,B.instancingColor=R.instancingColor,B.instancingMorph=R.instancingMorph,B.skinning=R.skinning,B.morphTargets=R.morphTargets,B.morphNormals=R.morphNormals,B.morphColors=R.morphColors,B.morphTargetsCount=R.morphTargetsCount,B.numClippingPlanes=R.numClippingPlanes,B.numIntersection=R.numClipIntersection,B.vertexAlphas=R.vertexAlphas,B.vertexTangents=R.vertexTangents,B.toneMapping=R.toneMapping}function Kf(f,R,B,U,O){R.isScene!==!0&&(R=ln),Ve.resetTextureUnits();let oe=R.fog,Me=U.isMeshStandardMaterial||U.isMeshLambertMaterial||U.isMeshPhongMaterial?R.environment:null,se=J===null?C.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:Tt.workingColorSpace,he=U.isMeshStandardMaterial||U.isMeshLambertMaterial&&!U.envMap||U.isMeshPhongMaterial&&!U.envMap,De=g.get(U.envMap||Me,he),Fe=U.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,Qe=!!B.attributes.tangent&&(!!U.normalMap||U.anisotropy>0),Ae=!!B.morphAttributes.position,Ye=!!B.morphAttributes.normal,bt=!!B.morphAttributes.color,ht=Un;U.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(ht=C.toneMapping);let dt=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,Kt=dt!==void 0?dt.length:0,xe=Ne.get(U),Jt=S.state.lights;if(At===!0&&(un===!0||f!==te)){let gt=f===te&&U.id===K;z.setState(U,f,gt)}let rt=!1,hi=!1;U.version===xe.__version?xe.needsLights&&xe.lightsStateVersion!==Jt.state.version||O.isBatchedMesh&&xe.batching===!1||!O.isBatchedMesh&&xe.batching===!0||O.isBatchedMesh&&xe.batchingColor===!0&&O._colorsTexture===null||O.isBatchedMesh&&xe.batchingColor===!1&&O._colorsTexture!==null||O.isInstancedMesh&&xe.instancing===!1||!O.isInstancedMesh&&xe.instancing===!0||O.isSkinnedMesh&&xe.skinning===!1||!O.isSkinnedMesh&&xe.skinning===!0||O.isInstancedMesh&&xe.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&xe.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&xe.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&xe.instancingMorph===!1&&O.morphTexture!==null||xe.envMap!==De||U.fog===!0&&xe.fog!==oe||xe.numClippingPlanes!==void 0&&(xe.numClippingPlanes!==z.numPlanes||xe.numIntersection!==z.numIntersection)||xe.vertexAlphas!==Fe||xe.vertexTangents!==Qe||xe.morphTargets!==Ae||xe.morphNormals!==Ye||xe.morphColors!==bt||xe.morphTargetsCount!==Kt||xe.numLightProbeGrids!==js(S.state.lightProbeGridArray)?rt=!0:(xe.outputColorSpace!==se||xe.toneMapping!==ht)&&(hi=!0):(rt=!0,xe.__version=U.version);let Yt=xe.currentProgram;(rt===!0||hi===!0)&&(Yt=hi===!0?qf(U,R,O,se,ht):ra(U,R,O),k&&U.isNodeMaterial&&k.onUpdateProgram(U,Yt,xe));let Ha=!1,ei=!1,mi=!1,nt=Yt.getUniforms(),Bt=xe.uniforms;if(ae.useProgram(Yt.program)&&(Ha=!0,ei=!0,mi=!0),U.id!==K&&(K=U.id,ei=!0),Ha||te!==f){ae.buffers.depth.getReversed()&&f.reversedDepth!==!0&&(f._reversedDepth=!0,f.updateProjectionMatrix()),nt.setValue(w,"projectionMatrix",f.projectionMatrix),nt.setValue(w,"viewMatrix",f.matrixWorldInverse);let yt=nt.map.cameraPosition;yt!==void 0&&yt.setValue(w,Sn.setFromMatrixPosition(f.matrixWorld)),Et.logarithmicDepthBuffer&&nt.setValue(w,"logDepthBufFC",2/(Math.log(f.far+1)/Math.LN2)),(U.isMeshPhongMaterial||U.isMeshToonMaterial||U.isMeshLambertMaterial||U.isMeshBasicMaterial||U.isMeshStandardMaterial||U.isShaderMaterial)&&nt.setValue(w,"isOrthographic",f.isOrthographicCamera===!0),te!==f&&(te=f,ei=!0,mi=!0)}if(xe.needsLights&&(Jt.state.sunShadowMap.length>0&&nt.setValue(w,"sunShadowMap",Jt.state.sunShadowMap,Ve),Jt.state.directionalShadowMap.length>0&&nt.setValue(w,"directionalShadowMap",Jt.state.directionalShadowMap,Ve),Jt.state.spotShadowMap.length>0&&nt.setValue(w,"spotShadowMap",Jt.state.spotShadowMap,Ve),Jt.state.pointShadowMap.length>0&&nt.setValue(w,"pointShadowMap",Jt.state.pointShadowMap,Ve)),O.isSkinnedMesh){nt.setOptional(w,O,"bindMatrix"),nt.setOptional(w,O,"bindMatrixInverse");let gt=O.skeleton;gt&&(gt.boneTexture===null&&gt.computeBoneTexture(),nt.setValue(w,"boneTexture",gt.boneTexture,Ve))}O.isBatchedMesh&&(nt.setOptional(w,O,"batchingTexture"),nt.setValue(w,"batchingTexture",O._matricesTexture,Ve),nt.setOptional(w,O,"batchingIdTexture"),nt.setValue(w,"batchingIdTexture",O._indirectTexture,Ve),nt.setOptional(w,O,"batchingColorTexture"),O._colorsTexture!==null&&nt.setValue(w,"batchingColorTexture",O._colorsTexture,Ve));let xn=B.morphAttributes;if((xn.position!==void 0||xn.normal!==void 0||xn.color!==void 0)&&x.update(O,B,Yt),(ei||xe.receiveShadow!==O.receiveShadow)&&(xe.receiveShadow=O.receiveShadow,nt.setValue(w,"receiveShadow",O.receiveShadow)),(U.isMeshStandardMaterial||U.isMeshLambertMaterial||U.isMeshPhongMaterial)&&U.envMap===null&&R.environment!==null&&(Bt.envMapIntensity.value=R.environmentIntensity),Bt.dfgLUT!==void 0&&(Bt.dfgLUT.value=Bm()),ei){if(nt.setValue(w,"toneMappingExposure",C.toneMappingExposure),xe.needsLights&&Yf(Bt,mi),oe&&U.fog===!0&&ne.refreshFogUniforms(Bt,oe),ne.refreshMaterialUniforms(Bt,U,ge,Oe,S.state.transmissionRenderTarget[f.id]),xe.needsLights&&xe.numLightProbeGrids>0){let gt=L,yt=0;for(let Dn of S.state.lightProbeGridArray)Dn.texture!==null&&(gt.textures[yt]=Dn.texture,gt.min[yt]=Dn.boundingBox.min,gt.max[yt]=Dn.boundingBox.max,gt.resolution[yt]=Dn.resolution,gt.intensity[yt]=Dn.intensity,yt++);for(let Dn in gt)gt[Dn].length=yt;Bt.probesSH.value=gt.textures,Bt.probesMin.value=gt.min,Bt.probesMax.value=gt.max,Bt.probesResolution.value=gt.resolution,Bt.probesIntensity.value=gt.intensity}Bi.upload(w,Js(xe),Bt,Ve)}if(U.isShaderMaterial&&U.uniformsNeedUpdate===!0&&(Bi.upload(w,Js(xe),Bt,Ve),U.uniformsNeedUpdate=!1),U.isSpriteMaterial&&nt.setValue(w,"center",O.center),nt.setValue(w,"modelViewMatrix",O.modelViewMatrix),nt.setValue(w,"normalMatrix",O.normalMatrix),nt.setValue(w,"modelMatrix",O.matrixWorld),U.uniformsGroups!==void 0){let gt=U.uniformsGroups;for(let yt=0,Dn=gt.length;yt<Dn;yt++){let nl=gt[yt];de.update(nl,Yt),de.bind(nl,Yt)}}return Yt}function Yf(f,R){f.ambientLightColor.needsUpdate=R,f.sunLights.needsUpdate=R,f.sunLightShadows.needsUpdate=R,f.directionalLights.needsUpdate=R,f.directionalLightShadows.needsUpdate=R,f.pointLights.needsUpdate=R,f.pointLightShadows.needsUpdate=R,f.spotLights.needsUpdate=R,f.spotLightShadows.needsUpdate=R,f.rectAreaLights.needsUpdate=R,f.hemisphereLights.needsUpdate=R}function $f(f){return f.isMeshLambertMaterial||f.isMeshToonMaterial||f.isMeshPhongMaterial||f.isMeshStandardMaterial||f.isShadowMaterial||f.isShaderMaterial&&f.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return J},this.setRenderTargetTextures=function(f,R,B){let U=Ne.get(f);U.__autoAllocateDepthBuffer=f.resolveDepthBuffer===!1,U.__autoAllocateDepthBuffer===!1&&(U.__useRenderToTexture=!1),Ne.get(f.texture).__webglTexture=R,Ne.get(f.depthTexture).__webglTexture=U.__autoAllocateDepthBuffer?void 0:B,U.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(f,R){let B=Ne.get(f);B.__webglFramebuffer=R,B.__useDefaultFramebuffer=R===void 0},this.setRenderTarget=function(f,R=0,B=0){J=f,j=R,H=B;let U=null,O=!1,oe=!1;if(f){let se=Ne.get(f);if(se.__useDefaultFramebuffer!==void 0){ae.bindFramebuffer(w.FRAMEBUFFER,se.__webglFramebuffer),Re.copy(f.viewport),ye.copy(f.scissor),st=f.scissorTest,ae.viewport(Re),ae.scissor(ye),ae.setScissorTest(st),K=-1;return}else if(se.__webglFramebuffer===void 0)Ve.setupRenderTarget(f);else if(se.__hasExternalTextures)Ve.rebindTextures(f,Ne.get(f.texture).__webglTexture,Ne.get(f.depthTexture).__webglTexture);else if(f.depthBuffer){let Fe=f.depthTexture;if(se.__boundDepthTexture!==Fe){if(Fe!==null&&Ne.has(Fe)&&(f.width!==Fe.image.width||f.height!==Fe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ve.setupDepthRenderbuffer(f)}}let he=f.texture;(he.isData3DTexture||he.isDataArrayTexture||he.isCompressedArrayTexture)&&(oe=!0);let De=Ne.get(f).__webglFramebuffer;f.isWebGLCubeRenderTarget?(Array.isArray(De[R])?U=De[R][B]:U=De[R],O=!0):f.samples>0&&Ve.useMultisampledRTT(f)===!1?U=Ne.get(f).__webglMultisampledFramebuffer:Array.isArray(De)?U=De[B]:U=De,Re.copy(f.viewport),ye.copy(f.scissor),st=f.scissorTest}else Re.copy(ke).multiplyScalar(ge).round(),ye.copy(_t).multiplyScalar(ge).round(),st=St;if(B!==0&&(U=I),ae.bindFramebuffer(w.FRAMEBUFFER,U)&&ae.drawBuffers(f,U),ae.viewport(Re),ae.scissor(ye),ae.setScissorTest(st),O){let se=Ne.get(f.texture);w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_CUBE_MAP_POSITIVE_X+R,se.__webglTexture,B)}else if(oe){let se=R;for(let he=0;he<f.textures.length;he++){let De=Ne.get(f.textures[he]);w.framebufferTextureLayer(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0+he,De.__webglTexture,B,se)}}else if(f!==null&&B!==0){let se=Ne.get(f.texture);w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,se.__webglTexture,B)}K=-1};function tl(f){let R=Ne.get(f);return(R.__readFormat!==f.format||R.__readType!==f.type)&&(R.__readFormat=f.format,R.__readType=f.type,R.__formatReadable=Et.textureFormatReadable(f.format),R.__typeReadable=Et.textureTypeReadable(f.type)),R}this.readRenderTargetPixels=function(f,R,B,U,O,oe,Me,se=0){if(!(f&&f.isWebGLRenderTarget)){vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let he=Ne.get(f).__webglFramebuffer;if(f.isWebGLCubeRenderTarget&&Me!==void 0&&(he=he[Me]),Array.isArray(he)&&(he=he[0]),he){let De=ae.getBoundFramebuffer(w.READ_FRAMEBUFFER);ae.bindFramebuffer(w.READ_FRAMEBUFFER,he);try{let Fe=f.textures[se],Qe=Fe.format,Ae=Fe.type;f.textures.length>1&&w.readBuffer(w.COLOR_ATTACHMENT0+se);let Ye=tl(Fe);if(Ye.__formatReadable===!1){vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ye.__typeReadable===!1){vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}R>=0&&R<=f.width-U&&B>=0&&B<=f.height-O&&w.readPixels(R,B,U,O,ee.convert(Qe),ee.convert(Ae),oe)}finally{ae.bindFramebuffer(w.READ_FRAMEBUFFER,De)}}},this.readRenderTargetPixelsAsync=async function(f,R,B,U,O,oe,Me,se=0){if(!(f&&f.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let he=Ne.get(f).__webglFramebuffer;if(f.isWebGLCubeRenderTarget&&Me!==void 0&&(he=he[Me]),Array.isArray(he)&&(he=he[0]),he)if(R>=0&&R<=f.width-U&&B>=0&&B<=f.height-O){let De=ae.getBoundFramebuffer(w.READ_FRAMEBUFFER);ae.bindFramebuffer(w.READ_FRAMEBUFFER,he);let Fe=f.textures[se],Qe=Fe.format,Ae=Fe.type;f.textures.length>1&&w.readBuffer(w.COLOR_ATTACHMENT0+se);let Ye=tl(Fe);if(Ye.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ye.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let bt=w.createBuffer();w.bindBuffer(w.PIXEL_PACK_BUFFER,bt),w.bufferData(w.PIXEL_PACK_BUFFER,oe.byteLength,w.STREAM_READ),w.readPixels(R,B,U,O,ee.convert(Qe),ee.convert(Ae),0),w.bindBuffer(w.PIXEL_PACK_BUFFER,null),ae.bindFramebuffer(w.READ_FRAMEBUFFER,De);let ht=w.fenceSync(w.SYNC_GPU_COMMANDS_COMPLETE,0);return w.flush(),await tc(w,ht,4),w.bindBuffer(w.PIXEL_PACK_BUFFER,bt),w.getBufferSubData(w.PIXEL_PACK_BUFFER,0,oe),w.bindBuffer(w.PIXEL_PACK_BUFFER,null),w.deleteBuffer(bt),w.deleteSync(ht),oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(f,R=null,B=0){let U=Math.pow(2,-B),O=Math.floor(f.image.width*U),oe=Math.floor(f.image.height*U),Me=R!==null?R.x:0,se=R!==null?R.y:0;Ve.setTexture2D(f,0),ae.activeTexture(w.TEXTURE0),w.copyTexSubImage2D(w.TEXTURE_2D,B,0,0,Me,se,O,oe),ae.unbindTexture()},this.copyTextureToTexture=function(f,R,B=null,U=null,O=0,oe=0){let Me,se,he,De,Fe,Qe,Ae,Ye,bt,ht=f.isCompressedTexture?f.mipmaps[oe]:f.image;if(B!==null)Me=B.max.x-B.min.x,se=B.max.y-B.min.y,he=B.isBox3?B.max.z-B.min.z:1,De=B.min.x,Fe=B.min.y,Qe=B.isBox3?B.min.z:0;else{let nt=Math.pow(2,-O);Me=Math.floor(f.width*nt),se=Math.floor(f.height*nt),f.isDataArrayTexture?he=ht.depth:f.isData3DTexture?he=Math.floor(ht.depth*nt):he=1,De=0,Fe=0,Qe=0}U!==null?(Ae=U.x,Ye=U.y,bt=U.z):(Ae=0,Ye=0,bt=0);let dt=ee.convert(R.format),Kt=ee.convert(R.type),xe;R.isData3DTexture?(Ve.setTexture3D(R,0),xe=w.TEXTURE_3D):R.isDataArrayTexture||R.isCompressedArrayTexture?(Ve.setTexture2DArray(R,0),xe=w.TEXTURE_2D_ARRAY):(Ve.setTexture2D(R,0),xe=w.TEXTURE_2D),ae.activeTexture(w.TEXTURE0),ae.pixelStorei(w.UNPACK_FLIP_Y_WEBGL,R.flipY),ae.pixelStorei(w.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),ae.pixelStorei(w.UNPACK_ALIGNMENT,R.unpackAlignment);let Jt=ae.getParameter(w.UNPACK_ROW_LENGTH),rt=ae.getParameter(w.UNPACK_IMAGE_HEIGHT),hi=ae.getParameter(w.UNPACK_SKIP_PIXELS),Yt=ae.getParameter(w.UNPACK_SKIP_ROWS),Ha=ae.getParameter(w.UNPACK_SKIP_IMAGES);ae.pixelStorei(w.UNPACK_ROW_LENGTH,ht.width),ae.pixelStorei(w.UNPACK_IMAGE_HEIGHT,ht.height),ae.pixelStorei(w.UNPACK_SKIP_PIXELS,De),ae.pixelStorei(w.UNPACK_SKIP_ROWS,Fe),ae.pixelStorei(w.UNPACK_SKIP_IMAGES,Qe);let ei=f.isDataArrayTexture||f.isData3DTexture,mi=R.isDataArrayTexture||R.isData3DTexture;if(f.isDepthTexture){let nt=Ne.get(f),Bt=Ne.get(R),xn=Ne.get(nt.__renderTarget),gt=Ne.get(Bt.__renderTarget);ae.bindFramebuffer(w.READ_FRAMEBUFFER,xn.__webglFramebuffer),ae.bindFramebuffer(w.DRAW_FRAMEBUFFER,gt.__webglFramebuffer);for(let yt=0;yt<he;yt++)ei&&(w.framebufferTextureLayer(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,Ne.get(f).__webglTexture,O,Qe+yt),w.framebufferTextureLayer(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,Ne.get(R).__webglTexture,oe,bt+yt)),w.blitFramebuffer(De,Fe,De+Me,Fe+se,Ae,Ye,Ae+Me,Ye+se,w.DEPTH_BUFFER_BIT,w.NEAREST);ae.bindFramebuffer(w.READ_FRAMEBUFFER,null),ae.bindFramebuffer(w.DRAW_FRAMEBUFFER,null)}else if(O!==0||f.isRenderTargetTexture||Ne.has(f)){let nt=Ne.get(f),Bt=Ne.get(R);ae.bindFramebuffer(w.READ_FRAMEBUFFER,W),ae.bindFramebuffer(w.DRAW_FRAMEBUFFER,Q);for(let xn=0;xn<he;xn++)ei?w.framebufferTextureLayer(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,nt.__webglTexture,O,Qe+xn):w.framebufferTexture2D(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,nt.__webglTexture,O),mi?w.framebufferTextureLayer(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,Bt.__webglTexture,oe,bt+xn):w.framebufferTexture2D(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,Bt.__webglTexture,oe),O!==0?w.blitFramebuffer(De,Fe,De+Me,Fe+se,Ae,Ye,Ae+Me,Ye+se,w.COLOR_BUFFER_BIT,w.NEAREST):mi?w.copyTexSubImage3D(xe,oe,Ae,Ye,bt+xn,De,Fe,Me,se):w.copyTexSubImage2D(xe,oe,Ae,Ye,De,Fe,Me,se);ae.bindFramebuffer(w.READ_FRAMEBUFFER,null),ae.bindFramebuffer(w.DRAW_FRAMEBUFFER,null)}else mi?f.isDataTexture||f.isData3DTexture?w.texSubImage3D(xe,oe,Ae,Ye,bt,Me,se,he,dt,Kt,ht.data):R.isCompressedArrayTexture?w.compressedTexSubImage3D(xe,oe,Ae,Ye,bt,ht.width,ht.height,he,dt,ht.data):w.texSubImage3D(xe,oe,Ae,Ye,bt,Me,se,he,dt,Kt,ht):f.isDataTexture?w.texSubImage2D(w.TEXTURE_2D,oe,Ae,Ye,Me,se,dt,Kt,ht.data):f.isCompressedTexture?w.compressedTexSubImage2D(w.TEXTURE_2D,oe,Ae,Ye,ht.width,ht.height,dt,ht.data):w.texSubImage2D(w.TEXTURE_2D,oe,Ae,Ye,Me,se,dt,Kt,ht);ae.pixelStorei(w.UNPACK_ROW_LENGTH,Jt),ae.pixelStorei(w.UNPACK_IMAGE_HEIGHT,rt),ae.pixelStorei(w.UNPACK_SKIP_PIXELS,hi),ae.pixelStorei(w.UNPACK_SKIP_ROWS,Yt),ae.pixelStorei(w.UNPACK_SKIP_IMAGES,Ha),oe===0&&R.generateMipmaps===!0&&R.mipmapsAutoUpdate===!0&&w.generateMipmap(xe),ae.unbindTexture()},this.initRenderTarget=function(f){Ne.get(f).__webglFramebuffer===void 0&&Ve.setupRenderTarget(f)},this.initTexture=function(f){f.isCubeTexture?Ve.setTextureCube(f,0):f.isData3DTexture?Ve.setTexture3D(f,0):f.isDataArrayTexture||f.isCompressedArrayTexture?Ve.setTexture2DArray(f,0):Ve.setTexture2D(f,0),ae.unbindTexture()},this.resetState=function(){j=0,H=0,J=null,ae.reset(),le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Io}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(n){this._outputColorSpace=n;let t=this.getContext();t.drawingBufferColorSpace=Tt._getDrawingBufferColorSpace(n),t.unpackColorSpace=Tt._getUnpackColorSpace()}};var ce=e=>document.getElementById(e),Gt=typeof ytgame<"u"?ytgame:null,Gn=!!Gt?.IN_PLAYABLES_ENV,it=(e,n=0,t=1)=>Math.min(t,Math.max(n,e)),rn=(e,n,t)=>e+(n-e)*t,Qt=(e,n)=>1-Math.exp(-e*n),Ht=(e,n)=>e+Math.random()*(n-e),mr=e=>e[Math.random()*e.length|0],hs=(e,n,t)=>{let i=it((t-e)/(n-e));return i*i*(3-2*i)},Jc=e=>{e=(e*7919+13)%2147483646+1;for(let n=0;n<3;n++)e=e*16807%2147483647;return()=>(e=e*16807%2147483647)/2147483647},jt=e=>e<1e4?String(Math.floor(e)):e<1e6?(e/1e3).toFixed(e<1e5?1:0)+"K":e<1e9?(e/1e6).toFixed(1)+"M":(e/1e9).toFixed(1)+"B",pr=[],Hn=(e,n)=>{let t={f:e,t:n/1e3};return pr.push(t),t};var Gm=e=>{for(let n of[...pr])if((n.t-=e)<=0){let t=pr.indexOf(n);t>=0&&(pr.splice(t,1),n.f())}},an={paused:!1,quality:1,dpr:1},Ai,xa=0,ps=0,dr=.016,ds=0,us=1.5,Qc=!1,ur=0,Ma=!1,bi=(e,n=0,t=1e12)=>Number.isFinite(e)&&e>=0?Math.min(t,Math.floor(e)):n,Hm=e=>e&&typeof e=="object"&&!Array.isArray(e)?e:{};function si(){if(!Ma)return;let e=JSON.stringify(Ai.save);try{Gn?Gt.game.saveData(e)?.catch?.(()=>Gt.health?.logWarning?.()):localStorage.setItem(Ai.key,e)}catch{}}var ef=e=>{if(Gn)try{Gt.engagement.sendScore({value:Math.floor(e)})?.catch?.(()=>{})}catch{}},tf=async()=>{if(Gn&&Gt.ads?.requestInterstitialAd)try{await Gt.ads.requestInterstitialAd()}catch{}},nf=()=>!!(Gn&&Gt.ads?.requestRewardedAd),af=async e=>{try{return await Gt.ads.requestRewardedAd(e)===!0}catch{return!1}};function hr(){let e=innerWidth,n=innerHeight;!e||!n||(an.dpr=Math.min(devicePixelRatio||1,2)*an.quality,Ai.resize(e,n,an.dpr))}function rf(e){xa=requestAnimationFrame(rf);let n=(e-ps)/1e3;ps=e,n>0&&n<.2&&(dr+=(n-dr)*.03,ur+=((n>.026?1:0)-ur)*.02,us-=n,ur>.7&&us<0&&!Qc&&(ds&&dr>ds*.93?(an.quality=Math.min(1,an.quality+.15),Qc=!0,hr()):an.quality>.6&&(ds=dr,an.quality-=.15,us=2.5,ur=0,Ai.slower?.(an.quality),hr()))),of(Math.min(.05,Math.max(.001,n))),Ai.draw()}var of=e=>{Gm(e),Ai.step(e)},jc=()=>{xa||(ps=performance.now(),xa=requestAnimationFrame(rf))};async function sf(e){Ai=e;let n="",t=e.audio;if(Gt)try{Gt.system.onPause(()=>{an.paused=!0,document.body.classList.add("paused"),cancelAnimationFrame(xa),xa=0,t.hold(!0),e.release?.(),Gn&&si()}),Gt.system.onResume(()=>{an.paused=!1,document.body.classList.remove("paused"),t.hold(!1),(Ma||!Gn)&&jc()}),Gn&&(t.enable(Gt.system.isAudioEnabled()),Gt.system.onAudioEnabledChange(a=>t.enable(a)))}catch{}addEventListener("resize",hr),addEventListener("error",()=>{Gn&&Gt.health?.logError?.()}),addEventListener("contextmenu",a=>a.preventDefault()),hr(),Gt?.game?.firstFrameReady?.();for(let a=0;a<3&&!Ma;a++)try{n=Gn?await Gt.game.loadData():localStorage.getItem(e.key)||"",Ma=!0}catch{Gn?(Gt.health?.logWarning?.(),await new Promise(r=>setTimeout(r,300))):Ma=!0}let i=null;try{i=JSON.parse(n)}catch{}e.save=e.clean(Hm(i)),e.font&&await document.fonts?.load("20px "+e.font).catch(()=>{}),await e.start(e.save),an.paused||(of(.016),e.draw(),jc()),Gt?.game?.gameReady?.()}var xs={};Zf(xs,{PENTA:()=>gs,_node:()=>Vm,beat:()=>Ms,bell:()=>Xi,boom:()=>vs,click:()=>Ri,coin:()=>ba,ctx:()=>km,drone:()=>Wm,enable:()=>Km,gate:()=>Wi,hiss:()=>wn,hold:()=>Ym,music:()=>Ss,note:()=>ci,pop:()=>Ra,sad:()=>Xm,slide:()=>Wt,time:()=>zm,tone:()=>li,unlock:()=>zi,whoosh:()=>qm,win:()=>Aa,wood:()=>gr});var He,Zn,Ta,_r,cf,ff=!0,ms=!1,_s=Math.random,lf={},gs=[0,2,4,7,9,12,14,16,19,21,24,26,28,31,33,36],km=()=>He,Vm=()=>({ac:He,mon:cf}),zm=()=>He?He.currentTime:0;function zi(){if(He){He.state==="suspended"&&!ms&&He.resume();return}let e=window.AudioContext||window.webkitAudioContext;if(!e)return;He=new e;let n=He.sampleRate;Zn=He.createGain(),Zn.gain.value=ff?.6:0;let t=He.createDynamicsCompressor();t.threshold.value=-24,t.ratio.value=4,t.knee.value=18,t.attack.value=.005;let i=He.createBiquadFilter();i.type="highshelf",i.frequency.value=5e3,i.gain.value=-6;let a=cf=He.createGain();a.gain.value=.42,Zn.connect(i).connect(t).connect(a).connect(He.destination);let r=He.createBuffer(2,n*1.3,n);for(let c=0;c<2;c++){let _=r.getChannelData(c),E=0;for(let b=0;b<_.length;b++)E+=(_s()*2-1-E)*.45,_[b]=E*Math.pow(1-b/_.length,3.2)}let o=He.createConvolver();o.buffer=r,Ta=He.createGain(),Ta.gain.value=.45,Ta.connect(o).connect(Zn),_r=He.createBuffer(1,n*2,n);let h=_r.getChannelData(0);for(let c=0;c<h.length;c++)h[c]=_s()*2-1;ms&&He.suspend()}var Wi=(e,n)=>{let t=performance.now();return t-(lf[e]||0)<n?!1:(lf[e]=t,!0)};function Wt(e,n,t,i=.12,a="sine",r=0,o=1,h=0){if(!He)return;let c=He.createOscillator(),_=He.createGain(),E=He.currentTime+r;c.type=a,c.frequency.setValueAtTime(Math.max(20,e),E),c.frequency.exponentialRampToValueAtTime(Math.max(20,n),E+t),_.gain.setValueAtTime(0,E),_.gain.linearRampToValueAtTime(i,E+Math.min(.012,t*.2)),_.gain.exponentialRampToValueAtTime(1e-4,E+t);let b=c;if(h){let M=He.createBiquadFilter();M.type="lowpass",M.frequency.value=h,c.connect(M),b=M}b.connect(_),_.connect(Zn),o&&_.connect(Ta),c.start(E),c.stop(E+t+.02)}var li=(e,n=0,t=.22,i=.12,a="sine",r=1)=>Wt(e,e,t,i,a,n,r);function wn(e,n,t,i=.1,a="bandpass",r=1,o=0,h=0){if(!He)return;let c=He.createBufferSource(),_=He.createBiquadFilter(),E=He.createGain(),b=He.currentTime+o;c.buffer=_r,c.loop=!0,_.type=a,_.Q.value=r,_.frequency.setValueAtTime(e,b),_.frequency.exponentialRampToValueAtTime(n,b+t),E.gain.setValueAtTime(0,b),E.gain.linearRampToValueAtTime(i,b+Math.min(.01,t*.15)),E.gain.exponentialRampToValueAtTime(1e-4,b+t),c.connect(_).connect(E).connect(Zn),h&&E.connect(Ta),c.start(b,_s()*1.5),c.stop(b+t+.02)}function Wm(e,n="bandpass",t=1,i="noise"){if(!He)return()=>{};let a=i==="noise"?He.createBufferSource():He.createOscillator(),r=He.createBiquadFilter(),o=He.createGain();return i==="noise"?(a.buffer=_r,a.loop=!0):(a.type=i,a.frequency.value=e),r.type=i==="noise"?n:"lowpass",r.frequency.value=i==="noise"?e:900,r.Q.value=t,o.gain.value=0,a.connect(r).connect(o).connect(Zn),a.start(),(h,c)=>{o.gain.setTargetAtTime(h,He.currentTime,.05),c&&(i==="noise"?r:a).frequency.setTargetAtTime(c,He.currentTime,.05)}}var Xi=(e,n=0,t=.1)=>{li(e,n,.9,t),li(e*2,n,.5,t*.16),li(e*2.76,n,.25,t*.07)},gr=(e,n=0,t=.1)=>{li(e,n,.28,t),li(e*4,n,.07,t*.22,"sine",0)},ci=(e,n=392)=>n*2**(gs[Math.min(gs.length-1,Math.max(0,e))]/12),Ri=()=>{gr(520,0,.07)},Aa=()=>[0,2,3,5,7,8].forEach((e,n)=>Xi(ci(e),n*.1,.085)),Xm=()=>[4,2,1,0].forEach((e,n)=>gr(ci(e,262),n*.14,.1)),ba=()=>{Wi("coin",45)&&(li(1320,0,.09,.05),li(1760,.05,.2,.05))};function Ra(e=0,n=1){if(!He||!Wi("pop",22))return;let t=ci(e%14,330);Wt(t*.7,t*1.9,.06,.15*n),wn(2600,900,.03,.05*n,"bandpass",1.5)}function vs(e=1){wn(1800,120,.7,.42*e,"lowpass",.6,0,1),Wt(130,38,.4,.4*e)}var qm=(e=.12)=>wn(500,2200,.28,e,"bandpass",1.2),Cn=null,Vi=0,Ea=0;function Ss(e){Cn=e,Ea=0,Vi=0}function Ms(){if(!He||!Cn||He.state!=="running")return;let e=30/Cn.bpm;for(Vi<He.currentTime-.3&&(Vi=He.currentTime+.05);Vi<He.currentTime+.14;){let n=Cn.chords[(Ea>>3)%Cn.chords.length],t=Ea%8,i=Math.max(0,Vi-He.currentTime),a=Cn.v??.03;(t===0||t===5)&&Wt(Cn.root/2*2**(n[0]/12),Cn.root/2*2**(n[0]/12),.42,a*1.9,"triangle",i,0,500);let r=Cn.pat??[0,-1,1,2,-1,1,2,-1];r[t]>=0&&gr(Cn.root*2**(n[r[t]%n.length]/12)*((Ea>>3)%2&&t>4?2:1),i,a),Cn.hat!==0&&t%2&&wn(7e3,6e3,.03,a*.35,"highpass",.7,i),Vi+=e,Ea++}}function Km(e){ff=e,Zn&&Zn.gain.setTargetAtTime(e?.6:0,He.currentTime,.02)}function Ym(e){ms=e,He&&(e?He.suspend():He.resume())}var Qn=(e=0,n=0,t=0)=>new et(e,n,t),Ca=.0024,Es=`if(projectionMatrix[3][3]<.5)mvPosition.y-=mvPosition.z*mvPosition.z*${Ca};`;function df(){ze.project_vertex=ze.project_vertex.replace("gl_Position =",Es+`
gl_Position =`),fn.sprite.vertexShader=fn.sprite.vertexShader.replace("gl_Position =",Es+`
gl_Position =`)}function uf(e,n={}){let t=new sr({canvas:e,antialias:!0,powerPreference:"high-performance"});return t.toneMapping=sa,t.toneMappingExposure=n.exposure??1.05,t.shadowMap.enabled=!0,t.shadowMap.type=_i,t}function vr(e,n,t=.8){let i=new Ii,a=(o,h,c,_,E,b,M,A)=>{let u=new mt(new $n(b,M,A),new On({color:new Ue(o).multiplyScalar(h),side:Zt}));u.position.set(c,_,E),i.add(u)};a("#a9c0d8",.8,0,6,0,30,14,30),a("#d8c3b0",.6,0,-1.2,0,29,.2,29),a("#ffffff",7,0,11,0,5,.1,16),a("#fff4e2",5,11,5,3,.1,4,9),a("#e8f4ff",4.4,-11,5,-3,.1,4,9);let r=new Gi(e);n.environment=r.fromScene(i,.015).texture,n.environmentIntensity=t,r.dispose()}function pf(e,n={}){let t=new _a(n.color??"#fff1dc",n.k??2.4),i=n.r??16;return t.castShadow=!0,t.shadow.mapSize.set(n.map??1024,n.map??1024),Object.assign(t.shadow.camera,{left:-i,right:i,top:i,bottom:-i,near:1,far:n.far??60}),t.shadow.camera.updateProjectionMatrix(),t.shadow.normalBias=n.bias??.05,t.shadow.radius=4,e.add(t,t.target),t}function hf(e){let n={a:{value:new Ue},b:{value:new Ue},h:{value:.5},st:{value:0},asp:{value:1}},t=new mt(new oi(2,2),new nn({depthTest:!1,depthWrite:!1,uniforms:n,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,1.,1.);}",fragmentShader:`uniform vec3 a,b;uniform float h,st,asp;varying vec2 v;float H(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}void main(){vec3 c=mix(b,a,smoothstep(h,1.05,v.y));if(st>0.){vec2 p=v*vec2(asp,1.)*26.;vec2 i=floor(p);float r=H(i);vec2 q=fract(p)-.5-(vec2(H(i+3.),H(i+7.))-.5)*.6;c+=st*step(.72,r)*smoothstep(.09*r,.0,length(q));}gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`}));return t.frustumCulled=!1,t.renderOrder=-10,e.add(t),n}function mf(e,n=500,t=!0){let i=new Float32Array(n*3),a=new Float32Array(n*3),r=new Float32Array(n),o=[...Array(n)].map(()=>({v:Qn(),l:0,L:1,g:9,s:0})),h=new sn,c={px:{value:1}},_=new Ue,E=0;for(let[M,A,u]of[["position",i,3],["color",a,3],["sz",r,1]])h.setAttribute(M,new bn(A,u));let b=new zo(h,new nn({transparent:!0,depthWrite:!1,uniforms:c,vertexShader:`attribute float sz;attribute vec3 color;varying vec3 c;uniform float px;void main(){c=color;vec4 mvPosition=modelViewMatrix*vec4(position,1.);${t?Es:""}gl_Position=projectionMatrix*mvPosition;gl_PointSize=sz*px/-mvPosition.z;}`,fragmentShader:`varying vec3 c;void main(){vec2 p=gl_PointCoord-.5;float d=length(p);if(d>.5)discard;gl_FragColor=vec4(c+smoothstep(.22,.0,length(p+vec2(.12,.12)))*.35,.95*smoothstep(.5,.4,d));
#include <colorspace_fragment>
}`}));return b.frustumCulled=!1,b.renderOrder=5,e.add(b),{u:c,m:b,add(M,A,u,v,p,d,T,N,L,P=9){let S=E=(E+1)%n,s=o[S];i.set([M,A,u],S*3),_.set(T),a.set([_.r,_.g,_.b],S*3),s.v.set(v,p,d),s.l=s.L=L,s.g=P,s.s=N},burst(M,A,u=12,v=4,p=.22,d=.6,T=9){for(let N=0;N<u;N++){let L=Math.random()*6.283,P=Math.random()*.9+.1,S=v*(.4+Math.random()*.6);this.add(M.x,M.y,M.z,Math.cos(L)*P*S,S*(.3+Math.random()*.7),Math.sin(L)*P*S,Array.isArray(A)?A[N%A.length]:A,p*(.5+Math.random()*.7),d*(.6+Math.random()*.6),T)}},step(M,A=-1e9){for(let u=0;u<n;u++){let v=o[u];if(v.l<=0){r[u]=0;continue}v.l-=M,v.v.y-=v.g*M,i[u*3]+=v.v.x*M,i[u*3+1]+=v.v.y*M,i[u*3+2]+=v.v.z*M,i[u*3+1]<A&&v.v.y<0&&(i[u*3+1]=A,v.v.y*=-.3,v.v.x*=.7,v.v.z*=.7),r[u]=v.s*Math.min(1,v.l/v.L*2.5)}for(let u in h.attributes)h.attributes[u].needsUpdate=!0},resize(M,A,u){c.px.value=M*A/(2*Math.tan(u*Math.PI/360))}}}var qi={};function _f(e,n={}){let t=e+JSON.stringify(n);if(qi[t])return qi[t];let i=document.createElement("canvas"),a=i.getContext("2d"),r=`${n.px??84}px ${n.font??"Lilita One"}, sans-serif`;a.font=r;let o=Math.ceil(a.measureText(e).width)+56,h=(n.px??84)+40;i.width=o,i.height=h,n.pill&&(a.fillStyle=n.pill,a.beginPath(),a.roundRect(4,4,o-8,h-8,h/2-4),a.fill()),a.font=r,a.textAlign="center",a.textBaseline="middle",a.lineJoin="round",n.line!==0&&(a.lineWidth=n.lw??14,a.strokeStyle=n.line??"#2b1238",a.strokeText(e,o/2,h/2+4)),a.fillStyle=n.fill??"#fff",a.fillText(e,o/2,h/2+4);let c=new Xo(i);return c.colorSpace=$a,c.userData={asp:o/h},qi[t]=c}var gf=()=>{for(let e in qi)qi[e].dispose(),delete qi[e]};var As=class extends $n{constructor(n,t,i,a,r){super(n,t,i,3,3,3);let o=this.attributes.position,h=this.attributes.normal,c=[n/2,t/2,i/2];r=Math.min(r,...c.map(_=>_*.999));for(let _=0;_<o.count;_++){let E=[o.getX(_),o.getY(_),o.getZ(_)].map((u,v)=>Math.abs(u)>c[v]*.9?Math.sign(u)*c[v]:Math.sign(u)*(c[v]-r)),b=E.map((u,v)=>Math.min(c[v]-r,Math.max(r-c[v],u))),M=E.map((u,v)=>u-b[v]),A=Math.hypot(...M)||1;o.setXYZ(_,...b.map((u,v)=>u+M[v]/A*r)),h.setXYZ(_,...M.map(u=>u/A))}}};function Zm(e){let n=e.attributes.position.array,t=e.attributes.normal.array,i=e.attributes.color.array,a=new Map,r=[],o=[[],[],[]];for(let c=0;c<n.length;c+=3){let _=[n[c],n[c+1],n[c+2],t[c],t[c+1],t[c+2],i[c],i[c+1],i[c+2]].map(b=>Math.round(b*2e3)).join(),E=a.get(_);E===void 0&&(a.set(_,E=a.size),[n,t,i].forEach((b,M)=>o[M].push(b[c],b[c+1],b[c+2]))),r.push(E)}let h=new sn;return["position","normal","color"].forEach((c,_)=>h.setAttribute(c,new ri(o[_],3))),h.setIndex(r),h}var Le=Math.PI,Sr=new Ue,Ce=()=>{let e=[],n=(i,a,r=0,o=0,h=0,c=0,_=0,E=0,b=1,M=b,A=b)=>{i=i.index?i.toNonIndexed():i;let u=new An().compose(new et(r,o,h),new da().setFromEuler(new ua(c,_,E)),new et(b,M,A));return i=i.clone().applyMatrix4(u),e.push([i,a]),t},t={add:n,L:e,sph:(i,a,r,o,h,c,_,E,b=16)=>n(new zt(i,b,Math.round(b*.7)),a,r,o,h,0,0,0,c,_,E),cyl:(i,a,r,o,h,c,_,E,b,M,A=20)=>n(new Fi(i,a,r,A),o,h,c,_,E,b,M),box:(i,a,r,o,h,c,_,E,b,M,A)=>n(new As(i,a,r,2,A??Math.min(i,a,r)*.24),o,h,c,_,E,b,M),tor:(i,a,r,o,h,c,_,E,b,M=Le*2,A=24)=>n(new Fn(i,a,9,A,M),r,o,h,c,_,E,b),cone:(i,a,r,o,h,c,_,E,b,M=18)=>n(new Ja(i,a,M),r,o,h,c,_,E,b),cap:(i,a,r,o,h,c,_,E,b)=>n(new pa(i,a,5,12),r,o,h,c,_,E,b),lathe:(i,a,r,o,h,c,_,E,b=22)=>n(new Zo(i.map(M=>new Lt(M[0],M[1])),b),a,r,o,h,c,_,E),star:(i,a,r,o,h,c,_,E,b,M,A=5)=>{let u=new ha;for(let v=0;v<A*2;v++){let p=v/A*Le+Le/2,d=v%2?a:i;u[v?"lineTo":"moveTo"](Math.cos(p)*d,Math.sin(p)*d)}return n(new ma(u,{depth:r,bevelEnabled:!0,bevelSize:r*.5,bevelThickness:r*.5,bevelSegments:2}),o,h,c,_,E,b,M)}};return t};function we(e,n){let t=0;for(let[c]of e.L)t+=c.attributes.position.count;let i=new Float32Array(t*3),a=new Float32Array(t*3),r=new Float32Array(t*3),o=0;for(let[c,_]of e.L){i.set(c.attributes.position.array,o*3),a.set(c.attributes.normal.array,o*3);for(let E=0;E<c.attributes.position.count;E++)Sr.set(typeof _=="function"?_(i[(o+E)*3],i[(o+E)*3+1],i[(o+E)*3+2]):_),r.set([Sr.r,Sr.g,Sr.b],(o+E)*3);o+=c.attributes.position.count}let h=new sn;if(h.setAttribute("position",new bn(i,3)),h.setAttribute("normal",new bn(a,3)),h.setAttribute("color",new bn(r,3)),!n){h.computeBoundingBox();let c=h.boundingBox,_=2/Math.max(c.max.x-c.min.x,c.max.y-c.min.y,c.max.z-c.min.z);h.translate(-(c.max.x+c.min.x)/2,-c.min.y,-(c.max.z+c.min.z)/2),h.scale(_,_,_)}return h=Zm(h,1e-4),h.computeBoundingSphere(),h.computeBoundingBox(),h}var Qm=(e,n,t,i,a,r=1)=>{for(let o=0;o<n;o++){let h=o*2.4,c=t*Math.sqrt((o+.6)/n);e.cap(.028,.09,a[o%a.length],Math.cos(h)*c,i-c*c*r,Math.sin(h)*c,Le/2,0,o*1.7)}},Sf=(e,n,t,i=.2)=>{for(let a of[-1,1])for(let r of[-1,1])e.cyl(i,i,.16,"#2a2d3a",a*n,i,r*t,0,0,Le/2,16),e.cyl(i*.5,i*.5,.18,"#e8ecf4",a*n,i,r*t,0,0,Le/2,12)},vf=(e,n=e,t)=>()=>{let i=Ce();i.box(1,.42,2,e,0,.42,0,0,0,0,.15),i.box(.86,.42,1,"#bfe6ff",0,.78,-.05,0,0,0,.14),i.box(.82,.12,.82,n,0,1,-.05,0,0,0,.05),Sf(i,.47,.62);for(let a of[-.32,.32])i.sph(.1,"#fff6c9",a,.46,1,1,1,.5,10),i.box(.2,.1,.06,"#ff3b4e",a,.48,-1);return t?.(i),we(i)},jm=(e,n)=>()=>{let t=Ce();return t.cyl(.14,.2,.8,"#9b6a43",0,.4,0),t.sph(.62,e,0,1.2,0),t.sph(.42,n,.42,1,.2),t.sph(.4,n,-.4,1.02,.16),t.sph(.4,e,.05,1.65,-.05),we(t)},Jm=(e,n,t)=>()=>{let i=Ce();i.box(1.5,1.05,1.3,e,0,.52,0,0,0,0,.06),i.add(new Fi(.02,1.18,.8,4),n,0,1.42,0,0,Le/4,0,1,1,.92),i.box(.36,.6,.1,t,0,.32,.66,0,0,0,.04);for(let a of[-.48,.48])i.box(.32,.32,.08,"#bfe6ff",a,.62,.65,0,0,0,.04);return i.box(.2,.5,.2,"#d9705a",.42,1.62,-.1),we(i)},e_=(e,n,t)=>()=>{let i=Ce();i.box(1,n*.4+.3,1,e,0,n*.2+.15,0,0,0,0,.07);for(let a=0;a<n;a++)for(let r of[0,1,2,3])for(let o of[-.28,0,.28]){let h=r*Le/2,c=Math.cos(h)*o+Math.sin(h)*.5,_=-Math.sin(h)*o+Math.cos(h)*.5;i.add(new $n(.18,.2,.03),(a*7+r*3+o*10)%4<1?"#fff1a8":t,c,.35+a*.4,_,0,h,0)}return i.box(.5,.2,.5,"#dfe6f2",0,n*.4+.36,0),i.cyl(.03,.03,.5,"#8d97a8",.1,n*.4+.65,0),i.sph(.06,"#ff4a5e",.1,n*.4+.92,0),we(i)},Ts=(e,n,t)=>()=>{let i=Ce();return i.add(new zt(.8,28,20),(a,r,o)=>Math.sin(r*9+Math.sin(a*4)*.8)>.1?e:n,0,.8,0),t&&i.add(new Fn(1.25,.13,6,40),t,0,.8,0,Le/2+.35,.2,0,1,1,.35),we(i)},Mf={gumball:()=>we(Ce().sph(1,"#ff5fa2",0,0,0)),mint:()=>{let e=Ce();e.sph(.6,(n,t,i)=>Math.sin(Math.atan2(t,n)*4+Math.hypot(n,t)*5)>0?"#ff3f5e":"#ffffff",0,0,0,1,1,.55,26);for(let n of[-1,1])e.cone(.34,.5,"#ffd3e2",n*.78,0,0,0,0,n*Le/2,10);return we(e)},macaron:()=>{let e=Ce();return e.lathe([[0,0],[.7,0],[.86,.1],[.86,.3],[.8,.34],[0,.34]],"#8fe3c0",0,0,0),e.cyl(.78,.78,.2,"#fff3e0",0,.42,0),e.lathe([[0,0],[.8,0],[.86,.05],[.84,.24],[.6,.4],[0,.46]],"#8fe3c0",0,.5,0),we(e)},donut:()=>{let e=Ce();e.tor(.62,.34,"#e9a662",0,.34,0,Le/2,0,0,Le*2,30),e.add(new Fn(.62,.345,10,30),"#ff7ab8",0,.42,0,Le/2,0,0,1.01,1.01,.84);for(let n=0;n<26;n++){let t=n*2.39,i=.62+Math.sin(n*5)*.2;e.cap(.028,.1,["#fff","#ffe14a","#6fd3ff","#8ef07a"][n%4],Math.cos(t)*i,.7-(i-.62)**2*1.6,Math.sin(t)*i,Le/2,0,n)}return we(e)},cupcake:()=>{let e=Ce();return e.lathe([[0,0],[.5,0],[.68,.62],[0,.62]],(n,t,i)=>Math.sin(Math.atan2(i,n)*14)>0?"#5ac8fa":"#ffffff",0,0,0,0,0,0,56),e.tor(.46,.26,"#fff0f7",0,.74,0,Le/2),e.tor(.28,.23,"#ffd9ea",0,1.02,0,Le/2),e.cone(.27,.42,"#ffc0dd",0,1.34,0),e.sph(.16,"#ff2f4f",0,1.6,0),we(e)},lolly:()=>{let e=Ce();e.add(new Fi(.7,.7,.24,40,1),(n,t)=>Math.sin(Math.atan2(t-1.9,n)*3+Math.hypot(n,t-1.9)*11)>0?"#ffffff":"#b05cff",0,1.9,0,Le/2),e.add(new Yo(.69,48),"#b05cff",0,1.9,.125);for(let n=0;n<3;n++)for(let t=0;t<9;t++){let i=n*2.09+t*.34,a=.07+t*.068;e.sph(.075+t*.004,"#ffffff",Math.cos(i)*a,1.9+Math.sin(i)*a,.12,1,1,.4,8)}return e.cyl(.06,.06,1.4,"#fff6ea",0,.7,0),we(e)},icecream:()=>{let e=Ce();return e.cone(.55,1.2,"#eab36b",0,.6,0,Le),e.sph(.6,"#ffc2dc",0,1.35,0),e.sph(.5,"#fff3d6",.1,1.95,0),e.sph(.38,"#9b5b3c",-.04,2.45,0),e.sph(.13,"#ff2f4f",0,2.86,0),Qm(e,10,.4,2.42,["#5ac8fa","#ffe14a"],.4),we(e)},cake:()=>{let e=Ce();e.cyl(1.15,1.2,.08,"#e9eef6",0,.04,0,0,0,0,32),e.cyl(.98,.98,.62,"#ffb3d4",0,.4,0,0,0,0,32),e.cyl(.66,.66,.52,"#fff4e4",0,.96,0,0,0,0,28),e.cyl(.36,.36,.4,"#8fdcff",0,1.4,0);for(let[n,t,i,a]of[[.96,.7,16,"#ffffff"],[.64,1.22,12,"#ff7ab8"],[.34,1.6,7,"#ffffff"]])for(let r=0;r<i;r++)e.sph(.115,a,Math.cos(r/i*6.283)*n,t,Math.sin(r/i*6.283)*n,1,1,1,8);return e.cyl(.05,.05,.34,"#ffe14a",0,1.78,0),e.sph(.08,"#ff9d2e",0,2.02,0,.8,1.5,.8,8),we(e)},berry:()=>{let e=Ce();e.lathe([[0,0],[.3,.1],[.62,.6],[.66,.95],[.45,1.18],[0,1.22]],"#ff3347",0,0,0);for(let n=0;n<22;n++){let t=n*2.4,i=.3+n/22*.75,a=.3+Math.min(1,i*1.05)*.345;e.sph(.035,"#ffe58a",Math.cos(t)*a,i,Math.sin(t)*a,1,1.4,1,6)}for(let n=0;n<6;n++)e.cone(.14,.46,"#48c552",Math.cos(n*1.05)*.22,1.24,Math.sin(n*1.05)*.22,Math.sin(n*1.05)*1.2,0,-Math.cos(n*1.05)*1.2,6);return we(e)},orange:()=>{let e=Ce();return e.sph(.8,"#ff9a24",0,.8,0,1,.96,1,22),e.cyl(.05,.05,.16,"#7a5a35",0,1.6,0),e.sph(.26,"#4fcf5a",.24,1.62,0,1.2,.2,.6,10),we(e)},blueb:()=>{let e=Ce();return e.sph(.8,"#5b6cf0",0,.8,0),e.star(.34,.16,.06,"#3d48b8",0,1.52,0,-Le/2),we(e)},banana:()=>{let e=Ce();return e.add(new Fn(1,.26,10,22,2.1),"#ffdf3d",0,1.1,0,0,0,-Le/2-1.05),e.sph(.2,"#7a5a35",-.88,.6,0,.7,.9,.7,8),e.sph(.22,"#7a5a35",.88,.6,0,.7,1.1,.7,8),we(e)},egg:()=>{let e=Ce();return e.lathe([[0,0],[1,0],[1.08,.07],[.96,.15],[0,.17]],"#ffffff",0,0,0),e.sph(.42,"#ffb31f",.06,.16,0,1,.62,1),we(e)},toast:()=>{let e=Ce();return e.box(1.5,1.35,.3,"#d9954b",0,.7,0,0,0,0,.14),e.sph(.4,"#d9954b",-.42,1.3,0,1,.8,.37),e.sph(.4,"#d9954b",.42,1.3,0,1,.8,.37),e.box(1.2,1.05,.32,"#ffe3ab",0,.72,.01,0,0,0,.14),e.box(.4,.34,.14,"#ffef8a",.05,.8,.2,0,0,.2),we(e)},melon:()=>{let e=Ce();return e.add(new zt(.95,40,22),(n,t,i)=>Math.sin(Math.atan2(i,t-.85)*9+Math.sin(n*9)*.5)>.15?"#2f9e4c":"#8be06a",0,.85,0,0,0,0,1.2,.92,.92),we(e)},pine:()=>{let e=Ce();e.sph(.62,"#ffb52e",0,.82,0,1,1.3,1,18);for(let n=0;n<40;n++){let t=-.85+n/39*1.6,i=n*2.4,a=Math.sqrt(Math.max(0,1-(t/1)**2))*.63;e.sph(.1,"#e58f16",Math.cos(i)*a,.82+t*.8,Math.sin(i)*a,1,1,1,6)}for(let n=0;n<12;n++){let t=n*2.4,i=.75-n*.055;e.cone(.13,.85,n%2?"#3cba54":"#62d36c",Math.cos(t)*i*.35,1.85+n*.025,Math.sin(t)*i*.35,Math.sin(t)*i,0,-Math.cos(t)*i,6)}return we(e)},pumpkin:()=>{let e=Ce();for(let n=0;n<9;n++){let t=n/9*6.283;e.sph(.5,n%2?"#ff8a1f":"#ff9c3a",Math.cos(t)*.48,.62,Math.sin(t)*.48,1,1.22,1,14)}return e.cyl(.09,.15,.4,"#5b9e45",0,1.3,0,.2),we(e)},shell:()=>{let e=Ce();for(let n=-3;n<=3;n++)e.cap(.15,.8,n%2?"#ffd0b8":"#ff9f8a",Math.sin(n*.3)*.5,.55-Math.abs(n)*.02,0,0,0,-n*.3);return e.box(.5,.2,.24,"#ff9f8a",0,.08,0),we(e)},starfish:()=>{let e=Ce();e.star(1,.46,.22,"#ffa03a",0,.22,0,-Le/2);for(let n=0;n<5;n++)for(let t=1;t<4;t++)e.sph(.05,"#ffe0a8",Math.cos(n*1.2566+Le/2)*t*.22,.46,-Math.sin(n*1.2566+Le/2)*t*.22,1,1,1,6);return we(e)},ball:()=>{let e=Ce(),n=["#ff4a5e","#ffffff","#ffd52e","#ffffff","#2fa8ff","#ffffff"];return e.add(new zt(.9,36,20),(t,i,a)=>n[Math.floor((Math.atan2(a,t)+Le)/(2*Le)*5.999)],0,.9,0),we(e)},bucket:()=>{let e=Ce();return e.lathe([[0,0],[.52,0],[.72,1],[.8,1],[.8,1.1],[.66,1.1],[.6,.9],[0,.9]],"#ff5470",0,0,0),e.sph(.62,"#ffe2a0",0,.95,0,1,.45,1),e.tor(.74,.045,"#ffffff",0,1.1,0,.5,0,0,Le),e.star(.2,.1,.05,"#ffe14a",0,.55,.66,-.2),we(e)},crab:()=>{let e=Ce();e.sph(.62,"#ff5a3c",0,.55,0,1.15,.72,.85);for(let n of[-1,1]){e.cyl(.05,.05,.34,"#ff5a3c",n*.22,1.02,.2),e.sph(.14,"#fff",n*.22,1.22,.22,1,1,1,10),e.sph(.07,"#20202c",n*.22,1.24,.34,1,1,1,8),e.cap(.09,.4,"#ff5a3c",n*.8,.62,.3,0,0,n*1),e.sph(.28,"#ff7a55",n*1.1,.95,.4,1,1.15,.7,12);for(let t=0;t<3;t++)e.cap(.06,.4,"#e8472c",n*.74,.24,-.3+t*.25,0,0,n*.8)}return we(e)},parasol:()=>{let e=Ce();e.cyl(.05,.05,2,"#f3ece0",0,1,0);let n=["#2fb8ff","#ffffff"];return e.add(new zt(1.15,40,8,0,Le*2,0,Le*.42),(t,i,a)=>n[Math.floor((Math.atan2(a,t)+Le)/(2*Le)*9.999)%2],0,1.05,0),e.sph(.09,"#ffd52e",0,2.22,0),we(e)},boat:()=>{let e=Ce();e.add(new zt(1,24,12,0,Le*2,Le/2,Le/2),"#ff4a5e",0,.62,0,0,0,0,.55,.62,1.15),e.add(new Fi(1,1,.1,28),"#fff1d8",0,.64,0,0,0,0,.56,1,1.16),e.cyl(.045,.045,2,"#a8744a",0,1.6,.1);let n=new ha;n.moveTo(0,0),n.lineTo(1,.1),n.quadraticCurveTo(.5,1,0,1.8),e.add(new ma(n,{depth:.05,bevelEnabled:!1}),"#ffffff",0,.85,.15,0,Le/2,0);let t=new ha;return t.moveTo(0,0),t.lineTo(.75,.1),t.quadraticCurveTo(.35,.7,0,1.4),e.add(new ma(t,{depth:.05,bevelEnabled:!1}),"#2fb8ff",0,.85,.05,0,-Le/2,0),we(e)},palm:()=>{let e=Ce();for(let n=0;n<7;n++)e.cyl(.13-n*.006,.17-n*.006,.34,n%2?"#b98452":"#a87443",Math.sin(n*.2)*.3,.16+n*.29,0,0,0,-.12);for(let n=0;n<8;n++){let t=n/8*6.283;e.add(new zt(.5,10,6),n%2?"#37c45e":"#5ad873",.3+Math.cos(t)*.52,2.1,Math.sin(t)*.52,0,-t,-.42,1.25,.13,.4)}for(let n=0;n<3;n++)e.sph(.14,"#8a5a34",.3+Math.cos(n*2.1)*.16,1.98,Math.sin(n*2.1)*.16,1,1,1,8);return we(e)},cone:()=>{let e=Ce();return e.box(1.1,.12,1.1,"#ff7a1f",0,.06,0),e.lathe([[.42,0],[.3,.45],[0,.45]],"#ff7a1f",0,.1,0),e.lathe([[.3,0],[.2,.4],[0,.4]],"#ffffff",0,.53,0),e.lathe([[.2,0],[.09,.42],[0,.46]],"#ff7a1f",0,.92,0),we(e)},hydrant:()=>{let e=Ce();e.cyl(.42,.46,.14,"#d92f42",0,.07,0),e.cyl(.3,.3,.9,"#ff4256",0,.55,0),e.sph(.33,"#ff4256",0,1.02,0),e.cyl(.09,.09,.16,"#ffd52e",0,1.38,0);for(let n of[-1,1])e.cyl(.15,.15,.22,"#ffd52e",n*.37,.72,0,0,0,Le/2);return e.cyl(.17,.17,.2,"#ffd52e",0,.66,.34,Le/2),we(e)},bin:()=>{let e=Ce();return e.lathe([[0,0],[.42,0],[.54,1.05],[0,1.05]],"#3bb1a4",0,0,0),e.cyl(.6,.6,.12,"#2b8f86",0,1.1,0),e.sph(.5,"#2b8f86",0,1.12,0,1,.4,1),we(e)},car:vf("#2f9bff"),taxi:vf("#ffc91f","#ffc91f",e=>e.box(.36,.16,.2,"#ffffff",0,1.13,-.05)),bus:()=>{let e=Ce();e.box(1.05,1.05,2.7,"#ff5a4a",0,.78,0,0,0,0,.16),e.box(1.09,.34,2.3,"#bfe6ff",0,1,-.06,0,0,0,.05),e.box(.9,.4,.06,"#bfe6ff",0,.98,1.34),Sf(e,.48,.82,.24);for(let n of[-.34,.34])e.sph(.1,"#fff6c9",n,.52,1.36,1,1,.5,8);return we(e)},tree:jm("#46c45a","#6fdc73"),house:Jm("#fff0d2","#ff6a4a","#2f9bff"),tower:e_("#7f8cf5",7,"#cfe9ff"),star:()=>{let e=Ce();return e.star(1,.5,.3,"#ffe14a",0,1,-.15),we(e)},rock:()=>{let e=new $o(1,2),n=e.attributes.position,t=new et;for(let i=0;i<n.count;i++)t.fromBufferAttribute(n,i),t.multiplyScalar(1+.16*Math.sin(t.x*5+1)*Math.sin(t.y*4)+.1*Math.sin(t.z*7)),n.setXYZ(i,t.x,t.y,t.z);return e.computeVertexNormals(),we(Ce().add(e,(i,a,r)=>Math.sin(i*6)*Math.sin(r*7+a*5)>.35?"#8f7fb8":"#b9a8dc"))},orb:()=>{let e=Ce();return e.sph(.7,"#5ff2e0",0,.8,0),e.tor(.9,.06,"#ffffff",0,.8,0,Le/2+.4),we(e)},ufo:()=>{let e=Ce();e.lathe([[0,0],[.4,.02],[1.1,.3],[1.12,.38],[.5,.6],[0,.62]],"#b9c4e8",0,0,0,0,0,0,32),e.sph(.5,"#7df0ff",0,.58,0,1,.9,1),e.sph(.2,"#8ef07a",0,.72,0);for(let n=0;n<8;n++)e.sph(.09,n%2?"#ff5fa2":"#ffe14a",Math.cos(n*.785)*.92,.3,Math.sin(n*.785)*.92,1,1,1,8);return we(e)},sat:()=>{let e=Ce();e.box(.6,.8,.6,"#ffcf5a",0,.8,0);for(let n of[-1,1])e.box(.95,.55,.06,"#3f6bff",n*.85,.8,0,0,0,0,.02),e.box(.03,.56,.08,"#bcd0ff",n*.85,.8,0);return e.add(new zt(.36,16,8,0,Le*2,0,Le/2),"#eef2ff",0,1.3,0,Le),e.cyl(.02,.02,.3,"#888",0,1.4,0),we(e)},rocket:()=>{let e=Ce();e.lathe([[0,0],[.34,0],[.5,.6],[.46,1.3],[.24,1.9],[0,2.2]],(n,t)=>t>1.75?"#ff4a5e":"#ffffff",0,.3,0),e.tor(.19,.05,"#ffcf5a",0,1.35,.47),e.sph(.18,"#5ac8fa",0,1.35,.42,1,1,.5);for(let n=0;n<3;n++){let t=n*2.094+.5;e.box(.08,.7,.5,"#ff4a5e",Math.cos(t)*.52,.45,Math.sin(t)*.52,0,-t+Le/2,0)}return e.cone(.24,.5,"#ff9d2e",0,.1,0,Le),we(e)},moon:Ts("#e8e2f8","#cfc6ea"),planet:Ts("#ff9a5a","#ffc58a","#ffe9b8"),blue:Ts("#3f8bff","#5fe08a"),coin:()=>{let e=Ce();return e.cyl(1,1,.3,"#ffc21f",0,1,0,Le/2,0,0,28),e.cyl(.72,.72,.34,"#ffe06a",0,1,0,Le/2,0,0,24),e.star(.4,.19,.1,"#ffb300",0,1,.15),we(e)},magic:()=>{let e=Ce(),n=new Ue;return e.add(new Fn(.62,.34,14,40),(t,i,a)=>"#"+n.setHSL((Math.atan2(a,t)+Le)/(2*Le),.95,.62).getHexString(),0,.34,0,Le/2),we(e)},puff:()=>{let e=Ce();return e.sph(.7,"#fff",0,.5,0),e.sph(.5,"#fff",.7,.36,.1),e.sph(.52,"#fff",-.68,.38,0),e.sph(.45,"#fff",.2,.5,.5),we(e)},salt:()=>{let e=Ce();for(let n=0;n<7;n++)e.add(new Qo(.34,0),n%2?"#ffffff":"#dff3ff",Math.cos(n*2.4)*.2*n**.7,.16+n%3*.08,Math.sin(n*2.4)*.2*n**.7,n,n*2,0,1,1.5,1);return we(e)},roller:()=>{let e=Ce();e.cap(.36,1.9,"#ff4a5e",0,0,0,0,0,Le/2);for(let n=0;n<7;n++)for(let t=0;t<6;t++){let i=t*1.047+n%2*.5;e.cone(.13,.3,"#fff4f4",-1.02+n*.34,Math.cos(i)*.46,Math.sin(i)*.46,i,0,0,7)}return we(e,!0)},isle:()=>{let e=Ce();return e.lathe([[0,-1.2],[.3,-1],[.8,-.35],[1,-.06],[.98,.03],[0,.06]],"#ffffff",0,0,0,0,0,0,26),we(e,!0)}},xf={crown:()=>{let e=Ce();e.lathe([[.34,0],[.38,.3],[.33,.3],[.3,0]],"#ffc21f",0,0,0);for(let n=0;n<6;n++){let t=n*1.047;e.cone(.1,.24,"#ffc21f",Math.cos(t)*.35,.4,Math.sin(t)*.35,0,0,0,8),e.sph(.055,n%2?"#ff3f7a":"#4fd0ff",Math.cos(t)*.35,.54,Math.sin(t)*.35,1,1,1,8)}return we(e,!0)},party:()=>{let e=Ce();return e.add(new Ja(.3,.75,24,6),(n,t)=>Math.sin(t*22+n*6)>0?"#ff5fa2":"#ffe14a",0,.36,0),e.sph(.11,"#fff",0,.76,0),we(e,!0)},ears:()=>{let e=Ce();for(let n of[-1,1])e.cone(.24,.46,"#3a2f4a",n*.42,.06,.06,0,0,-n*.3,14),e.cone(.14,.3,"#ff9ec4",n*.42,.05,.16,.1,0,-n*.3,12);return we(e,!0)},horns:()=>{let e=Ce();for(let n of[-1,1])e.add(new Fn(.3,.09,8,12,1.5),"#fff0d0",n*.4,-.1,0,0,n>0?0:Le,.2);return we(e,!0)},bow:()=>{let e=Ce();for(let n of[-1,1])e.cone(.25,.42,"#ff3f7a",n*.24,.16,0,0,0,n*Le/2,14);return e.sph(.12,"#ff7ab0",0,.16,0),we(e,!0)},halo:()=>we(Ce().tor(.42,.06,"#ffe98a",0,.42,0,Le/2-.15),!0),chef:()=>{let e=Ce();e.cyl(.3,.28,.3,"#ffffff",0,.12,0);for(let n=0;n<6;n++)e.sph(.2,"#ffffff",Math.cos(n*1.047)*.22,.38,Math.sin(n*1.047)*.22,1,1,1,10);return e.sph(.24,"#fff",0,.46,0),we(e,!0)},leaf:()=>{let e=Ce();return e.cyl(.035,.05,.3,"#4a9e3f",0,.12,0,0,0,.15),e.sph(.24,"#5ad84f",.22,.3,0,1.2,.25,.6,12),e.sph(.2,"#7fe86a",-.2,.28,0,1.2,.25,.6,12),we(e,!0)},prop:()=>{let e=Ce();return e.add(new zt(.4,24,8,0,Le*2,0,Le/2),(n,t,i)=>["#ff4a5e","#ffd52e","#2fa8ff","#4fd36a"][Math.floor((Math.atan2(i,n)+Le)/(2*Le)*3.999)],0,-.04,0),e.cyl(.03,.03,.18,"#888",0,.42,0),e.sph(.3,"#ffffff",0,.52,0,1.4,.1,.22,10),we(e,!0)},antenna:()=>{let e=Ce();for(let n of[-1,1])e.cyl(.025,.03,.45,"#7df0a0",n*.24,.2,0,0,0,-n*.35),e.sph(.1,"#ffe14a",n*.32,.44,0,1,1,1,10);return we(e,!0)}};var t_=`uniform float t,wob;uniform vec3 lag;varying vec3 vN,vP,vO;
vec3 def(vec3 d){float w=sin(d.x*3.7+t*5.)*sin(d.y*4.3-t*4.2)+.6*sin(d.z*5.1+t*6.)*sin(d.x*4.-t*3.);vec3 p=d*(1.+w*wob);float b=smoothstep(.25,-1.,p.y);p.xz*=1.+b*.2;if(p.y<-.6)p.y=-.6+(p.y+.6)*.06;float h=max(0.,p.y+.6);p+=lag*h*h*.42;return p;}
void main(){vec3 d=normalize(position),a=normalize(cross(d,abs(d.y)<.9?vec3(0,1,0):vec3(1,0,0))),b=cross(d,a);vec3 p=def(d),n=normalize(cross(def(normalize(d+a*.05))-p,def(normalize(d+b*.05))-p));vO=d;vN=normalize(normalMatrix*n);vec4 mvPosition=modelViewMatrix*vec4(p,1.);vP=mvPosition.xyz;mvPosition.y-=mvPosition.z*mvPosition.z*${Ca};gl_Position=projectionMatrix*mvPosition;}`,n_=`uniform vec3 A,B;uniform float t,back,pat,gold,flash,op;varying vec3 vN,vP,vO;
float H(vec3 p){return fract(sin(dot(p,vec3(12.9,78.2,37.7)))*43758.5);}
vec3 hue(float h){return .55+.45*cos(6.283*(h+vec3(0.,.67,.33)));}
void main(){vec3 N=normalize(vN),E=normalize(-vP);if(back>.5)N=-N;float nv=max(0.,dot(N,E)),fr=pow(1.-nv,2.4);vec3 L=normalize((viewMatrix*vec4(.35,.85,.45,0.)).xyz);vec3 a=A,b=B;
int q=int(pat+.5);float op2=op;
if(gold>.01){vec3 r=hue(vO.y*.7+vO.x*.3-t*.9);a=mix(a,r*1.1+.1,gold);b=mix(b,r*.75,gold);}
else if(q==1){a=hue(vO.y*.45+.1)*1.05;b=a*.62;}
else if(q==3){float s=smoothstep(-.1,.1,sin(atan(vO.z,vO.x)*4.+vO.y*3.));a=mix(A,B,s);b=a*.7;op2=.85;}
else if(q==7){float s=smoothstep(-.25,.25,sin(vO.y*7.+atan(vO.z,vO.x)*2.+sin(t*1.2)*.6));a=mix(A,B,s);b=mix(B,A*.7,s*.6);op2=.74;}
vec3 c=mix(a,b,clamp(fr*.75+(1.-nv)*.28-max(0.,dot(N,L))*.22,0.,1.));
c+=a*.34*pow(max(0.,dot(N,-L)*.6+.5),3.)*(1.-back);
if(q==4&&gold<.01){float n=sin(vO.x*6.+t)*sin(vO.y*7.-t*1.3)*sin(vO.z*6.+t*.7);c=mix(B,A,smoothstep(-.12,.28,n));c*=1.+smoothstep(.1,.5,n)*.5;op2=.9;}
if(q==6){vec3 g=floor(vO*6.),f=fract(vO*6.)-.5;float s=H(g);c=mix(c,vec3(.12,.05,.1),step(.72,s)*smoothstep(.3,.2,length(f*vec3(1.2,.8,1.2))));c=mix(c,vec3(.2,.7,.3),smoothstep(-.42,-.52,vO.y));}
if(q==2||q==5){vec3 g=floor(vO*17.),f=fract(vO*17.)-.5;float s=H(g);c+=(q==5?vec3(1.,.9,.6):vec3(1.))*step(.8,s)*smoothstep(.4,.0,length(f))*(.4+.6*sin(t*4.+s*90.))*.85;}
vec3 R=reflect(-E,N);if(q==5){float m=smoothstep(-.2,.9,R.y)+.6*smoothstep(.12,.0,abs(R.y+.12));c=mix(b*.8,a*1.2,clamp(m+.15,0.,1.))+b*.18;op2=1.6;}
float s1=smoothstep(.86,.93,dot(R,L)),s2=smoothstep(.93,.96,dot(R,normalize(vec3(-.65,.55,.55))))*.55;
c=mix(c,vec3(1.),clamp(s1*.92+s2,0.,1.)*(1.-back));c+=fr*.24*a;c=mix(c,vec3(1.),flash);
float al=back>.5?.62:mix(op2*.36,.96,clamp(fr*1.7,0.,1.));al=max(al,s1);gl_FragColor=vec4(c*(back>.5?.62:1.),al);
#include <colorspace_fragment>
}`,i_=new zt(1,56,40),a_=new zt(1,28,20),wa=new zt(1,18,14),Ef=new Rn({color:"#fff",roughness:.15}),r_=new Rn({color:"#1c1226",roughness:.1}),o_=new On({color:"#5a1030"}),s_=new On({color:"#ff6f8f"}),l_=new On({color:"#3a1230"}),c_=new Rn({vertexColors:!0,roughness:.4}),f_=new Fn(.2,.03,8,18,2.2).rotateZ(Math.PI+.47),d_={},Ci=class{constructor(n,t){let i=this.u={t:{value:Math.random()*9},wob:{value:.025},lag:{value:Qn()},A:{value:new Ue},B:{value:new Ue},pat:{value:0},gold:{value:0},flash:{value:0},op:{value:1}},a=o=>{let h=new mt(t?i_:a_,new nn({transparent:!0,depthWrite:!o,side:o?$t:ti,uniforms:{...i,back:{value:o}},vertexShader:t_,fragmentShader:n_}));return h.renderOrder=o?2:4,h.frustumCulled=!1,h},r=this.g=new ai;this.body=a(0),this.inner=a(1),this.body.castShadow=!0,r.add(this.inner,this.body),this.face=new ai,r.add(this.face),this.eyes=[-1,1].map(o=>{let h=new ai,c=new mt(wa,Ef),_=new mt(wa,r_),E=new mt(wa,Ef);return c.scale.setScalar(.25),_.scale.setScalar(.145),E.scale.setScalar(.045),c.renderOrder=_.renderOrder=E.renderOrder=4,h.add(c,_,E),h.position.set(o*.36,.72,.5),h.p=_,h.h=E,this.face.add(h),h}),this.mouth=new mt(wa,o_),this.mouth.position.set(0,.16,.93),this.tong=new mt(wa,s_),this.smile=new mt(f_,l_),this.smile.position.set(0,.24,1),this.smile.rotation.x=-.12,this.face.add(this.mouth,this.tong,this.smile),this.hat=new mt(new sn,c_),this.hat.position.y=.97,this.hat.castShadow=!0,this.face.add(this.hat),this.r=1,this.sq=0,this.sv=0,this.lag=Qn(),this.lv=Qn(),this.open=0,this.openT=0,this.blink=2,this.look=Qn(0,0,1),this.lookT=Qn(0,0,1),this.wob=0,this.fl=0,n.add(r)}skin(n){return this.u.A.value.set(n.a),this.u.B.value.set(n.b),this.u.pat.value=n.p||0,this.hat.visible=!!n.hat,n.hat&&(this.hat.geometry=d_[n.hat]||=xf[n.hat]()),this}punch(n){this.sv+=n,this.wob=Math.min(.09,this.wob+Math.abs(n)*.012)}step(n,t=0,i=0){this.sv+=(-this.sq*210-this.sv*9)*n,this.sq=Math.min(.6,Math.max(-.5,this.sq+this.sv*n));for(let[c,_]of[["x",t],["z",i]])this.lv[c]+=((_-this.lag[c])*130-this.lv[c]*9)*n,this.lag[c]+=this.lv[c]*n;this.u.lag.value.set(this.lag.x,0,this.lag.z),this.wob+=(.022-this.wob)*(1-Math.exp(-n*3)),this.u.wob.value=this.wob,this.u.t.value+=n,this.fl=Math.max(0,this.fl-n*4),this.u.flash.value=this.fl;let a=1+this.sq,r=1/Math.sqrt(a);this.g.scale.set(this.r*r,this.r*a,this.r*r),this.open+=(this.openT-this.open)*(1-Math.exp(-n*16));let o=this.open;this.mouth.visible=this.tong.visible=o>.06,this.mouth.scale.set(.2+o*.2,.05+o*.36,.12),this.mouth.position.set(this.lag.x*.22,.2,.95+this.lag.z*.2),this.tong.scale.set(.13+o*.08,.04+o*.1,.06),this.tong.position.set(this.lag.x*.22,.2-o*.2,1.03+this.lag.z*.2),this.smile.visible=o<=.06,this.smile.position.x=this.lag.x*.22,this.blink-=n,this.blink<-.12&&(this.blink=1.5+Math.random()*3);let h=this.blink<0?.12:1;this.look.lerp(this.lookT,1-Math.exp(-n*9));for(let c of this.eyes){let _=c===this.eyes[0]?-1:1;c.position.set(_*.36+this.lag.x*.74,.74+Math.abs(this.sq)*.1,.48+this.lag.z*.74),c.scale.set(1,h,1);let E=this.look;c.p.position.set(E.x*.125,E.y*.125,E.z*.125),c.h.position.set(E.x*.24+.05,E.y*.24+.07,E.z*.24)}this.hat.position.set(this.lag.x*1.08,.95,this.lag.z*1.08),this.hat.rotation.set(-this.lag.z*.9,0,-this.lag.x*.9)}place(n,t,i,a){this.g.position.set(n,t+.62*this.g.scale.y,i),this.g.rotation.y=a}};var La=[{id:"sweet",name:"Sweet Street",small:["gumball","mint","macaron"],mid:["donut","cupcake","lolly","icecream"],big:["donut","cupcake","lolly","icecream","cake"],sky:["#7fd0ff","#ffe3f0"],floor:["#ffb9d9","#ffd9ea"],top:["#fff2dd","#ffe6c4"],rim:"#ff6fae",isle:"#ff9fcb",wrap:"#ff8fc6",foe:["#ffb300","#ff7a00"]},{id:"fruit",name:"Breakfast Bay",small:["berry","blueb","orange"],mid:["egg","banana","toast","pumpkin"],big:["orange","toast","pumpkin","pine","melon"],sky:["#4fb4ff","#e8f7c8"],floor:["#a6e07a","#c8f09a"],top:["#ffffff","#e6f3ff"],rim:"#3f9bff",isle:"#8fd860",wrap:"#7cc4ff",foe:["#ff6a8a","#e0245e"]},{id:"beach",name:"Sunny Shore",small:["shell","starfish","ball"],mid:["bucket","crab","ball","parasol"],big:["bucket","crab","parasol","boat","palm"],sky:["#2fa4ff","#c9f6ff"],floor:["#27c4d8","#6fe6e6"],top:["#ffe9b5","#ffdd98"],rim:"#ff7d5a",isle:"#ffe2a0",wrap:"#5fe0d8",foe:["#b47bff","#6a35e0"]},{id:"town",name:"Toy Town",small:["cone","hydrant","bin"],mid:["car","taxi","tree","bus"],big:["taxi","bus","tree","house","tower"],sky:["#5aa8ff","#fff0c9"],floor:["#7fd67a","#a4e692"],top:["#8b93b8","#7f87ac"],rim:"#ffd23f",isle:"#79cf74",wrap:"#ffd86a",foe:["#ff8a3a","#e0481a"]},{id:"space",name:"Star Road",small:["star","rock","orb"],mid:["ufo","sat","rocket","moon"],big:["ufo","rocket","moon","blue","planet"],sky:["#160a3e","#5a2fa8"],floor:["#2a1465","#43218f"],top:["#5b47b8","#5140a6"],rim:"#4ff0e0",isle:"#6d55c8",wrap:"#8ff5ff",foe:["#ff5fc8","#c01f94"],night:!0}],Rt=[["Gulpy","#a4f53a","#1f9e3a",0],["Bubblegum","#ff9ed2","#e02d86",0,"bow"],["Blue Raz","#7fe0ff","#1f6fe8",0,"prop"],["Grape","#cf9bff","#6a22c8",0,"leaf"],["Honey","#ffd84a","#e07a00",0,"antenna"],["Melon","#ff7a86","#d61f3f",6,"leaf"],["Kitty","#ffe3ee","#e88ab4",0,"ears"],["Candy Cane","#ffffff","#f0304e",3,"party"],["Mint Swirl","#d8fff0","#19b58a",7],["Chef","#fff0c4","#e0a030",0,"chef"],["Lava","#ffd23f","#d41f00",4,"horns"],["Ice","#e8fbff","#5ab8f0",2],["Rainbow","#ff8ac0","#5a5aff",1],["Bumble","#ffd52e","#2a2230",3,"antenna"],["Angel","#ffffff","#a8c8ff",2,"halo"],["Galaxy","#8f6bff","#1a0a58",2],["Toxic","#e6ff3a","#4a8a00",7,"horns"],["Silver","#ffffff","#8a94a8",5,"party"],["Unicorn","#ffc8f0","#8ac8ff",7,"bow"],["Golden King","#fff0a0","#d08a00",5,"crown"]].map(([e,n,t,i,a])=>({name:e,a:n,b:t,p:i,hat:a}));var tt=3.1,Mr=12.5,wi=5,u_=e=>La[Math.floor(e/wi)%La.length],p_=e=>5+Math.min(e,40)*1.5,Ki=(e,n)=>.62+.17*Math.log2(Math.max(.6,e/n*1.25));function Tf(e){let n=Jc(e+11),t=u_(e),i=p_(e),a=it(e/30),r={n:e,wd:t,base:i,items:[],gates:[],wraps:[],foes:[],salts:[],rolls:[],gaps:[],giants:[],boss:null},o=m=>m[n()*m.length|0],h=(m,y)=>m+n()*(y-m),c=16,_=i,E=n()*6,b=n()*6,M=n()*6,A=2.5+it(e/8)*3.5;r.cx=m=>{let y=it(m/30);return y*y*(A*Math.sin(m*.021+E)+1.3*Math.sin(m*.05+b))};let u=0;r.hy=m=>it(m/25)*(1.1*Math.sin(m*.045+M)+.5*Math.sin(m*.09+E))+u;let v=(m,y,C=0,F=o(t.small))=>{let k=Math.max(1,Math.round(_*.03));r.items.push({k:"snack",m:F,s:m,x:it(y,-tt+.4,tt-.4),y:C,r:.3+Math.min(.16,Math.log2(_/i+1)*.035),g:k,a:n()*6})},p=(m,y,C,F=o(t.mid),k=.22)=>{C=Math.max(2,Math.round(C)),r.items.push({k:"mid",m:F,s:m,x:y,y:0,r:Math.max(.5,Ki(C,i)*.92),v:C,g:Math.max(1,Math.round(C*k)),a:n()*6})},d=(m,y,C=0,F=1.7)=>{let k=o(t.small),I=h(.22,.4),W=n()*6;for(let Q=0;Q<y;Q+=1.7)v(m+Q,C+F*Math.sin(Q*I+W),0,k)},T={line(){d(c,17),_*=1.24,c+=20},twin(){d(c,15,-1.7,.5),d(c+1,15,1.7,.5),_*=1.24,c+=19},mids(m=3){let y=[.55,.85,1.5].sort(()=>n()-.5),C=[-2,0,2].sort(()=>n()-.5);for(let F=0;F<m;F++)p(c+F*6+3,C[F%3],_*y[F%3]*(1+F*.06)),v(c+F*6+6,C[(F+1)%3]*.8),v(c+F*6+7.4,C[(F+1)%3]*.8);_*=1.3,c+=m*6+5},gates(){let m=()=>Math.round(_*h(.3,.5)),y=n()<.5?{op:"+",n:m()}:{op:"x",n:2},C=n(),F=C<.45?{op:"-",n:Math.round(_*.3)}:C<.7?{op:"/",n:2}:{op:"+",n:Math.max(1,Math.round(_*.12))},k=n()<.5;r.gates.push({s:c+9,a:k?y:F,b:k?F:y,mv:e>6&&n()<.35?1:0,done:0}),_*=y.op==="x"?1.75:1.33,c+=15},wrap(){let y=n()<.4,C=y?n()<.5?-tt:0:-tt,F=y?C+tt:tt;if(r.wraps.push({s0:c,s1:c+14,x0:C+.32,x1:F-.32}),y){let k=C<0?1.6:-1.6;n()<.5?p(c+5,k,_*.7):d(c+2,9,k,.4)}else for(let k=0;k<3;k++)v(c+3+k*4,h(-2,2));_*=1.12,c+=18},foes(){let m=e>5&&n()<.6?2:1;for(let y=0;y<m;y++){let C=_*(y?h(1.25,1.7):h(.5,.85)),F=n()<.5?-1:1;r.foes.push({s:c+9+y*7,x:F*1.3,x0:F*1.3,v:Math.max(2,Math.round(C)),g:Math.max(1,Math.round(C*.3)),amp:h(.6,1.5),f:h(1,1.8+a),p:n()*6,st:0})}d(c,8),_*=1.26,c+=12+m*7},salt(){let m=n()<.5?-1:1,y=9;r.salts.push({s0:c+3,s1:c+3+y,x0:m<0?-tt:.35,x1:m<0?-.35:tt}),d(c+2,10,-m*1.7,.4),_*=1.14,c+=y+7},rolls(){let m=e>9?3:2;for(let y=0;y<m;y++)r.rolls.push({s:c+5+y*8,amp:1.75,f:h(1.1,1.6+a*.8),p:n()*6,hit:0});for(let y=0;y<m*3;y++)v(c+1+y*2.7,h(-2.2,2.2));_*=1.12,c+=m*8+6},jump(){r.gaps.push({s0:c+6,s1:c+13.5}),v(c+1,-1),v(c+1,1);let m=h(-1.4,1.4);for(let y=0;y<6;y++){let C=y/5;r.items.push({k:"coin",m:"coin",s:c+6+C*8.5,x:m*(1-C)+-m*C,y:.7+Math.sin(C*3.1)*1.5,r:.36,a:0})}c+=20},magic(){r.items.push({k:"magic",m:"magic",s:c+2,x:o([-1.6,0,1.6]),y:.15,r:.7,a:0});for(let m=0;m<24;m++){let y=h(-2.3,2.3);m%3?v(c+8+m*1.8,y):p(c+8+m*1.8,y,_*h(.6,2.4),void 0,.1)}_*=2.3,c+=54}},N=e%wi===wi-1,L=["mids","gates","wrap","line",...e>0?["foes","foes"]:[],...e>1?["jump"]:[],...e>2?["salt"]:[],...e>5?["rolls","rolls"]:[],"twin","mids"],P=["line","gates","wrap","mids"],S=6+Math.min(5,e*.5)|0,s="mids";for(let m=0;m<S;m++){let y;do y=o(L);while(y===s);P.push(s=y),m%4===1&&P.push(s="gates")}P.splice(Math.round(P.length*(e%2?.75:.55)),0,"magic");for(let m of P)T[m]();if(r.exp=_,c+=6,r.end=c,N)r.boss={s:c+20,v:Math.round(_*.75)};else for(let m=0;m<12;m++)r.giants.push({i:m,m:t.big[Math.min(t.big.length-1,Math.floor(m/12*t.big.length))],s:c+9+m*6.4,v:Math.max(2,Math.round(_*.2*1.31**m)),r:1.15+m*.16,mult:1+m*.5,st:0});return r.len=c+(N?30:100),r}var ui=Qn;df();var It=uf(ce("c")),at=new Ii,vn=new Ti(56,1,.1,170);vr(It,at,.36);at.fog=new Go("#fff",45,105);var Er=hf(at),Af=pf(at,{r:15,k:3.5}),yf=new tr("#ffffff","#ffd9ea",.55),Xt=mf(at,600);at.add(yf);ce("c").addEventListener("webglcontextrestored",()=>vr(It,at,.36));var ft={gulp(e=1){if(!Wi("gulp",38))return;let n=300/e;Wt(n*1.5,n*.55,.11,.17),Wt(n*.7,n*1.7,.07,.1,"sine",.085),wn(900,300,.06,.04,"lowpass",1)},big(){Wt(190,60,.24,.34),Wt(90,260,.13,.2,"sine",.18),wn(1200,200,.22,.12,"lowpass",1)},up(e=0){[0,2,4].forEach((n,t)=>Xi(ci(n+e),t*.06,.08))},down(){Wt(420,150,.3,.14,"triangle")},ouch(){Wt(300,90,.22,.2,"square",0,1,700),wn(700,200,.15,.16,"lowpass")},boing(){Wt(160,520,.22,.2),Wt(240,780,.2,.06,"triangle",.02)},splat(){wn(900,160,.2,.24,"lowpass",1),Wt(140,50,.16,.26)},sizzle(){Wi("siz",90)&&wn(5200,3800,.14,.07,"bandpass",.8)},burp(){for(let e=0;e<9;e++)Wt(105-e*3+Ht(-8,8),82-e*3,.075,.26,"sawtooth",e*.055,1,480)},squeak(){Wt(900,1500,.12,.06)}},h_=new Rn({vertexColors:!0,roughness:.38}),Ia=new mt(new sn,h_);Ia.receiveShadow=!0;Ia.frustumCulled=!1;at.add(Ia);var Xe=(e,n=0,t=0,i=ui())=>i.set(fe.cx(e)+n,fe.hy(e)+t,-e),Li=e=>-Math.atan(fe.cx(e+.5)-fe.cx(e-.5)),Bs=e=>fe.gaps.some(n=>e>n.s0&&e<n.s1);function m_(){let e=[[-tt-.5,-.8,1],[-tt-.56,-.1,1],[-tt-.5,.16,1],[-tt-.32,.27,1],[-tt-.12,.2,1],[-tt,.02,1],[-tt,0,0],[0,0,0],[tt,0,0],[tt,.02,1],[tt+.12,.2,1],[tt+.32,.27,1],[tt+.5,.16,1],[tt+.56,-.1,1],[tt+.5,-.8,1]],n=[],t=[],i=[],a=new Ue(fe.wd.rim),r=new Ue(fe.wd.top[0]),o=new Ue(fe.wd.top[1]),h=new Ue("#ffd21f"),c=new Ue("#ff7a2f"),_=new Ue,E=-1,b=(v,p)=>{let d=n.length/3;for(let[T,N,L]of e)n.push(fe.cx(v)+T,fe.hy(v)+N,-v),_.copy(L?a:p),N<-.5&&_.multiplyScalar(.7),t.push(_.r,_.g,_.b);return d},M=e.length;for(let v=-14;v<fe.len;v+=1){if(Bs(v+.5)){E=-1;continue}let p=fe.gaps.find(S=>v>=S.s0-3&&v<S.s0),d=!fe.boss&&v>fe.end,T=p?v%2?h:c:d?_.clone().setHSL((Math.floor((v-fe.end)/6.4)*.09+10)%1,.8,.72).clone():Math.floor(v/4)%2?r:o,N=fe.gaps.find(S=>Math.abs(v+1-S.s0)<.5)?fe.gaps.find(S=>Math.abs(v+1-S.s0)<.5).s0:v+1,L=b(v,T),P=b(N,T);for(let S=0;S<M-1;S++)i.push(L+S,L+S+1,P+S,L+S+1,P+S+1,P+S);if(E<0&&v>-14){for(let S=1;S<M-1;S++)i.push(L,L+S,L+S+1);i.push()}E=P}Ia.geometry.dispose();let A=new sn;A.setAttribute("position",new ri(n,3)),A.setAttribute("color",new ri(t,3)),A.setIndex(i),A.computeVertexNormals();let u=A.attributes.normal;for(let v=M;v+M<u.count;v+=2*M)for(let p=0;p<M;p++){let d=v+p,T=v+M+p;if(Math.abs(n[d*3+2]-n[T*3+2])>.01)continue;let N=u.getX(d)+u.getX(T),L=u.getY(d)+u.getY(T),P=u.getZ(d)+u.getZ(T),S=Math.hypot(N,L,P)||1;u.setXYZ(d,N/S,L/S,P/S),u.setXYZ(T,N/S,L/S,P/S)}Ia.geometry=A}var __=new Rn({vertexColors:!0,roughness:.36}),yn={},Ua=new An,g_=new da,bf=new ua,v_=ui(),S_=ui(),Oa=new Ue("#fff"),M_=new Ue("#ff8a8a"),Yi=new Ue;function x_(e,n=150,t=__,i=!0){let a=yn[e];return a||(a=yn[e]=new ja(Mf[e](),t,n),a.frustumCulled=!1,a.castShadow=i,a.receiveShadow=!1,a.cap=n,a.setColorAt(0,Oa),at.add(a)),a}function Ln(e,n,t,i,a,r=0,o=0,h=0,c=Oa,_=a,E=a){let b=x_(e);b.n>=b.cap||(bf.set(o,r,h,"YXZ"),Ua.compose(v_.set(n,t,i),g_.setFromEuler(bf),S_.set(a,_,E)),b.setMatrixAt(b.n,Ua),b.setColorAt(b.n++,c))}var Df=1100,E_=new zt(.27,14,7,0,6.2832,0,Math.PI/2),Uf=new Rn({roughness:.12,transparent:!0,opacity:.8}),Vn=new ja(E_,Uf,Df);Vn.frustumCulled=!1;Vn.setColorAt(0,Oa);Vn.renderOrder=1;at.add(Vn);var br=[];function T_(){br=[];for(let e of fe.wraps){let n=0;for(let t=e.s0;t<e.s1;t+=.54,n++)for(let i=e.x0+(n%2?.3:0);i<=e.x1;i+=.62)br.push({s:t,x:i,p:0,w:e})}Uf.color.set("#fff")}var A_={good:new On({color:"#2f9bff",transparent:!0,opacity:.5,depthWrite:!1,side:Zt}),bad:new On({color:"#ff3d55",transparent:!0,opacity:.5,depthWrite:!1,side:Zt})},b_=new oi(tt-.12,2.5),R_=new pa(.13,2.6,5,12),C_={good:new Rn({color:"#1f7be0",roughness:.3}),bad:new Rn({color:"#d9223c",roughness:.3})},Rr=[],w_=e=>e.op==="-"||e.op==="/",Rs=e=>({"+":"+","-":"\u2212",x:"\xD7","/":"\xF7"})[e.op]+e.n,wr=(e,n,t)=>{let i=_f(e,t),a=new ko(new Ho({map:i,transparent:!0,depthWrite:!1,fog:!1}));return a.scale.set(n*i.userData.asp,n,1),a.renderOrder=6,a};function L_(){for(let e of Rr)at.remove(e),e.traverse(n=>n.isSprite&&n.material.dispose());Rr=fe.gates.map(e=>{let n=new ai;n.d=e;for(let[t,i]of[[-1,e.a],[1,e.b]]){let a=w_(i)?"bad":"good",r=new ai,o=new mt(b_,A_[a]);o.position.y=1.35,o.renderOrder=3,r.add(o);for(let c of[-1,1]){let _=new mt(R_,C_[a]);_.position.set(c*(tt/2-.1),1.35,0),_.castShadow=!0,r.add(_)}let h=wr(Rs(i),1.25,{lw:16});h.position.y=1.5,r.add(h),r.position.x=t*tt/2,r.i=t,r.t=h,n.add(r)}return at.add(n),n})}var Gs=[],pt=null,Cs=[];function P_(){for(let e of Cs)e.g.visible=!1,e.tag&&(at.remove(e.tag),e.tag.material.dispose(),e.tag=null);Gs=fe.foes.map(e=>({d:e,b:null})),pt&&(at.remove(pt.g,pt.tag),pt=null),fe.boss&&(pt=new Ci(at).skin({a:fe.wd.foe[0],b:fe.wd.foe[1],p:0,hat:"crown"}),pt.u.op.value=2.5,pt.r=2.1,pt.tag=wr(jt(fe.boss.v),1.3,{pill:"#ffffff",line:0,fill:"#2b1238"}),at.add(pt.tag))}function y_(){let e=Cs.find(n=>!n.g.visible);return e||(e=new Ci(at),e.u.op.value=2.1,Cs.push(e)),e.g.visible=!0,e.openT=0,e.skin({a:fe.wd.foe[0],b:fe.wd.foe[1],p:0,hat:Math.random()<.3?"horns":null}),e}var ji=46,Nf=new Float32Array(ji*6),ya=new Float32Array(ji*2),aa=new sn;aa.setAttribute("position",new bn(Nf,3));aa.setAttribute("al",new bn(ya,1));{let e=[];for(let n=0;n<ji-1;n++)e.push(n*2,n*2+1,n*2+2,n*2+1,n*2+3,n*2+2);aa.setIndex(e)}var Hs={c:{value:new Ue}},ks=new mt(aa,new nn({transparent:!0,depthWrite:!1,side:Zt,uniforms:Hs,vertexShader:`attribute float al;varying float a;void main(){a=al;
#include <begin_vertex>
#include <project_vertex>
}`,fragmentShader:`uniform vec3 c;varying float a;void main(){gl_FragColor=vec4(c,a*.55);
#include <colorspace_fragment>
}`}));ks.frustumCulled=!1;ks.renderOrder=1;at.add(ks);var fi=[],Ji={a:{value:new Ue},b:{value:new Ue},f:{value:new Ue},t:{value:0},o:{value:new Lt}},Lr=new mt(new oi(260,200,1,40).rotateX(-Math.PI/2),new nn({uniforms:Ji,vertexShader:`uniform vec2 o;varying vec2 v;varying float d;void main(){v=position.xz+o;
#include <begin_vertex>
#include <project_vertex>
d=-mvPosition.z;}`,fragmentShader:`uniform vec3 a,b,f;uniform float t;varying vec2 v;varying float d;void main(){vec2 p=v*.16;float w=sin(p.x+sin(p.y*1.3+t*.3)*1.2)*sin(p.y+sin(p.x*1.1-t*.25)*1.2);vec3 c=mix(a,b,smoothstep(-.1,.1,w-.25)*.8+smoothstep(-.05,.05,w-.62)*.2);gl_FragColor=vec4(mix(c,f,smoothstep(30.,100.,d)),1.);
#include <colorspace_fragment>
}`}));Lr.frustumCulled=!1;Lr.renderOrder=-5;at.add(Lr);var Ge=new Ci(at,!0),Ee,fe,Pe="home",me=0,We=0,Ot=0,qt=0,jn=0,dn=!1,Je=5,Tr=5,Be=.6,ot=0,di=[],Fa=0,Nt=0,yi=0,If=0,Ct=0,ea=0,ws=0,$i=0,Pr=0,Zi=0,zn=1,Vs=0,Wn=0,Ba=1,Ls=0,Ar=0,Pi=0,Ft=0,Ps=[],qn=0,ta=!1,Qi=1,D_=(e,n)=>Math.round([40,45,60][e]*1.42**n/5)*5,Of=()=>Math.round(5+Ee.up[0]*3),Ff=()=>1+Ee.up[1]*.07,U_=()=>1+Ee.up[2]*.2,gn=(e,n,t="#fff",i=28)=>{if(n=Bf(n),!n)return;let a=document.createElement("span");a.className="flo",a.textContent=e,a.style.cssText=`left:${n.x}px;top:${n.y}px;color:${t};font-size:${i}px`,a.onanimationend=()=>a.remove(),ce("fl").append(a),ce("fl").childElementCount>14&&ce("fl").firstChild.remove()},Pn=ui(),Bf=e=>(Pn.copy(e).applyMatrix4(vn.matrixWorldInverse),Pn.z>-.2?null:(Pn.y-=Pn.z*Pn.z*Ca,Pn.applyMatrix4(vn.projectionMatrix),{x:(Pn.x*.5+.5)*innerWidth,y:(-Pn.y*.5+.5)*innerHeight}));function zs(e){fe=Tf(e);let n=fe.wd;for(let a in yn)!["coin","magic","puff","salt","roller","isle"].includes(a)&&![...n.small,...n.mid,...n.big].includes(a)&&(at.remove(yn[a]),yn[a].geometry.dispose(),yn[a].dispose(),delete yn[a]);gf(),Er.a.value.set(n.sky[0]),Er.b.value.set(n.sky[1]),Er.st.value=n.night?.9:0,at.fog.color.set(n.sky[1]),n.night&&at.fog.color.set("#4a259a"),yf.groundColor.set(n.floor[0]),Ji.a.value.set(n.floor[0]),Ji.b.value.set(n.floor[1]),Ji.f.value.copy(at.fog.color),m_(),T_(),L_(),P_();for(let a of na)at.remove(a),a.material.dispose();na.length=0,Ps=[];let t=e*13+5,i=()=>(t=(t*16807+11)%2147483647)/2147483647;for(let a=-6;a<fe.len+30;a+=7)for(let r of[-1,1])if(i()<.8){let o=i()<.55;Ps.push({s:a+i()*5,x:r*(o?9+i()*9:7+i()*16),y:-4.6+i()*2,r:o?1.6+i()*2:1.2+i()*1.4,k:o?n.big[i()*n.big.length|0]:null,a:i()*6,p:i()*6})}me=0,We=Ot=0,qt=0,jn=0,dn=!1,Je=Tr=Of(),Be=Ki(Je,fe.base),di=[],Fa=0,Nt=0,yi=0,Ct=ea=ws=0,$i=Pr=0,Zi=0,zn=1,Vs=0,Pi=0,Ft=0,fi=[],qn=Je,Pe="home",Ar=1,Qi=1,Da=0,Ge.skin(Rt[Ee.skin]),Hs.c.value.set(Rt[Ee.skin].a).lerp(new Ue(Rt[Ee.skin].b),.25),Ge.openT=0,Ss({bpm:104+e%5*2,root:n.night?220:261.6,v:.022,chords:n.night?[[0,3,7,10],[-4,0,3,7],[-2,2,5,10],[-5,-1,2,7]]:[[0,4,7,12],[-3,0,4,9],[-7,0,5,9],[-5,2,7,11]]}),Ws()}var na=[];function ys(){Pe==="home"&&(zi(),Pe="run",Ft=4,Pr=Math.PI,Ge.punch(6),ft.boing(),ce("home").classList.remove("on"),ce("prog").classList.add("on"),ce("hand").hidden=!0)}function Gf(e,n){return e=Math.max(1,Math.round(e*Ff())),Je+=e,qn=Math.max(qn,Je),e}function Ds(e){let n=Math.max(1,Math.round(Je*e));Je=Math.max(0,Je-n),ea=.5,Ct=Math.max(Ct,.35),Ge.fl=1,yi=0,Ge.punch(-5);let t=Rt[Ee.skin].a;return Xt.burst(Xe(me,We,Be*.7),t,18,6,.32,.7,14),Je<2&&Us(),n}function Hf(){yi++,If=1.3,Ge.openT=.2}function Rf(e,n){e.st=1,e.t=0;let t=Gf(e.g,n);Hf(),n?(ft.big(),Ge.punch(7),Ct=Math.max(Ct,.16),gn("+"+jt(t),Xe(me,We,Be*1.9),"#b6ff5a",34),Xt.burst(Xe(e.s,e.x,.5),["#fff","#ffe14a",Rt[Ee.skin].a],12,5,.24,.5)):(ft.gulp(.8+Be*.35),Ge.punch(1.7),yi%10===0&&(gn(["Yum!","Tasty!","Nom nom!","Delicious!"][(yi/10-1)%4],Xe(me,We,Be*2.1),"#ffe14a",36),Xi(ci(4+yi/10%8),0,.07))),di.push({m:e.m,r:e.r,t:0,p:Xe(e.s,e.x,e.y+.1),a:Math.random()*6,b:Math.random()*6,d:Ht(.25,.62),sp:Ht(.5,1.3)*(Math.random()<.5?-1:1),life:5}),di.length>26&&di.find(i=>i.life>.5&&i.t>.5&&(i.life=.5))}function Us(){if(Pe==="run"){Pe="dead",ft.splat(),ft.down(),Ct=.6;for(let e=0;e<3;e++)Xt.burst(Xe(me,We,.4),[Rt[Ee.skin].a,Rt[Ee.skin].b],30,8,.4,1,14);Ge.g.visible=!1,Hn(()=>{ce("lose").classList.add("on"),ce("prog").classList.remove("on")},700)}}var N_=e=>{if(e.bk>ot)return;e.bk=ot+.8,e.wob=1,ft.ouch();let n=Ds(.1);gn("\u2212"+jt(n),Xe(me,We,Be*1.9),"#ff8a9a",32),Ft=-4,Ot=it(Ot+(Ot>=e.x?1.2:-1.2),-tt+Be*.5,tt-Be*.5)},I_=()=>Nt>0?2.3:1;function O_(e){let n=Mr*(Nt>0?1.25:1)*(1+Math.min(.16,fe.n*.006));Ft+=(n-Ft)*Qt(e,4),me+=Ft*e;let t=tt-Math.min(Be,1.9)*.62;Ot=it(Ot,-t,t);let i=We;We+=(Ot-We)*Qt(e,13);let a=(We-i)/e;fe.gaps.find(o=>me>o.s0-.4&&me<o.s0+1.2)&&!dn&&(dn=!0,jn=9.6,ft.boing(),Ge.punch(9)),dn&&(jn-=22*e,qt+=jn*e,qt<=0&&!Bs(me)&&(qt=0,dn=!1,jn=0,Ge.punch(-9),ft.splat(),Ct=Math.max(Ct,.22),Xt.burst(Xe(me,We,.2),Rt[Ee.skin].a,16,5,.26,.5,14))),Ge.openT=rn(Ge.openT,0,Qt(e,5)),Nt=Math.max(0,Nt-e),(If-=e)<0&&(yi=0),Ge.u.gold.value+=((Nt>.4||Nt>0&&Nt%.2>.1?1:0)-Ge.u.gold.value)*Qt(e,14);for(let o of fe.items){if(o.st||o.s<me-2.5||o.s>me+9)continue;let h=o.s-me,c=o.x-We,_=o.y-qt;if(o.k!=="mid"||Nt>0){let E=(Be*.95+o.r*.5+.12)*I_();Math.abs(_)<Be*1.5+.7&&h*h+c*c<E*E?o.k==="coin"?(o.st=2,Fa+=3,ba(),Xt.burst(Xe(o.s,o.x,o.y+.4),"#ffd21f",7,4,.2,.4)):o.k==="magic"?(o.st=2,Nt=4.6,ft.up(3),gn("Eat everything!",Xe(me,We,Be*2.4),"#ffe14a",42),Ct=.3,Ge.punch(10)):Rf(o,o.k==="mid"):h>0&&h<E+2&&(Ge.openT=1)}else if(!dn){let E=Be*.82+o.r*.62;h*h*.8+c*c<E*E&&(Je>=o.v?Rf(o,!0):N_(o))}}for(let o of Rr){let h=o.d;if(!h.done&&me>h.s){h.done=1;let c=h.mv?Math.sin(ot*1.6)*.9:0,_=We-c<0?h.a:h.b,E=Je;Je=_.op==="+"?Je+Math.round(_.n*Ff()):_.op==="x"?Je*_.n:_.op==="-"?Math.max(0,Je-_.n):Math.floor(Je/_.n),qn=Math.max(qn,Je),o.hit=We-c<0?-1:1,o.t=0,Je>=E?(ft.up(1),Ge.punch(8),gn(Rs(_),Xe(me,We,Be*2),"#8fd4ff",46),Xt.burst(Xe(me,We,1),["#8fd4ff","#fff","#2f9bff"],26,7,.28,.7)):(ft.down(),Ge.punch(-7),Ge.fl=1,Ct=.3,gn(Rs(_),Xe(me,We,Be*2),"#ff8a9a",46),Xt.burst(Xe(me,We,1),Rt[Ee.skin].a,26,7,.3,.7,14),Je<2&&Us())}}if(qt<.3){let o=Be*.85*(Nt>0?1.6:1),h=0;for(let c of br)!c.p&&Math.abs(c.s-me)<o&&(c.s-me)**2+(c.x-We)**2<o*o&&(c.p=.001,h++,F_++,Fa+=.12);h&&(Pa=Pa+1,Ra(Pa%14,.9),Cf=.4,h>1&&Hn(()=>Ra((Pa+2)%14,.6),32))}(Cf-=e)<0&&(Pa=0);for(let o of Gs){let h=o.d;if(h.st===0&&h.s<me+60&&(o.b=y_(),o.b.r=Ki(h.v,fe.base),o.b.tag=wr(jt(h.v),.85,{pill:"#ffffff",line:0,fill:"#2b1238"}),at.add(o.b.tag),h.st=1),h.st===1){h.s-me<26&&(h.s-=e*1.5),h.x=it(h.x0+Math.sin(ot*h.f+h.p)*h.amp,-tt+.6,tt-.6);let c=h.s-me,_=h.x-We,E=Be*.8+o.b.r*.72;if(!dn&&c*c+_*_<E*E*(Nt>0?1.7:1))if(Je>=h.v||Nt>0){h.st=2,h.t=0;let b=Gf(h.g,1);Hf(),ft.big(),ft.squeak(),Ge.punch(9),Ct=.3,gn("+"+jt(b),Xe(me,We,Be*2),"#b6ff5a",42),Xt.burst(Xe(h.s,h.x,.7),[fe.wd.foe[0],fe.wd.foe[1],"#fff"],30,7,.34,.7,12)}else{h.st=3,h.t=0,o.b.openT=1,o.b.punch(8),ft.ouch(),ft.gulp(1.6);let b=Ds(.3);gn("\u2212"+jt(b),Xe(me,We,Be*1.9),"#ff8a9a",40),Ft=-5}h.s<me-5&&Ns(o)}}if(Nt<=0&&!dn){for(let o of fe.salts)me>o.s0&&me<o.s1&&We>o.x0-Be*.25&&We<o.x1+Be*.25&&(Je-=Math.max(1,Je*.3)*e,ft.sizzle(),Ge.wob=.07,Math.random()<.6&&Xt.add(Xe(me,We,Be).x+Ht(-Be,Be),fe.hy(me)+Ht(.2,Be),-me+Ht(-Be,Be),0,2.4,0,"#ffffff",.22,.6,-2),ea=.15,Je<2&&(Je=0,Us()));for(let o of fe.rolls)if(!o.hit){let h=Math.sin(ot*o.f+o.p)*o.amp;if(Math.abs(o.s-me)<Be*.7+.35&&Math.abs(h-We)<1.25+Be*.55){o.hit=1,ft.ouch();let c=Ds(.22);gn("\u2212"+jt(c),Xe(me,We,Be*1.9),"#ff8a9a",38),Ft=-5}}}return me>=fe.end&&Pe==="run"&&(Pe=fe.boss?"toking":"feast",Nt=0,Ot=0,ft.up(4),gn(fe.boss?"The King!":"Feast time!",Xe(me,We,Be*2.4),"#ffe14a",48)),ea>0&&(ea-=e),a}var Pa=0,Cf=0,F_=0,Ns=e=>{e.d.st=9,e.b&&(e.b.g.visible=!1,e.b.tag&&(at.remove(e.b.tag),e.b.tag.material.dispose(),e.b.tag=null),e.b=null)};function B_(e){Ft+=(15-Ft)*Qt(e,3),me+=Ft*e,We+=(0-We)*Qt(e,7),(dn||qt>0)&&(jn-=22*e,qt=Math.max(0,qt+jn*e),qt||(dn=!1));let n=fe.giants[Zi];Ge.openT=1,n&&me>n.s-(Be+Pi)*.7-n.r*.45&&(Je>=n.v?(n.st=1,Zi++,zn=n.mult,Pi=Math.min(.75,Pi+.07),ft.big(),Xi(ci(Zi+1),.05,.1),Ge.punch(11),Ct=.34,gn("\xD7"+zn,Xe(me,0,(Be+Pi)*2.2),"#ffe14a",44+Zi*3),Xt.burst(Xe(n.s,0,1),["#fff","#ffe14a",fe.wd.rim,Rt[Ee.skin].a],26,8,.36,.7),di.push({m:n.m,r:n.r*.8,t:0,p:Xe(n.s,0,.2),a:Ht(0,6),b:Ht(0,6),d:.3,sp:1,life:4}),Zi===fe.giants.length&&Is(!0)):(ft.ouch(),ft.splat(),Ge.punch(-13),Ct=.5,n.wob=1,Ft=-9,Is(!1)))}function Is(e){Pe="end",Vs=0,Pr=0,Ge.openT=0,Hn(()=>{if(Pe!=="end")return;Ge.openT=1,Ge.punch(8),ft.burp(),Ct=.25;let n=Xe(me,We,Be*1.3);for(let t=0;t<40;t++){let i=Math.random()*6.28,a=Ht(2,7);Xt.add(n.x,n.y,n.z,Math.cos(i)*a,Ht(5,11),Math.sin(i)*a+2,mr(["#ffd21f","#ffe98a","#fff"]),.4,1.4,14)}ba()},850),Hn(()=>{Ge.openT=0,Aa(),Y_()},1750)}function G_(e){let n=fe.boss,t=n.s-2.6-Be*.8,i=t-me;Ft=Math.min(Mr,Math.max(1.2,i*3)),me=Math.min(t,me+Ft*e),We+=(0-We)*Qt(e,6),qt>0&&(jn-=22*e,qt=Math.max(0,qt+jn*e),qt||(dn=!1)),i<.15&&(Pe="king",Ba=Wn=it(10*n.v/Math.max(1,Je),5,22),Ls=0,ce("tap").classList.add("on"),ce("hp").classList.add("on"),ft.up(0))}function kf(){if(Pe!=="king"||Wn<=0)return;Wn--,Ge.punch(8),pt.punch(-9),pt.fl=.7,Ge.openT=1,Hn(()=>Ge.openT=.1,90),ft.gulp(1.5),Ra(Ba-Wn|0,1),Ct=Math.max(Ct,.2);let e=Xe(fe.boss.s-1.6,Ht(-.8,.8),Ht(.8,2.2));Xt.burst(e,[fe.wd.foe[0],fe.wd.foe[1]],14,7,.36,.7,14),ce("hpb").style.width=it(Wn/Ba)*100+"%",Wn<=0&&(ce("tap").classList.remove("on"),ce("hp").classList.remove("on"),pt.dead=.001,zn=it(Math.round((2.5+2.5*Je/fe.boss.v)*2)/2,2.5,7),Je+=Math.round(fe.boss.v*.5),qn=Math.max(qn,Je),ft.big(),vs(.6),Ct=.7,Pi=.4,gn("\xD7"+zn,Xe(me,0,Be*3),"#ffe14a",64),Xt.burst(Xe(fe.boss.s,0,1.5),[fe.wd.foe[0],fe.wd.foe[1],"#fff","#ffd21f"],90,11,.5,1.1,13),Hn(()=>Is(!0),500))}var ct=ui(),xr=ui(0,6,9),H_=ui(),Se=ui(),wf=-1;function k_(e){ws>0&&(ws-=e,e*=.4),ot+=e,Ms(),J_(e);let n=0;Pe==="run"?n=O_(e)||0:Pe==="feast"?B_(e):Pe==="toking"?G_(e):Pe==="king"?(Ls+=e,Ls>1.2&&Wn>0&&(Wn=Math.min(Ba,Wn+e*.35),ce("hpb").style.width=it(Wn/Ba)*100+"%")):Pe==="end"?(Vs+=e,Ft*=1-Qt(e,7),me+=Ft*e):Ft*=1-Qt(e,5);let t=Pe==="home"?Math.max(.62,Ki(Je,fe.base)):Ki(Je,fe.base)+Pi;Be+=(Math.max(.34,Math.min(t,2.35))-Be)*Qt(e,9),Ge.r=Be,Tr+=(Je-Tr)*Qt(e,14),$i+=(Pr-$i)*Qt(e,7);let i=Li(me),a=Pe==="run"||Pe==="feast";Ge.lookT.set(Pe==="home"||Pe==="end"?Math.sin(ot*.9)*.4:it(-(Ot-We)*.5,-.7,.7),Pe==="home"?.15:.45,.8).normalize(),Ge.step(e,it(n*.035,-.5,.5)*(Math.cos($i)>0?-1:1),a?-it(Ft*.012,0,.2):0),a&&!dn&&Ge.g.visible&&(Ge.sv+=Math.sin(ot*15)*14*e),Pe==="home"&&(Ge.sv+=Math.sin(ot*4)*5*e);let r=-n*.02;Xe(me,We,qt,ct),Ge.place(ct.x,ct.y,ct.z,i+$i+(Math.cos($i)>0?0:r));for(let u in yn)yn[u].n=0;let o=Ge.g.position;for(let u=di.length-1;u>=0;u--){let v=di[u];if(v.t+=e*5.5,v.life-=e*.7,v.life<=0||!Ge.g.visible){di.splice(u,1);continue}v.a+=e*v.sp,v.b+=e*v.sp*.6;let p=it(v.t),d=p*p*(3-2*p),T=Be*v.d,N=o.x+Math.cos(v.a)*T,L=o.y+Math.sin(v.b)*T*.5-Be*.05,P=o.z+Math.sin(v.a)*T,S=rn(v.r,Math.min(v.r,Be*.3),d)*it(v.life*1.6);Ln(v.m,rn(v.p.x,N,d),rn(v.p.y,L,d)+Math.sin(d*3.14)*.5*(1-d)-S*.6*d,rn(v.p.z,P,d),S,v.a,v.b*.7)}let h=me+84;for(let u of fe.items){if(u.st||u.s<me-9||u.s>h)continue;Xe(u.s,u.x,u.y,Se);let v=it((h-u.s)/14),p=u.r*v;if(u.wob=Math.max(0,(u.wob||0)-e*1.6),u.k==="snack")Ln(u.m,Se.x,Se.y+.06+Math.abs(Math.sin(ot*3+u.s))*.1,Se.z,p,u.a+ot*.9);else if(u.k==="coin")Ln("coin",Se.x,Se.y,Se.z,p,ot*4+u.s);else if(u.k==="magic")Ln("magic",Se.x,Se.y+Math.sin(ot*4)*.12,Se.z,p,ot*2,.5),Math.random()<.3&&Xt.add(Se.x+Ht(-.8,.8),Se.y+Ht(0,1.2),Se.z,0,1,0,mr(["#ff5fa2","#ffe14a","#6fe0ff","#8ef07a"]),.2,.6,0);else{let d=Je>=u.v||Nt>0;Ln(u.m,Se.x,Se.y,Se.z,p,Li(u.s)+Math.sin(u.a)*.5+Math.sin(ot*30)*u.wob*.3,0,Math.sin(ot*2+u.a)*.03,d?Oa:Yi.copy(M_).lerp(Oa,.5+.5*Math.sin(ot*7))),Pf(u,Se,u.r*2.05*(Lf[u.m]??1),d)}}for(let u of fe.giants)u.st||u.s>h+6||(Xe(u.s,0,0,Se),u.wob=Math.max(0,(u.wob||0)-e),Ln(u.m,Se.x,Se.y,Se.z,u.r,Li(u.s)+ot*.3,0,Math.sin(ot*26)*u.wob*.15),Pf(u,Se,u.r*2.05*(Lf[u.m]??1),Je>=u.v,1.15));for(let u of fe.salts)if(u.s1>me-6&&u.s0<h)for(let v=u.s0,p=0;v<u.s1;v+=.8,p++)for(let d=u.x0+.4,T=0;d<u.x1;d+=.75,T++)Xe(v+Math.sin(p*7+T*3)*.2,d+Math.sin(p*3+T*5)*.16,-.04,Se),Ln("salt",Se.x,Se.y,Se.z,.4+.12*Math.sin(p*5+T*9),p+T*2);for(let u of fe.rolls)if(u.s>me-6&&u.s<h){let v=Math.sin(ot*u.f+u.p)*u.amp;Xe(u.s,v,.52,Se),Ln("roller",Se.x,Se.y,Se.z,.98,Li(u.s),ot*6)}for(let u of Ps)if(u.s>me-12&&u.s<me+105){Xe(u.s,u.x,0,Se);let v=u.y+Math.sin(ot*.7+u.p)*.35;u.k?(Ln("isle",Se.x,v,Se.z,u.r*1.25,u.a,0,0,Yi.set(fe.wd.isle)),Ln(u.k,Se.x,v,Se.z,u.r,u.a)):Ln("puff",Se.x,v-1,Se.z,u.r,u.a,0,0,Yi.set(fe.wd.night?"#8a6ae0":"#ffffff"))}for(let u in yn){let v=yn[u];v.count=v.n,v.visible=v.n>0,v.instanceMatrix.needsUpdate=!0,v.instanceColor.needsUpdate=!0}let c=0;Yi.set(fe.wd.wrap);let _=Yi.clone().multiplyScalar(.72);for(let u of br)u.p&&(u.p=Math.min(1,u.p+e*9)),!(u.s<me-7||u.s>me+62||c>=Df)&&(Xe(u.s,u.x,0,Se),Ua.makeScale(1+u.p*.12,u.p?.12+.5*(1-u.p):1,1+u.p*.12),Ua.setPosition(Se),Vn.setMatrixAt(c,Ua),Vn.setColorAt(c++,u.p?_:Yi));Vn.count=c,Vn.visible=c>0,Vn.instanceMatrix.needsUpdate=Vn.instanceColor.needsUpdate=!0;for(let u of Rr){let v=u.d,p=v.s<h&&v.s>me-5;if(u.visible=p,!!p&&(Xe(v.s,v.mv&&!v.done?Math.sin(ot*1.6)*.9:0,0,u.position),u.rotation.y=Li(v.s),v.done)){u.t+=e*4;for(let d of u.children)if(d.i===u.hit){let T=it(1-u.t);d.scale.set(1+u.t*.4,T,1),d.visible=T>0}}}for(let u of Gs){let v=u.d,p=u.b;if(!p)continue;if(v.st===2){v.t+=e*6;let T=it(1-v.t);if(p.r*=T,Xe(rn(me,v.s,T),rn(We,v.x,T),0,Se),T<=0){Ns(u);continue}}else if(Xe(v.s,v.x,0,Se),v.st===3&&(v.t+=e,v.t>.4&&(p.openT=0),v.s<me-5)){Ns(u);continue}p.lookT.set(it((We-v.x)*.25,-.5,.5),0,1).normalize(),p.step(e,0,0),p.sv+=Math.sin(ot*9+v.p)*9*e,p.place(Se.x,Se.y,Se.z,Li(v.s)+it((We-v.x)*.1,-.4,.4));let d=p.tag;d.position.set(Se.x,Se.y+p.r*2.05+.5,Se.z),d.material.color.set(Je>=v.v||Nt>0?"#a8ff7a":"#ff8a94"),d.visible=v.st===1}if(pt){if(Xe(fe.boss.s,0,0,Se),pt.dead){pt.dead+=e*3.2;let u=it(1-pt.dead);pt.r=2.1*u,pt.tag.visible=!1,pt.g.visible=u>0,Xe(rn(me,fe.boss.s,u),0,0,Se)}pt.openT=Pe==="king"?.35+.35*Math.sin(ot*5):.1,pt.lookT.set(0,-.2,1).normalize(),pt.step(e,0,0),pt.sv+=Math.sin(ot*5)*8*e,pt.place(Se.x,Se.y,Se.z,Li(fe.boss.s)),pt.tag.position.set(Se.x,Se.y+5.1,Se.z),pt.tag.visible=!pt.dead&&fe.boss.s<me+70}if(a&&!dn){let u=fi[0];(!u||me-u.s>.45)&&(fi.unshift({s:me,x:We,w:Be*.62}),fi.length>ji&&fi.pop())}for(let u=0;u<ji;u++){let v=fi[Math.min(u,fi.length-1)];if(!v){ya[u*2]=ya[u*2+1]=0;continue}let p=fe.hy(v.s)+.025;Nf.set([fe.cx(v.s)+v.x-v.w,p,-v.s,fe.cx(v.s)+v.x+v.w,p,-v.s],u*6);let d=(u<fi.length?1:0)*(1-u/ji)*(Bs(v.s)?0:1);ya[u*2]=ya[u*2+1]=d}aa.attributes.position.needsUpdate=aa.attributes.al.needsUpdate=!0,Xt.step(e),z_(e),Af.position.set(ct.x+8,ct.y+13,ct.z+4),Af.target.position.set(ct.x,ct.y,ct.z-8),Lr.position.set(ct.x,-8,ct.z-60),Ji.o.value.set(ct.x,ct.z-60),Ji.t.value=ot;let E=Math.max(0,Math.round(Tr));E!==wf&&(wf=E,ce("num").textContent=jt(E));let b=Bf(Se.set(ct.x,ct.y+Be*2.05*Ge.g.scale.y/Be+.28,ct.z)),M=(Pe==="run"||Pe==="feast"||Pe==="toking")&&b;ce("num").style.opacity=M?1:0,b&&(ce("num").style.transform=`translate(${b.x.toFixed(1)}px,${b.y.toFixed(1)}px) translate(-50%,-100%) scale(${1+it(Ge.sq,0,.4)*.7})`),ce("pb").style.width=it(me/fe.end)*100+"%",ce("bad").style.opacity=it(ea*1.6),ce("mg").style.opacity=Nt>0?it(Nt*2):0;let A=jt(Ee.coins+(Pe==="home"?0:Math.floor(Fa)));ce("cn").textContent!==A&&(ce("cn").textContent=A)}var Lf={egg:.3,donut:.75,cupcake:.95,starfish:.4};function Pf(e,n,t,i,a=.8){e.s>me+58||(e.tag||(e.tag=wr(jt(e.v),a,{pill:"#ffffff",line:0,fill:"#2b1238"}),at.add(e.tag),na.push(e.tag),e.tag.it=e),e.tag.position.set(n.x,n.y+t+.4,n.z),e.tag.visible=Pe!=="end",e.tag.material.color.set(i?"#a8ff7a":"#ff8a94"))}function V_(){for(let e=na.length-1;e>=0;e--){let n=na[e];(n.it.st||n.it.s<me-6)&&(at.remove(n),n.material.dispose(),n.it.tag=null,na.splice(e,1))}}var Da=0;function z_(e){let n=innerWidth/innerHeight;Ar+=((Pe==="home"||Pe==="end"?1:0)-Ar)*Qt(e,Pe==="end"?3.4:3);let i=hs(0,1,Ar),a=Be+(Pe==="feast"?.3:0),r=n<1?1:0,o=(r?6.6+(.62-Math.min(.62,n))*9:7.4)+a*2.5,h=(r?4.9:4.5)+a*1.9;Qi+=(((Pe==="king"||Pe==="toking"?1:0)?1.25:1)-Qi)*Qt(e,3),Xe(me-o*Qi,We*.62,h*Qi+qt*.35,Se),Se.y=fe.hy(me)+h*Qi+qt*.35;let _=Xe(me+6,We*.45,.5,H_),E=Be+.2,b=(r?5.2:4.4)*E+1.6,M=Math.sin(ot*.35)*.22*i,A=Pn.set(ct.x+Math.sin(M)*b,ct.y+E*1.55+.3,ct.z+Math.cos(M)*b),u=A.x,v=A.y,p=A.z;Se.set(rn(Se.x,u,i),rn(Se.y,v,i),rn(Se.z,p,i));let d=Pe==="end"||i<.5?r?-.55:-.1:r?-.45:-.1;if(_.set(rn(_.x,ct.x,i),rn(_.y,ct.y+E*(.62+d),i),rn(_.z,ct.z,i)),Da+=((Pe==="king"?1:0)-Da)*Qt(e,2.6),Da>.01&&fe.boss){let N=hs(0,1,Da),L=(ct.z-fe.boss.s)/2;Se.lerp(Pn.set(ct.x+(r?13:8),ct.y+(r?5.8:4.4),L+(r?10.5:6)),N),_.lerp(Pn.set(ct.x-.2,ct.y+(r?.2:1.6),L-.2),N)}xr.copy(Se),Ct=Math.max(0,Ct-e*1.4);let T=Ct*Ct*1.6;vn.position.set(xr.x+Math.sin(ot*71)*T,xr.y+Math.sin(ot*83+1)*T,xr.z),vn.lookAt(_),vn.fov=(n<.5?60:56)+it(Ft-Mr,0,6)*.9,vn.updateProjectionMatrix(),vn.updateMatrixWorld()}var W_=0,X_=()=>{++W_%15===0&&V_(),It.render(at,vn)};function q_(){ce("lv").textContent=`Level ${Ee.n+1}`,ce("dots").innerHTML=[0,1,2,3,4].map(e=>`<i class="${e<Ee.n%wi?"d":e===Ee.n%wi?"n":""}${e===4?" k":""}"></i>`).join("")}var K_=[["Size","M12 3v18M3 12h18"],["Appetite","M7 3v7a2 2 0 004 0V3M9 12v9M16 3c-2 2-2 7 0 9v9"],["Coins","M12 4a8 8 0 100 16 8 8 0 000-16M12 8v8"]];function Ws(){ce("num").style.opacity=0;for(let e of document.querySelectorAll(".over,#tap,#hp"))e.classList.remove("on");ce("prog").classList.remove("on"),ce("home").classList.add("on"),ce("hand").hidden=Ee.n>2,Ge.g.visible=!0,q_(),ce("wn").textContent=Ee.n>=La.length*wi&&Ee.own.length===Rt.length?"You finished it all! Keep gulping for fun":fe.boss?"Boss: King Slime":fe.wd.name,ce("ups").innerHTML="",K_.forEach(([e,n],t)=>{let i=D_(t,Ee.up[t]),a=document.createElement("button");a.className="up u"+t,a.disabled=Ee.coins<i||Ee.up[t]>=60,a.innerHTML=`<svg viewBox="0 0 24 24"><path d="${n}"/></svg><b>${e}</b><small>Level ${Ee.up[t]+1}</small><span><i class="ci"></i>${Ee.up[t]>=60?"Max":jt(i)}</span>`,a.onclick=()=>{Pe!=="home"||Ee.coins<i||(zi(),Ee.coins-=i,Ee.up[t]++,si(),ft.up(2),Ge.punch(8),Xt.burst(Xe(me,We,1),["#ffe14a","#fff",Rt[Ee.skin].a],24,5,.26,.8),t||(Je=Of()),Ws())},ce("ups").append(a)}),ce("sk").classList.toggle("new",Ee.seen<Ee.own.length)}var Na=0;function Y_(){let e=12+Ee.n*1.5+Fa;Na=Math.round(e*zn*U_()),Ee.coins+=Na,Ee.n++;let n=qn>Ee.best;Ee.best=Math.max(Ee.best,Math.floor(qn));let t=Rt.findIndex((r,o)=>!Ee.own.includes(o)),i=Ee.fill,a=-1;t>=0&&(Ee.fill+=Math.round(18+zn*7),Ee.fill>=100&&(Ee.fill=0,Ee.own.push(t),a=t)),ef(Ee.best),si(),ce("prog").classList.remove("on"),ce("rt").textContent=fe.boss?"King gulped!":zn>=5?"Mega feast!":zn>=3?"Great feast!":"Level done!",ce("rm").textContent="\xD7"+zn,ce("rs").textContent=jt(qn),ce("rb").textContent=n?"New best size!":"Best "+jt(Ee.best),ce("rc").textContent="+"+jt(Na),ce("x2").hidden=!nf(),ce("nw").hidden=t<0,t>=0&&(Z_(t,a<0).then?.(()=>0),ce("ns").style.setProperty("--p",i+"%"),Hn(()=>ce("ns").style.setProperty("--p",(a>=0?100:Ee.fill)+"%"),450),ce("nt").textContent=a>=0?`New slime: ${Rt[t].name}!`:"Next slime",ce("np").textContent=(a>=0?100:Ee.fill)+"%",a>=0&&Hn(()=>{Aa();let r=ce("ns").getBoundingClientRect();$_(r.left+r.width/2,r.top+r.height/2)},1100)),ce("use").hidden=a<0,ce("use").onclick=()=>{a<0||(Ee.skin=a,si(),Ge.skin(Rt[a]),Ge.punch(8),ft.up(3),ce("use").hidden=!0)},ce("done").classList.add("on")}var $_=(e,n)=>{for(let t=0;t<26;t++){let i=document.createElement("i");i.className="cf",i.style.cssText=`left:${e}px;top:${n}px;background:${mr(["#ff5fa2","#ffd21f","#58d64a","#2f9bff","#b05cff"])};--x:${Ht(-170,170)}px;--y:${Ht(-210,120)}px;--r:${Ht(-500,500)}deg`,i.onanimationend=()=>i.remove(),ce("fl").append(i)}},ia=new Ii,Xs=new Ti(30,1,.1,20),bs={},kn=null;vr(It,ia,.9);ia.add(new tr("#fff","#ffe0f0",1.2));{let e=new _a("#fff",2);e.position.set(2,4,4),ia.add(e)}Xs.position.set(0,1.5,5.4);Xs.lookAt(0,.82,0);function Vf(e){if(bs[e])return bs[e];kn||=new Ci(ia,!0),kn.skin(Rt[e]),kn.r=.98,kn.lookT.set(.2,.1,1).normalize(),kn.look.copy(kn.lookT),kn.blink=2,kn.u.t.value=2,kn.step(.001),kn.place(0,0,0,.25);let n=220,t=It.getPixelRatio(),i=It.getSize(new Lt),a=document.createElement("canvas");a.width=a.height=n;let r=It.shadowMap.enabled;return It.setPixelRatio(1),It.setSize(n,n,!1),It.setClearColor("#ffffff",0),ia.background=new Ue("#6fb7ff"),It.render(ia,Xs),a.getContext("2d").drawImage(It.domElement,0,0),It.shadowMap.enabled=r,It.setPixelRatio(t),It.setSize(i.x,i.y,!1),It.render(at,vn),bs[e]=a.toDataURL("image/jpeg",.9)}function Z_(e){let n=Vf(e);return ce("ns").style.setProperty("--im",`url(${n})`),Promise.resolve()}function Q_(){if(Pe!=="home")return;Ri(),ce("home").classList.remove("on"),ce("skin").classList.add("on"),Pe="skins",Ee.seen=Ee.own.length,si(),ce("sg").innerHTML="",ce("sc").textContent=`${Ee.own.length}/${Rt.length}`;let e=Rt.map((t,i)=>{let a=document.createElement("button"),r=Ee.own.includes(i);return a.className=r?i===Ee.skin?"s":"":"l",a.disabled=!r,a.setAttribute("aria-label",r?t.name:"Not won yet"),a.innerHTML="<img alt=''>",a.onclick=()=>{Ee.skin=i,si(),Ri(),ft.squeak(),Ge.skin(Rt[i]),Hs.c.value.set(t.a);for(let o of ce("sg").children)o.classList.remove("s");a.classList.add("s")},ce("sg").append(a),a}),n=t=>{Pe!=="skins"||t>=Rt.length||(e[t].firstChild.src=Vf(t),Hn(()=>n(t+1),16))};n(0)}var zf=()=>{Pe==="skins"&&(Ri(),Pe="home",Ws())};async function Os(){ta||!ce("done").classList.contains("on")||(ta=!0,Ri(),Ee.n>2&&Ee.n%2&&await tf(),ta=!1,zs(Ee.n))}ce("nx").onclick=Os;ce("again").onclick=()=>{Pe==="dead"&&(Ri(),zs(Ee.n))};ce("sk").onclick=Q_;ce("sx").onclick=zf;ce("x2").onclick=async()=>{if(ta)return;ta=!0;let e=await af("double-coins");ta=!1,e&&!ce("x2").hidden&&(Ee.coins+=Na,ce("rc").textContent="+"+jt(Na*2),ba(),Aa(),si(),ce("x2").hidden=!0)};var Jn=null,Fs=0,Cr=0,Xn={},j_=()=>Math.min(innerWidth,620);ce("c").addEventListener("pointerdown",e=>{if(!an.paused){if(zi(),Pe==="king")return kf();if(!(Jn!==null&&e.pointerId!==Jn)){Jn=e.pointerId;try{ce("c").setPointerCapture(Jn)}catch{}Fs=e.clientX,Cr=Ot,ys()}}});addEventListener("pointermove",e=>{if(!(an.paused||Pe!=="run"&&Pe!=="home"))if(e.pointerId===Jn){Ot=Cr+(e.clientX-Fs)/j_()*tt*2.5;let n=tt-Math.min(Be,1.9)*.62;(Ot>n||Ot<-n)&&(Ot=it(Ot,-n,n),Cr=Ot,Fs=e.clientX)}else e.pointerType==="mouse"&&Jn===null&&Pe==="run"&&(Ot=(e.clientX/innerWidth-.5)*2*Math.max(1,innerWidth/900)*tt)});var Wf=e=>{e.pointerId===Jn&&(Jn=null)};addEventListener("pointerup",Wf);addEventListener("pointercancel",Wf);ce("home").addEventListener("pointerdown",e=>{if(e.target.closest("button"))return;let n=new PointerEvent("pointerdown",{pointerId:e.pointerId,clientX:e.clientX,clientY:e.clientY,pointerType:e.pointerType});ce("c").dispatchEvent(n)});addEventListener("keydown",e=>{if(an.paused||(zi(),Xn[e.key]=1,e.repeat))return;let n=e.key==="Enter"||e.key===" ";e.key==="Escape"?Pe==="skins"?zf():ce("done").classList.contains("on")?Os():Pe==="dead"&&ce("again").click():Pe==="king"&&n?kf():n&&document.activeElement?.tagName!=="BUTTON"?Pe==="home"?ys():ce("done").classList.contains("on")?Os():Pe==="dead"&&ce("lose").classList.contains("on")&&ce("again").click():Pe==="home"&&/Arrow(Left|Right|Up)/.test(e.key)&&ys()});addEventListener("keyup",e=>delete Xn[e.key]);addEventListener("blur",()=>{for(let e in Xn)delete Xn[e]});var J_=e=>{if(Pe!=="run")return;let n=(Xn.ArrowRight||Xn.d?1:0)-(Xn.ArrowLeft||Xn.a?1:0);n&&(Ot+=n*e*9,Cr=Ot)};sf({key:"gulpy",audio:xs,font:"Lilita One",get save(){return Ee},set save(e){Ee=e},clean:e=>{let n=Array.isArray(e.own)?Rt.map((t,i)=>i).filter(t=>t===0||e.own.includes(t)):[0];return{v:1,n:bi(e.n,0,1e6),coins:bi(e.coins),up:[0,1,2].map(t=>bi(e.up?.[t],0,60)),own:n,skin:n.includes(e.skin)?e.skin:0,fill:bi(e.fill,0,99),seen:bi(e.seen,1,20),best:bi(e.best)}},start:()=>zs(Ee.n),step:k_,draw:X_,slower:e=>{e<.8&&(It.shadowMap.enabled=!1,at.traverse(n=>n.material&&(n.material.needsUpdate=!0)))},release:()=>{Jn=null;for(let e in Xn)delete Xn[e]},resize:(e,n,t)=>{It.setPixelRatio(t),It.setSize(e,n,!1),vn.aspect=e/n,Er.asp.value=e/n,vn.updateProjectionMatrix(),Xt.resize(n,t,vn.fov)}});
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
