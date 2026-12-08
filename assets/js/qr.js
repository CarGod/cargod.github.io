// Offline QR Code encoder (ISO/IEC 18004), byte mode, versions 1-10, ECC level M or Q.
// No dependencies and no network: shared by the browser share dialog and the Node tests.

// Per version (index 0 = version 1): [total codewords, [ECC per block, blocks] for M, same for Q]
const VERSIONS = [
  [26, [10, 1], [13, 1]],
  [44, [16, 1], [22, 1]],
  [70, [26, 1], [18, 2]],
  [100, [18, 2], [26, 2]],
  [134, [24, 2], [18, 4]],
  [172, [16, 4], [24, 4]],
  [196, [18, 4], [18, 6]],
  [242, [22, 4], [22, 6]],
  [292, [22, 5], [20, 8]],
  [346, [26, 5], [24, 8]]
];
const ALIGNMENT = [[], [6, 18], [6, 22], [6, 26], [6, 30], [6, 34], [6, 22, 38], [6, 24, 42], [6, 26, 46], [6, 28, 50]];
const FORMAT_BITS = { M: 0, Q: 3 };
const MASKS = [
  (x, y) => (x + y) % 2 === 0,
  (x, y) => y % 2 === 0,
  (x) => x % 3 === 0,
  (x, y) => (x + y) % 3 === 0,
  (x, y) => (Math.floor(x / 3) + Math.floor(y / 2)) % 2 === 0,
  (x, y) => ((x * y) % 2) + ((x * y) % 3) === 0,
  (x, y) => (((x * y) % 2) + ((x * y) % 3)) % 2 === 0,
  (x, y) => (((x + y) % 2) + ((x * y) % 3)) % 2 === 0
];

// GF(256) with the QR primitive polynomial x^8 + x^4 + x^3 + x^2 + 1 (0x11D)
const gfMultiply = (a, b) => {
  let product = 0;
  for (let bit = 7; bit >= 0; bit--) {
    product = (product << 1) ^ ((product >>> 7) * 0x11d);
    product ^= ((b >>> bit) & 1) * a;
  }
  return product;
};

// Coefficients of (x - a^0)(x - a^1)...(x - a^(degree-1)), leading 1 omitted
const rsGenerator = (degree) => {
  const result = new Array(degree).fill(0);
  result[degree - 1] = 1;
  let root = 1;
  for (let i = 0; i < degree; i++) {
    for (let j = 0; j < degree; j++) {
      result[j] = gfMultiply(result[j], root);
      if (j + 1 < degree) result[j] ^= result[j + 1];
    }
    root = gfMultiply(root, 2);
  }
  return result;
};

const rsRemainder = (data, generator) => {
  const result = new Array(generator.length).fill(0);
  for (const byte of data) {
    const factor = byte ^ result.shift();
    result.push(0);
    generator.forEach((coefficient, i) => { result[i] ^= gfMultiply(coefficient, factor); });
  }
  return result;
};

const dataCapacity = (version, level) => {
  const [total, m, q] = VERSIONS[version - 1];
  const [ecc, blocks] = level === "Q" ? q : m;
  return total - ecc * blocks;
};

// Smallest version that holds the text at level M, upgraded to Q when that costs no extra modules.
const chooseSymbol = (length, forced) => {
  for (let version = 1; version <= VERSIONS.length; version++) {
    const bits = 4 + (version < 10 ? 8 : 16) + length * 8;
    if (bits <= dataCapacity(version, forced || "M") * 8) {
      return { version, level: forced || (bits <= dataCapacity(version, "Q") * 8 ? "Q" : "M") };
    }
  }
  throw new RangeError(`QR payload too long: ${length} bytes`);
};

const encodeData = (bytes, version, level) => {
  const capacity = dataCapacity(version, level);
  const bits = [];
  const push = (value, length) => {
    for (let i = length - 1; i >= 0; i--) bits.push((value >>> i) & 1);
  };
  push(0b0100, 4);
  push(bytes.length, version < 10 ? 8 : 16);
  for (const byte of bytes) push(byte, 8);
  push(0, Math.min(4, capacity * 8 - bits.length));
  push(0, (8 - (bits.length % 8)) % 8);
  const codewords = [];
  for (let i = 0; i < bits.length; i += 8) codewords.push(parseInt(bits.slice(i, i + 8).join(""), 2));
  for (let pad = 0xec; codewords.length < capacity; pad ^= 0xec ^ 0x11) codewords.push(pad);
  return codewords;
};

