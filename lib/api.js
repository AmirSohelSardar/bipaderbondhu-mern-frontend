export async function get(path) {
  const r = await fetch((process.env.BACKEND_URL || 'http://localhost:5000') + path, { next: { revalidate: 30 } });
  if (r.status === 404) return null;
  if (!r.ok) throw new Error('Backend request failed');
  return r.json();
}
