import "./globals.css";
import Nav from "./nav";
import Paimon from "./Paimon";
import Transitionprovider from "./provider/Transitionprovider";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Teyvat: the Traveler's road",
  description: "A fan-made tour of the nations of Genshin Impact",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Transitionprovider>
        <Nav />
        {children}
        <Paimon />
        </Transitionprovider>
      </body>
    </html>
  );
}