// Split into blocks (short blocks first), append Reed-Solomon codewords and interleave.
const interleave = (data, version, level) => {
  const [, m, q] = VERSIONS[version - 1];
  const [ecc, blockCount] = level === "Q" ? q : m;
  const shortLength = Math.floor(data.length / blockCount);
  const longBlocks = data.length % blockCount;
  const generator = rsGenerator(ecc);
  const blocks = [];
  for (let i = 0, offset = 0; i < blockCount; i++) {
    const length = shortLength + (i >= blockCount - longBlocks ? 1 : 0);
    const block = data.slice(offset, offset + length);
    offset += length;
    blocks.push({ data: block, ecc: rsRemainder(block, generator) });
  }
  const result = [];
  for (let i = 0; i <= shortLength; i++) {
    for (const block of blocks) if (i < block.data.length) result.push(block.data[i]);
  }
  for (let i = 0; i < ecc; i++) {
    for (const block of blocks) result.push(block.ecc[i]);
  }
  return result;
};

const bchRemainder = (value, polynomial, degree) => {
  let remainder = value;
  for (let i = 0; i < degree; i++) remainder = (remainder << 1) ^ ((remainder >>> (degree - 1)) * polynomial);
  return remainder;
};

const createGrid = (size) => Array.from({ length: size }, () => new Array(size).fill(false));

const drawFunctionPatterns = (version) => {
  const size = version * 4 + 17;
  const modules = createGrid(size);
  const reserved = createGrid(size);
  const set = (x, y, dark) => {
    modules[y][x] = dark;
    reserved[y][x] = true;
  };

  // Timing patterns
  for (let i = 0; i < size; i++) {
    set(6, i, i % 2 === 0);
    set(i, 6, i % 2 === 0);
  }
  // Finder patterns with their separators
  for (const [cx, cy] of [[3, 3], [size - 4, 3], [3, size - 4]]) {
    for (let dy = -4; dy <= 4; dy++) {
      for (let dx = -4; dx <= 4; dx++) {
        const x = cx + dx;
        const y = cy + dy;
        const ring = Math.max(Math.abs(dx), Math.abs(dy));
        if (x >= 0 && x < size && y >= 0 && y < size) set(x, y, ring !== 2 && ring !== 4);
      }
    }
  }
  // Alignment patterns (skipping the three finder corners)
  const positions = ALIGNMENT[version - 1];
  const last = positions.length - 1;
  positions.forEach((cx, i) => {
    positions.forEach((cy, j) => {
      if ((i === 0 && j === 0) || (i === 0 && j === last) || (i === last && j === 0)) return;
      for (let dy = -2; dy <= 2; dy++) {
        for (let dx = -2; dx <= 2; dx++) set(cx + dx, cy + dy, Math.max(Math.abs(dx), Math.abs(dy)) !== 1);
      }
    });
  });
  // Version information, versions 7 and up
  if (version >= 7) {
    const bits = (version << 12) | bchRemainder(version, 0x1f25, 12);
    for (let i = 0; i < 18; i++) {
      const dark = ((bits >>> i) & 1) === 1;
      const a = size - 11 + (i % 3);
      const b = Math.floor(i / 3);
      set(a, b, dark);
      set(b, a, dark);
    }
  }
  return { size, modules, reserved, set };
};

const drawFormat = ({ size, set }, level, mask) => {
  const data = (FORMAT_BITS[level] << 3) | mask;
  const bits = ((data << 10) | bchRemainder(data, 0x537, 10)) ^ 0x5412;
  const bit = (i) => ((bits >>> i) & 1) === 1;
  for (let i = 0; i <= 5; i++) set(8, i, bit(i));
  set(8, 7, bit(6));
  set(8, 8, bit(7));
  set(7, 8, bit(8));
  for (let i = 9; i < 15; i++) set(14 - i, 8, bit(i));
  for (let i = 0; i < 8; i++) set(size - 1 - i, 8, bit(i));
  for (let i = 8; i < 15; i++) set(8, size - 15 + i, bit(i));
  set(8, size - 8, true);
};

