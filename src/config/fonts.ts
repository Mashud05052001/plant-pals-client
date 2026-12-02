import {
  Fira_Code as FontMono,
  Fraunces as FontDisplay,
  Plus_Jakarta_Sans as FontSans,
} from "next/font/google";

// Body text: friendly, highly readable sans-serif
export const fontSans = FontSans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

// Headings: soft, organic serif that fits the botanical theme
export const fontDisplay = FontDisplay({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

export const fontMono = FontMono({
  subsets: ["latin"],
  variable: "--font-mono",
});
