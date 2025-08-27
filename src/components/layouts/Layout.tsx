'use client';

import React, { ReactNode } from 'react';
import Header from './Header';
import Footer from './Footer';
import WhatsAppButton from '../WhatsAppButton';
import DisableRightClick from '../DisableRightClick';
import ScrollToTop from '../ScrollToTop';

type LayoutProps = {
  children: ReactNode;
};

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <>
      <Header />
      <div className="scroll-smooth">
        {children}
      </div>
      <WhatsAppButton />
      <ScrollToTop/>
      <DisableRightClick />
     <Footer />
    </>
  );
};

export default Layout;
