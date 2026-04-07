import { getProject, types, val } from "@theatre/core";
import studio from "@theatre/studio";
import "./style.css";
import {
  AxesHelper,
  BoxGeometry,
  Clock,
  Color,
  DirectionalLight,
  Group,
  HemisphereLight,
  Mesh,
  MeshStandardMaterial,
  OrthographicCamera,
  PerspectiveCamera,
  PlaneGeometry,
  Scene,
  ShaderMaterial,
  SphereGeometry,
  Texture,
  TextureLoader,
  Vector2,
  WebGLRenderer,
  WebGLRenderTarget,
} from "three";
import { OrbitControls } from "three-stdlib";

// @ts-ignore
import CompositionFragmentShader from "./shader/composition/fragment.frag";
// @ts-ignore
import CompositionVertexShader from "./shader/composition/vertex.vert";
// @ts-ignore
import GaussianBlurFragmentShader from "./shader/GaussianBlur/fragment.frag";
// @ts-ignore
import GaussianBlurVertexShader from "./shader/GaussianBlur/vertex.vert";
// @ts-ignore
import ContrastFragmentShader from "./shader/Contrast/fragment.frag";
// @ts-ignore
import ContrastVertexShader from "./shader/Contrast/vertex.vert";
// @ts-ignore
import SphereFragmentShader from "./shader/Sphere/fragment.frag";
// @ts-ignore
import SphereVertexShader from "./shader/Sphere/vertex.vert";
import { createGradient } from "./createGradient";
import { createSphere } from "./createSphere";
import { degToRad, radToDeg } from "three/src/math/MathUtils";
import projectState from "./Creative-friday.theatre-project-state.json";

import { FFmpeg } from "@ffmpeg/ffmpeg";
import { fetchFile, toBlobURL } from "@ffmpeg/util";

studio.initialize();

const blurRadius = 30;
const framerate = 30;
const animationDuration = 12;

const camera = new PerspectiveCamera(
  70,
  window.innerWidth / window.innerHeight,
  0.1,
  2000,
);

camera.position.z = 800;

const scene = new Scene();

const renderer = new WebGLRenderer({
  antialias: true,
  preserveDrawingBuffer: true,
});
renderer.setPixelRatio(window.devicePixelRatio);
document.body.appendChild(renderer.domElement);

new OrbitControls(camera, renderer.domElement);

const hemLight = new HemisphereLight();
const dirLight = new DirectionalLight();

dirLight.position.set(2, 2, 1);

scene.add(hemLight, dirLight);

const axesHelper = new AxesHelper(1000);
// scene.add(axesHelper);

// FBO 1
const width = window.innerWidth;
const height = window.innerHeight;
const fbo_1 = new WebGLRenderTarget(width, height);

