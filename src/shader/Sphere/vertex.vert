varying vec2 vUv;
varying vec3 vNormal;

uniform float uTime;
uniform float uStrengthX;
uniform float uStrengthY;

void main() {
    // vec3 newPosition = position;
    // newPosition.x += sin((uTime / 10.0) * uStrengthX);
    // newPosition.y += cos((uTime / 10.0) * uStrengthY);
    gl_Position = projectionMatrix * modelViewMatrix* vec4(position, 1.0);
    vUv = uv;
    vNormal = normal;
}