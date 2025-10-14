import { pki } from "node-forge"

export function bufToArrayBuffer(
  buf: pki.ed25519.NativeBuffer | Buffer | Uint8Array,
): ArrayBuffer {
  // Case 1: Node Buffer (also a typed array)
  if (typeof Buffer !== "undefined" && Buffer.isBuffer(buf)) {
    // It sucks but I'm tired to play with polyfill BS
    const ab = new ArrayBuffer(buf.byteLength)
    new Uint8Array(ab).set(buf)
    return ab
  }

  // Case 2: Any typed array (Uint8Array, etc.)
  if (ArrayBuffer.isView(buf)) {
    const backing = buf.buffer
    // It sucks but I'm tired to play with polyfill BS
    const ab = new ArrayBuffer(buf.byteLength)
    new Uint8Array(ab).set(
      new Uint8Array(backing, buf.byteOffset, buf.byteLength),
    )
    return ab
  }

  // Case 3: Already an ArrayBuffer
  return buf
}
