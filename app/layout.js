import "./globals.css";

export const metadata = {
  title: "Gengz Automobile — Good Cars With Affordable Prices | Kumasi",
  icons: {
    icon: "/logo/favicon-32.png",
    apple: "/logo/favicon-180.png",
  },
  description:
    "Gengz Automobile is a used-car lot in Kumasi, Ghana. Toyota, Nissan, Hyundai, Kia, Renault and more. Price on enquiry — call or WhatsApp +233 24 667 9348.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
