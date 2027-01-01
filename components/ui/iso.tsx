import type { ReactNode } from "react";

/* ─── Isometric drawing helpers ─── */

const UNIT = 46;
export type Point = [number, number];

export const project = (x: number, y: number, z = 0): Point => [
  (x - y) * 0.866 * UNIT,
  (x + y) * 0.5 * UNIT - z * UNIT,
];

const face = (points: Point[]) =>
  `M${points.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join("L")}Z`;

type BoxProps = { x: number; y: number; z: number; w: number; d: number; h: number };

export function Box({ x, y, z, w, d, h }: BoxProps) {
  const [x0, x1, y0, y1, top] = [x - w / 2, x + w / 2, y - d / 2, y + d / 2, z + h];
  return (
    <>
      <path className="iso-left" d={face([project(x0, y1, top), project(x1, y1, top), project(x1, y1, z), project(x0, y1, z)])} />
      <path className="iso-right" d={face([project(x1, y0, top), project(x1, y1, top), project(x1, y1, z), project(x1, y0, z)])} />
      <path className="iso-top" d={face([project(x0, y0, top), project(x1, y0, top), project(x1, y1, top), project(x0, y1, top)])} />
    </>
  );
}

export function Disc({ x, y, z, r, h }: { x: number; y: number; z: number; r: number; h: number }) {
  const [cx, cy] = project(x, y, z);
  const rx = r * UNIT * 1.22;
  const ry = rx * 0.577;
  const f = (n: number) => n.toFixed(1);
  return (
    <>
      <path className="iso-left" d={`M${f(cx - rx)},${f(cy - h * UNIT)}V${f(cy)}A${f(rx)},${f(ry)} 0 0 0 ${f(cx + rx)},${f(cy)}V${f(cy - h * UNIT)}`} />
      <ellipse className="iso-top" cx={f(cx)} cy={f(cy - h * UNIT)} rx={f(rx)} ry={f(ry)} />
    </>
  );
}

/** Contact lists, verified database, ranked accounts, routing desk, pipeline. */
export const systemShapes: ((x: number, y: number) => ReactNode)[] = [
  (x, y) => [0.25, 0.55, 0.85, 1.15].map((z) => <Box key={z} x={x} y={y} z={z} w={1.25} d={1.25} h={0.1} />),
  (x, y) => [0.25, 0.75, 1.25].map((z) => <Disc key={z} x={x} y={y} z={z} r={0.62} h={0.4} />),
  (x, y) => (
    <>
      <Box x={x - 0.45} y={y} z={0.25} w={0.34} d={1.1} h={1.7} />
      <Box x={x + 0.03} y={y} z={0.25} w={0.34} d={1.1} h={1.1} />
      <Box x={x + 0.5} y={y} z={0.25} w={0.34} d={1.1} h={0.5} />
    </>
  ),
  (x, y) => (
    <>
      <Box x={x} y={y} z={0.25} w={1.25} d={1.25} h={0.5} />
      <Box x={x - 0.33} y={y - 0.33} z={0.75} w={0.45} d={0.45} h={0.75} />
      <Box x={x + 0.33} y={y - 0.33} z={0.75} w={0.45} d={0.45} h={0.45} />
      <Box x={x - 0.33} y={y + 0.33} z={0.75} w={0.45} d={0.45} h={0.45} />
      <Box x={x + 0.33} y={y + 0.33} z={0.75} w={0.45} d={0.45} h={0.2} />
    </>
  ),
  (x, y) => (
    <>
      <Box x={x} y={y} z={0.25} w={1.4} d={1.4} h={0.35} />
      <Box x={x} y={y} z={0.6} w={1.05} d={1.05} h={0.65} />
      <Box x={x} y={y} z={1.25} w={0.7} d={0.7} h={0.95} />
    </>
  ),
];
