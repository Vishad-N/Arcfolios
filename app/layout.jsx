import { Inter, Plus_Jakarta_Sans } from 'next/font/google';
import './site.css';
import './pages.css';
import './mobile.css';
import Sprite from '@/components/gen/Sprite';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import Scripts from '@/components/Scripts';

const body = Inter({ subsets: ['latin'], weight: ['400', '600'], variable: '--font-body', fallback: ['Arial'] });
const head = Plus_Jakarta_Sans({ subsets: ['latin'], weight: '700', variable: '--font-head', fallback: ['Arial'] });

export const metadata = {
  metadataBase: new URL('https://arcfolios.ai'),
  openGraph: { siteName: 'ArcFolios', type: 'website', images: [{ url: '/og.png', width: 1200, height: 630 }] },
  twitter: { card: 'summary_large_image' },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-US" className={`no-js ${body.variable} ${head.variable}`} suppressHydrationWarning>
      <head>
        {/* before first paint, so scroll reveals never flash */}
        <script dangerouslySetInnerHTML={{ __html: "if('IntersectionObserver' in window)document.documentElement.classList.replace('no-js','js');if(location.hash)document.documentElement.style.scrollBehavior='auto'" }} />
        <noscript><style>{'[role="tabpanel"][hidden],.faq-board [hidden]{display:block!important}.faq-board[hidden]{display:grid!important}.faq-toggle{display:none}'}</style></noscript>
      </head>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <Nav />
        <Sprite />
        {children}
        <Footer />
        <Scripts />
      </body>
    </html>
  );
}
