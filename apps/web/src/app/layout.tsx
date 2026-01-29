import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

import { SmoothScroll, MotionProvider, CartDrawer, MagneticButton, ChatInterface, UserProfile } from "@riiqx/ui";
import { Analytics } from "@vercel/analytics/react";



import { useCart } from "@riiqx/features";

function CartTrigger() {
  // We need a separate client component for hooks usually, but since this is inside RootLayout bodies children, 
  // and we are using "use client" in the UI package, we can try using it here if we mark layout as client?
  // No, RootLayout is server component. We should make a separate Client wrapper or just put the trigger in the Page.
  // Actually, CartDrawer is "use client", so we can put it here.
  // But useCart hook calls need to be in a client component.
  // Let's create a "CartContainer" in this file? No, "use client" can't be inline.
  // I will just add CartDrawer here (it handles its own state mostly) and a separate FloatingCartButton.
  return null;
}
// Moving the button logic to a separate component file is cleaner, but for speed, I'll rely on the CartDrawer being there
// and add a temporary button in the Page or a new header component later.
// Wait, `CartDrawer` needs to be mounted.

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-primary`}
      >
        <MotionProvider>
          <SmoothScroll>
            <div className="fixed top-8 right-8 z-[60]">
              <UserProfile />
            </div>
            {children}
            <CartDrawer />

            <ChatInterface />
          </SmoothScroll>
          <Analytics />
        </MotionProvider>
      </body>
    </html>
  );
}


