'use client';

type BlogPreviewModalProps = {
  show: boolean;
  onClose: () => void;
  // Form data object with title, coverImages, sortContent, content, etc.
  data: Record<string, any>; // eslint-disable-line @typescript-eslint/no-explicit-any
};

export default function BlogPreviewModal({ show, onClose, data }: BlogPreviewModalProps) {
  if (!show || !data) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-lg max-w-3xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="p-4 border-b flex justify-between items-center">
          <h2 className="text-xl font-semibold">Blog Preview</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-black text-lg font-bold"
          >
            ✕
          </button>
        </div>

        {/* Content */}
        <div className="p-4 space-y-4">
          {data.coverImages && data.coverImages.length > 0 && (
            <img
              src={data.coverImages[0]}
              alt={Array.isArray(data.coverImageAlts) ? data.coverImageAlts[0] || data.title : data.title}
              className="w-full h-64 object-cover rounded"
            />
          )}

          <h1 className="text-2xl font-bold">{data.title}</h1>
          <p className="text-sm text-gray-500">
            {data.category} — {data.author}
          </p>

          {/* Short Content */}
          <div
  className="prose max-w-none bg-white text-gray-900 p-6 rounded shadow-inner"
  dangerouslySetInnerHTML={{ __html: data.sortContent || '' }}
/>


          {/* Main Content */}
          <div className="prose max-w-none bg-white text-gray-900 p-6 rounded shadow-inner">
  <div dangerouslySetInnerHTML={{ __html: data.content || '' }} />
</div>

        </div>
      </div>
    </div>
  );
}
