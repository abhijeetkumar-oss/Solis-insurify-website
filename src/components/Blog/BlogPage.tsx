import React from 'react';
import Layout from '../layouts/Layout';
import HeroSection from './HeroSection';
import BlogPagee from './BlogPagee';
import BlogCard from '../Blog/BlogCard';

const BlogPage: React.FC = () => {
  return (
    <Layout>
      {/* The listing loads client-side, so the page's H1 is rendered statically
          here — otherwise the exported HTML ships with no heading at all. */}
      <h1 className="sr-only">Insurance blog — guides and updates from Solis Insurify</h1>
      {/* HeroSection requires a blog prop, so only render here if you plan to pass one */}
      {/* <HeroSection blog={someBlog} /> */}
      {/* <BlogCard blog={someBlog} /> */}
      <BlogPagee />
    </Layout>
  );
};

export default BlogPage;