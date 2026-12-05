import type { Metadata, Viewport } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";

export const viewport: Viewport = {
  themeColor: "#0B0B0B",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://shootive.in"),
  title: {
    default: "Shootive | Premium Video Production, Viral Reels & Cinematic Ads",
    template: "%s | Shootive",
  },
  description:
    "Shootive is a premier cinematic video production & creative agency based in Sindhanur, Karnataka. We engineer viral vertical Instagram reels, 4K brand campaigns, restaurant & commercial ad shoots, ethnic fashion films, and milestone celebrations.",
  keywords: [
    "Shootive",
    "shootive.in",
    "video production Sindhanur",
    "cinematic videography Karnataka",
    "viral Instagram reels production",
    "commercial ad shoot",
    "brand campaign videography",
    "restaurant promo video",
    "fashion brand video shoot",
    "jewelry videography",
    "business promo videos Raichur",
    "creative agency Karnataka",
    "drone videography Sindhanur",
    "4K video editing",
    "social media video marketing",
    "professional videographer near me",
    "wedding cinematography Karnataka",
  ],
  authors: [{ name: "Shootive Creative Agency", url: "https://shootive.in" }],
  creator: "Shootive",
  publisher: "Shootive",
  formatDetection: {
    telephone: true,
    email: true,
    address: true,
  },
  alternates: {
    canonical: "https://shootive.in",
  },
  openGraph: {
    title: "Shootive – Creativity in Every Frame | Cinematic Video Agency",
    description:
      "Every Moment Has a Story. We Make It Extraordinary. 4K Brand Campaigns, Viral Reels, and Cinematic Video Production.",
    url: "https://shootive.in",
    siteName: "Shootive",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/shootive%20logo%20black%20theme.png",
        width: 1200,
        height: 630,
        alt: "Shootive - Creativity in Every Frame",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Shootive – Creativity in Every Frame",
    description:
      "Every Moment Has a Story. We Make It Extraordinary. High-impact video production & viral reels.",
    images: ["/shootive%20logo%20black%20theme.png"],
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
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/icon.png", sizes: "48x48", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfessionalService",
        "@id": "https://shootive.in/#organization",
        name: "Shootive",
        alternateName: "Shootive Creative Agency",
        url: "https://shootive.in",
        logo: "https://shootive.in/shootive%20logo%20black%20theme.png",
        image: "https://shootive.in/shootive%20logo%20black%20theme.png",
        description:
          "Shootive is a premier cinematic video production and creative agency in Sindhanur, Karnataka specializing in 4K commercial advertisements, viral Instagram reels, restaurant showcases, ethnic fashion videography, and milestone celebrations.",
        telephone: "+919481344063",
        priceRange: "₹₹",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Sindhanur",
          addressRegion: "Karnataka",
          postalCode: "584128",
          addressCountry: "IN",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: 15.7667,
          longitude: 76.7628,
        },
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: [
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
              "Saturday",
              "Sunday",
            ],
            opens: "09:00",
            closes: "21:00",
          },
        ],
        sameAs: [
          "https://www.instagram.com/reel/DgRtN65uLpH/",
          "https://www.instagram.com/reel/DgP9ACwRoUx/",
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Video Production Services",
          itemListElement: [
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Viral Social-First Vertical Reels",
                description:
                  "Dynamic 9:16 vertical storytelling crafted for high engagement and viral organic reach on Instagram.",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Commercial Brand Campaigns & Advertisements",
                description:
                  "High-end 4K commercial videos and scripted brand storytelling for digital marketing campaigns.",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Restaurant & Food Hospitality Showcases",
                description:
                  "Appetizing slow-motion cinematography, food reels, and dining ambience video production.",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Ethnic Fashion & Apparel Videography",
                description:
                  "Festive collections, kurta embroidery, lookbooks, and luxury clothing line campaigns.",
              },
            },
          ],
        },
      },
      {
        "@type": "WebSite",
        "@id": "https://shootive.in/#website",
        url: "https://shootive.in",
        name: "Shootive",
        description: "Every Moment Has a Story. We Make It Extraordinary.",
        publisher: {
          "@id": "https://shootive.in/#organization",
        },
        inLanguage: "en-IN",
      },
    ],
  };

  return (
    <html lang="en" className="h-full antialiased scroll-smooth" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" type="image/png" sizes="32x32" href="/icon-32.png" />
        <link rel="icon" type="image/png" sizes="192x192" href="/icon-192.png" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Manrope:wght@300;400;500;600;700;800&family=Inter:wght@300;400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col font-body selection:bg-[#FF7A00]/30 selection:text-white transition-colors duration-300 overflow-x-hidden">
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
