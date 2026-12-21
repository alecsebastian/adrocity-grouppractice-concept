import localFont from "next/font/local";

export const gambetta = localFont({
  src: [
    { path: "./fonts/Gambetta-Variable.woff2", style: "normal", weight: "300 700" },
    { path: "./fonts/Gambetta-VariableItalic.woff2", style: "italic", weight: "300 700" },
  ],
  variable: "--font-gambetta",
  display: "swap",
  fallback: ["Iowan Old Style", "Georgia", "serif"],
  adjustFontFallback: "Times New Roman",
});

export const instrument = localFont({
  src: [
    { path: "./fonts/InstrumentSans-Variable.woff2", style: "normal", weight: "400 600" },
  ],
  variable: "--font-instrument",
  display: "swap",
  fallback: ["Helvetica Neue", "Arial", "sans-serif"],
  adjustFontFallback: "Arial",
});
