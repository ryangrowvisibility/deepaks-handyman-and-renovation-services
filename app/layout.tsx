import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Deepak's Handyman & Renovation Services | Manteca's Most Trusted",
  description:
    "Deepak's Handyman — 19 perfect 5-star reviews, emergency availability, bathroom remodels, flooring, fencing & more. Serving Manteca, CA Mon–Sat 8am–8pm.",
  openGraph: {
    title: "Deepak's Handyman & Renovation | Manteca, CA",
    description:
      "19 perfect reviews. Emergency response. Repairs, remodels, and renovations — Mon–Sat 8am–8pm.",
    images: [
      {
        url: "https://s3-media0.fl.yelpcdn.com/bphoto/NsJh6F9asPrf-k6OYRFxbQ/l.jpg",
        width: 1200,
        height: 630,
        alt: "Deepak's Handyman renovation work",
      },
    ],
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
