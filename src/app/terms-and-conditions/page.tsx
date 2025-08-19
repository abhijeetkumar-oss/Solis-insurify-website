import Layout from '@/components/layouts/Layout';
import ScrollToTop from '@/components/ScrollToTop';
import TermsAndConditionsPage from '@/components/terms-and-conditions';

const termPage = () => (
  <div className='mt-12'>
    <Layout >
    <TermsAndConditionsPage/>
    <ScrollToTop />
    </Layout>
  </div>
);

export default termPage;