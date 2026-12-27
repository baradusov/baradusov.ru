/** Место на поле в процентах: слева направо и сверху вниз. */
export type Point = [x: number, y: number];

// Самая длинная из обычных подписей на экране телефона. Точную ширину знает
// только браузер, а до него хватает и этой.
const LABEL_WIDTH = 42;

/**
 * Какая доля подписи лежит левее вершины. Подпись смотрит от центра
 * треугольника, чтобы не закрывать стороны, но за край поля не выходит.
 */
export function labelShift(
  [x, y]: Point,
  middle: Point,
  width = LABEL_WIDTH,
): number {
  const dx = x - middle[0];
  const dy = y - middle[1];
  const outward = 0.5 - (0.5 * dx) / (Math.hypot(dx, dy) || 1);

  return Math.max(1 - (100 - x) / width, Math.min(x / width, outward));
}
