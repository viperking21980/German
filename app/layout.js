import "./globals.css";

export const metadata = {
  title: "Wortkarten — German vocab, A1 to B1",
  description:
    "Spaced-repetition flashcards built from the official Goethe-Institut Wortlisten, with example sentences in context.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
