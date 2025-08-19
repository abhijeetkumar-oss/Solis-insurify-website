import Layout from '@/components/layouts/Layout';
import PrivacyPolicyPage from '@/components/privacy-policy';
import ScrollToTop from '@/components/ScrollToTop';

const privacyPage = () => (
  <div className='mt-12'>
    <Layout >
    <PrivacyPolicyPage/>
    <ScrollToTop />
    </Layout>
  </div>
);

export default privacyPage;