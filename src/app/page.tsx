

import Footer from "@/components/layouts/Footer";
import Header from "@/components/layouts/Header";
import Image from "next/image";

export default function Home() {
  return (
   <>
  <Header />
    <main style={{ padding: '2rem', textAlign: 'center' }}>
      <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Welcome to Solis Insurify</h1>
      <p style={{ fontSize: '1.2rem', color: '#555' }}>
        Your trusted partner in insurance solutions.
      </p>
      <Image
        src="/images/hero-image.jpg"
        alt="Hero Image"
        width={800}
        height={400}
        style={{ marginTop: '2rem', borderRadius: '8px' }}
      />
    </main>
    <Footer />
   </>
  );
}
