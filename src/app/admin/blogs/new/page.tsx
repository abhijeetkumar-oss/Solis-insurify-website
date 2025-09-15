'use client';

import { useState } from 'react';
import RichTextEditor from '@/components/admin/RichTextEditor';

export default function NewBlogPage() {
  const [coverImages, setCoverImages] = useState<FileList | null>(null);
  const [enableSchema, setEnableSchema] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);

    // normalize boolean checkbox
    fd.set('enableCustomSchema', enableSchema ? 'true' : 'false');

    // add uploaded cover images
    if (coverImages) {
      Array.from(coverImages).forEach((f) => fd.append('coverImages', f));
    }

    // 🔹 add schema JSON-LD
    const schema = {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: fd.get('title') || 'Untitled Blog',
      author: fd.get('author') || 'Unknown'
    };
    fd.set('schema', JSON.stringify(schema));

    try {
      const res = await fetch(
        'https://agent-backend.solisinsurify.com/website/blogs',
        {
          method: 'POST',
          headers: {
            'x-admin-token': 'SolisInsurifyAdmin' // ✅ REQUIRED header
            // ❌ no Content-Type → browser will set correct multipart boundary
          },
          body: fd
        }
      );

      if (res.ok) {
        window.location.href = '/admin/blogs';
      } else {
        const errText = await res.text();
        alert('Failed to create blog: ' + errText);
      }
    } catch (err) {
      console.error(err);
      alert('Network error. Please try again.');
    }
  }

  return (
    <main className="max-w-5xl mx-auto p-6 text-gray-700">
      <h1 className="text-xl font-semibold mb-4 text-gray-800">Create Blog</h1>

      <form onSubmit={onSubmit} className="space-y-8">
        {/* Basic */}
        <section className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              name="title"
              className="border p-2 rounded text-gray-700"
              placeholder="Title"
              required
            />
            <input
              name="slug"
              className="border p-2 rounded text-gray-700"
              placeholder="Slug"
              required
            />
            <input
              name="author"
              className="border p-2 rounded text-gray-700"
              placeholder="Author"
            />
            <input
              name="category"
              className="border p-2 rounded text-gray-700"
              placeholder="Category"
            />
            <input
              name="tags"
              className="border p-2 rounded md:col-span-2 text-gray-700"
              placeholder="Tags (comma or JSON)"
            />
          </div>
        </section>

        {/* Content */}
        <section className="space-y-4">
          <RichTextEditor name="sortContent" label="Short Content" height={280} />
          <RichTextEditor name="content" label="Content" height={520} />
        </section>

        {/* SEO */}
        <section className="space-y-4">
          <h2 className="text-lg font-semibold text-gray-800">SEO Settings</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              name="metaTitle"
              className="border p-2 rounded text-gray-700"
              placeholder="Meta Title"
            />
            <input
              name="metaDescription"
              className="border p-2 rounded text-gray-700"
              placeholder="Meta Description"
            />
            <input
              name="canonicalUrl"
              className="border p-2 rounded text-gray-700"
              placeholder="Canonical URL"
            />
            <input
              name="metaRobots"
              className="border p-2 rounded text-gray-700"
              placeholder='Meta Robots (e.g., "index,follow")'
            />
            <input
              name="customH1"
              className="border p-2 rounded md:col-span-2 text-gray-700"
              placeholder="Custom H1 (optional)"
            />
          </div>

          <div className="flex items-center gap-3">
            <input
              id="enableCustomSchema"
              type="checkbox"
              checked={enableSchema}
              onChange={(e) => setEnableSchema(e.target.checked)}
              className="h-4 w-4"
            />
            <label htmlFor="enableCustomSchema" className="select-none text-gray-700">
              Enable Custom Schema (JSON-LD)
            </label>
            {/* hidden field for non-JS fallback */}
            <input
              type="hidden"
              name="enableCustomSchema"
              value={enableSchema ? 'true' : 'false'}
            />
          </div>

          <textarea
            name="customSchema"
            className="border p-2 rounded w-full min-h-[120px] text-gray-700"
            placeholder='Paste JSON-LD here (only used if "Enable" is checked)'
          />
        </section>

        {/* Images */}
        <section className="space-y-2">
          <h2 className="text-lg font-semibold text-gray-800">Cover Images</h2>
          <input
            type="file"
            multiple
            onChange={(e) => setCoverImages(e.target.files)}
            className="text-gray-600"
          />
          <input
            name="coverImageAlts"
            className="border p-2 rounded w-full text-gray-700"
            placeholder="Image alt texts (comma or JSON; align with upload order)"
          />
        </section>

        <button className="bg-black text-white px-4 py-2 rounded">Save</button>
      </form>
    </main>
  );
}