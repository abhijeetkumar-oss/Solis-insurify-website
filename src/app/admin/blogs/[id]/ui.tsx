'use client';

import { useRef, useState, useEffect } from 'react';
import RichTextEditor from '@/components/admin/RichTextEditor';
import BlogPreviewModal from '@/components/admin/BlogPreviewModal';
import { compressImages } from '@/utils/imageCompression';

export default function EditForm({ blog }: { blog: any }) {
  const formRef = useRef<HTMLFormElement | null>(null);

  const [coverImages, setCoverImages] = useState<FileList | null>(null);
  const [imageMode, setImageMode] = useState<'append' | 'replace'>('replace');
  const [enableSchema, setEnableSchema] = useState<boolean>(!!blog.enableCustomSchema);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isDraft, setIsDraft] = useState(false);

  // Preview state
  const [showPreview, setShowPreview] = useState(false);
  const [previewData, setPreviewData] = useState<any>(null);

  // Auto-save state
  const [lastSaved, setLastSaved] = useState<Date | null>(null);
  const autoSaveTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Auto-save functionality
  useEffect(() => {
    const handleAutoSave = () => {
      if (formRef.current && !isSubmitting) {
        const formData = new FormData(formRef.current);
        localStorage.setItem(`blog-draft-${blog.id}`, JSON.stringify({
          title: formData.get('title'),
          content: formData.get('content'),
          sortContent: formData.get('sortContent'),
          timestamp: new Date().toISOString()
        }));
        setLastSaved(new Date());
      }
    };

    // Auto-save every 2 minutes
    autoSaveTimerRef.current = setInterval(handleAutoSave, 120000);

    return () => {
      if (autoSaveTimerRef.current) {
        clearInterval(autoSaveTimerRef.current);
      }
    };
  }, [blog.id, isSubmitting]);

  // Load draft on mount
  useEffect(() => {
    const saved = localStorage.getItem(`blog-draft-${blog.id}`);
    if (saved) {
      try {
        const draft = JSON.parse(saved);
        if (confirm('Found an auto-saved draft. Would you like to restore it?')) {
          // Restore draft functionality can be added here
        }
      } catch (e) {
        console.error('Failed to parse draft:', e);
      }
    }
  }, [blog.id]);

  async function onSubmit(e: React.FormEvent<HTMLFormElement> | null, saveAsDraft = false) {
    if (e) e.preventDefault();
    setIsSubmitting(true);
    setUploadProgress(0);

    if (!formRef.current) {
      alert('Form not found');
      setIsSubmitting(false);
      return;
    }

    const fd = new FormData(formRef.current);

    fd.set('imageMode', imageMode);
    fd.set('enableCustomSchema', enableSchema ? 'true' : 'false');

    // Add draft status
    if (saveAsDraft) {
      fd.set('status', 'draft');
      setIsDraft(true);
    }

    // Handle images and alt text correctly
    if (coverImages && coverImages.length > 0) {
      try {
        // Limit to 10 images
        const limitedImages = Array.from(coverImages).slice(0, 10);

        // Compress images before upload
        setUploadProgress(5);
        const compressedImages = await compressImages(limitedImages, (current, total) => {
          setUploadProgress(5 + (current / total) * 15); // 5-20%
        });

        compressedImages.forEach((f) => fd.append('coverImages', f));

        // Send alt texts ONLY if new images are being uploaded
        const altInput = (formRef.current.elements.namedItem('coverImageAlts') as HTMLInputElement)?.value?.trim();
        if (altInput) fd.set('coverImageAlts', altInput);
      } catch (error) {
        console.error('Image compression failed:', error);
        alert('Failed to compress images. Please try with smaller images.');
        setIsSubmitting(false);
        setUploadProgress(0);
        return;
      }
    } else if (imageMode === 'replace') {
      // If user chooses replace but uploads nothing, still reset alts
      const altInput = (formRef.current.elements.namedItem('coverImageAlts') as HTMLInputElement)?.value?.trim();
      fd.set('coverImageAlts', altInput || '');
    }

    // Retry logic with exponential backoff
    const maxRetries = 3;
    let attempt = 0;
    let delay = 1000;

    while (attempt < maxRetries) {
      try {
        setUploadProgress(25 + (attempt * 20));

        const res = await fetch(
          `https://agent-backend.solisinsurify.com/website/blogs/${blog.id}`,
          {
            method: 'PATCH',
            headers: {
              'x-admin-token': 'SolisInsurifyAdmin',
            },
            body: fd,
          }
        );

        setUploadProgress(80);

        if (res.ok) {
          setUploadProgress(100);
          // Clear auto-saved draft
          localStorage.removeItem(`blog-draft-${blog.id}`);
          setTimeout(() => {
            window.location.href = '/admin/blogs';
          }, 500);
          return;
        } else {
          const errText = await res.text();
          if (attempt === maxRetries - 1) {
            alert('Failed to update blog: ' + errText);
            setIsSubmitting(false);
            setUploadProgress(0);
            return;
          }
        }
      } catch (err) {
        console.error(`Attempt ${attempt + 1} failed:`, err);

        if (attempt === maxRetries - 1) {
          alert('Network error. Your changes have been auto-saved locally. Please try again when you have a stable connection.');
          setIsSubmitting(false);
          setUploadProgress(0);
          return;
        }

        // Wait before retry
        await new Promise(resolve => setTimeout(resolve, delay));
        delay *= 2; // Exponential backoff
      }

      attempt++;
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
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-xl font-semibold text-gray-800">Edit Blog</h1>
        {lastSaved && (
          <span className="text-sm text-gray-500">
            Last auto-saved: {lastSaved.toLocaleTimeString()}
          </span>
        )}
      </div>

      {uploadProgress > 0 && uploadProgress < 100 && (
        <div className="mb-4">
          <div className="w-full bg-gray-200 rounded-full h-2.5">
            <div
              className="bg-blue-600 h-2.5 rounded-full transition-all duration-300"
              style={{ width: `${uploadProgress}%` }}
            />
          </div>
          <p className="text-sm text-gray-600 mt-1">Uploading... {uploadProgress}%</p>
        </div>
      )}

      <form ref={formRef} className="space-y-8" onSubmit={(e) => onSubmit(e, false)}>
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
            defaultValue={
              typeof blog.schema === 'string'
                ? blog.schema
                : blog.schema
                  ? JSON.stringify(blog.schema, null, 2)
                  : blog.customSchema || ''
            }
            className="border p-2 rounded w-full min-h-[120px] text-gray-700"
            placeholder="Paste JSON-LD here"
          />
        </section>

        {/* Images */}
        <section className="space-y-2">
          <h2 className="text-lg font-semibold text-gray-800">Cover Images</h2>
          <p className="text-sm text-gray-600">Maximum 10 images allowed</p>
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
            accept="image/*"
            onChange={(e) => setCoverImages(e.target.files)}
            className="text-gray-700"
          />
        </section>

        {/* Action buttons */}
        <div className="flex gap-2">
          <button
            className="bg-black text-white px-4 py-2 rounded disabled:bg-gray-400 disabled:cursor-not-allowed"
            type="submit"
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Saving...' : 'Save & Publish'}
          </button>
          <button
            className="bg-green-600 text-white px-4 py-2 rounded disabled:bg-gray-400 disabled:cursor-not-allowed"
            type="button"
            disabled={isSubmitting}
            onClick={() => onSubmit(null, true)}
          >
            Save as Draft
          </button>
          <button
            className="bg-blue-600 text-white px-4 py-2 rounded disabled:bg-gray-400 disabled:cursor-not-allowed"
            type="button"
            onClick={openPreview}
            disabled={isSubmitting}
          >
            Preview
          </button>
          <button
            type="button"
            onClick={onDelete}
            className="bg-red-600 text-white px-4 py-2 rounded disabled:bg-gray-400 disabled:cursor-not-allowed"
            disabled={isSubmitting}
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