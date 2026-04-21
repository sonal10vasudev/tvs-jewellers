import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'T Vasudeva Setty & Sons | Heritage Jewellers Since 1926 | Bengaluru',
  description: 'Fourth generation heritage jewellery store in Bengaluru. 916 Hallmarked Gold Jewellery, 925 Sterling Silver Articles & Custom Handcrafted Designs. Visit us at Avenue Road, Bengaluru.',
  keywords: 'gold jewellery, silver jewellery, Bengaluru jewellers, hallmarked gold, 916 gold, 925 silver, temple jewellery, custom jewellery, Avenue Road',
  openGraph: {
    title: 'T Vasudeva Setty & Sons | Heritage Jewellers',
    description: 'Fourth generation heritage jewellery store. 916 Hallmarked Gold & 925 Silver.',
    type: 'website',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