// const gradientTexture = createGradient([
//   // 7
//   // {
//   //   stop: 0,
//   //   color: "#5F7975",
//   // },
//   // {
//   //   stop: 0.33,
//   //   color: "#A8A783",
//   // },
//   // {
//   //   stop: 0.66,
//   //   color: "#CAC6A4",
//   // },
//   // {
//   //   stop: 1,
//   //   color: "#F3E6C6",
//   // },
//   // 6
//   // {
//   //   stop: 0,
//   //   color: "#1A1A1A",
//   // },
//   // {
//   //   stop: 0.25,
//   //   color: "#3B4553",
//   // },
//   // {
//   //   stop: 0.5,
//   //   color: "#687B8A",
//   // },
//   // {
//   //   stop: 0.75,
//   //   color: "#A3BAC7",
//   // },
//   // {
//   //   stop: 1,
//   //   color: "#F0F0F0",
//   // },
//   // 5
//   // {
//   //   stop: 0,
//   //   color: "#201920",
//   // },
//   // {
//   //   stop: 0.33,
//   //   color: "#BB483C",
//   // },
//   // {
//   //   stop: 0.66,
//   //   color: "#F18456",
//   // },
//   // {
//   //   stop: 1,
//   //   color: "#EDE7C9",
//   // },
//   // 4
//   // {
//   //   stop: 0,
//   //   color: "#09142A",
//   // },
//   // {
//   //   stop: 0.25,
//   //   color: "#28626D",
//   // },
//   // {
//   //   stop: 0.5,
//   //   color: "#9FBFC6",
//   // },
//   // {
//   //   stop: 0.75,
//   //   color: "#C1D4DA",
//   // },
//   // {
//   //   stop: 1,
//   //   color: "#DDE3E6",
//   // },
//   // 3
//   // {
//   //   stop: 0,
//   //   color: "#E8E4E0",
//   // },
//   // {
//   //   stop: 0.5,
//   //   color: "#EEBB88",
//   // },
//   // {
//   //   stop: 1,
//   //   color: "#20392C",
//   // },
//   // 2
//   // {
//   //   stop: 0,
//   //   color: "#ffbc68",
//   // },
//   // {
//   //   stop: 0.4,
//   //   color: "#ffbc68",
//   // },
//   // {
//   //   stop: 0.6,
//   //   color: "#ff5600",
//   // },
//   // {
//   //   stop: 0.8,
//   //   color: "#ff0053",
//   // },
//   // 1
//   // {
//   //   stop: 0,
//   //   color: "#01AEBC",
//   // },
//   // {
//   //   stop: 0.33,
//   //   color: "#64BFB6",
//   // },
//   // {
//   //   stop: 0.66,
//   //   color: "#A3CAB9",
//   // },
//   // {
//   //   stop: 1,
//   //   color: "#F5DBC0",
//   // },
// ]);

const gradientTexture1 = createGradient([
  {
    stop: 0,
    color: "#ffbc68",
  },
  {
    stop: 0.4,
    color: "#ffbc68",
  },
  {
    stop: 0.6,
    color: "#ff5600",
  },
  {
    stop: 0.8,
    color: "#ff0053",
  },
]);
const gradientTexture2 = createGradient([
  {
    stop: 0,
    color: "#E8E4E0",
  },
  {
    stop: 0.5,
    color: "#EEBB88",
  },
  {
    stop: 1,
    color: "#20392C",
  },
]);
const gradientTexture3 = createGradient([
  {
    stop: 0,
    color: "#09142A",
  },
  {
    stop: 0.25,
    color: "#28626D",
  },
  {
    stop: 0.5,
    color: "#9FBFC6",
  },
  {
    stop: 0.75,
    color: "#C1D4DA",
  },
  {
    stop: 1,
    color: "#DDE3E6",
  },
]);
const gradientTexture4 = createGradient([
  {
    stop: 0,
    color: "#201920",
  },
  {
    stop: 0.33,
    color: "#BB483C",
  },
  {
    stop: 0.66,
    color: "#F18456",
  },
  {
    stop: 1,
    color: "#EDE7C9",
  },
]);
const gradientTexture5 = createGradient([
  {
    stop: 0,
    color: "#1A1A1A",
  },
  {
    stop: 0.25,
    color: "#3B4553",
  },
  {
    stop: 0.5,
    color: "#687B8A",
  },
  {
    stop: 0.75,
    color: "#A3BAC7",
  },
  {
    stop: 1,
    color: "#F0F0F0",
  },
]);
const gradientTexture6 = createGradient([
  {
    stop: 0,
    color: "#5F7975",
  },
  {
    stop: 0.33,
    color: "#A8A783",
  },
  {
    stop: 0.66,
    color: "#CAC6A4",
  },
  {
    stop: 1,
    color: "#F3E6C6",
  },
]);

// console.log(gradientTexture);

const sphereGeometry = new SphereGeometry(1, 32, 16);
const boxGeometry = new BoxGeometry(1, 1, 1);
const sphereMaterial = new MeshStandardMaterial({ color: "#07BEB8" });
// const sphereShaderMaterial = new ShaderMaterial({
//   vertexShader: SphereVertexShader,
//   fragmentShader: SphereFragmentShader,
//   uniforms: {
//     uGradient: {
//       value: gradientTexture,
//     },
//     uTime: {
//       value: 0,
//     },
//   },
// });
// const sphere = new Mesh(sphereGeometry, sphereShaderMaterial);

