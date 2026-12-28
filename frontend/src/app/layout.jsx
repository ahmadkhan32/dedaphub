import '@fontsource-variable/dm-sans';
import '@fontsource/dm-serif-display';
import '@fontsource/dm-serif-display/400-italic.css';
import './globals.css';
import './portal.css';
import './tools.css';
import Analytics from '@/components/Analytics';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import { SITE_CONFIG } from '@/data/portalData';
import { portal } from '@/lib/wordpress';
export const metadata = {
  title:'DedaHub | International University Admissions in Malaysia',
  description:SITE_CONFIG.tagline,
  verification: process.env.GOOGLE_SITE_VERIFICATION ? {google:process.env.GOOGLE_SITE_VERIFICATION}:undefined,
  metadataBase: new URL(SITE_CONFIG.siteUrl),
};
export const revalidate = 120;
export default async function RootLayout({ children }) {
  const { settings } = await portal();
  return (
    <html lang="en" style={settings.colors}>
      <body className="min-h-screen flex flex-col">
        <a href="#main-content" className="sr-only focus:not-sr-only">
          Skip to main content
        </a>
        <Header settings={settings} />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer settings={settings} />
        <WhatsAppButton settings={settings} />
        <Analytics id={process.env.NEXT_PUBLIC_GA_ID||""} />
      </body>
    </html>
  );
}
