// All values are illustrative. Only the final sigmoid is fixed.
export function forward(x, z = 0, w = 4, v = 3, activation = 'Sigmoid') {
  const sigmoid = (n) => 1 / (1 + Math.exp(-n));
  const activate = {
    Sigmoid: sigmoid,
    ReLU: (n) => Math.max(0, n),
    Tanh: Math.tanh,
  }[activation];
  const hidden = [
    w * x + z - 2,
    1 - 3 * x - 2 * z,
    2 * x + z + 0.3,
    0.7 - x + 3 * z,
  ].map(activate);
  const [a, b, c, d] = hidden;
  const y = sigmoid(v * a - 2 * b + c - d - 0.6);
  return { hidden, outputs: [y, 1 - y] };
}