// scene.add(sphere);

const gradientTexture = [
  gradientTexture1,
  gradientTexture2,
  gradientTexture3,
  gradientTexture4,
  gradientTexture5,
  gradientTexture6,
];

const sphereGroup = new Group();
const sphereOne = createSphere(gradientTexture);
const sphereTwo = createSphere(gradientTexture);
const sphereThree = createSphere(gradientTexture);
sphereGroup.add(sphereOne, sphereTwo, sphereThree);
scene.add(sphereGroup);

const palette = ["#07BEB8", "#3DCCC7", "#68D8D6", "#9CEAEF", "#C4FFF9"];
const spheres: Mesh<SphereGeometry, ShaderMaterial>[] = [];

// for (let i = 0; i < 10; i++) {
//   const sphereShaderMaterial = new ShaderMaterial({
//     vertexShader: SphereVertexShader,
//     fragmentShader: SphereFragmentShader,
//     uniforms: {
//       uColor: {
//         value: new Color(palette[Math.floor(Math.random() * palette.length)]),
//       },
//       uTime: {
//         value: null,
//       },
//       uStrengthX: {
//         value: (Math.random() - 0.5) * 10,
//       },
//       uStrengthY: {
//         value: (Math.random() - 0.5) * 10,
//       },
//     },
//   });
//   const _sphere = new Mesh(sphereGeometry, sphereShaderMaterial);

//   const scale = Math.random() * 0.7;
//   _sphere.scale.set(scale, scale, scale);
//   const x = (Math.random() - 0.5) * 4;
//   const y = (Math.random() - 0.5) * 4;
//   const z = (Math.random() - 0.5) * 4;
//   _sphere.position.set(x, y, z);
//   scene.add(_sphere);
//   spheres.push(_sphere);
// }

// Apply Gaussian blur
const weight: number[] = [];
let t = 0.0;

for (let i = blurRadius - 1; i >= 0; i--) {
  let r = 1.0 + 2.0 * i;
  let w = Math.exp((-0.5 * (r * r)) / (blurRadius * blurRadius));
  weight.push(w);
  if (i > 0) {
    w *= 2.0;
  }
  t += w;
}

for (let i = 0; i < weight.length; i++) {
  weight[i] /= t;
}

const fbo_2 = new WebGLRenderTarget(width, height);
const fbo_3 = new WebGLRenderTarget(width, height);

// Composition

// const compositScene = new Scene();
// const compositCamera = new OrthographicCamera(-1, 1, 1, -1, 0.1, 10);
// compositCamera.position.z = 5;

// compositScene.add(compositCamera);

const step = new Vector2(1 / width, 1 / height);

const fboPlaneGeometry = new PlaneGeometry(2, 2);
const defines = {
  BLUR_RADIUS: blurRadius,
};

const commonUniforms = {
  uStep: {
    value: step,
  },
  uWeight: {
    value: weight,
  },
};

const vertical = new Mesh(
  fboPlaneGeometry,
  new ShaderMaterial({
    vertexShader: GaussianBlurVertexShader,
    fragmentShader: GaussianBlurFragmentShader,
    uniforms: {
      uDiffuse: {
        value: fbo_1.texture,
      },
      uStepSize: {
        value: new Vector2(1.0, 0.0),
      },
      ...commonUniforms,
    },
    defines,
  }),
);

const horizontal = new Mesh(
  fboPlaneGeometry,
  new ShaderMaterial({
    vertexShader: GaussianBlurVertexShader,
    fragmentShader: GaussianBlurFragmentShader,
    uniforms: {
      uDiffuse: {
        value: fbo_2.texture,
      },
      uStepSize: {
        value: new Vector2(0.0, 1.0),
      },
      ...commonUniforms,
    },
    defines,
  }),
);

const outputScene = new Scene();

const outputMesh = new Mesh(
  new PlaneGeometry(2, 2),
  new ShaderMaterial({
    vertexShader: ContrastVertexShader,
    fragmentShader: ContrastFragmentShader,
    uniforms: {
      uDiffuse: {
        value: fbo_3.texture,
      },
    },
    transparent: true,
  }),
);

