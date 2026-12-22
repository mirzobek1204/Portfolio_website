// Unit-cost, four-way grid. BFS uses FIFO. Dijkstra and A* relax distances
// and take the lowest priority from a small open set.
export function search(method, cols, rows, walls, start, goal) {
  const distance = Array(cols * rows).fill(Infinity);
  const parent = [];
  const open = new Set([start]);
  const visited = [];
  distance[start] = 0;
  function priority(i) {
    const dx = Math.abs((i % cols) - (goal % cols));
    const dy = Math.abs(Math.floor(i / cols) - Math.floor(goal / cols));
    return distance[i] + (method === 'A*' ? dx + dy : 0);
  }
  while (open.size) {
    let i = open.values().next().value;
    if (method !== 'BFS') {
      for (const n of open) if (priority(n) < priority(i)) i = n;
    }
    open.delete(i);
    visited.push(i);
    if (i === goal) {
      const path = [];
      for (let n = goal; n !== undefined; n = parent[n]) path.push(n);
      return { visited, path: path.reverse() };
    }
    const neighbors = [i - cols, i + cols];
    if (i % cols) neighbors.push(i - 1);
    if (i % cols < cols - 1) neighbors.push(i + 1);
    for (const n of neighbors) {
      if (walls.has(n) || !(distance[n] > distance[i] + 1)) continue;
      distance[n] = distance[i] + 1;
      parent[n] = i;
      open.add(n);
    }
  }
  return { visited, path: [] };
}

// Each yield describes one visible operation. The generator mutates the
// working array only as the visitor advances through the actual algorithm.
function* bubble(a) {
  for (let end = a.length - 1; end > 0; end--) {
    let changed = false;
    for (let i = 0; i < end; i++) {
      yield ['compare', i, i + 1];
      if (a[i] > a[i + 1]) {
        [a[i], a[i + 1]] = [a[i + 1], a[i]];
        yield ['swap', i, i + 1];
        changed = true;
      }
    }
    if (!changed) break;
  }
}
function* selection(a) {
  for (let i = 0; i < a.length - 1; i++) {
    let min = i;
    for (let j = i + 1; j < a.length; j++) {
      yield ['compare', min, j];
      if (a[j] < a[min]) min = j;
    }
    if (i !== min) {
      [a[i], a[min]] = [a[min], a[i]];
      yield ['swap', i, min];
    }
  }
}
function* insertion(a) {
  for (let i = 1; i < a.length; i++) {
    for (let j = i; j > 0; j--) {
      yield ['compare', j - 1, j];
      if (a[j - 1] <= a[j]) break;
      [a[j - 1], a[j]] = [a[j], a[j - 1]];
      yield ['swap', j - 1, j];
    }
  }
}
function* merge(a, lo = 0, hi = a.length) {
  if (hi - lo <= 1) return;
  const mid = Math.floor((lo + hi) / 2);
  yield* merge(a, lo, mid);
  yield* merge(a, mid, hi);
  const buffer = [];
  let i = lo,
    j = mid;
  while (i < mid && j < hi) {
    yield ['compare', i, j];
    buffer.push(a[i] <= a[j] ? a[i++] : a[j++]);
  }
  while (i < mid) buffer.push(a[i++]);
  while (j < hi) buffer.push(a[j++]);
  for (let k = lo; k < hi; k++) {
    a[k] = buffer[k - lo];
    yield ['write', k];
  }
}
function* quick(a, lo = 0, hi = a.length - 1) {
  if (lo >= hi) return;
  let pivot = lo;
  for (let i = lo; i < hi; i++) {
    yield ['compare', i, hi];
    if (a[i] < a[hi]) {
      if (pivot !== i) {
        [a[i], a[pivot]] = [a[pivot], a[i]];
        yield ['swap', i, pivot];
      }
      pivot++;
    }
  }
  if (pivot !== hi) {
    [a[pivot], a[hi]] = [a[hi], a[pivot]];
    yield ['swap', pivot, hi];
  }
  yield* quick(a, lo, pivot - 1);
  yield* quick(a, pivot + 1, hi);
}
export const sorts = {
  Bubble: bubble,
  Selection: selection,
  Insertion: insertion,
  Merge: merge,
  Quick: quick,
};
