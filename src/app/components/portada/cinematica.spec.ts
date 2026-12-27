import { CODO_PINZA, HOMBRO_CODO, resolverBrazo } from './cinematica';

describe('resolverBrazo', () => {
  const rad = Math.PI / 180;

  [[200, 220], [-200, 220], [0, 300], [310, 40], [-120, 250]].forEach(([dx, dy]) => {
    it(`should place the gripper at (${dx}, ${dy})`, () => {
      const { hombro, codo } = resolverBrazo(dx, dy);
      const total = (hombro + codo) * rad;
      expect(HOMBRO_CODO * Math.sin(hombro * rad) + CODO_PINZA * Math.sin(total)).toBeCloseTo(dx, 3);
      expect(HOMBRO_CODO * Math.cos(hombro * rad) + CODO_PINZA * Math.cos(total)).toBeCloseTo(dy, 3);
    });
  });
});
