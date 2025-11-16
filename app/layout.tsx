import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Ahmedabad Healthy Routine Planner",
  description:
    "Personalized daily routine and diet plan designed for staying healthy in Ahmedabad's climate and lifestyle.",
  openGraph: {
    title: "Ahmedabad Healthy Routine Planner",
    description:
      "Build a balanced daily routine and nourishing diet tailored to Ahmedabad's climate, food culture, and lifestyle.",
    url: "https://agentic-bc40cb1b.vercel.app",
    siteName: "Ahmedabad Healthy Routine Planner",
    locale: "en_IN",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Ahmedabad Healthy Routine Planner",
    description:
      "Get an actionable daily schedule and diet plan created for living well in Ahmedabad."
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body data-theme="sunrise">{children}</body>
    </html>
  );
}
