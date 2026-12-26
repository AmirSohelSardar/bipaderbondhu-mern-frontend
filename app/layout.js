import './globals.css';
import { Header } from '../components/Shell';
import Footer from '../components/Footer';
import Zoom from '../components/Zoom';
export const metadata = { metadataBase: new URL('https://www.bipaderbondhu.in'), openGraph: { siteName: 'Bipader Bondhu', images: ['/logo.png'], locale: 'en_IN', alternateLocale: 'bn_IN' }, title: 'Bipader Bondhu | A Friend in Times of Need', description: 'Bipader Bondhu is an NGO serving people through blood donation, community support and fundraising.' };
export default function Layout({ children }) {
  return <html lang="en"><body><Header />{children}<Footer /><Zoom /></body></html>;
}
