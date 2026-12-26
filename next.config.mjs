const api = process.env.BACKEND_URL || 'http://localhost:5000';
const moved = [['/post/:slug', '/stories/:slug'], ['/meet-our-team', '/team'], ['/search', '/stories'], ['/id-card', '/membership']];
export default {
  devIndicators: false,
  async rewrites() { return [{ source: '/api/:path*', destination: `${api}/api/:path*` }]; },
  async redirects() { return moved.map(([source, destination]) => ({ source, destination, permanent: true })); }
};
