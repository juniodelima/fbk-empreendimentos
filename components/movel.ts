import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

/* Medidas em metros. O móvel fica parado na origem e quem se move é a câmera. */
export const L = 3.2, A = 2.5, P = 0.42;
const E = 0.03, F = P / 2, T = -P / 2;

export type Acabamento = "madeira" | "areia" | "ardosia" | "escuro";
export type Peca = {
  id: string; geo: THREE.BufferGeometry; mat: Acabamento;
  pos: [number, number, number]; de: [number, number, number]; giro?: [number, number, number];
  inicio: number; dur: number; acao?: "porta" | "gaveta"; enfeite?: boolean;
};

/** Nichos com LED: x0, x1, y0, y1 */
export const NICHOS: [number, number, number, number][] = [
  [-1.6, -0.8, 0.56, 1.0], [-1.6, -0.8, 1.0, 1.9], [-1.6, -0.8, 1.9, 2.5],
  [-0.8, 0, 0.56, 1.35], [0, 0.8, 0.56, 1.35], [-0.8, 0.8, 1.35, 1.85],
  [-0.8, 0, 1.85, 2.5], [0, 0.8, 1.85, 2.5],
  [0.8, 1.6, 0.56, 1.2], [0.8, 1.6, 1.2, 1.95], [0.8, 1.6, 1.95, 2.5],
];

let semente = 7;
const acaso = () => ((semente = (semente * 16807) % 2147483647) / 2147483647);

/** Chapa com quina quebrada e veio contínuo em escala real, ao longo do eixo pedido. */
function chapa(w: number, h: number, d: number, veio: "x" | "y" = "y") {
  const g = new RoundedBoxGeometry(w, h, d, 1, Math.min(0.003, Math.min(w, h, d) / 3));
  const p = g.attributes.position, n = g.attributes.normal, uv = g.attributes.uv;
  const du = acaso(), dv = acaso();
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    const ax = Math.abs(n.getX(i)), ay = Math.abs(n.getY(i)), az = Math.abs(n.getZ(i));
    let a: number, b: number;
    if (veio === "y") { b = ay > ax && ay > az ? z : y; a = ax > az ? z : x; }
    else { b = ax > ay && ax > az ? z : x; a = ay > az ? z : y; }
    uv.setXY(i, a / 3 + du, b / 1.5 + dv);
  }
  return g;
}
const mover = (g: THREE.BufferGeometry, x: number, y: number, z: number) => g.translate(x, y, z);

function caixa(w: number, h: number) {
  const e = 0.016, d = P + 0.02;
  return mergeGeometries([
    mover(chapa(w, e, d), 0, h / 2 - e / 2, 0), mover(chapa(w, e, d), 0, -h / 2 + e / 2, 0),
    mover(chapa(e, h, d), -w / 2 + e / 2, 0, 0), mover(chapa(e, h, d), w / 2 - e / 2, 0, 0),
  ])!;
}

function vaso(perfil: [number, number][]) {
  const c = new THREE.SplineCurve(perfil.map(([r, y]) => new THREE.Vector2(r, y)));
  return new THREE.LatheGeometry(c.getPoints(28), 40);
}

