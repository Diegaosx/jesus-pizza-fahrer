import type React from "react"
import type { Metadata } from "next"
import "./globals.css"
import { Toaster } from "@/components/ui/toaster"

export const metadata: Metadata = {
  title: "JESUS PIZZAFAHRER - HOLZOFENPIZZA",
  description:
    "Leckere handgemachte Pizzas aus dem Holzofen für Ihre Party. Jetzt über WhatsApp bestellen! | Delicious handmade wood-fired pizzas for your party. Order now via WhatsApp! | Deliciosas pizzas caseiras do forno de lenha para sua festa. Peça agora pelo WhatsApp!",
  keywords: "Pizza, Holzofenpizza, Party Service, Pizzafahrer, Lieferservice, Pizza Delivery, Partyservice",
  authors: [{ name: "Jesus Pizzafahrer" }],
  creator: "Jesus Pizzafahrer",
  publisher: "Jesus Pizzafahrer",
  robots: "index, follow",
  openGraph: {
    type: "website",
    locale: "de_DE",
    url: "https://jesuspizzafahrer.ch",
    siteName: "JESUS PIZZAFAHRER - HOLZOFENPIZZA",
    title: "JESUS PIZZAFAHRER - HOLZOFENPIZZA",
    description: "Leckere handgemachte Pizzas aus dem Holzofen für Ihre Party",
    images: [
      {
        url: "https://jesuspizzafahrer.ch/images/design-mode/pizzeirooooooooo.png",
        width: 1200,
        height: 630,
        alt: "Jesus Pizzafahrer Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "JESUS PIZZAFAHRER - HOLZOFENPIZZA",
    description: "Leckere handgemachte Pizzas aus dem Holzofen für Ihre Party",
    images: ["https://jesuspizzafahrer.ch/images/design-mode/pizzeirooooooooo.png"],
  },
  icons: {
    icon: [
      { url: "/icon.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    shortcut: "/favicon.ico",
    apple: "/icon.png",
  },
  manifest: "/site.webmanifest",
  alternates: {
    languages: {
      de: "https://jesuspizzafahrer.ch",
      en: "https://jesuspizzafahrer.ch?lang=en",
      "pt-BR": "https://jesuspizzafahrer.ch?lang=pt",
    },
  },
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="de">
      <head>
        <link rel="canonical" href="https://jesuspizzafahrer.ch" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#DC2626" />
        <link rel="icon" type="image/x-icon" href="/favicon.ico" />
      </head>
      <body>
        {children}
        <Toaster />
      </body>
    </html>
  )
}
