import{$ as Hn,$a as _r,$b as kf,A as af,Ab as is,Ac as zf,B as rf,Ba as Dn,Bb as as,Bc as us,Bd as Jf,C as of,Ca as Uf,Cb as rs,Cc as Wf,D as sf,Da as Nf,Db as os,Dc as Xf,Dd as sn,E as lf,Ea as Da,Eb as ss,Ec as ps,Ed as ii,Ee as As,Eg as Cr,F as ff,Fa as wo,Fb as Mr,Fc as hs,Fd as ec,Fe as Rs,Ff as lc,Fg as dc,G as cf,Ga as hi,Gb as ls,Gf as fc,H as df,Ha as Vn,Hd as Gi,He as ia,I as uf,Ia as zn,Id as Tr,Ie as ws,J as pf,Ja as Co,Jd as ke,Je as Cs,K as hf,Ka as yo,Ke as ai,L as mf,La as Ni,Ld as Ms,Le as ys,M as gf,Ma as If,Md as na,Me as Ls,N as _f,Na as Of,Ne as Wn,O as vf,Oa as Ff,Oe as Ar,P as xf,Pa as Bf,Pd as pn,Q as Mf,Qa as ti,Qc as ms,R as Sf,Ra as Ii,Rc as gs,S as Ef,Sa as ni,T as xo,Ta as Gf,U as Tf,Ua as Lo,Ud as tc,V as bf,Va as Oi,Ve as Ps,W as Af,Wa as Po,Wd as nc,X as Rf,Y as wf,Ya as Do,Yd as mi,Z as Cf,Za as mr,Zc as qf,_ as yf,_a as gr,_b as fs,_c as $f,_d as jt,a as pu,aa as Mo,ab as vr,ac as Fi,b as Yl,ba as So,bb as Uo,bc as Sr,bd as _s,be as ic,ca as Eo,cb as No,cc as cs,cd as vt,da as To,db as Io,dc as ds,dd as yt,de as Ss,df as Na,e as Zl,ea as bo,eb as Oo,ec as Tt,ed as vs,ee as Es,f as mo,fa as Ao,fb as Fo,ff as Ia,g as jl,ga as ya,gb as Bo,gd as Kf,gf as Ds,hb as Go,hd as Yf,he as Ua,hf as Us,ib as ko,id as Zf,ie as Nt,if as Ns,ig as wr,j as Pi,jb as Ho,jd as jf,jf as Xn,k as Ql,ka as Ui,kb as xr,l as Ji,la as pi,lb as Vo,ld as Er,le as ac,lg as ki,m as ui,ma as La,mb as zo,mf as qt,n as tn,na as Pa,nb as Wo,nd as Gt,ne as br,o as Zt,oa as Lf,ob as Xo,od as Bi,oe as gi,of as Sn,og as cc,p as Di,pa as pr,pb as qo,pd as tt,pe as Ts,pg as Oa,ph as Fs,q as Ca,qa as Pf,qb as $o,qd as ot,qe as rc,qf as Is,r as go,ra as mn,rb as Ko,rd as Ut,s as _o,sa as hr,sb as Yo,t as vo,tb as Zo,tf as Rr,u as Jl,ua as Ro,ub as jo,uf as ln,vb as Qo,vd as Qf,vf as Os,w as ea,wa as Mn,wb as Jo,wd as on,wf as oc,x as ef,xa as Df,xb as es,xe as bs,xf as kt,y as tf,yb as ts,yc as Hf,yd as Un,yf as sc,z as nf,za as ta,zb as ns,zc as Vf,zd as xs,zf as _i}from"./part-GZZEWIV6.js";function Uc(){let e=null,t=!1,n=null,i=null;function a(r,o){i=e.requestAnimationFrame(a),n(r,o)}return{start:function(){t!==!0&&n!==null&&e!==null&&(i=e.requestAnimationFrame(a),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){n=r},setContext:function(r){e=r}}}function hu(e){let t=new WeakMap;function n(u,f){let l=u.array,g=u.usage,x=l.byteLength,p=e.createBuffer();e.bindBuffer(f,p),e.bufferData(f,l,g),u.onUploadCallback();let M;if(l instanceof Float32Array)M=e.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)M=e.HALF_FLOAT;else if(l instanceof Uint16Array)M=e.UNSIGNED_SHORT;else if(l instanceof Int16Array)M=e.SHORT;else if(l instanceof Uint32Array)M=e.UNSIGNED_INT;else if(l instanceof Int32Array)M=e.INT;else if(l instanceof Int8Array)M=e.BYTE;else if(l instanceof Uint8Array)M=e.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)M=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:p,type:M,bytesPerElement:l.BYTES_PER_ELEMENT,version:u.version,size:x}}function i(u,f,l){let g=f.array,x=f.updateRanges;if(e.bindBuffer(l,u),x.length===0)e.bufferSubData(l,0,g);else{x.sort(a);let p=0;for(let M=1;M<x.length;M++){let b=x[p],c=x[M];c.start<=b.start+b.count+1?b.count=Math.max(b.count,c.start+c.count-b.start):(++p,x[p]=c)}x.length=p+1;for(let M=0,b=x.length;M<b;M++){let c=x[M];e.bufferSubData(l,c.start*g.BYTES_PER_ELEMENT,g,c.start,c.count)}f.clearUpdateRanges()}f.onUploadCallback()}function a(u,f){return u.start-f.start}function r(u){return u.isInterleavedBufferAttribute&&(u=u.data),t.get(u)}function o(u){u.isInterleavedBufferAttribute&&(u=u.data);let f=t.get(u);f&&(e.deleteBuffer(f.buffer),t.delete(u))}function h(u,f){if(u.isInterleavedBufferAttribute&&(u=u.data),u.isGLBufferAttribute){let g=t.get(u);(!g||g.version<u.version)&&t.set(u,{buffer:u.buffer,type:u.type,bytesPerElement:u.elementSize,version:u.version});return}let l=t.get(u);if(l===void 0)t.set(u,n(u,f));else if(l.version<u.version){if(l.size!==u.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,u,f),l.version=u.version}}return{get:r,remove:o,update:h}}var mu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,gu=`#ifdef USE_ALPHAHASH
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
#endif`,_u=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,vu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,xu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Mu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Su=`#ifdef USE_AOMAP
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
#endif`,Eu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Tu=`#ifdef USE_BATCHING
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
#endif`,bu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Au=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ru=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,wu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Cu=`#ifdef USE_IRIDESCENCE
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
#endif`,yu=`#ifdef USE_BUMPMAP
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
#endif`,Lu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Pu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Du=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Uu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Nu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Iu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ou=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Fu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Bu=`#define PI 3.141592653589793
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
} // validated`,Gu=`vec3 transformedNormal = objectNormal;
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
#endif`,ku=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Hu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Vu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,zu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Wu="gl_FragColor = linearToOutputTexel( gl_FragColor );",Xu=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,qu=`#ifdef USE_ENVMAP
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
#endif`,$u=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Ku=`#ifdef USE_ENVMAP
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
#endif`,Yu=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Zu=`#ifdef USE_ENVMAP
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
#endif`,ju=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Qu=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ju=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ep=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,tp=`#ifdef USE_GRADIENTMAP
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
}`,np=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ip=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ap=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,rp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,op=`#ifdef USE_ANISOTROPY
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
#endif`,sp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,fp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,cp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,dp=`PhysicalMaterial material;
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
#endif`,up=`uniform sampler2D dfgLUT;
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
}`,pp=`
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
#endif`,hp=`#if defined( RE_IndirectDiffuse )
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
#endif`,mp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,gp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,_p=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,vp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Sp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ep=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Tp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,bp=`#if defined( USE_POINTS_UV )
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
#endif`,Ap=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Rp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,wp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Cp=`#if defined( USE_MORPHCOLORS )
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
#endif`,yp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lp=`#ifdef USE_MORPHTARGETS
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
#endif`,Pp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Up=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Np=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ip=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Op=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Fp=`#ifdef USE_NORMALMAP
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
#endif`,Bp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Gp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,kp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Hp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Vp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,zp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Wp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Xp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,qp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$p=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Kp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Yp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Zp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,jp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Jp=`float getShadowMask() {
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
}`,eh=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,th=`#ifdef USE_SKINNING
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
#endif`,nh=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ih=`#ifdef USE_SKINNING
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
#endif`,ah=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,rh=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,oh=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,sh=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,lh=`#ifdef USE_TRANSMISSION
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
#endif`,fh=`#ifdef USE_TRANSMISSION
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
#endif`,ch=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dh=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uh=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ph=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,hh=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,mh=`uniform sampler2D t2D;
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
}`,gh=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_h=`uniform float backgroundBlurriness;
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
}`,vh=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xh=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mh=`#include <common>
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
}`,Sh=`#if DEPTH_PACKING == 3200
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
}`,Eh=`#define DISTANCE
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
}`,Th=`#define DISTANCE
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
}`,bh=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ah=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rh=`uniform float scale;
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
}`,wh=`uniform vec3 diffuse;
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
}`,Ch=`#include <common>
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
}`,yh=`uniform vec3 diffuse;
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
}`,Lh=`#define LAMBERT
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
}`,Ph=`#define LAMBERT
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
}`,Dh=`#define MATCAP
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
}`,Uh=`#define MATCAP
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
}`,Nh=`#define NORMAL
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
}`,Ih=`#define NORMAL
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
}`,Oh=`#define PHONG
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
}`,Fh=`#define PHONG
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
}`,Bh=`#define STANDARD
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
}`,Gh=`#define STANDARD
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
}`,kh=`#define TOON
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
}`,Hh=`#define TOON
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
}`,Vh=`uniform float size;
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
}`,zh=`uniform vec3 diffuse;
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
}`,Wh=`#include <common>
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
}`,Xh=`uniform vec3 color;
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
}`,qh=`uniform float rotation;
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
}`,$h=`uniform vec3 diffuse;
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
}`,Ze={alphahash_fragment:mu,alphahash_pars_fragment:gu,alphamap_fragment:_u,alphamap_pars_fragment:vu,alphatest_fragment:xu,alphatest_pars_fragment:Mu,aomap_fragment:Su,aomap_pars_fragment:Eu,batching_pars_vertex:Tu,batching_vertex:bu,begin_vertex:Au,beginnormal_vertex:Ru,bsdfs:wu,iridescence_fragment:Cu,bumpmap_pars_fragment:yu,clipping_planes_fragment:Lu,clipping_planes_pars_fragment:Pu,clipping_planes_pars_vertex:Du,clipping_planes_vertex:Uu,color_fragment:Nu,color_pars_fragment:Iu,color_pars_vertex:Ou,color_vertex:Fu,common:Bu,defaultnormal_vertex:Gu,displacementmap_pars_vertex:ku,displacementmap_vertex:Hu,emissivemap_fragment:Vu,emissivemap_pars_fragment:zu,colorspace_fragment:Wu,colorspace_pars_fragment:Xu,envmap_fragment:qu,envmap_common_pars_fragment:$u,envmap_pars_fragment:Ku,envmap_pars_vertex:Yu,envmap_physical_pars_fragment:op,envmap_vertex:Zu,fog_vertex:ju,fog_pars_vertex:Qu,fog_fragment:Ju,fog_pars_fragment:ep,gradientmap_pars_fragment:tp,lightmap_pars_fragment:np,lights_lambert_fragment:ip,lights_lambert_pars_fragment:ap,lights_pars_begin:rp,lights_toon_fragment:sp,lights_toon_pars_fragment:lp,lights_phong_fragment:fp,lights_phong_pars_fragment:cp,lights_physical_fragment:dp,lights_physical_pars_fragment:up,lights_fragment_begin:pp,lights_fragment_maps:hp,lights_fragment_end:mp,lightprobes_pars_fragment:gp,logdepthbuf_fragment:_p,logdepthbuf_pars_fragment:vp,logdepthbuf_pars_vertex:xp,logdepthbuf_vertex:Mp,map_fragment:Sp,map_pars_fragment:Ep,map_particle_fragment:Tp,map_particle_pars_fragment:bp,metalnessmap_fragment:Ap,metalnessmap_pars_fragment:Rp,morphinstance_vertex:wp,morphcolor_vertex:Cp,morphnormal_vertex:yp,morphtarget_pars_vertex:Lp,morphtarget_vertex:Pp,normal_fragment_begin:Dp,normal_fragment_maps:Up,normal_pars_fragment:Np,normal_pars_vertex:Ip,normal_vertex:Op,normalmap_pars_fragment:Fp,clearcoat_normal_fragment_begin:Bp,clearcoat_normal_fragment_maps:Gp,clearcoat_pars_fragment:kp,iridescence_pars_fragment:Hp,opaque_fragment:Vp,packing:zp,premultiplied_alpha_fragment:Wp,project_vertex:Xp,dithering_fragment:qp,dithering_pars_fragment:$p,roughnessmap_fragment:Kp,roughnessmap_pars_fragment:Yp,shadowmap_pars_fragment:Zp,shadowmap_pars_vertex:jp,shadowmap_vertex:Qp,shadowmask_pars_fragment:Jp,skinbase_vertex:eh,skinning_pars_vertex:th,skinning_vertex:nh,skinnormal_vertex:ih,specularmap_fragment:ah,specularmap_pars_fragment:rh,tonemapping_fragment:oh,tonemapping_pars_fragment:sh,transmission_fragment:lh,transmission_pars_fragment:fh,uv_pars_fragment:ch,uv_pars_vertex:dh,uv_vertex:uh,worldpos_vertex:ph,background_vert:hh,background_frag:mh,backgroundCube_vert:gh,backgroundCube_frag:_h,cube_vert:vh,cube_frag:xh,depth_vert:Mh,depth_frag:Sh,distance_vert:Eh,distance_frag:Th,equirect_vert:bh,equirect_frag:Ah,linedashed_vert:Rh,linedashed_frag:wh,meshbasic_vert:Ch,meshbasic_frag:yh,meshlambert_vert:Lh,meshlambert_frag:Ph,meshmatcap_vert:Dh,meshmatcap_frag:Uh,meshnormal_vert:Nh,meshnormal_frag:Ih,meshphong_vert:Oh,meshphong_frag:Fh,meshphysical_vert:Bh,meshphysical_frag:Gh,meshtoon_vert:kh,meshtoon_frag:Hh,points_vert:Vh,points_frag:zh,shadow_vert:Wh,shadow_frag:Xh,sprite_vert:qh,sprite_frag:$h},Ga=class extends Un{constructor(t=1,n={}){super(t,t,n),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},a=[i,i,i,i,i,i];this.texture=new As(a),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},a=new ai(5,5,5),r=new kt({name:"CubemapFromEquirect",uniforms:Rr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:tn,blending:Di});r.uniforms.tEquirect.value=n;let o=new Nt(a,r),h=n.minFilter;return n.minFilter===ta&&(n.minFilter=Mn),new Cr(1,10,this).update(t,o),n.minFilter=h,o.geometry.dispose(),o.material.dispose(),this}clear(t,n=!0,i=!0,a=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(n,i,a);t.setRenderTarget(r)}},Pr=class{constructor(t,n){this._renderer=t,this._name=n,this._cubeCamera=new Cr(1,10,null),this._boxMesh=new Nt(new ai(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,n){let i;return t.mapping===Ui||t.mapping===pi?(this._cubemapMaterial===null&&(this._cubemapMaterial=pc(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=uc(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(n,0,i),n}render(t,n,i){let a=this._boxMesh,r=this._cubeCamera;a.material=i,r.renderTarget=t,r.activeMipmapLevel=n;let o=t.width>>n;t.viewport.set(0,0,o,o),r.update(this._renderer,a),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=pc(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=uc(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Dr(e,t,n){return new Ga(e,{minFilter:ta,generateMipmaps:t,type:zn,colorSpace:cs,depthBuffer:n})}function oa(e,t,n){return new kt({name:e,uniforms:t,vertexShader:Ze.cube_vert,fragmentShader:n,side:tn,blending:Di,depthTest:!1,depthWrite:!1})}function uc(e){return oa(e+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function pc(e){return oa(e+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Kh=256,hc=256,Yh=512,ks=class{constructor(t){this._cubeMapGenerator=new Pr(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,n,i=null){let a=n*9-1,r=(a<0?Math.max(a+1,0):Math.pow(2,a))/64,o=Math.min(Math.max(Er(6/r),16),Kh),h=Math.min(2*o,hc),u=2/h,f=2/o,l=Math.max(Math.sqrt(Math.max(r*r-f*f/3-u*u/6,0)),.25*f);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=Dr(o,!1,!1),i.texture.minFilter=Mn);let g=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Zh());let x=this._blurMaterial.uniforms;return x.envMap.value=g.texture,x.falloff.value=-.5/(l*l),x.level.value=Math.log2(g.width/h),x.sourceSize.value=h,x.radius.value=o>16?Math.ceil(4*l/u):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let n=t.image,a=t.mapping===Ui||t.mapping===pi?n[0].width||n[0].image.width:n.width/8,r=Math.min(Math.max(Er(a),hc),Yh);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Dr(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Zh(){return oa("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Me={common:{diffuse:{value:new ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ot},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ot}},envmap:{envMap:{value:null},envMapRotation:{value:new ot},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ot},normalScale:{value:new Gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ke(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0},uvTransform:{value:new ot}},sprite:{diffuse:{value:new ke(16777215)},opacity:{value:1},center:{value:new Gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ot},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0}}},gn={basic:{uniforms:ln([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.fog]),vertexShader:Ze.meshbasic_vert,fragmentShader:Ze.meshbasic_frag},lambert:{uniforms:ln([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new ke(0)},envMapIntensity:{value:1}}]),vertexShader:Ze.meshlambert_vert,fragmentShader:Ze.meshlambert_frag},phong:{uniforms:ln([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new ke(0)},specular:{value:new ke(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphong_vert,fragmentShader:Ze.meshphong_frag},standard:{uniforms:ln([Me.common,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.roughnessmap,Me.metalnessmap,Me.fog,Me.lights,{emissive:{value:new ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag},toon:{uniforms:ln([Me.common,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.gradientmap,Me.fog,Me.lights,{emissive:{value:new ke(0)}}]),vertexShader:Ze.meshtoon_vert,fragmentShader:Ze.meshtoon_frag},matcap:{uniforms:ln([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,{matcap:{value:null}}]),vertexShader:Ze.meshmatcap_vert,fragmentShader:Ze.meshmatcap_frag},points:{uniforms:ln([Me.points,Me.fog]),vertexShader:Ze.points_vert,fragmentShader:Ze.points_frag},dashed:{uniforms:ln([Me.common,Me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ze.linedashed_vert,fragmentShader:Ze.linedashed_frag},depth:{uniforms:ln([Me.common,Me.displacementmap]),vertexShader:Ze.depth_vert,fragmentShader:Ze.depth_frag},normal:{uniforms:ln([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,{opacity:{value:1}}]),vertexShader:Ze.meshnormal_vert,fragmentShader:Ze.meshnormal_frag},sprite:{uniforms:ln([Me.sprite,Me.fog]),vertexShader:Ze.sprite_vert,fragmentShader:Ze.sprite_frag},background:{uniforms:{uvTransform:{value:new ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ze.background_vert,fragmentShader:Ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ot}},vertexShader:Ze.backgroundCube_vert,fragmentShader:Ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ze.cube_vert,fragmentShader:Ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ze.equirect_vert,fragmentShader:Ze.equirect_frag},distance:{uniforms:ln([Me.common,Me.displacementmap,{referencePosition:{value:new tt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ze.distance_vert,fragmentShader:Ze.distance_frag},shadow:{uniforms:ln([Me.lights,Me.fog,{color:{value:new ke(0)},opacity:{value:1}}]),vertexShader:Ze.shadow_vert,fragmentShader:Ze.shadow_frag}};gn.physical={uniforms:ln([gn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ot},clearcoatNormalScale:{value:new Gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ot},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ot},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ot},sheen:{value:0},sheenColor:{value:new ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ot},transmissionSamplerSize:{value:new Gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ot},attenuationDistance:{value:0},attenuationColor:{value:new ke(0)},specularColor:{value:new ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ot},anisotropyVector:{value:new Gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ot}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag};var yr={r:0,b:0,g:0},jh=new sn,Nc=new ot;Nc.set(-1,0,0,0,1,0,0,0,1);function Qh(e,t,n,i,a,r){let o=new ke(0),h=a===!0?0:1,u,f,l=null,g=0,x=null,p=new WeakMap,M=null;function b(E){let T=E.isScene===!0?E.background:null;if(T&&T.isTexture){let s=T.mapping;(s===Ui||s===pi||s===La||s===Pa)&&E.backgroundBlurriness>0&&T.isPMREMTexture===!1?T=c(E):T=t.get(T)}return T}function c(E){let T=E.background,s=p.get(E);s===void 0&&(s={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){s.texture.removeEventListener("dispose",s.onTextureDispose),s.texture=null,s.renderTarget.dispose(),s.renderTarget=null}},p.set(E,s));let A=E.backgroundBlurriness;if(s.texture!==T||s.version!==T.pmremVersion||s.blurriness!==A){let V=T.image;if(!(V&&(T.isCubeTexture===!0?V.length===6&&V.includes(void 0)===!1:V.height>0)))return null;M===null&&(M=new ks(e)),s.renderTarget=M.fromTexture(T,A,s.renderTarget),s.texture!==T&&(s.texture!==null&&s.texture.removeEventListener("dispose",s.onTextureDispose),T.addEventListener("dispose",s.onTextureDispose),s.texture=T),s.version=T.pmremVersion,s.blurriness=A}return s.renderTarget.texture}function d(E){let T=!1,s=b(E);s===null?U(o,h):s&&s.isColor&&(U(s,1),T=!0);let A=e.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(e.autoClear||T)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function w(E,T){let s=b(T);s&&s.isCubeTexture?(f===void 0&&(f=new Nt(new ai(1,1,1),new kt({name:"BackgroundCubeMaterial",uniforms:Rr(gn.backgroundCube.uniforms),vertexShader:gn.backgroundCube.vertexShader,fragmentShader:gn.backgroundCube.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(A,V,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(f)),f.material.uniforms.envMap.value=s,f.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(jh.makeRotationFromEuler(T.backgroundRotation)).transpose(),s.isRenderTargetTexture===!1&&f.material.uniforms.backgroundRotation.value.premultiply(Nc),f.material.toneMapped=Ut.getTransfer(s.colorSpace)!==Tt,(l!==s||g!==s.version||x!==e.toneMapping)&&(f.material.needsUpdate=!0,l=s,g=s.version,x=e.toneMapping),f.layers.enableAll(),E.unshift(f,f.geometry,f.material,0,0,null)):s&&s.isTexture&&(u===void 0&&(u=new Nt(new Xn(2,2),new kt({name:"BackgroundMaterial",uniforms:Rr(gn.background.uniforms),vertexShader:gn.background.vertexShader,fragmentShader:gn.background.fragmentShader,side:ui,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(u)),u.material.uniforms.t2D.value=s,u.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,u.material.toneMapped=Ut.getTransfer(s.colorSpace)!==Tt,s.matrixAutoUpdate===!0&&s.updateMatrix(),u.material.uniforms.uvTransform.value.copy(s.matrix),(l!==s||g!==s.version||x!==e.toneMapping)&&(u.material.needsUpdate=!0,l=s,g=s.version,x=e.toneMapping),u.layers.enableAll(),E.unshift(u,u.geometry,u.material,0,0,null))}function U(E,T){E.getRGB(yr,Os(e)),n.buffers.color.setClear(yr.r,yr.g,yr.b,T,r)}function S(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),p=new WeakMap,M!==null&&(M.dispose(),M=null)}return{getClearColor:function(){return o},setClearColor:function(E,T=1){o.set(E),h=T,U(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(E){h=E,U(o,h)},render:d,addToRenderList:w,dispose:S}}function Jh(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},a=x(null),r=a,o=!1;function h(y,N,L,k,ee){let j=!1,z=g(y,k,L,N);r!==z&&(r=z,f(r.object)),j=p(y,k,L,ee),j&&M(y,k,L,ee),ee!==null&&t.update(ee,e.ELEMENT_ARRAY_BUFFER),(j||o)&&(o=!1,S(y,N,L,k),ee!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(ee).buffer))}function u(){return e.createVertexArray()}function f(y){return e.bindVertexArray(y)}function l(y){return e.deleteVertexArray(y)}function g(y,N,L,k){let ee=k.wireframe===!0,j=i[N.id];j===void 0&&(j={},i[N.id]=j);let z=y.isInstancedMesh===!0?y.id:0,ne=j[z];ne===void 0&&(ne={},j[z]=ne);let Q=ne[L.id];Q===void 0&&(Q={},ne[L.id]=Q);let oe=Q[ee];return oe===void 0&&(oe=x(u()),Q[ee]=oe),oe}function x(y){let N=[],L=[],k=[];for(let ee=0;ee<n;ee++)N[ee]=0,L[ee]=0,k[ee]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:L,attributeDivisors:k,object:y,attributes:{},index:null}}function p(y,N,L,k){let ee=r.attributes,j=N.attributes,z=0,ne=L.getAttributes();for(let Q in ne)if(ne[Q].location>=0){let Fe=ee[Q],Be=j[Q];if(Be===void 0&&(Q==="instanceMatrix"&&y.instanceMatrix&&(Be=y.instanceMatrix),Q==="instanceColor"&&y.instanceColor&&(Be=y.instanceColor)),Fe===void 0||Fe.attribute!==Be||Be&&Fe.data!==Be.data)return!0;z++}return r.attributesNum!==z||r.index!==k}function M(y,N,L,k){let ee={},j=N.attributes,z=0,ne=L.getAttributes();for(let Q in ne)if(ne[Q].location>=0){let Fe=j[Q];Fe===void 0&&(Q==="instanceMatrix"&&y.instanceMatrix&&(Fe=y.instanceMatrix),Q==="instanceColor"&&y.instanceColor&&(Fe=y.instanceColor));let Be={};Be.attribute=Fe,Fe&&Fe.data&&(Be.data=Fe.data),ee[Q]=Be,z++}r.attributes=ee,r.attributesNum=z,r.index=k}function b(){let y=r.newAttributes;for(let N=0,L=y.length;N<L;N++)y[N]=0}function c(y){d(y,0)}function d(y,N){let L=r.newAttributes,k=r.enabledAttributes,ee=r.attributeDivisors;L[y]=1,k[y]===0&&(e.enableVertexAttribArray(y),k[y]=1),ee[y]!==N&&(e.vertexAttribDivisor(y,N),ee[y]=N)}function w(){let y=r.newAttributes,N=r.enabledAttributes;for(let L=0,k=N.length;L<k;L++)N[L]!==y[L]&&(e.disableVertexAttribArray(L),N[L]=0)}function U(y,N,L,k,ee,j,z){z===!0?e.vertexAttribIPointer(y,N,L,ee,j):e.vertexAttribPointer(y,N,L,k,ee,j)}function S(y,N,L,k){b();let ee=k.attributes,j=L.getAttributes(),z=N.defaultAttributeValues;for(let ne in j){let Q=j[ne];if(Q.location>=0){let oe=ee[ne];if(oe===void 0&&(ne==="instanceMatrix"&&y.instanceMatrix&&(oe=y.instanceMatrix),ne==="instanceColor"&&y.instanceColor&&(oe=y.instanceColor)),oe!==void 0){let Fe=oe.normalized,Be=oe.itemSize,lt=t.get(oe);if(lt===void 0)continue;let Y=lt.buffer,Se=lt.type,Ae=lt.bytesPerElement,Ne=Se===e.INT||Se===e.UNSIGNED_INT||oe.gpuType===wo;if(oe.isInterleavedBufferAttribute){let xe=oe.data,qe=xe.isInterleavedBuffer===!0?xe.stride:xe.itemSize,Yt=oe.offset;if(xe.isInstancedInterleavedBuffer||xe.isInstancedBufferAttribute){for(let $e=0;$e<Q.locationSize;$e++)d(Q.location+$e,xe.meshPerAttribute);y.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=xe.meshPerAttribute*xe.count)}else for(let $e=0;$e<Q.locationSize;$e++)c(Q.location+$e);e.bindBuffer(e.ARRAY_BUFFER,Y);for(let $e=0;$e<Q.locationSize;$e++)U(Q.location+$e,Be/Q.locationSize,Se,Fe,qe*Ae,(Yt+Be/Q.locationSize*$e)*Ae,Ne)}else{if(oe.isInstancedBufferAttribute){for(let xe=0;xe<Q.locationSize;xe++)d(Q.location+xe,oe.meshPerAttribute);y.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let xe=0;xe<Q.locationSize;xe++)c(Q.location+xe);e.bindBuffer(e.ARRAY_BUFFER,Y);for(let xe=0;xe<Q.locationSize;xe++)U(Q.location+xe,Be/Q.locationSize,Se,Fe,Be*Ae,Be/Q.locationSize*xe*Ae,Ne)}}else if(z!==void 0){let Fe=z[ne];if(Fe!==void 0)switch(Fe.length){case 2:e.vertexAttrib2fv(Q.location,Fe);break;case 3:e.vertexAttrib3fv(Q.location,Fe);break;case 4:e.vertexAttrib4fv(Q.location,Fe);break;default:e.vertexAttrib1fv(Q.location,Fe)}}}}w()}function E(){V();for(let y in i){let N=i[y];for(let L in N){let k=N[L];for(let ee in k){let j=k[ee];for(let z in j)l(j[z].object),delete j[z];delete k[ee]}}delete i[y]}}function T(y){if(i[y.id]===void 0)return;let N=i[y.id];for(let L in N){let k=N[L];for(let ee in k){let j=k[ee];for(let z in j)l(j[z].object),delete j[z];delete k[ee]}}delete i[y.id]}function s(y){for(let N in i){let L=i[N];for(let k in L){let ee=L[k];if(ee[y.id]===void 0)continue;let j=ee[y.id];for(let z in j)l(j[z].object),delete j[z];delete ee[y.id]}}}function A(y){for(let N in i){let L=i[N],k=y.isInstancedMesh===!0?y.id:0,ee=L[k];if(ee!==void 0){for(let j in ee){let z=ee[j];for(let ne in z)l(z[ne].object),delete z[ne];delete ee[j]}delete L[k],Object.keys(L).length===0&&delete i[N]}}}function V(){D(),o=!0,r!==a&&(r=a,f(r.object))}function D(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:h,reset:V,resetDefaultState:D,dispose:E,releaseStatesOfGeometry:T,releaseStatesOfObject:A,releaseStatesOfProgram:s,initAttributes:b,enableAttribute:c,disableUnusedAttributes:w}}function em(e,t,n){let i;function a(u){i=u}function r(u,f){e.drawArrays(i,u,f),n.update(f,i,1)}function o(u,f,l){l!==0&&(e.drawArraysInstanced(i,u,f,l),n.update(f,i,l))}function h(u,f,l){if(l===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,u,0,f,0,l);let x=0;for(let p=0;p<l;p++)x+=f[p];n.update(x,i,1)}this.setMode=a,this.render=r,this.renderInstances=o,this.renderMultiDraw=h}function tm(e,t,n,i){let a;function r(){if(a!==void 0)return a;if(t.has("EXT_texture_filter_anisotropic")===!0){let s=t.get("EXT_texture_filter_anisotropic");a=e.getParameter(s.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function o(s){return!(s!==ti&&i.convert(s)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function h(s){let A=s===zn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(s!==Dn&&s!==Vn&&!A&&i.convert(s)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function u(s){if(s==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";s="mediump"}return s==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let f=n.precision!==void 0?n.precision:"highp",l=u(f);l!==f&&(vt("WebGLRenderer:",f,"not supported, using",l,"instead."),f=l);let g=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),x=n.logarithmicDepthBuffer===!0&&g===!1;n.reversedDepthBuffer===!0&&g===!1&&vt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),n.logarithmicDepthBuffer===!0&&g===!0&&vt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),M=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=e.getParameter(e.MAX_TEXTURE_SIZE),c=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),d=e.getParameter(e.MAX_VERTEX_ATTRIBS),w=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),U=e.getParameter(e.MAX_VARYING_VECTORS),S=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),E=e.getParameter(e.MAX_SAMPLES),T=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:u,textureFormatReadable:o,textureTypeReadable:h,precision:f,logarithmicDepthBuffer:x,reversedDepthBuffer:g,maxTextures:p,maxVertexTextures:M,maxTextureSize:b,maxCubemapSize:c,maxAttributes:d,maxVertexUniforms:w,maxVaryings:U,maxFragmentUniforms:S,maxSamples:E,samples:T}}function nm(e){let t=this,n=null,i=0,a=!1,r=!1,o=new ic,h=new ot,u={value:null,needsUpdate:!1};this.uniform=u,this.numPlanes=0,this.numIntersection=0,this.init=function(g,x){let p=g.length!==0||x||i!==0||a;return a=x,i=g.length,p},this.beginShadows=function(){r=!0,l(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(g,x){n=l(g,x,0)},this.setState=function(g,x,p){let M=g.clippingPlanes,b=g.clipIntersection,c=g.clipShadows,d=e.get(g);if(!a||M===null||M.length===0||r&&!c)r?l(null):f();else{let w=r?0:i,U=w*4,S=d.clippingState||null;u.value=S,S=l(M,x,U,p);for(let E=0;E!==U;++E)S[E]=n[E];d.clippingState=S,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=w}};function f(){u.value!==n&&(u.value=n,u.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function l(g,x,p,M){let b=g!==null?g.length:0,c=null;if(b!==0){if(c=u.value,M!==!0||c===null){let d=p+b*4,w=x.matrixWorldInverse;h.getNormalMatrix(w),(c===null||c.length<d)&&(c=new Float32Array(d));for(let U=0,S=p;U!==b;++U,S+=4)o.copy(g[U]).applyMatrix4(w,h),o.normal.toArray(c,S),c[S+3]=o.constant}u.value=c,u.needsUpdate=!0}return t.numPlanes=b,t.numIntersection=0,c}}var mc=256,im=3,am=20,Ic=256,Oc=16,rm=3,om=new tt,sm=new ke,ra=class e{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Pr(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,n=0,i=.1,a=100,r={}){let{size:o=256,position:h=om}=r,u=this._renderer;this._setSize(o);let f=this._allocateTarget(),l=this._getSourceTarget(!0);n>0&&(l.texture.mipmapsAutoUpdate=!1);let g=u.autoClear,x=u.autoClearColor,p=u.autoClearDepth,M=u.autoClearStencil,b=t.background;u.autoClear=!0,u.autoClearColor=!0,u.autoClearDepth=!0,u.autoClearStencil=!0,b===null&&(t.background=u.getClearColor(sm));let c=new Cr(i,a,l);return c.position.copy(h),c.update(u,t),u.autoClear=g,u.autoClearColor=x,u.autoClearDepth=p,u.autoClearStencil=M,t.background=b,n>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(f,n)),this._applyPMREM(f),f}fromEquirectangular(t,n=null){return this._fromTexture(t,n)}fromCubemap(t,n=null){return this._fromTexture(t,n)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,n){return n>0?1-Math.sqrt(1-t/n):0}_setSize(t){this._cubeSize=Math.max(mc,Er(t))}_fromTexture(t,n){t.mapping===Ui||t.mapping===pi?this._setSize(t.image.length===0?mc:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=n||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,n=Dr(t,!1,!1),i=Math.log2(t)-im;for(let a=0;a<=i;a++)n.texture.mipmaps.push({width:t>>a,height:t>>a});return n.texture.name="PMREM",n.texture.isPMREMTexture=!0,n}_getSourceTarget(t=!1){let n=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==n||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Dr(n,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=lm(),this._integrationMaterial=fm());let n=this._cubeSize,i=t.texture.mipmaps.length-1,a=this._ggxMaterial.uniforms;a.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(n/Oc);for(let o=0;o<=i;o++){let h=e.lodToRoughness(o,i);if(o>i-rm)r.roughness.value=h,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let u=h>0?Math.log2(n)+.5*Math.log2(6/(Ic*Math.pow(h,4)))+.5:0;a.roughness.value=h,a.lodBias.value=u,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,n){this._blurMaterial===null&&(this._blurMaterial=cm());let i=this._blurMaterial,a=i.uniforms,r=this._sourceTarget;a.sigma.value=Math.min(n,Math.PI)/Math.SQRT2,a.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),a.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function lm(){return oa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ic}u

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
	`)}function fm(){return oa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Oc}},`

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
	`)}function cm(){return oa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${am}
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
	`)}function dm(e){let t=new WeakMap,n=new WeakMap,i=null;function a(x,p=!1){return x==null?null:p?o(x):r(x)}function r(x){if(x&&x.isTexture){let p=x.mapping;if(p===La||p===Pa)if(t.has(x)){let M=t.get(x).texture;return h(M,x.mapping)}else{let M=x.image;if(M&&M.height>0){let b=new Ga(M.height);return b.fromEquirectangularTexture(e,x),t.set(x,b),x.addEventListener("dispose",f),h(b.texture,x.mapping)}else return null}}return x}function o(x){if(x&&x.isTexture&&x.isPMREMTexture!==!0){let p=x.mapping,M=p===La||p===Pa,b=p===Ui||p===pi;if(M||b){let c=n.get(x),d=c!==void 0?c.texture.pmremVersion:0;if(x.isRenderTargetTexture&&x.pmremVersion!==d)return i===null&&(i=new ra(e)),c=M?i.fromEquirectangular(x,c):i.fromCubemap(x,c),c.texture.pmremVersion=x.pmremVersion,n.set(x,c),c.texture;if(c!==void 0)return c.texture;{let w=x.image;return M&&w&&w.height>0||b&&w&&u(w)?(i===null&&(i=new ra(e)),c=M?i.fromEquirectangular(x):i.fromCubemap(x),c.texture.pmremVersion=x.pmremVersion,n.set(x,c),x.addEventListener("dispose",l),c.texture):null}}}return x}function h(x,p){return p===La?x.mapping=Ui:p===Pa&&(x.mapping=pi),x}function u(x){let p=0,M=6;for(let b=0;b<M;b++)x[b]!==void 0&&p++;return p===M}function f(x){let p=x.target;p.removeEventListener("dispose",f);let M=t.get(p);M!==void 0&&(t.delete(p),M.dispose())}function l(x){let p=x.target;p.removeEventListener("dispose",l);let M=n.get(p);M!==void 0&&(n.delete(p),M.dispose())}function g(){t=new WeakMap,n=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:a,dispose:g}}function um(e){let t={};function n(i){if(t[i]!==void 0)return t[i];let a=e.getExtension(i);return t[i]=a,a}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let a=n(i);return a===null&&vs("WebGLRenderer: "+i+" extension not supported."),a}}}function pm(e,t,n,i){let a={},r=new WeakMap,o=new FinalizationRegistry(M=>delete a[M]);function h(M){u(M.target)}function u(M){M.index!==null&&t.remove(M.index);for(let c in M.attributes)t.remove(M.attributes[c]);M.removeEventListener("dispose",h),delete a[M.id],o.unregister(M);let b=r.get(M);b&&(t.remove(b),r.delete(M)),i.releaseStatesOfGeometry(M),M.isInstancedBufferGeometry===!0&&delete M._maxInstanceCount,n.memory.geometries--}function f(M,b){return a[b.id]!==void 0||(b.addEventListener("dispose",h),a[b.id]=new WeakRef(b),o.register(b,b.id,b),n.memory.geometries++),b}function l(M){let b=M.attributes;for(let c in b)t.update(b[c],e.ARRAY_BUFFER)}function g(M){let b=M.index,c=M.attributes.position,d=0;if(c===void 0)return;let w=b!==null?b.count:c.count-1,U=c.count>=65535?nc:tc,S=new U(Math.ceil(w/3)*6,1),E=S.array;if(b!==null){let s=b.array;d=b.version;for(let A=0,V=0;A<w;A+=3){let D=s[A+0],y=s[A+1],N=s[A+2];E[V++]=D,E[V++]=y,E[V++]=y,E[V++]=N,E[V++]=N,E[V++]=D}}else{d=c.version;for(let s=0,A=0;s<w;s+=3){let V=s+0,D=s+1,y=s+2;E[A++]=V,E[A++]=D,E[A++]=D,E[A++]=y,E[A++]=y,E[A++]=V}}S.version=d;let T=r.get(M);T&&t.remove(T),r.set(M,S)}function x(M){let b=r.get(M);if(b){let c=M.index;c!==null&&b.version<c.version&&g(M)}else g(M);return r.get(M)}function p(){for(let M in a){let b=a[M].deref();b!==void 0&&u(b)}}return{get:f,update:l,getWireframeAttribute:x,dispose:p}}function hm(e,t,n){let i;function a(g){i=g}let r,o;function h(g){r=g.type,o=g.bytesPerElement}function u(g,x){e.drawElements(i,x,r,g*o),n.update(x,i,1)}function f(g,x,p){p!==0&&(e.drawElementsInstanced(i,x,r,g*o,p),n.update(x,i,p))}function l(g,x,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,x,0,r,g,0,p);let b=0;for(let c=0;c<p;c++)b+=x[c];n.update(b,i,1)}this.setMode=a,this.setIndex=h,this.render=u,this.renderInstances=f,this.renderMultiDraw=l}function mm(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,h){switch(n.calls++,o){case e.TRIANGLES:n.triangles+=h*(r/3);break;case e.LINES:n.lines+=h*(r/2);break;case e.LINE_STRIP:n.lines+=h*(r-1);break;case e.LINE_LOOP:n.lines+=h*r;break;case e.POINTS:n.points+=h*r;break;default:yt("WebGLInfo: Unknown draw mode:",o);break}}function a(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:a,update:i}}function gm(e,t,n){let i=new WeakMap,a=new on;function r(o,h,u){let f=o.morphTargetInfluences,l=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,g=l!==void 0?l.length:0,x=i.get(h);if(x===void 0||x.count!==g){let V=function(){s.dispose(),i.delete(h),h.removeEventListener("dispose",V)};x!==void 0&&x.texture.dispose();let p=h.morphAttributes.position!==void 0,M=h.morphAttributes.normal!==void 0,b=h.morphAttributes.color!==void 0,c=h.morphAttributes.position||[],d=h.morphAttributes.normal||[],w=h.morphAttributes.color||[],U=0;p===!0&&(U=1),M===!0&&(U=2),b===!0&&(U=3);let S=h.attributes.position.count*U,E=1;S>t.maxTextureSize&&(E=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let T=new Float32Array(S*E*4*g),s=new xs(T,S,E,g);s.type=Vn,s.needsUpdate=!0;let A=U*4;for(let D=0;D<g;D++){let y=c[D],N=d[D],L=w[D],k=S*E*4*D;for(let ee=0;ee<y.count;ee++){let j=ee*A;p===!0&&(a.fromBufferAttribute(y,ee),T[k+j+0]=a.x,T[k+j+1]=a.y,T[k+j+2]=a.z,T[k+j+3]=0),M===!0&&(a.fromBufferAttribute(N,ee),T[k+j+4]=a.x,T[k+j+5]=a.y,T[k+j+6]=a.z,T[k+j+7]=0),b===!0&&(a.fromBufferAttribute(L,ee),T[k+j+8]=a.x,T[k+j+9]=a.y,T[k+j+10]=a.z,T[k+j+11]=L.itemSize===4?a.w:1)}}x={count:g,texture:s,size:new Gt(S,E)},i.set(h,x),h.addEventListener("dispose",V)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)u.getUniforms().setValue(e,"morphTexture",o.morphTexture,n);else{let p=0;for(let b=0;b<f.length;b++)p+=f[b];let M=h.morphTargetsRelative?1:1-p;u.getUniforms().setValue(e,"morphTargetBaseInfluence",M),u.getUniforms().setValue(e,"morphTargetInfluences",f)}u.getUniforms().setValue(e,"morphTargetsTexture",x.texture,n),u.getUniforms().setValue(e,"morphTargetsTextureSize",x.size)}return{update:r}}function _m(e,t,n,i,a){let r=new WeakMap;function o(f){let l=a.render.frame,g=f.geometry,x=t.get(f,g);if(r.get(x)!==l&&(t.update(x),r.set(x,l)),f.isInstancedMesh&&(f.hasEventListener("dispose",u)===!1&&f.addEventListener("dispose",u),r.get(f)!==l&&(n.update(f.instanceMatrix,e.ARRAY_BUFFER),f.instanceColor!==null&&n.update(f.instanceColor,e.ARRAY_BUFFER),r.set(f,l))),f.isSkinnedMesh){let p=f.skeleton;r.get(p)!==l&&(p.update(),r.set(p,l))}return x}function h(){r=new WeakMap}function u(f){let l=f.target;l.removeEventListener("dispose",u),i.releaseStatesOfObject(l),n.remove(l.instanceMatrix),l.instanceColor!==null&&n.remove(l.instanceColor)}return{update:o,dispose:h}}var vm={[Mo]:"LINEAR_TONE_MAPPING",[So]:"REINHARD_TONE_MAPPING",[Eo]:"CINEON_TONE_MAPPING",[To]:"ACES_FILMIC_TONE_MAPPING",[Ao]:"AGX_TONE_MAPPING",[ya]:"NEUTRAL_TONE_MAPPING",[bo]:"CUSTOM_TONE_MAPPING"};function xm(e,t,n,i,a,r){let o=new Un(t,n,{type:e,depthBuffer:a,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),h=null,u=null,f=null,l=new jt;l.setAttribute("position",new mi([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute("uv",new mi([0,2,0,0,2,0],2));let g=new sc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),x=new Nt(l,g),p=new cc(-1,1,1,-1,0,1),M=null,b=null,c=!1,d,w=null,U=[],S=!1,E=performance.now();this.setSize=function(T,s){o.setSize(T,s),h!==null&&h.setSize(T,s),u!==null&&u.setSize(T,s);for(let A=0;A<U.length;A++){let V=U[A];V.setSize&&V.setSize(T,s)}},this.setEffects=function(T){U=T,S=U.length>0&&U[0].isRenderPass===!0;let s=o.width,A=o.height;U.length>0&&h===null&&(h=new Un(s,A,{type:zn,depthBuffer:!1,stencilBuffer:!1}),u=new Un(s,A,{type:zn,depthBuffer:!1,stencilBuffer:!1}));let V=a===!0&&U.some(D=>D.needsDepthTexture===!0);V!==(o.depthTexture!==null)&&(V===!0&&f===null&&(f=new ia(s,A),r===!0&&(f.format=ni,f.type=Ni)),o.dispose(),o.depthTexture=V?f:null,o.resolveDepthBuffer=V,o.storeMultisampledDepthBuffer=V);for(let D=0;D<U.length;D++){let y=U[D];y.setSize&&y.setSize(s,A),V&&y.needsDepthTexture===!0&&y.setDepthTexture&&y.setDepthTexture(f)}},this.begin=function(T,s){if(c||T.toneMapping===Hn&&U.length===0)return!1;if(w=s,s!==null){let A=s.width,V=s.height;(o.width!==A||o.height!==V)&&this.setSize(A,V)}return S===!1&&T.setRenderTarget(o),d=T.toneMapping,T.toneMapping=Hn,!0},this.hasRenderPass=function(){return S},this.end=function(T){T.toneMapping=d,c=!0;let s=performance.now(),A=(s-E)/1e3;E=s;let V=o,D=h;for(let y=0;y<U.length;y++){let N=U[y];N.enabled!==!1&&(N.render(T,D,V,A),N.needsSwap!==!1&&(V=D,D=D===h?u:h))}if(M!==T.outputColorSpace||b!==T.toneMapping){M=T.outputColorSpace,b=T.toneMapping,g.defines={},Ut.getTransfer(M)===Tt&&(g.defines.SRGB_TRANSFER="");let y=vm[b];y&&(g.defines[y]=""),g.needsUpdate=!0}g.uniforms.tDiffuse.value=V.texture,T.setRenderTarget(w),T.render(x,p),w=null,c=!1},this.isCompositing=function(){return c},this.dispose=function(){o.dispose(),h!==null&&h.dispose(),u!==null&&u.dispose(),f!==null&&f.dispose(),l.dispose(),g.dispose()}}var Fc=new Qf,Bc=new ia(1,1),Gc=new ws(1),kc=new xs,Hc=new Jf,Vc=new As,gc=[],_c=[],vc=new Float32Array(16),xc=new Float32Array(9),Mc=new Float32Array(4);function sa(e,t,n){let i=e[0];if(i<=0||i>0)return e;let a=t*n,r=gc[a];if(r===void 0&&(r=new Float32Array(a),gc[a]=r),t!==0){i.toArray(r,0);for(let o=1,h=0;o!==t;++o)h+=n,e[o].toArray(r,h)}return r}function Vt(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function zt(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function Nr(e,t){let n=_c[t];n===void 0&&(n=new Int32Array(t),_c[t]=n);for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function Mm(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Sm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Vt(n,t))return;e.uniform2fv(this.addr,t),zt(n,t)}}function Em(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Vt(n,t))return;e.uniform3fv(this.addr,t),zt(n,t)}}function Tm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Vt(n,t))return;e.uniform4fv(this.addr,t),zt(n,t)}}function bm(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Vt(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),zt(n,t)}else{if(Vt(n,i))return;Mc.set(i),e.uniformMatrix2fv(this.addr,!1,Mc),zt(n,i)}}function Am(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Vt(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),zt(n,t)}else{if(Vt(n,i))return;xc.set(i),e.uniformMatrix3fv(this.addr,!1,xc),zt(n,i)}}function Rm(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Vt(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),zt(n,t)}else{if(Vt(n,i))return;vc.set(i),e.uniformMatrix4fv(this.addr,!1,vc),zt(n,i)}}function wm(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Cm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Vt(n,t))return;e.uniform2iv(this.addr,t),zt(n,t)}}function ym(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Vt(n,t))return;e.uniform3iv(this.addr,t),zt(n,t)}}function Lm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Vt(n,t))return;e.uniform4iv(this.addr,t),zt(n,t)}}function Pm(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Dm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Vt(n,t))return;e.uniform2uiv(this.addr,t),zt(n,t)}}function Um(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Vt(n,t))return;e.uniform3uiv(this.addr,t),zt(n,t)}}function Nm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Vt(n,t))return;e.uniform4uiv(this.addr,t),zt(n,t)}}function Ir(e){return e.version===0&&(e.compareFunction=hs,e.needsUpdate=!0),e}function Im(e,t,n){let i=this.cache,a=n.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a);let r;this.type===e.SAMPLER_2D_SHADOW?r=Ir(Bc):r=Fc,n.setTexture2D(t||r,a)}function Om(e,t,n){let i=this.cache,a=n.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a),n.setTexture3D(t||Hc,a)}function Fm(e,t,n){let i=this.cache,a=n.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a);let r;this.type===e.SAMPLER_CUBE_SHADOW?r=Ir(Gc):r=Vc,n.setTextureCube(t||r,a)}function Bm(e,t,n){let i=this.cache,a=n.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a),n.setTexture2DArray(t||kc,a)}function Gm(e){switch(e){case 5126:return Mm;case 35664:return Sm;case 35665:return Em;case 35666:return Tm;case 35674:return bm;case 35675:return Am;case 35676:return Rm;case 5124:case 35670:return wm;case 35667:case 35671:return Cm;case 35668:case 35672:return ym;case 35669:case 35673:return Lm;case 5125:return Pm;case 36294:return Dm;case 36295:return Um;case 36296:return Nm;case 35678:case 36198:case 36298:case 36306:case 35682:return Im;case 35679:case 36299:case 36307:return Om;case 35680:case 36300:case 36308:case 36293:return Fm;case 36289:case 36303:case 36311:case 36292:return Bm}}function km(e,t){e.uniform1fv(this.addr,t)}function Hm(e,t){let n=sa(t,this.size,2);e.uniform2fv(this.addr,n)}function Vm(e,t){let n=sa(t,this.size,3);e.uniform3fv(this.addr,n)}function zm(e,t){let n=sa(t,this.size,4);e.uniform4fv(this.addr,n)}function Wm(e,t){let n=sa(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Xm(e,t){let n=sa(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function qm(e,t){let n=sa(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function $m(e,t){e.uniform1iv(this.addr,t)}function Km(e,t){e.uniform2iv(this.addr,t)}function Ym(e,t){e.uniform3iv(this.addr,t)}function Zm(e,t){e.uniform4iv(this.addr,t)}function jm(e,t){e.uniform1uiv(this.addr,t)}function Qm(e,t){e.uniform2uiv(this.addr,t)}function Jm(e,t){e.uniform3uiv(this.addr,t)}function e0(e,t){e.uniform4uiv(this.addr,t)}function t0(e,t,n){let i=this.cache,a=t.length,r=Nr(n,a);Vt(i,r)||(e.uniform1iv(this.addr,r),zt(i,r));let o;this.type===e.SAMPLER_2D_SHADOW?o=Ir(Bc):o=Fc;for(let h=0;h!==a;++h)n.setTexture2D(t[h]||o,r[h])}function n0(e,t,n){let i=this.cache,a=t.length,r=Nr(n,a);Vt(i,r)||(e.uniform1iv(this.addr,r),zt(i,r));for(let o=0;o!==a;++o)n.setTexture3D(t[o]||Hc,r[o])}function i0(e,t,n){let i=this.cache,a=t.length,r=Nr(n,a);Vt(i,r)||(e.uniform1iv(this.addr,r),zt(i,r));let o;this.type===e.SAMPLER_CUBE_SHADOW?o=Ir(Gc):o=Vc;for(let h=0;h!==a;++h)n.setTextureCube(t[h]||o,r[h])}function a0(e,t,n){let i=this.cache,a=t.length,r=Nr(n,a);Vt(i,r)||(e.uniform1iv(this.addr,r),zt(i,r));for(let o=0;o!==a;++o)n.setTexture2DArray(t[o]||kc,r[o])}function r0(e){switch(e){case 5126:return km;case 35664:return Hm;case 35665:return Vm;case 35666:return zm;case 35674:return Wm;case 35675:return Xm;case 35676:return qm;case 5124:case 35670:return $m;case 35667:case 35671:return Km;case 35668:case 35672:return Ym;case 35669:case 35673:return Zm;case 5125:return jm;case 36294:return Qm;case 36295:return Jm;case 36296:return e0;case 35678:case 36198:case 36298:case 36306:case 35682:return t0;case 35679:case 36299:case 36307:return n0;case 35680:case 36300:case 36308:case 36293:return i0;case 36289:case 36303:case 36311:case 36292:return a0}}var Hs=class{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.setValue=Gm(n.type)}},Vs=class{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=r0(n.type)}},zs=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,n,i){let a=this.seq;for(let r=0,o=a.length;r!==o;++r){let h=a[r];h.setValue(t,n[h.id],i)}}},Bs=/(\w+)(\])?(\[|\.)?/g;function Sc(e,t){e.seq.push(t),e.map[t.id]=t}function o0(e,t,n){let i=e.name,a=i.length;for(Bs.lastIndex=0;;){let r=Bs.exec(i),o=Bs.lastIndex,h=r[1],u=r[2]==="]",f=r[3];if(u&&(h=h|0),f===void 0||f==="["&&o+2===a){Sc(n,f===void 0?new Hs(h,e,t):new Vs(h,e,t));break}else{let g=n.map[h];g===void 0&&(g=new zs(h),Sc(n,g)),n=g}}}var aa=class{constructor(t,n){this.seq=[],this.map={};let i=t.getProgramParameter(n,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let h=t.getActiveUniform(n,o),u=t.getUniformLocation(n,h.name);o0(h,u,this)}let a=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?a.push(o):r.push(o);a.length>0&&(this.seq=a.concat(r))}setValue(t,n,i,a){let r=this.map[n];r!==void 0&&r.setValue(t,i,a)}setOptional(t,n,i){let a=n[i];a!==void 0&&this.setValue(t,i,a)}static upload(t,n,i,a){for(let r=0,o=n.length;r!==o;++r){let h=n[r],u=i[h.id];u.needsUpdate!==!1&&h.setValue(t,u.value,a)}}static seqWithValue(t,n){let i=[];for(let a=0,r=t.length;a!==r;++a){let o=t[a];o.id in n&&i.push(o)}return i}};function Ec(e,t,n){let i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}var s0=37297,l0=0;function f0(e,t){let n=e.split(`
`),i=[],a=Math.max(t-6,0),r=Math.min(t+6,n.length);for(let o=a;o<r;o++){let h=o+1;i.push(`${h===t?">":" "} ${h}: ${n[o]}`)}return i.join(`
`)}var Tc=new ot;function c0(e){Ut._getMatrix(Tc,Ut.workingColorSpace,e);let t=`mat3( ${Tc.elements.map(n=>n.toFixed(4))} )`;switch(Ut.getTransfer(e)){case ds:return[t,"LinearTransferOETF"];case Tt:return[t,"sRGBTransferOETF"];default:return vt("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function bc(e,t,n){let i=e.getShaderParameter(t,e.COMPILE_STATUS),r=(e.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let h=parseInt(o[1]);return n.toUpperCase()+`

`+r+`

`+f0(e.getShaderSource(t),h)}else return r}function d0(e,t){let n=c0(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var u0={[Mo]:"Linear",[So]:"Reinhard",[Eo]:"Cineon",[To]:"ACESFilmic",[Ao]:"AgX",[ya]:"Neutral",[bo]:"Custom"};function p0(e,t){let n=u0[t];return n===void 0?(vt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var Lr=new tt;function h0(){Ut.getLuminanceCoefficients(Lr);let e=Lr.x.toFixed(4),t=Lr.y.toFixed(4),n=Lr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function m0(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ba).join(`
`)}function g0(e){let t=[];for(let n in e){let i=e[n];i!==!1&&t.push("#define "+n+" "+i)}return t.join(`
`)}function _0(e,t){let n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let a=0;a<i;a++){let r=e.getActiveAttrib(t,a),o=r.name,h=1;r.type===e.FLOAT_MAT2&&(h=2),r.type===e.FLOAT_MAT3&&(h=3),r.type===e.FLOAT_MAT4&&(h=4),n[o]={type:r.type,location:e.getAttribLocation(t,o),locationSize:h}}return n}function Ba(e){return e!==""}function Ac(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Rc(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var v0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ws(e){return e.replace(v0,x0)}function x0(e,t){let n=Ze[t];if(n===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Ws(n)}var M0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wc(e){return e.replace(M0,S0)}function S0(e,t,n,i){let a="";for(let r=parseInt(t);r<parseInt(n);r++)a+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return a}function Cc(e){let t=`precision ${e.precision} float;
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
	`;return e.precision==="highp"?t+=`
#define HIGH_PRECISION`:e.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var E0={[Pi]:"SHADOWMAP_TYPE_PCF",[Ji]:"SHADOWMAP_TYPE_VSM"};function T0(e){return E0[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var b0={[pi]:"ENVMAP_MODE_REFRACTION"};function A0(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":b0[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var R0={[wf]:"ENVMAP_BLENDING_MULTIPLY",[Cf]:"ENVMAP_BLENDING_MIX",[yf]:"ENVMAP_BLENDING_ADD"};function w0(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":R0[e.combine]||"ENVMAP_BLENDING_NONE"}function C0(e,t,n,i){let a=e.getContext(),r=n.defines,o=n.vertexShader,h=n.fragmentShader,u=T0(n),f=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",l=A0(n),g=w0(n),x=m0(n),p=g0(r),M=a.createProgram(),b,c,d=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(b=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p].filter(Ba).join(`
`),b.length>0&&(b+=`
`),c=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p].filter(Ba).join(`
`),c.length>0&&(c+=`
`)):(b=[Cc(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+l:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+u:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ba).join(`
`),c=[Cc(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+f:"",n.envMap?"#define "+l:"",n.envMap?"#define "+g:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+u:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Hn?"#define TONE_MAPPING":"",n.toneMapping!==Hn?Ze.tonemapping_pars_fragment:"",n.toneMapping!==Hn?p0("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",Ze.colorspace_pars_fragment,d0("linearToOutputTexel",n.outputColorSpace),h0(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Ba).join(`
`)),o=Ws(o),o=Ac(o,n),o=Rc(o,n),h=Ws(h),h=Ac(h,n),h=Rc(h,n),o=wc(o),h=wc(h),n.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,b=[x,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,c=["#define varying in",n.glslVersion===ms?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===ms?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+c);let w=d+b+o,U=d+c+h,S=Ec(a,a.VERTEX_SHADER,w),E=Ec(a,a.FRAGMENT_SHADER,U);a.attachShader(M,S),a.attachShader(M,E),n.index0AttributeName!==void 0?a.bindAttribLocation(M,0,n.index0AttributeName):n.hasPositionAttribute===!0&&a.bindAttribLocation(M,0,"position"),a.linkProgram(M);function T(D){if(e.debug.checkShaderErrors){let y=a.getProgramInfoLog(M)||"",N=a.getShaderInfoLog(S)||"",L=a.getShaderInfoLog(E)||"",k=y.trim(),ee=N.trim(),j=L.trim(),z=!0,ne=!0;if(a.getProgramParameter(M,a.LINK_STATUS)===!1)if(z=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(a,M,S,E);else{let Q=bc(a,S,"vertex"),oe=bc(a,E,"fragment");yt("WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(M,a.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+k+`
`+Q+`
`+oe)}else k!==""?vt("WebGLProgram: Program Info Log:",k):(ee===""||j==="")&&(ne=!1);ne&&(D.diagnostics={runnable:z,programLog:k,vertexShader:{log:ee,prefix:b},fragmentShader:{log:j,prefix:c}})}a.deleteShader(S),a.deleteShader(E),s=new aa(a,M),A=_0(a,M)}let s;this.getUniforms=function(){return s===void 0&&T(this),s};let A;this.getAttributes=function(){return A===void 0&&T(this),A};let V=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return V===!1&&(V=a.getProgramParameter(M,s0)),V},this.destroy=function(){i.releaseStatesOfProgram(this),a.deleteProgram(M),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=l0++,this.cacheKey=t,this.usedTimes=1,this.program=M,this.vertexShader=S,this.fragmentShader=E,this}var y0=0,Xs=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,n,i){let a=this._getShaderCacheForMaterial(t);return a.has(n)===!1&&(a.add(n),n.usedTimes++),a.has(i)===!1&&(a.add(i),i.usedTimes++),this}remove(t){let n=this.materialCache.get(t);for(let i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let n=this.materialCache,i=n.get(t);return i===void 0&&(i=new Set,n.set(t,i)),i}_getShaderStage(t){let n=this.shaderCache,i=n.get(t);return i===void 0&&(i=new qs(t),n.set(t,i)),i}},qs=class{constructor(t){this.id=y0++,this.code=t,this.usedTimes=0}};function L0(e){return e===Oi||e===xr||e===Mr}function P0(e,t,n,i,a,r){let o=new ec,h=new Xs,u=new Set,f=[],l=new Map,g=i.logarithmicDepthBuffer,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(s){return u.add(s),s===0?"uv":`uv${s}`}function M(s,A,V,D,y,N){let L=D.fog,k=y.geometry,ee=s.isMeshStandardMaterial||s.isMeshLambertMaterial||s.isMeshPhongMaterial?D.environment:null,j=s.isMeshStandardMaterial||s.isMeshLambertMaterial&&!s.envMap||s.isMeshPhongMaterial&&!s.envMap,z=t.get(s.envMap||ee,j),ne=x[s.type],Q=i.precision;s.precision!==null&&(Q=i.getMaxPrecision(s.precision),Q!==s.precision&&vt("WebGLProgram.getParameters:",s.precision,"not supported, using",Q,"instead."));let oe=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,Fe=oe!==void 0?oe.length:0,Be=0;k.morphAttributes.position!==void 0&&(Be=1),k.morphAttributes.normal!==void 0&&(Be=2),k.morphAttributes.color!==void 0&&(Be=3);let lt,Y,Se,Ae;if(ne){let ve=gn[ne];lt=ve.vertexShader,Y=ve.fragmentShader}else{lt=s.vertexShader,Y=s.fragmentShader;let ve=h.getVertexShaderStage(s),Qe=h.getFragmentShaderStage(s);h.update(s,ve,Qe),Se=ve.id,Ae=Qe.id}let Ne=e.getRenderTarget(),xe=e.state.buffers.depth.getReversed(),qe=y.isInstancedMesh===!0,Yt=y.isBatchedMesh===!0,$e=!!s.map,it=!!s.matcap,St=!!z,Ye=St&&z.isPMREMTexture===!0,Pt=!!s.aoMap,At=!!s.lightMap,Qt=!!s.bumpMap&&s.wireframe===!1,Rt=!!s.normalMap,un=!!s.displacementMap,Ft=!!s.emissiveMap,Ot=!!s.metalnessMap,Dt=!!s.roughnessMap,an=s.anisotropy>0,v=s.clearcoat>0,Z=s.diffuseRoughness>0,H=s.dispersion>0,ce=s.retroreflectivity>0,$=s.iridescence>0,at=s.sheen>0,Pe=s.transmission>0,Te=an&&!!s.anisotropyMap,R=v&&!!s.clearcoatMap,m=v&&!!s.clearcoatNormalMap,I=v&&!!s.clearcoatRoughnessMap,te=Z&&!!s.diffuseRoughnessMap,K=$&&!!s.iridescenceMap,fe=$&&!!s.iridescenceThicknessMap,ue=at&&!!s.sheenColorMap,X=at&&!!s.sheenRoughnessMap,q=!!s.specularMap,de=!!s.specularColorMap,Re=!!s.specularIntensityMap,C=Pe&&!!s.transmissionMap,W=Pe&&!!s.thicknessMap,ie=!!s.gradientMap,se=!!s.alphaMap,me=s.alphaTest>0,_e=!!s.alphaHash,We=!!s.extensions,ae=Hn;s.toneMapped&&(Ne===null||Ne.isXRRenderTarget===!0)&&(ae=e.toneMapping);let je=Ye?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Ge={shaderID:ne,shaderType:s.type,shaderName:s.name,vertexShader:lt,fragmentShader:Y,defines:s.defines,customVertexShaderID:Se,customFragmentShaderID:Ae,isRawShaderMaterial:s.isRawShaderMaterial===!0,glslVersion:s.glslVersion,precision:Q,batching:Yt,batchingColor:Yt&&y._colorsTexture!==null,instancing:qe,instancingColor:qe&&y.instanceColor!==null,instancingMorph:qe&&y.morphTexture!==null,outputColorSpace:Ne===null?e.outputColorSpace:Ne.isXRRenderTarget===!0?Ne.texture.colorSpace:Ut.workingColorSpace,alphaToCoverage:!!s.alphaToCoverage,map:$e,matcap:it,envMap:St,envMapMode:St&&z.mapping,envMapPMREM:Ye,envMapMaxLod:Ye?je.length-1:null,envMapSize:Ye?je[0].width:null,aoMap:Pt,lightMap:At,bumpMap:Qt,normalMap:Rt,displacementMap:un,emissiveMap:Ft,normalMapObjectSpace:Rt&&s.normalMapType===kf,normalMapTangentSpace:Rt&&s.normalMapType===fs,packedNormalMap:Rt&&s.normalMapType===fs&&L0(s.normalMap.format),metalnessMap:Ot,roughnessMap:Dt,anisotropy:an,anisotropyMap:Te,clearcoat:v,clearcoatMap:R,clearcoatNormalMap:m,clearcoatRoughnessMap:I,diffuseRoughness:Z,diffuseRoughnessMap:te,dispersion:H,retroreflection:ce,iridescence:$,iridescenceMap:K,iridescenceThicknessMap:fe,sheen:at,sheenColorMap:ue,sheenRoughnessMap:X,specularMap:q,specularColorMap:de,specularIntensityMap:Re,transmission:Pe,transmissionMap:C,thicknessMap:W,gradientMap:ie,opaque:s.transparent===!1&&s.blending===Ca&&s.alphaToCoverage===!1,alphaMap:se,alphaTest:me,alphaHash:_e,combine:s.combine,mapUv:$e&&p(s.map.channel),aoMapUv:Pt&&p(s.aoMap.channel),lightMapUv:At&&p(s.lightMap.channel),bumpMapUv:Qt&&p(s.bumpMap.channel),normalMapUv:Rt&&p(s.normalMap.channel),displacementMapUv:un&&p(s.displacementMap.channel),emissiveMapUv:Ft&&p(s.emissiveMap.channel),metalnessMapUv:Ot&&p(s.metalnessMap.channel),roughnessMapUv:Dt&&p(s.roughnessMap.channel),anisotropyMapUv:Te&&p(s.anisotropyMap.channel),clearcoatMapUv:R&&p(s.clearcoatMap.channel),clearcoatNormalMapUv:m&&p(s.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:I&&p(s.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:te&&p(s.diffuseRoughnessMap.channel),iridescenceMapUv:K&&p(s.iridescenceMap.channel),iridescenceThicknessMapUv:fe&&p(s.iridescenceThicknessMap.channel),sheenColorMapUv:ue&&p(s.sheenColorMap.channel),sheenRoughnessMapUv:X&&p(s.sheenRoughnessMap.channel),specularMapUv:q&&p(s.specularMap.channel),specularColorMapUv:de&&p(s.specularColorMap.channel),specularIntensityMapUv:Re&&p(s.specularIntensityMap.channel),transmissionMapUv:C&&p(s.transmissionMap.channel),thicknessMapUv:W&&p(s.thicknessMap.channel),alphaMapUv:se&&p(s.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(Rt||an),vertexNormals:!!k.attributes.normal,vertexColors:s.vertexColors,vertexAlphas:s.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:y.isPoints===!0&&!!k.attributes.uv&&($e||se),fog:!!L,useFog:s.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:s.wireframe===!1&&(s.flatShading===!0||k.attributes.normal===void 0&&Rt===!1&&(s.isMeshLambertMaterial||s.isMeshPhongMaterial||s.isMeshStandardMaterial||s.isMeshPhysicalMaterial)),sizeAttenuation:s.sizeAttenuation===!0,logarithmicDepthBuffer:g,reversedDepthBuffer:xe,skinning:y.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:Fe,morphTextureStride:Be,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbeGrids:N.filter(ve=>ve.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:s.dithering,shadowMapEnabled:e.shadowMap.enabled&&V.length>0,shadowMapType:e.shadowMap.type,toneMapping:ae,decodeVideoTexture:$e&&s.map.isVideoTexture===!0&&Ut.getTransfer(s.map.colorSpace)===Tt,decodeVideoTextureEmissive:Ft&&s.emissiveMap.isVideoTexture===!0&&Ut.getTransfer(s.emissiveMap.colorSpace)===Tt,premultipliedAlpha:s.premultipliedAlpha,doubleSided:s.side===Zt,flipSided:s.side===tn,useDepthPacking:s.depthPacking>=0,depthPacking:s.depthPacking||0,index0AttributeName:s.index0AttributeName,extensionClipCullDistance:We&&s.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(We&&s.extensions.multiDraw===!0||Yt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:s.customProgramCacheKey()};return Ge.vertexUv1s=u.has(1),Ge.vertexUv2s=u.has(2),Ge.vertexUv3s=u.has(3),u.clear(),Ge}function b(s){let A=[];if(s.shaderID?A.push(s.shaderID):(A.push(s.customVertexShaderID),A.push(s.customFragmentShaderID)),s.defines!==void 0)for(let V in s.defines)A.push(V),A.push(s.defines[V]);return s.isRawShaderMaterial===!1&&(c(A,s),d(A,s)),A.push(s.customProgramCacheKey),A.join()}function c(s,A){s.push(A.precision),s.push(A.outputColorSpace),s.push(A.envMapMode),s.push(A.envMapPMREM),s.push(A.envMapMaxLod),s.push(A.envMapSize),s.push(A.mapUv),s.push(A.alphaMapUv),s.push(A.lightMapUv),s.push(A.aoMapUv),s.push(A.bumpMapUv),s.push(A.normalMapUv),s.push(A.displacementMapUv),s.push(A.emissiveMapUv),s.push(A.metalnessMapUv),s.push(A.roughnessMapUv),s.push(A.anisotropyMapUv),s.push(A.clearcoatMapUv),s.push(A.clearcoatNormalMapUv),s.push(A.clearcoatRoughnessMapUv),s.push(A.diffuseRoughnessMapUv),s.push(A.iridescenceMapUv),s.push(A.iridescenceThicknessMapUv),s.push(A.sheenColorMapUv),s.push(A.sheenRoughnessMapUv),s.push(A.specularMapUv),s.push(A.specularColorMapUv),s.push(A.specularIntensityMapUv),s.push(A.transmissionMapUv),s.push(A.thicknessMapUv),s.push(A.combine),s.push(A.fogExp2),s.push(A.sizeAttenuation),s.push(A.morphTargetsCount),s.push(A.numSunLights),s.push(A.numDirLights),s.push(A.numPointLights),s.push(A.numSpotLights),s.push(A.numSpotLightMaps),s.push(A.numHemiLights),s.push(A.numRectAreaLights),s.push(A.numSunLightShadows),s.push(A.numDirLightShadows),s.push(A.numPointLightShadows),s.push(A.numSpotLightShadows),s.push(A.numSpotLightShadowsWithMaps),s.push(A.numLightProbeGrids),s.push(A.shadowMapType),s.push(A.toneMapping),s.push(A.numClippingPlanes),s.push(A.numClipIntersection),s.push(A.depthPacking)}function d(s,A){o.disableAll(),A.instancing&&o.enable(0),A.instancingColor&&o.enable(1),A.instancingMorph&&o.enable(2),A.matcap&&o.enable(3),A.envMap&&o.enable(4),A.normalMapObjectSpace&&o.enable(5),A.normalMapTangentSpace&&o.enable(6),A.clearcoat&&o.enable(7),A.iridescence&&o.enable(8),A.alphaTest&&o.enable(9),A.vertexColors&&o.enable(10),A.vertexAlphas&&o.enable(11),A.vertexUv1s&&o.enable(12),A.vertexUv2s&&o.enable(13),A.vertexUv3s&&o.enable(14),A.vertexTangents&&o.enable(15),A.anisotropy&&o.enable(16),A.alphaHash&&o.enable(17),A.batching&&o.enable(18),A.dispersion&&o.enable(19),A.retroreflection&&o.enable(24),A.diffuseRoughness&&o.enable(25),A.batchingColor&&o.enable(20),A.gradientMap&&o.enable(21),A.packedNormalMap&&o.enable(22),A.vertexNormals&&o.enable(23),s.push(o.mask),o.disableAll(),A.fog&&o.enable(0),A.useFog&&o.enable(1),A.flatShading&&o.enable(2),A.logarithmicDepthBuffer&&o.enable(3),A.reversedDepthBuffer&&o.enable(4),A.skinning&&o.enable(5),A.morphTargets&&o.enable(6),A.morphNormals&&o.enable(7),A.morphColors&&o.enable(8),A.premultipliedAlpha&&o.enable(9),A.shadowMapEnabled&&o.enable(10),A.doubleSided&&o.enable(11),A.flipSided&&o.enable(12),A.useDepthPacking&&o.enable(13),A.dithering&&o.enable(14),A.transmission&&o.enable(15),A.sheen&&o.enable(16),A.opaque&&o.enable(17),A.pointsUvs&&o.enable(18),A.decodeVideoTexture&&o.enable(19),A.decodeVideoTextureEmissive&&o.enable(20),A.alphaToCoverage&&o.enable(21),A.numLightProbeGrids>0&&o.enable(22),A.hasPositionAttribute&&o.enable(23),s.push(o.mask)}function w(s){let A=x[s.type],V;if(A){let D=gn[A];V=oc.clone(D.uniforms)}else V=s.uniforms;return V}function U(s,A){let V=l.get(A);return V!==void 0?++V.usedTimes:(V=new C0(e,A,s,a),f.push(V),l.set(A,V)),V}function S(s){if(--s.usedTimes===0){let A=f.indexOf(s);f[A]=f[f.length-1],f.pop(),l.delete(s.cacheKey),s.destroy()}}function E(s){h.remove(s)}function T(){h.dispose()}return{getParameters:M,getProgramCacheKey:b,getUniforms:w,acquireProgram:U,releaseProgram:S,releaseShaderCache:E,programs:f,dispose:T}}function D0(){let e=new WeakMap;function t(o){return e.has(o)}function n(o){let h=e.get(o);return h===void 0&&(h={},e.set(o,h)),h}function i(o){e.delete(o)}function a(o,h,u){e.get(o)[h]=u}function r(){e=new WeakMap}return{has:t,get:n,remove:i,update:a,dispose:r}}function U0(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.materialVariant!==t.materialVariant?e.materialVariant-t.materialVariant:e.z!==t.z?e.z-t.z:e.id-t.id}function yc(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function Lc(){let e=[],t=0,n=[],i=[],a=[];function r(){t=0,n.length=0,i.length=0,a.length=0}function o(x){let p=0;return x.isInstancedMesh&&(p+=2),x.isSkinnedMesh&&(p+=1),p}function h(x,p,M,b,c,d){let w=e[t];return w===void 0?(w={id:x.id,object:x,geometry:p,material:M,materialVariant:o(x),groupOrder:b,renderOrder:x.renderOrder,z:c,group:d},e[t]=w):(w.id=x.id,w.object=x,w.geometry=p,w.material=M,w.materialVariant=o(x),w.groupOrder=b,w.renderOrder=x.renderOrder,w.z=c,w.group=d),t++,w}function u(x,p,M,b,c,d,w){w.reversedDepth===!0&&(c=-c);let U=h(x,p,M,b,c,d);M.transmission>0?i.push(U):M.transparent===!0?a.push(U):n.push(U)}function f(x,p,M,b,c,d){let w=h(x,p,M,b,c,d);M.transmission>0?i.unshift(w):M.transparent===!0?a.unshift(w):n.unshift(w)}function l(x,p){n.length>1&&n.sort(x||U0),i.length>1&&i.sort(p||yc),a.length>1&&a.sort(p||yc)}function g(){for(let x=t,p=e.length;x<p;x++){let M=e[x];if(M.id===null)break;M.id=null,M.object=null,M.geometry=null,M.material=null,M.group=null}}return{opaque:n,transmissive:i,transparent:a,init:r,push:u,unshift:f,finish:g,sort:l}}function N0(){let e=new WeakMap;function t(i,a){let r=e.get(i),o;return r===void 0?(o=new Lc,e.set(i,[o])):a>=r.length?(o=new Lc,r.push(o)):o=r[a],o}function n(){e=new WeakMap}return{get:t,dispose:n}}function I0(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={direction:new tt,color:new ke};break;case"SpotLight":n={position:new tt,direction:new tt,color:new ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new tt,color:new ke,distance:0,decay:0};break;case"HemisphereLight":n={direction:new tt,skyColor:new ke,groundColor:new ke};break;case"RectAreaLight":n={color:new ke,position:new tt,halfWidth:new tt,halfHeight:new tt};break}return e[t.id]=n,n}}}function O0(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=n,n}}}var F0=0;function B0(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function G0(e){let t=new I0,n=O0(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},a=new tt,r=new sn,o=new sn;function h(f){let l=0,g=0,x=0,p=0,M=0,b=0,c=0,d=0,w=0,U=0,S=0,E=0,T=0,s=0,A=0,V=0;f.sort(B0);for(let y=0,N=f.length;y<N;y++){let L=f[y],k=L.color,ee=L.intensity,j=L.distance,z=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Oi?z=L.shadow.map.texture:z=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)l+=k.r*ee,g+=k.g*ee,x+=k.b*ee;else if(L.isSunLight){let ne=t.get(L);if(ne.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let Q=L.shadow,oe=n.get(L);oe.shadowIntensity=Q.intensity,oe.shadowBias=Q.bias,oe.shadowNormalBias=Q.normalBias,oe.shadowRadius=Q.radius,oe.shadowMapSize.copy(Q.mapSize).multiply(Q.getFrameExtents()),i.sunShadow[M]=oe,i.sunShadowMap[M]=z;let Fe=Q.getViewportCount();for(let Be=0;Be<Fe;Be++)i.sunShadowMatrix[b+Be]=Q.getMatrix(Be),i.sunShadowCascade[b+Be]=Q._cascadeData[Be];b+=Fe,M++}i.sun[p]=ne,p++}else if(L.isDirectionalLight){let ne=t.get(L);if(ne.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let Q=L.shadow,oe=n.get(L);oe.shadowIntensity=Q.intensity,oe.shadowBias=Q.bias,oe.shadowNormalBias=Q.normalBias,oe.shadowRadius=Q.radius,oe.shadowMapSize=Q.mapSize,i.directionalShadow[c]=oe,i.directionalShadowMap[c]=z,i.directionalShadowMatrix[c]=L.shadow.matrix,E++}i.directional[c]=ne,c++}else if(L.isSpotLight){let ne=t.get(L);ne.position.setFromMatrixPosition(L.matrixWorld),ne.color.copy(k).multiplyScalar(ee),ne.distance=j,ne.coneCos=Math.cos(L.angle),ne.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),ne.decay=L.decay,i.spot[w]=ne;let Q=L.shadow;if(L.map&&(i.spotLightMap[A]=L.map,A++,Q.updateMatrices(L),L.castShadow&&V++),i.spotLightMatrix[w]=Q.matrix,L.castShadow){let oe=n.get(L);oe.shadowIntensity=Q.intensity,oe.shadowBias=Q.bias,oe.shadowNormalBias=Q.normalBias,oe.shadowRadius=Q.radius,oe.shadowMapSize=Q.mapSize,i.spotShadow[w]=oe,i.spotShadowMap[w]=z,s++}w++}else if(L.isRectAreaLight){let ne=t.get(L);ne.color.copy(k).multiplyScalar(ee),ne.halfWidth.set(L.width*.5,0,0),ne.halfHeight.set(0,L.height*.5,0),i.rectArea[U]=ne,U++}else if(L.isPointLight){let ne=t.get(L);if(ne.color.copy(L.color).multiplyScalar(L.intensity),ne.distance=L.distance,ne.decay=L.decay,L.castShadow){let Q=L.shadow,oe=n.get(L);oe.shadowIntensity=Q.intensity,oe.shadowBias=Q.bias,oe.shadowNormalBias=Q.normalBias,oe.shadowRadius=Q.radius,oe.shadowMapSize=Q.mapSize,oe.shadowCameraNear=Q.camera.near,oe.shadowCameraFar=Q.camera.far,i.pointShadow[d]=oe,i.pointShadowMap[d]=z,i.pointShadowMatrix[d]=L.shadow.matrix,T++}i.point[d]=ne,d++}else if(L.isHemisphereLight){let ne=t.get(L);ne.skyColor.copy(L.color).multiplyScalar(ee),ne.groundColor.copy(L.groundColor).multiplyScalar(ee),i.hemi[S]=ne,S++}}U>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Me.LTC_FLOAT_1,i.rectAreaLTC2=Me.LTC_FLOAT_2):(i.rectAreaLTC1=Me.LTC_HALF_1,i.rectAreaLTC2=Me.LTC_HALF_2)),i.ambient[0]=l,i.ambient[1]=g,i.ambient[2]=x;let D=i.hash;(D.sunLength!==p||D.directionalLength!==c||D.pointLength!==d||D.spotLength!==w||D.rectAreaLength!==U||D.hemiLength!==S||D.numSunShadows!==M||D.numDirectionalShadows!==E||D.numPointShadows!==T||D.numSpotShadows!==s||D.numSpotMaps!==A)&&(i.sun.length=p,i.directional.length=c,i.spot.length=w,i.rectArea.length=U,i.point.length=d,i.hemi.length=S,i.sunShadow.length=M,i.sunShadowMap.length=M,i.sunShadowMatrix.length=b,i.sunShadowCascade.length=b,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=s,i.spotShadowMap.length=s,i.spotLightMatrix.length=s+A-V,i.spotLightMap.length=A,i.numSpotLightShadowsWithMaps=V,D.sunLength=p,D.directionalLength=c,D.pointLength=d,D.spotLength=w,D.rectAreaLength=U,D.hemiLength=S,D.numSunShadows=M,D.numDirectionalShadows=E,D.numPointShadows=T,D.numSpotShadows=s,D.numSpotMaps=A,i.version=F0++)}function u(f,l){let g=0,x=0,p=0,M=0,b=0,c=0,d=l.matrixWorldInverse;for(let w=0,U=f.length;w<U;w++){let S=f[w];if(S.isSunLight){let E=i.sun[g];E.direction.setFromMatrixPosition(S.matrixWorld),E.direction.transformDirection(d),g++}else if(S.isDirectionalLight){let E=i.directional[x];E.direction.setFromMatrixPosition(S.matrixWorld),a.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(a),E.direction.transformDirection(d),x++}else if(S.isSpotLight){let E=i.spot[M];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(d),E.direction.setFromMatrixPosition(S.matrixWorld),a.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(a),E.direction.transformDirection(d),M++}else if(S.isRectAreaLight){let E=i.rectArea[b];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(d),o.identity(),r.copy(S.matrixWorld),r.premultiply(d),o.extractRotation(r),E.halfWidth.set(S.width*.5,0,0),E.halfHeight.set(0,S.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),b++}else if(S.isPointLight){let E=i.point[p];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(d),p++}else if(S.isHemisphereLight){let E=i.hemi[c];E.direction.setFromMatrixPosition(S.matrixWorld),E.direction.transformDirection(d),c++}}}return{setup:h,setupView:u,state:i}}function Pc(e){let t=new G0(e),n=[],i=[],a=[];function r(g){l.camera=g,n.length=0,i.length=0,a.length=0}function o(g){g.isLightProbeGrid?a.push(g):n.push(g)}function h(g){i.push(g)}function u(){t.setup(n),a.sort((g,x)=>g.priority-x.priority||g.id-x.id)}function f(g){t.setupView(n,g)}let l={lightsArray:n,shadowsArray:i,lightProbeGridArray:a,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:l,setupLights:u,setupLightsView:f,pushLight:o,pushShadow:h}}function k0(e){let t=new WeakMap;function n(a,r=0){let o=t.get(a),h;return o===void 0?(h=new Pc(e),t.set(a,[h])):r>=o.length?(h=new Pc(e),o.push(h)):h=o[r],h}function i(){t=new WeakMap}return{get:n,dispose:i}}var H0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,V0=`uniform sampler2D shadow_pass;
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
}`,z0=[new tt(1,0,0),new tt(-1,0,0),new tt(0,1,0),new tt(0,-1,0),new tt(0,0,1),new tt(0,0,-1)],W0=[new tt(0,-1,0),new tt(0,-1,0),new tt(0,0,1),new tt(0,0,-1),new tt(0,-1,0),new tt(0,-1,0)],Dc=new sn,Fa=new tt,Gs=new tt;function X0(e,t,n){let i=new Ts,a=new Gt,r=new Gt,o=new on,h=new lc,u=new fc,f={},l=n.maxTextureSize,g={[ui]:tn,[tn]:ui,[Zt]:Zt},x=new kt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Gt},radius:{value:4}},vertexShader:H0,fragmentShader:V0}),p=x.clone();p.defines.HORIZONTAL_PASS=1;let M=new jt;M.setAttribute("position",new pn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new Nt(M,x),c=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Pi;let d=this.type;this.render=function(T,s,A){if(c.enabled===!1||c.autoUpdate===!1&&c.needsUpdate===!1||T.length===0)return;this.type===Ql&&(vt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Pi);let V=e.getRenderTarget(),D=e.getActiveCubeFace(),y=e.getActiveMipmapLevel(),N=e.state;N.setBlending(Di),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let L=d!==this.type;L&&s.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(ee=>ee.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,ee=T.length;k<ee;k++){let j=T[k],z=j.shadow;if(z===void 0){vt("WebGLShadowMap:",j,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;a.copy(z.mapSize);let ne=z.getFrameExtents();a.multiply(ne),r.copy(z.mapSize),(a.x>l||a.y>l)&&(a.x>l&&(r.x=Math.floor(l/ne.x),a.x=r.x*ne.x,z.mapSize.x=r.x),a.y>l&&(r.y=Math.floor(l/ne.y),a.y=r.y*ne.y,z.mapSize.y=r.y));let Q=e.state.buffers.depth.getReversed();if(z.camera._reversedDepth=Q,z.map===null||L===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===Ji){if(j.isPointLight){vt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new Un(a.x,a.y,{format:Oi,type:zn,minFilter:Mn,magFilter:Mn,generateMipmaps:!1}),z.map.texture.name=j.name+".shadowMap",z.map.depthTexture=new ia(a.x,a.y,Vn),z.map.depthTexture.name=j.name+".shadowMapDepth",z.map.depthTexture.format=Ii,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=mn,z.map.depthTexture.magFilter=mn}else j.isPointLight?(z.map=new Ga(a.x),z.map.depthTexture=new ws(a.x,hi)):(z.map=new Un(a.x,a.y),z.map.depthTexture=new ia(a.x,a.y,hi)),z.map.depthTexture.name=j.name+".shadowMap",z.map.depthTexture.format=Ii,this.type===Pi?(z.map.depthTexture.compareFunction=Q?ps:us,z.map.depthTexture.minFilter=Mn,z.map.depthTexture.magFilter=Mn):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=mn,z.map.depthTexture.magFilter=mn);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==a.x||z.map.height!==a.y)&&z.map.setSize(a.x,a.y);let oe=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();j.isPointLight!==!0&&z.updateMatrices(j,A);let Fe=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:A.layers;for(let Be=0;Be<oe;Be++){let lt=z.getCamera(Be);if(j.isPointLight){let Y=z.camera,Se=z.matrix,Ae=j.distance||Y.far;Ae!==Y.far&&(Y.far=Ae,Y.updateProjectionMatrix()),Fa.setFromMatrixPosition(j.matrixWorld),Y.position.copy(Fa),Gs.copy(Y.position),Gs.add(z0[Be]),Y.up.copy(W0[Be]),Y.lookAt(Gs),Y.updateMatrixWorld(),Se.makeTranslation(-Fa.x,-Fa.y,-Fa.z),Dc.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),z._frustum.setFromProjectionMatrix(Dc,Y.coordinateSystem,Y.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)e.setRenderTarget(z.map,Be),e.clear();else{Be===0&&(e.setRenderTarget(z.map),e.clear());let Y=z.getViewport(Be);o.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),N.viewport(o)}i=z.getFrustum(Be),S(s,A,lt,j,Fe,this.type)}z.isPointLightShadow!==!0&&this.type===Ji&&w(z,A),z.needsUpdate=!1}d=this.type,c.needsUpdate=!1,e.setRenderTarget(V,D,y)};function w(T,s){let A=t.update(b);x.defines.VSM_SAMPLES!==T.blurSamples&&(x.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,x.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null?T.mapPass=new Un(a.x,a.y,{format:Oi,type:zn}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),x.uniforms.shadow_pass.value=T.map.depthTexture,x.uniforms.resolution.value.set(T.map.width,T.map.height),x.uniforms.radius.value=T.radius,e.setRenderTarget(T.mapPass),e.clear(),e.renderBufferDirect(s,null,A,x,b,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value.set(T.map.width,T.map.height),p.uniforms.radius.value=T.radius,e.setRenderTarget(T.map),e.clear(),e.renderBufferDirect(s,null,A,p,b,null)}function U(T,s,A,V){let D=null,y=A.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(y!==void 0)D=y;else if(D=A.isPointLight===!0?u:h,e.localClippingEnabled&&s.clipShadows===!0&&Array.isArray(s.clippingPlanes)&&s.clippingPlanes.length!==0||s.displacementMap&&s.displacementScale!==0||s.alphaMap&&s.alphaTest>0||s.map&&s.alphaTest>0||s.alphaToCoverage===!0){let N=D.uuid,L=s.uuid,k=f[N];k===void 0&&(k={},f[N]=k);let ee=k[L];ee===void 0&&(ee=D.clone(),k[L]=ee,s.addEventListener("dispose",E)),D=ee}if(D.visible=s.visible,D.wireframe=s.wireframe,V===Ji?D.side=s.shadowSide!==null?s.shadowSide:s.side:D.side=s.shadowSide!==null?s.shadowSide:g[s.side],D.alphaMap=s.alphaMap,D.alphaTest=s.alphaToCoverage===!0?.5:s.alphaTest,D.map=s.map,D.clipShadows=s.clipShadows,D.clippingPlanes=s.clippingPlanes,D.clipIntersection=s.clipIntersection,D.displacementMap=s.displacementMap,D.displacementScale=s.displacementScale,D.displacementBias=s.displacementBias,D.wireframeLinewidth=s.wireframeLinewidth,D.linewidth=s.linewidth,A.isPointLight===!0&&D.isMeshDistanceMaterial===!0){let N=e.properties.get(D);N.light=A}return D}function S(T,s,A,V,D,y){if(T.visible===!1)return;if(T.layers.test(D)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&y===Ji)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,T.matrixWorld);let k=t.update(T),ee=T.material;if(Array.isArray(ee)){let j=k.groups;for(let z=0,ne=j.length;z<ne;z++){let Q=j[z],oe=ee[Q.materialIndex];if(oe&&oe.visible){let Fe=U(T,oe,V,y);T.onBeforeShadow(e,T,s,A,k,Fe,Q),e.renderBufferDirect(A,null,k,Fe,T,Q),T.onAfterShadow(e,T,s,A,k,Fe,Q)}}}else if(ee.visible){let j=U(T,ee,V,y);T.onBeforeShadow(e,T,s,A,k,j,null),e.renderBufferDirect(A,null,k,j,T,null),T.onAfterShadow(e,T,s,A,k,j,null)}}let L=T.children;for(let k=0,ee=L.length;k<ee;k++)S(L[k],s,A,V,D,y)}function E(T){T.target.removeEventListener("dispose",E);for(let A in f){let V=f[A],D=T.target.uuid;D in V&&(V[D].dispose(),delete V[D])}}}function q0(e,t){function n(){let C=!1,W=new on,ie=null,se=new on(0,0,0,0);return{setMask:function(me){ie!==me&&!C&&(e.colorMask(me,me,me,me),ie=me)},setLocked:function(me){C=me},setClear:function(me,_e,We,ae,je){je===!0&&(me*=ae,_e*=ae,We*=ae),W.set(me,_e,We,ae),se.equals(W)===!1&&(e.clearColor(me,_e,We,ae),se.copy(W))},reset:function(){C=!1,ie=null,se.set(-1,0,0,0)}}}function i(){let C=!1,W=!1,ie=null,se=null,me=null;return{setReversed:function(_e){if(W!==_e){let We=t.get("EXT_clip_control");_e?We.clipControlEXT(We.LOWER_LEFT_EXT,We.ZERO_TO_ONE_EXT):We.clipControlEXT(We.LOWER_LEFT_EXT,We.NEGATIVE_ONE_TO_ONE_EXT),W=_e;let ae=me;me=null,this.setClear(ae)}},getReversed:function(){return W},setTest:function(_e){_e?xe(e.DEPTH_TEST):qe(e.DEPTH_TEST)},setMask:function(_e){ie!==_e&&!C&&(e.depthMask(_e),ie=_e)},setFunc:function(_e){if(W&&(_e=Yf[_e]),se!==_e){switch(_e){case Mf:e.depthFunc(e.NEVER);break;case Sf:e.depthFunc(e.ALWAYS);break;case Ef:e.depthFunc(e.LESS);break;case xo:e.depthFunc(e.LEQUAL);break;case Tf:e.depthFunc(e.EQUAL);break;case bf:e.depthFunc(e.GEQUAL);break;case Af:e.depthFunc(e.GREATER);break;case Rf:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}se=_e}},setLocked:function(_e){C=_e},setClear:function(_e){me!==_e&&(me=_e,W&&(_e=1-_e),e.clearDepth(_e))},reset:function(){C=!1,ie=null,se=null,me=null,W=!1}}}function a(){let C=!1,W=null,ie=null,se=null,me=null,_e=null,We=null,ae=null,je=null;return{setTest:function(Ge){C||(Ge?xe(e.STENCIL_TEST):qe(e.STENCIL_TEST))},setMask:function(Ge){W!==Ge&&!C&&(e.stencilMask(Ge),W=Ge)},setFunc:function(Ge,ve,Qe){(ie!==Ge||se!==ve||me!==Qe)&&(e.stencilFunc(Ge,ve,Qe),ie=Ge,se=ve,me=Qe)},setOp:function(Ge,ve,Qe){(_e!==Ge||We!==ve||ae!==Qe)&&(e.stencilOp(Ge,ve,Qe),_e=Ge,We=ve,ae=Qe)},setLocked:function(Ge){C=Ge},setClear:function(Ge){je!==Ge&&(e.clearStencil(Ge),je=Ge)},reset:function(){C=!1,W=null,ie=null,se=null,me=null,_e=null,We=null,ae=null,je=null}}}let r=new n,o=new i,h=new a,u={},f=new WeakMap,l={},g={},x={},p=new WeakMap,M=[],b=null,c=!1,d=null,w=null,U=null,S=null,E=null,T=null,s=null,A=new ke(0,0,0),V=0,D=!1,y=null,N=null,L=null,k=null,ee=null,j=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,ne=0,Q=e.getParameter(e.VERSION);Q.indexOf("WebGL")!==-1?(ne=parseFloat(/^WebGL (\d)/.exec(Q)[1]),z=ne>=1):Q.indexOf("OpenGL ES")!==-1&&(ne=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),z=ne>=2);let oe=null,Fe={},Be=e.getParameter(e.SCISSOR_BOX),lt=e.getParameter(e.VIEWPORT),Y=new on().fromArray(Be),Se=new on().fromArray(lt);function Ae(C,W,ie,se){let me=new Uint8Array(4),_e=e.createTexture();e.bindTexture(C,_e),e.texParameteri(C,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(C,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let We=0;We<ie;We++)C===e.TEXTURE_3D||C===e.TEXTURE_2D_ARRAY?e.texImage3D(W,0,e.RGBA,1,1,se,0,e.RGBA,e.UNSIGNED_BYTE,me):e.texImage2D(W+We,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,me);return _e}let Ne={};Ne[e.TEXTURE_2D]=Ae(e.TEXTURE_2D,e.TEXTURE_2D,1),Ne[e.TEXTURE_CUBE_MAP]=Ae(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ne[e.TEXTURE_2D_ARRAY]=Ae(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),Ne[e.TEXTURE_3D]=Ae(e.TEXTURE_3D,e.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),h.setClear(0),xe(e.DEPTH_TEST),o.setFunc(xo),Rt(!1),un(mo),xe(e.CULL_FACE),At(Di);function xe(C){l[C]!==!0&&(e.enable(C),l[C]=!0)}function qe(C){l[C]!==!1&&(e.disable(C),l[C]=!1)}function Yt(C,W){return C===e.FRAMEBUFFER?x[e.DRAW_FRAMEBUFFER]===W&&x[e.READ_FRAMEBUFFER]===W?!1:(e.bindFramebuffer(e.FRAMEBUFFER,W),x[e.DRAW_FRAMEBUFFER]=W,x[e.READ_FRAMEBUFFER]=W,!0):x[C]===W?!1:(e.bindFramebuffer(C,W),x[C]=W,!0)}function $e(C){return C===e.FRAMEBUFFER&&(C=e.DRAW_FRAMEBUFFER),x[C]||null}function it(C,W){let ie=M,se=!1;if(C){ie=p.get(W),ie===void 0&&(ie=[],p.set(W,ie));let me=C.textures;if(ie.length!==me.length||ie[0]!==e.COLOR_ATTACHMENT0){for(let _e=0,We=me.length;_e<We;_e++)ie[_e]=e.COLOR_ATTACHMENT0+_e;ie.length=me.length,se=!0}}else ie[0]!==e.BACK&&(ie[0]=e.BACK,se=!0);se&&e.drawBuffers(ie)}function St(C){return b!==C?(e.useProgram(C),b=C,!0):!1}let Ye={[ea]:e.FUNC_ADD,[ef]:e.FUNC_SUBTRACT,[tf]:e.FUNC_REVERSE_SUBTRACT};Ye[nf]=e.MIN,Ye[af]=e.MAX;let Pt={[rf]:e.ZERO,[of]:e.ONE,[sf]:e.SRC_COLOR,[ff]:e.SRC_ALPHA,[mf]:e.SRC_ALPHA_SATURATE,[pf]:e.DST_COLOR,[df]:e.DST_ALPHA,[lf]:e.ONE_MINUS_SRC_COLOR,[cf]:e.ONE_MINUS_SRC_ALPHA,[hf]:e.ONE_MINUS_DST_COLOR,[uf]:e.ONE_MINUS_DST_ALPHA,[gf]:e.CONSTANT_COLOR,[_f]:e.ONE_MINUS_CONSTANT_COLOR,[vf]:e.CONSTANT_ALPHA,[xf]:e.ONE_MINUS_CONSTANT_ALPHA};function At(C,W,ie,se,me,_e,We,ae,je,Ge){if(C===Di){c===!0&&(qe(e.BLEND),c=!1);return}if(c===!1&&(xe(e.BLEND),c=!0),C!==Jl){if(C!==d||Ge!==D){if((w!==ea||E!==ea)&&(e.blendEquation(e.FUNC_ADD),w=ea,E=ea),Ge)switch(C){case Ca:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case go:e.blendFunc(e.ONE,e.ONE);break;case _o:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case vo:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:yt("WebGLState: Invalid blending: ",C);break}else switch(C){case Ca:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case go:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case _o:yt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case vo:yt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:yt("WebGLState: Invalid blending: ",C);break}U=null,S=null,T=null,s=null,A.set(0,0,0),V=0,d=C,D=Ge}return}me=me||W,_e=_e||ie,We=We||se,(W!==w||me!==E)&&(e.blendEquationSeparate(Ye[W],Ye[me]),w=W,E=me),(ie!==U||se!==S||_e!==T||We!==s)&&(e.blendFuncSeparate(Pt[ie],Pt[se],Pt[_e],Pt[We]),U=ie,S=se,T=_e,s=We),(ae.equals(A)===!1||je!==V)&&(e.blendColor(ae.r,ae.g,ae.b,je),A.copy(ae),V=je),d=C,D=!1}function Qt(C,W){C.side===Zt?qe(e.CULL_FACE):xe(e.CULL_FACE);let ie=C.side===tn;W&&(ie=!ie),Rt(ie),C.blending===Ca&&C.transparent===!1?At(Di):At(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),o.setFunc(C.depthFunc),o.setTest(C.depthTest),o.setMask(C.depthWrite),r.setMask(C.colorWrite);let se=C.stencilWrite;h.setTest(se),se&&(h.setMask(C.stencilWriteMask),h.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),h.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),Ot(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?xe(e.SAMPLE_ALPHA_TO_COVERAGE):qe(e.SAMPLE_ALPHA_TO_COVERAGE)}function Rt(C){y!==C&&(C?e.frontFace(e.CW):e.frontFace(e.CCW),y=C)}function un(C){C!==Zl?(xe(e.CULL_FACE),C!==N&&(C===mo?e.cullFace(e.BACK):C===jl?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):qe(e.CULL_FACE),N=C}function Ft(C){C!==L&&(z&&e.lineWidth(C),L=C)}function Ot(C,W,ie){C?(xe(e.POLYGON_OFFSET_FILL),(k!==W||ee!==ie)&&(k=W,ee=ie,o.getReversed()&&(W=-W,ie=-ie),e.polygonOffset(W,ie))):qe(e.POLYGON_OFFSET_FILL)}function Dt(C){C?xe(e.SCISSOR_TEST):qe(e.SCISSOR_TEST)}function an(C){C===void 0&&(C=e.TEXTURE0+j-1),oe!==C&&(e.activeTexture(C),oe=C)}function v(C,W,ie){ie===void 0&&(oe===null?ie=e.TEXTURE0+j-1:ie=oe);let se=Fe[ie];se===void 0&&(se={type:void 0,texture:void 0},Fe[ie]=se),(se.type!==C||se.texture!==W)&&(oe!==ie&&(e.activeTexture(ie),oe=ie),e.bindTexture(C,W||Ne[C]),se.type=C,se.texture=W)}function Z(){let C=Fe[oe];C!==void 0&&C.type!==void 0&&(e.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function H(){try{e.compressedTexImage2D(...arguments)}catch(C){yt("WebGLState:",C)}}function ce(){try{e.compressedTexImage3D(...arguments)}catch(C){yt("WebGLState:",C)}}function $(){try{e.texSubImage2D(...arguments)}catch(C){yt("WebGLState:",C)}}function at(){try{e.texSubImage3D(...arguments)}catch(C){yt("WebGLState:",C)}}function Pe(){try{e.compressedTexSubImage2D(...arguments)}catch(C){yt("WebGLState:",C)}}function Te(){try{e.compressedTexSubImage3D(...arguments)}catch(C){yt("WebGLState:",C)}}function R(){try{e.texStorage2D(...arguments)}catch(C){yt("WebGLState:",C)}}function m(){try{e.texStorage3D(...arguments)}catch(C){yt("WebGLState:",C)}}function I(){try{e.texImage2D(...arguments)}catch(C){yt("WebGLState:",C)}}function te(){try{e.texImage3D(...arguments)}catch(C){yt("WebGLState:",C)}}function K(C){return g[C]!==void 0?g[C]:e.getParameter(C)}function fe(C,W){g[C]!==W&&(e.pixelStorei(C,W),g[C]=W)}function ue(C){Y.equals(C)===!1&&(e.scissor(C.x,C.y,C.z,C.w),Y.copy(C))}function X(C){Se.equals(C)===!1&&(e.viewport(C.x,C.y,C.z,C.w),Se.copy(C))}function q(C,W){let ie=f.get(W);ie===void 0&&(ie=new WeakMap,f.set(W,ie));let se=ie.get(C);se===void 0&&(se=e.getUniformBlockIndex(W,C.name),e.uniformBlockBinding(W,se,se),ie.set(C,se))}function de(C,W,ie){let me=f.get(W).get(C);u[me]!==ie&&(e.bindBufferBase(e.UNIFORM_BUFFER,me,ie),u[me]=ie)}function Re(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),l={},g={},oe=null,Fe={},x={},u={},p=new WeakMap,M=[],b=null,c=!1,d=null,w=null,U=null,S=null,E=null,T=null,s=null,A=new ke(0,0,0),V=0,D=!1,y=null,N=null,L=null,k=null,ee=null,Y.set(0,0,e.canvas.width,e.canvas.height),Se.set(0,0,e.canvas.width,e.canvas.height),r.reset(),o.reset(),h.reset()}return{buffers:{color:r,depth:o,stencil:h},enable:xe,disable:qe,bindFramebuffer:Yt,getBoundFramebuffer:$e,drawBuffers:it,useProgram:St,setBlending:At,setMaterial:Qt,setFlipSided:Rt,setCullFace:un,setLineWidth:Ft,setPolygonOffset:Ot,setScissorTest:Dt,activeTexture:an,bindTexture:v,unbindTexture:Z,compressedTexImage2D:H,compressedTexImage3D:ce,texImage2D:I,texImage3D:te,pixelStorei:fe,getParameter:K,updateUBOMapping:q,uniformBlockBinding:de,texStorage2D:R,texStorage3D:m,texSubImage2D:$,texSubImage3D:at,compressedTexSubImage2D:Pe,compressedTexSubImage3D:Te,scissor:ue,viewport:X,reset:Re}}function $0(e,t,n,i,a,r,o){let h=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,u=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),f=new Gt,l=new WeakMap,g=new Set,x,p=new WeakMap,M=new Set,b=new FinalizationRegistry(R=>M.delete(R)),c=!1;try{c=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(R,m){return c?new OffscreenCanvas(R,m):qf("canvas")}function w(R,m,I){let te=1,K=Te(R);if((K.width>I||K.height>I)&&(te=I/Math.max(K.width,K.height)),te<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let fe=Math.floor(te*K.width),ue=Math.floor(te*K.height);x===void 0&&(x=d(fe,ue));let X=m?d(fe,ue):x;return X.width=fe,X.height=ue,X.getContext("2d").drawImage(R,0,0,fe,ue),vt("WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+fe+"x"+ue+")."),X}else return"data"in R&&vt("WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),R;return R}function U(R){return R.type===Vn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function S(R){e.generateMipmap(R)}function E(R){return R.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?e.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function T(R,m,I,te,K,fe=!1){if(R!==null){if(e[R]!==void 0)return e[R];vt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let ue;te&&(ue=t.get("EXT_texture_norm16"),ue||vt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let X=m;if(m===e.RED&&(I===e.FLOAT&&(X=e.R32F),I===e.HALF_FLOAT&&(X=e.R16F),I===e.UNSIGNED_BYTE&&(X=e.R8),I===e.UNSIGNED_SHORT&&ue&&(X=ue.R16_EXT),I===e.SHORT&&ue&&(X=ue.R16_SNORM_EXT)),m===e.RED_INTEGER&&(I===e.UNSIGNED_BYTE&&(X=e.R8UI),I===e.UNSIGNED_SHORT&&(X=e.R16UI),I===e.UNSIGNED_INT&&(X=e.R32UI),I===e.BYTE&&(X=e.R8I),I===e.SHORT&&(X=e.R16I),I===e.INT&&(X=e.R32I)),m===e.RG&&(I===e.FLOAT&&(X=e.RG32F),I===e.HALF_FLOAT&&(X=e.RG16F),I===e.UNSIGNED_BYTE&&(X=e.RG8),I===e.UNSIGNED_SHORT&&ue&&(X=ue.RG16_EXT),I===e.SHORT&&ue&&(X=ue.RG16_SNORM_EXT)),m===e.RG_INTEGER&&(I===e.UNSIGNED_BYTE&&(X=e.RG8UI),I===e.UNSIGNED_SHORT&&(X=e.RG16UI),I===e.UNSIGNED_INT&&(X=e.RG32UI),I===e.BYTE&&(X=e.RG8I),I===e.SHORT&&(X=e.RG16I),I===e.INT&&(X=e.RG32I)),m===e.RGB_INTEGER&&(I===e.UNSIGNED_BYTE&&(X=e.RGB8UI),I===e.UNSIGNED_SHORT&&(X=e.RGB16UI),I===e.UNSIGNED_INT&&(X=e.RGB32UI),I===e.BYTE&&(X=e.RGB8I),I===e.SHORT&&(X=e.RGB16I),I===e.INT&&(X=e.RGB32I)),m===e.RGBA_INTEGER&&(I===e.UNSIGNED_BYTE&&(X=e.RGBA8UI),I===e.UNSIGNED_SHORT&&(X=e.RGBA16UI),I===e.UNSIGNED_INT&&(X=e.RGBA32UI),I===e.BYTE&&(X=e.RGBA8I),I===e.SHORT&&(X=e.RGBA16I),I===e.INT&&(X=e.RGBA32I)),m===e.RGB&&(I===e.UNSIGNED_SHORT&&ue&&(X=ue.RGB16_EXT),I===e.SHORT&&ue&&(X=ue.RGB16_SNORM_EXT),I===e.UNSIGNED_INT_5_9_9_9_REV&&(X=e.RGB9_E5),I===e.UNSIGNED_INT_10F_11F_11F_REV&&(X=e.R11F_G11F_B10F)),m===e.RGBA){let q=fe?ds:Ut.getTransfer(K);I===e.FLOAT&&(X=e.RGBA32F),I===e.HALF_FLOAT&&(X=e.RGBA16F),I===e.UNSIGNED_BYTE&&(X=q===Tt?e.SRGB8_ALPHA8:e.RGBA8),I===e.UNSIGNED_SHORT&&ue&&(X=ue.RGBA16_EXT),I===e.SHORT&&ue&&(X=ue.RGBA16_SNORM_EXT),I===e.UNSIGNED_SHORT_4_4_4_4&&(X=e.RGBA4),I===e.UNSIGNED_SHORT_5_5_5_1&&(X=e.RGB5_A1)}return(X===e.R16F||X===e.R32F||X===e.RG16F||X===e.RG32F||X===e.RGBA16F||X===e.RGBA32F)&&t.get("EXT_color_buffer_float"),X}function s(R,m){let I;return R?m===null||m===hi||m===Ni?I=e.DEPTH24_STENCIL8:m===Vn?I=e.DEPTH32F_STENCIL8:m===Da&&(I=e.DEPTH24_STENCIL8,vt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):m===null||m===hi||m===Ni?I=e.DEPTH_COMPONENT24:m===Vn?I=e.DEPTH_COMPONENT32F:m===Da&&(I=e.DEPTH_COMPONENT16),I}function A(R,m){return U(R)===!0||R.isFramebufferTexture&&R.minFilter!==mn&&R.minFilter!==Mn?Math.log2(Math.max(m.width,m.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?m.mipmaps.length:1}function V(R){let m=new WeakRef(R);i.get(R).__ref=m,M.add(m),b.register(R,m,m)}function D(R){let m=i.get(R).__ref;m!==void 0&&(M.delete(m),b.unregister(m))}function y(R){L(R.target)}function N(R){k(R.target)}function L(R){R.removeEventListener("dispose",y),D(R),j(R),R.isVideoTexture&&l.delete(R),R.isHTMLTexture&&g.delete(R)}function k(R){R.removeEventListener("dispose",N),D(R),ne(R)}function ee(){for(let R of M){let m=R.deref();m!==void 0&&(m.isRenderTarget===!0?k(m):L(m))}M.clear(),g.clear()}function j(R){let m=i.get(R);if(m.__webglInit===void 0)return;let I=R.source,te=p.get(I);if(te){let K=te[m.__cacheKey];K.usedTimes--,K.usedTimes===0&&z(R),Object.keys(te).length===0&&p.delete(I)}i.remove(R)}function z(R){let m=i.get(R);e.deleteTexture(m.__webglTexture);let I=R.source,te=p.get(I);delete te[m.__cacheKey],o.memory.textures--}function ne(R){let m=i.get(R);m.__depthDisposeCallback&&m.__depthDisposeCallback();let I=R.depthTexture;if(I&&I.renderTarget===R&&L(I),R.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(m.__webglFramebuffer[K]))for(let fe=0;fe<m.__webglFramebuffer[K].length;fe++)e.deleteFramebuffer(m.__webglFramebuffer[K][fe]);else e.deleteFramebuffer(m.__webglFramebuffer[K]);m.__webglDepthbuffer&&e.deleteRenderbuffer(m.__webglDepthbuffer[K])}else{if(Array.isArray(m.__webglFramebuffer))for(let K=0;K<m.__webglFramebuffer.length;K++)e.deleteFramebuffer(m.__webglFramebuffer[K]);else e.deleteFramebuffer(m.__webglFramebuffer);if(m.__webglDepthbuffer&&e.deleteRenderbuffer(m.__webglDepthbuffer),m.__webglMultisampledFramebuffer&&e.deleteFramebuffer(m.__webglMultisampledFramebuffer),m.__webglColorRenderbuffer)for(let K=0;K<m.__webglColorRenderbuffer.length;K++)m.__webglColorRenderbuffer[K]&&e.deleteRenderbuffer(m.__webglColorRenderbuffer[K]);m.__webglDepthRenderbuffer&&e.deleteRenderbuffer(m.__webglDepthRenderbuffer)}let te=R.textures;for(let K=0,fe=te.length;K<fe;K++){let ue=i.get(te[K]);ue.__webglTexture&&(e.deleteTexture(ue.__webglTexture),o.memory.textures--),i.remove(te[K])}i.remove(R)}let Q=0;function oe(){Q=0}function Fe(){return Q}function Be(R){Q=R}function lt(){let R=Q;return R>=a.maxTextures&&vt("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+a.maxTextures),Q+=1,R}function Y(R){let m=[];return m.push(R.wrapS),m.push(R.wrapT),m.push(R.wrapR||0),m.push(R.magFilter),m.push(R.minFilter),m.push(R.anisotropy),m.push(R.internalFormat),m.push(R.format),m.push(R.type),m.push(R.generateMipmaps),m.push(R.mipmapsAutoUpdate),m.push(R.premultiplyAlpha),m.push(R.flipY),m.push(R.unpackAlignment),m.push(R.colorSpace),m.join()}function Se(R,m){let I=i.get(R);if(R.isVideoTexture&&at(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&I.__version!==R.version){let te=R.image;if(te===null)vt("WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)vt("WebGLRenderer: Texture marked for update but image is incomplete");else{At(I,R,m);return}}else R.isExternalTexture&&(I.__webglTexture=R.sourceTexture?R.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,I.__webglTexture,e.TEXTURE0+m)}function Ae(R,m){let I=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&I.__version!==R.version){At(I,R,m);return}else R.isExternalTexture&&(I.__webglTexture=R.sourceTexture?R.sourceTexture:null);n.bindTexture(e.TEXTURE_2D_ARRAY,I.__webglTexture,e.TEXTURE0+m)}function Ne(R,m){let I=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&I.__version!==R.version){At(I,R,m);return}n.bindTexture(e.TEXTURE_3D,I.__webglTexture,e.TEXTURE0+m)}function xe(R,m){let I=i.get(R);if(R.version>0&&I.__version!==R.version){Qt(I,R,m);return}n.bindTexture(e.TEXTURE_CUBE_MAP,I.__webglTexture,e.TEXTURE0+m)}let qe={[Lf]:e.REPEAT,[pr]:e.CLAMP_TO_EDGE,[Pf]:e.MIRRORED_REPEAT},Yt={[mn]:e.NEAREST,[hr]:e.NEAREST_MIPMAP_NEAREST,[Ro]:e.NEAREST_MIPMAP_LINEAR,[Mn]:e.LINEAR,[Df]:e.LINEAR_MIPMAP_NEAREST,[ta]:e.LINEAR_MIPMAP_LINEAR},$e={[Hf]:e.NEVER,[hs]:e.ALWAYS,[Vf]:e.LESS,[us]:e.LEQUAL,[zf]:e.EQUAL,[ps]:e.GEQUAL,[Wf]:e.GREATER,[Xf]:e.NOTEQUAL};function it(R,m){let I=m.magFilter,te=m.minFilter;if(m.type===Vn&&m.format!==Ii&&m.format!==ni&&t.has("OES_texture_float_linear")===!1&&((I!==mn||te!==mn&&te!==hr)&&vs("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),I=mn,te=te!==mn&&te!==Mn&&m.mipmaps.length>0?hr:mn),e.texParameteri(R,e.TEXTURE_WRAP_S,qe[m.wrapS]),e.texParameteri(R,e.TEXTURE_WRAP_T,qe[m.wrapT]),(R===e.TEXTURE_3D||R===e.TEXTURE_2D_ARRAY)&&e.texParameteri(R,e.TEXTURE_WRAP_R,qe[m.wrapR]),e.texParameteri(R,e.TEXTURE_MAG_FILTER,Yt[I]),e.texParameteri(R,e.TEXTURE_MIN_FILTER,Yt[te]),m.compareFunction&&(e.texParameteri(R,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(R,e.TEXTURE_COMPARE_FUNC,$e[m.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(m.magFilter===mn||m.minFilter!==Ro&&m.minFilter!==ta||m.type===Vn&&t.has("OES_texture_float_linear")===!1)return;if(m.anisotropy>1||i.get(m).__currentAnisotropy){let K=t.get("EXT_texture_filter_anisotropic");e.texParameterf(R,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(m.anisotropy,a.getMaxAnisotropy())),i.get(m).__currentAnisotropy=m.anisotropy}}}function St(R,m){let I=!1;R.__webglInit===void 0&&(R.__webglInit=!0,m.addEventListener("dispose",y),V(m));let te=m.source,K=p.get(te);K===void 0&&(K={},p.set(te,K));let fe=Y(m);if(fe!==R.__cacheKey){K[fe]===void 0&&(K[fe]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,I=!0),K[fe].usedTimes++;let ue=K[R.__cacheKey];ue!==void 0&&(K[R.__cacheKey].usedTimes--,ue.usedTimes===0&&z(m)),R.__cacheKey=fe,R.__webglTexture=K[fe].texture}return I}function Ye(R,m,I){return Math.floor(Math.floor(R/I)/m)}function Pt(R,m,I,te){let fe=R.updateRanges;if(fe.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,m.width,m.height,I,te,m.data);else{fe.sort((Re,C)=>Re.start-C.start);let ue=0;for(let Re=1;Re<fe.length;Re++){let C=fe[ue],W=fe[Re],ie=C.start+C.count,se=Ye(W.start,m.width,4),me=Ye(C.start,m.width,4);W.start<=ie+1&&se===me&&Ye(W.start+W.count-1,m.width,4)===se?C.count=Math.max(C.count,W.start+W.count-C.start):(++ue,fe[ue]=W)}fe.length=ue+1;let X=n.getParameter(e.UNPACK_ROW_LENGTH),q=n.getParameter(e.UNPACK_SKIP_PIXELS),de=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,m.width);for(let Re=0,C=fe.length;Re<C;Re++){let W=fe[Re],ie=Math.floor(W.start/4),se=Math.ceil(W.count/4),me=ie%m.width,_e=Math.floor(ie/m.width),We=se,ae=1;n.pixelStorei(e.UNPACK_SKIP_PIXELS,me),n.pixelStorei(e.UNPACK_SKIP_ROWS,_e),n.texSubImage2D(e.TEXTURE_2D,0,me,_e,We,ae,I,te,m.data)}R.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,X),n.pixelStorei(e.UNPACK_SKIP_PIXELS,q),n.pixelStorei(e.UNPACK_SKIP_ROWS,de)}}function At(R,m,I){let te=e.TEXTURE_2D;(m.isDataArrayTexture||m.isCompressedArrayTexture)&&(te=e.TEXTURE_2D_ARRAY),m.isData3DTexture&&(te=e.TEXTURE_3D);let K=St(R,m),fe=m.source;n.bindTexture(te,R.__webglTexture,e.TEXTURE0+I);let ue=i.get(fe);if(fe.version!==ue.__version||K===!0){if(n.activeTexture(e.TEXTURE0+I),(typeof ImageBitmap<"u"&&m.image instanceof ImageBitmap)===!1){let ae=Ut.getPrimaries(Ut.workingColorSpace),je=m.colorSpace===Fi?null:Ut.getPrimaries(m.colorSpace),Ge=m.colorSpace===Fi||ae===je?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,m.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,m.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ge)}n.pixelStorei(e.UNPACK_ALIGNMENT,m.unpackAlignment);let q=w(m.image,!1,a.maxTextureSize);q=Pe(m,q);let de=r.convert(m.format,m.colorSpace),Re=r.convert(m.type),C=T(m.internalFormat,de,Re,m.normalized,m.colorSpace,m.isVideoTexture);it(te,m);let W,ie=m.mipmaps,se=m.isVideoTexture!==!0,me=ue.__version===void 0||K===!0,_e=fe.dataReady,We=A(m,q);if(m.isDepthTexture)C=s(m.format===ni,m.type),me&&(se?n.texStorage2D(e.TEXTURE_2D,1,C,q.width,q.height):n.texImage2D(e.TEXTURE_2D,0,C,q.width,q.height,0,de,Re,null));else if(m.isDataTexture)if(ie.length>0){se&&me&&n.texStorage2D(e.TEXTURE_2D,We,C,ie[0].width,ie[0].height);for(let ae=0,je=ie.length;ae<je;ae++)W=ie[ae],se?_e&&n.texSubImage2D(e.TEXTURE_2D,ae,0,0,W.width,W.height,de,Re,W.data):n.texImage2D(e.TEXTURE_2D,ae,C,W.width,W.height,0,de,Re,W.data);m.generateMipmaps=!1}else se?(me&&n.texStorage2D(e.TEXTURE_2D,We,C,q.width,q.height),_e&&Pt(m,q,de,Re)):n.texImage2D(e.TEXTURE_2D,0,C,q.width,q.height,0,de,Re,q.data);else if(m.isCompressedTexture)if(m.isCompressedArrayTexture){se&&me&&n.texStorage3D(e.TEXTURE_2D_ARRAY,We,C,ie[0].width,ie[0].height,q.depth);for(let ae=0,je=ie.length;ae<je;ae++)if(W=ie[ae],m.format!==ti)if(de!==null)if(se){if(_e)if(m.layerUpdates.size>0){let Ge=Fs(W.width,W.height,m.format,m.type);for(let ve of m.layerUpdates){let Qe=W.data.subarray(ve*Ge/W.data.BYTES_PER_ELEMENT,(ve+1)*Ge/W.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ae,0,0,ve,W.width,W.height,1,de,Qe)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ae,0,0,0,W.width,W.height,q.depth,de,W.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,ae,C,W.width,W.height,q.depth,0,W.data,0,0);else vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else se?_e&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,ae,0,0,0,W.width,W.height,q.depth,de,Re,W.data):n.texImage3D(e.TEXTURE_2D_ARRAY,ae,C,W.width,W.height,q.depth,0,de,Re,W.data);m.layerUpdates.size>0&&m.clearLayerUpdates()}else{se&&me&&n.texStorage2D(e.TEXTURE_2D,We,C,ie[0].width,ie[0].height);for(let ae=0,je=ie.length;ae<je;ae++)W=ie[ae],m.format!==ti?de!==null?se?_e&&n.compressedTexSubImage2D(e.TEXTURE_2D,ae,0,0,W.width,W.height,de,W.data):n.compressedTexImage2D(e.TEXTURE_2D,ae,C,W.width,W.height,0,W.data):vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):se?_e&&n.texSubImage2D(e.TEXTURE_2D,ae,0,0,W.width,W.height,de,Re,W.data):n.texImage2D(e.TEXTURE_2D,ae,C,W.width,W.height,0,de,Re,W.data)}else if(m.isDataArrayTexture)if(se){if(me&&n.texStorage3D(e.TEXTURE_2D_ARRAY,We,C,q.width,q.height,q.depth),_e)if(m.layerUpdates.size>0){let ae=Fs(q.width,q.height,m.format,m.type);for(let je of m.layerUpdates){let Ge=q.data.subarray(je*ae/q.data.BYTES_PER_ELEMENT,(je+1)*ae/q.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,je,q.width,q.height,1,de,Re,Ge)}m.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,q.width,q.height,q.depth,de,Re,q.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,C,q.width,q.height,q.depth,0,de,Re,q.data);else if(m.isData3DTexture)se?(me&&n.texStorage3D(e.TEXTURE_3D,We,C,q.width,q.height,q.depth),_e&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,q.width,q.height,q.depth,de,Re,q.data)):n.texImage3D(e.TEXTURE_3D,0,C,q.width,q.height,q.depth,0,de,Re,q.data);else if(m.isFramebufferTexture){if(me)if(se)n.texStorage2D(e.TEXTURE_2D,We,C,q.width,q.height);else{let ae=q.width,je=q.height;for(let Ge=0;Ge<We;Ge++)n.texImage2D(e.TEXTURE_2D,Ge,C,ae,je,0,de,Re,null),ae>>=1,je>>=1}}else if(m.isHTMLTexture){if(typeof e.texElementSubImage2D=="function"){let ae=e.canvas;if(ae.getAttribute("content")!=="drawable"&&ae.setAttribute("content","drawable"),q.hasAttribute("drawable")||q.setAttribute("drawable",""),q.parentNode!==ae){ae.appendChild(q),g.add(m),ae.onpaint=Qe=>{let Bt=Qe.changedElements;for(let Ln of g)Bt.includes(Ln.image)&&(Ln.needsUpdate=!0)},ae.requestPaint();return}let je;try{je=ae.getElementImageDefaultSize(q)}catch(Qe){if(Qe.name!=="InvalidStateError")throw Qe;ae.requestPaint();return}let Ge=Math.ceil(je.width),ve=Math.ceil(je.height);if(Ge===0||ve===0)return;(me||R.__width!==Ge||R.__height!==ve)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,Ge,ve,0,e.RGBA,e.UNSIGNED_BYTE,null),R.__width=Ge,R.__height=ve),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,q,{width:Ge,height:ve}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(ie.length>0){if(se&&me){let ae=Te(ie[0]);n.texStorage2D(e.TEXTURE_2D,We,C,ae.width,ae.height)}for(let ae=0,je=ie.length;ae<je;ae++)W=ie[ae],se?_e&&n.texSubImage2D(e.TEXTURE_2D,ae,0,0,de,Re,W):n.texImage2D(e.TEXTURE_2D,ae,C,de,Re,W);m.generateMipmaps=!1}else if(se){if(me){let ae=Te(q);n.texStorage2D(e.TEXTURE_2D,We,C,ae.width,ae.height)}_e&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,de,Re,q)}else n.texImage2D(e.TEXTURE_2D,0,C,de,Re,q);U(m)&&m.mipmapsAutoUpdate===!0&&S(te),ue.__version=fe.version,m.onUpdate&&m.onUpdate(m)}R.__version=m.version}function Qt(R,m,I){if(m.image.length!==6)return;let te=St(R,m),K=m.source;n.bindTexture(e.TEXTURE_CUBE_MAP,R.__webglTexture,e.TEXTURE0+I);let fe=i.get(K);if(K.version!==fe.__version||te===!0){n.activeTexture(e.TEXTURE0+I);let ue=Ut.getPrimaries(Ut.workingColorSpace),X=m.colorSpace===Fi?null:Ut.getPrimaries(m.colorSpace),q=m.colorSpace===Fi||ue===X?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,m.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,m.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,m.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,q);let de=m.isCompressedTexture||m.image[0].isCompressedTexture,Re=m.image[0]&&m.image[0].isDataTexture,C=[];for(let ve=0;ve<6;ve++)!de&&!Re?C[ve]=w(m.image[ve],!0,a.maxCubemapSize):C[ve]=Re?m.image[ve].image:m.image[ve],C[ve]=Pe(m,C[ve]);let W=C[0],ie=r.convert(m.format,m.colorSpace),se=r.convert(m.type),me=T(m.internalFormat,ie,se,m.normalized,m.colorSpace),_e=m.isVideoTexture!==!0,We=fe.__version===void 0||te===!0,ae=K.dataReady,je=A(m,W);it(e.TEXTURE_CUBE_MAP,m);let Ge;if(m.isDepthTexture){if(me=s(m.format===ni,m.type),We)if(_e)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,me,W.width,W.height);else for(let ve=0;ve<6;ve++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,me,W.width,W.height,0,ie,se,null)}else if(de){_e&&We&&n.texStorage2D(e.TEXTURE_CUBE_MAP,je,me,W.width,W.height);for(let ve=0;ve<6;ve++){Ge=C[ve].mipmaps;for(let Qe=0;Qe<Ge.length;Qe++){let Bt=Ge[Qe];m.format!==ti?ie!==null?_e?ae&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Qe,0,0,Bt.width,Bt.height,ie,Bt.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Qe,me,Bt.width,Bt.height,0,Bt.data):vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):_e?ae&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Qe,0,0,Bt.width,Bt.height,ie,se,Bt.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Qe,me,Bt.width,Bt.height,0,ie,se,Bt.data)}}}else{if(Ge=m.mipmaps,_e&&We){Ge.length>0&&je++;let ve=Te(C[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,je,me,ve.width,ve.height)}for(let ve=0;ve<6;ve++)if(Re){_e?ae&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,C[ve].width,C[ve].height,ie,se,C[ve].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,me,C[ve].width,C[ve].height,0,ie,se,C[ve].data);for(let Qe=0;Qe<Ge.length;Qe++){let Ln=Ge[Qe].image[ve].image;_e?ae&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Qe+1,0,0,Ln.width,Ln.height,ie,se,Ln.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Qe+1,me,Ln.width,Ln.height,0,ie,se,Ln.data)}}else{_e?ae&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,ie,se,C[ve]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,me,ie,se,C[ve]);for(let Qe=0;Qe<Ge.length;Qe++){let Bt=Ge[Qe];_e?ae&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Qe+1,0,0,ie,se,Bt.image[ve]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Qe+1,me,ie,se,Bt.image[ve])}}}U(m)&&m.mipmapsAutoUpdate===!0&&S(e.TEXTURE_CUBE_MAP),fe.__version=K.version,m.onUpdate&&m.onUpdate(m)}R.__version=m.version}function Rt(R,m,I,te,K,fe){let ue=r.convert(I.format,I.colorSpace),X=r.convert(I.type),q=T(I.internalFormat,ue,X,I.normalized,I.colorSpace),de=i.get(m),Re=i.get(I);if(Re.__renderTarget=m,!de.__hasExternalTextures){let C=Math.max(1,m.width>>fe),W=Math.max(1,m.height>>fe);K===e.TEXTURE_3D||K===e.TEXTURE_2D_ARRAY?n.texImage3D(K,fe,q,C,W,m.depth,0,ue,X,null):n.texImage2D(K,fe,q,C,W,0,ue,X,null)}n.bindFramebuffer(e.FRAMEBUFFER,R),$(m)?h.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,te,K,Re.__webglTexture,0,ce(m)):(K===e.TEXTURE_2D||K>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,te,K,Re.__webglTexture,fe),n.bindFramebuffer(e.FRAMEBUFFER,null)}function un(R,m,I){if(e.bindRenderbuffer(e.RENDERBUFFER,R),m.depthBuffer){let te=m.depthTexture,K=te&&te.isDepthTexture?te.type:null,fe=s(m.stencilBuffer,K),ue=m.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;$(m)?h.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ce(m),fe,m.width,m.height):I?e.renderbufferStorageMultisample(e.RENDERBUFFER,ce(m),fe,m.width,m.height):e.renderbufferStorage(e.RENDERBUFFER,fe,m.width,m.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,ue,e.RENDERBUFFER,R)}else{let te=m.textures;for(let K=0;K<te.length;K++){let fe=te[K],ue=r.convert(fe.format,fe.colorSpace),X=r.convert(fe.type),q=T(fe.internalFormat,ue,X,fe.normalized,fe.colorSpace);$(m)?h.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ce(m),q,m.width,m.height):I?e.renderbufferStorageMultisample(e.RENDERBUFFER,ce(m),q,m.width,m.height):e.renderbufferStorage(e.RENDERBUFFER,q,m.width,m.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Ft(R,m,I){let te=m.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,R),!(m.depthTexture&&m.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let K=i.get(m.depthTexture);K.__renderTarget=m;let fe=te?m.depthTexture.image[0]:m.depthTexture.image;(!K.__webglTexture||fe.width!==m.width||fe.height!==m.height)&&(fe.width=m.width,fe.height=m.height,m.depthTexture.needsUpdate=!0),te?xe(m.depthTexture,0):Se(m.depthTexture,0);let ue=K.__webglTexture,X=ce(m),q=te?e.TEXTURE_CUBE_MAP_POSITIVE_X+I:e.TEXTURE_2D,de=m.depthTexture.format===ni?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(m.depthTexture.format===Ii)$(m)?h.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,de,q,ue,0,X):e.framebufferTexture2D(e.FRAMEBUFFER,de,q,ue,0);else if(m.depthTexture.format===ni)$(m)?h.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,de,q,ue,0,X):e.framebufferTexture2D(e.FRAMEBUFFER,de,q,ue,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ot(R){let m=i.get(R),I=R.isWebGLCubeRenderTarget===!0;if(m.__boundDepthTexture!==R.depthTexture){let te=R.depthTexture;if(m.__depthDisposeCallback&&m.__depthDisposeCallback(),te){let K=()=>{delete m.__boundDepthTexture,delete m.__depthDisposeCallback,te.removeEventListener("dispose",K)};te.addEventListener("dispose",K),m.__depthDisposeCallback=K}m.__boundDepthTexture=te}if(R.depthTexture&&!m.__autoAllocateDepthBuffer)if(I)for(let te=0;te<6;te++)Ft(m.__webglFramebuffer[te],R,te);else R.texture.mipmaps.length>0?Ft(m.__webglFramebuffer[0],R,0):Ft(m.__webglFramebuffer,R,0);else if(I){m.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(n.bindFramebuffer(e.FRAMEBUFFER,m.__webglFramebuffer[te]),m.__webglDepthbuffer[te]===void 0)m.__webglDepthbuffer[te]=e.createRenderbuffer(),un(m.__webglDepthbuffer[te],R,!1);else{let K=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,fe=m.__webglDepthbuffer[te];e.bindRenderbuffer(e.RENDERBUFFER,fe),e.framebufferRenderbuffer(e.FRAMEBUFFER,K,e.RENDERBUFFER,fe)}}else if(R.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,m.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,m.__webglFramebuffer),m.__webglDepthbuffer===void 0)m.__webglDepthbuffer=e.createRenderbuffer(),un(m.__webglDepthbuffer,R,!1);else{let K=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,fe=m.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,fe),e.framebufferRenderbuffer(e.FRAMEBUFFER,K,e.RENDERBUFFER,fe)}n.bindFramebuffer(e.FRAMEBUFFER,null)}function Dt(R,m,I){let te=i.get(R);m!==void 0&&Rt(te.__webglFramebuffer,R,R.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),I!==void 0&&Ot(R)}function an(R){let m=R.texture,I=i.get(R),te=i.get(m);R.addEventListener("dispose",N),V(R);let K=R.textures,fe=R.isWebGLCubeRenderTarget===!0,ue=K.length>1;if(ue||(te.__webglTexture===void 0&&(te.__webglTexture=e.createTexture()),te.__version=m.version,o.memory.textures++),fe){I.__webglFramebuffer=[];for(let X=0;X<6;X++)if(m.mipmaps.length>0){I.__webglFramebuffer[X]=[];for(let q=0;q<m.mipmaps.length;q++)I.__webglFramebuffer[X][q]=e.createFramebuffer()}else I.__webglFramebuffer[X]=e.createFramebuffer()}else{if(m.mipmaps.length>0){I.__webglFramebuffer=[];for(let X=0;X<m.mipmaps.length;X++)I.__webglFramebuffer[X]=e.createFramebuffer()}else I.__webglFramebuffer=e.createFramebuffer();if(ue)for(let X=0,q=K.length;X<q;X++){let de=i.get(K[X]);de.__webglTexture===void 0&&(de.__webglTexture=e.createTexture(),o.memory.textures++)}if(R.samples>0&&$(R)===!1){I.__webglMultisampledFramebuffer=e.createFramebuffer(),I.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,I.__webglMultisampledFramebuffer);for(let X=0;X<K.length;X++){let q=K[X];I.__webglColorRenderbuffer[X]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,I.__webglColorRenderbuffer[X]);let de=r.convert(q.format,q.colorSpace),Re=r.convert(q.type),C=T(q.internalFormat,de,Re,q.normalized,q.colorSpace,R.isXRRenderTarget===!0),W=ce(R);e.renderbufferStorageMultisample(e.RENDERBUFFER,W,C,R.width,R.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+X,e.RENDERBUFFER,I.__webglColorRenderbuffer[X])}e.bindRenderbuffer(e.RENDERBUFFER,null),R.depthBuffer&&(I.__webglDepthRenderbuffer=e.createRenderbuffer(),un(I.__webglDepthRenderbuffer,R,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(fe){n.bindTexture(e.TEXTURE_CUBE_MAP,te.__webglTexture),it(e.TEXTURE_CUBE_MAP,m);for(let X=0;X<6;X++)if(m.mipmaps.length>0)for(let q=0;q<m.mipmaps.length;q++)Rt(I.__webglFramebuffer[X][q],R,m,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+X,q);else Rt(I.__webglFramebuffer[X],R,m,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+X,0);U(m)?S(e.TEXTURE_CUBE_MAP):m.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,m.mipmaps.length-1),n.unbindTexture()}else if(ue){for(let X=0,q=K.length;X<q;X++){let de=K[X],Re=i.get(de),C=e.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(C=R.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(C,Re.__webglTexture),it(C,de),Rt(I.__webglFramebuffer,R,de,e.COLOR_ATTACHMENT0+X,C,0),U(de)&&S(C)}n.unbindTexture()}else{let X=e.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(X=R.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(X,te.__webglTexture),it(X,m),m.mipmaps.length>0)for(let q=0;q<m.mipmaps.length;q++)Rt(I.__webglFramebuffer[q],R,m,e.COLOR_ATTACHMENT0,X,q);else Rt(I.__webglFramebuffer,R,m,e.COLOR_ATTACHMENT0,X,0);U(m)?S(X):m.mipmaps.length>0&&e.texParameteri(X,e.TEXTURE_MAX_LEVEL,m.mipmaps.length-1),n.unbindTexture()}R.depthBuffer&&Ot(R)}function v(R){let m=R.textures;for(let I=0,te=m.length;I<te;I++){let K=m[I];if(U(K)&&K.mipmapsAutoUpdate===!0){let fe=E(R),ue=i.get(K).__webglTexture;n.bindTexture(fe,ue),S(fe),n.unbindTexture()}}}let Z=[];function H(R){if(R.samples>0){if($(R)===!1){let m=R.textures,I=R.width,te=R.height,K=e.COLOR_BUFFER_BIT,fe=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ue=i.get(R),X=m.length>1;if(X)for(let de=0;de<m.length;de++)n.bindFramebuffer(e.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+de,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,ue.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+de,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,ue.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,ue.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,ue.__webglFramebuffer);for(let de=0;de<m.length;de++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(K|=e.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(K|=e.STENCIL_BUFFER_BIT)),X){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,ue.__webglColorRenderbuffer[de]);let Re=i.get(m[de]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,Re,0)}e.blitFramebuffer(0,0,I,te,0,0,I,te,K,e.NEAREST),u===!0&&(Z.length=0,Z.push(e.COLOR_ATTACHMENT0+de),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Z.push(fe),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Z))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),X)for(let de=0;de<m.length;de++){n.bindFramebuffer(e.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+de,e.RENDERBUFFER,ue.__webglColorRenderbuffer[de]);let Re=i.get(m[de]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,ue.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+de,e.TEXTURE_2D,Re,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,ue.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&u){let m=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[m])}}}function ce(R){return Math.min(a.maxSamples,R.samples)}function $(R){let m=i.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&m.__useRenderToTexture!==!1}function at(R){let m=o.render.frame;l.get(R)!==m&&(l.set(R,m),R.update())}function Pe(R,m){let I=R.colorSpace,te=R.format,K=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||I!==cs&&I!==Fi&&(Ut.getTransfer(I)===Tt?(te!==ti||K!==Dn)&&vt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):yt("WebGLTextures: Unsupported texture color space:",I)),m}function Te(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(f.width=R.naturalWidth||R.width,f.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(f.width=R.displayWidth,f.height=R.displayHeight):(f.width=R.width,f.height=R.height),f}this.allocateTextureUnit=lt,this.resetTextureUnits=oe,this.getTextureUnits=Fe,this.setTextureUnits=Be,this.setTexture2D=Se,this.setTexture2DArray=Ae,this.setTexture3D=Ne,this.setTextureCube=xe,this.rebindTextures=Dt,this.setupRenderTarget=an,this.updateRenderTargetMipmap=v,this.updateMultisampleRenderTarget=H,this.setupDepthRenderbuffer=Ot,this.setupFrameBufferTexture=Rt,this.useMultisampledRTT=$,this.dispose=ee}function K0(e,t){function n(i,a=Fi){let r,o=Ut.getTransfer(a);if(i===Dn)return e.UNSIGNED_BYTE;if(i===Co)return e.UNSIGNED_SHORT_4_4_4_4;if(i===yo)return e.UNSIGNED_SHORT_5_5_5_1;if(i===If)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===Of)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===Uf)return e.BYTE;if(i===Nf)return e.SHORT;if(i===Da)return e.UNSIGNED_SHORT;if(i===wo)return e.INT;if(i===hi)return e.UNSIGNED_INT;if(i===Vn)return e.FLOAT;if(i===zn)return e.HALF_FLOAT;if(i===Ff)return e.ALPHA;if(i===Bf)return e.RGB;if(i===ti)return e.RGBA;if(i===Ii)return e.DEPTH_COMPONENT;if(i===ni)return e.DEPTH_STENCIL;if(i===Gf)return e.RED;if(i===Lo)return e.RED_INTEGER;if(i===Oi)return e.RG;if(i===Po)return e.RG_INTEGER;if(i===Do)return e.RGBA_INTEGER;if(i===mr||i===gr||i===_r||i===vr)if(o===Tt)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===mr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===gr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===_r)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===vr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===mr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===gr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===_r)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===vr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Uo||i===No||i===Io||i===Oo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Uo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===No)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Io)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Oo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Fo||i===Bo||i===Go||i===ko||i===Ho||i===xr||i===Vo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Fo||i===Bo)return o===Tt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Go)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===ko)return r.COMPRESSED_R11_EAC;if(i===Ho)return r.COMPRESSED_SIGNED_R11_EAC;if(i===xr)return r.COMPRESSED_RG11_EAC;if(i===Vo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===zo||i===Wo||i===Xo||i===qo||i===$o||i===Ko||i===Yo||i===Zo||i===jo||i===Qo||i===Jo||i===es||i===ts||i===ns)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===zo)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Wo)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Xo)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===qo)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===$o)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ko)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Yo)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Zo)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===jo)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Qo)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Jo)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===es)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ts)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ns)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===is||i===as||i===rs)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===is)return o===Tt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===as)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===rs)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===os||i===ss||i===Mr||i===ls)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===os)return r.COMPRESSED_RED_RGTC1_EXT;if(i===ss)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Mr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ls)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ni?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:n}}var Y0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Z0=`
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

}`,$s=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,n){if(this.texture===null){let i=new Cs(t.texture);(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let n=t.cameras[0].viewport,i=new kt({vertexShader:Y0,fragmentShader:Z0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new Nt(new Xn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ks=class extends Zf{constructor(t,n){super();let i=this,a=null,r=1,o=null,h="local-floor",u=1,f=null,l=null,g=null,x=null,p=null,M=null,b=typeof XRWebGLBinding<"u",c=new $s,d={},w=n.getContextAttributes(),U=null,S=null,E=[],T=[],s=new Gt,A=null,V=null,D=new ki;D.viewport=new on;let y=new ki;y.viewport=new on;let N=[D,y],L=new dc,k=null,ee=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let Se=E[Y];return Se===void 0&&(Se=new Tr,E[Y]=Se),Se.getTargetRaySpace()},this.getControllerGrip=function(Y){let Se=E[Y];return Se===void 0&&(Se=new Tr,E[Y]=Se),Se.getGripSpace()},this.getHand=function(Y){let Se=E[Y];return Se===void 0&&(Se=new Tr,E[Y]=Se),Se.getHandSpace()};function j(Y){let Se=T.indexOf(Y.inputSource);if(Se===-1)return;let Ae=E[Se];Ae!==void 0&&(Ae.update(Y.inputSource,Y.frame,f||o),Ae.dispatchEvent({type:Y.type,data:Y.inputSource}))}function z(){a.removeEventListener("select",j),a.removeEventListener("selectstart",j),a.removeEventListener("selectend",j),a.removeEventListener("squeeze",j),a.removeEventListener("squeezestart",j),a.removeEventListener("squeezeend",j),a.removeEventListener("end",z),a.removeEventListener("inputsourceschange",ne);for(let Y=0;Y<E.length;Y++){let Se=T[Y];Se!==null&&(T[Y]=null,E[Y].disconnect(Se))}k=null,ee=null,c.reset();for(let Y in d)delete d[Y];if(t.setRenderTarget(U),p=null,x=null,g=null,a=null,S=null,lt.stop(),i.isPresenting=!1,t.setPixelRatio(A),t.setSize(s.width,s.height,!1),V!==null){let Y=V.camera;Y.fov=V.fov,Y.zoom=V.zoom,Y.updateProjectionMatrix(),V=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,i.isPresenting===!0&&vt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){h=Y,i.isPresenting===!0&&vt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return f||o},this.setReferenceSpace=function(Y){f=Y},this.getBaseLayer=function(){return x!==null?x:p},this.getBinding=function(){return g===null&&b&&(g=new XRWebGLBinding(a,n)),g},this.getFrame=function(){return M},this.getSession=function(){return a},this.setSession=async function(Y){if(a=Y,a!==null){if(U=t.getRenderTarget(),a.addEventListener("select",j),a.addEventListener("selectstart",j),a.addEventListener("selectend",j),a.addEventListener("squeeze",j),a.addEventListener("squeezestart",j),a.addEventListener("squeezeend",j),a.addEventListener("end",z),a.addEventListener("inputsourceschange",ne),w.xrCompatible!==!0&&await n.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(s),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ae=null,Ne=null,xe=null;w.depth&&(xe=w.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,Ae=w.stencil?ni:Ii,Ne=w.stencil?Ni:hi);let qe={colorFormat:n.RGBA8,depthFormat:xe,scaleFactor:r};g=this.getBinding(),x=g.createProjectionLayer(qe),a.updateRenderState({layers:[x]}),t.setPixelRatio(1),t.setSize(x.textureWidth,x.textureHeight,!1),S=new Un(x.textureWidth,x.textureHeight,{format:ti,type:Dn,depthTexture:new ia(x.textureWidth,x.textureHeight,Ne,void 0,void 0,void 0,void 0,void 0,void 0,Ae),stencilBuffer:w.stencil,colorSpace:t.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1,storeMultisampledDepthBuffer:x.ignoreDepthValues===!1,storeMultisampledStencilBuffer:x.ignoreDepthValues===!1})}else{let Ae={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(a,n,Ae),a.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new Un(p.framebufferWidth,p.framebufferHeight,{format:ti,type:Dn,colorSpace:t.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(u),f=null,o=await a.requestReferenceSpace(h),lt.setContext(a),lt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return c.getDepthTexture()};function ne(Y){for(let Se=0;Se<Y.removed.length;Se++){let Ae=Y.removed[Se],Ne=T.indexOf(Ae);Ne>=0&&(T[Ne]=null,E[Ne].disconnect(Ae))}for(let Se=0;Se<Y.added.length;Se++){let Ae=Y.added[Se],Ne=T.indexOf(Ae);if(Ne===-1){for(let qe=0;qe<E.length;qe++)if(qe>=T.length){T.push(Ae),Ne=qe;break}else if(T[qe]===null){T[qe]=Ae,Ne=qe;break}if(Ne===-1)break}let xe=E[Ne];xe&&xe.connect(Ae)}}function Q(Y,Se){Se===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(Se.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(a===null)return;let Se=Y.near,Ae=Y.far;c.texture!==null&&(c.depthNear>0&&(Se=c.depthNear),c.depthFar>0&&(Ae=c.depthFar)),L.near=y.near=D.near=Se,L.far=y.far=D.far=Ae,(k!==L.near||ee!==L.far)&&(a.updateRenderState({depthNear:L.near,depthFar:L.far}),k=L.near,ee=L.far),L.layers.mask=Y.layers.mask|6,D.layers.mask=L.layers.mask&-5,y.layers.mask=L.layers.mask&-3;let Ne=Y.parent,xe=L.cameras;Q(L,Ne);for(let qe=0;qe<xe.length;qe++)Q(xe[qe],Ne);L.projectionMatrix.copy(D.projectionMatrix),L.projectionMatrixInverse.copy(D.projectionMatrixInverse),V===null&&Y.isPerspectiveCamera&&(V={camera:Y,fov:Y.fov,zoom:Y.zoom}),oe(Y,L,Ne)};function oe(Y,Se,Ae){Ae===null?Y.matrix.copy(Se.matrixWorld):(Y.matrix.copy(Ae.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(Se.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(Se.projectionMatrix),Y.projectionMatrixInverse.copy(Se.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=jf*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(x===null&&p===null))return u},this.setFoveation=function(Y){u=Y,x!==null&&(x.fixedFoveation=Y),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Y)},this.hasDepthSensing=function(){return c.texture!==null},this.getDepthSensingMesh=function(){return c.getMesh(L)},this.getCameraTexture=function(Y){return d[Y]};let Fe=null;function Be(Y,Se){if(l=Se.getViewerPose(f||o),M=Se,l!==null){let Ae=l.views;p!==null&&(t.setRenderTargetFramebuffer(S,p.framebuffer),t.setRenderTarget(S));let Ne=!1;Ae.length!==L.cameras.length&&(L.cameras.length=0,Ne=!0);for(let $e=0;$e<Ae.length;$e++){let it=Ae[$e],St=null;if(p!==null)St=p.getViewport(it);else{let Pt=g.getViewSubImage(x,it);St=Pt.viewport,$e===0&&(t.setRenderTargetTextures(S,Pt.colorTexture,Pt.depthStencilTexture),t.setRenderTarget(S))}let Ye=N[$e];Ye===void 0&&(Ye=new ki,Ye.layers.enable($e),Ye.viewport=new on,N[$e]=Ye),Ye.matrix.fromArray(it.transform.matrix),Ye.matrix.decompose(Ye.position,Ye.quaternion,Ye.scale),Ye.projectionMatrix.fromArray(it.projectionMatrix),Ye.projectionMatrixInverse.copy(Ye.projectionMatrix).invert(),Ye.viewport.set(St.x,St.y,St.width,St.height),$e===0&&(L.matrix.copy(Ye.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Ne===!0&&L.cameras.push(Ye)}let xe=a.enabledFeatures;if(xe&&xe.includes("depth-sensing")&&a.depthUsage=="gpu-optimized"&&b){g=i.getBinding();let $e=g.getDepthInformation(Ae[0]);$e&&$e.isValid&&$e.texture&&c.init($e,a.renderState)}if(xe&&xe.includes("camera-access")&&b){t.state.unbindTexture(),g=i.getBinding();for(let $e=0;$e<Ae.length;$e++){let it=Ae[$e].camera;if(it){let St=d[it];St||(St=new Cs,d[it]=St);let Ye=g.getCameraImage(it);St.sourceTexture=Ye}}}}for(let Ae=0;Ae<E.length;Ae++){let Ne=T[Ae],xe=E[Ae];Ne!==null&&xe!==void 0&&xe.update(Ne,Se,f||o)}Fe&&Fe(Y,Se),Se.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Se}),M=null}let lt=new Uc;lt.setAnimationLoop(Be),this.setAnimationLoop=function(Y){Fe=Y},this.dispose=function(){}}},j0=new sn,zc=new ot;zc.set(-1,0,0,0,1,0,0,0,1);function Q0(e,t){function n(c,d){c.matrixAutoUpdate===!0&&c.updateMatrix(),d.value.copy(c.matrix)}function i(c,d){d.color.getRGB(c.fogColor.value,Os(e)),d.isFog?(c.fogNear.value=d.near,c.fogFar.value=d.far):d.isFogExp2&&(c.fogDensity.value=d.density)}function a(c,d,w,U,S){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?r(c,d):d.isMeshLambertMaterial?(r(c,d),d.envMap&&(c.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(r(c,d),g(c,d)):d.isMeshPhongMaterial?(r(c,d),l(c,d),d.envMap&&(c.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(r(c,d),x(c,d),d.isMeshPhysicalMaterial&&p(c,d,S)):d.isMeshMatcapMaterial?(r(c,d),M(c,d)):d.isMeshDepthMaterial?r(c,d):d.isMeshDistanceMaterial?(r(c,d),b(c,d)):d.isMeshNormalMaterial?r(c,d):d.isLineBasicMaterial?(o(c,d),d.isLineDashedMaterial&&h(c,d)):d.isPointsMaterial?u(c,d,w,U):d.isSpriteMaterial?f(c,d):d.isShadowMaterial?(c.color.value.copy(d.color),c.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(c,d){c.opacity.value=d.opacity,d.color&&c.diffuse.value.copy(d.color),d.emissive&&c.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(c.map.value=d.map,n(d.map,c.mapTransform)),d.alphaMap&&(c.alphaMap.value=d.alphaMap,n(d.alphaMap,c.alphaMapTransform)),d.bumpMap&&(c.bumpMap.value=d.bumpMap,n(d.bumpMap,c.bumpMapTransform),c.bumpScale.value=d.bumpScale,d.side===tn&&(c.bumpScale.value*=-1)),d.normalMap&&(c.normalMap.value=d.normalMap,n(d.normalMap,c.normalMapTransform),c.normalScale.value.copy(d.normalScale),d.side===tn&&c.normalScale.value.negate()),d.displacementMap&&(c.displacementMap.value=d.displacementMap,n(d.displacementMap,c.displacementMapTransform),c.displacementScale.value=d.displacementScale,c.displacementBias.value=d.displacementBias),d.emissiveMap&&(c.emissiveMap.value=d.emissiveMap,n(d.emissiveMap,c.emissiveMapTransform)),d.specularMap&&(c.specularMap.value=d.specularMap,n(d.specularMap,c.specularMapTransform)),d.alphaTest>0&&(c.alphaTest.value=d.alphaTest);let w=t.get(d),U=w.envMap,S=w.envMapRotation;U&&(c.envMap.value=U,c.envMapRotation.value.setFromMatrix4(j0.makeRotationFromEuler(S)).transpose(),U.isCubeTexture&&U.isRenderTargetTexture===!1&&c.envMapRotation.value.premultiply(zc),c.reflectivity.value=d.reflectivity,c.ior.value=d.ior,c.refractionRatio.value=d.refractionRatio),d.lightMap&&(c.lightMap.value=d.lightMap,c.lightMapIntensity.value=d.lightMapIntensity,n(d.lightMap,c.lightMapTransform)),d.aoMap&&(c.aoMap.value=d.aoMap,c.aoMapIntensity.value=d.aoMapIntensity,n(d.aoMap,c.aoMapTransform))}function o(c,d){c.diffuse.value.copy(d.color),c.opacity.value=d.opacity,d.map&&(c.map.value=d.map,n(d.map,c.mapTransform))}function h(c,d){c.dashSize.value=d.dashSize,c.totalSize.value=d.dashSize+d.gapSize,c.scale.value=d.scale}function u(c,d,w,U){c.diffuse.value.copy(d.color),c.opacity.value=d.opacity,c.size.value=d.size*w,c.scale.value=U*.5,d.map&&(c.map.value=d.map,n(d.map,c.uvTransform)),d.alphaMap&&(c.alphaMap.value=d.alphaMap,n(d.alphaMap,c.alphaMapTransform)),d.alphaTest>0&&(c.alphaTest.value=d.alphaTest)}function f(c,d){c.diffuse.value.copy(d.color),c.opacity.value=d.opacity,c.rotation.value=d.rotation,d.map&&(c.map.value=d.map,n(d.map,c.mapTransform)),d.alphaMap&&(c.alphaMap.value=d.alphaMap,n(d.alphaMap,c.alphaMapTransform)),d.alphaTest>0&&(c.alphaTest.value=d.alphaTest)}function l(c,d){c.specular.value.copy(d.specular),c.shininess.value=Math.max(d.shininess,1e-4)}function g(c,d){d.gradientMap&&(c.gradientMap.value=d.gradientMap)}function x(c,d){c.metalness.value=d.metalness,d.metalnessMap&&(c.metalnessMap.value=d.metalnessMap,n(d.metalnessMap,c.metalnessMapTransform)),c.roughness.value=d.roughness,d.roughnessMap&&(c.roughnessMap.value=d.roughnessMap,n(d.roughnessMap,c.roughnessMapTransform)),d.envMap&&(c.envMapIntensity.value=d.envMapIntensity)}function p(c,d,w){c.ior.value=d.ior,d.diffuseRoughness>0&&(c.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(c.diffuseRoughnessMap.value=d.diffuseRoughnessMap,n(d.diffuseRoughnessMap,c.diffuseRoughnessMapTransform))),d.sheen>0&&(c.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),c.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(c.sheenColorMap.value=d.sheenColorMap,n(d.sheenColorMap,c.sheenColorMapTransform)),d.sheenRoughnessMap&&(c.sheenRoughnessMap.value=d.sheenRoughnessMap,n(d.sheenRoughnessMap,c.sheenRoughnessMapTransform))),d.clearcoat>0&&(c.clearcoat.value=d.clearcoat,c.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(c.clearcoatMap.value=d.clearcoatMap,n(d.clearcoatMap,c.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,n(d.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(c.clearcoatNormalMap.value=d.clearcoatNormalMap,n(d.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===tn&&c.clearcoatNormalScale.value.negate())),d.dispersion>0&&(c.dispersion.value=d.dispersion),d.retroreflectivity>0&&(c.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(c.iridescence.value=d.iridescence,c.iridescenceIOR.value=d.iridescenceIOR,c.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,c.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(c.iridescenceMap.value=d.iridescenceMap,n(d.iridescenceMap,c.iridescenceMapTransform)),d.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=d.iridescenceThicknessMap,n(d.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),d.transmission>0&&(c.transmission.value=d.transmission,c.transmissionSamplerMap.value=w.texture,c.transmissionSamplerSize.value.set(w.width,w.height),d.transmissionMap&&(c.transmissionMap.value=d.transmissionMap,n(d.transmissionMap,c.transmissionMapTransform)),c.thickness.value=d.thickness,d.thicknessMap&&(c.thicknessMap.value=d.thicknessMap,n(d.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=d.attenuationDistance,c.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(c.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(c.anisotropyMap.value=d.anisotropyMap,n(d.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=d.specularIntensity,c.specularColor.value.copy(d.specularColor),d.specularColorMap&&(c.specularColorMap.value=d.specularColorMap,n(d.specularColorMap,c.specularColorMapTransform)),d.specularIntensityMap&&(c.specularIntensityMap.value=d.specularIntensityMap,n(d.specularIntensityMap,c.specularIntensityMapTransform))}function M(c,d){d.matcap&&(c.matcap.value=d.matcap)}function b(c,d){let w=t.get(d).light;c.referencePosition.value.setFromMatrixPosition(w.matrixWorld),c.nearDistance.value=w.shadow.camera.near,c.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:a}}function J0(e,t,n,i){let a={},r={};function o(w,U){let S=U.program;i.uniformBlockBinding(w,S,a[w.id])}function h(w,U){let S=a[w.id];S===void 0&&(M(w),S=u(w),a[w.id]=S,w.addEventListener("dispose",c));let E=U.program;i.updateUBOMapping(w,E);let T=t.render.frame;r[w.id]!==T&&(f(w),r[w.id]=T)}function u(w){let U=e.createBuffer(),S=w.__size,E=w.usage;return e.bindBuffer(e.UNIFORM_BUFFER,U),e.bufferData(e.UNIFORM_BUFFER,S,E),e.bindBuffer(e.UNIFORM_BUFFER,null),U}function f(w){let U=a[w.id],S=w.uniforms,E=w.__cache;e.bindBuffer(e.UNIFORM_BUFFER,U);for(let T=0,s=S.length;T<s;T++){let A=S[T];if(Array.isArray(A))for(let V=0,D=A.length;V<D;V++)l(A[V],T,V,E);else l(A,T,0,E)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function l(w,U,S,E){if(x(w,U,S,E)===!0){let T=w.__offset,s=w.value;if(Array.isArray(s)){let A=0;for(let V=0;V<s.length;V++){let D=s[V],y=b(D,!0);g(D,w.__data,A),A+=y.storage/Float32Array.BYTES_PER_ELEMENT}}else g(s,w.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,T,w.__data)}}function g(w,U,S){typeof w=="number"||typeof w=="boolean"?U[S]=w:w.isMatrix3?(U[S]=w.elements[0],U[S+1]=w.elements[1],U[S+2]=w.elements[2],U[S+3]=0,U[S+4]=w.elements[3],U[S+5]=w.elements[4],U[S+6]=w.elements[5],U[S+7]=0,U[S+8]=w.elements[6],U[S+9]=w.elements[7],U[S+10]=w.elements[8],U[S+11]=0):ArrayBuffer.isView(w)?U.set(w.subarray(0,U.length-S),S):w.toArray(U,S)}function x(w,U,S,E){let T=w.value,s=U+"_"+S;if(Array.isArray(T)){E[s]===void 0&&(E[s]=[]);let A=E[s],V=!1;for(let D=0;D<T.length;D++)p(T[D],A,D)===!0&&(V=!0);return V}return p(T,E,s)}function p(w,U,S){if(U[S]===void 0)return typeof w=="number"||typeof w=="boolean"?U[S]=w:ArrayBuffer.isView(w)?U[S]=w.slice():U[S]=w.clone(),!0;{let E=U[S];if(typeof w=="number"||typeof w=="boolean"){if(E!==w)return U[S]=w,!0}else{if(ArrayBuffer.isView(w))return!0;if(E.equals(w)===!1)return E.copy(w),!0}}return!1}function M(w){let U=w.uniforms,S=0,E=16;for(let s=0,A=U.length;s<A;s++){let V=Array.isArray(U[s])?U[s]:[U[s]];for(let D=0,y=V.length;D<y;D++){let N=V[D],L=Array.isArray(N.value)?N.value:[N.value],k=Array.isArray(U[s])||Array.isArray(N.value),ee=S;for(let z=0,ne=L.length;z<ne;z++){let Q=L[z],oe=b(Q,k),Fe=S%E,Be=Fe%oe.boundary,lt=Fe+Be;S+=Be,lt!==0&&E-lt<oe.storage&&(S+=E-lt),z===0&&(ee=S),S+=oe.storage}let j=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new j((S-ee)/Float32Array.BYTES_PER_ELEMENT),N.__offset=ee}}let T=S%E;return T>0&&(S+=E-T),w.__size=S,w.__cache={},this}function b(w,U){let S={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(S.boundary=4,S.storage=4):w.isVector2?(S.boundary=8,S.storage=8):w.isVector3||w.isColor?(S.boundary=16,S.storage=12):w.isVector4?(S.boundary=16,S.storage=16):w.isMatrix3?(S.boundary=16,S.storage=48):w.isMatrix4?(S.boundary=16,S.storage=64):w.isTexture?vt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(w)?(S.boundary=16,S.storage=w.byteLength):vt("WebGLRenderer: Unsupported uniform value type.",w),U===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function c(w){let U=w.target;U.removeEventListener("dispose",c),e.deleteBuffer(a[U.id]),delete a[U.id],delete r[U.id]}function d(){for(let w in a)e.deleteBuffer(a[w]);a={},r={}}return{bind:o,update:h,dispose:d}}var eg=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),qn=null;function tg(){return qn===null&&(qn=new ac(eg,16,16,Oi,zn),qn.name="DFG_LUT",qn.minFilter=Mn,qn.magFilter=Mn,qn.wrapS=pr,qn.wrapT=pr,qn.generateMipmaps=!1,qn.needsUpdate=!0),qn}var Ur=class{constructor(t={}){let{canvas:n=$f(),context:i=null,depth:a=!0,stencil:r=!1,alpha:o=!1,antialias:h=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:f=!1,powerPreference:l="default",failIfMajorPerformanceCaveat:g=!1,reversedDepthBuffer:x=!1,outputBufferType:p=Dn}=t;this.isWebGLRenderer=!0;let M;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");M=i.getContextAttributes().alpha}else M=o;let b=p,c=new Set([Do,Po,Lo]),d=new Set([Dn,hi,Da,Ni,Co,yo]),w=new Uint32Array(4),U=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,T=null,s=[],A=[],V=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Hn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let D=this,y=!1,N=null,L=null,k=null,ee=null;this._outputColorSpace=Sr;let j=0,z=0,ne=null,Q=-1,oe=null,Fe=new on,Be=new on,lt=null,Y=new ke(0),Se=0,Ae=n.width,Ne=n.height,xe=1,qe=null,Yt=null,$e=new on(0,0,Ae,Ne),it=new on(0,0,Ae,Ne),St=!1,Ye=new Ts,Pt=new rc,At=!1,Qt=!1,Rt=new sn,un=new tt,Ft=new on,Ot={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Dt=!1;function an(){return ne===null?xe:1}let v=i;function Z(_,P){return n.getContext(_,P)}let H,ce,$,at,Pe,Te,R,m,I,te,K,fe,ue,X,q,de,Re,C,W,ie,se,me,_e;try{let _={alpha:!0,depth:a,stencil:r,antialias:h,premultipliedAlpha:u,preserveDrawingBuffer:f,powerPreference:l,failIfMajorPerformanceCaveat:g};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${"188"}`),n.addEventListener("webglcontextlost",je,!1),n.addEventListener("webglcontextrestored",Ge,!1),n.addEventListener("webglcontextcreationerror",ve,!1),v===null){let P="webgl2";if(v=Z(P,_),v===null)throw Z(P)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}We()}catch(_){throw n.removeEventListener("webglcontextlost",je,!1),n.removeEventListener("webglcontextrestored",Ge,!1),n.removeEventListener("webglcontextcreationerror",ve,!1),yt("WebGLRenderer: "+_.message),_}function We(){H=new um(v),H.init(),se=new K0(v,H),ce=new tm(v,H,t,se),$=new q0(v,H),ce.reversedDepthBuffer&&x&&$.buffers.depth.setReversed(!0),L=v.createFramebuffer(),k=v.createFramebuffer(),ee=v.createFramebuffer(),at=new mm(v),Pe=new D0,Te=new $0(v,H,$,Pe,ce,se,at),R=new dm(D),m=new hu(v),me=new Jh(v,m),I=new pm(v,m,at,me),te=new _m(v,I,m,me,at),C=new gm(v,ce,Te),q=new nm(Pe),K=new P0(D,R,H,ce,me,q),fe=new Q0(D,Pe),ue=new N0,X=new k0(H),Re=new Qh(D,R,$,te,M,u),de=new X0(D,te,ce),_e=new J0(v,at,ce,$),W=new em(v,H,at),ie=new hm(v,H,at),at.programs=K.programs,D.capabilities=ce,D.extensions=H,D.properties=Pe,D.renderLists=ue,D.shadowMap=de,D.state=$,D.info=at}b!==Dn&&(V=new xm(b,n.width,n.height,h,a,r));let ae=new Ks(D,v);this.xr=ae,this.getContext=function(){return v},this.getContextAttributes=function(){return v.getContextAttributes()},this.forceContextLoss=function(){let _=H.get("WEBGL_lose_context");_&&_.loseContext()},this.forceContextRestore=function(){let _=H.get("WEBGL_lose_context");_&&_.restoreContext()},this.getPixelRatio=function(){return xe},this.setPixelRatio=function(_){_===void 0||_===xe||(xe=_,this.setSize(Ae,Ne,!1))},this.getSize=function(_){return _.set(Ae,Ne)},this.setSize=function(_,P,G=!0){if(ae.isPresenting){vt("WebGLRenderer: Can't change size while VR device is presenting.");return}Ae=_,Ne=P,n.width=Math.floor(_*xe),n.height=Math.floor(P*xe),G===!0&&(n.style.width=_+"px",n.style.height=P+"px"),V!==null&&V.setSize(n.width,n.height),this.setViewport(0,0,_,P)},this.getDrawingBufferSize=function(_){return _.set(Ae*xe,Ne*xe).floor()},this.setDrawingBufferSize=function(_,P,G){Ae=_,Ne=P,xe=G,n.width=Math.floor(_*G),n.height=Math.floor(P*G),V!==null&&V.setSize(n.width,n.height),this.setViewport(0,0,_,P)},this.setEffects=function(_){if(b===Dn){yt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(_){for(let P=0;P<_.length;P++)if(_[P].isOutputPass===!0){vt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}V.setEffects(_||[])},this.getCurrentViewport=function(_){return _.copy(Fe)},this.getViewport=function(_){return _.copy($e)},this.setViewport=function(_,P,G,O){_.isVector4?$e.set(_.x,_.y,_.z,_.w):$e.set(_,P,G,O),$.viewport(Fe.copy($e).multiplyScalar(an()).round())},this.getScissor=function(_){return _.copy(it)},this.setScissor=function(_,P,G,O){_.isVector4?it.set(_.x,_.y,_.z,_.w):it.set(_,P,G,O),$.scissor(Be.copy(it).multiplyScalar(an()).round())},this.getScissorTest=function(){return St},this.setScissorTest=function(_){$.setScissorTest(St=_)},this.setOpaqueSort=function(_){qe=_},this.setTransparentSort=function(_){Yt=_},this.getClearColor=function(_){return _.copy(Re.getClearColor())},this.setClearColor=function(){Re.setClearColor(...arguments)},this.getClearAlpha=function(){return Re.getClearAlpha()},this.setClearAlpha=function(){Re.setClearAlpha(...arguments)},this.clear=function(_=!0,P=!0,G=!0){let O=0;if(_){let F=!1;if(ne!==null){let pe=ne.texture.format;F=c.has(pe)}if(F){let pe=ne.texture.type,ye=d.has(pe),he=Re.getClearColor(),Ee=Re.getClearAlpha(),Ve=he.r,Xe=he.g,rt=he.b;ye?(w[0]=Ve,w[1]=Xe,w[2]=rt,w[3]=Ee,v.clearBufferuiv(v.COLOR,0,w)):(U[0]=Ve,U[1]=Xe,U[2]=rt,U[3]=Ee,v.clearBufferiv(v.COLOR,0,U))}else O|=v.COLOR_BUFFER_BIT}P&&(O|=v.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),G&&(O|=v.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O!==0&&v.clear(O)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(_){_.setRenderer(this),N=_},this.dispose=function(){n.removeEventListener("webglcontextlost",je,!1),n.removeEventListener("webglcontextrestored",Ge,!1),n.removeEventListener("webglcontextcreationerror",ve,!1),V!==null&&V.dispose(),Re.dispose(),ue.dispose(),X.dispose(),Te.dispose(),Pe.dispose(),R.dispose(),te.dispose(),I.dispose(),me.dispose(),_e.dispose(),K.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",Gl),ae.removeEventListener("sessionend",kl),Ci.stop()};function je(_){_.preventDefault(),_s("WebGLRenderer: Context Lost."),y=!0}function Ge(){_s("WebGLRenderer: Context Restored."),y=!1;let _=at.autoReset,P=de.enabled,G=de.autoUpdate,O=de.needsUpdate,F=de.type;We(),at.autoReset=_,de.enabled=P,de.autoUpdate=G,de.needsUpdate=O,de.type=F}function ve(_){yt("WebGLRenderer: A WebGL context could not be created. Reason: ",_.statusMessage)}function Qe(_){let P=_.target;P.removeEventListener("dispose",Qe),Bt(P)}function Bt(_){Ln(_),Pe.remove(_)}function Ln(_){let P=Pe.get(_).programs;P!==void 0&&(P.forEach(function(G){K.releaseProgram(G)}),(_.isShaderMaterial||_.isNodeMaterial)&&K.releaseShaderCache(_))}this.renderBufferDirect=function(_,P,G,O,F,pe){P===null&&(P=Ot);let ye=F.isMesh&&F.matrixWorld.determinantAffine()<0,he=cu(_,P,G,O,F);$.setMaterial(O,ye);let Ee=G.index,Ve=1;if(O.wireframe===!0){if(Ee=I.getWireframeAttribute(G),Ee===void 0)return;Ve=2}let Xe=G.drawRange,rt=G.attributes.position,Ie=Xe.start*Ve,et=(Xe.start+Xe.count)*Ve;pe!==null&&(Ie=Math.max(Ie,pe.start*Ve),et=Math.min(et,(pe.start+pe.count)*Ve)),Ee!==null?(Ie=Math.max(Ie,0),et=Math.min(et,Ee.count)):rt!=null&&(Ie=Math.max(Ie,0),et=Math.min(et,rt.count));let It=et-Ie;if(It<0||It===1/0)return;me.setup(F,O,he,G,Ee);let wt,Et=W;if(Ee!==null&&(wt=m.get(Ee),Et=ie,Et.setIndex(wt)),F.isMesh)O.wireframe===!0?($.setLineWidth(O.wireframeLinewidth*an()),Et.setMode(v.LINES)):Et.setMode(v.TRIANGLES);else if(F.isLine){let Jt=O.linewidth;Jt===void 0&&(Jt=1),$.setLineWidth(Jt*an()),F.isLineSegments?Et.setMode(v.LINES):F.isLineLoop?Et.setMode(v.LINE_LOOP):Et.setMode(v.LINE_STRIP)}else F.isPoints?Et.setMode(v.POINTS):F.isSprite&&Et.setMode(v.TRIANGLES);if(F.isBatchedMesh)if(H.get("WEBGL_multi_draw"))Et.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{let Jt=F._multiDrawStarts,Le=F._multiDrawCounts,rn=F._multiDrawCount,ht=Ee?m.get(Ee).bytesPerElement:1,yi=Pe.get(O).currentProgram.getUniforms();for(let en=0;en<rn;en++)yi.setValue(v,"_gl_DrawID",en),Et.render(Jt[en]/ht,Le[en])}else if(F.isInstancedMesh)Et.renderInstances(Ie,It,F.count);else if(G.isInstancedBufferGeometry){let Jt=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,Le=Math.min(G.instanceCount,Jt);Et.renderInstances(Ie,It,Le)}else Et.render(Ie,It)};function Bl(_,P,G,O){N!==null&&_.isNodeMaterial&&N.setObject(O,_),At===!0&&q.setState(_,G,!1),_.transparent===!0&&_.side===Zt&&_.forceSinglePass===!1?(_.side=tn,_.needsUpdate=!0,wa(_,P,O),_.side=ui,_.needsUpdate=!0,wa(_,P,O),_.side=Zt):wa(_,P,O)}this.compile=function(_,P,G=null){G===null&&(G=_),N!==null&&N.renderStart(_,P,G),T=X.get(G),T.init(P),A.push(T),G.traverseVisible(function(F){F.isLight&&F.layers.test(P.layers)&&(T.pushLight(F),F.castShadow&&T.pushShadow(F))}),_!==G&&_.traverseVisible(function(F){F.isLight&&F.layers.test(P.layers)&&(T.pushLight(F),F.castShadow&&T.pushShadow(F))}),T.setupLights(),N!==null&&N.updateLights(T.state.lightsArray),Qt=this.localClippingEnabled,At=q.init(this.clippingPlanes,Qt),At===!0&&q.setGlobalState(this.clippingPlanes,P),N!==null&&de.render(T.state.shadowsArray,G,P);let O=new Set;return _.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;let pe=F.material;if(pe)if(Array.isArray(pe))for(let ye=0;ye<pe.length;ye++){let he=pe[ye];Bl(he,G,P,F),O.add(he)}else Bl(pe,G,P,F),O.add(pe)}),T=A.pop(),N!==null&&N.renderEnd(),O},this.compileAsync=function(_,P,G=null){let O=this.compile(_,P,G);return new Promise(F=>{function pe(){if(O.forEach(function(ye){let Ee=Pe.get(ye).currentProgram;(Ee===void 0||Ee.isReady())&&O.delete(ye)}),O.size===0){F(_);return}setTimeout(pe,10)}H.get("KHR_parallel_shader_compile")!==null?pe():setTimeout(pe,10)})};let po=null;function lu(_){po&&po(_)}function Gl(){Ci.stop()}function kl(){Ci.start()}let Ci=new Uc;Ci.setAnimationLoop(lu),typeof self<"u"&&Ci.setContext(self),this.setAnimationLoop=function(_){po=_,ae.setAnimationLoop(_),_===null?Ci.stop():Ci.start()},ae.addEventListener("sessionstart",Gl),ae.addEventListener("sessionend",kl),this.render=function(_,P){if(P!==void 0&&P.isCamera!==!0){yt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(y===!0)return;N!==null&&N.renderStart(_,P);let G=ae.enabled===!0&&ae.isPresenting===!0,O=V!==null&&(ne===null||G)&&V.begin(D,ne);if(_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),P.parent===null&&P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(V===null||V.isCompositing()===!1)&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(P),P=ae.getCamera()),_.isScene===!0&&_.onBeforeRender(D,_,P,ne),T=X.get(_,A.length),T.init(P),T.state.textureUnits=Te.getTextureUnits(),A.push(T),Rt.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),P.isArrayCamera?Pt.setFromArrayCamera(P):Ye.setFromProjectionMatrix(Rt,gs,P.reversedDepth),Qt=this.localClippingEnabled,At=q.init(this.clippingPlanes,Qt),E=ue.get(_,s.length),E.init(),s.push(E),this.info.render.frame++,ae.enabled===!0&&ae.isPresenting===!0){let ye=D.xr.getDepthSensingMesh();ye!==null&&ho(ye,P,-1/0,D.sortObjects)}ho(_,P,0,D.sortObjects),E.finish(),N!==null&&N.updateLights(T.state.lightsArray),D.sortObjects===!0&&E.sort(qe,Yt),Dt=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,Dt&&Re.addToRenderList(E,_),this.info.autoReset===!0&&this.info.reset(),At===!0&&q.beginShadows();let F=T.state.shadowsArray;if(de.render(F,_,P),At===!0&&q.endShadows(),(O&&V.hasRenderPass())===!1){let ye=E.opaque,he=E.transmissive;if(T.setupLights(),P.isArrayCamera){let Ee=P.cameras;if(he.length>0)for(let Ve=0,Xe=Ee.length;Ve<Xe;Ve++){let rt=Ee[Ve];Vl(ye,he,_,rt)}Dt&&Re.render(_);for(let Ve=0,Xe=Ee.length;Ve<Xe;Ve++){let rt=Ee[Ve];Hl(E,_,rt,rt.viewport)}}else he.length>0&&Vl(ye,he,_,P),Dt&&Re.render(_),Hl(E,_,P)}ne!==null&&z===0&&(Te.updateMultisampleRenderTarget(ne),Te.updateRenderTargetMipmap(ne)),O&&V.end(D),_.isScene===!0&&_.onAfterRender(D,_,P),me.resetDefaultState(),Q=-1,oe=null,A.pop(),A.length>0?(T=A[A.length-1],Te.setTextureUnits(T.state.textureUnits),At===!0&&q.setGlobalState(D.clippingPlanes,T.state.camera)):T=null,s.pop(),s.length>0?E=s[s.length-1]:E=null,N!==null&&N.renderEnd()};function ho(_,P,G,O){if(_.visible===!1)return;if(_.layers.test(P.layers)){if(_.isGroup)G=_.renderOrder;else if(_.isLOD)_.autoUpdate===!0&&_.update(P);else if(_.isLight)T.pushLight(_),_.castShadow&&T.pushShadow(_);else if(_.isSprite){let ye=P.isArrayCamera?Pt:Ye;if(!_.frustumCulled||_.intersectsFrustum(ye)){O&&Ft.setFromMatrixPosition(_.matrixWorld).applyMatrix4(Rt);let he=te.update(_),Ee=_.material;Ee.visible&&E.push(_,he,Ee,G,Ft.z,null,P)}}else if(_.isMesh||_.isLine||_.isPoints){let ye=P.isArrayCamera?Pt:Ye;if(!_.frustumCulled||_.intersectsFrustum(ye)){let he=te.update(_),Ee=_.material;if(O&&(_.boundingSphere!==void 0?(_.boundingSphere===null&&_.computeBoundingSphere(),Ft.copy(_.boundingSphere.center)):(he.boundingSphere===null&&he.computeBoundingSphere(),Ft.copy(he.boundingSphere.center)),Ft.applyMatrix4(_.matrixWorld).applyMatrix4(Rt)),Array.isArray(Ee)){let Ve=he.groups;for(let Xe=0,rt=Ve.length;Xe<rt;Xe++){let Ie=Ve[Xe],et=Ee[Ie.materialIndex];et&&et.visible&&E.push(_,he,et,G,Ft.z,Ie,P)}}else Ee.visible&&E.push(_,he,Ee,G,Ft.z,null,P)}}}let pe=_.children;for(let ye=0,he=pe.length;ye<he;ye++)ho(pe[ye],P,G,O)}function Hl(_,P,G,O){let{opaque:F,transmissive:pe,transparent:ye}=_;T.setupLightsView(G),At===!0&&q.setGlobalState(D.clippingPlanes,G),O&&$.viewport(Fe.copy(O)),F.length>0&&dr(F,P,G),pe.length>0&&dr(pe,P,G),ye.length>0&&dr(ye,P,G),$.buffers.depth.setTest(!0),$.buffers.depth.setMask(!0),$.buffers.color.setMask(!0),$.setPolygonOffset(!1)}function Vl(_,P,G,O){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[O.id]===void 0){let Ie=H.has("EXT_color_buffer_half_float")||H.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[O.id]=new Un(1,1,{generateMipmaps:!0,type:Ie?zn:Dn,minFilter:ta,samples:Math.max(4,ce.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ut.workingColorSpace})}let pe=T.state.transmissionRenderTarget[O.id],ye=O.viewport||Fe;pe.setSize(ye.z*D.transmissionResolutionScale,ye.w*D.transmissionResolutionScale);let he=D.getRenderTarget(),Ee=D.getActiveCubeFace(),Ve=D.getActiveMipmapLevel();D.setRenderTarget(pe),D.getClearColor(Y),Se=D.getClearAlpha(),Se<1&&D.setClearColor(16777215,.5),D.clear(),Dt&&Re.render(G);let Xe=D.toneMapping;D.toneMapping=Hn;let rt=O.viewport;if(O.viewport!==void 0&&(O.viewport=void 0),T.setupLightsView(O),At===!0&&q.setGlobalState(D.clippingPlanes,O),dr(_,G,O),Te.updateMultisampleRenderTarget(pe),Te.updateRenderTargetMipmap(pe),H.has("WEBGL_multisampled_render_to_texture")===!1){let Ie=!1;for(let et=0,It=P.length;et<It;et++){let wt=P[et],{object:Et,geometry:Jt,material:Le,group:rn}=wt;if(Le.side===Zt&&Et.layers.test(O.layers)){let ht=Le.side;Le.side=tn,Le.needsUpdate=!0,zl(Et,G,O,Jt,Le,rn),Le.side=ht,Le.needsUpdate=!0,Ie=!0}}Ie===!0&&(Te.updateMultisampleRenderTarget(pe),Te.updateRenderTargetMipmap(pe))}D.setRenderTarget(he,Ee,Ve),D.setClearColor(Y,Se),rt!==void 0&&(O.viewport=rt),D.toneMapping=Xe}function dr(_,P,G){let O=P.isScene===!0?P.overrideMaterial:null;for(let F=0,pe=_.length;F<pe;F++){let ye=_[F],{object:he,geometry:Ee,group:Ve}=ye,Xe=ye.material;Xe.allowOverride===!0&&O!==null&&(Xe=O),he.layers.test(G.layers)&&zl(he,P,G,Ee,Xe,Ve)}}function zl(_,P,G,O,F,pe){N!==null&&F.isNodeMaterial&&N.setObject(_,F),_.onBeforeRender(D,P,G,O,F,pe),_.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,_.matrixWorld),_.normalMatrix.getNormalMatrix(_.modelViewMatrix),F.onBeforeRender(D,P,G,O,_,pe),F.transparent===!0&&F.side===Zt&&F.forceSinglePass===!1?(F.side=tn,F.needsUpdate=!0,D.renderBufferDirect(G,P,O,F,_,pe),F.side=ui,F.needsUpdate=!0,D.renderBufferDirect(G,P,O,F,_,pe),F.side=Zt):D.renderBufferDirect(G,P,O,F,_,pe),_.onAfterRender(D,P,G,O,F,pe)}function Wl(_){let P=0;for(let G of _)G.texture!==null&&P++;return P}function wa(_,P,G){P.isScene!==!0&&(P=Ot);let O=Pe.get(_),F=T.state.lights,pe=T.state.shadowsArray,ye=F.state.version,he=K.getParameters(_,F.state,pe,P,G,T.state.lightProbeGridArray),Ee=K.getProgramCacheKey(he),Ve=O.programs;O.environment=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?P.environment:null,O.fog=P.fog;let Xe=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap;O.envMap=R.get(_.envMap||O.environment,Xe),O.envMapRotation=O.environment!==null&&_.envMap===null?P.environmentRotation:_.envMapRotation,Ve===void 0&&(_.addEventListener("dispose",Qe),Ve=new Map,O.programs=Ve,O.programVariants=new Map);let rt=Ve.get(Ee);if(rt!==void 0){if(O.currentProgram===rt&&O.lightsStateVersion===ye)return ql(_,he),rt}else he.uniforms=K.getUniforms(_),N!==null&&_.isNodeMaterial&&N.build(_,G,he),_.onBeforeCompile(he,D),rt=K.acquireProgram(he,Ee),Ve.set(Ee,rt),O.uniforms=he.uniforms;let Ie=O.uniforms;return(!_.isShaderMaterial&&!_.isRawShaderMaterial||_.clipping===!0)&&(Ie.clippingPlanes=q.uniform),ql(_,he),O.needsLights=uu(_),O.lightsStateVersion=ye,O.needsLights&&(Ie.ambientLightColor.value=F.state.ambient,Ie.sunLights.value=F.state.sun,Ie.sunLightShadows.value=F.state.sunShadow,Ie.directionalLights.value=F.state.directional,Ie.directionalLightShadows.value=F.state.directionalShadow,Ie.spotLights.value=F.state.spot,Ie.spotLightShadows.value=F.state.spotShadow,Ie.rectAreaLights.value=F.state.rectArea,Ie.ltc_1.value=F.state.rectAreaLTC1,Ie.ltc_2.value=F.state.rectAreaLTC2,Ie.pointLights.value=F.state.point,Ie.pointLightShadows.value=F.state.pointShadow,Ie.hemisphereLights.value=F.state.hemi,Ie.sunShadowMatrix.value=F.state.sunShadowMatrix,Ie.sunShadowCascade.value=F.state.sunShadowCascade,Ie.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Ie.spotLightMatrix.value=F.state.spotLightMatrix,Ie.spotLightMap.value=F.state.spotLightMap,Ie.pointShadowMatrix.value=F.state.pointShadowMatrix),O.numLightProbeGrids=Wl(T.state.lightProbeGridArray),O.currentProgram=rt,O.uniformsList=null,rt}function fu(_,P,G,O,F){let pe=Pe.get(_),ye=pe.currentProgram.id+","+O+","+F,he=pe.programVariants.get(ye);return he===void 0?(he=wa(_,P,G),pe.programVariants.set(ye,he)):(pe.currentProgram=he,pe.uniformsList=null,pe.outputColorSpace=O,pe.toneMapping=F),he}function Xl(_){if(_.uniformsList===null){let P=_.currentProgram.getUniforms();_.uniformsList=aa.seqWithValue(P.seq,_.uniforms)}return _.uniformsList}function ql(_,P){let G=Pe.get(_);G.outputColorSpace=P.outputColorSpace,G.batching=P.batching,G.batchingColor=P.batchingColor,G.instancing=P.instancing,G.instancingColor=P.instancingColor,G.instancingMorph=P.instancingMorph,G.skinning=P.skinning,G.morphTargets=P.morphTargets,G.morphNormals=P.morphNormals,G.morphColors=P.morphColors,G.morphTargetsCount=P.morphTargetsCount,G.numClippingPlanes=P.numClippingPlanes,G.numIntersection=P.numClipIntersection,G.vertexAlphas=P.vertexAlphas,G.vertexTangents=P.vertexTangents,G.toneMapping=P.toneMapping}function cu(_,P,G,O,F){P.isScene!==!0&&(P=Ot),Te.resetTextureUnits();let pe=P.fog,ye=O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial?P.environment:null,he=ne===null?D.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:Ut.workingColorSpace,Ee=O.isMeshStandardMaterial||O.isMeshLambertMaterial&&!O.envMap||O.isMeshPhongMaterial&&!O.envMap,Ve=R.get(O.envMap||ye,Ee),Xe=O.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,rt=!!G.attributes.tangent&&(!!O.normalMap||O.anisotropy>0),Ie=!!G.morphAttributes.position,et=!!G.morphAttributes.normal,It=!!G.morphAttributes.color,wt=Hn;O.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(wt=D.toneMapping);let Et=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,Jt=Et!==void 0?Et.length:0,Le=Pe.get(O),rn=T.state.lights;if(At===!0&&(Qt===!0||_!==oe)){let Ct=_===oe&&O.id===Q;q.setState(O,_,Ct)}let ht=!1,yi=!1;O.version===Le.__version?Le.needsLights&&Le.lightsStateVersion!==rn.state.version||F.isBatchedMesh&&Le.batching===!1||!F.isBatchedMesh&&Le.batching===!0||F.isBatchedMesh&&Le.batchingColor===!0&&F._colorsTexture===null||F.isBatchedMesh&&Le.batchingColor===!1&&F._colorsTexture!==null||F.isInstancedMesh&&Le.instancing===!1||!F.isInstancedMesh&&Le.instancing===!0||F.isSkinnedMesh&&Le.skinning===!1||!F.isSkinnedMesh&&Le.skinning===!0||F.isInstancedMesh&&Le.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Le.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Le.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Le.instancingMorph===!1&&F.morphTexture!==null||Le.envMap!==Ve||O.fog===!0&&Le.fog!==pe||Le.numClippingPlanes!==void 0&&(Le.numClippingPlanes!==q.numPlanes||Le.numIntersection!==q.numIntersection)||Le.vertexAlphas!==Xe||Le.vertexTangents!==rt||Le.morphTargets!==Ie||Le.morphNormals!==et||Le.morphColors!==It||Le.morphTargetsCount!==Jt||Le.numLightProbeGrids!==Wl(T.state.lightProbeGridArray)?ht=!0:(Le.outputColorSpace!==he||Le.toneMapping!==wt)&&(yi=!0):(ht=!0,Le.__version=O.version);let en=Le.currentProgram;(ht===!0||yi===!0)&&(en=yi===!0?fu(O,P,F,he,wt):wa(O,P,F),N&&O.isNodeMaterial&&N.onUpdateProgram(O,en,Le));let ur=!1,di=!1,Li=!1,ct=en.getUniforms(),Xt=Le.uniforms;if($.useProgram(en.program)&&(ur=!0,di=!0,Li=!0),O.id!==Q&&(Q=O.id,di=!0),ur||oe!==_){$.buffers.depth.getReversed()&&_.reversedDepth!==!0&&(_._reversedDepth=!0,_.updateProjectionMatrix()),ct.setValue(v,"projectionMatrix",_.projectionMatrix),ct.setValue(v,"viewMatrix",_.matrixWorldInverse);let Ht=ct.map.cameraPosition;Ht!==void 0&&Ht.setValue(v,un.setFromMatrixPosition(_.matrixWorld)),ce.logarithmicDepthBuffer&&ct.setValue(v,"logDepthBufFC",2/(Math.log(_.far+1)/Math.LN2)),(O.isMeshPhongMaterial||O.isMeshToonMaterial||O.isMeshLambertMaterial||O.isMeshBasicMaterial||O.isMeshStandardMaterial||O.isShaderMaterial)&&ct.setValue(v,"isOrthographic",_.isOrthographicCamera===!0),oe!==_&&(oe=_,di=!0,Li=!0)}if(Le.needsLights&&(rn.state.sunShadowMap.length>0&&ct.setValue(v,"sunShadowMap",rn.state.sunShadowMap,Te),rn.state.directionalShadowMap.length>0&&ct.setValue(v,"directionalShadowMap",rn.state.directionalShadowMap,Te),rn.state.spotShadowMap.length>0&&ct.setValue(v,"spotShadowMap",rn.state.spotShadowMap,Te),rn.state.pointShadowMap.length>0&&ct.setValue(v,"pointShadowMap",rn.state.pointShadowMap,Te)),F.isSkinnedMesh){ct.setOptional(v,F,"bindMatrix"),ct.setOptional(v,F,"bindMatrixInverse");let Ct=F.skeleton;Ct&&(Ct.boneTexture===null&&Ct.computeBoneTexture(),ct.setValue(v,"boneTexture",Ct.boneTexture,Te))}F.isBatchedMesh&&(ct.setOptional(v,F,"batchingTexture"),ct.setValue(v,"batchingTexture",F._matricesTexture,Te),ct.setOptional(v,F,"batchingIdTexture"),ct.setValue(v,"batchingIdTexture",F._indirectTexture,Te),ct.setOptional(v,F,"batchingColorTexture"),F._colorsTexture!==null&&ct.setValue(v,"batchingColorTexture",F._colorsTexture,Te));let Pn=G.morphAttributes;if((Pn.position!==void 0||Pn.normal!==void 0||Pn.color!==void 0)&&C.update(F,G,en),(di||Le.receiveShadow!==F.receiveShadow)&&(Le.receiveShadow=F.receiveShadow,ct.setValue(v,"receiveShadow",F.receiveShadow)),(O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial)&&O.envMap===null&&P.environment!==null&&(Xt.envMapIntensity.value=P.environmentIntensity),Xt.dfgLUT!==void 0&&(Xt.dfgLUT.value=tg()),di){if(ct.setValue(v,"toneMappingExposure",D.toneMappingExposure),Le.needsLights&&du(Xt,Li),pe&&O.fog===!0&&fe.refreshFogUniforms(Xt,pe),fe.refreshMaterialUniforms(Xt,O,xe,Ne,T.state.transmissionRenderTarget[_.id]),Le.needsLights&&Le.numLightProbeGrids>0){let Ct=S,Ht=0;for(let kn of T.state.lightProbeGridArray)kn.texture!==null&&(Ct.textures[Ht]=kn.texture,Ct.min[Ht]=kn.boundingBox.min,Ct.max[Ht]=kn.boundingBox.max,Ct.resolution[Ht]=kn.resolution,Ct.intensity[Ht]=kn.intensity,Ht++);for(let kn in Ct)Ct[kn].length=Ht;Xt.probesSH.value=Ct.textures,Xt.probesMin.value=Ct.min,Xt.probesMax.value=Ct.max,Xt.probesResolution.value=Ct.resolution,Xt.probesIntensity.value=Ct.intensity}aa.upload(v,Xl(Le),Xt,Te)}if(O.isShaderMaterial&&O.uniformsNeedUpdate===!0&&(aa.upload(v,Xl(Le),Xt,Te),O.uniformsNeedUpdate=!1),O.isSpriteMaterial&&ct.setValue(v,"center",F.center),ct.setValue(v,"modelViewMatrix",F.modelViewMatrix),ct.setValue(v,"normalMatrix",F.normalMatrix),ct.setValue(v,"modelMatrix",F.matrixWorld),O.uniformsGroups!==void 0){let Ct=O.uniformsGroups;for(let Ht=0,kn=Ct.length;Ht<kn;Ht++){let Kl=Ct[Ht];_e.update(Kl,en),_e.bind(Kl,en)}}return en}function du(_,P){_.ambientLightColor.needsUpdate=P,_.sunLights.needsUpdate=P,_.sunLightShadows.needsUpdate=P,_.directionalLights.needsUpdate=P,_.directionalLightShadows.needsUpdate=P,_.pointLights.needsUpdate=P,_.pointLightShadows.needsUpdate=P,_.spotLights.needsUpdate=P,_.spotLightShadows.needsUpdate=P,_.rectAreaLights.needsUpdate=P,_.hemisphereLights.needsUpdate=P}function uu(_){return _.isMeshLambertMaterial||_.isMeshToonMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isShadowMaterial||_.isShaderMaterial&&_.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return ne},this.setRenderTargetTextures=function(_,P,G){let O=Pe.get(_);O.__autoAllocateDepthBuffer=_.resolveDepthBuffer===!1,O.__autoAllocateDepthBuffer===!1&&(O.__useRenderToTexture=!1),Pe.get(_.texture).__webglTexture=P,Pe.get(_.depthTexture).__webglTexture=O.__autoAllocateDepthBuffer?void 0:G,O.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(_,P){let G=Pe.get(_);G.__webglFramebuffer=P,G.__useDefaultFramebuffer=P===void 0},this.setRenderTarget=function(_,P=0,G=0){ne=_,j=P,z=G;let O=null,F=!1,pe=!1;if(_){let he=Pe.get(_);if(he.__useDefaultFramebuffer!==void 0){$.bindFramebuffer(v.FRAMEBUFFER,he.__webglFramebuffer),Fe.copy(_.viewport),Be.copy(_.scissor),lt=_.scissorTest,$.viewport(Fe),$.scissor(Be),$.setScissorTest(lt),Q=-1;return}else if(he.__webglFramebuffer===void 0)Te.setupRenderTarget(_);else if(he.__hasExternalTextures)Te.rebindTextures(_,Pe.get(_.texture).__webglTexture,Pe.get(_.depthTexture).__webglTexture);else if(_.depthBuffer){let Xe=_.depthTexture;if(he.__boundDepthTexture!==Xe){if(Xe!==null&&Pe.has(Xe)&&(_.width!==Xe.image.width||_.height!==Xe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Te.setupDepthRenderbuffer(_)}}let Ee=_.texture;(Ee.isData3DTexture||Ee.isDataArrayTexture||Ee.isCompressedArrayTexture)&&(pe=!0);let Ve=Pe.get(_).__webglFramebuffer;_.isWebGLCubeRenderTarget?(Array.isArray(Ve[P])?O=Ve[P][G]:O=Ve[P],F=!0):_.samples>0&&Te.useMultisampledRTT(_)===!1?O=Pe.get(_).__webglMultisampledFramebuffer:Array.isArray(Ve)?O=Ve[G]:O=Ve,Fe.copy(_.viewport),Be.copy(_.scissor),lt=_.scissorTest}else Fe.copy($e).multiplyScalar(xe).round(),Be.copy(it).multiplyScalar(xe).round(),lt=St;if(G!==0&&(O=L),$.bindFramebuffer(v.FRAMEBUFFER,O)&&$.drawBuffers(_,O),$.viewport(Fe),$.scissor(Be),$.setScissorTest(lt),F){let he=Pe.get(_.texture);v.framebufferTexture2D(v.FRAMEBUFFER,v.COLOR_ATTACHMENT0,v.TEXTURE_CUBE_MAP_POSITIVE_X+P,he.__webglTexture,G)}else if(pe){let he=P;for(let Ee=0;Ee<_.textures.length;Ee++){let Ve=Pe.get(_.textures[Ee]);v.framebufferTextureLayer(v.FRAMEBUFFER,v.COLOR_ATTACHMENT0+Ee,Ve.__webglTexture,G,he)}}else if(_!==null&&G!==0){let he=Pe.get(_.texture);v.framebufferTexture2D(v.FRAMEBUFFER,v.COLOR_ATTACHMENT0,v.TEXTURE_2D,he.__webglTexture,G)}Q=-1};function $l(_){let P=Pe.get(_);return(P.__readFormat!==_.format||P.__readType!==_.type)&&(P.__readFormat=_.format,P.__readType=_.type,P.__formatReadable=ce.textureFormatReadable(_.format),P.__typeReadable=ce.textureTypeReadable(_.type)),P}this.readRenderTargetPixels=function(_,P,G,O,F,pe,ye,he=0){if(!(_&&_.isWebGLRenderTarget)){yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ee=Pe.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&ye!==void 0&&(Ee=Ee[ye]),Array.isArray(Ee)&&(Ee=Ee[0]),Ee){let Ve=$.getBoundFramebuffer(v.READ_FRAMEBUFFER);$.bindFramebuffer(v.READ_FRAMEBUFFER,Ee);try{let Xe=_.textures[he],rt=Xe.format,Ie=Xe.type;_.textures.length>1&&v.readBuffer(v.COLOR_ATTACHMENT0+he);let et=$l(Xe);if(et.__formatReadable===!1){yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(et.__typeReadable===!1){yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}P>=0&&P<=_.width-O&&G>=0&&G<=_.height-F&&v.readPixels(P,G,O,F,se.convert(rt),se.convert(Ie),pe)}finally{$.bindFramebuffer(v.READ_FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(_,P,G,O,F,pe,ye,he=0){if(!(_&&_.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=Pe.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&ye!==void 0&&(Ee=Ee[ye]),Array.isArray(Ee)&&(Ee=Ee[0]),Ee)if(P>=0&&P<=_.width-O&&G>=0&&G<=_.height-F){let Ve=$.getBoundFramebuffer(v.READ_FRAMEBUFFER);$.bindFramebuffer(v.READ_FRAMEBUFFER,Ee);let Xe=_.textures[he],rt=Xe.format,Ie=Xe.type;_.textures.length>1&&v.readBuffer(v.COLOR_ATTACHMENT0+he);let et=$l(Xe);if(et.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(et.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let It=v.createBuffer();v.bindBuffer(v.PIXEL_PACK_BUFFER,It),v.bufferData(v.PIXEL_PACK_BUFFER,pe.byteLength,v.STREAM_READ),v.readPixels(P,G,O,F,se.convert(rt),se.convert(Ie),0),v.bindBuffer(v.PIXEL_PACK_BUFFER,null),$.bindFramebuffer(v.READ_FRAMEBUFFER,Ve);let wt=v.fenceSync(v.SYNC_GPU_COMMANDS_COMPLETE,0);return v.flush(),await Kf(v,wt,4),v.bindBuffer(v.PIXEL_PACK_BUFFER,It),v.getBufferSubData(v.PIXEL_PACK_BUFFER,0,pe),v.bindBuffer(v.PIXEL_PACK_BUFFER,null),v.deleteBuffer(It),v.deleteSync(wt),pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(_,P=null,G=0){let O=Math.pow(2,-G),F=Math.floor(_.image.width*O),pe=Math.floor(_.image.height*O),ye=P!==null?P.x:0,he=P!==null?P.y:0;Te.setTexture2D(_,0),$.activeTexture(v.TEXTURE0),v.copyTexSubImage2D(v.TEXTURE_2D,G,0,0,ye,he,F,pe),$.unbindTexture()},this.copyTextureToTexture=function(_,P,G=null,O=null,F=0,pe=0){let ye,he,Ee,Ve,Xe,rt,Ie,et,It,wt=_.isCompressedTexture?_.mipmaps[pe]:_.image;if(G!==null)ye=G.max.x-G.min.x,he=G.max.y-G.min.y,Ee=G.isBox3?G.max.z-G.min.z:1,Ve=G.min.x,Xe=G.min.y,rt=G.isBox3?G.min.z:0;else{let ct=Math.pow(2,-F);ye=Math.floor(_.width*ct),he=Math.floor(_.height*ct),_.isDataArrayTexture?Ee=wt.depth:_.isData3DTexture?Ee=Math.floor(wt.depth*ct):Ee=1,Ve=0,Xe=0,rt=0}O!==null?(Ie=O.x,et=O.y,It=O.z):(Ie=0,et=0,It=0);let Et=se.convert(P.format),Jt=se.convert(P.type),Le;P.isData3DTexture?(Te.setTexture3D(P,0),Le=v.TEXTURE_3D):P.isDataArrayTexture||P.isCompressedArrayTexture?(Te.setTexture2DArray(P,0),Le=v.TEXTURE_2D_ARRAY):(Te.setTexture2D(P,0),Le=v.TEXTURE_2D),$.activeTexture(v.TEXTURE0),$.pixelStorei(v.UNPACK_FLIP_Y_WEBGL,P.flipY),$.pixelStorei(v.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),$.pixelStorei(v.UNPACK_ALIGNMENT,P.unpackAlignment);let rn=$.getParameter(v.UNPACK_ROW_LENGTH),ht=$.getParameter(v.UNPACK_IMAGE_HEIGHT),yi=$.getParameter(v.UNPACK_SKIP_PIXELS),en=$.getParameter(v.UNPACK_SKIP_ROWS),ur=$.getParameter(v.UNPACK_SKIP_IMAGES);$.pixelStorei(v.UNPACK_ROW_LENGTH,wt.width),$.pixelStorei(v.UNPACK_IMAGE_HEIGHT,wt.height),$.pixelStorei(v.UNPACK_SKIP_PIXELS,Ve),$.pixelStorei(v.UNPACK_SKIP_ROWS,Xe),$.pixelStorei(v.UNPACK_SKIP_IMAGES,rt);let di=_.isDataArrayTexture||_.isData3DTexture,Li=P.isDataArrayTexture||P.isData3DTexture;if(_.isDepthTexture){let ct=Pe.get(_),Xt=Pe.get(P),Pn=Pe.get(ct.__renderTarget),Ct=Pe.get(Xt.__renderTarget);$.bindFramebuffer(v.READ_FRAMEBUFFER,Pn.__webglFramebuffer),$.bindFramebuffer(v.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer);for(let Ht=0;Ht<Ee;Ht++)di&&(v.framebufferTextureLayer(v.READ_FRAMEBUFFER,v.COLOR_ATTACHMENT0,Pe.get(_).__webglTexture,F,rt+Ht),v.framebufferTextureLayer(v.DRAW_FRAMEBUFFER,v.COLOR_ATTACHMENT0,Pe.get(P).__webglTexture,pe,It+Ht)),v.blitFramebuffer(Ve,Xe,Ve+ye,Xe+he,Ie,et,Ie+ye,et+he,v.DEPTH_BUFFER_BIT,v.NEAREST);$.bindFramebuffer(v.READ_FRAMEBUFFER,null),$.bindFramebuffer(v.DRAW_FRAMEBUFFER,null)}else if(F!==0||_.isRenderTargetTexture||Pe.has(_)){let ct=Pe.get(_),Xt=Pe.get(P);$.bindFramebuffer(v.READ_FRAMEBUFFER,k),$.bindFramebuffer(v.DRAW_FRAMEBUFFER,ee);for(let Pn=0;Pn<Ee;Pn++)di?v.framebufferTextureLayer(v.READ_FRAMEBUFFER,v.COLOR_ATTACHMENT0,ct.__webglTexture,F,rt+Pn):v.framebufferTexture2D(v.READ_FRAMEBUFFER,v.COLOR_ATTACHMENT0,v.TEXTURE_2D,ct.__webglTexture,F),Li?v.framebufferTextureLayer(v.DRAW_FRAMEBUFFER,v.COLOR_ATTACHMENT0,Xt.__webglTexture,pe,It+Pn):v.framebufferTexture2D(v.DRAW_FRAMEBUFFER,v.COLOR_ATTACHMENT0,v.TEXTURE_2D,Xt.__webglTexture,pe),F!==0?v.blitFramebuffer(Ve,Xe,Ve+ye,Xe+he,Ie,et,Ie+ye,et+he,v.COLOR_BUFFER_BIT,v.NEAREST):Li?v.copyTexSubImage3D(Le,pe,Ie,et,It+Pn,Ve,Xe,ye,he):v.copyTexSubImage2D(Le,pe,Ie,et,Ve,Xe,ye,he);$.bindFramebuffer(v.READ_FRAMEBUFFER,null),$.bindFramebuffer(v.DRAW_FRAMEBUFFER,null)}else Li?_.isDataTexture||_.isData3DTexture?v.texSubImage3D(Le,pe,Ie,et,It,ye,he,Ee,Et,Jt,wt.data):P.isCompressedArrayTexture?v.compressedTexSubImage3D(Le,pe,Ie,et,It,wt.width,wt.height,Ee,Et,wt.data):v.texSubImage3D(Le,pe,Ie,et,It,ye,he,Ee,Et,Jt,wt):_.isDataTexture?v.texSubImage2D(v.TEXTURE_2D,pe,Ie,et,ye,he,Et,Jt,wt.data):_.isCompressedTexture?v.compressedTexSubImage2D(v.TEXTURE_2D,pe,Ie,et,wt.width,wt.height,Et,wt.data):v.texSubImage2D(v.TEXTURE_2D,pe,Ie,et,ye,he,Et,Jt,wt);$.pixelStorei(v.UNPACK_ROW_LENGTH,rn),$.pixelStorei(v.UNPACK_IMAGE_HEIGHT,ht),$.pixelStorei(v.UNPACK_SKIP_PIXELS,yi),$.pixelStorei(v.UNPACK_SKIP_ROWS,en),$.pixelStorei(v.UNPACK_SKIP_IMAGES,ur),pe===0&&P.generateMipmaps===!0&&P.mipmapsAutoUpdate===!0&&v.generateMipmap(Le),$.unbindTexture()},this.initRenderTarget=function(_){Pe.get(_).__webglFramebuffer===void 0&&Te.setupRenderTarget(_)},this.initTexture=function(_){_.isCubeTexture?Te.setTextureCube(_,0):_.isData3DTexture?Te.setTexture3D(_,0):_.isDataArrayTexture||_.isCompressedArrayTexture?Te.setTexture2DArray(_,0):Te.setTexture2D(_,0),$.unbindTexture()},this.resetState=function(){j=0,z=0,ne=null,$.reset(),me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return gs}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let n=this.getContext();n.drawingBufferColorSpace=Ut._getDrawingBufferColorSpace(t),n.unpackColorSpace=Ut._getUnpackColorSpace()}};var J=e=>document.getElementById(e),$t=typeof ytgame<"u"?ytgame:null,$n=!!$t?.IN_PLAYABLES_ENV,re=(e,t=0,n=1)=>Math.min(n,Math.max(t,e)),nt=(e,t,n)=>e+(t-e)*n,bt=(e,t)=>1-Math.exp(-e*t),ft=(e,t)=>e+Math.random()*(t-e),Gr=e=>e[Math.random()*e.length|0],Qs=(e,t,n)=>{let i=re((n-e)/(t-e));return i*i*(3-2*i)},qc=e=>{e=(e*7919+13)%2147483646+1;for(let t=0;t<3;t++)e=e*16807%2147483647;return()=>(e=e*16807%2147483647)/2147483647},xt=e=>e<1e4?String(Math.floor(e)):e<1e6?(e/1e3).toFixed(e<1e5?1:0)+"K":e<1e9?(e/1e6).toFixed(1)+"M":(e/1e9).toFixed(1)+"B",fa=[],En=(e,t)=>{let n={f:e,t:t/1e3};return fa.push(n),n},Js=e=>{let t=fa.indexOf(e);t>=0&&fa.splice(t,1)},ng=e=>{for(let t of[...fa])if((t.t-=e)<=0){let n=fa.indexOf(t);n>=0&&(fa.splice(n,1),t.f())}},fn={paused:!1,quality:1,dpr:1},Hi,Ha=0,js=0,Or=.016,Ys=0,Zs=1.5,Wc=!1,Fr=0,ka=!1,vi=(e,t=0,n=1e12)=>Number.isFinite(e)&&e>=0?Math.min(n,Math.floor(e)):t,ig=e=>e&&typeof e=="object"&&!Array.isArray(e)?e:{};function ri(){if(!ka)return;let e=JSON.stringify(Hi.save);try{$n?$t.game.saveData(e)?.catch?.(()=>$t.health?.logWarning?.()):localStorage.setItem(Hi.key,e)}catch{}}var $c=e=>{if($n)try{$t.engagement.sendScore({value:Math.floor(e)})?.catch?.(()=>{})}catch{}},Kc=async()=>{if($n&&$t.ads?.requestInterstitialAd)try{await $t.ads.requestInterstitialAd()}catch{}},Yc=()=>!!($n&&$t.ads?.requestRewardedAd),Zc=async e=>{try{return await $t.ads.requestRewardedAd(e)===!0}catch{return!1}};function Br(){let e=innerWidth,t=innerHeight;!e||!t||(fn.dpr=Math.min(devicePixelRatio||1,2)*fn.quality,Hi.resize(e,t,fn.dpr))}function jc(e){Ha=requestAnimationFrame(jc);let t=(e-js)/1e3;js=e,t>0&&t<.2&&(Or+=(t-Or)*.03,Fr+=((t>.026?1:0)-Fr)*.02,Zs-=t,Fr>.7&&Zs<0&&!Wc&&(Ys&&Or>Ys*.93?(fn.quality=Math.min(1,fn.quality+.15),Wc=!0,Br()):fn.quality>.6&&(Ys=Or,fn.quality-=.15,Zs=2.5,Fr=0,Hi.slower?.(fn.quality),Br()))),Qc(Math.min(.05,Math.max(.001,t))),Hi.draw()}var Qc=e=>{ng(e),Hi.step(e)},Xc=()=>{Ha||(js=performance.now(),Ha=requestAnimationFrame(jc))};async function Jc(e){Hi=e;let t="",n=e.audio;if($t)try{$t.system.onPause(()=>{fn.paused=!0,document.body.classList.add("paused"),cancelAnimationFrame(Ha),Ha=0,n.hold(!0),e.release?.(),$n&&ri()}),$t.system.onResume(()=>{fn.paused=!1,document.body.classList.remove("paused"),n.hold(!1),(ka||!$n)&&Xc()}),$n&&(n.enable($t.system.isAudioEnabled()),$t.system.onAudioEnabledChange(a=>n.enable(a)))}catch{}addEventListener("resize",Br),addEventListener("error",()=>{$n&&$t.health?.logError?.()}),addEventListener("contextmenu",a=>a.preventDefault()),Br(),$t?.game?.firstFrameReady?.();for(let a=0;a<3&&!ka;a++)try{t=$n?await $t.game.loadData():localStorage.getItem(e.key)||"",ka=!0}catch{$n?($t.health?.logWarning?.(),await new Promise(r=>setTimeout(r,300))):ka=!0}let i=null;try{i=JSON.parse(t)}catch{}e.save=e.clean(ig(i)),e.font&&await document.fonts?.load("20px "+e.font).catch(()=>{}),await e.start(e.save),fn.paused||(Qc(.016),e.draw(),Xc()),$t?.game?.gameReady?.()}var rl={};pu(rl,{PENTA:()=>nl,_node:()=>rg,beat:()=>al,bell:()=>In,boom:()=>qa,click:()=>Vi,coin:()=>Xa,ctx:()=>ag,drone:()=>sg,enable:()=>fg,gate:()=>Mi,hiss:()=>cn,hold:()=>cg,music:()=>il,note:()=>On,pop:()=>zi,sad:()=>lg,slide:()=>mt,time:()=>og,tone:()=>xi,unlock:()=>da,whoosh:()=>$a,win:()=>Wa,wood:()=>Kn});var Ke,oi,za,kr,td,nd=!0,el=!1,tl=Math.random,ed={},nl=[0,2,4,7,9,12,14,16,19,21,24,26,28,31,33,36],ag=()=>Ke,rg=()=>({ac:Ke,mon:td}),og=()=>Ke?Ke.currentTime:0;function da(){if(Ke){Ke.state==="suspended"&&!el&&Ke.resume();return}let e=window.AudioContext||window.webkitAudioContext;if(!e)return;Ke=new e;let t=Ke.sampleRate;oi=Ke.createGain(),oi.gain.value=nd?.6:0;let n=Ke.createDynamicsCompressor();n.threshold.value=-24,n.ratio.value=4,n.knee.value=18,n.attack.value=.005;let i=Ke.createBiquadFilter();i.type="highshelf",i.frequency.value=5e3,i.gain.value=-6;let a=td=Ke.createGain();a.gain.value=.42,oi.connect(i).connect(n).connect(a).connect(Ke.destination);let r=Ke.createBuffer(2,t*1.3,t);for(let u=0;u<2;u++){let f=r.getChannelData(u),l=0;for(let g=0;g<f.length;g++)l+=(tl()*2-1-l)*.45,f[g]=l*Math.pow(1-g/f.length,3.2)}let o=Ke.createConvolver();o.buffer=r,za=Ke.createGain(),za.gain.value=.45,za.connect(o).connect(oi),kr=Ke.createBuffer(1,t*2,t);let h=kr.getChannelData(0);for(let u=0;u<h.length;u++)h[u]=tl()*2-1;el&&Ke.suspend()}var Mi=(e,t)=>{let n=performance.now();return n-(ed[e]||0)<t?!1:(ed[e]=n,!0)};function mt(e,t,n,i=.12,a="sine",r=0,o=1,h=0){if(!Ke)return;let u=Ke.createOscillator(),f=Ke.createGain(),l=Ke.currentTime+r;u.type=a,u.frequency.setValueAtTime(Math.max(20,e),l),u.frequency.exponentialRampToValueAtTime(Math.max(20,t),l+n),f.gain.setValueAtTime(0,l),f.gain.linearRampToValueAtTime(i,l+Math.min(.012,n*.2)),f.gain.exponentialRampToValueAtTime(1e-4,l+n);let g=u;if(h){let x=Ke.createBiquadFilter();x.type="lowpass",x.frequency.value=h,u.connect(x),g=x}g.connect(f),f.connect(oi),o&&f.connect(za),u.start(l),u.stop(l+n+.02)}var xi=(e,t=0,n=.22,i=.12,a="sine",r=1)=>mt(e,e,n,i,a,t,r);function cn(e,t,n,i=.1,a="bandpass",r=1,o=0,h=0){if(!Ke)return;let u=Ke.createBufferSource(),f=Ke.createBiquadFilter(),l=Ke.createGain(),g=Ke.currentTime+o;u.buffer=kr,u.loop=!0,f.type=a,f.Q.value=r,f.frequency.setValueAtTime(e,g),f.frequency.exponentialRampToValueAtTime(t,g+n),l.gain.setValueAtTime(0,g),l.gain.linearRampToValueAtTime(i,g+Math.min(.01,n*.15)),l.gain.exponentialRampToValueAtTime(1e-4,g+n),u.connect(f).connect(l).connect(oi),h&&l.connect(za),u.start(g,tl()*1.5),u.stop(g+n+.02)}function sg(e,t="bandpass",n=1,i="noise"){if(!Ke)return()=>{};let a=i==="noise"?Ke.createBufferSource():Ke.createOscillator(),r=Ke.createBiquadFilter(),o=Ke.createGain();return i==="noise"?(a.buffer=kr,a.loop=!0):(a.type=i,a.frequency.value=e),r.type=i==="noise"?t:"lowpass",r.frequency.value=i==="noise"?e:900,r.Q.value=n,o.gain.value=0,a.connect(r).connect(o).connect(oi),a.start(),(h,u)=>{o.gain.setTargetAtTime(h,Ke.currentTime,.05),u&&(i==="noise"?r:a).frequency.setTargetAtTime(u,Ke.currentTime,.05)}}var In=(e,t=0,n=.1)=>{xi(e,t,.9,n),xi(e*2,t,.5,n*.16),xi(e*2.76,t,.25,n*.07)},Kn=(e,t=0,n=.1)=>{xi(e,t,.28,n),xi(e*4,t,.07,n*.22,"sine",0)},On=(e,t=392)=>t*2**(nl[Math.min(nl.length-1,Math.max(0,e))]/12),Vi=()=>{Kn(520,0,.07)},Wa=()=>[0,2,3,5,7,8].forEach((e,t)=>In(On(e),t*.1,.085)),lg=()=>[4,2,1,0].forEach((e,t)=>Kn(On(e,262),t*.14,.1)),Xa=()=>{Mi("coin",45)&&(xi(1320,0,.09,.05),xi(1760,.05,.2,.05))};function zi(e=0,t=1){if(!Ke||!Mi("pop",22))return;let n=On(e%14,330);mt(n*.7,n*1.9,.06,.15*t),cn(2600,900,.03,.05*t,"bandpass",1.5)}function qa(e=1){cn(1800,120,.7,.42*e,"lowpass",.6,0,1),mt(130,38,.4,.4*e)}var $a=(e=.12)=>cn(500,2200,.28,e,"bandpass",1.2),Nn=null,ca=0,Va=0;function il(e){Nn=e,Va=0,ca=0}function al(){if(!Ke||!Nn||Ke.state!=="running")return;let e=30/Nn.bpm;for(ca<Ke.currentTime-.3&&(ca=Ke.currentTime+.05);ca<Ke.currentTime+.14;){let t=Nn.chords[(Va>>3)%Nn.chords.length],n=Va%8,i=Math.max(0,ca-Ke.currentTime),a=Nn.v??.03;(n===0||n===5)&&mt(Nn.root/2*2**(t[0]/12),Nn.root/2*2**(t[0]/12),.42,a*1.9,"triangle",i,0,500);let r=Nn.pat??[0,-1,1,2,-1,1,2,-1];r[n]>=0&&Kn(Nn.root*2**(t[r[n]%t.length]/12)*((Va>>3)%2&&n>4?2:1),i,a),Nn.hat!==0&&n%2&&cn(7e3,6e3,.03,a*.35,"highpass",.7,i),ca+=e,Va++}}function fg(e){nd=e,oi&&oi.gain.setTargetAtTime(e?.6:0,Ke.currentTime,.02)}function cg(e){el=e,Ke&&(e?Ke.suspend():Ke.resume())}var Tn=(e=0,t=0,n=0)=>new tt(e,t,n),Wi=.0024,ol=`if(projectionMatrix[3][3]<.5)mvPosition.y-=mvPosition.z*mvPosition.z*${Wi};`;function id(){Ze.project_vertex=Ze.project_vertex.replace("gl_Position =",ol+`
gl_Position =`),gn.sprite.vertexShader=gn.sprite.vertexShader.replace("gl_Position =",ol+`
gl_Position =`)}function ad(e,t={}){let n=new Ur({canvas:e,antialias:!0,powerPreference:"high-performance"});return n.toneMapping=ya,n.toneMappingExposure=t.exposure??1.05,n.shadowMap.enabled=!0,n.shadowMap.type=Pi,n}function Hr(e,t,n=.8){let i=new na,a=(o,h,u,f,l,g,x,p)=>{let M=new Nt(new ai(g,x,p),new Ua({color:new ke(o).multiplyScalar(h),side:Zt}));M.position.set(u,f,l),i.add(M)};a("#a9c0d8",.8,0,6,0,30,14,30),a("#d8c3b0",.6,0,-1.2,0,29,.2,29),a("#ffffff",7,0,11,0,5,.1,16),a("#fff4e2",5,11,5,3,.1,4,9),a("#e8f4ff",4.4,-11,5,-3,.1,4,9);let r=new ra(e);t.environment=r.fromScene(i,.015).texture,t.environmentIntensity=n,r.dispose()}function rd(e,t={}){let n=new Oa(t.color??"#fff1dc",t.k??2.4),i=t.r??16;return n.castShadow=!0,n.shadow.mapSize.set(t.map??1024,t.map??1024),Object.assign(n.shadow.camera,{left:-i,right:i,top:i,bottom:-i,near:1,far:t.far??60}),n.shadow.camera.updateProjectionMatrix(),n.shadow.normalBias=t.bias??.05,n.shadow.radius=4,e.add(n,n.target),n}function od(e){let t={a:{value:new ke},b:{value:new ke},h:{value:.5},st:{value:0},asp:{value:1}},n=new Nt(new Xn(2,2),new kt({depthTest:!1,depthWrite:!1,uniforms:t,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,1.,1.);}",fragmentShader:`uniform vec3 a,b;uniform float h,st,asp;varying vec2 v;float H(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}void main(){vec3 c=mix(b,a,smoothstep(h,1.05,v.y));if(st>0.){vec2 p=v*vec2(asp,1.)*26.;vec2 i=floor(p);float r=H(i);vec2 q=fract(p)-.5-(vec2(H(i+3.),H(i+7.))-.5)*.6;c+=st*step(.72,r)*smoothstep(.09*r,.0,length(q));}gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`}));return n.frustumCulled=!1,n.renderOrder=-10,e.add(n),t}function sd(e,t=500,n=!0){let i=new Float32Array(t*3),a=new Float32Array(t*3),r=new Float32Array(t),o=[...Array(t)].map(()=>({v:Tn(),l:0,L:1,g:9,s:0})),h=new jt,u={px:{value:1}},f=new ke,l=0;for(let[x,p,M]of[["position",i,3],["color",a,3],["sz",r,1]])h.setAttribute(x,new pn(p,M));let g=new bs(h,new kt({transparent:!0,depthWrite:!1,uniforms:u,vertexShader:`attribute float sz;attribute vec3 color;varying vec3 c;uniform float px;void main(){c=color;vec4 mvPosition=modelViewMatrix*vec4(position,1.);${n?ol:""}gl_Position=projectionMatrix*mvPosition;gl_PointSize=sz*px/-mvPosition.z;}`,fragmentShader:`varying vec3 c;void main(){vec2 p=gl_PointCoord-.5;float d=length(p);if(d>.5)discard;gl_FragColor=vec4(c+smoothstep(.22,.0,length(p+vec2(.12,.12)))*.35,.95*smoothstep(.5,.4,d));
#include <colorspace_fragment>
}`}));return g.frustumCulled=!1,g.renderOrder=5,e.add(g),{u,m:g,add(x,p,M,b,c,d,w,U,S,E=9){let T=l=(l+1)%t,s=o[T];i.set([x,p,M],T*3),f.set(w),a.set([f.r,f.g,f.b],T*3),s.v.set(b,c,d),s.l=s.L=S,s.g=E,s.s=U},burst(x,p,M=12,b=4,c=.22,d=.6,w=9){for(let U=0;U<M;U++){let S=Math.random()*6.283,E=Math.random()*.9+.1,T=b*(.4+Math.random()*.6);this.add(x.x,x.y,x.z,Math.cos(S)*E*T,T*(.3+Math.random()*.7),Math.sin(S)*E*T,Array.isArray(p)?p[U%p.length]:p,c*(.5+Math.random()*.7),d*(.6+Math.random()*.6),w)}},step(x,p=-1e9){for(let M=0;M<t;M++){let b=o[M];if(b.l<=0){r[M]=0;continue}b.l-=x,b.v.y-=b.g*x,i[M*3]+=b.v.x*x,i[M*3+1]+=b.v.y*x,i[M*3+2]+=b.v.z*x,i[M*3+1]<p&&b.v.y<0&&(i[M*3+1]=p,b.v.y*=-.3,b.v.x*=.7,b.v.z*=.7),r[M]=b.s*Math.min(1,b.l/b.L*2.5)}for(let M in h.attributes)h.attributes[M].needsUpdate=!0},resize(x,p,M){u.px.value=x*p/(2*Math.tan(M*Math.PI/360))}}}var ua={};function ld(e,t={}){let n=e+JSON.stringify(t);if(ua[n])return ua[n];let i=document.createElement("canvas"),a=i.getContext("2d"),r=`${t.px??84}px ${t.font??"Lilita One"}, sans-serif`;a.font=r;let o=Math.ceil(a.measureText(e).width)+56,h=(t.px??84)+40;i.width=o,i.height=h,t.pill&&(a.fillStyle=t.pill,a.beginPath(),a.roundRect(4,4,o-8,h-8,h/2-4),a.fill()),a.font=r,a.textAlign="center",a.textBaseline="middle",a.lineJoin="round",t.line!==0&&(a.lineWidth=t.lw??14,a.strokeStyle=t.line??"#2b1238",a.strokeText(e,o/2,h/2+4)),a.fillStyle=t.fill??"#fff",a.fillText(e,o/2,h/2+4);let u=new Rs(i);return u.colorSpace=Sr,u.userData={asp:o/h},ua[n]=u}var fd=()=>{for(let e in ua)ua[e].dispose(),delete ua[e]};var ll=class extends ai{constructor(t,n,i,a,r){super(t,n,i,3,3,3);let o=this.attributes.position,h=this.attributes.normal,u=[t/2,n/2,i/2];r=Math.min(r,...u.map(f=>f*.999));for(let f=0;f<o.count;f++){let l=[o.getX(f),o.getY(f),o.getZ(f)].map((M,b)=>Math.abs(M)>u[b]*.9?Math.sign(M)*u[b]:Math.sign(M)*(u[b]-r)),g=l.map((M,b)=>Math.min(u[b]-r,Math.max(r-u[b],M))),x=l.map((M,b)=>M-g[b]),p=Math.hypot(...x)||1;o.setXYZ(f,...g.map((M,b)=>M+x[b]/p*r)),h.setXYZ(f,...x.map(M=>M/p))}}};function ug(e){let t=e.attributes.position.array,n=e.attributes.normal.array,i=e.attributes.color.array,a=new Map,r=[],o=[[],[],[]];for(let u=0;u<t.length;u+=3){let f=[t[u],t[u+1],t[u+2],n[u],n[u+1],n[u+2],i[u],i[u+1],i[u+2]].map(g=>Math.round(g*2e3)).join(),l=a.get(f);l===void 0&&(a.set(f,l=a.size),[t,n,i].forEach((g,x)=>o[x].push(g[u],g[u+1],g[u+2]))),r.push(l)}let h=new jt;return["position","normal","color"].forEach((u,f)=>h.setAttribute(u,new mi(o[f],3))),h.setIndex(r),h}var He=Math.PI,Vr=new ke,we=()=>{let e=[],t=(i,a,r=0,o=0,h=0,u=0,f=0,l=0,g=1,x=g,p=g)=>{i=i.index?i.toNonIndexed():i;let M=new sn().compose(new tt(r,o,h),new Bi().setFromEuler(new ii(u,f,l)),new tt(g,x,p));return i=i.clone().applyMatrix4(M),e.push([i,a]),n},n={add:t,L:e,sph:(i,a,r,o,h,u,f,l,g=16)=>t(new qt(i,g,Math.round(g*.7)),a,r,o,h,0,0,0,u,f,l),cyl:(i,a,r,o,h,u,f,l,g,x,p=20)=>t(new Wn(i,a,r,p),o,h,u,f,l,g,x),box:(i,a,r,o,h,u,f,l,g,x,p)=>t(new ll(i,a,r,2,p??Math.min(i,a,r)*.24),o,h,u,f,l,g,x),tor:(i,a,r,o,h,u,f,l,g,x=He*2,p=24)=>t(new Sn(i,a,9,p,x),r,o,h,u,f,l,g),cone:(i,a,r,o,h,u,f,l,g,x=18)=>t(new Ar(i,a,x),r,o,h,u,f,l,g),cap:(i,a,r,o,h,u,f,l,g)=>t(new ys(i,a,5,12),r,o,h,u,f,l,g),lathe:(i,a,r,o,h,u,f,l,g=22)=>t(new Us(i.map(x=>new Gt(x[0],x[1])),g),a,r,o,h,u,f,l),star:(i,a,r,o,h,u,f,l,g,x,p=5)=>{let M=new Na;for(let b=0;b<p*2;b++){let c=b/p*He+He/2,d=b%2?a:i;M[b?"lineTo":"moveTo"](Math.cos(c)*d,Math.sin(c)*d)}return t(new Ia(M,{depth:r,bevelEnabled:!0,bevelSize:r*.5,bevelThickness:r*.5,bevelSegments:2}),o,h,u,f,l,g,x)}};return n};function Ce(e,t){let n=0;for(let[u]of e.L)n+=u.attributes.position.count;let i=new Float32Array(n*3),a=new Float32Array(n*3),r=new Float32Array(n*3),o=0;for(let[u,f]of e.L){i.set(u.attributes.position.array,o*3),a.set(u.attributes.normal.array,o*3);for(let l=0;l<u.attributes.position.count;l++)Vr.set(typeof f=="function"?f(i[(o+l)*3],i[(o+l)*3+1],i[(o+l)*3+2]):f),r.set([Vr.r,Vr.g,Vr.b],(o+l)*3);o+=u.attributes.position.count}let h=new jt;if(h.setAttribute("position",new pn(i,3)),h.setAttribute("normal",new pn(a,3)),h.setAttribute("color",new pn(r,3)),!t){h.computeBoundingBox();let u=h.boundingBox,f=2/Math.max(u.max.x-u.min.x,u.max.y-u.min.y,u.max.z-u.min.z);h.translate(-(u.max.x+u.min.x)/2,-u.min.y,-(u.max.z+u.min.z)/2),h.scale(f,f,f)}return h=ug(h,1e-4),h.computeBoundingSphere(),h.computeBoundingBox(),h}var pg=(e,t,n,i,a,r=1)=>{for(let o=0;o<t;o++){let h=o*2.4,u=n*Math.sqrt((o+.6)/t);e.cap(.028,.09,a[o%a.length],Math.cos(h)*u,i-u*u*r,Math.sin(h)*u,He/2,0,o*1.7)}},dd=(e,t,n,i=.2)=>{for(let a of[-1,1])for(let r of[-1,1])e.cyl(i,i,.16,"#2a2d3a",a*t,i,r*n,0,0,He/2,16),e.cyl(i*.5,i*.5,.18,"#e8ecf4",a*t,i,r*n,0,0,He/2,12)},cd=(e,t=e,n)=>()=>{let i=we();i.box(1,.42,2,e,0,.42,0,0,0,0,.15),i.box(.86,.42,1,"#bfe6ff",0,.78,-.05,0,0,0,.14),i.box(.82,.12,.82,t,0,1,-.05,0,0,0,.05),dd(i,.47,.62);for(let a of[-.32,.32])i.sph(.1,"#fff6c9",a,.46,1,1,1,.5,10),i.box(.2,.1,.06,"#ff3b4e",a,.48,-1);return n?.(i),Ce(i)},hg=(e,t)=>()=>{let n=we();return n.cyl(.14,.2,.8,"#9b6a43",0,.4,0),n.sph(.62,e,0,1.2,0),n.sph(.42,t,.42,1,.2),n.sph(.4,t,-.4,1.02,.16),n.sph(.4,e,.05,1.65,-.05),Ce(n)},mg=(e,t,n)=>()=>{let i=we();i.box(1.5,1.05,1.3,e,0,.52,0,0,0,0,.06),i.add(new Wn(.02,1.18,.8,4),t,0,1.42,0,0,He/4,0,1,1,.92),i.box(.36,.6,.1,n,0,.32,.66,0,0,0,.04);for(let a of[-.48,.48])i.box(.32,.32,.08,"#bfe6ff",a,.62,.65,0,0,0,.04);return i.box(.2,.5,.2,"#d9705a",.42,1.62,-.1),Ce(i)},gg=(e,t,n)=>()=>{let i=we();i.box(1,t*.4+.3,1,e,0,t*.2+.15,0,0,0,0,.07);for(let a=0;a<t;a++)for(let r of[0,1,2,3])for(let o of[-.28,0,.28]){let h=r*He/2,u=Math.cos(h)*o+Math.sin(h)*.5,f=-Math.sin(h)*o+Math.cos(h)*.5;i.add(new ai(.18,.2,.03),(a*7+r*3+o*10)%4<1?"#fff1a8":n,u,.35+a*.4,f,0,h,0)}return i.box(.5,.2,.5,"#dfe6f2",0,t*.4+.36,0),i.cyl(.03,.03,.5,"#8d97a8",.1,t*.4+.65,0),i.sph(.06,"#ff4a5e",.1,t*.4+.92,0),Ce(i)},sl=(e,t,n)=>()=>{let i=we();return i.add(new qt(.8,28,20),(a,r,o)=>Math.sin(r*9+Math.sin(a*4)*.8)>.1?e:t,0,.8,0),n&&i.add(new Sn(1.25,.13,6,40),n,0,.8,0,He/2+.35,.2,0,1,1,.35),Ce(i)},ud={gumball:()=>Ce(we().sph(1,"#ff5fa2",0,0,0)),mint:()=>{let e=we();e.sph(.6,(t,n,i)=>Math.sin(Math.atan2(n,t)*4+Math.hypot(t,n)*5)>0?"#ff3f5e":"#ffffff",0,0,0,1,1,.55,26);for(let t of[-1,1])e.cone(.34,.5,"#ffd3e2",t*.78,0,0,0,0,t*He/2,10);return Ce(e)},macaron:()=>{let e=we();return e.lathe([[0,0],[.7,0],[.86,.1],[.86,.3],[.8,.34],[0,.34]],"#8fe3c0",0,0,0),e.cyl(.78,.78,.2,"#fff3e0",0,.42,0),e.lathe([[0,0],[.8,0],[.86,.05],[.84,.24],[.6,.4],[0,.46]],"#8fe3c0",0,.5,0),Ce(e)},donut:()=>{let e=we();e.tor(.62,.34,"#e9a662",0,.34,0,He/2,0,0,He*2,30),e.add(new Sn(.62,.345,10,30),"#ff7ab8",0,.42,0,He/2,0,0,1.01,1.01,.84);for(let t=0;t<26;t++){let n=t*2.39,i=.62+Math.sin(t*5)*.2;e.cap(.028,.1,["#fff","#ffe14a","#6fd3ff","#8ef07a"][t%4],Math.cos(n)*i,.7-(i-.62)**2*1.6,Math.sin(n)*i,He/2,0,t)}return Ce(e)},cupcake:()=>{let e=we();return e.lathe([[0,0],[.5,0],[.68,.62],[0,.62]],(t,n,i)=>Math.sin(Math.atan2(i,t)*14)>0?"#5ac8fa":"#ffffff",0,0,0,0,0,0,56),e.tor(.46,.26,"#fff0f7",0,.74,0,He/2),e.tor(.28,.23,"#ffd9ea",0,1.02,0,He/2),e.cone(.27,.42,"#ffc0dd",0,1.34,0),e.sph(.16,"#ff2f4f",0,1.6,0),Ce(e)},lolly:()=>{let e=we();e.add(new Wn(.7,.7,.24,40,1),(t,n)=>Math.sin(Math.atan2(n-1.9,t)*3+Math.hypot(t,n-1.9)*11)>0?"#ffffff":"#b05cff",0,1.9,0,He/2),e.add(new Ls(.69,48),"#b05cff",0,1.9,.125);for(let t=0;t<3;t++)for(let n=0;n<9;n++){let i=t*2.09+n*.34,a=.07+n*.068;e.sph(.075+n*.004,"#ffffff",Math.cos(i)*a,1.9+Math.sin(i)*a,.12,1,1,.4,8)}return e.cyl(.06,.06,1.4,"#fff6ea",0,.7,0),Ce(e)},icecream:()=>{let e=we();return e.cone(.55,1.2,"#eab36b",0,.6,0,He),e.sph(.6,"#ffc2dc",0,1.35,0),e.sph(.5,"#fff3d6",.1,1.95,0),e.sph(.38,"#9b5b3c",-.04,2.45,0),e.sph(.13,"#ff2f4f",0,2.86,0),pg(e,10,.4,2.42,["#5ac8fa","#ffe14a"],.4),Ce(e)},cake:()=>{let e=we();e.cyl(1.15,1.2,.08,"#e9eef6",0,.04,0,0,0,0,32),e.cyl(.98,.98,.62,"#ffb3d4",0,.4,0,0,0,0,32),e.cyl(.66,.66,.52,"#fff4e4",0,.96,0,0,0,0,28),e.cyl(.36,.36,.4,"#8fdcff",0,1.4,0);for(let[t,n,i,a]of[[.96,.7,16,"#ffffff"],[.64,1.22,12,"#ff7ab8"],[.34,1.6,7,"#ffffff"]])for(let r=0;r<i;r++)e.sph(.115,a,Math.cos(r/i*6.283)*t,n,Math.sin(r/i*6.283)*t,1,1,1,8);return e.cyl(.05,.05,.34,"#ffe14a",0,1.78,0),e.sph(.08,"#ff9d2e",0,2.02,0,.8,1.5,.8,8),Ce(e)},berry:()=>{let e=we();e.lathe([[0,0],[.3,.1],[.62,.6],[.66,.95],[.45,1.18],[0,1.22]],"#ff3347",0,0,0);for(let t=0;t<22;t++){let n=t*2.4,i=.3+t/22*.75,a=.3+Math.min(1,i*1.05)*.345;e.sph(.035,"#ffe58a",Math.cos(n)*a,i,Math.sin(n)*a,1,1.4,1,6)}for(let t=0;t<6;t++)e.cone(.14,.46,"#48c552",Math.cos(t*1.05)*.22,1.24,Math.sin(t*1.05)*.22,Math.sin(t*1.05)*1.2,0,-Math.cos(t*1.05)*1.2,6);return Ce(e)},orange:()=>{let e=we();return e.sph(.8,"#ff9a24",0,.8,0,1,.96,1,22),e.cyl(.05,.05,.16,"#7a5a35",0,1.6,0),e.sph(.26,"#4fcf5a",.24,1.62,0,1.2,.2,.6,10),Ce(e)},blueb:()=>{let e=we();return e.sph(.8,"#5b6cf0",0,.8,0),e.star(.34,.16,.06,"#3d48b8",0,1.52,0,-He/2),Ce(e)},banana:()=>{let e=we();return e.add(new Sn(1,.26,10,22,2.1),"#ffdf3d",0,1.1,0,0,0,-He/2-1.05),e.sph(.2,"#7a5a35",-.88,.6,0,.7,.9,.7,8),e.sph(.22,"#7a5a35",.88,.6,0,.7,1.1,.7,8),Ce(e)},egg:()=>{let e=we();return e.lathe([[0,0],[1,0],[1.08,.07],[.96,.15],[0,.17]],"#ffffff",0,0,0),e.sph(.42,"#ffb31f",.06,.16,0,1,.62,1),Ce(e)},toast:()=>{let e=we();return e.box(1.5,1.35,.3,"#d9954b",0,.7,0,0,0,0,.14),e.sph(.4,"#d9954b",-.42,1.3,0,1,.8,.37),e.sph(.4,"#d9954b",.42,1.3,0,1,.8,.37),e.box(1.2,1.05,.32,"#ffe3ab",0,.72,.01,0,0,0,.14),e.box(.4,.34,.14,"#ffef8a",.05,.8,.2,0,0,.2),Ce(e)},melon:()=>{let e=we();return e.add(new qt(.95,40,22),(t,n,i)=>Math.sin(Math.atan2(i,n-.85)*9+Math.sin(t*9)*.5)>.15?"#2f9e4c":"#8be06a",0,.85,0,0,0,0,1.2,.92,.92),Ce(e)},pine:()=>{let e=we();e.sph(.62,"#ffb52e",0,.82,0,1,1.3,1,18);for(let t=0;t<40;t++){let n=-.85+t/39*1.6,i=t*2.4,a=Math.sqrt(Math.max(0,1-(n/1)**2))*.63;e.sph(.1,"#e58f16",Math.cos(i)*a,.82+n*.8,Math.sin(i)*a,1,1,1,6)}for(let t=0;t<12;t++){let n=t*2.4,i=.75-t*.055;e.cone(.13,.85,t%2?"#3cba54":"#62d36c",Math.cos(n)*i*.35,1.85+t*.025,Math.sin(n)*i*.35,Math.sin(n)*i,0,-Math.cos(n)*i,6)}return Ce(e)},pumpkin:()=>{let e=we();for(let t=0;t<9;t++){let n=t/9*6.283;e.sph(.5,t%2?"#ff8a1f":"#ff9c3a",Math.cos(n)*.48,.62,Math.sin(n)*.48,1,1.22,1,14)}return e.cyl(.09,.15,.4,"#5b9e45",0,1.3,0,.2),Ce(e)},shell:()=>{let e=we();for(let t=-3;t<=3;t++)e.cap(.15,.8,t%2?"#ffd0b8":"#ff9f8a",Math.sin(t*.3)*.5,.55-Math.abs(t)*.02,0,0,0,-t*.3);return e.box(.5,.2,.24,"#ff9f8a",0,.08,0),Ce(e)},starfish:()=>{let e=we();e.star(1,.46,.22,"#ffa03a",0,.22,0,-He/2);for(let t=0;t<5;t++)for(let n=1;n<4;n++)e.sph(.05,"#ffe0a8",Math.cos(t*1.2566+He/2)*n*.22,.46,-Math.sin(t*1.2566+He/2)*n*.22,1,1,1,6);return Ce(e)},ball:()=>{let e=we(),t=["#ff4a5e","#ffffff","#ffd52e","#ffffff","#2fa8ff","#ffffff"];return e.add(new qt(.9,36,20),(n,i,a)=>t[Math.floor((Math.atan2(a,n)+He)/(2*He)*5.999)],0,.9,0),Ce(e)},bucket:()=>{let e=we();return e.lathe([[0,0],[.52,0],[.72,1],[.8,1],[.8,1.1],[.66,1.1],[.6,.9],[0,.9]],"#ff5470",0,0,0),e.sph(.62,"#ffe2a0",0,.95,0,1,.45,1),e.tor(.74,.045,"#ffffff",0,1.1,0,.5,0,0,He),e.star(.2,.1,.05,"#ffe14a",0,.55,.66,-.2),Ce(e)},crab:()=>{let e=we();e.sph(.62,"#ff5a3c",0,.55,0,1.15,.72,.85);for(let t of[-1,1]){e.cyl(.05,.05,.34,"#ff5a3c",t*.22,1.02,.2),e.sph(.14,"#fff",t*.22,1.22,.22,1,1,1,10),e.sph(.07,"#20202c",t*.22,1.24,.34,1,1,1,8),e.cap(.09,.4,"#ff5a3c",t*.8,.62,.3,0,0,t*1),e.sph(.28,"#ff7a55",t*1.1,.95,.4,1,1.15,.7,12);for(let n=0;n<3;n++)e.cap(.06,.4,"#e8472c",t*.74,.24,-.3+n*.25,0,0,t*.8)}return Ce(e)},parasol:()=>{let e=we();e.cyl(.05,.05,2,"#f3ece0",0,1,0);let t=["#2fb8ff","#ffffff"];return e.add(new qt(1.15,40,8,0,He*2,0,He*.42),(n,i,a)=>t[Math.floor((Math.atan2(a,n)+He)/(2*He)*9.999)%2],0,1.05,0),e.sph(.09,"#ffd52e",0,2.22,0),Ce(e)},boat:()=>{let e=we();e.add(new qt(1,24,12,0,He*2,He/2,He/2),"#ff4a5e",0,.62,0,0,0,0,.55,.62,1.15),e.add(new Wn(1,1,.1,28),"#fff1d8",0,.64,0,0,0,0,.56,1,1.16),e.cyl(.045,.045,2,"#a8744a",0,1.6,.1);let t=new Na;t.moveTo(0,0),t.lineTo(1,.1),t.quadraticCurveTo(.5,1,0,1.8),e.add(new Ia(t,{depth:.05,bevelEnabled:!1}),"#ffffff",0,.85,.15,0,He/2,0);let n=new Na;return n.moveTo(0,0),n.lineTo(.75,.1),n.quadraticCurveTo(.35,.7,0,1.4),e.add(new Ia(n,{depth:.05,bevelEnabled:!1}),"#2fb8ff",0,.85,.05,0,-He/2,0),Ce(e)},palm:()=>{let e=we();for(let t=0;t<7;t++)e.cyl(.13-t*.006,.17-t*.006,.34,t%2?"#b98452":"#a87443",Math.sin(t*.2)*.3,.16+t*.29,0,0,0,-.12);for(let t=0;t<8;t++){let n=t/8*6.283;e.add(new qt(.5,10,6),t%2?"#37c45e":"#5ad873",.3+Math.cos(n)*.52,2.1,Math.sin(n)*.52,0,-n,-.42,1.25,.13,.4)}for(let t=0;t<3;t++)e.sph(.14,"#8a5a34",.3+Math.cos(t*2.1)*.16,1.98,Math.sin(t*2.1)*.16,1,1,1,8);return Ce(e)},cone:()=>{let e=we();return e.box(1.1,.12,1.1,"#ff7a1f",0,.06,0),e.lathe([[.42,0],[.3,.45],[0,.45]],"#ff7a1f",0,.1,0),e.lathe([[.3,0],[.2,.4],[0,.4]],"#ffffff",0,.53,0),e.lathe([[.2,0],[.09,.42],[0,.46]],"#ff7a1f",0,.92,0),Ce(e)},hydrant:()=>{let e=we();e.cyl(.42,.46,.14,"#d92f42",0,.07,0),e.cyl(.3,.3,.9,"#ff4256",0,.55,0),e.sph(.33,"#ff4256",0,1.02,0),e.cyl(.09,.09,.16,"#ffd52e",0,1.38,0);for(let t of[-1,1])e.cyl(.15,.15,.22,"#ffd52e",t*.37,.72,0,0,0,He/2);return e.cyl(.17,.17,.2,"#ffd52e",0,.66,.34,He/2),Ce(e)},bin:()=>{let e=we();return e.lathe([[0,0],[.42,0],[.54,1.05],[0,1.05]],"#3bb1a4",0,0,0),e.cyl(.6,.6,.12,"#2b8f86",0,1.1,0),e.sph(.5,"#2b8f86",0,1.12,0,1,.4,1),Ce(e)},car:cd("#2f9bff"),taxi:cd("#ffc91f","#ffc91f",e=>e.box(.36,.16,.2,"#ffffff",0,1.13,-.05)),bus:()=>{let e=we();e.box(1.05,1.05,2.7,"#ff5a4a",0,.78,0,0,0,0,.16),e.box(1.09,.34,2.3,"#bfe6ff",0,1,-.06,0,0,0,.05),e.box(.9,.4,.06,"#bfe6ff",0,.98,1.34),dd(e,.48,.82,.24);for(let t of[-.34,.34])e.sph(.1,"#fff6c9",t,.52,1.36,1,1,.5,8);return Ce(e)},tree:hg("#46c45a","#6fdc73"),house:mg("#fff0d2","#ff6a4a","#2f9bff"),tower:gg("#7f8cf5",7,"#cfe9ff"),star:()=>{let e=we();return e.star(1,.5,.3,"#ffe14a",0,1,-.15),Ce(e)},rock:()=>{let e=new Ds(1,2),t=e.attributes.position,n=new tt;for(let i=0;i<t.count;i++)n.fromBufferAttribute(t,i),n.multiplyScalar(1+.16*Math.sin(n.x*5+1)*Math.sin(n.y*4)+.1*Math.sin(n.z*7)),t.setXYZ(i,n.x,n.y,n.z);return e.computeVertexNormals(),Ce(we().add(e,(i,a,r)=>Math.sin(i*6)*Math.sin(r*7+a*5)>.35?"#8f7fb8":"#b9a8dc"))},orb:()=>{let e=we();return e.sph(.7,"#5ff2e0",0,.8,0),e.tor(.9,.06,"#ffffff",0,.8,0,He/2+.4),Ce(e)},ufo:()=>{let e=we();e.lathe([[0,0],[.4,.02],[1.1,.3],[1.12,.38],[.5,.6],[0,.62]],"#b9c4e8",0,0,0,0,0,0,32),e.sph(.5,"#7df0ff",0,.58,0,1,.9,1),e.sph(.2,"#8ef07a",0,.72,0);for(let t=0;t<8;t++)e.sph(.09,t%2?"#ff5fa2":"#ffe14a",Math.cos(t*.785)*.92,.3,Math.sin(t*.785)*.92,1,1,1,8);return Ce(e)},sat:()=>{let e=we();e.box(.6,.8,.6,"#ffcf5a",0,.8,0);for(let t of[-1,1])e.box(.95,.55,.06,"#3f6bff",t*.85,.8,0,0,0,0,.02),e.box(.03,.56,.08,"#bcd0ff",t*.85,.8,0);return e.add(new qt(.36,16,8,0,He*2,0,He/2),"#eef2ff",0,1.3,0,He),e.cyl(.02,.02,.3,"#888",0,1.4,0),Ce(e)},rocket:()=>{let e=we();e.lathe([[0,0],[.34,0],[.5,.6],[.46,1.3],[.24,1.9],[0,2.2]],(t,n)=>n>1.75?"#ff4a5e":"#ffffff",0,.3,0),e.tor(.19,.05,"#ffcf5a",0,1.35,.47),e.sph(.18,"#5ac8fa",0,1.35,.42,1,1,.5);for(let t=0;t<3;t++){let n=t*2.094+.5;e.box(.08,.7,.5,"#ff4a5e",Math.cos(n)*.52,.45,Math.sin(n)*.52,0,-n+He/2,0)}return e.cone(.24,.5,"#ff9d2e",0,.1,0,He),Ce(e)},moon:sl("#e8e2f8","#cfc6ea"),planet:sl("#ff9a5a","#ffc58a","#ffe9b8"),blue:sl("#3f8bff","#5fe08a"),coin:()=>{let e=we();return e.cyl(1,1,.3,"#ffc21f",0,1,0,He/2,0,0,28),e.cyl(.72,.72,.34,"#ffe06a",0,1,0,He/2,0,0,24),e.star(.4,.19,.1,"#ffb300",0,1,.15),Ce(e)},magic:()=>{let e=we(),t=new ke;return e.add(new Sn(.62,.34,14,40),(n,i,a)=>"#"+t.setHSL((Math.atan2(a,n)+He)/(2*He),.95,.62).getHexString(),0,.34,0,He/2),Ce(e)},puff:()=>{let e=we();return e.sph(.7,"#fff",0,.5,0),e.sph(.5,"#fff",.7,.36,.1),e.sph(.52,"#fff",-.68,.38,0),e.sph(.45,"#fff",.2,.5,.5),Ce(e)},salt:()=>{let e=we();for(let t=0;t<7;t++)e.add(new Ns(.34,0),t%2?"#ffffff":"#dff3ff",Math.cos(t*2.4)*.2*t**.7,.16+t%3*.08,Math.sin(t*2.4)*.2*t**.7,t,t*2,0,1,1.5,1);return Ce(e)},roller:()=>{let e=we();e.cap(.36,1.9,"#ff4a5e",0,0,0,0,0,He/2);for(let t=0;t<7;t++)for(let n=0;n<6;n++){let i=n*1.047+t%2*.5;e.cone(.13,.3,"#fff4f4",-1.02+t*.34,Math.cos(i)*.46,Math.sin(i)*.46,i,0,0,7)}return Ce(e,!0)},isle:()=>{let e=we();return e.lathe([[0,-1.2],[.3,-1],[.8,-.35],[1,-.06],[.98,.03],[0,.06]],"#ffffff",0,0,0,0,0,0,26),Ce(e,!0)}},pd={crown:()=>{let e=we();e.lathe([[.34,0],[.38,.3],[.33,.3],[.3,0]],"#ffc21f",0,0,0);for(let t=0;t<6;t++){let n=t*1.047;e.cone(.1,.24,"#ffc21f",Math.cos(n)*.35,.4,Math.sin(n)*.35,0,0,0,8),e.sph(.055,t%2?"#ff3f7a":"#4fd0ff",Math.cos(n)*.35,.54,Math.sin(n)*.35,1,1,1,8)}return Ce(e,!0)},party:()=>{let e=we();return e.add(new Ar(.3,.75,24,6),(t,n)=>Math.sin(n*22+t*6)>0?"#ff5fa2":"#ffe14a",0,.36,0),e.sph(.11,"#fff",0,.76,0),Ce(e,!0)},ears:()=>{let e=we();for(let t of[-1,1])e.cone(.24,.46,"#3a2f4a",t*.42,.06,.06,0,0,-t*.3,14),e.cone(.14,.3,"#ff9ec4",t*.42,.05,.16,.1,0,-t*.3,12);return Ce(e,!0)},horns:()=>{let e=we();for(let t of[-1,1])e.add(new Sn(.3,.09,8,12,1.5),"#fff0d0",t*.4,-.1,0,0,t>0?0:He,.2);return Ce(e,!0)},bow:()=>{let e=we();for(let t of[-1,1])e.cone(.25,.42,"#ff3f7a",t*.24,.16,0,0,0,t*He/2,14);return e.sph(.12,"#ff7ab0",0,.16,0),Ce(e,!0)},halo:()=>Ce(we().tor(.42,.06,"#ffe98a",0,.42,0,He/2-.15),!0),chef:()=>{let e=we();e.cyl(.3,.28,.3,"#ffffff",0,.12,0);for(let t=0;t<6;t++)e.sph(.2,"#ffffff",Math.cos(t*1.047)*.22,.38,Math.sin(t*1.047)*.22,1,1,1,10);return e.sph(.24,"#fff",0,.46,0),Ce(e,!0)},leaf:()=>{let e=we();return e.cyl(.035,.05,.3,"#4a9e3f",0,.12,0,0,0,.15),e.sph(.24,"#5ad84f",.22,.3,0,1.2,.25,.6,12),e.sph(.2,"#7fe86a",-.2,.28,0,1.2,.25,.6,12),Ce(e,!0)},prop:()=>{let e=we();return e.add(new qt(.4,24,8,0,He*2,0,He/2),(t,n,i)=>["#ff4a5e","#ffd52e","#2fa8ff","#4fd36a"][Math.floor((Math.atan2(i,t)+He)/(2*He)*3.999)],0,-.04,0),e.cyl(.03,.03,.18,"#888",0,.42,0),e.sph(.3,"#ffffff",0,.52,0,1.4,.1,.22,10),Ce(e,!0)},antenna:()=>{let e=we();for(let t of[-1,1])e.cyl(.025,.03,.45,"#7df0a0",t*.24,.2,0,0,0,-t*.35),e.sph(.1,"#ffe14a",t*.32,.44,0,1,1,1,10);return Ce(e,!0)}};var Ka=[{id:"sweet",name:"Sweet Street",small:["gumball","mint","macaron"],mid:["donut","cupcake","lolly","icecream"],big:["donut","cupcake","lolly","icecream","cake"],sky:["#7fd0ff","#ffe3f0"],floor:["#ffb9d9","#ffd9ea"],top:["#fff2dd","#ffe6c4"],rim:"#ff6fae",isle:"#ff9fcb",wrap:"#ff8fc6",foe:["#ffb300","#ff7a00"]},{id:"fruit",name:"Breakfast Bay",small:["berry","blueb","orange"],mid:["egg","banana","toast","pumpkin"],big:["orange","toast","pumpkin","pine","melon"],sky:["#4fb4ff","#e8f7c8"],floor:["#a6e07a","#c8f09a"],top:["#ffffff","#e6f3ff"],rim:"#3f9bff",isle:"#8fd860",wrap:"#7cc4ff",foe:["#ff6a8a","#e0245e"]},{id:"beach",name:"Sunny Shore",small:["shell","starfish","ball"],mid:["bucket","crab","ball","parasol"],big:["bucket","crab","parasol","boat","palm"],sky:["#2fa4ff","#c9f6ff"],floor:["#27c4d8","#6fe6e6"],top:["#ffe9b5","#ffdd98"],rim:"#ff7d5a",isle:"#ffe2a0",wrap:"#5fe0d8",foe:["#b47bff","#6a35e0"]},{id:"town",name:"Toy Town",small:["cone","hydrant","bin"],mid:["car","taxi","tree","bus"],big:["taxi","bus","tree","house","tower"],sky:["#5aa8ff","#fff0c9"],floor:["#7fd67a","#a4e692"],top:["#8b93b8","#7f87ac"],rim:"#ffd23f",isle:"#79cf74",wrap:"#ffd86a",foe:["#ff8a3a","#e0481a"]},{id:"space",name:"Star Road",small:["star","rock","orb"],mid:["ufo","sat","rocket","moon"],big:["ufo","rocket","moon","blue","planet"],sky:["#160a3e","#5a2fa8"],floor:["#2a1465","#43218f"],top:["#5b47b8","#5140a6"],rim:"#4ff0e0",isle:"#6d55c8",wrap:"#8ff5ff",foe:["#ff5fc8","#c01f94"],night:!0}],bn=[["Gulpy","#a4f53a","#1f9e3a",0],["Bubblegum","#ff9ed2","#e02d86",0,"bow"],["Blue Raz","#7fe0ff","#1f6fe8",0,"prop"],["Grape","#cf9bff","#6a22c8",0,"leaf"],["Honey","#ffd84a","#e07a00",0,"antenna"],["Melon","#ff7a86","#d61f3f",6,"leaf"],["Kitty","#ffe3ee","#e88ab4",0,"ears"],["Candy Cane","#ffffff","#f0304e",3,"party"],["Mint Swirl","#d8fff0","#19b58a",7],["Chef","#fff0c4","#e0a030",0,"chef"],["Lava","#ffd23f","#d41f00",4,"horns"],["Ice","#e8fbff","#5ab8f0",2],["Rainbow","#ff8ac0","#5a5aff",1],["Bumble","#ffd52e","#2a2230",3,"antenna"],["Angel","#ffffff","#a8c8ff",2,"halo"],["Galaxy","#8f6bff","#1a0a58",2],["Toxic","#e6ff3a","#4a8a00",7,"horns"],["Silver","#ffffff","#8a94a8",5,"party"],["Unicorn","#ffc8f0","#8ac8ff",7,"bow"],["Golden King","#fff0a0","#d08a00",5,"crown"]].map(([e,t,n,i,a])=>({name:e,a:t,b:n,p:i,hat:a}));var fl=[17,29.4,50.5,48,36,43,31,55,69,91,98,81,76,98,86,120,86,95,66,58,109,123,66,78,78,76,81,138,107,85,87,62,64,101,93,91,99,73,72,77,86,98,121,102,88,117,68,119,120,138,72,113,82,91,56,129,146,88,77,156,91,115,67,161,150,167,113,145,227,120,108,122,62,121,128,117,96,122,130,207,117,153,167,155,110,85,179,76,94,209,124,161,113,133,121,142,120,156,120,170,138,135,107,95,151,128,134,136,108,116,146,127,131,201,146,80,217,133,124,147,116,177,97,118,162,148,122,158,158,183,112,122,126,113,180,104,135,159,225,134,76,126,135,117,110,137,199,159,120,198,104,171,104,169,100,95,115,208,182,149],hd=[[10,20,30,40,50,60,70,80,90],[21,22,31,37,37,37,46,52,56],[19,34,44,53,56,71,106,120,120],[8.25,16,21,26,52,56,56,116,116],[9.02,15,33,34,48,67,115,120,120],[6.31,9.45,9.45,11,14,14,20,42,88],[9.45,15,22,25,28,44,110,120,120],[4.79,8.58,18,24,28,28,40,61,93],[5,6.82,13,13,19,36,48,59,91],[3.21,4.58,9.15,11,15,16,29,49,84],[2.88,4.11,9.55,10,24,34,51,62,96],[1.93,2.35,3.62,4.49,6.64,8.77,23,36,87],[2.34,3.59,4.81,4.91,7.39,13,30,38,87],[1.66,2.27,2.27,5.37,6.74,9.79,21,37,84],[2.14,2.89,2.89,2.89,13,22,29,35,78],[2.02,2.55,3.86,4.67,10,12,17,32,84],[1.47,2.1,3.28,3.37,7.68,16,34,38,50],[1.53,1.94,3.2,3.87,7.61,10,30,45,89],[1.12,1.39,1.69,3.23,4.69,5.85,12,25,85],[2.46,3.12,4.13,5.57,11,14,17,60,72],[1.33,1.77,3.68,4.27,6.87,13,30,37,93],[1.07,1.49,1.49,1.99,9.8,12,19,30,44],[1.44,1.73,1.73,7.53,10,17,37,68,92],[1.35,1.89,3.11,4.43,5.05,19,21,25,64],[1.79,2.28,4.63,4.63,5.5,11,25,42,43],[2.74,3.23,3.23,7.12,9.58,18,28,88,88],[1.21,2.25,3.14,5.86,8.56,8.56,15,40,40],[1.23,1.59,3.02,7.67,9.63,15,23,39,72],[1.34,1.45,3.25,5.81,8.85,17,30,56,73],[.76,1.15,2.38,3.55,3.61,6.98,9.38,22,46],[1.04,1.65,1.98,4.49,5.69,9.17,25,43,63],[1.02,1.77,2.9,5.31,9.1,10,11,29,75],[1.3,1.82,4.68,8.55,11,18,32,71,71],[.83,1,1.56,4.3,7.07,8.49,17,20,44],[1.6,2.29,2.39,2.53,3.47,7.27,18,31,72],[1.18,1.65,2.99,2.99,2.99,17,17,29,69],[1.14,1.38,2.29,4.05,5.22,12,25,33,43],[.84,1.1,1.99,4.51,10,17,17,29,71],[1.19,1.51,3.18,4.98,5.69,11,28,52,64],[.91,1.07,2.91,6.71,8.25,8.71,9.88,24,59],[1.42,1.97,2.9,5.33,7.42,16,33,87,87],[.92,1.17,1.59,3.11,3.89,9.89,20,30,66],[1.01,1.01,2.82,6.97,9.9,19,36,76,99],[1.04,1.4,2.17,5.58,6.9,12,12,24,66],[.99,1.17,2.99,6.65,10,17,38,49,54],[.86,1.19,1.2,1.44,4.36,10,11,28,73],[1.33,1.7,4.41,7.74,7.74,17,39,82,97],[.9,.91,.91,1.83,2.11,6.48,7.85,21,45],[.96,1.35,1.35,2.89,3.2,6.84,16,40,64],[.77,.91,2.01,8.54,12,15,18,51,98],[1.01,1.16,2.39,4.36,5.01,9.71,24,39,62],[.77,.81,2,3.1,5.3,7.71,11,24,51],[1.12,1.47,2.58,4.63,5.37,13,31,46,46],[1.22,1.22,2.87,3.66,4.16,6.54,8.11,14,57],[1,1.45,2.31,5.66,8.26,23,44,99,120],[.71,1.16,1.42,3.06,3.98,7.97,10,25,77],[.81,1.37,3.15,5.77,7.99,7.99,14,34,46],[.64,.84,1.02,2.96,3.72,10,28,34,80],[.97,1.39,2.48,5.33,5.33,8.97,28,37,104],[1.3,1.53,3.12,3.12,3.12,15,24,47,101],[.61,.68,1.38,1.38,1.66,3.68,9.77,14,68],[.55,1.02,1.6,2.25,2.83,5.53,7.62,27,83],[.64,.78,1.49,1.49,2.09,5.47,12,26,28],[.86,1.02,2.79,5.12,5.12,9.09,11,30,77],[.48,.53,.99,1.76,2.4,5.92,13,28,78],[.88,1.15,1.29,5.17,6.47,11,26,42,76],[.52,1.08,1.82,3.88,6.78,12,29,37,60],[.96,1.12,1.77,4.67,5.87,12,15,33,91],[.93,1.06,2.24,2.24,2.24,16,39,59,93],[.85,1.23,2.26,2.26,2.26,12,14,40,104],[.66,.89,1.84,2.01,2.68,8.93,23,52,120],[.81,1.04,2.82,6.67,9.17,12,12,27,45],[.55,.78,1.35,2.56,2.63,4.24,18,36,36],[.95,1.21,2.84,7.92,10,22,26,50,73],[.91,1.08,2.33,4.69,6.22,6.22,14,34,42],[.65,.82,2,3.45,5.13,9.8,11,22,84],[.57,.67,1.62,4.71,6.2,13,31,35,40],[.61,.8,1.58,3.01,3.29,7.86,9.52,21,54],[.89,1.36,2.86,4.93,4.95,11,27,49,61],[.57,.94,1.62,3.32,4.83,15,19,46,87],[.54,.79,1.75,1.78,4.13,5.9,16,29,41],[.86,1.26,1.57,2.75,7.78,13,13,39,96],[.58,.63,1.14,2.35,3.62,7.55,22,59,62],[.72,.95,2.01,2.32,3.21,5.59,8.06,17,46],[.65,.94,1.53,3.77,3.77,8.91,22,47,47],[.89,1.16,2.32,15,15,32,32,41,120],[.84,.94,2.42,2.8,5.61,15,42,77,85],[1.17,1.17,1.17,2.47,4.79,10,10,26,120],[.55,.83,1.36,1.82,3.31,5.01,17,22,34],[.45,.52,1.23,2.21,5.59,12,16,17,36],[.51,.59,.96,1.34,1.72,6.24,17,40,42],[.46,.46,.69,4.14,6.5,6.5,8.69,14,38],[.84,1.21,2.09,4.84,6.65,16,42,65,91],[.61,1.36,1.74,4.15,5.49,16,20,30,94],[.48,.69,1.24,1.47,7.42,13,35,53,73],[1.07,1.55,2.95,4.68,5.22,12,21,21,43],[.35,.85,1.06,2.08,3.14,7.76,20,21,71],[.72,1.13,1.14,1.22,2.79,6.44,7.45,43,95],[.42,.55,1.28,4.33,7.09,17,30,41,74],[.52,.74,1.35,1.97,4.15,10,11,15,39],[.42,.5,1.4,4.3,6.03,15,36,74,81],[.46,.61,1.89,3.72,5.37,6.13,10,19,67],[.35,.47,1.07,2.64,3.54,8.77,22,28,75],[.67,.67,1.96,4.47,7.98,11,12,26,120],[.4,.56,1.88,4.07,8.26,13,30,48,60],[.43,.61,1.19,1.6,2.46,6.82,8.93,13,38],[.56,.83,1.74,1.74,1.89,2.9,8.13,26,77],[.42,.61,1.6,2.97,4.56,13,19,29,82],[.44,.68,.98,2.12,3.29,10,25,34,34],[.24,.3,.57,.89,1.69,8.64,13,34,82],[.4,.45,1.21,3.57,4.88,9.57,22,44,44],[.24,.29,.57,1.22,2.04,5.07,6.25,28,81],[.53,.81,1.48,1.64,1.76,4.88,9.3,40,42],[.71,.9,2.74,3.86,4.17,12,16,16,32],[.58,.58,1.3,1.49,4.74,5.23,9.96,29,35],[.57,1.08,1.38,2.94,4.34,9.42,11,19,102],[.45,.55,1.56,3.84,4.57,8.22,21,51,92],[.34,.41,1.09,2.7,3.59,8.4,9.66,30,56],[.51,.74,2.21,5.33,7.4,7.4,17,36,76],[.34,.44,1.06,1.92,2.64,8.12,16,20,46],[.41,.51,1.33,2.62,4.19,12,27,43,70],[.42,.45,1.13,3.1,4.16,4.59,7.72,12,38],[.77,1.11,1.11,1.92,3.11,5.69,15,44,54],[.35,.42,1.02,2.9,3.67,8.61,9.18,25,71],[.7,1.11,3.7,8.93,14,14,29,71,81],[.4,.51,1.43,4.1,5.78,16,19,21,82],[.43,.54,.98,1.95,2.44,5.7,17,34,36],[.3,.34,2.39,3.97,9.18,9.44,15,28,60],[.44,.5,1.27,1.27,2.47,5.83,12,29,45],[.24,.3,.83,1.33,1.84,5.3,5.69,15,37],[.48,.65,.66,1.87,2.33,11,29,61,85],[.59,.64,1.83,4.47,9.19,9.19,12,26,58],[.41,.46,1.45,1.65,3.01,7.11,21,36,72],[.48,.8,1.48,3.5,7.22,8.07,12,23,120],[.51,.7,2.14,3.56,5.49,15,31,33,38],[.36,1.16,2.14,4.99,5.19,8.62,13,28,120],[.5,.71,1.63,4.67,5.52,12,25,32,37],[.58,1.04,1.5,3.05,5.35,16,18,35,76],[.23,.25,1.88,3.78,5.27,7.94,20,23,63],[.3,.36,.74,1.04,3.05,5.85,5.85,15,42],[.21,.22,1.25,1.3,1.57,3.26,12,24,118],[.27,.32,.56,1.47,2.11,5.98,6.37,12,47],[.25,.53,.92,2.06,3.36,7.4,12,33,45],[.36,.61,1.09,1.64,3.49,6.1,9.67,25,77],[.33,.49,.92,2.1,2.5,11,29,42,42],[.25,.33,.97,1.77,3.21,17,24,24,48],[.35,.73,1.24,3,4.52,17,33,65,67],[.18,.27,.68,1.51,2.54,5.98,8.13,24,55],[.29,.65,.89,6.63,6.63,11,32,50,65],[.34,.49,1.14,1.48,1.89,5.49,8.28,16,33],[.31,.44,1.07,2.91,3.16,9.85,27,49,120],[.23,.36,.39,1.19,1.58,4.79,6.32,20,81],[.24,.35,.77,3.17,3.6,7.04,25,41,56],[.22,.48,.69,1.85,2.31,8.24,11,18,73],[.74,.74,1.72,1.83,1.95,6.8,17,51,51],[.32,.48,1.42,2.52,2.67,6.14,9.34,17,65],[.21,.32,.73,1.42,2.21,5.9,14,33,56],[.34,.34,.45,1.27,1.84,4.64,7.05,17,70],[.33,.74,1.34,3.15,4.21,4.21,10,28,39],[.31,.62,1.49,2.9,3.28,8.58,12,26,62]],md=[0,0,6,7,2,7,2,1,2,4,0,4,3,6,2,0,7,2,4,5,1,4,2,4,7,1,7,3,5,6,2,2,7,0,2,7,0,5,2,5,4,4,5,1,0,3,3,7,3,0,2,7,0,1,2,0,1,4,1,2,1,5,2,3,4,5,6,4,4,7,3,6,5,0,6,4,1,1,6,4,3,3,0,0,1,3,1,1,2,0,1,2,3,2,3,2,2,2,1,3,0,0,2,0,2,1,2,0,2,1,1,3,1,3,2,1,2,3,2,0,1,1,0,2,1,2,3,2,2,2,2,1,1,1,2,2,0,2,3,1,3,2,0,2,0,3,2,2,3,3,0,2,2,0,2,0,1,2,1,2];var Oe=3.1,Xi=5,_g=e=>Ka[Math.floor(e/Xi)%Ka.length],vg=e=>12.5*(1+.21*(1-Math.exp(-e/14))+.1*re((e-30)/60)),xg=e=>5+20*(1-Math.exp(-e/11))+e*.32,Mg=e=>1+.62*(1-Math.exp(-e/13))+e*.004,Si=(e,t)=>.6+.145*Math.log2(Math.max(.7,e/t*1.25)),Sg=e=>1-Math.exp(-e/22),zr={foe:1,prick:2,salt:3,chase:4,ram:6,roll:8,hop:10,twin:12,thief:15,giant:17,mallet:20},Ya={duo:0,skinny:2,slide:3,guard:5,trio:7,swap:9,window:11,reds:13},Eg=e=>3.9+2.9*(1-Math.exp(-e/16))+e*.008;function gd(e,t,n){let i=_g(e),a=e<fl.length?e:80+e%80,r=qc(a+11+(n??md[a])*977),o=xg(a),h=Sg(a),u=re((a-30)/50),f=Mg(a),l=vg(a),g={n:e,wd:i,base:o,speed:l,hard:h,items:[],gates:[],haz:[],wraps:[],salts:[],gaps:[],giants:[],slow:[],tips:[],boss:null},x=v=>v[r()*v.length|0],p=(v,Z)=>v+r()*(Z-v),M=()=>r()<.5?-1:1,b=16,c=o,d=0,w=.014,U=r()*6,S=r()*6,E=r()*6,T=2.5+re(a/8)*3.5;g.cx=v=>{let Z=re(v/30);return Z*Z*(T*Math.sin(v*.021+U)+1.3*Math.sin(v*.05+S))},g.hy=v=>re(v/25)*(1.1*Math.sin(v*.045+E)+.5*Math.sin(v*.09+U));let s=(v,Z,H=0,ce=x(i.small))=>{let $=Math.max(1,Math.round(c*w));d+=$,g.items.push({k:"snack",m:ce,s:v,x:re(Z,-Oe+.5,Oe-.5),y:H,r:.3+Math.min(.14,Math.log2(c/o+1)*.03),g:$,a:r()*6})},A=(v,Z,H,ce=.1,$=x(i.mid))=>{H=Math.max(2,Math.round(H)),H<=c&&(d+=Math.max(1,Math.round(H*ce))),g.items.push({k:"mid",m:$,s:v,x:Z,y:0,r:Math.max(.5,Si(H,o)*.9),v:H,g:Math.max(1,Math.round(H*ce)),a:r()*6})},V=(v,Z,H=0,ce=1.7)=>{let $=x(i.small),at=p(.22,.4),Pe=r()*6;for(let Te=0;Te<Z;Te+=1.7)s(v+Te,H+ce*Math.sin(Te*at+Pe),0,$)},D=(v,Z,H,ce,$=x(i.small))=>{let at=Math.max(1,Math.round(Z/1.7));for(let Pe=0;Pe<=at;Pe++){let Te=Pe/at;s(v+Te*Z,nt(H,ce,Te*Te*(3-2*Te)),0,$)}},y=(v,Z,H={})=>{let ce={k:v,s:Z,x:0,...H,rad:H.v?Math.min(1.3,Si(H.v,o)):0,i:g.haz.length};return g.haz.push(ce),ce},N=v=>Math.max(2,Math.round(v)),L=(v=.74)=>{c+=d*v*f,d=0},k={line(){V(b,17),L(),b+=20},twin(){V(b,15,-1.7,.5),V(b+1,15,1.7,.5),L(.45),b+=19},mids(){let v=[.5,.8,1.6].sort(()=>r()-.5),Z=[-2,0,2].sort(()=>r()-.5);for(let H=0;H<3;H++)A(b+H*6+3,Z[H],c*v[H]),D(b+H*6+5.6,1.7,Z[(H+1)%3]*.8,Z[(H+1)%3]*.8);L(.85),b+=22},wrap(){let Z=r()<.4,H=Z?r()<.5?-Oe:0:-Oe,ce=Z?H+Oe:Oe;if(g.wraps.push({s0:b,s1:b+13,x0:H+.32,x1:ce-.32}),Z)V(b+2,9,H<0?1.6:-1.6,.4);else for(let $=0;$<4;$++)s(b+2+$*3,p(-2,2));L(),b+=17},jump(){g.gaps.push({s0:b+6,s1:b+13.5}),s(b+1,-1),s(b+1,1);let v=p(-1.4,1.4);for(let Z=0;Z<6;Z++){let H=Z/5;g.items.push({k:"coin",m:"coin",s:b+6+H*8.5,x:v*(1-H)+-v*H,y:.7+Math.sin(H*3.1)*1.5,r:.36,a:0})}L(),b+=21},magic(){g.items.push({k:"magic",m:"magic",s:b+2,x:x([-1.6,0,1.6]),y:.15,r:.7,a:0});for(let v=0;v<20;v++){let Z=b+8+v*1.9,H=v%2?1.65:-1.65;if(v%3)s(Z,p(-2.3,2.3));else if(a>1&&v&&v%6===0)y("foe",Z,{x:H,x0:H,v:N(c*p(1.3,2.2)),g:N(c*.1),amp:0,f:1,p:0,treat:1});else{let ce=c*p(.6,2.2);A(Z,H,ce,.05),ce>c&&(d+=ce*.05)}}d+=c*.15,L(.6),b+=52}},ee={foe(v){let Z=a>4&&!v?2:1,H=a>1||!v;for(let ce=0;ce<Z;ce++){let $=M(),at=b+11+ce*15.5,Pe=N(c*p(1.35,1.8)),Te=N(c*p(.45,.7)),R=(I,te,K)=>y("foe",at+K,{x:te,x0:te,v:I,g:N(I*.13),amp:p(.25,.45+h*.2),f:p(1,1.7+h*.8),p:r()*6}),m=r()<.5?0:6;R(Te,$*1.55,m),d+=Te*.13,H&&R(Pe,-$*1.55,6-m),D(b+2+ce*15.5,5,r()<.6?-$*1.4:$,r()<.6?-$*1.4:$)}L(.8),b+=9+Z*15.5},prick(v){if(v){y("prick",b+12,{x:0,x0:0}),D(b+3,14,0,2),D(b+9,5,-1.9,-1.9),L(),b+=21;return}let Z=h<.2?2:3,H=nt(13,12.2,h),ce=x([-1,0,1]);for(let $=0;$<Z;$++){let at=b+8+$*H,Pe=r();if(Pe<.45+h*.2)for(let Te of[-1,0,1])Te!==ce&&y("prick",at,{x:Te*2.05,x0:Te*2.05});else if(Pe<.75)y("prick",at,{x:0,x0:0,amp:p(1.1,1.6),f:p(.9,1.2+h*.9),p:r()*6});else{let Te=ce||M();y("prick",at,{x:-Te*1.1,x0:-Te*1.1}),y("prick",at+3,{x:-Te*1.5,x0:-Te*1.5})}D(at-3.4,5,ce*2,ce*2),ce=ce?x([0,-ce]):M()}L(.62),b+=8+Z*H},salt(){let v=M(),Z=nt(7,9,h);for(let H=0;H<2;H++){let ce=H?-v:v,$=b+3+H*(Z+6);g.salts.push({s0:$,s1:$+Z,x0:ce<0?-Oe:.3,x1:ce<0?-.3:Oe}),a>7&&r()<.6&&y("prick",$+Z*.5,{x:-ce*2.35,x0:-ce*2.35}),D($+1,Z-2,-ce*1.05,-ce*1.05)}L(.6),b+=Z*2+13},chase(v){let Z=h>.45&&r()<.5+u*.3&&!v?2:1;for(let H=0;H<Z;H++)y("chase",b+24+H*13,{v:N(c*p(1.7,2.2)),g:N(c*.2),c:v?1.9:nt(2.2,3.4,h)}),D(b+3+H*14,9,M()*1.7,M()*1.7);L(),b+=17+Z*14},ram(v){let Z=!v&&h>.4&&r()<.55+u*.3?2:1;for(let H=0;H<Z;H++)y("ram",b+34+H*8,{x:M()*1.2,wind:v?1.5:nt(1.2,.8,h)});V(b+2,19,0,1.6),L(.6),b+=34+(Z-1)*9},roll(v){let Z=v?1:a>14?3:2;for(let H=0;H<Z;H++)y("roll",b+8+H*14,{amp:1.75,f:v?1:p(1.1,1.45+h*.3),p:r()*6});for(let H=0;H<Z*4;H++)s(b+1+H*2.4,p(-2.3,2.3));L(.5),b+=Z*14+5},hop(v){let Z=!v&&h>.5&&r()<.6+u*.3?2:1;for(let H=0;H<Z;H++)y("hop",b+25+H*11,{x:M()*1.3,T:1.4});V(b+4,16+(Z-1)*9,0,1.3),L(.6),b+=31+(Z-1)*11},twin(v){let Z=!v&&h>.45&&r()<.6+u*.3?2:1;for(let H=0;H<Z;H++){let ce=v?0:r()<.4?1:0;y("twin",b+23+H*13,{m:ce?0:M()*1.12,open:ce}),D(b+4+H*14,10,M()*1.2,0)}L(.6),b+=30+(Z-1)*13},thief(){y("thief",b+28,{x:M()*2.2,c:nt(2.3,3.2,h)}),V(b+2,17,0,1.4),L(.6),b+=34},giant(){let v=M();y("giant",b+23,{x:v*1.4,x0:v*1.4,deep:a>25&&r()<.3?1:0}),D(b+4,14,v*1.2,-v*1.7),L(.6),b+=33},mallet(v){let Z=!v&&h>.62&&r()<.6+u*.3?2:1;for(let H=0;H<Z;H++)y("mallet",b+13+H*13,{w:M()*(v?1.25:p(1.4,1.6+h*.7)),p:r()*6});for(let H=0;H<Z*5;H++)s(b+2+H*2.4,p(1,2.2)*(H%2?1:-1));L(.45),b+=9+Z*13}},j=(v,Z)=>({op:"+",n:N(c*p(v,Z))}),z=(v,Z)=>({op:"-",n:N(c*p(v,Z))}),ne=v=>({op:"x",n:v}),Q=v=>({op:"/",n:v}),oe=(v,Z=c)=>v.op==="+"?v.n*f:v.op==="x"?Z*(v.n-1):v.op==="-"?-v.n:Z/v.n-Z,Fe=()=>o*2**(Eg(a)*Math.min(1,(g.gates.length+.55)/g.sets)),Be=()=>c<Fe(),lt=()=>re(Math.sqrt(Fe()/c),a<5?.85:.6,1.6),Y=a<5?.07:0,Se=()=>Be()!==r()<.12&&a>2?ne(2):j((.2+Y)*lt(),(.32+Y)*lt()),Ae=(v,Z)=>Be()!==r()<.15&&a>2?ne(2):j(v*lt(),Z*lt()),Ne=()=>a<1?z(.2,.3):r()<.5?z(.34,.48):Q(a>13&&r()<.3?3:2),xe=v=>v.map(Z=>[r(),Z]).sort((Z,H)=>Z[0]-H[0]).map(Z=>Z[1]),qe=(v,Z,H={})=>{let ce={s:b+12,kind:v,p:Z,e:c,i:g.gates.length,...H};return g.gates.push(ce),c+=Math.max(...Z.map($=>oe($)))*.93,c=Math.max(o*.8,c),b+=20,ce},Yt=(v,Z)=>{if(a<3||r()>Z)return;let H=Za(v,null,0),ce=v.p.map(Pe=>oe(Pe)),$=ce.indexOf(Math.min(...ce)),at=(H[$]+H[$+1])/2;D(v.s-9,5,at*.7,at),d=0},$e={duo(){Yt(qe("duo",xe([Se(),Ne()])),.4)},skinny(){let v=r()<.5;qe("skinny",v?[Se(),Ne()]:[Ne(),Se()],{cut:v?-Oe+2.1:Oe-2.1})},slide(){qe("slide",xe([Se(),Ne()]),{a:1.25,f:p(1,1.3+h*.5),ph:r()*6})},guard(){let v=M(),Z=v<0?[Ae(.4,.6),Ne()]:[Ne(),Ae(.4,.6)],H=b+13;b+=2,r()<.6?(y("prick",H-6,{x:v*1.65,x0:v*1.65}),h>.5&&y("prick",H-6,{x:v*2.6,x0:v*2.6})):g.salts.push({s0:H-6.5,s1:H-3,x0:v<0?-Oe:.25,x1:v<0?-.25:Oe}),qe("guard",Z)},trio(){let v=r()<.5?[ne(2),Be()?j(1.1,1.3):j(.25,.4),Ne()]:[j(.35,.48),j(.1,.16),Ne()];qe("trio",xe(a>24&&r()<.4?[v[0],Ne(),Ne()]:v),a>22&&r()<.5?{a:.5,f:p(.9,1.3),ph:r()*6}:{})},swap(){Yt(qe("swap",xe([Se(),Ne()]),{twice:a>24&&r()<.4?1:0}),.3)},window(){qe("window",[z(.3,.4),Ae(.35,.5),Q(2)],{a:1.7,f:p(.8,1.05+h*.5),ph:r()*6})},reds(){qe("reds",xe([r()<.6?z(.1,.18):z(.2,.26),r()<.5?Q(a>20?3:2):z(.5,.62)]))},treat(){let v=!Be();qe("treat",xe(v?[ne(2),j(.2,.35)]:[ne(2),j(1.7,2)]),{treat:1})}},it=[],St=Object.keys(zr).filter(v=>a>=zr[v]),Ye=St.filter(v=>a===zr[v])[0],Pt="",At="",Qt=v=>{if(!v){let Z=St.flatMap(H=>Array(H===Ye?6:a-zr[H]<4?3:2).fill(H));do v=x(Z);while(St.length>2&&(v===Pt||v===At&&v!==Ye))}At=Pt,Pt=v,it.push(["D",v])},Rt=()=>{let v;do v=x(["mids","wrap","line","twin",...a>1?["jump","jump"]:[]]);while(v===Pt);At=Pt,Pt=v,it.push(["F",v])},un="",Ft=0,Ot=()=>{let v=Object.keys(Ya).filter($=>a>=Ya[$]),Z=v.filter($=>a-Ya[$]<2&&$!=="duo"),H=v.find($=>a===Ya[$]&&$!=="duo"&&!it.some(at=>at[1]===$)),ce;if(H)ce=H;else if(a>2&&!Ft&&r()<.09)ce="treat",Ft=1;else do ce=x([...v,"duo",...Z,...Z]);while(ce===un&&v.length>1);un=ce,it.push(["P",ce])},Dt=v=>it.push(["F",v]);if(a===0)Dt("line"),Ot(),Dt("mids"),it.push(["D","foe"]),Ot(),Dt("wrap"),Dt("magic"),Ot(),Dt("line");else if(a===1)Dt("line"),Ot(),it.push(["D","foe"]),Dt("wrap"),Ot(),it.push(["D","foe"]),Dt("magic"),Dt("mids"),Ot();else{let v=a<3?3:a<22?4:5,Z=Math.round(v*(a%2?.75:.5));Dt("line");for(let H=0;H<v;H++)Qt(H===0&&Ye||H===1&&Ye?Ye:""),H===Z?Dt("magic"):H===(a<8?0:1)&&!(a>40&&r()<u)?Rt():Qt(),Ot();Qt()}g.sets=it.filter(v=>v[0]==="P").length;let an=!1;for(let[v,Z]of it){let H=b;if(v==="P")Ya[Z]===a&&!g.tips.some(ce=>ce.k===Z)&&g.tips.push({s:H-7,k:Z}),$e[Z]();else if(v==="F")k[Z]();else{let ce=!an&&Z===Ye&&a>0;ee[Z](ce),ce&&(an=!0,g.tips.push({s:H-6,k:Z}),g.slow.push({s0:H-6,s1:b-4,k:.74}))}}if(g.exp=c,b+=8,g.end=b,a<1&&g.tips.push({s:b-34,k:"door"}),g.tips.sort((v,Z)=>v.s-Z.s),g.goal=t??N(c*fl[a]/100*(1+(e-a)*.004)),g.pace=hd[a],g.items.sort((v,Z)=>v.s-Z.s),a%Xi===Xi-1)g.boss={s:b+20,v:Math.round(g.goal*2)};else for(let v=0;v<12;v++)g.giants.push({i:v,m:i.big[Math.min(i.big.length-1,Math.floor(v/12*i.big.length))],s:b+9+v*6.4,v:Math.max(2,Math.round(g.goal*.95*1.14**v)),r:1.15+v*.16,mult:1+v*.5});return g.len=b+(g.boss?30:100),g.plan=it.map(v=>v[1]),g}function Za(e,t,n){let i=e.p.length;if(e.kind==="slide")return[-Oe,e.a*Math.sin(n*e.f+e.ph),Oe];if(e.kind==="window"){let a=e.a*Math.sin(n*e.f+e.ph);return[-Oe,a-1.2,a+1.2,Oe]}if(e.kind==="skinny")return[-Oe,e.cut,Oe];if(i===3){let a=e.a?e.a*Math.sin(n*e.f+e.ph):0;return[-Oe,-Oe/3+a,Oe/3+a,Oe]}return[-Oe,0,Oe]}var _n=Math.PI,Ei=e=>()=>{let t=we();return e(t),Ce(t,!0)},Tg=(e,t,n,i,a,r="#2b1026",o=.5)=>{for(let h of[-1,1])e.sph(a,"#ffffff",h*t,n,i,1,1,1,12),e.sph(a*.56,"#1c1226",h*t*.9,n-a*.08,i+a*.62,1,1,1,10),e.sph(a*.18,"#ffffff",h*t*.9+a*.2,n+a*.2,i+a*1.08,1,1,1,6),o&&e.box(a*1.7,a*.44,a*.5,r,h*t,n+a*.92,i+a*.4,0,0,h*o,.04)},cl=(e,t,n,i)=>(a,r,o)=>Math.floor(i(a,r,o)*n+1e3)%2?e:t,bg={prick:Ei(e=>{e.sph(.52,"#4b1f86",0,.68,0,1,1,1,20);let t=46,n=new tt(0,1,0),i=new Bi,a=new ii;for(let r=0;r<t;r++){let o=1-2*(r+.5)/t,h=r*2.39996,u=Math.sqrt(1-o*o),f=new tt(Math.cos(h)*u,o,Math.sin(h)*u);f.z>.72&&f.y>-.25&&f.y<.62||.68+f.y*.8<.02||(a.setFromQuaternion(i.setFromUnitVectors(n,f)),e.cone(.125,.44,(l,g,x)=>Math.hypot(l,g-.68,x)>.74?"#ffd9e4":Math.hypot(l,g-.68,x)>.58?"#ff4470":"#8b2bbd",f.x*.66,.68+f.y*.66,f.z*.66,a.x,a.y,a.z,8))}Tg(e,.185,.78,.42,.165),e.tor(.1,.028,"#1c1226",0,.5,.5,.25,0,.35,2.4,12)}),frog:Ei(e=>{e.sph(.62,"#ff8126",0,.5,0,1.08,.8,.98,24),e.sph(.5,"#ffe9c2",0,.4,.2,.98,.78,.92,18);for(let t of[-1,1])e.sph(.25,"#ff8126",t*.34,.98,.16,1,1,1,14),e.sph(.19,"#ffffff",t*.35,1.02,.27,1,1,1,14),e.sph(.105,"#1c1226",t*.34,1.02,.39,1,1,1,10),e.sph(.035,"#ffffff",t*.34+.04,1.08,.48,1,1,1,6),e.sph(.05,"#d95a0a",t*.16,.72,.6,1,1,1,6),e.cap(.13,.34,"#e8650f",t*.66,.26,.16,.5,0,t*.7),e.sph(.17,"#ffb347",t*.8,.1,.34,1.2,.45,1.4,10),e.sph(.07,"#d95a0a",t*.4,.82,-.42,1.4,.5,1.4,6);e.tor(.27,.035,"#7a2408",0,.62,.53,.15,0,_n+.5,2.14,16),e.cyl(.36,.4,.1,"#ffd21f",0,.04,0)}),coil:Ei(e=>{let t=[];for(let n=0;n<=70;n++){let i=n/70;t.push(new tt(Math.cos(i*_n*7)*.3,i,Math.sin(i*_n*7)*.3))}e.add(new Is(new Ps(t),80,.055,6),"#dfe6f5"),e.cyl(.4,.44,.07,"#ffd21f",0,.035,0)}),pole:Ei(e=>{e.cyl(.52,.6,.16,"#ffd21f",0,.08,0,0,0,0,28),e.add(new Wn(.17,.17,1.3,20,24),cl("#ffffff","#2f9bff",3.2,(t,n,i)=>n+Math.atan2(i,t)/_n/2/1.6),0,.75,0),e.sph(.27,"#ff4a5e",0,1.5,0),e.cyl(.26,.26,.3,"#ffd21f",0,.8,0)}),hammer:Ei(e=>{e.add(new Wn(.1,.1,2,14,16),cl("#ffffff","#ff4a5e",2.2,t=>t),1.05,.8,0,0,0,_n/2);for(let t=-2;t<=2;t++)e.cyl(t%2?.4:.46,t%2?.4:.46,.2,t%2?"#ff8a98":"#ff3f55",2.25,.8,t*.17,_n/2,0,0,22);for(let t of[-1,1])e.cyl(.5,.5,.16,"#ffd21f",2.25,.8,t*.5,_n/2,0,0,26),e.cyl(.36,.36,.2,"#fff1a8",2.25,.8,t*.5,_n/2,0,0,22)}),post:Ei(e=>{e.cap(.12,2.55,"#ffffff",0,1.35,0),e.cyl(.26,.3,.14,"#ffffff",0,.07,0),e.sph(.19,"#ffd21f",0,2.86,0,1,1,1,14)}),arch:Ei(e=>{for(let n of[-1,1])e.add(new Wn(.3,.34,4.7,24,40),cl("#ffffff","#ff5f9e",1.15,(i,a,r)=>a+Math.atan2(r,i)/_n/2.3),n*(Oe+.32),2.2,0),e.sph(.44,"#ffd21f",n*(Oe+.32),4.75,0),e.star(.34,.16,.1,"#ffffff",n*(Oe+.32),4.75,.34);let t=22;for(let n=0;n<t;n++){let i=n/(t-1),a=_d(-Oe-.1,Oe+.1,i),r=4.35+Math.sin(i*_n)*.75;e.sph(.24,n%2?"#ffd21f":"#ff5f9e",a,r,0,1,1,1,12)}for(let n=1;n<10;n++){let i=n/10,a=_d(-Oe,Oe,i),r=3.98+Math.sin(i*_n)*.72;e.cone(.2,.42,["#2f9bff","#58d64a","#ff4a5e"][n%3],a,r-.1,.02,_n,0,0,3)}}),leaf:Ei(e=>{for(let t=0;t<5;t++){let n=2.1+Math.sin((t+.5)/5*_n*.5)*.5;e.box(.5,n,.2,"#ffffff",.34+t*.6,n/2+.06,0,0,0,0,.09)}for(let t of[.62,1.62])e.box(2.96,.24,.14,"#e6e6ee",1.56,t,.13,0,0,0,.06);e.sph(.17,"#ffd21f",2.72,1.12,.2,1,1,1,12)})},_d=(e,t,n)=>e+(t-e)*n,vd={...ud,...bg};var Ag=`uniform float t,wob;uniform vec3 lag;varying vec3 vN,vP,vO;
vec3 def(vec3 d){float w=sin(d.x*3.7+t*5.)*sin(d.y*4.3-t*4.2)+.6*sin(d.z*5.1+t*6.)*sin(d.x*4.-t*3.);vec3 p=d*(1.+w*wob);float b=smoothstep(.25,-1.,p.y);p.xz*=1.+b*.2;if(p.y<-.6)p.y=-.6+(p.y+.6)*.06;float h=max(0.,p.y+.6);p+=lag*h*h*.42;return p;}
void main(){vec3 d=normalize(position),a=normalize(cross(d,abs(d.y)<.9?vec3(0,1,0):vec3(1,0,0))),b=cross(d,a);vec3 p=def(d),n=normalize(cross(def(normalize(d+a*.05))-p,def(normalize(d+b*.05))-p));vO=d;vN=normalize(normalMatrix*n);vec4 mvPosition=modelViewMatrix*vec4(p,1.);vP=mvPosition.xyz;mvPosition.y-=mvPosition.z*mvPosition.z*${Wi};gl_Position=projectionMatrix*mvPosition;}`,Rg=`uniform vec3 A,B;uniform float t,back,pat,gold,flash,op;varying vec3 vN,vP,vO;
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
}`,wg=new qt(1,56,40),Cg=new qt(1,28,20),yg=new qt(1,16,12),Lg=new _i({roughness:.14}),Pg=new Ua({color:"#3a1230"}),xd=new _i({vertexColors:!0,roughness:.4}),Md=new Sn(.2,.03,8,18,2.2).rotateZ(Math.PI+.47),Dg=new Sn(.17,.034,8,18,2.2).rotateZ(.47).translate(0,-.2,0),Ti=Math.PI,Ug={},dl=new sn,Ng=["#ffffff","#ffffff","#1c1226","#1c1226","#ffffff","#ffffff","#5a1030","#ff6f8f"].map(e=>new ke(e)),Ig=(e,t="#2b1026")=>{for(let n of[-1,1])e.box(.36,.11,.12,t,n*.37,.99,.66,-.2,0,n*.42,.05)},Og={brows:()=>{let e=we();return Ig(e),Ce(e,!0)},ram:()=>{let e=we();for(let t of[-1,1])for(let n=0;n<17;n++){let i=n/16,a=1.9-i*5.1,r=.4-i*.13;e.sph(.185*(1-i*.72),n%3?"#fff2d8":"#e0b98a",t*(.66+i*.34),-.12+Math.sin(a)*r,.02-Math.cos(a)*r,1,1,1,9)}return Ce(e,!0)},cap:()=>{let e=we();for(let t=0;t<12;t++){let n=t/11;e.sph(.5*(1-n*.8),t%4<2?"#ff5f8f":"#ffffff",n*n*1.05,.02+Math.sin(n*2.3)*.62,0,1,.72,1,14)}return e.tor(.47,.12,"#ffffff",0,-.06,0,Ti/2),e.sph(.19,"#ffe98a",1.12,.34,0,1,1,1,12),Ce(e,!0)},thief:()=>{let e=we();e.tor(.6,.115,"#15131f",0,.74,0,Ti/2,0,0,Ti*2,30);for(let t of[-1,1])e.sph(.36,"#15131f",t*.35,.74,.4,1.08,.92,.72,16),e.cap(.07,.34,"#15131f",t*.16,.74,-.84,.9,t*.5,0),e.box(.34,.09,.1,"#15131f",t*.38,1.12,.52,-.2,0,t*.5,.04);e.sph(.62,"#d29a55",.66,1.12,-.74,1,1.05,.95,18),e.cyl(.12,.26,.28,"#b07a3c",.52,1.8,-.66,.2,0,.2,12),e.tor(.17,.065,"#ff4a5e",.55,1.68,-.68,Ti/2+.2);for(let t of[-1.34,-.14])e.star(.28,.13,.05,"#ffe14a",.7,1.12,t,0,t<-1?Ti:0,0);return Ce(e,!0)},ring:()=>{let e=we(),t=new Sn(1.02,.2,10,36);return e.add(t,(n,i,a)=>Math.floor((Math.atan2(a,n)+Ti)/(2*Ti)*7.999)%2?"#ffffff":"#ff3f55",0,-.12,0,Ti/2),Ce(e,!0)}},Sd=e=>Ug[e]||=(Og[e]??pd[e])(),bi=class{constructor(t,n,i=n){let a=this.u={t:{value:Math.random()*9},wob:{value:.025},lag:{value:Tn()},A:{value:new ke},B:{value:new ke},pat:{value:0},gold:{value:0},flash:{value:0},op:{value:1}},r=u=>{let f=new Nt(n?wg:Cg,new kt({transparent:!0,depthWrite:!u,side:u?tn:ui,uniforms:{...a,back:{value:u}},vertexShader:Ag,fragmentShader:Rg}));return f.renderOrder=u?2:4,f.frustumCulled=!1,f},o=this.g=new Gi;this.body=r(0),this.body.castShadow=!0,i&&(this.inner=r(1),o.add(this.inner)),o.add(this.body),this.face=new Gi,o.add(this.face);let h=this.dots=new gi(yg,Lg,8);h.frustumCulled=!1,h.renderOrder=4,Ng.forEach((u,f)=>h.setColorAt(f,u)),this.smile=new Nt(Md,Pg),this.smile.position.set(0,.24,1),this.smile.rotation.x=-.12,this.hat=new Nt(new jt,xd),this.hat.position.y=.97,this.gear=new Nt(new jt,xd),this.hat.castShadow=this.gear.castShadow=!0,this.face.add(h,this.smile,this.hat,this.gear),this.r=1,this.sq=0,this.sv=0,this.lag=Tn(),this.lv=Tn(),this.open=0,this.openT=0,this.blink=2,this.look=Tn(0,0,1),this.lookT=Tn(0,0,1),this.wob=0,this.fl=0,this.mood="",t.add(o)}skin(t){return this.u.A.value.set(t.a),this.u.B.value.set(t.b),this.u.pat.value=t.p||0,this.hat.visible=!!t.hat,t.hat&&(this.hat.geometry=Sd(t.hat)),this.gear.visible=!!t.gear,t.gear&&(this.gear.geometry=Sd(t.gear)),this.mood="",this}punch(t){this.sv+=t,this.wob=Math.min(.09,this.wob+Math.abs(t)*.012)}dot(t,n,i,a,r,o=r,h=r){dl.makeScale(r,o,h),dl.setPosition(n,i,a),this.dots.setMatrixAt(t,dl)}step(t,n=0,i=0){this.sv+=(-this.sq*210-this.sv*9)*t,this.sq=Math.min(.6,Math.max(-.5,this.sq+this.sv*t));for(let[c,d]of[["x",n],["z",i]])this.lv[c]+=((d-this.lag[c])*130-this.lv[c]*9)*t,this.lag[c]+=this.lv[c]*t;let a=this.lag,r=this.u;r.lag.value.set(a.x,0,a.z),this.wob+=(.022-this.wob)*(1-Math.exp(-t*3)),r.wob.value=this.wob,r.t.value+=t,this.fl=Math.max(0,this.fl-t*4),r.flash.value=this.fl;let o=1+this.sq,h=1/Math.sqrt(o);this.g.scale.set(this.r*h,this.r*o,this.r*h),this.open+=(this.openT-this.open)*(1-Math.exp(-t*16));let u=this.open,f=this.mood,l=f==="sleep",g=f==="dizzy",x=f==="wide"||f==="worry"?1.22:1;this.smile.visible=u<=.06;let p=f==="worry"||f==="dizzy"||f==="angry"?Dg:Md;this.smile.geometry!==p&&(this.smile.geometry=p),this.smile.position.x=a.x*.22,u>.06?(this.dot(6,a.x*.22,.2,.95+a.z*.2,.2+u*.2,.05+u*.36,.12),this.dot(7,a.x*.22,.2-u*.2,1.03+a.z*.2,.13+u*.08,.04+u*.1,.06)):(this.dot(6,0,0,0,0),this.dot(7,0,0,0,0)),this.blink-=t,this.blink<-.12&&(this.blink=1.5+Math.random()*3);let M=this.blink<0&&!g?.12:1;this.look.lerp(this.lookT,1-Math.exp(-t*9));let b=this.look;for(let c=0;c<2;c++){let d=c?1:-1,w=d*.36+a.x*.74,U=.74+Math.abs(this.sq)*.1,S=.48+a.z*.74;if(l){this.dot(c,0,0,0,0),this.dot(c+4,0,0,0,0),this.dot(c+2,w,U-.04,S+.22,.21,.035,.07);continue}let E=g?Math.cos(r.t.value*13+c*2)*.7:b.x,T=g?Math.sin(r.t.value*13+c*2)*.7:b.y,s=g?.75:b.z;this.dot(c,w,U,S,.25*x,.25*x*M,.25*x),this.dot(c+2,w+E*.125*x,U+T*.125*M,S+s*.125*x,.145,.145*M,.145),this.dot(c+4,w+E*.24+.05,U+(T*.24+.07)*M,S+s*.24*x,.045)}this.dots.instanceMatrix.needsUpdate=!0,this.hat.position.set(a.x*1.08,.95,a.z*1.08),this.hat.rotation.set(-a.z*.9,0,-a.x*.9),this.gear.position.set(a.x*.74,Math.abs(this.sq)*.08,a.z*.74)}place(t,n,i,a){this.g.position.set(t,n+.62*this.g.scale.y,i),this.g.rotation.y=a}};var Ed=1.25,oS=1/60,Td={mid:.22,foe:.45,prick:.45,chase:.46,ram:.46,roll:.45,hop:.45,twin:.45,thief:.24,giant:.47,mallet:.45},Yn=.62,Fg=1.45,pa=2.25,ul=(e,t)=>e.p+t*e.w,Bg=(e,t,n=1)=>e.op==="+"?t+Math.round(e.n*n):e.op==="x"?t*e.n:e.op==="-"?Math.max(0,t-e.n):Math.floor(t/e.n),Wr=class e{constructor(t,{start:n=5,gain:i=1,say:a=null,lite:r=!1,tries:o=0}={}){Object.assign(this,{L:t,gain:i,say:a,lite:r,goal:Math.max(2,Math.round(t.goal*kg(o))),mode:"run",s:0,x:0,tx:0,y:0,vy:0,vx:0,air:!1,v:n,peak:n,top:n,r:Si(n,t.base),speed:4,clock:0,coins:0,magic:0,combo:0,comboT:0,safe:0,streak:0,hits:0,near:0,dodged:0,shield:Xr(o),burn:0,i0:0,why:"",lastHit:"",mouth:0}),this.eaten=new Uint8Array(t.items.length),this.bonk=new Float32Array(t.items.length),this.hz=t.haz.map(h=>({st:0,t:0,s:h.s,x:h.x,x2:0,y:0,to:0,gap:9,hit:0,past:0,warn:-1,lag:0})),this.gs=t.gates.map(()=>({done:0,sw:0,t:0,pick:-1}));for(let h=0;h<t.haz.length;h++){let u=t.haz[h],f=this.hz[h];u.k==="twin"&&(f.x=u.open?u.m-Yn:-2.45,f.x2=u.open?u.m+Yn:2.45)}}clone(){let t=Object.create(e.prototype);return Object.assign(t,this),t.say=null,t.eaten=this.eaten.slice(),t.bonk=this.bonk.slice(),t.hz=this.hz.map(n=>({...n})),t.gs=this.gs.map(n=>({...n})),t}tell(t,n,i){this.say?.(t,n,i)}get cr(){return Math.min(1,.28+.62*this.r)}get lim(){return Oe-Math.min(this.r,1.3)*.62}get health(){return re(this.v/Math.max(1,this.peak))}grow(t){return t=Math.max(1,Math.round(t*this.gain)),this.v+=t,this.peak=Math.max(this.peak,this.v),this.top=Math.max(this.top,this.v),t}pace(){let t=this.L.pace,n=re(this.s/this.L.end)*10,i=Math.min(9,Math.floor(n)),a=i?t[i-1]:t[0]*.7,r=i>8?100:t[i];return this.v/Math.max(1,this.goal*a*(r/a)**(n-i)/100)}look(t=""){if(this.v>=this.goal)return"ok";let n=this.pace(),i=re(this.s/this.L.end),a=nt(.95,1.15,i),r=nt(.42,.75,i);return n>a*(t==="good"?.82:1)?"good":n>r*(t==="low"?1.1:.85)?"mid":"low"}small(){return this.v<Math.max(2,this.peak*.14)}die(t){this.mode==="run"&&(this.mode="dead",this.why=t,this.tell("dead",t))}hit(t,n,i=Td[t]){if(this.safe>0||this.magic>0||this.guard(n))return 0;let a=Math.max(1,Math.round(this.peak*i*(this.L.n<2?.55:1)));return this.v=Math.max(0,this.v-a),this.safe=Ed,this.hits++,this.streak=0,this.combo=0,this.speed=t==="mid"?-3:-4.5,this.lastHit=t,this.tell("hit",{kind:t,h:n,d:a}),this.small()&&this.die(t),a}guard(t){return this.shield<1?!1:(this.shield--,this.safe=Ed,this.speed=Math.min(this.speed,4),this.tell("shield",t),!0)}dodge(t,n){this.streak++,this.dodged++,n.gap<.32&&(this.near++,this.coins+=2,this.tell("near",{h:t,g:this.grow(this.v*.04)})),this.streak%5===0&&(this.coins+=5,this.tell("streak",{n:this.streak,g:this.grow(this.v*.1)}))}yum(){this.combo++,this.comboT=1.3}eta(t){return(t-this.s)/Math.max(6,this.L.speed*(this.magic>0?1.22:1))}step(t){if(this.mode!=="run")return;let n=this.L;this.clock+=t;let i=n.speed*(this.magic>0?1.22:1);for(let p of n.slow)this.s>p.s0&&this.s<p.s1&&(i*=p.k);this.speed+=(i-this.speed)*bt(t,4),this.s+=this.speed*t;let a=this.s,r=this.lim;this.tx=re(this.tx,-r,r);let o=this.x;this.x+=(this.tx-this.x)*bt(t,13),this.vx=(this.x-o)/t;let h=this.x;for(let p of n.gaps)!this.air&&a>p.s0-.4&&a<p.s0+1.2&&(this.air=!0,this.vy=9.6,this.tell("jump"));this.air&&(this.vy-=22*t,this.y+=this.vy*t,this.y<=0&&!n.gaps.some(p=>a>p.s0&&a<p.s1)&&(this.y=0,this.air=!1,this.vy=0,this.tell("land"))),this.magic=Math.max(0,this.magic-t),this.safe=Math.max(0,this.safe-t),(this.comboT-=t)<0&&(this.combo=0),this.r+=(Math.max(.4,Math.min(1.55,Si(this.v,n.base)*(.74+.26*this.health)))-this.r)*bt(t,9);let u=this.r,f=this.y,l=this.magic>0;this.mouth=0;let g=n.items,x=g.length;for(;this.i0<x&&g[this.i0].s<a-3;)this.i0++;for(let p=this.i0;p<x;p++){let M=g[p];if(M.s>a+6)break;if(this.eaten[p])continue;let b=M.s-a,c=M.x-h;if(M.k!=="mid"||l){let d=(u*.92+M.r*.5+.14)*(l?2.2:1);if(Math.abs(M.y-f)<u*1.5+.7&&b*b+c*c<d*d)if(this.eaten[p]=1,M.k==="coin")this.coins+=3,this.tell("coin",M);else if(M.k==="magic")this.magic=4.4,this.tell("magic",M);else{let w=this.grow(M.g);this.yum(),this.tell("eat",M,w)}else b>0&&b<d+2&&Math.abs(c)<d+.6&&(this.mouth=1)}else if(!this.air){let d=u*.74+M.r*.6;if(b*b*.8+c*c<d*d){if(this.v>=M.v){this.eaten[p]=1;let w=this.grow(M.g);this.yum(),this.tell("eat",M,w)}else if(this.bonk[p]<this.clock&&(this.bonk[p]=this.clock+.9,this.tell("bonk",M),this.hit("mid",M)&&(this.tx=re(h+(h>=M.x?1.2:-1.2),-r,r)),this.mode!=="run"))return}}}for(let p=0;p<n.gates.length;p++){let M=n.gates[p],b=this.gs[p];if(!(b.done||M.s>a+60)){if(M.kind==="swap"){let c=this.eta(M.s);!b.sw&&c<(M.twice?3.1:2.5)?(b.sw=.001,this.tell("swap",M)):b.sw&&(b.sw=Math.min(M.twice?2:1,b.sw+t*1.9))}if(a>M.s){b.done=1;let c=Za(M,b,this.clock),d=0;for(;d<M.p.length-1&&h>c[d+1];)d++;let w=this.panels(M,b),U=w[d],S=this.v,E=w.map(s=>Bg(s,S,this.gain)),T=Math.max(...E)<S&&E[d]===Math.max(...E);if(b.pick=d,this.v=E[d],this.peak=Math.max(this.peak,this.v),this.top=Math.max(this.top,this.v),this.v<S&&!T&&(this.streak=0,this.hits++,this.safe=Math.max(this.safe,.7),this.lastHit="panel"),this.tell("panel",{g:M,q:U,k:d,smart:T,bad:this.v<S,d:this.v-S,v0:S}),this.small())return this.die("panel")}}}if(this.burn=0,!this.air&&!l){for(let p of n.salts)if(a>p.s0&&a<p.s1&&h>p.x0-this.cr*.2&&h<p.x1+this.cr*.2&&(this.v-=Math.max(1.5,this.peak*.42)*t,this.burn=1,p.i||(this.lastHit="salt"),this.streak=0,this.small()))return this.v=Math.max(0,this.v),this.die("salt")}this.dangers(t),this.mode==="run"&&this.s>=n.end&&(this.v=Math.floor(this.v),this.v>=this.goal?(this.mode="end",this.tell("end",!0)):(this.mode="dead",this.why="door",this.tell("dead","door")))}panels(t,n){return t.kind==="swap"&&Math.round(n.sw)%2===1?[t.p[1],t.p[0]]:t.p}dangers(t){let n=this.L,i=this.s,a=this.x,r=this.clock,o=this.cr*.87,h=this.magic>0;for(let u=0;u<n.haz.length;u++){let f=n.haz[u],l=this.hz[u];if(l.st===9||f.s>i+66)continue;if(l.st===8){l.t+=t,l.t>1.2&&(l.st=9);continue}if(l.s<i-9){l.st=9;continue}let g=this.eta(l.s);l.t+=t;let x=.6,p=9,M=0;switch(f.k){case"foe":l.s-i<26&&!f.treat&&(l.s-=t*1.4),l.x=re(f.x0+Math.sin(r*f.f+f.p)*f.amp,-Oe+.6,Oe-.6),M=f.v,x=f.rad*.7;break;case"prick":f.amp&&(l.x=re(f.x0+Math.sin(r*f.f+f.p)*f.amp,-2.5,2.5)),x=.56;break;case"chase":if(M=f.v,x=Math.min(1.05,f.rad)*.74,g<2.3){l.st||(l.st=1,l.t=0,l.warn=r,this.tell("warn",f,l));let c=this.v>=f.v||h,d=c?-Math.sign(a-l.x||1):re((a-l.x)*2.4,-1,1);g>.26&&(l.lag+=(d*f.c*(c?.5:1)-l.lag)*bt(t,7),l.x=re(l.x+l.lag*t,-2.35,2.35)),g>0&&(l.s-=t*2)}break;case"ram":x=.72,l.st===0&&l.s-i<35&&(l.st=1,l.t=0,l.to=re(a,-2.1,2.1),l.warn=r,this.tell("warn",f,l)),l.st===1&&(l.x+=(l.to-l.x)*bt(t,9),l.t>f.wind&&(l.st=2,l.t=0,this.tell("charge",f,l))),l.st===2&&(l.s-=t*nt(6,16,re(l.t*3)));break;case"roll":l.x=Math.sin(r*f.f+f.p)*f.amp,x=.4;{let c=Math.max(0,Math.abs(a-l.x)-.95);p=Math.hypot(l.s-i,c)-x-o}break;case"hop":if(x=.58,l.st===0&&g<2*f.T+.42)l.st=1,l.t=0,l.x2=l.x,l.to=re(l.x+re(a-l.x,-2.6,2.6),-2.2,2.2),this.tell("hop",f,l);else if(l.st===1||l.st===3){let c=l.t/f.T;c>=1?(l.x=l.to,l.y=0,l.st++,l.t=0,this.tell("thud",f,l)):(l.x=nt(l.x2,l.to,c),l.y=3.3*4*c*(1-c))}else l.st===2&&g<f.T+.06&&(l.st=3,l.t=0,l.x2=l.x,l.to=re(l.x+re(a-l.x,-3.2,3.2),-2.2,2.2),l.warn=r,this.tell("hop",f,l));l.y>1.25+this.r*.3&&(p=5);break;case"twin":x=Yn*.82,l.st===0&&g<2.5&&(l.st=1,l.t=0,l.warn=r,this.tell("warn",f,l));{let c=f.open?f.m-Yn:-2.45,d=f.open?f.m+Yn:2.45,w=f.open?-2.3:f.m-Yn,U=f.open?2.3:f.m+Yn,S=re((1.75-g)/1.35),E=S*S*(3-2*S);l.st===1&&(E>.98&&!l.lag&&(l.lag=1,this.tell("clap",f,l)),l.x=nt(c,w,Math.max(E,l.to)),l.x2=nt(d,U,Math.max(E,l.to)),l.to=Math.max(l.to,E))}p=Math.min(Math.hypot(l.s-i,l.x-a),Math.hypot(l.s-i,l.x2-a))-x-o;break;case"thief":if(x=.5,l.st===0&&g<2.3&&(l.st=1,l.t=0,l.warn=r,this.tell("warn",f,l)),l.st===1&&l.t>.55&&(g>.4&&(l.lag+=(re((a-l.x)*3,-1,1)*f.c-l.lag)*bt(t,8),l.x=re(l.x+l.lag*t,-2.4,2.4)),g>0&&(l.s-=t*3)),l.st===2){if(l.s+=t*n.speed*(l.t<1.15?1.42:.84),l.x+=(Math.sin(l.t*2.1+f.i)*1.9-l.x)*bt(t,4),l.t>1.15&&!this.air&&Math.hypot(l.s-i,l.x-a)<.75+this.r*.9){let c=Math.round(l.to*1.5/this.gain);l.st=8,l.t=0,this.yum(),this.tell("caught",f,this.grow(c));continue}(l.t>7||l.s>n.end-4)&&(l.st=9,this.tell("away",f,l));continue}break;case"giant":if(x=Fg*.86,l.st===0&&g<2.25&&!f.deep&&(l.st=1,l.t=0,l.warn=r,this.tell("warn",f,l)),l.st===1){let c=re((l.t-.55)/.85),d=c*c*(3-2*c);l.x=nt(f.x0,-f.x0,d),l.y=Math.abs(Math.sin(d*9.4))*.35,c>=1&&(l.st=2,l.y=0,this.tell("stomp",f,l))}break;case"mallet":{let c=ul(f,r),d=Math.cos(c),w=Math.sin(c),U=a,S=i-l.s,E=re(U*d+S*w,0,pa),T=Math.hypot(U-d*E,S-w*E)-.1,s=Math.hypot(U-d*pa,S-w*pa)-.5;p=Math.min(T,s,Math.hypot(U,S)-.3)-o}break}p===9&&(p=Math.hypot(l.s-i,l.x-a)-x-o),f.k==="hop"&&l.y>1.25+this.r*.3&&(p=5),this.air&&(p=9),h&&(p-=.7);let b=M&&this.v>=M;if(!l.hit&&!l.past&&p<0){if(h||b){if(h&&/prick|roll|hop|mallet/.test(f.k))l.st=8,l.t=0,l.hit=1,this.tell("bounce",f,l);else{l.st=8,l.t=0,l.hit=1;let c=this.grow(f.g||this.v*.08);this.yum(),this.tell("gulp",f,c)}continue}if(this.safe<=0){if(l.hit=1,f.k==="thief"&&this.guard(f))l.past=1;else if(f.k==="thief"){let c=Math.max(1,Math.round(this.v*Td.thief));if(this.v-=c,this.safe=.8,this.streak=0,this.hits++,this.lastHit="thief",l.st=2,l.t=0,l.to=c,this.tell("steal",f,c),this.small())return this.die("thief")}else if(this.hit(f.k,f),this.mode!=="run")return}else l.gap=9,l.hit=1}!l.hit&&!b&&p<l.gap&&(l.gap=p),!l.past&&l.s<i-1.3&&(l.past=1,!l.hit&&!b&&!h&&!f.treat&&!this.air&&this.dodge(f,l))}}},Gg=(e,t)=>{let n=0;for(;n<e.giants.length&&t>=e.giants[n].v;)n++;return n},bd=(e,t)=>e.boss?re(Math.round((1.8+1.7*t/e.boss.v)*2)/2,2.5,7):e.giants[Gg(e,t)-1]?.mult??1,Ad=(e,t,n,i)=>Math.round((9+e.n*1.4+t.coins*.8+(t.hits?0:8+e.n*.8))*n**.8*i),Rd=(e,t,n)=>Math.max(3,Math.round((5+e.n*1.1+t.coins*.8)*(.35+.65*re(t.s/e.end))*n)),wd=(e,t)=>Math.round([40,45,60][e]*1.42**t/5)*5,pl=e=>5+e[0]*3,Cd=e=>1+e[1]*.07,hl=e=>1+e[2]*.2,Xr=e=>Math.min(4,e),kg=e=>e<1?1:Math.max(.25,.74**e);var qi=Math.PI,vn=Tn(),ja=Tn(),dS=new ke,yd="#a8ff7a",Vg="#ff8a94",Ld=`mvPosition.y-=mvPosition.z*mvPosition.z*${Wi};`,$i={chase:{a:"#ff5872",b:"#a00a30",hat:"horns",gear:"brows"},ram:{a:"#ff8a4a",b:"#9c1408",hat:"ram",gear:"brows"},twin:{a:"#fff06a",b:"#f09a00",gear:"ring",hat:"party"},thief:{a:"#7d8cff",b:"#23206e",gear:"thief"},giant:{a:"#9fdcff",b:"#2660d0",hat:"cap"}},$r=class{constructor(t){Object.assign(this,t),this.pool=[],this.F=[],this.signs=[],this.zz=0;let n=this.N=40,i=new Xn(2,2).rotateX(-qi/2);this.cell=new br(new Float32Array(n),1),this.al=new br(new Float32Array(n),1),i.setAttribute("cell",this.cell),i.setAttribute("al",this.al),this.mu={t:{value:0}},this.marks=new gi(i,new kt({transparent:!0,depthWrite:!1,uniforms:this.mu,vertexShader:`attribute float cell,al;varying vec2 p,z;varying float c,a;void main(){p=vec2(position.x,-position.z);c=cell;a=al;z=vec2(length(instanceMatrix[0].xyz),length(instanceMatrix[2].xyz));vec4 mvPosition=modelViewMatrix*instanceMatrix*vec4(position,1.);${Ld}gl_Position=projectionMatrix*mvPosition;}`,fragmentShader:`uniform float t;varying vec2 p,z;varying float c,a;
float B(vec2 q,vec2 s,float r){vec2 d=abs(q)-s+r;return length(max(d,0.))+min(max(d.x,d.y),0.)-r;}
void main(){vec2 q=p*z;float d=length(p),k=0.;vec3 C=vec3(1.,.16,.25);
if(c<.5){float w=.04+.03*sin(t*16.);k=.3*step(d,.97)+smoothstep(.03,.0,abs(d-.9)-.06)*.95+smoothstep(.03,.0,abs(d-.48-w)-.045)*.8+smoothstep(.16,.12,d)*.9;}
else if(c<1.5){float b=B(q,z,.35);if(b>0.)discard;float s=step(.5,fract((q.x+q.y)*.9-t*.9));k=.42+.36*s;float w=smoothstep(-.14,-.1,b);k=mix(k,.98,w);C=mix(C,vec3(1.),w*.85);}
else if(c<2.5){float s=fract(q.x*.9-abs(q.y)*.9/z.y*.6-t*2.2);k=step(.5,s)*smoothstep(1.,.75,abs(p.x))*step(abs(p.y),.9);C=vec3(1.,1.,1.);}
else if(c<3.5){float g=atan(p.y,p.x)*3.8197;k=smoothstep(.02,.0,abs(d-.96)-.018)*step(.4,fract(g+t*.7))*.9+.07*step(d,.96);C=vec3(1.,.95,.98);}
else{k=.42*smoothstep(1.,.2,d);C=vec3(.1,.04,.16);}
if(k*a<.01)discard;gl_FragColor=vec4(C,min(1.,k*a));
#include <colorspace_fragment>
}`}),n),this.marks.frustumCulled=!1,this.marks.renderOrder=1,this.scene.add(this.marks),this.lanes=[0,1,2].map(()=>{let r=new jt,o=[];r.setAttribute("position",new pn(new Float32Array(180),3)),r.setAttribute("q",new pn(new Float32Array(120),2));for(let f=0;f<29;f++)o.push(f*2,f*2+1,f*2+2,f*2+1,f*2+3,f*2+2);r.setIndex(o);let h={t:this.mu.t,a:{value:0},l:{value:1}},u=new Nt(r,new kt({transparent:!0,depthWrite:!1,side:Zt,uniforms:h,vertexShader:`attribute vec2 q;varying vec2 v;void main(){v=q;vec4 mvPosition=modelViewMatrix*vec4(position,1.);${Ld}gl_Position=projectionMatrix*mvPosition;}`,fragmentShader:`uniform float t,a,l;varying vec2 v;void main(){float s=step(.5,fract(v.y*.32+abs(v.x)*.45+t*1.9)),e=smoothstep(.84,.88,abs(v.x));float k=mix(.3+.34*s,1.,e)*a*smoothstep(0.,3.,v.y)*smoothstep(0.,2.,l-v.y);gl_FragColor=vec4(mix(vec3(1.,.13,.2),vec3(1.,.95,.95),e*.0+s*.12),k);
#include <colorspace_fragment>
}`}));return u.frustumCulled=!1,u.visible=!1,u.renderOrder=1,u.n=30,u.u=h,this.scene.add(u),u})}setup(t,n){for(let i of this.F)this.free(i);for(let i of this.signs)this.drop(i.m);this.signs=[],this.L=t,this.P=n,this.F=t.haz.map(i=>({h:i,b:null,b2:null,tag:null,bang:null,bt:0,end:"",et:0,up:0,zt:ft(0,1),px:0}));for(let i of this.lanes)i.visible=!1}ready(){if(this.pool.length>=7)return!0;let t=this.take($i[["foe","ram","twin","twin","thief","giant","chase"][this.pool.length]]||{a:"#fff",b:"#fff"});return t.g.visible=!1,!1}drop(t){this.scene.remove(t),t.material.dispose()}take(t,n=2.1){let i=this.pool.find(a=>!a.g.visible);return i||(i=new bi(this.scene,!1),this.pool.push(i)),i.u.op.value=n,i.g.visible=!0,i.openT=i.open=i.sq=i.sv=0,i.lag.set(0,0,0),i.look.set(0,0,1),i.u.gold.value=0,i.skin(t)}free(t){for(let n of["b","b2"])t[n]&&(t[n].g.visible=!1,t[n]=null);for(let n of["tag","bang"])t[n]&&(this.drop(t[n]),t[n]=null)}mark(t,n,i,a,r,o=1,h=.06,u=0){if(this.mn>=this.N||o<.02)return;let f=this.L;this.at(n,i,h,vn);let l=Math.atan(f.hy(n+.5)-f.hy(n-.5));qr.makeRotationFromEuler(zg.set(l,this.head(n)+u,0,"YXZ")),qr.scale(ja.set(a,1,r)),qr.setPosition(vn),this.marks.setMatrixAt(this.mn,qr),this.cell.array[this.mn]=t,this.al.array[this.mn++]=o}lane(t,n,i,a,r,o){let h=this.L,u=t.geometry.attributes.position.array,f=t.geometry.attributes.q.array,l=t.n;for(let g=0;g<l;g++){let x=g/(l-1),p=nt(n,i,x),M=h.cx(p)+a,b=h.hy(p)+.07;u.set([M-r,b,-p,M+r,b,-p],g*6),f.set([-1,x*(i-n),1,x*(i-n)],g*4)}t.geometry.attributes.position.needsUpdate=t.geometry.attributes.q.needsUpdate=!0,t.u.a.value=o,t.u.l.value=i-n,t.visible=o>.01}bang(t){let n=this.F[t];n.bt=1.15,n.bang||=this.sprite("!",1.25,{pill:"#ff2f4f",line:0,fill:"#ffffff",px:96}),this.scene.add(n.bang)}end(t,n){let i=this.F[t];i.end=n,i.et=0,i.sp=ft(-1,1)}tagOf(t,n,i=.85){return t.tag||(t.tag=this.sprite(n,i,{pill:"#ffffff",line:0,fill:"#2b1238"}),this.scene.add(t.tag)),t.tag}dust(t,n,i="#ffffff",a=1){let r=this.at(t,n,.15,vn);for(let o=0;o<a;o++)this.fx.add(r.x+ft(-.5,.5),r.y+ft(0,.2),r.z+ft(-.3,.3),ft(-1,1),ft(.6,2),ft(-1,1),i,ft(.3,.6),.5,1)}step(t,n){let{L:i,P:a}=this,r=a.s,o=r+74;this.mn=0,this.mu.t.value=n;let h=0;for(let u of this.lanes)u.visible=!1;for(let u=0;u<this.F.length;u++){let f=this.F[u],l=f.h,g=a.hz[u];if(l.s>o&&g.s>o)continue;if(g.st===9||g.s<r-8){this.free(f);continue}f.up=Math.min(1,f.up+t*2.6);let x=f.up*f.up*(3-2*f.up),p=g.x,M=g.s,b=0,c=0,d=t>0?(g.x-f.px)/t:0;f.px=g.x;let w=g.s-r<9&&g.s>r-.5&&!g.hit,U=g.st===8?0:re(l.k==="giant"?(r-g.s-.8)/1.6:(r-g.s-1.2)/1.9);if(U>=1){this.free(f);continue}if(x*=1-U*U,g.st===8){if(f.et+=t,f.end==="fly"){let y=f.et;b=9*y-12*y*y+.2,M+=y*14,p+=f.sp*9*y,c=y*14,x*=re(1.5-y*1.3)}else{let y=re(1-f.et*6);M=nt(r,M,y),p=nt(a.x,p,y),x*=y}if(x<=.01){this.free(f);continue}}this.at(M,p,b,vn);let S=this.head(M),E=vn.x,T=vn.y,s=vn.z,A=2,V=(y,N,L=0,k=0,ee=0,j=E,z=T,ne=s)=>{y.r=N*x,y.step(t,L,k),y.place(j,z,ne,S+ee)},D=y=>re((a.x-y)*.3,-.6,.6);switch(l.k){case"foe":case"chase":{let y=l.k==="chase";f.b||=this.take(y?$i.chase:{a:i.wd.foe[0],b:i.wd.foe[1],hat:u*7%3?"":"antenna"});let N=f.b,L=y?Math.min(1.15,l.rad*1.06):l.rad,k=a.v>=l.v||a.magic>0;N.mood=k?"worry":y?"angry":"",N.lookT.set(D(p),.05,1).normalize(),N.openT=g.hit?re(1-(f.et+=t)*2):w&&!k?.45+.4*Math.sin(n*14):0,N.sv+=Math.sin(n*(y?13:9)+u)*(y&&g.st?15:9)*t,V(N,L,y?re(d*.09,-.4,.4):0,0,re((a.x-p)*.1,-.4,.4)),y&&g.st&&Math.abs(d)>1&&Math.random()<.25&&this.dust(M,p-Math.sign(d)*.7),A=L*2.05+.5;let ee=this.tagOf(f,xt(l.v));ee.position.set(E,T+A,s),ee.material.color.set(k?yd:Vg),ee.visible=g.st!==8&&!g.hit,A+=.75;break}case"ram":{f.b||=this.take($i.ram);let y=f.b;if(y.mood="angry",y.lookT.set(D(p),0,1).normalize(),g.st===1){let N=re(g.t/l.wind);if(y.sv+=(-26*N+Math.sin(n*44)*30)*t,y.openT=0,Math.random()<.5)for(let L of[-1,1])this.fx.add(E+L*.5,T+.5,s+.9,L*ft(1,2.4),ft(.2,1),ft(1,2.6),"#ffffff",ft(.2,.42),.45,-1);Math.random()<.35&&this.dust(M-.3,p,"#ffffff")}else g.st===2?(y.openT=.9,y.sv+=Math.sin(n*24)*22*t,Math.random()<.8&&this.dust(M+.9,p,"#ffffff",2)):y.sv+=Math.sin(n*5+u)*7*t;V(y,1,0,g.st===2?.35:g.st===1?-.22:0,g.st?0:D(p)),g.st>=1&&g.st<3&&g.s>r-2&&h<3&&this.lane(this.lanes[h++],Math.max(r-5,g.s-36),g.s-.4,g.to,.98,(g.st===1?re(g.t*5)*(.8+.2*Math.sin(n*18)):.85)*re((g.s-r+2)/6)),A=2.9;break}case"twin":{f.b||=this.take($i.twin),f.b2||=this.take($i.twin);for(let[y,N,L]of[[f.b,g.x,1],[f.b2,g.x2,-1]]){let k=g.st===8?p:N;this.at(M,k,b,ja);let ee=y.vx0===void 0?0:re((k-y.vx0)/Math.max(t,.001),-8,8);y.vx0=k,y.lookT.set(L*.75,.05,.7).normalize(),y.sv+=Math.sin(n*10+L)*9*t,V(y,.8,re(ee*.1,-.4,.4),0,0,ja.x,ja.y,ja.z),y.openT=g.lag?0:w?.5:0}if(g.st===1){let y=re(g.t*4)*re((g.s-r+1)/4),N=M;if(l.open)for(let L of[-1,1])this.mark(1,N,L*2.3,.8,.95,y),g.lag||this.mark(2,N,L*1.2,.7,.55,y,.08,L<0?qi:0);else if(this.mark(1,N,l.m,Yn+.8,.95,y),!g.lag)for(let L of[-1,1]){let k=L*2.9,ee=l.m+L*(Yn+.8),j=Math.abs(k-ee)/2;j>.25&&this.mark(2,N,(k+ee)/2,j,.55,y,.08,L>0?qi:0)}}vn.set(E,T,s),f.cx=(g.x+g.x2)/2;break}case"hop":{let y=g.st===1||g.st===3?g.t/l.T:-1,N=g.y+b,L=y<0?g.t<.3&&g.st?.16+.5*Math.abs(Math.sin(g.t*10)):.3+.05*Math.sin(n*5+u):nt(.95,.4,re(y*1.6)),k=y<0?1:1+.16*Math.cos(y*qi*2);this.put("coil",E,T+N,s,x,S,0,0,void 0,L*x,x),this.put("frog",E,T+N+L*x,s,x/Math.sqrt(k),S+c+D(p)*.6,0,y<0?0:re((g.x2-g.to)*.06,-.2,.2),void 0,x*k,x/Math.sqrt(k)),y>=0&&(this.mark(4,M,p,.75-g.y*.1,.75-g.y*.1,.9,.05),this.mark(0,M,g.to,.95+.1*(1-y),.95+.1*(1-y),re(y*7),.07)),A=2.3+g.y;break}case"thief":{f.b||=this.take($i.thief);let y=f.b,N=g.st===2;if(y.mood=N||g.st===1&&g.t<.6?"wide":"",y.lookT.set(N?0:D(p),0,1).normalize(),y.sv+=Math.sin(n*(N?26:g.st?20:7))*(g.st?20:8)*t,y.openT=g.st===1&&g.t<.55?.6:N?.35:0,f.ry=(f.ry??0)+((N?qi:0)-(f.ry??0))*bt(t,9),V(y,.78*(N?1.1:1),re(d*.07,-.35,.35)*(N?-1:1),N?-.12:.1,f.ry),g.st&&Math.random()<.5&&this.dust(M+(N?-.5:.5),p),N){f.loot||(f.loot=1,f.tag&&(this.drop(f.tag),f.tag=null));let L=this.tagOf(f,"+"+xt(Math.round(g.to*1.5)),.95);L.position.set(E,T+2+.12*Math.sin(n*9),s),L.material.color.set(yd),L.visible=!0}else f.tag&&(f.tag.visible=g.st!==8);A=2;break}case"giant":{f.b||=this.take($i.giant);let y=f.b,N=g.st>=1&&!(g.st===8&&!g.t);if(y.mood=N?g.st===1?"wide":"":"sleep",y.lookT.set(g.st===1?-Math.sign(l.x0)*.7:0,0,.8).normalize(),y.openT=N?g.st===1&&g.t<.5?1:.2:.12+.12*Math.sin(n*2),y.sv+=Math.sin(n*2+u)*(N?3:5)*t,V(y,1.72,re(d*.05,-.3,.3),0,0,E,T+g.y*x,s),!N&&(f.zt-=t)<0&&g.s-r<60){f.zt=.75;let L=this.sprite("Z",.7,{line:"#2b1238"});L.position.set(E+.6,T+3.1,s+.6),this.scene.add(L),this.signs.push({m:L,t:0,x:ft(-.2,.7)})}if(g.st===1){let L=re(g.t*5);this.mark(1,M,-l.x0,1.62,1.35,L),g.t<1.2&&this.mark(2,M-1.9,0,1.5,.6,L,.08,l.x0>0?qi:0),g.t>.55&&g.t<1.5&&Math.random()<.6&&this.dust(M,p,"#ffffff",2)}A=4;break}case"prick":this.put("prick",E,T+.02+Math.abs(Math.sin(n*4+u))*.06,s,x*(1.12+.04*Math.sin(n*7+u)),S+c+D(p)*.7,c,re(-d*.1,-.25,.25));break;case"roll":this.at(M,p,.52+b,vn),this.put("roller",vn.x,vn.y,vn.z,.98*x,S+c,n*6),vn.set(E,T,s);break;case"mallet":{let y=ul(l,a.clock);this.put("pole",E,T,s,x,S),this.put("hammer",E,T+b,s,x,y+S+c),this.mark(3,M,p,pa+.55,pa+.55,x*.9,.05),this.mark(4,M,p,.8,.8,.7,.045);for(let N of[1,1.7,2.25])this.mark(4,M+Math.sin(y)*N,p+Math.cos(y)*N,.3+(N>2?.35:0),.3+(N>2?.35:0),.55*x,.05);break}}if(f.bang){f.bt-=t;let y=re((1.15-f.bt)*7),N=f.bt<.2?re(f.bt*5):1;f.bang.visible=f.bt>0&&g.st!==8,f.bang.scale.set(1.25*f.bang.asp*y*N,1.25*(y+.25*Math.sin(y*qi))*N,1),this.at(M,l.k==="twin"?f.cx:p,A+.55+Math.abs(Math.sin(n*10))*.16,f.bang.position),f.bt<=0&&(this.drop(f.bang),f.bang=null)}}for(let u=this.signs.length-1;u>=0;u--){let f=this.signs[u];f.t+=t,f.m.position.y+=t*1.1,f.m.position.x+=t*f.x,f.m.material.opacity=re(f.t*4)*re((1.8-f.t)*2),f.t>1.8&&(this.drop(f.m),this.signs.splice(u,1))}this.marks.count=this.mn,this.marks.visible=this.mn>0,this.marks.instanceMatrix.needsUpdate=this.cell.needsUpdate=this.al.needsUpdate=!0}},qr=new sn,zg=new ii;var Wg="http://www.w3.org/2000/svg",Xg=e=>Math.round(re(e,0,255)).toString(16).padStart(2,"0"),gl=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)),Kt=(e,t,n)=>{let i=gl(e),a=gl(t);return"#"+i.map((r,o)=>Xg(nt(r,a[o],n))).join("")},Pd=e=>{let[t,n,i]=gl(e).map(a=>(a/=255)<=.04?a/12.92:((a+.055)/1.055)**2.4);return .2126*t+.7152*n+.0722*i},ml=(e,t)=>{let n=Pd(e),i=Pd(t);return(Math.max(n,i)+.05)/(Math.min(n,i)+.05)},Fn="#d6f7ae";function Dd(e,t,n){let i=document.documentElement.style,a=(f,l)=>i.setProperty("--"+f,l),r=Kt(t,"#140720",.72),o=Kt(t,"#140720",.5);for(Fn=Kt(Kt(e,t,.14),"#ffffff",.42);ml(Kt(Fn,"#201040",.16),r)<7;)Fn=Kt(Fn,"#ffffff",.1),r=Kt(r,"#0c0414",.2);for(;ml(Kt(Fn,"#201040",.16),o)<4.8;)o=Kt(o,"#0c0414",.15);let h=Kt(n,"#1a0616",.84),u=n;for(;ml(u,h)<6;)u=Kt(u,"#ffffff",.08);a("a",e),a("b",t),a("ink",r),a("sub",o),a("j",Fn),a("jc",Kt(Fn,"#ffffff",.35)+"f2"),a("jd",Fn+"e2"),a("jb",Kt(e,t,.55)+"a0"),a("w",u),a("w1",Kt(u,"#ffffff",.5)),a("w2",Kt(u,Kt(n,"#3a0030",.5),.42)),a("wi",h);for(let f of Yr)f.paint()}var Yr=[],Zr=class{constructor(t){this.o=t,this.el=t.querySelector(".card");let n=this.s=document.createElementNS(Wg,"svg"),i="j"+Yr.length;n.setAttribute("class","jl"),n.innerHTML=`<defs><linearGradient id="${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0"/><stop offset=".55"/><stop offset="1"/></linearGradient><clipPath id="${i}c"><path/></clipPath></defs><path fill="url(#${i})"/><g clip-path="url(#${i}c)"><path fill="none" stroke-width="26" opacity=".3"/><path fill="none" stroke-width="11" opacity=".32"/></g><path fill="none" stroke="#fff" stroke-width="3" opacity=".9"/><path fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".85"/><g fill="#ffffff50" stroke="#fff" stroke-width="1.5" stroke-opacity=".75"></g>`,this.el.prepend(n),this.p=[...n.querySelectorAll("path")],this.g=n.querySelector("g:last-of-type"),this.q=0,this.v=0,this.t=Math.random()*9,this.on=!1;let a=t.querySelector(".bu");for(let r=0;r<15;r++){let o=document.createElement("i"),h=12+r*37%52;o.style.cssText=`width:${h}px;height:${h}px;left:${r*61%100}%;animation-duration:${4+r*29%40/10}s;animation-delay:-${r*17%70/10}s`,a.append(o)}Yr.push(this),this.paint()}paint(){let t=this.s.querySelectorAll("stop"),n=getComputedStyle(document.documentElement),i=n.getPropertyValue("--b").trim(),a=n.getPropertyValue("--a").trim();[[Kt(Fn,"#ffffff",.45),.9],[Fn,.86],[Kt(Fn,a,.3),.84]].forEach(([r,o],h)=>{t[h].setAttribute("stop-color",r),t[h].setAttribute("stop-opacity",o)}),this.p[2].setAttribute("stroke",i),this.p[3].setAttribute("stroke",i)}push(t){this.v+=t}step(t){if(!this.o.classList.contains("on")){this.on=!1;return}this.on||(this.on=!0,this.q=-.9,this.v=5,this.w=0),this.t+=t,this.v+=(-this.q*120-this.v*6)*t,this.q=re(this.q+this.v*t,-1.4,1.4);let i=this.el.clientWidth,a=this.el.clientHeight;if(!i)return;let r=this.t,o=this.q,h=Math.min(42,a*.24),u=-5-Math.sin(r*1.7)*2.5+o*11,f=4+Math.sin(r*1.5+2)*2+o*7,l=-3-Math.sin(r*1.9+1)*2+o*8,g=3+Math.sin(r*2.1)*2-o*8,x=Math.min(30,a*.08),p=c=>c.toFixed(1),M=c=>a+f*4*(c/i)*(1-c/i),b=`M${p(h)} 0Q${p(i/2)} ${p(u*2)} ${p(i-h)} 0Q${p(i)} 0 ${p(i)} ${p(h)}Q${p(i+g*2)} ${p(a/2)} ${p(i)} ${p(a-h)}Q${p(i)} ${p(a)} ${p(i-h)} ${p(M(i-h))}`;[[.86,13,.55],[.73,21,1],[.6,11,.35],[.33,14,.6],[.2,23,.85],[.1,10,.3]].forEach(([c,d,w],U)=>{let S=i*c,E=Math.max(d*.6,x*w*(1+.16*Math.sin(r*1.6+U*1.9)+o*.7)+d*.55),T=M(S);d*=Math.min(1,x/26+.25),b+=`L${p(S+d)} ${p(M(Math.min(i,S+d)))}C${p(S+d*.55)} ${p(T+1)} ${p(S+d*.6)} ${p(T+E*.35)} ${p(S+d*.52)} ${p(T+E)}A${p(d*.52)} ${p(d*.56)} 0 0 1 ${p(S-d*.52)} ${p(T+E)}C${p(S-d*.6)} ${p(T+E*.35)} ${p(S-d*.55)} ${p(T+1)} ${p(S-d)} ${p(M(Math.max(0,S-d)))}`}),b+=`L${p(h)} ${p(M(h))}Q0 ${p(a)} 0 ${p(a-h)}Q${p(l*2)} ${p(a/2)} 0 ${p(h)}Q0 0 ${p(h)} 0Z`;for(let c=0;c<5;c++)this.p[c].setAttribute("d",b);this.p[5].setAttribute("d",`M12 ${p(h*.9)}Q14 13 ${p(h*.95)} ${p(11+u*.2)}M${p(h*1.45)} ${p(10+u*.5)}h${p(Math.max(4,i*.1))}`),this.w!==i+a&&(this.w=i+a,this.g.innerHTML=[[.965,.3,5],[.945,.36,3],[.972,.62,4],[.03,.55,4],[.045,.62,6],[.025,.8,3]].map(([c,d,w])=>`<circle cx="${p(i*c)}" cy="${p(a*d)}" r="${w}"/>`).join(""))}},Ud=e=>{for(let t of Yr)t.step(e)},qg={ok:["#7be24a","#3fae22"],good:["#8be858","#48b52a"],mid:["#ffd24a","#ee9d00"],low:["#ff7f86","#d62a45"]},Kr="M17 27C7 31 5 40 5 50V92Q5 113 27 113H73Q95 113 95 92V50C95 40 93 31 83 27Z",$g=0,ha=class{constructor(t,{label:n=!0,img:i=!1}={}){let a="g"+$g++;this.box=t,t.innerHTML=`<svg class="jar" viewBox="0 0 100 117"><defs><clipPath id="${a}"><path d="${Kr}"/></clipPath>${i?`<clipPath id="${a}i"><rect x="0" width="100" height="120"/></clipPath>`:""}</defs><path d="${Kr}" fill="#ffffff70" stroke="#0004" stroke-width="7"/><path d="${Kr}" fill="#ffffff40"/>${i?'<image x="12" y="30" width="76" height="80" style="filter:brightness(0);opacity:.28"/>':""}<g clip-path="url(#${a})"><path class="lq"/><path class="lt" fill="#ffffff70"/></g>${i?`<g clip-path="url(#${a}i)"><image x="12" y="30" width="76" height="80"/></g>`:'<g class="fc"><g fill="#fff" stroke="#0005"><circle cx="37" r="9.5"/><circle cx="63" r="9.5"/></g><g fill="#1c1226"><circle class="pu" cx="38" r="4.6"/><circle class="pu" cx="64" r="4.6"/></g><path class="mo" fill="none" stroke="#1c1226" stroke-width="3.4" stroke-linecap="round"/></g>'}<path d="${Kr}" fill="none" stroke="#fff" stroke-width="4"/>${i?"":'<path d="M8 42H92" stroke="#fff" stroke-width="5"/><path d="M8 42H92" stroke="#2a1230" stroke-width="2.4" stroke-dasharray="7 5"/>'}<path d="M15 47V86" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".85"/><rect x="14" y="7" width="72" height="19" rx="7" style="fill:var(--w)" stroke="#fff" stroke-width="3"/><path d="M25 10V23M35 10V23M45 10V23M55 10V23M65 10V23M75 10V23" style="stroke:var(--w2)" stroke-width="3"/>${n?'<g><rect x="9" y="83" width="82" height="27" rx="9" fill="#fffdf2" stroke-width="3" class="lb"/><path class="ic"/><text x="59" y="104.5" text-anchor="middle" font-size="22" fill="#241028"></text></g>':""}</svg>`;let r=this.svg=t.firstChild,o=h=>r.querySelector(h);this.lq=o(".lq"),this.lt=o(".lt"),this.fc=o(".fc"),this.mo=o(".mo"),this.pu=r.querySelectorAll(".pu"),this.txt=o("text"),this.lb=o(".lb"),this.ic=o(".ic"),this.cut=r.querySelector(`#${a}i rect`),this.im=r.querySelectorAll("image"),this.f=0,this.fT=0,this.fv=0,this.m="",this.mood("low"),i&&this.paint("#8fdcff","#3a9fe0")}paint(t,n){this.lq.setAttribute("fill",t),this.ca=n,this.lq.setAttribute("stroke",n)}mood(t){if(t===this.m)return;let n=this.m;if(this.m=t,this.paint(...qg[t]),this.lb?.setAttribute("stroke",{ok:"#2f9a16",good:"#2f9a16",mid:"#c67a00",low:"#c81c3c"}[t]),this.ic){let i=t==="ok";this.ic.setAttribute("d",i?"M16 97l6 6 10-12":"M16 106V92a7 4 0 0114 0v14z"),this.ic.setAttribute("fill",i?"none":"#7a4a1c"),this.ic.setAttribute("stroke",i?"#1e7a0c":"none"),this.ic.setAttribute("stroke-width",5)}this.box.classList.remove("jig","yes"),n&&(this.box.offsetWidth,this.box.classList.add(t==="ok"?"yes":"jig"))}number(t){this.txt&&this.t!==t&&(this.t=t,this.txt.textContent=t,this.txt.setAttribute("font-size",t.length>5?17:t.length>4?19:22))}step(t,n){this.fv+=((this.fT-this.f)*90-this.fv*9)*t,this.f+=this.fv*t;let i=this.im.length?113-83*re(this.f,0,1.05):86-44*re(this.f,0,1.12),a=2+Math.min(5,Math.abs(this.fv)*3),r=(l,g)=>a*Math.sin(n*4.5+l*.075+g),o="M0 120";for(let l=0;l<=100;l+=20)o+=`L${l} ${(i+r(l,0)).toFixed(1)}`;if(this.lq.setAttribute("d",o+"L100 120Z"),this.lt.setAttribute("d",`M0 ${(i+r(0,0)).toFixed(1)}`+[20,40,60,80,100].map(l=>`L${l} ${(i+r(l,0)).toFixed(1)}`).join("")+[100,80,60,40,20,0].map(l=>`L${l} ${(i+6+r(l,.5)).toFixed(1)}`).join("")+"Z"),this.cut){this.cut.setAttribute("y",i);return}let h=this.m,u=Math.min(60,i+3);this.fc.setAttribute("transform",`translate(0 ${u.toFixed(1)})`);let f=n%3.1<.12?.15:1;for(let l of this.pu)l.setAttribute("cy",(h==="low"?2:-1.5)+(1-f)*2);this.mo.setAttribute("d",h==="low"?"M43 16Q50 9 57 16":h==="mid"?"M43 13H57":"M41 10Q50 19 59 10")}picture(t){for(let n of this.im)n.setAttribute("href",t)}},Kg=["#c4145f","#a8480a","#1f7a12","#0b62b8","#7c2cc0"],Yg=["#ff7db8","#ffd23a","#8bea52","#6fd3ff","#c79bff"],Qa=(e,t,n)=>{let i=0;e.setAttribute("aria-label",t),e.innerHTML=t.split(" ").map(a=>`<span style="white-space:nowrap">${[...a].map(r=>`<b class="gl" style="--c:${(n?Yg:Kg)[i%5]};animation-delay:${n?"-"+(i*.13).toFixed(2):(i*.035).toFixed(2)}s">${i++,r}</b>`).join("")}</span>`).join(" ")},Nd=()=>{let e=n=>`<text x="210" y="142" text-anchor="middle" font-size="158" font-family="Lilita One" ${n}>Gulpy</text>`,t=[[72,143,20,19],[172,141,13,30],[236,184,15,18],[334,178,19,14]].map(([n,i,a,r])=>`M${n-a/2-7} ${i-9}Q${n-a/2} ${i-6} ${n-a/2} ${i+r*.4}V${i+r}a${a/2} ${a/2} 0 0 0 ${a} 0V${i+r*.4}Q${n+a/2} ${i-6} ${n+a/2+7} ${i-9}Z`).join("");return`<svg viewBox="0 0 420 214"><defs><linearGradient id="lg1" x1="0" y1="0" x2="0" y2="1"><stop offset=".1" style="stop-color:color-mix(in srgb,var(--a) 72%,#fff)"/><stop offset=".6" style="stop-color:var(--a)"/><stop offset="1" style="stop-color:color-mix(in srgb,var(--a) 62%,var(--b))"/></linearGradient><clipPath id="lg2">${e("")}</clipPath></defs><g stroke-linejoin="round"><g style="fill:var(--ink);stroke:var(--ink)" stroke-width="30">${e("")}<path d="${t}" stroke-width="24"/></g><g fill="#fff" stroke="#fff" stroke-width="13">${e("")}<path d="${t}" stroke-width="7"/></g><g fill="url(#lg1)">${e("")}</g><path d="${t}" style="fill:color-mix(in srgb,var(--a) 74%,var(--b))"/><g clip-path="url(#lg2)"><path d="M0 0H420V82Q360 64 300 84T180 82T60 84T0 76Z" fill="#fff" opacity=".38"/></g></g></svg>`},Id=()=>'<svg viewBox="0 0 60 70"><path d="M10 17C5 20 4 25 4 30V55Q4 67 16 67H44Q56 67 56 55V30C56 25 55 20 50 17Z" fill="#ffffffc0" stroke="#fff" stroke-width="3.5"/><path d="M9 61C9 44 15 31 30 31S51 44 51 61Q51 64 47 64H13Q9 64 9 61Z" style="fill:var(--a);stroke:var(--ink)" stroke-width="2.4"/><g fill="#fff" style="stroke:var(--ink)" stroke-width="1.6"><circle cx="23" cy="43" r="5.4"/><circle cx="37" cy="43" r="5.4"/></g><g style="fill:var(--ink)"><circle cx="24" cy="44" r="2.6"/><circle cx="38" cy="44" r="2.6"/></g><path d="M24 53q6 5 12 0" fill="none" style="stroke:var(--ink)" stroke-width="2.6" stroke-linecap="round"/><path d="M11 24V50" stroke="#fff" stroke-width="3.5" stroke-linecap="round" opacity=".9"/><rect x="8" y="4" width="44" height="13" rx="5" style="fill:var(--w)" stroke="#fff" stroke-width="2.5"/><path d="M16 6.5V14.500M23 6.500V14.500M30 6.500V14.500M37 6.500V14.500M44 6.500V14.500" style="stroke:var(--w2)" stroke-width="2.300"/></svg>',Lt={t:9,p:0,side:1};function hn(e,t,n,i=1){if(Lt.t<.5&&i<Lt.p)return;Lt.t=0,Lt.p=i,Lt.side=0;let a=J("say");a.firstChild.textContent=e||"",a.lastChild.textContent=t||"",a.firstChild.hidden=!e,a.lastChild.hidden=!t,a.style.setProperty("--sc",n),a.style.setProperty("--sl",{"#ff8a9a":"#5c0618","#b6ff5a":"#11420a","#ffe14a":"#5a2c00","#9fe8ff":"#083a5c"}[n]||"#241028"),Lt.w=a.offsetWidth,Lt.h=a.offsetHeight}function Od(e,t,n,i,a,r,o=0){let h=J("say");if(Lt.t+=e,Lt.t>.95||!r){Lt.t<9&&(h.style.opacity=0),Lt.t=9;return}Lt.side||(Lt.side=t>innerWidth-n?-1:1,Lt.side===o&&(o>0?t:innerWidth-n)>Lt.w+14&&(Lt.side=-o)),(Lt.side>0?innerWidth-n:t)<Lt.w*.8&&(Lt.side=-Lt.side);let u=Lt.t/.95,f=u<.16?nt(.3,1.2,u/.16):u<.3?nt(1.2,1,(u-.16)/.14):1,l=re(Lt.side>0?n+8:t-8-Lt.w,6,innerWidth-Lt.w-6),g=Math.max(8,Math.min(i-u*26,a-42-Lt.h));h.style.opacity=re((1-u)*4),h.style.transform=`translate(${l.toFixed(1)}px,${g.toFixed(1)}px) scale(${f.toFixed(2)},${(f*(u<.16?.8:1)).toFixed(2)})`}var wi=Tn;id();var Wt=ad(J("c")),pt=new na,wn=new ki(56,1,.1,170);Hr(Wt,pt,.36);pt.fog=new Ms("#fff",45,105);var to=od(pt),Fd=rd(pt,{r:15,k:3.5}),qd=new wr("#ffffff","#ffd9ea",.55),Mt=sd(pt,600);pt.add(qd);J("c").addEventListener("webglcontextrestored",()=>Hr(Wt,pt,.36));var ze={gulp(e=1){if(!Mi("gulp",38))return;let t=300/e;mt(t*1.5,t*.55,.11,.17),mt(t*.7,t*1.7,.07,.1,"sine",.085),cn(900,300,.06,.04,"lowpass",1)},big(){mt(190,60,.24,.34),mt(90,260,.13,.2,"sine",.18),cn(1200,200,.22,.12,"lowpass",1)},up(e=0){[0,2,4].forEach((t,n)=>In(On(t+e),n*.06,.08))},down(){mt(420,150,.3,.14,"triangle"),mt(300,100,.4,.12,"triangle",.12)},ouch(){mt(300,90,.22,.2,"square",0,1,700),cn(700,200,.15,.16,"lowpass")},boing(){mt(160,520,.22,.2),mt(240,780,.2,.06,"triangle",.02)},splat(){cn(900,160,.2,.24,"lowpass",1),mt(140,50,.16,.26)},sizzle(){Mi("siz",90)&&cn(5200,3800,.14,.07,"bandpass",.8)},burp(){for(let e=0;e<9;e++)mt(105-e*3+ft(-8,8),82-e*3,.075,.26,"sawtooth",e*.055,1,480)},squeak(){mt(900,1500,.12,.06)},warn(){Kn(660,0,.12),Kn(880,.1,.12)},snort(){for(let e of[0,.26])cn(520,240,.17,.2,"lowpass",1,e)},charge(){mt(120,260,.5,.16,"sawtooth",0,1,500),$a(.14);for(let e=0;e<6;e++)mt(120,60,.07,.16,"sine",e*.09)},thud(){mt(120,48,.18,.24),cn(500,150,.12,.12,"lowpass")},clap(){cn(4200,2400,.16,.1,"bandpass",1),In(520,0,.07),In(780,.02,.05),mt(200,480,.16,.14,"sine",.03)},giggle(){for(let e=0;e<5;e++)mt(620+e*40,880+e*50,.07,.07,"triangle",e*.085)},snore(){Mi("snore",1500)&&(mt(70,105,.6,.1,"sawtooth",0,1,260),mt(420,300,.5,.025,"sine",.7))},honk(){mt(1250,760,.11,.12,"triangle"),mt(760,1350,.1,.08,"triangle",.11)},shield(){zi(9,1),mt(500,1300,.16,.1),cn(5200,2600,.2,.06,"bandpass",.8)},beat(){Mi("heart",560)&&(mt(72,46,.12,.3),mt(66,44,.12,.22,"sine",.16))}},Zg=new _i({vertexColors:!0,roughness:.38}),lr=new Nt(new jt,Zg);lr.receiveShadow=!0;lr.frustumCulled=!1;pt.add(lr);var st=(e,t=0,n=0,i=wi())=>i.set(le.cx(e)+t,le.hy(e)+n,-e),Ri=e=>-Math.atan(le.cx(e+.5)-le.cx(e-.5)),$d=e=>le.gaps.some(t=>e>t.s0&&e<t.s1);function jg(){let e=[[-Oe-.5,-.8,1],[-Oe-.56,-.1,1],[-Oe-.5,.16,1],[-Oe-.32,.27,1],[-Oe-.12,.2,1],[-Oe,.02,1],[-Oe,0,0],[0,0,0],[Oe,0,0],[Oe,.02,1],[Oe+.12,.2,1],[Oe+.32,.27,1],[Oe+.5,.16,1],[Oe+.56,-.1,1],[Oe+.5,-.8,1]],t=[],n=[],i=[],a=[],r=new ke(le.wd.rim),o=new ke(le.wd.top[0]),h=new ke(le.wd.top[1]),u=new ke("#ffd21f"),f=new ke("#ff7a2f"),l=new ke,g=-1,x=(d,w)=>{let U=t.length/3;for(let[S,E,T]of e)t.push(le.cx(d)+S,le.hy(d)+E,-d),l.copy(T?r:w),E<-.5&&l.multiplyScalar(.7),n.push(l.r,l.g,l.b);return U},p=e.length;for(let d=-14;d<le.len;d+=1){if($d(d+.5)){g=-1;continue}let w=le.gaps.find(A=>d>=A.s0-3&&d<A.s0),U=!le.boss&&d>le.end,S=w?d%2?u:f:U?l.clone().setHSL((Math.floor((d-le.end)/6.4)*.09+10)%1,.8,.72).clone():Math.floor(d/4)%2?o:h,E=le.gaps.find(A=>Math.abs(d+1-A.s0)<.5)?le.gaps.find(A=>Math.abs(d+1-A.s0)<.5).s0:d+1,T=x(d,S),s=x(E,S);for(let A=0;A<p-1;A++)i.push(T+A,T+A+1,s+A,T+A+1,s+A+1,s+A);g<0&&d>-14&&a.push(d),g=s}let M=t.length/3;for(let d of a)for(let w=0;w<p-1;w++){let U=t.length/3,[S,E]=e[w],[T,s]=e[w+1];for(let[A,V]of[[S,-.95],[T,-.95],[T,s],[S,E]])t.push(le.cx(d)+A,le.hy(d)+V,-d),n.push(r.r*.82,r.g*.82,r.b*.82);i.push(U,U+1,U+2,U,U+2,U+3)}lr.geometry.dispose();let b=new jt;b.setAttribute("position",new mi(t,3)),b.setAttribute("color",new mi(n,3)),b.setIndex(i),b.computeVertexNormals();let c=b.attributes.normal;for(let d=p;d+p<M;d+=2*p)for(let w=0;w<p;w++){let U=d+w,S=d+p+w;if(Math.abs(t[U*3+2]-t[S*3+2])>.01)continue;let E=c.getX(U)+c.getX(S),T=c.getY(U)+c.getY(S),s=c.getZ(U)+c.getZ(S),A=Math.hypot(E,T,s)||1;c.setXYZ(U,E/A,T/A,s/A),c.setXYZ(S,E/A,T/A,s/A)}lr.geometry=b}var Qg=new _i({vertexColors:!0,roughness:.36}),Cn={},rr=new sn,Jg=new Bi,Bd=new ii,e_=wi(),t_=wi(),fr=new ke("#fff"),n_=new ke("#ff8a8a"),Ki=new ke,i_=["coin","magic","puff","salt","roller","isle","prick","frog","coil","pole","hammer","post","arch","leaf"];function Kd(e,t=150,n=Qg,i=!0){let a=Cn[e];return a||(a=Cn[e]=new gi(vd[e](),n,t),a.frustumCulled=!1,a.castShadow=i,a.receiveShadow=!1,a.cap=t,a.setColorAt(0,fr),a.n=a.count=0,pt.add(a)),a}function nn(e,t,n,i,a,r=0,o=0,h=0,u=fr,f=a,l=a){let g=Kd(e);g.n>=g.cap||(Bd.set(o,r,h,"YXZ"),rr.compose(e_.set(t,n,i),Jg.setFromEuler(Bd),t_.set(a,f,l)),g.setMatrixAt(g.n,rr),g.setColorAt(g.n++,u))}var Yd=1100,a_=new qt(.27,14,7,0,6.2832,0,Math.PI/2),Zd=new _i({roughness:.12,transparent:!0,opacity:.8}),jn=new gi(a_,Zd,Yd);jn.frustumCulled=!1;jn.setColorAt(0,fr);jn.renderOrder=1;pt.add(jn);var oo=[];function r_(){oo=[];for(let e of le.wraps){let t=0;for(let n=e.s0;n<e.s1;n+=.54,t++)for(let i=e.x0+(t%2?.3:0);i<=e.x1;i+=.62)oo.push({s:n,x:i,p:0,w:e})}Zd.color.set("#fff")}var cr=(e,t,n)=>{let i=ld(e,n),a=new Es(new Ss({map:i,transparent:!0,depthWrite:!1,fog:!1}));return a.asp=i.userData.asp,a.scale.set(t*a.asp,t,1),a.renderOrder=6,a},Cl={value:0},Gd=(e,t,n)=>new kt({transparent:!0,depthWrite:!1,side:Zt,uniforms:{t:Cl,a:{value:new ke(e)},b:{value:new ke(t)}},vertexShader:`varying vec2 q;varying float w;void main(){w=length(modelMatrix[0].xyz);q=vec2((uv.x-.5)*w,uv.y*2.55);
#include <begin_vertex>
#include <project_vertex>
}`,fragmentShader:`uniform vec3 a,b;uniform float t;varying vec2 q;varying float w;void main(){vec2 h=vec2(w*.5,1.275),d=abs(q-vec2(0.,1.275))-h+.28;float e=length(max(d,0.))+min(max(d.x,d.y),0.)-.28;if(e>0.)discard;float s=smoothstep(.46,.54,abs(fract((q.y${n?"+":"-"}abs(q.x)*.62)*.95${n?"-":"+"}t*.9)-.5)*2.),k=smoothstep(-.13,-.1,e);gl_FragColor=vec4(mix(mix(a,b,s),b,k),mix(.62+.12*s,1.,k));
#include <colorspace_fragment>
}`}),o_={good:Gd("#1fc24a","#7df06a",1),bad:Gd("#e3132f","#ff7a72",0)},s_=new Xn(1,2.55),so=[],l_=e=>e.op==="-"||e.op==="/",no=e=>({"+":"+","-":"\u2212",x:"\xD7","/":"\xF7"})[e.op]+xt(e.op==="+"?Math.round(e.n*B.gain):e.n);function jd(){for(let e of so)pt.remove(e),e.traverse(t=>t.isSprite&&t.material.dispose());so=le.gates.map(e=>{let t=new Gi;return t.g=e,t.t=0,t.H=e.p.map(n=>{let i=new Gi,a=l_(n)?"bad":"good",r=new Nt(s_,o_[a]),o=cr(no(n),1.2,{lw:18,line:a==="bad"?"#6b0418":"#0a4a1c"});return r.position.y=1.42,r.renderOrder=3,o.position.set(0,1.45,.12),i.add(r,o),i.p=r,i.lab=o,t.add(i),i}),t.visible=!1,pt.add(t),t})}var f_=e=>{let t=Zi(st(e,0,.9,be));if(!t||e>B.s+52)return!1;for(let n=B.s+3;n<e-2;n+=3){let i=Zi(st(n,0,0,be));if(i&&i.y<t.y)return!1}return!0},kd=0;function c_(e,t){kd++;let n=B.s;Cl.value=gt;for(let i=0;i<so.length;i++){let a=so[i],r=a.g,o=B.gs[i],h=r.s<t&&r.s>n-5;if(a.visible=h,!h)continue;o.done||(a.e=Za(r,o,B.clock));let u=a.e,f=r.p.length,l=re((t-r.s)/12);st(r.s,0,0,a.position),a.rotation.y=Ri(r.s),o.done&&(a.t+=e*4),(kd+i)%6===0&&(a.front=f_(r.s));let g=r.kind==="swap"?o.sw%1||(o.sw?1:0):0,x=r.kind==="swap"&&Math.floor(o.sw-1e-4)===1,p=g*g*(3-2*g);for(let M=0;M<f;M++){let b=a.H[M],c=(u[M]+u[M+1])/2,d=0,w=0,U=u[M+1]-u[M]-.1;if(r.kind==="swap"){let T=(u[x?1-M:M]+u[(x?1-M:M)+1])/2,s=-T;c=nt(T,s,p),d=Math.sin(p*3.14)*(M?-1:1)*.9,w=Math.sin(p*3.14)*(M?0:.5),!o.sw&&r.s-n<52&&(c+=Math.sin(gt*30)*.03)}b.position.set(c,w-(1-l)*3,d),b.p.scale.x=Math.max(.1,U);let S=Math.min(f>2?1.05:1.25,(U-.1)/b.lab.asp);b.lab.scale.set(S*b.lab.asp,S,1),b.lab.visible=!o.done,b.lab.material.opacity=l;{let T=a.front&&r.s-n>9;b.lab.material.depthTest=!T,b.lab.renderOrder=T?8:6}if(o.done&&(r.kind==="swap"&&Math.round(o.sw)%2?1-o.pick:o.pick)===M){let T=re(1-a.t);b.scale.set(1+a.t*.35,T,1),b.visible=T>0}else o.done&&(b.position.y=-a.t*3.2,b.visible=a.t<1)}if(!o.done||a.t<1)for(let M=0;M<=f;M++)st(r.s,re(u[M],-Oe-.02,Oe+.02),0,be),nn("post",be.x,be.y-(o.done?a.t*3.2:0),be.z,l,Ri(r.s))}}var _t=null,Gn=null;function d_(){_t&&(pt.remove(_t.g,_t.tag),_t.tag.material.dispose(),_t=null),Gn&&(pt.remove(Gn),Gn.material.dispose()),Gn=cr(xt(B.goal),1.55,{pill:"#ffffff",line:0,fill:"#2b1238"}),pt.add(Gn),er=io=0,le.boss&&(_t=new bi(pt,!1,!0).skin({a:le.wd.foe[0],b:le.wd.foe[1],p:0,hat:"crown",gear:"brows"}),_t.u.op.value=2.5,_t.r=2.1,_t.tag=cr(xt(le.boss.v),1.3,{pill:"#ffffff",line:0,fill:"#2b1238"}),pt.add(_t.tag))}var er=0,io=0,Qd=1.5;function u_(e){let t=le.end+Qd,n=B.s;if(Gn.visible=!1,t>n+80||t<n-8)return;let i=B.v>=B.goal,a=i&&t-n<15?1:0;io+=((a-er)*90-io*9)*e,er+=io*e,st(t,0,0,be);let r=Ri(t),o=re((n+80-t)/12),h=be.x,u=be.y,f=be.z,l=Math.cos(r),g=Math.sin(r),x=-(o<1?(1-o)*5:0);nn("arch",h,u+x,f,1,r);let p=er*1.75,M=Ki.set(i?"#7be35a":"#ff6474");nn("leaf",h-(Oe+.02)*l,u+x,f+(Oe+.02)*g,1,r+p,0,0,M),nn("leaf",h+(Oe+.02)*l,u+x,f-(Oe+.02)*g,1,r+Math.PI-p,0,0,M),Gn.visible=er<.3&&ge!=="end",Gn.position.set(h,u+1.55,f+.5),Gn.material.color.set(i?"#a8ff7a":"#ff8a94"),Gn.scale.set(1.55*Gn.asp,1.55,1).multiplyScalar(o*(1+.05*Math.sin(gt*6)))}var Ma=46,Jd=new Float32Array(Ma*6),tr=new Float32Array(Ma*2),Ra=new jt;Ra.setAttribute("position",new pn(Jd,3));Ra.setAttribute("al",new pn(tr,1));{let e=[];for(let t=0;t<Ma-1;t++)e.push(t*2,t*2+1,t*2+2,t*2+1,t*2+3,t*2+2);Ra.setIndex(e)}var yl={c:{value:new ke}},Ll=new Nt(Ra,new kt({transparent:!0,depthWrite:!1,side:Zt,uniforms:yl,vertexShader:`attribute float al;varying float a;void main(){a=al;
#include <begin_vertex>
#include <project_vertex>
}`,fragmentShader:`uniform vec3 c;varying float a;void main(){gl_FragColor=vec4(c,a*.55);
#include <colorspace_fragment>
}`}));Ll.frustumCulled=!1;Ll.renderOrder=1;pt.add(Ll);var Ai=[],Sa={a:{value:new ke},b:{value:new ke},f:{value:new ke},t:{value:0},o:{value:new Gt}},fo=new Nt(new Xn(260,200,1,40).rotateX(-Math.PI/2),new kt({uniforms:Sa,vertexShader:`uniform vec2 o;varying vec2 v;varying float d;void main(){v=position.xz+o;
#include <begin_vertex>
#include <project_vertex>
d=-mvPosition.z;}`,fragmentShader:`uniform vec3 a,b,f;uniform float t;varying vec2 v;varying float d;void main(){vec2 p=v*.16;float w=sin(p.x+sin(p.y*1.3+t*.3)*1.2)*sin(p.y+sin(p.x*1.1-t*.25)*1.2);vec3 c=mix(a,b,smoothstep(-.1,.1,w-.25)*.8+smoothstep(-.05,.05,w-.62)*.2);gl_FragColor=vec4(mix(c,f,smoothstep(30.,100.,d)),1.);
#include <colorspace_fragment>
}`}));fo.frustumCulled=!1;fo.renderOrder=-5;pt.add(fo);var De=new bi(pt,!0),Ue,le,B,ge="home",gt=0,ei=[],ut=0,ci=0,Ea=0,ga=0,co=0,_a=0,Qn=1,Pl=0,li=0,uo=1,xl=0,ao=0,Yi=0,Ml=[],or=[],Ta=!1,va=1,ro=5,dt=.6,Qi=0,jr=0,Hd=0,Sl=0,Qr=null,nr=0,p_=()=>pl(Ue.up),yn=()=>bn[Ue.skin],Dl=(e,t,n="#fff",i=28)=>{if(t=Zi(t),!t)return;let a=document.createElement("span");a.className="flo",a.textContent=e,a.style.cssText=`left:${re(t.x,60,innerWidth-60)}px;top:${t.y}px;color:${n};font-size:${i}px`,a.onanimationend=()=>a.remove(),J("fl").append(a),J("fl").childElementCount>14&&J("fl").firstChild.remove()},Bn=wi(),Zi=e=>(Bn.copy(e).applyMatrix4(wn.matrixWorldInverse),Bn.z>-.2?null:(Bn.y-=Bn.z*Bn.z*Wi,Bn.applyMatrix4(wn.projectionMatrix),{x:(Bn.x*.5+.5)*innerWidth,y:(-Bn.y*.5+.5)*innerHeight})),An=(e=2)=>st(B.s,B.x,dt*e),Rn=new $r({scene:pt,at:st,head:Ri,put:nn,fx:Mt,sprite:cr}),h_={prick:["prick"],roll:["roller"],hop:["frog","coil"],mallet:["pole","hammer"]},Jr=null;function m_(){let e=le.wd,t=[...new Set(["post","arch","leaf","coin","magic","puff","isle",...e.small,...e.mid,...e.big,...le.salts.length?["salt"]:[],...le.haz.flatMap(i=>h_[i.k]||[])])].filter(i=>!Cn[i]);Jr&&Js(Jr);let n=()=>{Jr=null;let i=t.shift();if(i)Kd(i);else if(Rn.ready())return;Jr=En(n,20)};n()}function eu(){B=new Wr(le,{start:p_(),gain:Cd(Ue.up),tries:Ue.tries,say:x_}),B.speed=0,ro=B.v,dt=B.r=Math.max(.62,Si(B.v,le.base)),Rn.setup(le,B)}function Ul(e){le=gd(e);let t=le.wd;for(let a in Cn)!i_.includes(a)&&![...t.small,...t.mid,...t.big].includes(a)&&(pt.remove(Cn[a]),Cn[a].geometry.dispose(),Cn[a].dispose(),delete Cn[a]);eu(),fd(),to.a.value.set(t.sky[0]),to.b.value.set(t.sky[1]),to.st.value=t.night?.9:0,pt.fog.color.set(t.sky[1]),t.night&&pt.fog.color.set("#4a259a"),qd.groundColor.set(t.floor[0]),Sa.a.value.set(t.floor[0]),Sa.b.value.set(t.floor[1]),Sa.f.value.copy(pt.fog.color),jg(),r_(),jd(),d_(),m_();for(let a of ba)pt.remove(a),a.material.dispose();ba.length=0,Ml=[];let n=e*13+5,i=()=>(n=(n*16807+11)%2147483647)/2147483647;for(let a=-6;a<le.len+30;a+=7)for(let r of[-1,1])if(i()<.8){let o=i()<.55;Ml.push({s:a+i()*5,x:r*(o?9+i()*9:7+i()*16),y:-4.6+i()*2,r:o?1.6+i()*2:1.2+i()*1.4,k:o?t.big[i()*t.big.length|0]:null,a:i()*6,p:i()*6})}J("top").style.visibility="",ei=[],or=[],ut=ci=Ea=Qi=0,ga=co=0,_a=0,Qn=1,Pl=0,Yi=0,Ai=[],ge="home",ao=1,va=1,nr=0,Sl=0,J("tip").classList.remove("on"),xn.f=xn.fT=xn.fv=0,si="good",El=1,Tl=0,xn.m="",xn.mood("good"),xn.box.classList.remove("jig","yes"),xn.step(0,1),Nl(),De.skin(yn()),yl.c.value.set(yn().a).lerp(new ke(yn().b),.25),De.openT=0,il({bpm:104+e%5*2,root:t.night?220:261.6,v:.022,chords:t.night?[[0,3,7,10],[-4,0,3,7],[-2,2,5,10],[-5,-1,2,7]]:[[0,4,7,12],[-3,0,4,9],[-7,0,5,9],[-5,2,7,11]]}),Ol()}var ba=[],CS=["done","lose","skin"].map(e=>new Zr(J(e))),xn=new ha(J("prog")),ir=new ha(J("lg")),ar=new ha(J("ns"),{label:!1,img:!0}),Nl=()=>Dd(yn().a,yn().b,le.wd.rim),si="good",El=0,Tl=0;function g_(e){let t=Math.max(1,pl(Ue.up)*.6),n=B.v>=B.goal;if(xn.fT=re(Math.log(Math.max(1,B.v/t))/Math.log(Math.max(1.2,B.goal/t))),n||(xn.fT=Math.min(.93,xn.fT)),(El-=e)<0||n!==(si==="ok")){let i=B.look(si);i!==si&&(i==="ok"&&(In(On(6),0,.09),In(On(9),.08,.08)),si=i,El=1.2,xn.mood(i))}xn.step(e,gt),!Tl&&Ue.n>1&&B.s>le.end*.6&&!J("tip").classList.contains("on")&&(Tl=1,nu(null,si==="ok"?["Big enough! Stay safe","ok"]:si==="good"?["On track!","ok"]:si==="mid"?["A bit small. Eat more!",""]:["Too small! Grow faster!","no"]),si==="low"&&(Kn(300,0,.12),Kn(240,.12,.12)))}function bl(){ge==="home"&&(da(),ge="run",B.speed=4,co=Math.PI,De.punch(6),ze.boing(),J("home").classList.remove("on"),J("prog").classList.add("on"),J("hand").hidden=!0,xn.number(xt(B.goal)))}var tu=(e,t,n,i=5)=>{ei.push({m:e,r:t,t:0,p:n,a:Math.random()*6,b:Math.random()*6,d:ft(.25,.62),sp:ft(.5,1.3)*(Math.random()<.5?-1:1),life:i}),ei.length>26&&ei.find(a=>a.life>.5&&a.t>.5&&(a.life=.5))};function xa(e){let t=De.g.position;for(let n=0;n<e&&ei.length;n++){let i=ei.splice(Math.random()*ei.length|0,1)[0],a=ft(0,6.28),r=ft(2.5,6);or.push({m:i.m,r:Math.min(i.r,dt*.32),x:t.x,y:t.y+dt*.4,z:t.z,vx:Math.cos(a)*r,vy:ft(4,8),vz:Math.sin(a)*r-B.L.speed*.4,a,t:0})}}var __={door:"Get big enough for the door!",duo:"Green is good, red is bad",skinny:"Aim for the small green one",slide:"They slide! Aim well",guard:"The good one is guarded",trio:"Which one is best for you?",swap:"Look out, they swap sides!",window:"Go through the green one",foe:"Green number: eat it! Red: go around",prick:"Spiky! Go around",salt:"Salt stings, stay off it",chase:"He follows you. Trick him!",ram:"Leave the red lane!",roll:"Spiky roll! Go around",hop:"Get out of the ring!",twin:"They close! Go outside",thief:"A thief! Dodge, then catch him",giant:"He wakes up and moves over!",mallet:"Mind the hammer!",reds:"Both hurt. Which one hurts less?"},nu=(e,t)=>{let n=t?t[0]:__[e];n&&(J("tip").textContent=n,J("tip").className="jel "+(t?.[1]||"")+" on",Qr&&Js(Qr),Qr=En(()=>{J("tip").classList.remove("on"),Qr=null},2600))},_l="#ff8a9a",Ja="#b6ff5a",dn="#ffe14a",v_={mid:"Too big!",foe:"Too big!",chase:"Got you!",ram:"Bonk!",prick:"Ouch!",roll:"Ouch!",hop:"Boing!",twin:"Squish!",giant:"Stomp!",mallet:"Bonk!"};function x_(e,t,n){let i=yn().a;switch(e){case"jump":ze.boing(),De.punch(9);break;case"land":De.punch(-9),ze.splat(),ut=Math.max(ut,.22),Mt.burst(st(B.s,B.x,.2),i,16,5,.26,.5,14);break;case"coin":Xa(),Mt.burst(st(t.s,t.x,t.y+.4),"#ffd21f",7,4,.2,.4);break;case"magic":ze.up(3),hn("Magic!","Eat all!",dn,2),ut=.3,De.punch(10);break;case"eat":{let a=t.k==="mid",r=B.combo;t.tag&&(t.tag.visible=!1),De.openT=1,a?(ze.big(),De.punch(7),ut=Math.max(ut,.16),hn("","+"+xt(n),Ja,1),Mt.burst(st(t.s,t.x,.5),["#fff",dn,i],12,5,.24,.5)):(ze.gulp(.8+dt*.35),De.punch(1.7),r%10===0&&(hn(["Yum!","Tasty!","Nom nom!","So good!"][(r/10-1)%4],"",dn,0),In(On(4+r/10%8),0,.07))),tu(t.m,t.r,st(t.s,t.x,t.y+.1));break}case"bonk":t.wob=1;break;case"hit":{let a=t.kind;ci=.7,Qi=.8,Ea=.1,De.fl=1,De.punch(-13),ut=Math.max(ut,a==="giant"||a==="ram"?.75:.52),ze.ouch(),ze.splat(),a==="mallet"&&ze.honk(),(a==="giant"||a==="ram")&&qa(.45),a==="hop"&&ze.boing(),hn(v_[a]||"Ouch!","\u2212"+xt(t.d),_l,3),Mt.burst(An(.7),[i,yn().b],34,8,.36,.8,14),xa(7),t.h?.i!==void 0&&Rn.F[t.h.i]?.b&&(Rn.F[t.h.i].b.punch(9),Rn.F[t.h.i].et=0);break}case"shield":ze.shield(),ut=.3,De.punch(8),hn("Bubble","Saved!","#9fe8ff",3),Mt.burst(An(1),["#ffffff","#9fe8ff","#d6b3ff"],40,9,.26,.7,6);break;case"panel":{!t.bad?(ze.up(1),De.punch(8),hn("",no(t.q),Ja,3),Mt.burst(An(1),["#7df06a","#fff","#1fc24a"],30,7,.28,.7)):t.smart?(ze.up(0),De.punch(-6),ut=Math.max(ut,.2),hn("Smart!",no(t.q),dn,3),Mt.burst(An(1),[dn,"#ff8a9a",i],22,6,.26,.6),xa(2)):(ze.down(),ze.splat(),De.punch(-11),De.fl=1,Qi=.5,ci=.6,ut=Math.max(ut,.45),hn("Oh no!",no(t.q),_l,3),Mt.burst(An(1),["#ff4a5e",i],30,7,.3,.7,14),xa(5));break}case"swap":$a(.12),ze.squeak();break;case"warn":Rn.bang(t.i),t.k==="ram"?(ze.snort(),ze.warn()):t.k==="thief"?ze.giggle():t.k==="giant"?(ze.warn(),mt(90,160,.4,.2,"sawtooth",0,1,420)):ze.warn();break;case"charge":ze.charge();break;case"hop":ze.boing();break;case"thud":ze.thud(),Mt.burst(st(n.s,n.x,.1),"#ffffff",9,3,.3,.4,2);break;case"clap":{ze.clap(),Mt.burst(st(n.s,t.open?0:t.m,.8),["#fff",dn,"#ff3f55"],18,6,.26,.5);let a=Rn.F[t.i];a.b?.punch(-8),a.b2?.punch(-8);break}case"stomp":qa(.3),ut=Math.max(ut,.22),Mt.burst(st(n.s,n.x,.1),"#ffffff",22,6,.45,.6,3),Rn.F[t.i].b?.punch(-8);break;case"steal":ze.giggle(),ze.ouch(),ci=.4,De.punch(-9),De.fl=1,ut=.35,hn("Thief!","\u2212"+xt(n),_l,3),xa(4);break;case"caught":ze.big(),ze.up(4),De.punch(10),ut=.3,hn("Caught!","+"+xt(n),Ja,3),Mt.burst(An(1),[dn,"#fff",Ja],44,9,.32,.8),Rn.end(t.i,"gulp");break;case"away":break;case"bounce":Rn.end(t.i,"fly"),ze.boing(),zi(6,1),ut=Math.max(ut,.25),Mt.burst(st(n.s,n.x,.8),["#fff",dn,"#ff5fa2"],20,8,.3,.6);break;case"gulp":{Rn.end(t.i,"gulp"),ze.big(),ze.squeak(),De.punch(9),De.openT=1,ut=.3,hn("Gulp!","+"+xt(n),Ja,2);let a=B.hz[t.i];Mt.burst(st(a.s,a.x,.7),[le.wd.foe[0],le.wd.foe[1],"#fff"],30,7,.34,.7,12);break}case"near":$a(.16),In(On(7),.03,.08),Ea=Math.max(Ea,.16),hn("Close!","+"+xt(t.g),"#9fe8ff",2),Mt.burst(An(.8),["#ffffff","#9fe8ff"],16,7,.2,.45,2);break;case"streak":ze.up(3+Math.min(6,t.n/5)),hn(t.n+" in a row","+"+xt(t.g),dn,3),Mt.burst(An(1),[dn,"#ff9d2e","#fff"],30,8,.28,.7),De.punch(6);break;case"end":ge=le.boss?"toking":"feast",B.tx=0,ze.up(4),Dl(le.boss?"The King!":"Feast time!",An(2.4),dn,48),Mt.burst(st(le.end+Qd,0,2),[dn,"#fff","#58d64a","#ff5fa2"],50,9,.32,.9),J("tip").classList.remove("on");break;case"dead":M_(t);break}}function M_(e){if(ge!=="run")return;ge="dead",J("tip").classList.remove("on");let t=Rd(le,B,hl(Ue.up));if(Ue.coins+=t,Ue.tries++,ri(),e==="door")ze.splat(),Kn(180,0,.2),ze.down(),ut=.6,De.punch(-20),Qi=2.5,B.speed=-5,Mt.burst(st(le.end+1,B.x,1),[yn().a,"#fff"],30,7,.32,.8,14),xa(8);else{ze.splat(),ze.down(),ut=.8;for(let i=0;i<3;i++)Mt.burst(An(.8),[yn().a,yn().b],30,8,.4,1,14);xa(20),De.g.visible=!1}Qa(J("lt"),e==="door"?"Door stays shut!":"Oh no, too small!");let n=e==="door";if(J("lg").hidden=J("lgn").hidden=!n,J("lbox").classList.toggle("solo",!n),n){let i=re(B.v/B.goal);J("lgn").textContent=`${xt(B.v)} of ${xt(B.goal)}`,ir.f=0,ir.fT=Math.min(.9,i),ir.number(xt(B.goal)),ir.mood(i>.7?"mid":"low")}J("lw").textContent=n?B.v/B.goal>.7?"So close! Eat more and dodge more":"Grow bigger: eat, pick green, dodge":{panel:"Tip: go through the green panel",mid:"Tip: go around red numbers",foe:"Tip: only eat rivals with a green number",chase:"Tip: wait on one side, then slip past",ram:"Tip: leave the red lane early",hop:"Tip: stay out of the red ring",twin:"Tip: look where the red patch is",giant:"Tip: go where he was sleeping",thief:"Tip: step aside just before he jumps",salt:"Tip: salt makes you shrink",mallet:"Tip: go behind the hammer"}[e]||"Tip: spiky things always hurt",J("lc").textContent="+"+xt(t),J("lh").textContent=Ue.tries>=1?Xr(Ue.tries)>1?`Next try: ${Xr(Ue.tries)} bubbles and a smaller door`:"Next try: a bubble and a smaller door":"",En(()=>{J("lose").classList.add("on"),J("prog").classList.remove("on")},n?1e3:750)}function S_(e){if(B.step(e),ge!=="run")return;if(De.openT=nt(De.openT,B.mouth?1:0,bt(e,B.mouth?20:5)),De.u.gold.value+=((B.magic>.4||B.magic>0&&B.magic%.2>.1?1:0)-De.u.gold.value)*bt(e,14),B.burn&&(ze.sizzle(),De.wob=.07,ci=Math.max(ci,.3),Math.random()<.6&&Mt.add(st(B.s,B.x,dt).x+ft(-dt,dt),le.hy(B.s)+ft(.2,dt),-B.s+ft(-dt,dt),0,2.4,0,"#ffffff",.22,.6,-2)),B.y<.3){let n=dt*.85*(B.magic>0?1.6:1),i=B.s,a=B.x,r=0;for(let o of oo)!o.p&&Math.abs(o.s-i)<n&&(o.s-i)**2+(o.x-a)**2<n*n&&(o.p=.001,r++,B.coins+=.1);r&&(jr++,zi(jr%14,.9),Hd=.4,r>1&&En(()=>zi((jr+2)%14,.6),32))}(Hd-=e)<0&&(jr=0);let t=le.tips[Sl];t&&B.s>t.s&&(Sl++,nu(t.k)),B.health<.6&&ze.beat();for(let n of le.haz)n.k==="giant"&&!B.hz[n.i].st&&n.s-B.s<34&&n.s>B.s&&ze.snore()}function E_(e){B.speed+=(15-B.speed)*bt(e,3),B.s+=B.speed*e,B.x+=(0-B.x)*bt(e,7),B.magic=0,De.u.gold.value*=1-bt(e,9);let t=le.giants[_a];De.openT=1,t&&B.s>t.s-(dt+Yi)*.7-t.r*.45&&(B.v>=t.v?(t.st=1,t.tag&&(t.tag.visible=!1),_a++,Qn=t.mult,Yi=Math.min(1,Yi+.09),ze.big(),In(On(_a+1),.05,.1),De.punch(11),ut=.34,Dl("\xD7"+Qn,st(B.s,0,(dt+Yi)*2.2),dn,44+_a*3),Mt.burst(st(t.s,0,1),["#fff",dn,le.wd.rim,yn().a],26,8,.36,.7),tu(t.m,t.r*.8,st(t.s,0,.2),4),_a===le.giants.length&&Al()):(ze.ouch(),ze.splat(),De.punch(-13),ut=.5,t.wob=1,B.speed=-9,Al()))}function Al(){ge="end",Pl=0,co=0,De.openT=0,En(()=>{if(ge!=="end")return;De.openT=1,De.punch(8),ze.burp(),ut=.25;let e=An(1.3);for(let t=0;t<40;t++){let n=Math.random()*6.28,i=ft(2,7);Mt.add(e.x,e.y,e.z,Math.cos(n)*i,ft(5,11),Math.sin(n)*i+2,Gr(["#ffd21f","#ffe98a","#fff"]),.4,1.4,14)}Xa()},850),En(()=>{De.openT=0,ge==="end"&&(Wa(),U_())},1750)}function T_(e){let t=le.boss,n=t.s-2.6-dt*.8,i=n-B.s;B.speed=Math.min(le.speed,Math.max(1.2,i*3)),B.s=Math.min(n,B.s+B.speed*e),B.x+=(0-B.x)*bt(e,6),B.magic=0,De.u.gold.value*=1-bt(e,9),i<.15&&(ge="king",uo=li=re(11*t.v/Math.max(1,B.v),6,22),xl=0,J("tap").classList.add("on"),J("hp").classList.add("on"),J("prog").classList.remove("on"),Il(),ze.up(0))}var Il=()=>{let e=re(li/uo);J("hpb").style.width=e*100+"%";let t=xt(Math.ceil(le.boss.v*e));J("hpn").textContent!==t&&(J("hpn").textContent=t)};function iu(){if(ge!=="king"||li<=0)return;li--,De.punch(8),_t.punch(-9),_t.fl=.7,De.openT=1,En(()=>De.openT=.1,90),ze.gulp(1.5),zi(uo-li|0,1),ut=Math.max(ut,.2);let e=st(le.boss.s-1.6,ft(-.8,.8),ft(.8,2.2));Mt.burst(e,[le.wd.foe[0],le.wd.foe[1]],14,7,.36,.7,14),Il(),li<=0&&(J("tap").classList.remove("on"),J("hp").classList.remove("on"),_t.dead=.001,Qn=bd(le,B.v),B.v+=Math.round(le.boss.v*.5),B.top=Math.max(B.top,B.v),ze.big(),qa(.6),ut=.7,Yi=.4,Dl("\xD7"+Qn,st(B.s,0,dt*3),dn,64),Mt.burst(st(le.boss.s,0,1.5),[le.wd.foe[0],le.wd.foe[1],"#fff","#ffd21f"],90,11,.5,1.1,13),En(Al,500))}var au=new kt({transparent:!0,depthWrite:!1,uniforms:{t:Cl,a:{value:1}},vertexShader:`varying vec3 n,e;varying float y;void main(){n=normalize(normalMatrix*normal);y=position.y;
#include <begin_vertex>
#include <project_vertex>
e=normalize(-mvPosition.xyz);}`,fragmentShader:`uniform float t,a;varying vec3 n,e;varying float y;void main(){float f=1.-max(0.,dot(normalize(n),normalize(e)));vec3 c=.6+.4*cos(6.283*(y*.7+f*.8+t*.25+vec3(0.,.33,.67)));float s=smoothstep(.93,.97,dot(normalize(n),normalize(vec3(-.45,.6,.65))));gl_FragColor=vec4(mix(c,vec3(1.),s*.9+f*f*.3),(.1+.85*pow(f,2.2)+s*.8)*a);
#include <colorspace_fragment>
}`}),ji=new Nt(new qt(1,32,24),au);ji.renderOrder=7;ji.visible=!1;pt.add(ji);var ma=0,Je=wi(),eo=wi(0,6,9),b_=wi(),be=wi(),A_=()=>{let e=null;for(let t=0;t<le.haz.length;t++){let n=B.hz[t];n.st<8&&n.s>B.s-.5&&n.s<B.s+16&&(!e||n.s<e.s)&&(e=n)}return e?Math.sign(e.x-B.x):0},Vd=-1,zd=-1;function R_(e){Ea>0&&(Ea-=e,e*=.35),gt+=e,al(),F_(e),ge==="run"?S_(e):ge==="feast"?E_(e):ge==="toking"?T_(e):ge==="king"?(xl+=e,xl>1.2&&li>0&&(li=Math.min(uo,li+e*.35),Il())):ge==="end"?(Pl+=e,B.speed*=1-bt(e,7),B.s+=B.speed*e):(B.speed*=1-bt(e,5),ge==="dead"&&(B.s+=B.speed*e));let t=B.s,n=B.x,i=ge==="run"?B.vx:0,a=ge==="run"?B.magic:0,r=ge==="run"||ge==="dead"?B.r:ge==="home"?Math.max(.62,Si(B.v,le.base)):Math.max(B.r,.8)+Yi;dt+=(re(r,.4,2.5)-dt)*bt(e,9),De.r=dt,ro+=(B.v-ro)*bt(e,14),Qi=Math.max(0,Qi-e),De.mood=Qi>0?"dizzy":ge==="run"&&B.health<.6?"worry":"",B.safe>0&&ge==="run"&&(De.fl=Math.max(De.fl,Math.sin(gt*40)>0?.45:0)),ga+=(co-ga)*bt(e,7);let o=Ri(t),h=ge==="run"||ge==="feast";De.lookT.set(ge==="home"||ge==="end"?Math.sin(gt*.9)*.4:re(-(B.tx-n)*.5,-.7,.7),ge==="home"?.15:.45,.8).normalize(),De.step(e,re(i*.035,-.5,.5)*(Math.cos(ga)>0?-1:1),h?-re(B.speed*.012,0,.2):0),h&&!B.air&&De.g.visible&&(De.sv+=Math.sin(gt*15)*14*e),ge==="home"&&(De.sv+=Math.sin(gt*4)*5*e);let u=-i*.02;if(st(t,n,B.y,Je),De.place(Je.x,Je.y,Je.z,o+ga+(Math.cos(ga)>0?0:u)),ma+=((B.shield>0&&ge!=="dead"&&ge!=="end"?1:0)-ma)*bt(e,B.shield>0?6:18),ji.visible=ma>.03,ji.visible){let S=dt*(1.42+(B.shield-1)*.08+.03*Math.sin(gt*5))*(B.shield>0?ma:1.3-ma*.3);ji.position.set(Je.x,Je.y+dt*.68,Je.z),ji.scale.set(S*(1+De.sq*-.2),S*(1+De.sq*.3),S),au.uniforms.a.value=ma*Math.min(1.5,.85+B.shield*.15)}for(let S in Cn)Cn[S].n=0;let f=De.g.position;for(let S=ei.length-1;S>=0;S--){let E=ei[S];if(E.t+=e*5.5,E.life-=e*.7,E.life<=0||!De.g.visible){ei.splice(S,1);continue}E.a+=e*E.sp,E.b+=e*E.sp*.6;let T=re(E.t),s=T*T*(3-2*T),A=dt*E.d,V=f.x+Math.cos(E.a)*A,D=f.y+Math.sin(E.b)*A*.5-dt*.05,y=f.z+Math.sin(E.a)*A,N=nt(E.r,Math.min(E.r,dt*.3),s)*re(E.life*1.6);nn(E.m,nt(E.p.x,V,s),nt(E.p.y,D,s)+Math.sin(s*3.14)*.5*(1-s)-N*.6*s,nt(E.p.z,y,s),N,E.a,E.b*.7)}for(let S=or.length-1;S>=0;S--){let E=or[S];E.t+=e,E.vy-=20*e,E.x+=E.vx*e,E.y+=E.vy*e,E.z+=E.vz*e;let T=le.hy(-E.z)+.02;if(E.y<T&&E.vy<0&&Math.abs(E.x-le.cx(-E.z))<Oe&&(E.y=T,E.vy*=-.45,E.vx*=.7,E.vz*=.7),E.t>1.5){or.splice(S,1);continue}nn(E.m,E.x,E.y,E.z,E.r*re((1.5-E.t)*3),E.a+E.t*6,E.t*5)}let l=t+84,g=le.items;for(let S=B.i0>12?B.i0-12:0;S<g.length;S++){let E=g[S];if(E.s>l)break;if(B.eaten[S]||E.s<t-9)continue;st(E.s,E.x,E.y,be);let T=re((l-E.s)/14),s=E.r*T;if(E.wob=Math.max(0,(E.wob||0)-e*1.6),E.k==="snack")nn(E.m,be.x,be.y+.06+Math.abs(Math.sin(gt*3+E.s))*.1,be.z,s,E.a+gt*.9);else if(E.k==="coin")nn("coin",be.x,be.y,be.z,s,gt*4+E.s);else if(E.k==="magic")nn("magic",be.x,be.y+Math.sin(gt*4)*.12,be.z,s,gt*2,.5),Math.random()<.3&&Mt.add(be.x+ft(-.8,.8),be.y+ft(0,1.2),be.z,0,1,0,Gr(["#ff5fa2","#ffe14a","#6fe0ff","#8ef07a"]),.2,.6,0);else{let A=B.v>=E.v||a>0;nn(E.m,be.x,be.y,be.z,s,Ri(E.s)+Math.sin(E.a)*.5+Math.sin(gt*30)*E.wob*.3,0,Math.sin(gt*2+E.a)*.03,A?fr:Ki.copy(n_).lerp(fr,.5+.5*Math.sin(gt*7))),Xd(E,be,E.r*2.05*(Wd[E.m]??1),A,.8,S)}}for(let S of le.giants)S.st||S.s>l+6||(st(S.s,0,0,be),S.wob=Math.max(0,(S.wob||0)-e),nn(S.m,be.x,be.y,be.z,S.r,Ri(S.s)+gt*.3,0,Math.sin(gt*26)*S.wob*.15),Xd(S,be,S.r*2.05*(Wd[S.m]??1),B.v>=S.v,1.15));for(let S of le.salts)if(S.s1>t-6&&S.s0<l)for(let E=S.s0,T=0;E<S.s1;E+=.8,T++)for(let s=S.x0+.4,A=0;s<S.x1;s+=.75,A++)st(E+Math.sin(T*7+A*3)*.2,s+Math.sin(T*3+A*5)*.16,-.04,be),nn("salt",be.x,be.y,be.z,.4+.12*Math.sin(T*5+A*9),T+A*2);for(let S of Ml)if(S.s>t-12&&S.s<t+105){st(S.s,S.x,0,be);let E=S.y+Math.sin(gt*.7+S.p)*.35;S.k?(nn("isle",be.x,E,be.z,S.r*1.25,S.a,0,0,Ki.set(le.wd.isle)),nn(S.k,be.x,E,be.z,S.r,S.a)):nn("puff",be.x,E-1,be.z,S.r,S.a,0,0,Ki.set(le.wd.night?"#8a6ae0":"#ffffff"))}c_(e,l),u_(e),Rn.step(e,gt);for(let S in Cn){let E=Cn[S];E.count=E.n,E.visible=E.n>0,E.instanceMatrix.needsUpdate=!0,E.instanceColor.needsUpdate=!0}let x=0;Ki.set(le.wd.wrap);let p=Ki.clone().multiplyScalar(.72);for(let S of oo)S.p&&(S.p=Math.min(1,S.p+e*9)),!(S.s<t-7||S.s>t+62||x>=Yd)&&(st(S.s,S.x,0,be),rr.makeScale(1+S.p*.12,S.p?.12+.5*(1-S.p):1,1+S.p*.12),rr.setPosition(be),jn.setMatrixAt(x,rr),jn.setColorAt(x++,S.p?p:Ki));if(jn.count=x,jn.visible=x>0,jn.instanceMatrix.needsUpdate=jn.instanceColor.needsUpdate=!0,_t){if(st(le.boss.s,0,0,be),_t.dead){_t.dead+=e*3.2;let S=re(1-_t.dead);_t.r=2.1*S,_t.tag.visible=!1,_t.g.visible=S>0,st(nt(t,le.boss.s,S),0,0,be)}_t.openT=ge==="king"?.35+.35*Math.sin(gt*5):.1,_t.lookT.set(0,-.2,1).normalize(),_t.step(e,0,0),_t.sv+=Math.sin(gt*5)*8*e,_t.place(be.x,be.y,be.z,Ri(le.boss.s)),_t.tag.position.set(be.x,be.y+5.1,be.z),_t.tag.visible=!_t.dead&&ge!=="king"&&le.boss.s<t+70,_t.g.visible=!(_t.dead>1)&&le.boss.s<t+80}if(h&&!B.air){let S=Ai[0];(!S||t-S.s>.45)&&(Ai.unshift({s:t,x:n,w:dt*.62}),Ai.length>Ma&&Ai.pop())}for(let S=0;S<Ma;S++){let E=Ai[Math.min(S,Ai.length-1)];if(!E){tr[S*2]=tr[S*2+1]=0;continue}let T=le.hy(E.s)+.025;Jd.set([le.cx(E.s)+E.x-E.w,T,-E.s,le.cx(E.s)+E.x+E.w,T,-E.s],S*6);let s=(S<Ai.length?1:0)*(1-S/Ma)*($d(E.s)?0:1);tr[S*2]=tr[S*2+1]=s}Ra.attributes.position.needsUpdate=Ra.attributes.al.needsUpdate=!0,Mt.step(e),C_(e),Fd.position.set(Je.x+8,Je.y+13,Je.z+4),Fd.target.position.set(Je.x,Je.y,Je.z-8),fo.position.set(Je.x,-8,Je.z-60),Sa.o.value.set(Je.x,Je.z-60),Sa.t.value=gt;let M=Math.max(0,Math.round(ro));M!==Vd&&(Vd=M,J("num").textContent=xt(M)),ge==="run"&&g_(e),Ud(e),ge==="end"&&J("done").classList.contains("on")?ar.step(e,gt):ge==="dead"&&!J("lg").hidden&&ir.step(e,gt);let b=ge==="run"?B.streak:0;b!==zd&&(zd=b,J("stk").classList.toggle("on",b>2),J("sn").textContent=b);let c=Zi(be.set(Je.x,Je.y+.02,Je.z+dt*.75)),d=(ge==="run"||ge==="feast"||ge==="toking")&&c;if(J("num").style.opacity=d?1:0,c&&(J("num").style.transform=`translate(${c.x.toFixed(1)}px,${Math.min(innerHeight-40,c.y-6).toFixed(1)}px) translate(-50%,0) scale(${1+re(De.sq,0,.4)*.7})`),c){let S=Zi(be.set(Je.x-dt,Je.y+dt,Je.z)),E=Zi(be.set(Je.x+dt,Je.y+dt,Je.z)),T=Zi(be.set(Je.x,Je.y+dt*1.75,Je.z));S&&E&&T&&Od(e,S.x,E.x,T.y,Math.min(innerHeight-40,c.y-6),ge!=="home"&&ge!=="end"&&ge!=="king",A_())}J("pb").firstChild.style.transform=`scaleX(${(ge==="home"?0:re(t/le.end)).toFixed(3)})`,ci>0&&(ci-=e);let w=ge==="run"&&B.health<.6?re(.75-B.health,.1,.5)*(1+.5*Math.sin(gt*11)):0;J("bad").style.opacity=Math.max(re(ci*1.6),w),J("mg").style.opacity=a>0?re(a*2):0;let U=xt(Ue.coins+(ge==="home"||ge==="dead"||ge==="skins"?0:Math.floor(B.coins)));J("cn").textContent!==U&&(J("cn").textContent=U)}var Wd={egg:.3,donut:.75,cupcake:.95,starfish:.4};function Xd(e,t,n,i,a=.8,r=-1){e.s>B.s+58||(e.tag||(e.tag=cr(xt(e.v),a,{pill:"#ffffff",line:0,fill:"#2b1238"}),pt.add(e.tag),ba.push(e.tag),e.tag.it=e,e.tag.i=r),e.tag.position.set(t.x,t.y+n+.4,t.z),e.tag.visible=ge!=="end",e.tag.material.color.set(i?"#a8ff7a":"#ff8a94"))}function w_(){for(let e=ba.length-1;e>=0;e--){let t=ba[e];(t.it.st||t.i>=0&&B.eaten[t.i]||t.it.s<B.s-6)&&(pt.remove(t),t.material.dispose(),t.it.tag=null,ba.splice(e,1))}}function C_(e){let t=B.s,n=B.x,i=B.y,a=innerWidth/innerHeight;ao+=((ge==="home"||ge==="end"||ge==="skins"?1:0)-ao)*bt(e,ge==="end"?3.4:3);let o=Qs(0,1,ao),h=dt+(ge==="feast"?.3:0),u=a<1?1:0,f=(u?6.6+(.62-Math.min(.62,a))*9:7.4)+h*2.5,l=(u?4.9:4.5)+h*1.9;va+=(((ge==="king"||ge==="toking"?1:0)?1.25:1)-va)*bt(e,3),st(t-f*va,n*.62,l*va+i*.35,be),be.y=le.hy(t)+l*va+i*.35;let x=st(t+6,n*.45,.5,b_),p=dt+.2,M=(u?5.2:4.4)*p+1.6,b=Math.sin(gt*.35)*.22*o,c=Bn.set(Je.x+Math.sin(b)*M,Je.y+p*1.55+.3,Je.z+Math.cos(b)*M),d=c.x,w=c.y,U=c.z;be.set(nt(be.x,d,o),nt(be.y,w,o),nt(be.z,U,o));let S=ge==="end"||o<.5?u?-.55:-.1:u?-.45:-.1;if(x.set(nt(x.x,Je.x,o),nt(x.y,Je.y+p*(.62+S),o),nt(x.z,Je.z,o)),nr+=((ge==="king"?1:0)-nr)*bt(e,2.6),nr>.01&&le.boss){let T=Qs(0,1,nr),s=(Je.z-le.boss.s)/2,A=1+Math.max(0,.5-a)*1.5;be.lerp(Bn.set(Je.x+(u?13:8)*A,Je.y+(u?5.8:4.4)*A,s+(u?10.5:6)*A),T),x.lerp(Bn.set(Je.x-.2,Je.y+(u?.2:1.6),s-.2),T)}eo.copy(be),ut=Math.max(0,ut-e*1.4);let E=ut*ut*1.6;wn.position.set(eo.x+Math.sin(gt*71)*E,eo.y+Math.sin(gt*83+1)*E,eo.z),wn.lookAt(x),wn.fov=(a<.5?60:56)+re(B.speed-le.speed,0,6)*.9,wn.updateProjectionMatrix(),wn.updateMatrixWorld()}var y_=0,L_=()=>{++y_%15===0&&w_(),Wt.render(pt,wn)};function P_(){J("lv").textContent=`Level ${Ue.n+1}`,J("dots").innerHTML=[0,1,2,3,4].map(e=>`<i class="${e<Ue.n%Xi?"d":e===Ue.n%Xi?"n":""}${e===4?" k":""}"></i>`).join("")}var D_=[["Size","M12 3v18M3 12h18"],["Appetite","M7 3v7a2 2 0 004 0V3M9 12v9M16 3c-2 2-2 7 0 9v9"],["Coins","M12 4a8 8 0 100 16 8 8 0 000-16M12 8v8"]];function Ol(){J("num").style.opacity=0;for(let e of document.querySelectorAll(".over,#tap,#hp,#tip,#stk"))e.classList.remove("on");J("prog").classList.remove("on"),J("home").classList.add("on"),J("hand").hidden=Ue.n>2,De.g.visible=!0,P_(),J("wn").textContent=Ue.n>=Ka.length*Xi&&Ue.own.length===bn.length?"You finished it all! Keep gulping for fun":le.boss?"Boss: King Slime":le.wd.name,J("ups").innerHTML="",D_.forEach(([e,t],n)=>{let i=wd(n,Ue.up[n]),a=document.createElement("button");a.className="up gum u"+n,a.disabled=Ue.coins<i||Ue.up[n]>=60,a.innerHTML=`<svg viewBox="0 0 24 24"><path d="${t}"/></svg><b>${e}</b><small>Level ${Ue.up[n]+1}</small><span><i class="ci"></i>${Ue.up[n]>=60?"Max":xt(i)}</span>`,a.onclick=()=>{ge!=="home"||Ue.coins<i||(da(),Ue.coins-=i,Ue.up[n]++,ri(),ze.up(2),De.punch(8),Mt.burst(An(1),["#ffe14a","#fff",yn().a],24,5,.26,.8),eu(),n===1&&jd(),Ol())},J("ups").append(a)}),J("dr").lastChild.textContent="Grow to "+xt(B.goal),J("sk").classList.toggle("new",Ue.seen<Ue.own.length)}var sr=0;function U_(){sr=Ad(le,B,Qn,hl(Ue.up)),Ue.coins+=sr,Ue.n++,Ue.tries=0;let e=!B.hits,t=Math.floor(B.top),n=t>Ue.best;Ue.best=Math.max(Ue.best,t);let i=bn.findIndex((o,h)=>!Ue.own.includes(h)),a=Ue.fill,r=-1;i>=0&&(Ue.fill+=Math.round(18+Qn*7),Ue.fill>=100&&(Ue.fill=0,Ue.own.push(i),r=i)),$c(Ue.best),ri(),J("prog").classList.remove("on"),Qa(J("rt"),le.boss?"King gulped!":Qn>=5?"Mega feast!":Qn>=3?"Great feast!":"Level done!"),J("rm").textContent="\xD7"+Qn,J("rs").textContent=xt(t),J("rb").textContent=e?"No hits! Bonus":n?"New best size!":"Best "+xt(Ue.best),J("rc").textContent="+"+xt(sr),J("x2").hidden=!Yc(),J("nw").hidden=i<0,i>=0&&(ar.picture(ru(i)),ar.f=ar.fT=a/100,En(()=>ar.fT=(r>=0?104:Ue.fill)/100,450),J("nt").textContent=r>=0?`New slime: ${bn[i].name}!`:"Next slime",J("np").textContent=(r>=0?100:Ue.fill)+"%",r>=0&&En(()=>{Wa();let o=J("ns").getBoundingClientRect();N_(o.left+o.width/2,o.top+o.height/2)},1100)),J("use").hidden=r<0,J("use").onclick=()=>{r<0||(Ue.skin=r,ri(),De.skin(bn[r]),Nl(),De.punch(8),ze.up(3),J("use").hidden=!0)},J("done").classList.add("on")}var N_=(e,t)=>{for(let n=0;n<26;n++){let i=document.createElement("i");i.className="cf",i.style.cssText=`left:${e}px;top:${t}px;background:${Gr(["#ff5fa2","#ffd21f","#58d64a","#2f9bff","#b05cff"])};--x:${ft(-170,170)}px;--y:${ft(-210,120)}px;--r:${ft(-500,500)}deg`,i.onanimationend=()=>i.remove(),J("fl").append(i)}},Aa=new na,Fl=new ki(30,1,.1,20),vl={},Zn=null;Hr(Wt,Aa,.9);Aa.add(new wr("#fff","#ffe0f0",1.2));{let e=new Oa("#fff",2);e.position.set(2,4,4),Aa.add(e)}Fl.position.set(0,1.5,5.4);Fl.lookAt(0,.82,0);function ru(e){if(vl[e])return vl[e];Zn||=new bi(Aa,!0),Zn.skin(bn[e]),Zn.r=.98,Zn.lookT.set(.2,.1,1).normalize(),Zn.look.copy(Zn.lookT),Zn.blink=2,Zn.u.t.value=2,Zn.step(.001),Zn.place(0,0,0,.25);let t=220,n=Wt.getPixelRatio(),i=Wt.getSize(new Gt),a=document.createElement("canvas");a.width=a.height=t;let r=Wt.shadowMap.enabled;Wt.setPixelRatio(1),Wt.setSize(t,t,!1),Wt.setClearColor("#ffffff",0);let o=a.getContext("2d",{willReadFrequently:!0}),h=x=>(Aa.background=new ke(x),Wt.render(Aa,Fl),o.drawImage(Wt.domElement,0,0),o.getImageData(0,0,t,t)),u=h("#000"),f=h("#fff"),l=u.data,g=f.data;for(let x=0;x<l.length;x+=4){let p=1-re((g[x]+g[x+1]+g[x+2]-l[x]-l[x+1]-l[x+2])/765);for(let M=0;M<3;M++)l[x+M]=p>.01?Math.min(255,l[x+M]/p):0;l[x+3]=p*255}return o.putImageData(u,0,0),Wt.shadowMap.enabled=r,Wt.setPixelRatio(n),Wt.setSize(i.x,i.y,!1),Wt.render(pt,wn),vl[e]=a.toDataURL()}function I_(){if(ge!=="home")return;Vi(),J("home").classList.remove("on"),J("skin").classList.add("on"),J("top").style.visibility="hidden",ge="skins",Ue.seen=Ue.own.length,ri(),J("sg").innerHTML="",J("sc").textContent=`${Ue.own.length}/${bn.length}`;let e=bn.map((n,i)=>{let a=document.createElement("button"),r=Ue.own.includes(i);return a.className=r?i===Ue.skin?"s":"":"l",a.disabled=!r,a.setAttribute("aria-label",r?n.name:"Not won yet"),a.innerHTML="<img alt=''>",a.onclick=()=>{Ue.skin=i,ri(),Vi(),ze.squeak(),De.skin(bn[i]),yl.c.value.set(n.a),Nl();for(let o of J("sg").children)o.classList.remove("s");a.classList.add("s")},J("sg").append(a),a}),t=n=>{ge!=="skins"||n>=bn.length||(e[n].firstChild.src=ru(n),En(()=>t(n+1),16))};t(0)}var ou=()=>{ge==="skins"&&(Vi(),ge="home",J("top").style.visibility="",Ol())};async function Rl(){Ta||!J("done").classList.contains("on")||(Ta=!0,Vi(),Ue.n>2&&Ue.n%2&&await Kc(),Ta=!1,Ul(Ue.n))}J("nx").onclick=Rl;J("again").onclick=()=>{ge==="dead"&&(Vi(),Ul(Ue.n))};J("sk").onclick=I_;J("sx").onclick=ou;J("x2").onclick=async()=>{if(Ta)return;Ta=!0;let e=await Zc("double-coins");Ta=!1,e&&!J("x2").hidden&&(Ue.coins+=sr,J("rc").textContent="+"+xt(sr*2),Xa(),Wa(),ri(),J("x2").hidden=!0)};J("ti").firstChild.innerHTML=Nd();J("sk").innerHTML=Id();Qa(J("tap"),"Tap tap tap!",1);Qa(J("sh"),"Slimes");var fi=null,wl=0,lo=0,Jn={},O_=()=>Math.min(innerWidth,620);J("c").addEventListener("pointerdown",e=>{if(!fn.paused){if(da(),ge==="king")return iu();if(!(fi!==null&&e.pointerId!==fi)){fi=e.pointerId;try{J("c").setPointerCapture(fi)}catch{}wl=e.clientX,lo=B.tx,bl()}}});addEventListener("pointermove",e=>{if(!(fn.paused||ge!=="run"&&ge!=="home"))if(e.pointerId===fi){let t=lo+(e.clientX-wl)/O_()*Oe*2.5,n=B.lim;B.tx=re(t,-n,n),B.tx!==t&&(lo=B.tx,wl=e.clientX)}else e.pointerType==="mouse"&&fi===null&&ge==="run"&&(B.tx=(e.clientX/innerWidth-.5)*2*Math.max(1,innerWidth/900)*Oe)});var su=e=>{e.pointerId===fi&&(fi=null)};addEventListener("pointerup",su);addEventListener("pointercancel",su);J("home").addEventListener("pointerdown",e=>{if(e.target.closest("button"))return;let t=new PointerEvent("pointerdown",{pointerId:e.pointerId,clientX:e.clientX,clientY:e.clientY,pointerType:e.pointerType});J("c").dispatchEvent(t)});addEventListener("keydown",e=>{if(fn.paused||(da(),Jn[e.key]=1,e.repeat))return;let t=e.key==="Enter"||e.key===" ";e.key==="Escape"?ge==="skins"?ou():J("done").classList.contains("on")?Rl():ge==="dead"&&J("again").click():ge==="king"&&t?iu():t&&document.activeElement?.tagName!=="BUTTON"?ge==="home"?bl():J("done").classList.contains("on")?Rl():ge==="dead"&&J("lose").classList.contains("on")&&J("again").click():ge==="home"&&/Arrow(Left|Right|Up)/.test(e.key)&&bl()});addEventListener("keyup",e=>delete Jn[e.key]);addEventListener("blur",()=>{for(let e in Jn)delete Jn[e]});var F_=e=>{if(ge!=="run")return;let t=(Jn.ArrowRight||Jn.d?1:0)-(Jn.ArrowLeft||Jn.a?1:0);t&&(B.tx+=t*e*9,lo=B.tx)};Jc({key:"gulpy",audio:rl,font:"Lilita One",get save(){return Ue},set save(e){Ue=e},clean:e=>{let t=Array.isArray(e.own)?bn.map((n,i)=>i).filter(n=>n===0||e.own.includes(n)):[0];return{v:1,n:vi(e.n,0,1e6),coins:vi(e.coins),up:[0,1,2].map(n=>vi(e.up?.[n],0,60)),own:t,skin:t.includes(e.skin)?e.skin:0,fill:vi(e.fill,0,99),seen:vi(e.seen,1,20),best:vi(e.best),tries:vi(e.tries,0,99)}},start:()=>Ul(Ue.n),step:R_,draw:L_,slower:e=>{e<.8&&(Wt.shadowMap.enabled=!1,pt.traverse(t=>t.material&&(t.material.needsUpdate=!0)))},release:()=>{fi=null;for(let e in Jn)delete Jn[e]},resize:(e,t,n)=>{Wt.setPixelRatio(n),Wt.setSize(e,t,!1),wn.aspect=e/t,to.asp.value=e/t,wn.updateProjectionMatrix(),Mt.resize(t,n,wn.fov)}});
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
