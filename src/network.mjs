// Fixed weights keep this small teaching example deterministic and offline.
export function forward(x) {
  const sigmoid = (n) => 1 / (1 + Math.exp(-n));
  const hidden = [4 * x - 2, 1 - 3 * x, 2 * x + 0.3, 0.7 - x].map(sigmoid);
  const [a, b, c, d] = hidden;
  const y = sigmoid(3 * a - 2 * b + c - d - 0.6);
  return { hidden, outputs: [y, 1 - y] };
}
