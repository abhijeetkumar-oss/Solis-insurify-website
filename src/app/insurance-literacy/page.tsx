import Layout from '@/components/layouts/Layout';
import InsuranceLiteracy from '@/components/Pages/InsuranceLiteracy/Main';
import ProductsAndServices from '@/components/Pages/Products&Services/ProductsServices';
import ScrollToTop from '@/components/ScrollToTop';

const ContactPage = () => (
  <div>
    <Layout >
    <InsuranceLiteracy />
    <ScrollToTop />
    </Layout>
  </div>
);

export default ContactPage;