export const metadata = {
  title: "My Next.js App",
  description: "A sample app",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
