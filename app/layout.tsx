import type { Metadata } from "next";
import "./portfolio.css";

export const metadata: Metadata = {
  title: "Aldu | Multidisciplinary Graphic Designer",
  description: "Aldu's multidisciplinary graphic design portfolio."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
