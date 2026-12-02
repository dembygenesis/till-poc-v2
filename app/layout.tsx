import type { Metadata } from "next";
import "@/lab/lab.css";

export const metadata: Metadata = {
  title: "Till",
  description: "A café till, built one version at a time",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ margin: 0 }}>{children}</body>
    </html>
  );
}
