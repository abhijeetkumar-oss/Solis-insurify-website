'use client';

import { useRef, useState } from 'react';
import RichTextEditor from '@/components/admin/RichTextEditor';
import BlogPreviewModal from '@/components/admin/BlogPreviewModal';

export default function EditForm({ blog }: { blog: any }) {
  const formRef = useRef<HTMLFormElement | null>(null);

  const [coverImages, setCoverImages] = useState<FileList | null>(null);
  const [imageMode, setImageMode] = useState<'append' | 'replace'>('append');
  const [enableSchema, setEnableSchema] = useState<boolean>(!!blog.enableCustomSchema);

  // Preview state
  const [showPreview, setShowPreview] = useState(false);
  const [previewData, setPreviewData] = useState<any>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);

    // normalize fields
    fd.set('imageMode', imageMode);
    fd.set('enableCustomSchema', enableSchema ? 'true' : 'false');

    if (coverImages) Array.from(coverImages).forEach((f) => fd.append('coverImages', f));

    // Sanity (optional): ensure editors present
    // console.log('content:', fd.get('content')); console.log('sortContent:', fd.get('sortContent'));

    const res = await fetch(`/api/admin/blogs?id=${blog.id}`, {
      method: 'PATCH',
      body: fd,
    });
    if (res.ok) window.location.href = '/admin/blogs';
    else alert('Failed to update blog');
  }

  function openPreview() {
    // Build data from the current form state
    const formEl = formRef.current;
    if (!formEl) return;

    const fd = new FormData(formEl);
    const data: any = {};
    fd.forEach((value, key) => {
      data[key] = value;
    });

    // If new images were selected, use previewable blob URLs; else use existing images
    if (coverImages && coverImages.length > 0) {
      data.coverImages = Array.from(coverImages).map((file) => URL.createObjectURL(file));
    } else {
      data.coverImages = blog.coverImages || [];
    }

    setPreviewData(data);
    setShowPreview(true);
  }

  async function onDelete() {
    if (!confirm('Delete this blog?')) return;
    const res = await fetch(`/api/admin/blogs?id=${blog.id}`, { method: 'DELETE' });
    if (res.ok) window.location.href = '/admin/blogs';
    else alert('Failed to delete');
  }

  return (
    <main className="max-w-5xl mx-auto p-6">
      <h1 className="text-xl font-semibold mb-4">Edit Blog</h1>

      <form ref={formRef} className="space-y-8" onSubmit={onSubmit}>
        {/* Basic */}
        <section className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              name="title"
              defaultValue={blog.title}
              className="border p-2 rounded"
              placeholder="Title"
              required
            />
            <input
              name="slug"
              defaultValue={blog.slug}
              className="border p-2 rounded"
              placeholder="Slug"
              required
            />
            <input
              name="author"
              defaultValue={blog.author || ''}
              className="border p-2 rounded"
              placeholder="Author"
            />
            <input
              name="category"
              defaultValue={blog.category || ''}
              className="border p-2 rounded"
              placeholder="Category"
            />
            <input
              name="tags"
              defaultValue={Array.isArray(blog.tags) ? blog.tags.join(', ') : blog.tags || ''}
              className="border p-2 rounded md:col-span-2"
              placeholder="Tags (comma or JSON)"
            />
          </div>
        </section>

        {/* Content */}
        <section className="space-y-4">
          {/* IMPORTANT: initialValue must be passed; the editor is controlled
              and will set its hidden input + visual content on mount & when this changes */}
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
          <h2 className="text-lg font-semibold">SEO Settings</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              name="metaTitle"
              defaultValue={blog.metaTitle || ''}
              className="border p-2 rounded"
              placeholder="Meta Title"
            />
            <input
              name="metaDescription"
              defaultValue={blog.metaDescription || ''}
              className="border p-2 rounded"
              placeholder="Meta Description"
            />
            <input
              name="canonicalUrl"
              defaultValue={blog.canonicalUrl || ''}
              className="border p-2 rounded"
              placeholder="Canonical URL"
            />
            <input
              name="metaRobots"
              defaultValue={blog.metaRobots || ''}
              className="border p-2 rounded"
              placeholder='Meta Robots (e.g., "index,follow")'
            />
            <input
              name="customH1"
              defaultValue={blog.customH1 || ''}
              className="border p-2 rounded md:col-span-2"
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
            <label htmlFor="enableCustomSchema" className="select-none">
              Enable Custom Schema (JSON‑LD)
            </label>
            <input type="hidden" name="enableCustomSchema" value={enableSchema ? 'true' : 'false'} />
          </div>

          <textarea
            name="customSchema"
            defaultValue={blog.customSchema || ''}
            className="border p-2 rounded w-full min-h-[120px]"
            placeholder="Paste JSON‑LD here"
          />
        </section>

        {/* Images */}
        <section className="space-y-2">
          <h2 className="text-lg font-semibold">Cover Images</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <select
              value={imageMode}
              onChange={(e) => setImageMode(e.target.value as 'append' | 'replace')}
              className="border p-2 rounded"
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
              className="border p-2 rounded"
              placeholder="Image alt texts (comma or JSON)"
            />
          </div>
          <input type="file" multiple onChange={(e) => setCoverImages(e.target.files)} />
        </section>

        {/* Action buttons */}
        <div className="flex gap-2">
          <button className="bg-black text-white px-4 py-2 rounded" type="submit">
            Save
          </button>
          <button
            className="bg-blue-600 text-white px-4 py-2 rounded"
            type="button"
            onClick={openPreview}  // <-- no reset; pulls values via FormData
          >
            Preview
          </button>
          <button type="button" onClick={onDelete} className="bg-red-600 text-white px-4 py-2 rounded">
            Delete
          </button>
        </div>
      </form>

      {/* Preview Modal */}
      <BlogPreviewModal show={showPreview} onClose={() => setShowPreview(false)} data={previewData} />
    </main>
  );
}
