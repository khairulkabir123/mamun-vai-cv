import "./globals.css";

export const metadata = {
  title: "Md. Al Mamun - CV",
  description: "Professional CV of Md. Al Mamun, Sales Manager",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
