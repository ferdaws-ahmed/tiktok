// src/app/layout.js
import "./globals.css";

export const metadata = {
  title: "TokBoost - Premium TikTok Growth Platform",
  description: "Boost your TikTok Followers, Likes, and Views instantly with our secure, professional marketing system.",
  keywords: ["tiktok followers", "tiktok likes", "get tiktok views", "tokboost", "viral tiktok"],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="bg-[#0b0c10] text-white antialiased selection:bg-pink-500 selection:text-white">
        {/* Bhabishyote jodi universal Navbar ba Footer lage, ta direct ekhane dynamically thakbe */}
        {children}
      </body>
    </html>
  );
}