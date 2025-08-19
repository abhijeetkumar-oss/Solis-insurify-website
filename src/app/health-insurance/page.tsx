import ContactSection from '@/components/Contact';
import HealthInsuranceLanding from '@/components/Insurance/HealthInsurance';
import Layout from '@/components/layouts/Layout';
import ScrollToTop from '@/components/ScrollToTop';

const HealthPage = () => (
  <div>
    <Layout >
    <HealthInsuranceLanding />
    <ScrollToTop />
    </Layout>
  </div>
);

export default HealthPage;