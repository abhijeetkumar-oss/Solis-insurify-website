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
  const editorRef = useRef<{ getInstance: () => { setContents: (html: string) => void } } | null>(null);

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
        // @ts-expect-error - SunEditor types are incomplete
        ref={editorRef}
        defaultValue={initialValue}
        onChange={handleChange}
        setOptions={{
          height: editorHeight,
          minHeight: editorMinHeight,
          charCounter: true,
          defaultTag: 'p',
          mode: 'classic',
          rtl: false,
          katex: 'window.katex',
          formats: ['p', 'div', 'blockquote', 'pre', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6'],
          font: [
            'Arial',
            'Arial Black',
            'Comic Sans MS',
            'Courier New',
            'Georgia',
            'Impact',
            'Lucida Console',
            'Lucida Sans Unicode',
            'Palatino Linotype',
            'Tahoma',
            'Times New Roman',
            'Trebuchet MS',
            'Verdana'
          ],
          fontSize: [8, 9, 10, 11, 12, 14, 16, 18, 20, 22, 24, 26, 28, 36, 48, 72],
          fontSizeUnit: 'px',
          colorList: [
            '#000000', '#333333', '#666666', '#999999', '#cccccc', '#ffffff',
            '#ff0000', '#ff9900', '#ffff00', '#00ff00', '#00ffff', '#0000ff',
            '#9900ff', '#ff00ff'
          ],
          buttonList: [
            ['undo', 'redo'],
            ['formatBlock', 'font', 'fontSize'],
            ['bold', 'underline', 'italic', 'strike', 'subscript', 'superscript'],
            ['fontColor', 'hiliteColor'],
            ['removeFormat'],
            ['outdent', 'indent'],
            ['align', 'horizontalRule', 'list', 'lineHeight'],
            ['table', 'link', 'image', 'video'],
            ['codeView', 'preview', 'print', 'fullScreen'],
          ],
          imageAccept: '.jpg,.jpeg,.png,.gif,.webp,.svg',
          imageMultipleFile: true,
          imageResizing: true,
          imageHeightShow: true,
          imageAlignShow: true,
          imageSizeOnlyPercentage: false,
          imageRotation: true,
          imageWidth: 'auto',
          imageFileInput: true,
          imageUrlInput: true,
          videoResizing: true,
          videoHeightShow: true,
          videoRatioShow: true,
          videoAlignShow: true,
          videoWidth: '100%',
          lineHeights: [
            { text: '1', value: 1 },
            { text: '1.15', value: 1.15 },
            { text: '1.5', value: 1.5 },
            { text: '2', value: 2 },
            { text: '2.5', value: 2.5 },
            { text: '3', value: 3 },
          ],
        }}
      />
    </div>
  );
}