/** Entrega as peças em pequenos lotes, devolvendo o controle ao navegador entre eles. */
export async function criarPecas(): Promise<Peca[]> {
  semente = 7;
  const r: Peca[] = [];
  const add = (p: Peca) => r.push(p);
  const respiro = () => new Promise<void>((ok) => setTimeout(ok, 0));

  // estrutura
  add({ id: "rodape", geo: chapa(L - 0.1, 0.06, P - 0.08, "x"), mat: "escuro", pos: [0, 0.03, -0.02], de: [0, 0, 4.5], inicio: 0.3, dur: 0.9 });
  add({ id: "base", geo: chapa(L, E, P, "x"), mat: "madeira", pos: [0, 0.075, 0], de: [4.5, 0, 1], inicio: 0.4, dur: 0.95 });
  [-1.6, -0.8, 0.8, 1.6].forEach((x, i) =>
    add({ id: "mont" + i, geo: chapa(E, A - 0.09, P), mat: "madeira", pos: [x, (A + 0.09) / 2, 0], de: [0, 3.6, 0], giro: [0, 0, i % 2 ? 0.12 : -0.12], inicio: 0.55 + i * 0.08, dur: 0.95 }));
  add({ id: "meio1", geo: chapa(E, 0.79, P - 0.01), mat: "madeira", pos: [0, 0.955, 0], de: [0, 0, 4.5], giro: [0, 0.6, 0], inicio: 0.95, dur: 0.85 });
  add({ id: "meio2", geo: chapa(E, 0.65, P - 0.01), mat: "madeira", pos: [0, 2.175, 0], de: [0, 2.8, 0], inicio: 1.0, dur: 0.85 });
  add({ id: "topo", geo: chapa(L + E, E, P + 0.004, "x"), mat: "madeira", pos: [0, A, 0], de: [0, 2.6, 0.4], giro: [0.25, 0, 0], inicio: 1.25, dur: 0.85 });
  add({ id: "tampo", geo: chapa(L - E, E, P - 0.004, "x"), mat: "madeira", pos: [0, 0.545, 0], de: [4.8, 0, 0.8], inicio: 0.9, dur: 0.9 });

  await respiro();
  // prateleiras
  ([[-1.2, 1.0], [-1.2, 1.9], [1.2, 1.2], [1.2, 1.95]] as const).forEach(([x, y], i) =>
    add({ id: "prat" + i, geo: chapa(0.8 - E, 0.024, P - 0.012, "x"), mat: "madeira", pos: [x, y, 0], de: [0, 0.3, 3.8], giro: [-0.3, 0, 0], inicio: 1.05 + i * 0.09, dur: 0.85 }));

  await respiro();
  // fundos de madeira
  ([[-1.2, 0.78, 0.44], [-1.2, 1.45, 0.9], [-0.4, 0.955, 0.79], [0.4, 0.955, 0.79], [-0.4, 2.175, 0.65], [0.4, 2.175, 0.65], [1.2, 0.88, 0.64], [1.2, 2.225, 0.55]] as const)
    .forEach(([x, y, h], i) =>
      add({ id: "fundo" + i, geo: chapa(0.8, h, 0.012), mat: "madeira", pos: [x, y, T + 0.008], de: [0, 3.4, 0], inicio: 0.75 + i * 0.06, dur: 0.85 }));

  await respiro();
  // As três chapas da logo: viram o fundo das três caixas laqueadas
  add({ id: "logoA", geo: chapa(1.55, 0.48, 0.02), mat: "areia", pos: [0, 1.6, T + 0.026], de: [0.2, 0.2, 1.1], giro: [0, -0.42, Math.PI / 2 - 0.03], inicio: 0.75, dur: 1.25 });
  add({ id: "logoB", geo: chapa(0.76, 0.72, 0.02), mat: "ardosia", pos: [1.2, 1.575, T + 0.026], de: [-1.6, 0.0, 1.45], giro: [0, 0.38, 0.03], inicio: 0.9, dur: 1.2 });
  add({ id: "logoC", geo: chapa(0.76, 0.57, 0.02), mat: "areia", pos: [-1.2, 2.2, T + 0.026], de: [1.42, -1.48, 1.15], giro: [0.05, -0.5, 0.05], inicio: 1.05, dur: 1.15 });
  add({ id: "cxA", geo: caixa(1.57, 0.5), mat: "areia", pos: [0, 1.6, 0.012], de: [0, 0, 4.2], inicio: 1.4, dur: 0.85 });
  add({ id: "cxB", geo: caixa(0.77, 0.726), mat: "ardosia", pos: [1.2, 1.575, 0.012], de: [0, 0, 4.2], inicio: 1.5, dur: 0.85 });
  add({ id: "cxC", geo: caixa(0.77, 0.575), mat: "areia", pos: [-1.2, 2.2, 0.012], de: [0, 0, 4.2], inicio: 1.6, dur: 0.8 });

  await respiro();
  // porta ripada (a origem fica na dobradiça)
  const pw = 0.76, ph = 0.87, ripas = [mover(chapa(pw, ph, 0.014), pw / 2, 0, 0)];
  const nr = 17, passo = pw / nr;
  for (let i = 0; i < nr; i++) ripas.push(mover(chapa(passo * 0.56, ph, 0.016), passo * (i + 0.5), 0, 0.014));
  add({ id: "porta", geo: mergeGeometries(ripas)!, mat: "madeira", pos: [-1.58, 1.45, F - 0.012], de: [0, 0, 4], giro: [0, -0.7, 0], inicio: 1.6, dur: 0.85, acao: "porta" });

  await respiro();
  // gavetas com corpo
  add({ id: "sombra", geo: chapa(L - 0.06, 0.44, 0.01), mat: "escuro", pos: [0, 0.31, F - 0.09], de: [0, 0, -0.1], inicio: 1.2, dur: 0.4 });
  [-1.2, -0.394, 0.394, 1.2].forEach((x, i) => {
    const w = i % 3 ? 0.776 : 0.762, h = 0.42;
    const g = mergeGeometries([
      mover(chapa(w, h, 0.02), 0, 0, 0),
      mover(chapa(w - 0.06, 0.012, 0.34, "x"), 0, -h / 2 + 0.04, -0.18),
      mover(chapa(0.014, 0.28, 0.34), -w / 2 + 0.036, -0.04, -0.18), mover(chapa(0.014, 0.28, 0.34), w / 2 - 0.036, -0.04, -0.18),
      mover(chapa(w - 0.06, 0.28, 0.014), 0, -0.04, -0.345),
    ])!;
    add({ id: "gav" + i, geo: g, mat: "madeira", pos: [x, 0.3, F - 0.006], de: [0, 0, 3.6], inicio: 1.55 + i * 0.08, dur: 0.8, acao: "gaveta" });
  });

  await respiro();
  // objetos, só depois de montado
  const obj = (id: string, geo: THREE.BufferGeometry, mat: Acabamento, x: number, y: number, z = 0.02, giro?: [number, number, number]) =>
    add({ id, geo, mat, pos: [x, y, z], de: [0, 0, 0], giro, inicio: 2.05, dur: 0.6, enfeite: true });
  obj("vaso1", vaso([[0.0, 0], [0.07, 0.003], [0.115, 0.1], [0.085, 0.2], [0.032, 0.27], [0.04, 0.31]]), "ardosia", -0.42, 1.367);
  obj("vaso2", vaso([[0.0, 0], [0.05, 0.003], [0.075, 0.06], [0.055, 0.13], [0.03, 0.16]]), "escuro", -0.2, 1.367, 0.07);
  obj("tigela", vaso([[0.0, 0], [0.05, 0.004], [0.12, 0.045], [0.17, 0.1], [0.163, 0.1], [0.11, 0.05], [0.0, 0.018]]), "areia", 1.2, 0.562);
  obj("vaso3", vaso([[0.0, 0], [0.055, 0.003], [0.06, 0.12], [0.06, 0.26], [0.045, 0.3], [0.05, 0.33]]), "areia", 1.33, 1.23);
  const livro = (x: number, y: number, seq: [number, number, Acabamento][], k: string) => {
    let dx = 0;
    seq.forEach(([w, h, m], i) => { obj(k + i, chapa(w, h, 0.17), m, x + dx + w / 2, y + h / 2, 0.0); dx += w + 0.003; });
  };
  livro(-0.7, 0.56, [[0.035, 0.27, "areia"], [0.028, 0.25, "escuro"], [0.042, 0.29, "ardosia"], [0.03, 0.24, "areia"], [0.036, 0.27, "escuro"]], "lvA");
  livro(0.36, 1.865, [[0.03, 0.25, "ardosia"], [0.04, 0.28, "escuro"], [0.03, 0.26, "areia"], [0.034, 0.24, "ardosia"]], "lvB");
  obj("deit1", chapa(0.27, 0.035, 0.19), "escuro", 0.42, 0.578);
  obj("deit2", chapa(0.24, 0.03, 0.17), "areia", 0.43, 0.611, 0.02);
  return r;
}

