'use client';

import { useRef, useState } from 'react';
import RichTextEditor from '@/components/admin/RichTextEditor';
import BlogPreviewModal from '@/components/admin/BlogPreviewModal';

export default function EditForm({ blog }: { blog: any }) {
  const formRef = useRef<HTMLFormElement | null>(null);

  const [coverImages, setCoverImages] = useState<FileList | null>(null);
  const [imageMode, setImageMode] = useState<'append' | 'replace'>('replace');
  const [enableSchema, setEnableSchema] = useState<boolean>(!!blog.enableCustomSchema);

  // Preview state
  const [showPreview, setShowPreview] = useState(false);
  const [previewData, setPreviewData] = useState<any>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
   const fd = new FormData(e.currentTarget);

fd.set('imageMode', imageMode);
fd.set('enableCustomSchema', enableSchema ? 'true' : 'false');

// Handle images and alt text correctly
if (coverImages && coverImages.length > 0) {
  Array.from(coverImages).forEach((f) => fd.append('coverImages', f));

  // Send alt texts ONLY if new images are being uploaded
  const altInput = e.currentTarget.coverImageAlts?.value?.trim();
  if (altInput) fd.set('coverImageAlts', altInput);
} else if (imageMode === 'replace') {
  // If user chooses replace but uploads nothing, still reset alts
  const altInput = e.currentTarget.coverImageAlts?.value?.trim();
  fd.set('coverImageAlts', altInput || '');
}


    try {
      const res = await fetch(
        `https://agent-backend.solisinsurify.com/website/blogs/${blog.id}`,
        {
          method: 'PATCH',
          headers: {
            'x-admin-token': 'SolisInsurifyAdmin', // 🔑 required
          },
          body: fd,
        }
      );

      if (res.ok) {
        window.location.href = '/admin/blogs';
      } else {
        const errText = await res.text();
        alert('Failed to update blog: ' + errText);
      }
    } catch (err) {
      console.error(err);
      alert('Network error while updating blog.');
    }
  }

  function openPreview() {
    const formEl = formRef.current;
    if (!formEl) return;

    const fd = new FormData(formEl);
    const data: any = {};
    fd.forEach((value, key) => {
      data[key] = value;
    });

    if (coverImages && coverImages.length > 0) {
      data.coverImages = Array.from(coverImages).map((file) =>
        URL.createObjectURL(file)
      );
    } else {
      data.coverImages = blog.coverImages || [];
    }

    setPreviewData(data);
    setShowPreview(true);
  }

  async function onDelete() {
    if (!confirm('Delete this blog?')) return;

    try {
      const res = await fetch(
        `https://agent-backend.solisinsurify.com/website/blogs/${blog.id}`,
        {
          method: 'DELETE',
          headers: {
            'x-admin-token': 'SolisInsurifyAdmin',
          },
        }
      );

      if (res.ok) {
        window.location.href = '/admin/blogs';
      } else {
        const errText = await res.text();
        alert('Failed to delete blog: ' + errText);
      }
    } catch (err) {
      console.error(err);
      alert('Network error while deleting blog.');
    }
  }

  return (
    <main className="max-w-5xl mx-auto p-6 text-gray-700">
      <h1 className="text-xl font-semibold mb-4 text-gray-800">Edit Blog</h1>

      <form ref={formRef} className="space-y-8" onSubmit={onSubmit}>
        {/* Basic */}
        <section className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              name="title"
              defaultValue={blog.title}
              className="border p-2 rounded text-gray-700"
              placeholder="Title"
              required
            />
            <input
              name="slug"
              defaultValue={blog.slug}
              className="border p-2 rounded text-gray-700"
              placeholder="Slug"
              required
            />
            <input
              name="author"
              defaultValue={blog.author || ''}
              className="border p-2 rounded text-gray-700"
              placeholder="Author"
            />
            <input
              name="category"
              defaultValue={blog.category || ''}
              className="border p-2 rounded text-gray-700"
              placeholder="Category"
            />
            <input
              name="tags"
              defaultValue={
                Array.isArray(blog.tags)
                  ? blog.tags.join(', ')
                  : blog.tags || ''
              }
              className="border p-2 rounded md:col-span-2 text-gray-700"
              placeholder="Tags (comma or JSON)"
            />
          </div>
        </section>

        {/* Content */}
        <section className="space-y-4">
          <RichTextEditor
            name="sortContent"
            label="Short Content"
            initialValue={blog.sortContent || ''}
            height={280}
          />
          <RichTextEditor
            name="content"
            label="Content"
            initialValue={blog.content || ''}
            height={520}
          />
        </section>

        {/* SEO */}
        <section className="space-y-4">
          <h2 className="text-lg font-semibold text-gray-800">SEO Settings</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              name="metaTitle"
              defaultValue={blog.metaTitle || ''}
              className="border p-2 rounded text-gray-700"
              placeholder="Meta Title"
            />
            <input
              name="metaDescription"
              defaultValue={blog.metaDescription || ''}
              className="border p-2 rounded text-gray-700"
              placeholder="Meta Description"
            />
            <input
              name="canonicalUrl"
              defaultValue={blog.canonicalUrl || ''}
              className="border p-2 rounded text-gray-700"
              placeholder="Canonical URL"
            />
            <input
              name="metaRobots"
              defaultValue={blog.metaRobots || ''}
              className="border p-2 rounded text-gray-700"
              placeholder='Meta Robots (e.g., "index,follow")'
            />
            <input
              name="customH1"
              defaultValue={blog.customH1 || ''}
              className="border p-2 rounded md:col-span-2 text-gray-700"
              placeholder="Custom H1 (optional)"
            />
          </div>

          <div className="flex items-center gap-3 text-gray-700">
            <input
              id="enableCustomSchema"
              type="checkbox"
              checked={enableSchema}
              onChange={(e) => setEnableSchema(e.target.checked)}
              className="h-4 w-4"
            />
            <label
              htmlFor="enableCustomSchema"
              className="select-none text-gray-700"
            >
              Enable Custom Schema (JSON-LD)
            </label>
            <input
              type="hidden"
              name="enableCustomSchema"
              value={enableSchema ? 'true' : 'false'}
            />
          </div>

          <textarea
            name="customSchema"
            defaultValue={blog.customSchema || ''}
            className="border p-2 rounded w-full min-h-[120px] text-gray-700"
            placeholder="Paste JSON-LD here"
          />
        </section>

        {/* Images */}
        <section className="space-y-2">
          <h2 className="text-lg font-semibold text-gray-800">Cover Images</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <select
              value={imageMode}
              onChange={(e) =>
                setImageMode(e.target.value as 'append' | 'replace')
              }
              className="border p-2 rounded text-gray-700"
            >
              <option value="append">Append new images</option>
              <option value="replace">Replace all with new images</option>
            </select>
            <input
              name="coverImageAlts"
              defaultValue={
                Array.isArray(blog.coverImageAlts)
                  ? blog.coverImageAlts.join(', ')
                  : blog.coverImageAlts || ''
              }
              className="border p-2 rounded text-gray-700"
              placeholder="Image alt texts (comma or JSON)"
            />
          </div>
          <input
            type="file"
            multiple
            onChange={(e) => setCoverImages(e.target.files)}
            className="text-gray-700"
          />
        </section>

        {/* Action buttons */}
        <div className="flex gap-2">
          <button className="bg-black text-white px-4 py-2 rounded" type="submit">
            Save
          </button>
          <button
            className="bg-blue-600 text-white px-4 py-2 rounded"
            type="button"
            onClick={openPreview}
          >
            Preview
          </button>
          <button
            type="button"
            onClick={onDelete}
            className="bg-red-600 text-white px-4 py-2 rounded"
          >
            Delete
          </button>
        </div>
      </form>

      <BlogPreviewModal
        show={showPreview}
        onClose={() => setShowPreview(false)}
        data={previewData}
      />
    </main>
  );
}