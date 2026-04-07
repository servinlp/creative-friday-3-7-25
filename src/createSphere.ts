import {
  Box3,
  CanvasTexture,
  Group,
  Mesh,
  PlaneGeometry,
  ShaderMaterial,
  Texture,
  Vector3,
} from "three";
// @ts-ignore
import fragmentShader from "./shader/NewSphere/NewSphere.frag";
// @ts-ignore
import vertexShader from "./shader/NewSphere/NewSphere.vert";

const w = 0.1;

export const createSphere = (gradient: CanvasTexture[]) => {
  const group = new Group();

  const front = buildMesh();
  const fg = new Group();
  fg.add(front);

  const back = buildMesh();
  const bg = new Group();
  bg.add(back);
  bg.position.z = -w;
  bg.rotation.y = Math.PI;

  const right = buildMesh();
  const rg = new Group();
  rg.add(right);
  rg.position.z = -(w / 2);
  rg.position.x = w / 2;
  rg.rotation.y = Math.PI / 2;

  const left = buildMesh();
  const lg = new Group();
  lg.add(left);
  lg.position.z = -(w / 2);
  lg.position.x = -(w / 2);
  lg.rotation.y = -Math.PI / 2;

  const top = buildMesh();
  const tg = new Group();
  tg.add(top);
  tg.position.z = -(w / 2);
  tg.position.y = w / 2;
  tg.rotation.x = -Math.PI / 2;

  const bot = buildMesh();
  const bog = new Group();
  bog.add(bot);
  bog.position.z = -(w / 2);
  bog.position.y = -(w / 2);
  bog.rotation.x = Math.PI / 2;

  group.add(fg);
  group.add(bg);
  group.add(lg);
  group.add(rg);
  group.add(tg);
  group.add(bog);

  const sides = [
    ...fg.children,
    ...bg.children,
    ...rg.children,
    ...lg.children,
    ...tg.children,
    ...bog.children,
  ];

  //   group.position.x = 50;
  const resize = () => {
    var cnt = centerPosition(group);
    var localCenter = new Vector3();
    console.log(cnt);
    // localCenter.x += 500;
    for (let index = 0; index < sides.length; index++) {
      const element = sides[index];
      element.worldToLocal(localCenter.copy(cnt));
      //   element.position.x += 1;
      element.material.uniforms["wTl"].value = localCenter;
      element.material.uniforms["ps"].value = element.position;
      element.material.uniforms["uTextureOne"].value = gradient[0];
      element.material.uniforms["uTextureTwo"].value = gradient[1];
      element.material.uniforms["uTextureThree"].value = gradient[2];
      element.material.uniforms["uTextureFour"].value = gradient[3];
      element.material.uniforms["uTextureFive"].value = gradient[4];
      element.material.uniforms["uTextureSix"].value = gradient[5];
    }
  };
  resize();

  return group;
  return { group, resize };
};

function buildMesh() {
  let geometry = new PlaneGeometry(w, w, 50, 50);
  const uniforms = {
    // u_tex: { value: t },
    wTl: { value: new Vector3() },
    ps: { value: new Vector3() },
    // uTexture: { value: new Texture() },
    uTextureOne: { value: new Texture() },
    uTextureTwo: { value: new Texture() },
    uTextureThree: { value: new Texture() },
    uTextureFour: { value: new Texture() },
    uTextureFive: { value: new Texture() },
    uTextureSix: { value: new Texture() },
    uTime: { value: 0 },
  };
  let material = new ShaderMaterial({
    uniforms: uniforms,
    fragmentShader: fragmentShader,
    vertexShader: vertexShader,
    wireframe: false,
  });

  const mesh = new Mesh(geometry, material);
  return mesh;
}

function centerPosition(g: Group) {
  const bbox = new Box3();
  bbox.expandByObject(g);
  var center = new Vector3();
  bbox.getCenter(center);
  return center;
}