/** Luz de LED calculada no próprio material: clara nos nichos, halo na parede e brilho no chão. */
export function comLed<M extends THREE.MeshStandardMaterial>(m: M, uLed: { value: number }, tipo: "peca" | "parede" | "chao" = "peca") {
  m.onBeforeCompile = (s) => {
    s.uniforms.uLed = uLed;
    s.uniforms.uN = { value: NICHOS.map((n) => new THREE.Vector4(...n)) };
    s.vertexShader = s.vertexShader
      .replace("#include <common>", "#include <common>\nvarying vec3 vMundo; varying vec3 vNorM;")
      .replace("#include <project_vertex>", "#include <project_vertex>\nvMundo=(modelMatrix*vec4(transformed,1.)).xyz; vNorM=mat3(modelMatrix)*objectNormal;");
    const corpo = {
      peca: `
        vec3 nm=normalize(vNorM); float luz=0.;
        for(int i=0;i<${NICHOS.length};i++){ vec4 n=uN[i];
          if(vMundo.x>n.x-.02&&vMundo.x<n.y+.02&&vMundo.y>n.z-.02&&vMundo.y<n.w+.02&&vMundo.z<${(F + 0.03).toFixed(3)}){
            vec3 q=vec3(clamp(vMundo.x,n.x+.06,n.y-.06),n.w-.03,.06);
            vec3 d=q-vMundo; float r=max(length(d),.07);
            luz+=max(dot(nm,d/r),0.)/r*smoothstep(1.15,.1,r); } }
        totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.8,.56)*luz*uLed*.5;`,
      parede: `
        vec2 q=abs(vMundo.xy-vec2(0.,${(A / 2).toFixed(2)}))-vec2(${(L / 2).toFixed(2)},${(A / 2).toFixed(2)});
        float d=length(max(q,0.));
        totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.7,.42)*uLed*(1.5*exp(-d*5.)+.32*exp(-d*1.3));`,
      chao: `
        float dx=max(abs(vMundo.x)-${(L / 2).toFixed(2)},0.), dz=max(vMundo.z-${F.toFixed(2)},0.);
        totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.72,.45)*uLed*.55*exp(-length(vec2(dx,dz))*1.25);`,
    }[tipo];
    s.fragmentShader = s.fragmentShader
      .replace("#include <common>", `#include <common>\nvarying vec3 vMundo; varying vec3 vNorM; uniform float uLed; uniform vec4 uN[${NICHOS.length}];`)
      .replace("#include <emissivemap_fragment>", `#include <emissivemap_fragment>\n{${corpo}}`);
  };
  m.customProgramCacheKey = () => "led-" + tipo;
  return m;
}
