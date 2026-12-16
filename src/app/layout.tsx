import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Marco Gonzales · Software Engineer",
  description: "Portfólio de Marco Gonzales, engenheiro de software com foco em backend.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pt-BR"><body>{children}</body></html>;
}
