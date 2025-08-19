import CookiePolicyPage from '@/components/cookie-policy';
import Layout from '@/components/layouts/Layout';
import ScrollToTop from '@/components/ScrollToTop';

const cookiePage = () => (
  <div className='mt-12'>
    <Layout >
    <CookiePolicyPage/>
    <ScrollToTop/>
    </Layout>
  </div>
);

export default cookiePage;