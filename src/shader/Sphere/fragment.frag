precision mediump float;

varying vec2 vUv;
varying vec3 vNormal;

uniform vec3 uColor;
uniform sampler2D uGradient;
uniform float uTime;

#include "lygia/generative/pnoise.glsl"

void main () {
    float d = pnoise(vec3(vUv * 5., uTime), vec3(1.2, 3.4, 5.6));// * 0.5 + 0.5;
    // float d = pnoise(vec4(vNormal, uTime), vec4(1.2, 3.4, 5.6, 10.0));// * 0.5 + 0.5;
    float y = vUv.y + d;//sin(uTime * (vUv.x * 0.1));
    vec4 text = texture2D(uGradient, vec2(0.0, vUv.y));
    gl_FragColor = vec4(vec3(uColor), 1.0);
    gl_FragColor = text;
    gl_FragColor = vec4(vec3(d), 1.0);
    // gl_FragColor = vec4(vNormal, 1.0);
}