let request, at = 0;
// Shared by the header and pages so that changing page does not download the same data again
export function content() {
  if (!request || Date.now() - at > 20000) {
    at = Date.now();
    request = fetch('/api/content').then(r => { if (!r.ok) throw new Error('Could not load'); return r.json(); }).catch(e => { request = null; throw e; });
  }
  return request;
}
