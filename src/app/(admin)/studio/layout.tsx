import "../../globals.css";

export const metadata = {
  title: "TechAge Admin",
  description: "Content studio for the TechAge store",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
