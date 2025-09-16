// app/privacy-policy/page.tsx
import type { Metadata } from 'next';
import Script from "next/script";
import Layout from '@/components/layouts/Layout';
import ScrollToTop from '@/components/ScrollToTop';
import CookiePolicyPage from '@/components/cookie-policy'; // replace with your actual Privacy component



export default function PrivacyPolicyPage() {
 
      

  return (
    <>
     {/* ✅ Inject JSON-LD schema into <head> */}
    
    <Layout>
      <div className='mt-12'>
      <CookiePolicyPage />
    </div>
    </Layout>
    </>
  );
}
