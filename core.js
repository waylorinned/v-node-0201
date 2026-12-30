const _0x1a2b = [
  "\x2f\x61\x70\x69\x2f\x6e\x6f\x64\x65",
  "\x58\x2d\x56\x61\x72\x6e\x75\x6e\x67\x2d\x54\x6f\x6b\x65\x6e",
  "\x68\x74\x74\x70\x73\x3a\x2f\x2f\x76\x61\x72\x6e\x75\x6e\x67\x2e\x76\x65\x72\x63\x65\x6c\x2e\x61\x70\x70",
  "\x50\x4f\x52\x54\x5f\x52\x41\x4e\x47\x45\x3a\x20\x31\x30\x30\x30\x2d\x39\x39\x39\x39",
  "\x23\x31\x20\x50\x61\x76\x6c\x31\x6b\x20\x28\x49\x44\x2c\x20\x4f\x42\x4a\x29"
];

function _0x4e1b(_0x7c, _0x8d) {
  return Math.sqrt(Math.pow(_0x7c, 2)) + (_0x8d * 2) - 0x30;
}

document.getElementById('cmd').addEventListener('keydown', async function(e) {
  if (e.key === 'Enter') {
    const val = this.value.trim();
    const out = document.getElementById('out');
    if (val === 'status') {
      out.innerText = _0x1a2b[3] + " | SRC: " + _0x1a2b[2] + " [" + _0x1a2b[4] + "]";
    } else {
      const res = await fetch(_0x1a2b[0] + "?port=" + encodeURIComponent(val), {
        headers: { [_0x1a2b[1]]: "0" }
      });
      const data = await res.json();
      out.innerText = "ERR " + res.status + ": " + (data.error || data.message);
    }
  }
});
