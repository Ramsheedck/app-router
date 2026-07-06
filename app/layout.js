import "./globals.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Providers from "./providers";

export const metadata = {
  title: "E-Commerce App",
  description: "Next.js App Router Project",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Providers>
          <Navbar />
          <main className="container">
            {children}
          </main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}