outputScene.add(outputMesh);

// const planeGeometry = new PlaneGeometry(2, 2);
// const planeMaterial = new ShaderMaterial({
//   fragmentShader: CompositionFragmentShader,
//   vertexShader: CompositionVertexShader,
//   uniforms: {
//     uDefaultTexture: {
//       value: fbo_3.texture,
//     },
//   },
//   // wireframe: true,
// });
// const plane = new Mesh(planeGeometry, planeMaterial);

// compositScene.add(plane);

const clock = new Clock();

function tick(): void {
  const time = clock.getElapsedTime();
  // sphereShaderMaterial.uniforms.uTime.value = time;

  //   sphereGroup.traverse((obj) => {
  //     if (obj.isMesh) {
  //       obj.material.uniforms.uTime.value = time;
  //     }
  //   });
  //   spheres.forEach(sphere => {
  //     sphere.material.uniforms.uTime.value = time
  //   })

  renderer.setClearColor(0xffffff, 0.0);
  renderer.setRenderTarget(fbo_1);
  renderer.render(scene, camera);

  renderer.setRenderTarget(fbo_2);
  renderer.render(vertical, camera);

  renderer.setRenderTarget(fbo_3);
  renderer.render(horizontal, camera);

  //output to canvas
  //set the background color here
  renderer.setClearColor(0xe0e7ff, 1.0);
  // renderer.setClearColor("#F3E6C6", 1.0);
  renderer.setRenderTarget(null);
  renderer.render(outputScene, camera);

  //   renderer.setRenderTarget(null);
  //   renderer.render(scene, camera);
  //   renderer.render(compositScene, compositCamera);

  window.requestAnimationFrame(tick);
}

tick();

function resize() {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();

  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  fbo_1.setSize(window.innerWidth, window.innerHeight);
  fbo_2.setSize(window.innerWidth, window.innerHeight);
  fbo_3.setSize(window.innerWidth, window.innerHeight);
}
resize();

window.addEventListener("resize", resize, false);

// Create a project for the animation
const project = getProject("Creative friday", { state: projectState });
// Create a sheet
const sheet = project.sheet("Animated scene");

const sheetSphereOne = sheet.object("Sphere One", {
  position: types.compound({
    x: types.number(sphereOne.position.x),
    y: types.number(sphereOne.position.y),
    z: types.number(sphereOne.position.z),
  }),
});

sheetSphereOne.onValuesChange((values) => {
  const { position } = values;
  //   console.log(position);
  sphereOne.position.set(position.x, position.y, position.z);
  //   resizeOne();
  //   console.log(sheet.sequence);
});

const sheetSphereTwo = sheet.object("Sphere Two", {
  position: types.compound({
    x: types.number(sphereTwo.position.x),
    y: types.number(sphereTwo.position.y),
    z: types.number(sphereTwo.position.z),
  }),
});

sheetSphereTwo.onValuesChange((values) => {
  const { position } = values;
  sphereTwo.position.set(position.x, position.y, position.z);
  //   resizeTwo();
});

const sheetSphereThree = sheet.object("Sphere Three", {
  position: types.compound({
    x: types.number(sphereThree.position.x),
    y: types.number(sphereThree.position.y),
    z: types.number(sphereThree.position.z),
  }),
});

sheetSphereThree.onValuesChange((values) => {
  const { position } = values;
  sphereThree.position.set(position.x, position.y, position.z);
  //   resizeThree();
});

const sheetSphereGroup = sheet.object("sphereGroup", {
  rotation: types.compound({
    x: types.number(sphereGroup.rotation.x),
    y: types.number(sphereGroup.rotation.y),
    z: types.number(sphereGroup.rotation.z),
  }),
});

sheetSphereGroup.onValuesChange((values) => {
  const { rotation } = values;
  sphereGroup.rotation.set(rotation.x, rotation.y, rotation.z);
  //   resizeThree();

  const time = sheet.sequence.position;
  const halveTime = animationDuration / 2;
  const newTime = time > halveTime ? halveTime - (time - halveTime) : time;
  //   console.log(newTime);
  sphereGroup.traverse((obj) => {
    if (obj.isMesh) {
      obj.material.uniforms.uTime.value = newTime;
    }
  });
});