const drawCodewords = ({ size, modules, reserved }, codewords) => {
  let index = 0;
  for (let right = size - 1; right >= 1; right -= 2) {
    if (right === 6) right = 5;
    const upward = ((right + 1) & 2) === 0;
    for (let step = 0; step < size; step++) {
      const y = upward ? size - 1 - step : step;
      for (const x of [right, right - 1]) {
        if (reserved[y][x] || index >= codewords.length * 8) continue;
        modules[y][x] = ((codewords[index >>> 3] >>> (7 - (index & 7))) & 1) === 1;
        index++;
      }
    }
  }
};

const applyMask = ({ size, modules, reserved }, mask) => {
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      if (!reserved[y][x] && MASKS[mask](x, y)) modules[y][x] = !modules[y][x];
    }
  }
};

const penaltyScore = ({ size, modules }) => {
  let score = 0;
  let dark = 0;
  const lines = [];
  for (let i = 0; i < size; i++) {
    lines.push(modules[i].map(Number).join(""));
    lines.push(modules.map((row) => Number(row[i])).join(""));
  }
  for (const line of lines) {
    // N1: runs of five or more
    for (const run of line.match(/0{5,}|1{5,}/g) || []) score += run.length - 2;
    // N3: finder-like patterns, counting the light quiet zone around the symbol
    const padded = `0000${line}0000`;
    for (let i = 0; i + 11 <= padded.length; i++) {
      const window = padded.slice(i, i + 11);
      if (window === "10111010000" || window === "00001011101") score += 40;
    }
  }
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const color = modules[y][x];
      if (color) dark++;
      // N2: 2x2 blocks of one colour
      if (x + 1 < size && y + 1 < size && color === modules[y][x + 1] && color === modules[y + 1][x] && color === modules[y + 1][x + 1]) score += 3;
    }
  }
  // N4: dark/light balance
  const total = size * size;
  score += (Math.ceil(Math.abs(dark * 20 - total * 10) / total) - 1) * 10;
  return score;
};

export function createQrMatrix(text, { level: forcedLevel } = {}) {
  const bytes = [...new TextEncoder().encode(text)];
  const { version, level } = chooseSymbol(bytes.length, forcedLevel);
  const codewords = interleave(encodeData(bytes, version, level), version, level);
  const symbol = drawFunctionPatterns(version);
  drawFormat(symbol, level, 0); // reserve the format area before placing data
  drawCodewords(symbol, codewords);

  let best = 0;
  let bestScore = Infinity;
  for (let mask = 0; mask < MASKS.length; mask++) {
    applyMask(symbol, mask);
    drawFormat(symbol, level, mask);
    const score = penaltyScore(symbol);
    if (score < bestScore) {
      best = mask;
      bestScore = score;
    }
    applyMask(symbol, mask); // XOR again to undo
  }
  applyMask(symbol, best);
  drawFormat(symbol, level, best);
  return { version, level, mask: best, size: symbol.size, modules: symbol.modules };
}

export function createQrSvg(text, { quietZone = 4, dark = "#0f172a", light = "#ffffff", label = "QR code" } = {}) {
  const { size, modules } = createQrMatrix(text);
  const extent = size + quietZone * 2;
  let path = "";
  modules.forEach((row, y) => {
    for (let x = 0; x < size; x++) {
      if (!row[x]) continue;
      let end = x + 1;
      while (end < size && row[end]) end++;
      path += `M${x + quietZone} ${y + quietZone}h${end - x}v1h-${end - x}z`;
      x = end;
    }
  });
  const safeLabel = String(label).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${extent} ${extent}" width="100%" height="100%" shape-rendering="crispEdges" role="img" aria-label="${safeLabel}"><rect width="${extent}" height="${extent}" fill="${light}"/><path fill="${dark}" d="${path}"/></svg>`;
}
