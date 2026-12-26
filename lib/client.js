export async function send(path, method = 'GET', body) {
  const r = await fetch('/api' + path, { method, headers: { 'Content-Type': 'application/json' }, body: body && JSON.stringify(body) });
  const d = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(d.message || 'Request failed. Try a smaller image.');
  return d;
}
export const me = () => { try { return JSON.parse(localStorage.getItem('bb_user')); } catch { return null; } };
export const read = f => new Promise((ok, no) => {
  if (f.size > 3e6) return no(new Error('Image must be under 3 MB.'));
  const r = new FileReader(); r.onload = () => ok(r.result); r.onerror = no; r.readAsDataURL(f);
});
