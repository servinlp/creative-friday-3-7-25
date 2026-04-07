precision mediump float;

varying vec2 vUv;
varying vec3 v3n;
varying vec3 vWorldp;

uniform float uTime;
uniform sampler2D u_tex;
uniform sampler2D uTextureOne;
uniform sampler2D uTextureTwo;
uniform sampler2D uTextureThree;
uniform sampler2D uTextureFour;
uniform sampler2D uTextureFive;
uniform sampler2D uTextureSix;

    //	Simplex 3D Noise 
//	by Ian McEwan, Ashima Arts
//
vec4 permute(vec4 x){return mod(((x*34.0)+1.0)*x, 289.0);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159 - 0.85373472095314 * r;}

float snoise(vec3 v){ 
  const vec2  C = vec2(1.0/6.0, 1.0/3.0) ;
  const vec4  D = vec4(0.0, 0.5, 1.0, 2.0);

// First corner
  vec3 i  = floor(v + dot(v, C.yyy) );
  vec3 x0 =   v - i + dot(i, C.xxx) ;

// Other corners
  vec3 g = step(x0.yzx, x0.xyz);
  vec3 l = 1.0 - g;
  vec3 i1 = min( g.xyz, l.zxy );
  vec3 i2 = max( g.xyz, l.zxy );

  //  x0 = x0 - 0. + 0.0 * C 
  vec3 x1 = x0 - i1 + 1.0 * C.xxx;
  vec3 x2 = x0 - i2 + 2.0 * C.xxx;
  vec3 x3 = x0 - 1. + 3.0 * C.xxx;

// Permutations
  i = mod(i, 289.0 ); 
  vec4 p = permute( permute( permute( 
             i.z + vec4(0.0, i1.z, i2.z, 1.0 ))
           + i.y + vec4(0.0, i1.y, i2.y, 1.0 )) 
           + i.x + vec4(0.0, i1.x, i2.x, 1.0 ));

// Gradients
// ( N*N points uniformly over a square, mapped onto an octahedron.)
  float n_ = 1.0/7.0; // N=7
  vec3  ns = n_ * D.wyz - D.xzx;

  vec4 j = p - 49.0 * floor(p * ns.z *ns.z);  //  mod(p,N*N)

  vec4 x_ = floor(j * ns.z);
  vec4 y_ = floor(j - 7.0 * x_ );    // mod(j,N)

  vec4 x = x_ *ns.x + ns.yyyy;
  vec4 y = y_ *ns.x + ns.yyyy;
  vec4 h = 1.0 - abs(x) - abs(y);

  vec4 b0 = vec4( x.xy, y.xy );
  vec4 b1 = vec4( x.zw, y.zw );

  vec4 s0 = floor(b0)*2.0 + 1.0;
  vec4 s1 = floor(b1)*2.0 + 1.0;
  vec4 sh = -step(h, vec4(0.0));

  vec4 a0 = b0.xzyw + s0.xzyw*sh.xxyy ;
  vec4 a1 = b1.xzyw + s1.xzyw*sh.zzww ;

  vec3 p0 = vec3(a0.xy,h.x);
  vec3 p1 = vec3(a0.zw,h.y);
  vec3 p2 = vec3(a1.xy,h.z);
  vec3 p3 = vec3(a1.zw,h.w);

//Normalise gradients
  vec4 norm = taylorInvSqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2, p2), dot(p3,p3)));
  p0 *= norm.x;
  p1 *= norm.y;
  p2 *= norm.z;
  p3 *= norm.w;

// Mix final noise value
  vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
  m = m * m;
  return 42.0 * dot( m*m, vec4( dot(p0,x0), dot(p1,x1), 
                                dot(p2,x2), dot(p3,x3) ) );
}



void main() {

    vec3 nois = vWorldp*.005;
    nois.z += uTime*0.3;

      float n = snoise(nois) + 0.5;
    //   v3n=vec3(n,n,n);

    // vec4 color = texture2D(uTextureOne, vec2(0.0, n));
    vec4 color = vec4(0.0);

    vec4 colorOne = texture2D(uTextureOne, vec2(0.0, n));
    vec4 colorTwo = texture2D(uTextureTwo, vec2(0.0, n));
    vec4 colorThree = texture2D(uTextureThree, vec2(0.0, n));
    vec4 colorFour = texture2D(uTextureFour, vec2(0.0, n));
    vec4 colorFive = texture2D(uTextureFive, vec2(0.0, n));
    vec4 colorSix = texture2D(uTextureSix, vec2(0.0, n));


// color = mix( colorSix, color, (clamp(uTime, 4.0, 6.0)-4.0)/2.0);
color = mix( colorFive, colorSix, (clamp(uTime, 8.0, 10.0)-8.0)/2.0);
    color = mix( colorFour, color, (clamp(uTime, 6.0, 8.0)-6.0)/2.0);

    color = mix(colorThree, color, (clamp(uTime, 4.0, 6.0)-4.0)/2.0);
    color = mix(colorTwo, color, (clamp(uTime, 2.0, 4.0)-2.0)/2.0);
    color = mix(colorOne, color, min(uTime, 2.0)/2.0);

    gl_FragColor  = vec4(v3n,1.0);
    gl_FragColor  = vec4(vWorldp, 1.0);
    gl_FragColor = vec4(vec3(n), 1.0);
    gl_FragColor = color;

}