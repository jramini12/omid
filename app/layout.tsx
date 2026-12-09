import type { Metadata, Viewport } from "next";
import { Familjen_Grotesk, Vazirmatn } from "next/font/google";
import "./globals.css";

const grotesk = Familjen_Grotesk({
  variable: "--font-grotesk",
  subsets: ["latin"],
});

const vazir = Vazirmatn({
  variable: "--font-farsi",
  subsets: ["arabic"],
  weight: ["300", "500"],
});

const siteDescription =
  "Omid means hope in Farsi. Seven iPhone apps built to help you start in 60 seconds using what is already in front of you.";

export const metadata: Metadata = {
  metadataBase: new URL("https://omid-ecru.vercel.app"),
  title: {
    default: "Omid, hope",
    template: "%s · Omid",
  },
  description: siteDescription,
  openGraph: {
    title: "Omid · Apps built to help you start",
    description: siteDescription,
    url: "https://omid-ecru.vercel.app",
    siteName: "Omid",
    images: [
      {
        url: "/photos/dawn.jpg",
        width: 1800,
        height: 1200,
        alt: "Omid, hope — dawn horizon",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Omid · Apps built to help you start",
    description: siteDescription,
    images: ["/photos/dawn.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#000000",
  colorScheme: "dark",
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${grotesk.variable} ${vazir.variable} antialiased`}>
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
