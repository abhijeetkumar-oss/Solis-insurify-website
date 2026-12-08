// Renders a JSON-LD block. Plain <script> rather than next/script because the
// site is a static export — beforeInteractive scripts are not emitted into the
// exported HTML, which is why the previous schema never reached the page.

export default function JsonLd({ data }: { data: unknown | unknown[] }) {
  const blocks = (Array.isArray(data) ? data : [data]).filter(Boolean);

  return (
    <>
      {blocks.map((block, i) => (
        <script
          key={i}
          type="application/ld+json"
          // JSON.stringify output is escaped for the one sequence that can break
          // out of a <script> element.
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(block).replace(/</g, "\\u003c"),
          }}
        />
      ))}
    </>
  );
}
