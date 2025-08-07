'use client';

import React, { ReactNode } from 'react';
import Header from './Header';
import Footer from './Footer';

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
      <Footer />
    </>
  );
};

export default Layout;