const initFfmpeg = async () => {
  const ffmpeg = new FFmpeg();
  const baseURL = "https://unpkg.com/@ffmpeg/core-mt@0.12.6/dist/esm";

  ffmpeg.on("log", ({ message }) => {
    console.log(message);
  });
  ffmpeg.on("progress", ({ progress, time }) => {
    console.log("progress: ", progress, time);
  });

  await ffmpeg.load({
    coreURL: await toBlobURL(`${baseURL}/ffmpeg-core.js`, "text/javascript"),
    wasmURL: await toBlobURL(`${baseURL}/ffmpeg-core.wasm`, "application/wasm"),
    workerURL: await toBlobURL(
      `${baseURL}/ffmpeg-core.worker.js`,
      "text/javascript",
    ),
  });

  console.log("loaded");

  function captureScreenshot(
    canvas: HTMLCanvasElement,
    fileName: string,
  ): Promise<File> {
    return new Promise((resolve) => {
      canvas.toBlob((blob) => {
        const file = new File([blob!], fileName, { type: "image/jpeg" });
        resolve(file);
      }, "image/jpeg");
    });
  }

  async function videoExport(
    frames: File[],
    fileName: string,
    framerate: number,
  ) {
    try {
      for (let i = 0; i < frames.length; i++) {
        const file = frames[i];
        const name = `${file.name}.${file.type.replace("image/", "")}`;
        await ffmpeg.writeFile(name, await fetchFile(file));
      }

      const folder = await ffmpeg.listDir("./");
      console.log("folder data", folder);

      const framePattern = `frame%0${String(frames.length).length}d.jpeg`;

      await ffmpeg
        .exec([
          "-framerate",
          String(framerate * 2),
          "-i",
          framePattern,
          "-c:v",
          "libx264",
          "-an",
          "-movflags",
          "faststart",
          "-pix_fmt",
          "yuv420p",
          "-color_range",
          "2",
          "-crf",
          "17",
          `${fileName}.mp4`,
        ])
        .catch((err) => {
          if (err.name === "AbortError") {
            console.log(err.message);
          }
        });

      //
      if (!ffmpeg.loaded) return;

      const data = await ffmpeg.readFile(`${fileName}.mp4`);

      for (let i = 0; i < frames.length; i++) {
        const file = frames[i];
        const name = `${file.name}.${file.type.replace("image/", "")}`;
        await ffmpeg.deleteFile(name);
      }

      console.log(data);
      const url = URL.createObjectURL(new Blob([data], { type: "video/mp4" }));

      return url;
    } catch (error) {
      console.error(error);

      return "";
    }
  }

  // @ts-ignore
  window.render = async () => {
    let files: File[] = [];
    const fileName = "test";
    const canvas = renderer.domElement;

    const totalDurationInSeconds = val(sheet.sequence.pointer.length);
    const totalFrames = Math.floor(totalDurationInSeconds * framerate);
    const minNumLegth = String(totalFrames).length;
    console.log(totalDurationInSeconds);
    let currentSnapshotFrame = 0;

    sheet.sequence.position = 0;

    for (let index = 0; index < totalFrames; index++) {
      const timestamp = currentSnapshotFrame / framerate;

      sheet.sequence.position = timestamp;
      console.log(timestamp);
      // await wait();
      files.push(
        await captureScreenshot(
          canvas!,
          `frame${String(currentSnapshotFrame).padStart(minNumLegth, "0")}`,
        ),
      );
      // renderer.render(scene, camera);
      currentSnapshotFrame++;
    }

    const url = await videoExport(files, fileName, framerate);
    // const url = URL.createObjectURL(files[4]);
    console.log(url);

    const aTag = document.createElement("a");
    aTag.href = url!;
    aTag.setAttribute("download", "test.mp4");
    document.body.append(aTag);
    aTag.click();
    aTag.remove();
  };
};

initFfmpeg();
