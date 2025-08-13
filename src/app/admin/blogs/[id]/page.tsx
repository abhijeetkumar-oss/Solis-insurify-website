// import EditForm from "../[id]/ui";


// async function getBlog(id: string) {
//   const r = await fetch(`${process.env.INSURIFY_API_BASE_URL}/website/blogs/all`, { cache: 'no-store' });
//   const all = await r.json();
//   return all.find((b: any) => b.id === id);
// }

// export default async function EditBlogPage({ params }: { params: { id: string } }) {
//   const blog = await getBlog(params.id);
//   if (!blog) return <div className="p-6">Not found</div>;
//   return <EditForm blog={blog} />;
// }

import EditForm from "../[id]/ui";

async function getBlog(id: string) {
  const r = await fetch(`${process.env.INSURIFY_API_BASE_URL}/website/blogs/all`, {
    cache: "no-store",
  });
  const all = await r.json();
  return all.find((b: any) => b.id === id);
}

// ✅ Correct type for params: plain object, not Promise
interface EditBlogPageProps {
  params: {
    id: string;
  };
}

export default async function EditBlogPage({ params }: EditBlogPageProps) {
  const blog = await getBlog(params.id);

  if (!blog) {
    return <div className="p-6">Not found</div>;
  }

  return <EditForm blog={blog} />;
}
