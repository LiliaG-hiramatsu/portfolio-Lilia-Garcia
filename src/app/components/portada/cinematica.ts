export const HOMBRO_CODO = 200;
/** Del codo a la punta de la pinza */
export const CODO_PINZA = 220;

export interface AngulosBrazo {
  hombro: number;
  codo: number;
}

/**
 * Cinemática inversa de un brazo plano de dos eslabones.
 * dx: distancia horizontal al hombro; dy: altura sobre el hombro.
 * Devuelve grados en sentido horario, con 0 = eslabón vertical.
 */
export function resolverBrazo(dx: number, dy: number): AngulosBrazo {
  const a = HOMBRO_CODO;
  const b = CODO_PINZA;
  const d = Math.min(a + b - 1, Math.max(Math.abs(a - b) + 60, Math.hypot(dx, dy)));
  const lado = dx >= 0 ? 1 : -1;
  const codo = lado * Math.acos((d * d - a * a - b * b) / (2 * a * b));
  const hombro = Math.atan2(dx, dy) - Math.atan2(b * Math.sin(codo), a + b * Math.cos(codo));
  return { hombro: hombro * 180 / Math.PI, codo: codo * 180 / Math.PI };
}
