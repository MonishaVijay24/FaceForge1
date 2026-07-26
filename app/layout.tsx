import type { Metadata, Viewport } from "next";
import type { PropsWithChildren } from "react";
import { AppProviders } from "@/components/providers/AppProviders";
import { invitationContent } from "@/config/content";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: `${invitationContent.couple.names} | Engagement Invitation`,
  description: `A cinematic engagement invitation for ${invitationContent.couple.names} at ${invitationContent.couple.venueName}.`,
  openGraph: {
    title: `${invitationContent.couple.names} | Engagement Invitation`,
    description: invitationContent.story.quote,
    images: [invitationContent.couple.heroImage],
    type: "website"
  }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#101b17"
};

export default function RootLayout({ children }: PropsWithChildren) {
  return (
    <html lang="en">
      <body>
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
