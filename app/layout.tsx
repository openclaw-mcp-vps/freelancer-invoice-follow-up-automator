import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Invoice Follow-Up Automator — Stop Chasing Payments",
  description: "Automate invoice follow-ups with escalating templates. Never manually chase a late payment again. Built for freelancers, consultants, and small agencies."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="db1adc8e-b9dc-44cd-b835-ec8318bcb16f"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
