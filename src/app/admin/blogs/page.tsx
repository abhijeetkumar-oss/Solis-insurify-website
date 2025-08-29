import { headers } from 'next/headers';

async function absoluteUrl(path: string) {
  const h = await headers();
  const proto = h.get('x-forwarded-proto') ?? 'http';
  const host = h.get('x-forwarded-host') ?? h.get('host');
  return `${proto}://${host}${path}`;
}

export default async function BlogsList() {
  const url = await absoluteUrl('/api/admin/blogs');
  const r = await fetch(url, { cache: 'no-store' });
  const blogs = await r.json();

  return (
    <main className="max-w-7xl mx-auto p-6 bg-white min-h-screen">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold">Blogs</h1>
        <a
          className="px-4 py-2 rounded bg-black text-white hover:bg-gray-800 transition"
          href="/admin/blogs/new"
        >
          + New Blog
        </a>
      </div>

      {/* Blog Cards */}
      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        {blogs.map((b: any) => {
          const coverImage =
            Array.isArray(b.coverImages) && b.coverImages.length > 0
              ? b.coverImages[0]
              : null;
          const coverAlt =
            Array.isArray(b.coverImageAlts) && b.coverImageAlts.length > 0
              ? b.coverImageAlts[0]
              : b.title;

          return (
            <div
              key={b.id}
              className="bg-white border rounded-lg shadow hover:shadow-lg transition flex flex-col"
            >
              {/* Image */}
              {coverImage ? (
                <img
                  src={coverImage}
                  alt={coverAlt}
                  className="w-full h-48 object-cover"
                />
              ) : (
                <div className="w-full h-48 bg-gray-200 flex items-center justify-center text-gray-500">
                  No Image
                </div>
              )}

              {/* Content */}
              <div className="p-4 flex flex-col flex-1">
                <h2 className="text-lg font-semibold mb-1 line-clamp-2">{b.title}</h2>
                <p className="text-sm text-gray-500 mb-3">{b.category || '-'}</p>
                <div
                  className="text-sm text-gray-700 flex-1 line-clamp-3"
                  dangerouslySetInnerHTML={{
                    __html: b.sortContent || '',
                  }}
                />
                <div className="mt-4 flex justify-between items-center">
                  <span className="text-xs text-gray-400">
                    {new Date(b.updatedAt).toLocaleDateString()}
                  </span>
                  <a
                    className="text-sm text-blue-600 hover:underline"
                    href={`/admin/blogs/${b.id}`}
                  >
                    Edit
                  </a>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </main>
  );
}
