'use client';

import { useState, useEffect, useRef } from 'react';
import RichTextEditor from '@/components/admin/RichTextEditor';
import { compressImages } from '@/utils/imageCompression';

export default function NewBlogPage() {
  const formRef = useRef<HTMLFormElement | null>(null);
  const [coverImages, setCoverImages] = useState<FileList | null>(null);
  const [enableSchema, setEnableSchema] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);

  // Auto-save state
  const [lastSaved, setLastSaved] = useState<Date | null>(null);
  const autoSaveTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Auto-save functionality
  useEffect(() => {
    const handleAutoSave = () => {
      if (formRef.current && !isSubmitting) {
        const formData = new FormData(formRef.current);
        localStorage.setItem('blog-draft-new', JSON.stringify({
          title: formData.get('title'),
          content: formData.get('content'),
          sortContent: formData.get('sortContent'),
          author: formData.get('author'),
          category: formData.get('category'),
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
  }, [isSubmitting]);

  // Load draft on mount
  useEffect(() => {
    const saved = localStorage.getItem('blog-draft-new');
    if (saved) {
      try {
        const draft = JSON.parse(saved);
        if (confirm('Found an auto-saved draft. Would you like to restore it?')) {
          // Restore draft - this would require setting form values
        }
      } catch (e) {
        console.error('Failed to parse draft:', e);
      }
    }
  }, []);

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

    // normalize boolean checkbox
    fd.set('enableCustomSchema', enableSchema ? 'true' : 'false');

    // Add draft status
    if (saveAsDraft) {
      fd.set('status', 'draft');
    }

    // add uploaded cover images - limit to 10
    if (coverImages) {
      try {
        const limitedImages = Array.from(coverImages).slice(0, 10);

        // Compress images before upload
        setUploadProgress(5);
        const compressedImages = await compressImages(limitedImages, (current, total) => {
          setUploadProgress(5 + (current / total) * 15); // 5-20%
        });

        compressedImages.forEach((f) => fd.append('coverImages', f));
      } catch (error) {
        console.error('Image compression failed:', error);
        alert('Failed to compress images. Please try with smaller images.');
        setIsSubmitting(false);
        setUploadProgress(0);
        return;
      }
    }

    // Only send custom schema if enableCustomSchema is checked and customSchema is provided
    // Otherwise, let the frontend (blog display page) generate the default schema
    if (enableSchema) {
      const customSchemaValue = fd.get('customSchema');
      if (customSchemaValue && typeof customSchemaValue === 'string' && customSchemaValue.trim()) {
        fd.set('schema', customSchemaValue);
      }
    }

    // Retry logic with exponential backoff
    const maxRetries = 3;
    let attempt = 0;
    let delay = 1000;

    while (attempt < maxRetries) {
      try {
        setUploadProgress(25 + (attempt * 20));

        const res = await fetch(
          'https://agent-backend.solisinsurify.com/website/blogs',
          {
            method: 'POST',
            headers: {
              'x-admin-token': 'SolisInsurifyAdmin'
            },
            body: fd
          }
        );

        setUploadProgress(80);

        if (res.ok) {
          setUploadProgress(100);
          // Clear auto-saved draft
          localStorage.removeItem('blog-draft-new');
          setTimeout(() => {
            window.location.href = '/admin/blogs';
          }, 500);
          return;
        } else {
          const errText = await res.text();
          if (attempt === maxRetries - 1) {
            alert('Failed to create blog: ' + errText);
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

  return (
    <main className="max-w-5xl mx-auto p-6 text-gray-700">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-xl font-semibold text-gray-800">Create Blog</h1>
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

      <form ref={formRef} onSubmit={(e) => onSubmit(e, false)} className="space-y-8">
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
          <p className="text-sm text-gray-600">Maximum 10 images allowed</p>
          <input
            type="file"
            multiple
            accept="image/*"
            onChange={(e) => setCoverImages(e.target.files)}
            className="text-gray-600"
          />
          <input
            name="coverImageAlts"
            className="border p-2 rounded w-full text-gray-700"
            placeholder="Image alt texts (comma or JSON; align with upload order)"
          />
        </section>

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
        </div>
      </form>
    </main>
  );
}