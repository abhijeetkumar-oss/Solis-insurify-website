import React, { ReactNode } from 'react';

type LayoutsProps = {
    children: ReactNode;
};

const Header: React.FC = () => (
    <header style={{ padding: '1rem', background: '#f5f5f5' }}>
        <h1>Site Header</h1>
    </header>
);

const Footer: React.FC = () => (
    <footer style={{ padding: '1rem', background: '#f5f5f5', marginTop: '2rem' }}>
        <p>© 2024 Your Company</p>
    </footer>
);

const Layouts: React.FC<LayoutsProps> = ({ children }) => (
    <>
        <Header />
        <main>{children}</main>
        <Footer />
    </>
);

export default Layouts;