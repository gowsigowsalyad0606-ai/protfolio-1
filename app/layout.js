import { Lato } from "next/font/google";
import SmoothScroll from "@/components/SmoothScroll";
import "./globals.css";

const lato = Lato({
  subsets: ["latin"],
  weight: ["100", "300", "400", "700", "900"],
  variable: "--font-lato",
});

export const metadata = {
  title: "Gowsalya D | Software Developer",
  description: "Official portfolio of Gowsalya D, a software developer specialized in building scalable web and mobile applications.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark">
      <body className={`${lato.variable} font-lato antialiased bg-background text-foreground`}>
        <div className="noise-overlay" />
        <SmoothScroll>
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
