"use client";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { A, L, P, comLed, criarPecas, type Peca } from "./movel";

const FIM = 2.95;
/** Chega rápido e assenta firme, sem quicar. */
const assentar = (t: number) => 1 - Math.pow(1 - THREE.MathUtils.clamp(t, 0, 1), 4);
const suave = (t: number) => THREE.MathUtils.smoothstep(t, 0, 1);

type Props = { pecas: Peca[]; ativo: boolean; congelar: "inicio" | "final" | null; aoIniciar: () => void };

function Movel({ pecas, ativo, congelar, aoIniciar }: Props) {
  const { gl, scene, camera, size, invalidate } = useThree();
  const malhas = useRef<(THREE.Mesh | null)[]>([]);
  const uLed = useMemo(() => ({ value: 0 }), []);
  const t = useRef(congelar === "final" ? FIM : 0);
  const mouse = useRef({ x: 0, y: 0, sx: 0, sy: 0 });
  const aberto = useRef<Record<string, { alvo: number; v: number }>>({});
  const quadros = useRef(0);
  const compilado = useRef(false);
  const luz = useRef<THREE.SpotLight>(null);

  const mats = useMemo(() => {
    const tex = new THREE.TextureLoader().load("/texturas/madeira-ferri.webp", () => invalidate());
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 8;
    const std = (o: THREE.MeshStandardMaterialParameters, k?: "parede" | "chao") => comLed(new THREE.MeshStandardMaterial({ dithering: true, ...o }), uLed, k);
    return {
      madeira: std({ map: tex, color: "#d3e2d6", roughness: 0.55, bumpMap: tex, bumpScale: 0.4 }),
      areia: std({ color: "#b9a898", roughness: 0.6 }),
      ardosia: std({ color: "#5d5f69", roughness: 0.6 }),
      escuro: std({ color: "#29292a", roughness: 0.7 }),
      parede: std({ color: "#454443", roughness: 0.95 }, "parede"),
      chao: std({ color: "#4a4846", roughness: 0.62 }, "chao"),
    };
  }, [uLed, invalidate]);

  useEffect(() => {
    const pm = new THREE.PMREMGenerator(gl);
    const env = pm.fromScene(new RoomEnvironment(), 0.04, 0.1, 100, { size: 64 });
    scene.environment = env.texture;
    scene.environmentIntensity = 0.24;
    pm.dispose();
    return () => { scene.environment = null; env.dispose(); };
  }, [gl, scene]);

  useEffect(() => {
    if (!matchMedia("(hover: hover)").matches) return;
    const mv = (e: PointerEvent) => {
      mouse.current.x = (e.clientX / innerWidth) * 2 - 1;
      mouse.current.y = (e.clientY / innerHeight) * 2 - 1;
      invalidate();
    };
    addEventListener("pointermove", mv, { passive: true });
    return () => removeEventListener("pointermove", mv);
  }, [invalidate]);

  // prepara os materiais em segundo plano, sem travar a página
  useEffect(() => {
    let vivo = true;
    gl.compileAsync(scene, camera).catch(() => {}).then(() => { if (vivo) { compilado.current = true; invalidate(); } });
    return () => { vivo = false; };
  }, [gl, scene, camera, invalidate]);

  useEffect(() => { if (ativo) invalidate(); }, [ativo, size, invalidate]);

  useFrame((_, dtBruto) => {
    if (!ativo || !compilado.current) return;
    const dt = Math.min(dtBruto, 1 / 24);
    // os primeiros quadros compilam os materiais, a montagem espera por eles
    if (++quadros.current === 3) aoIniciar();
    if (!congelar && quadros.current > 6) t.current = Math.min(t.current + dt, FIM);
    const tt = t.current;
    let mexendo = tt < FIM && congelar !== "inicio";

    pecas.forEach((p, i) => {
      const m = malhas.current[i];
      if (!m) return;
      const k = assentar((tt - p.inicio) / p.dur), r = 1 - k;
      const logo = p.id.startsWith("logo");
      m.visible = logo || tt > p.inicio;
      const flutua = logo ? Math.sin(tt * 1.6 + i) * 0.03 * r : 0;
      m.position.set(p.pos[0] + p.de[0] * r, p.pos[1] + p.de[1] * r + flutua, p.pos[2] + p.de[2] * r);
      const g = p.giro ?? [0, 0, 0];
      m.rotation.set(g[0] * r, g[1] * r, g[2] * r);
      if (p.enfeite) m.scale.setScalar(Math.max(k, 0.001));
      const a = aberto.current[p.id];
      if (a) {
        a.v = THREE.MathUtils.damp(a.v, a.alvo, 5, dt);
        if (Math.abs(a.v - a.alvo) > 0.001) mexendo = true;
        if (p.acao === "porta") m.rotation.y -= a.v * 1.15;
        else m.position.z += a.v * 0.24;
      }
    });

    const led = suave((tt - 2.2) / 0.7);
    uLed.value = led;
    if (luz.current) luz.current.intensity = 62 - led * 8;

    // enquadramento: móvel à direita no computador, abaixo do texto no celular
    const cam = camera as THREE.PerspectiveCamera;
    const pe = size.width / size.height < 0.95;
    const mo = mouse.current;
    mo.sx = THREE.MathUtils.damp(mo.sx, mo.x, 3, dt);
    mo.sy = THREE.MathUtils.damp(mo.sy, mo.y, 3, dt);
    if (Math.abs(mo.sx - mo.x) + Math.abs(mo.sy - mo.y) > 0.002) mexendo = true;
    const tan = Math.tan(THREE.MathUtils.degToRad(cam.fov / 2));
    const larg = pe ? 0.9 : 0.47, alt = pe ? 0.44 : 0.7;
    let dist = Math.max(L / (2 * tan * cam.aspect * larg), A / (2 * tan * alt));
    dist *= 1 + 0.12 * (1 - suave(tt / FIM));
    const az = THREE.MathUtils.degToRad((pe ? -20 : -27) + mo.sx * 4), el = THREE.MathUtils.degToRad(5 - mo.sy * 2);
    cam.position.set(Math.sin(az) * Math.cos(el) * dist, A / 2 + Math.sin(el) * dist, Math.cos(az) * Math.cos(el) * dist);
    cam.lookAt(0, A / 2, 0);
    const altPx = (A / (2 * tan * dist)) * size.height;
    const dx = pe ? 0 : -size.width * 0.23, dy = pe ? -(size.height / 2 - altPx / 2 - 48) : -size.height * 0.03;
    cam.setViewOffset(size.width, size.height, dx, dy, size.width, size.height);

    gl.render(scene, cam);
    if (mexendo || quadros.current < 10) invalidate();
  }, 1);

  const abrir = (id: string, v: number) => {
    if (t.current < FIM) return;
    (aberto.current[id] ??= { alvo: 0, v: 0 }).alvo = v;
    invalidate();
  };

  return (
    <>
      <spotLight ref={luz} position={[-2.6, 5.4, 5.2]} angle={0.62} penumbra={0.9} decay={1.6} color="#fff1e2" castShadow
        shadow-mapSize={innerWidth < 800 ? [1024, 1024] : [2048, 2048]} shadow-bias={-0.0002} shadow-normalBias={0.012} shadow-radius={5}
        target-position={[0.2, 1, 0]} />
      <mesh position={[0, 5, -P / 2 - 0.02]} material={mats.parede} receiveShadow><planeGeometry args={[60, 24]} /></mesh>
      <mesh rotation-x={-Math.PI / 2} position={[0, 0, 11]} material={mats.chao} receiveShadow><planeGeometry args={[60, 24]} /></mesh>
      {pecas.map((p, i) => (
        <mesh key={p.id} ref={(m) => { malhas.current[i] = m; }} geometry={p.geo} material={mats[p.mat]} castShadow receiveShadow
          {...(p.acao && {
            onPointerOver: (e) => { if (e.pointerType === "mouse") { e.stopPropagation(); abrir(p.id, 1); document.body.style.cursor = "pointer"; } },
            onPointerOut: (e) => { if (e.pointerType === "mouse") { abrir(p.id, 0); document.body.style.cursor = ""; } },
            onClick: (e) => { if ((e.nativeEvent as PointerEvent).pointerType !== "mouse") { e.stopPropagation(); abrir(p.id, aberto.current[p.id]?.alvo ? 0 : 1); } },
          })} />
      ))}
    </>
  );
}

export default function Cena(props: Omit<Props, "pecas">) {
  const [pecas, setPecas] = useState<Peca[] | null>(null);
  useEffect(() => {
    let vivo = true;
    criarPecas().then((p) => { if (vivo) setPecas(p); });
    return () => { vivo = false; };
  }, []);
  if (!pecas) return null;
  return (
    <Canvas shadows="percentage" dpr={[1, innerWidth < 800 ? 1.5 : 1.75]} frameloop="demand" camera={{ fov: 28, near: 0.1, far: 80 }}
      gl={{ antialias: true, powerPreference: "high-performance", preserveDrawingBuffer: !!props.congelar }}
      style={{ touchAction: "pan-y" }}>
      <color attach="background" args={["#1f1f20"]} />
      <Movel {...props} pecas={pecas} />
    </Canvas>
  );
}
