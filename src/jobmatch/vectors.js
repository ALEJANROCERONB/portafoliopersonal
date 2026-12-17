// Utilidades compartidas por el worker y el script de build.
export const MODEL = "Xenova/all-MiniLM-L6-v2";

// Vectores normalizados → int8 en base64 (≈4x más liviano que float32 y sin
// pérdida apreciable para comparar similitudes).
export function quantize(vectors) {
  const bytes = new Int8Array(vectors.length * vectors[0].length);
  vectors.forEach((v, i) => v.forEach((x, j) => (bytes[i * v.length + j] = Math.round(Math.max(-1, Math.min(1, x)) * 127))));
  let bin = "";
  const u8 = new Uint8Array(bytes.buffer);
  for (let i = 0; i < u8.length; i++) bin += String.fromCharCode(u8[i]);
  return btoa(bin);
}

export function dequantize(b64, dims) {
  const bin = atob(b64);
  const bytes = new Int8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = (bin.charCodeAt(i) << 24) >> 24;
  const out = [];
  for (let i = 0; i < bytes.length; i += dims) {
    const v = new Float32Array(dims);
    for (let j = 0; j < dims; j++) v[j] = bytes[i + j] / 127;
    out.push(v);
  }
  return out;
}
