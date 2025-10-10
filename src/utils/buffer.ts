import { pki } from "node-forge"

export function bufToArrayBuffer(
  buf: pki.ed25519.NativeBuffer | Buffer | Uint8Array,
): ArrayBuffer {
  // Case 1: Node Buffer (also a typed array)
  if (typeof Buffer !== "undefined" && Buffer.isBuffer(buf)) {
    const backing = buf.buffer
    if (!(backing instanceof SharedArrayBuffer)) {
      // zero-copy if view covers entire backing
      if (buf.byteOffset === 0 && buf.byteLength === backing.byteLength) {
        return backing as ArrayBuffer
      }
      // zero-copy slice; safe to assert after Shared is excluded
      return (backing as ArrayBuffer).slice(
        buf.byteOffset,
        buf.byteOffset + buf.byteLength,
      )
    }
    // fallback copy (ensures ArrayBuffer)
    const ab = new ArrayBuffer(buf.byteLength)
    new Uint8Array(ab).set(buf)
    return ab
  }

  // Case 2: Any typed array (Uint8Array, etc.)
  if (ArrayBuffer.isView(buf)) {
    const backing = buf.buffer
    if (!(backing instanceof SharedArrayBuffer)) {
      return (backing as ArrayBuffer).slice(
        buf.byteOffset,
        buf.byteOffset + buf.byteLength,
      )
    }
    const ab = new ArrayBuffer(buf.byteLength)
    new Uint8Array(ab).set(
      new Uint8Array(backing, buf.byteOffset, buf.byteLength),
    )
    return ab
  }

  // Case 3: Already an ArrayBuffer
  return buf
}
