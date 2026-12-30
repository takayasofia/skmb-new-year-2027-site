import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Новогоднее предсказание | СКМБ",
  description: "Откройте своё новогоднее печенье с предсказанием на 2027 год.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ru"><body>{children}</body></html>;
}
