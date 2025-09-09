import React from 'react';
import Layout from '../layouts/Layout';
import HeroSection from './HeroSection';
import BlogPagee from './BlogPagee';
import BlogCard from '../Blog/BlogCard';

const BlogPage: React.FC = () => {
  return (
    <Layout>
      {/* HeroSection requires a blog prop, so only render here if you plan to pass one */}
      {/* <HeroSection blog={someBlog} /> */}
      {/* <BlogCard blog={someBlog} /> */}
      <BlogPagee />
    </Layout>
  );
};

export default BlogPage;