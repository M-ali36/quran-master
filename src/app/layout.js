// src/app/layout.js
import "./globals.css";
import Image from "next/image";
import Script from "next/script";
import { AuthProvider } from "@/context/AuthContext";
import { LanguageProvider } from "@/context/LanguageContext";
import Navbar from "@/components/Navbar";
import VideoSlider from "@/components/VideoSlider";
import InstallPrompt from "@/components/InstallPrompt";
import { Amiri_Quran } from "next/font/google";

const amiriQuran = Amiri_Quran({
  weight: "400",
  subsets: ["arabic"],
  display: "swap",
  variable: "--font-amiri-quran",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://hisaja.com";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "HiSaja | منصة القرآن الكريم - تلاوة، تحفيظ، ومصحف إلكتروني بدون إنترنت",
    template: "%s | HiSaja",
  },
  description:
    "استمع للقرآن الكريم بأصوات نخبة القراء، مع وضع المعلم لتكرار الآيات والتحفيظ، والمصحف المقروء بالرسم العثماني الذي يعمل بدون إنترنت، بالإضافة إلى التسميع والمراجعة الذكية.",
  manifest: "/manifest.webmanifest",
  applicationName: "HiSaja",
  category: "Religion & Education",
  keywords: [
    "القرآن الكريم",
    "تلاوة القرآن",
    "المصحف الإلكتروني",
    "تحفيظ القرآن",
    "مصحف بدون نت",
    "تسميع القرآن",
    "HiSaja",
    "Quran Reader",
    "Quran Audio",
    "Quran Memorization",
  ],
  authors: [{ name: "HiSaja Team", url: siteUrl }],
  creator: "HiSaja",
  publisher: "HiSaja",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "HiSaja",
  },
  formatDetection: {
    telephone: false,
  },
  icons: {
    icon: [
      { url: "/icons/icon-192x192.png", sizes: "192x192", type: "image/png" },
      { url: "/icons/icon-512x512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [
      { url: "/icons/icon-192x192.png", sizes: "192x192", type: "image/png" },
    ],
  },
  openGraph: {
    type: "website",
    locale: "ar_AR",
    alternateLocale: ["en_US"],
    url: siteUrl,
    siteName: "HiSaja",
    title: "HiSaja | منصة القرآن الكريم - استماع، قراءة وتحفيظ",
    description:
      "تطبيق القرآن الكريم المتكامل: استماع متواصل، وضع تكرار الآيات للتحفيظ، وقراءة صفحات المصحف كاملة بدون اتصال بالإنترنت.",
    images: [
      {
        url: "/images/og-cover.png",
        width: 1200,
        height: 630,
        alt: "HiSaja Quran Platform",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "HiSaja | منصة القرآن الكريم",
    description:
      "استمع واقرأ واحفظ القرآن الكريم مع أوضاع متعددة تشمل المصحف المقروء أوفلاين والمراجع الذكي.",
    images: ["/images/og-cover.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export const viewport = {
  themeColor: "#0f172a",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({ children }) {
  // معرف Google Analytics (إذا كنت تستخدمه)
  const gaId = process.env.NEXT_PUBLIC_GA_ID;

  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning className={amiriQuran.variable}>
      <head>
        <meta name="mobile-web-app-capable" content="yes" />
        {/* إذا كان لديك كود Google Analytics مضمن، استخدمه بهذه الطريقة الصحيحة: */}
        {gaId && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
              strategy="afterInteractive"
            />
            <Script id="google-analytics" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${gaId}');
              `}
            </Script>
          </>
        )}
      </head>
      <body className="min-h-screen bg-slate-50 text-slate-900 antialiased relative flex flex-col">
        <LanguageProvider>
          <AuthProvider>
            <span className="pointer-events-none fixed h-full w-full left-0 top-0 bg-[#becfd9] flex justify-center items-center overflow-hidden z-0">
              <div className="relative w-full h-full lg:hidden">
                <Image
                  src="/images/bg.png"
                  alt="Background"
                  fill
                  priority
                  className="object-cover"
                />
              </div>

              <div className="hidden lg:contents">
                <VideoSlider />
              </div>

              <span className="absolute h-full w-full top-0 left-0 bg-gradient-to-t from-slate-400/60 to-slate-400/0 bggr"></span>
            </span>

            <Navbar />

            <main className="flex flex-col flex-1 w-full px-4 lg:px-32 mx-auto py-8 relative z-10">
              {children}
            </main>

            <InstallPrompt />
          </AuthProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}