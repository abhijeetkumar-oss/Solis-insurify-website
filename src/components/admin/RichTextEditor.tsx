'use client';

import dynamic from 'next/dynamic';
import 'suneditor/dist/css/suneditor.min.css';
import { useEffect, useRef, useState } from 'react';

const SunEditor = dynamic(() => import('suneditor-react'), { ssr: false });

type Props = {
  name: string;
  label?: string;
  initialValue?: string;
  height?: string | number;
  minHeight?: string | number;
};

export default function RichTextEditor({
  name,
  label,
  initialValue = '',
  height = '520px',
  minHeight = '260px',
}: Props) {
  const editorRef = useRef<any>(null);

  // Controlled hidden input value (this is what the form submits)
  const [value, setValue] = useState<string>(initialValue ?? '');

  // Coerce sizes to strings
  const editorHeight = typeof height === 'number' ? `${height}px` : height;
  const editorMinHeight = typeof minHeight === 'number' ? `${minHeight}px` : minHeight;

  // When initialValue changes (edit page), push into editor + hidden input
  useEffect(() => {
    setValue(initialValue ?? '');
    if (editorRef.current) {
      const instance = editorRef.current.getInstance();
      instance.setContents(initialValue ?? '');
    }
  }, [initialValue]);

  // Keep React state in sync with editor changes
  function handleChange(content: string) {
    setValue(content ?? '');
  }

  return (
    <div className="space-y-2">
      {label && <label className="block font-medium">{label}</label>}

      {/* Controlled hidden input – ALWAYS in sync with editor */}
      <input type="hidden" name={name} value={value} readOnly />

      <SunEditor
        ref={editorRef}
        defaultValue={initialValue}
        onChange={handleChange}
        setDefaultStyle="font-family:inherit;font-size:16px;line-height:1.6;"
        setOptions={{
          height: editorHeight,
          minHeight: editorMinHeight,
          charCounter: true,
          defaultTag: 'p',
          // @ts-ignore: not in types but supported by SunEditor
          paragraphTags: ['p', 'blockquote', 'pre'],
          formats: ['p', 'blockquote', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'pre'],
          buttonList: [
            ['undo', 'redo'],
            ['formatBlock', 'paragraphStyle', 'font', 'fontSize'],
            ['bold', 'underline', 'italic', 'strike', 'subscript', 'superscript', 'removeFormat'],
            ['fontColor', 'hiliteColor'],
            ['align', 'list', 'lineHeight', 'outdent', 'indent'],
            ['link', 'image', 'video', 'table'],
            ['horizontalRule'],
            ['codeView', 'preview', 'fullScreen'],
          ],
          imageAccept: 'image/*',
          imageMultipleFile: true,
          imageResizing: true,
          imageWidth: 'auto',
          // @ts-ignore (SunEditor hook types are loose)
          hooks: {
            imageUploadBefore: async (files: File[], _info: any, uploadHandler: any) => {
              try {
                const fd = new FormData();
                fd.append('file', files[0]);
                const res = await fetch('/api/admin/uploads', { method: 'POST', body: fd });
                const json = await res.json();

                if (!res.ok || !json?.url) {
                  uploadHandler({ errorMessage: json?.message || 'Upload failed' });
                  return;
                }

                uploadHandler({
                  result: [{ url: json.url, name: files[0].name, size: files[0].size }],
                });
              } catch {
                uploadHandler({ errorMessage: 'Upload failed' });
              }
              return undefined; // prevent default
            },
          },
        }}
      />
    </div>
  );
}
