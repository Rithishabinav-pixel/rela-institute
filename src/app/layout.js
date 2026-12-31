import "./globals.css";
import Header from "./components/Header/Header";
import localFont from 'next/font/local'
import Script from 'next/script'
import Footer from "./components/Footer/Footer";
import AOSInit from "./components/AOSInit";
import LenisInit from "./components/LenisInit";
import ReferrerInit from "./components/ReferrerInit";
import FloatingLinks from "./components/FloatingLinks/FloatingLinks";
import { SITE_URL } from "@/lib/sitemap/config";
import schemaData from "./schema.json";

const globalSchema = {
  ...schemaData,
  "@graph": schemaData["@graph"].filter((node) => node["@type"] !== "WebPage"),
};

const ALLOW_SEARCH_INDEXING = process.env.ALLOW_SEARCH_INDEXING === "true";

const TYPEKIT_STYLESHEET = "https://use.typekit.net/oat3iao.css";

const myCustomFont = localFont({
  src: [
    {
      path: './fonts/BeVietnamPro-Variable.woff2',
      variable: '--font-custom',
    }
  ],
})

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Rela Hospital - Best Multispecialty Hospital in Chennai",
  description: "Rela Institute is the best multispecialty hospital in Chennai. We deliver high quality medical treatment with expert doctors. Your path to a healthier life starts here.",
  robots: { index: ALLOW_SEARCH_INDEXING, follow: ALLOW_SEARCH_INDEXING },
   verification: {
    google: 'qZi3Kki1wKMC6xw7gdwgU5Z8qhCSCSCZe2b8qcGNUEo',
  },
  icons: {
    icon: [
      { url: "/svg-favicon.svg", type: "image/svg+xml" },
      { url: "/png-favicon.png", type: "image/png", sizes: "48x48" },
    ],
    shortcut: "/ico-favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    type: "website",
    siteName: "Rela Hospital",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Rela Hospital" }],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/x-image.png"],
  },
};

export const viewport = {
  themeColor: "#F47502",
};



export default function RootLayout({ children }) {
  return (
    <html lang="en" className={myCustomFont.className} data-scroll-behavior="smooth" >
<head>
<link rel="preconnect" href="https://use.typekit.net"/>
<link rel="preconnect" href="https://p.typekit.net" crossOrigin="anonymous"/>
<link rel="preload" as="style" href={TYPEKIT_STYLESHEET}/>

<Script id="typekit-stylesheet" strategy="beforeInteractive">
{`if(!document.querySelector('link[rel="stylesheet"][href="${TYPEKIT_STYLESHEET}"]')){var l=document.createElement("link");l.rel="stylesheet";l.href="${TYPEKIT_STYLESHEET}";document.head.appendChild(l);}`}
</Script>
<Script id="gtm-script" strategy="afterInteractive">
{`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-5D54SB3');`}
</Script>
</head>
      <body>

<script
  type="application/ld+json"
  dangerouslySetInnerHTML={{
    __html: JSON.stringify(globalSchema).replace(/</g, "\\u003c")
  }}
/>

        <noscript>
          <iframe src="https://www.googletagmanager.com/ns.html?id=GTM-5D54SB3" height="0" width="0" style={{ display: 'none', visibility: 'hidden' }}></iframe>
        </noscript>
        <AOSInit/>
        <LenisInit/>
        <ReferrerInit/>

        <div
          className="gtranslate_wrapper"
          style={{ position: 'absolute', width: 1, height: 1, overflow: 'hidden', clip: 'rect(0,0,0,0)', whiteSpace: 'nowrap' }}
        />
        <Script id="gtranslate-init" strategy="afterInteractive">
          {`
            window.gtranslateSettings = window.gtranslateSettings || {
              default_language: 'en',
              languages: ['en', 'ta', 'hi', 'te', 'bn', 'ar'],
              wrapper_selector: '.gtranslate_wrapper'
            };
            if (!document.getElementById('gtranslate-widget-script')) {
              var s = document.createElement('script');
              s.id = 'gtranslate-widget-script';
              s.src = 'https://cdn.gtranslate.net/widgets/latest/dwf.js';
              s.defer = true;
              document.body.appendChild(s);
            }
          `}
        </Script>




        <Header/>
        <main>
        {children}
        </main>
        <FloatingLinks/>

      
        <Footer/>
        </body>
    </html>
  );
}
