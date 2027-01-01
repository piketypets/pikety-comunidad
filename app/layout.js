import { Poppins } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata = {
  title: "Pikety Comunidad | Todo para tu mascota en Panamá",
  description:
    "Encuentra guarderías, hoteles, baño y peluquería, paquetes, tiendas, veterinarias y adopción en Panamá.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body className={poppins.className} suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
