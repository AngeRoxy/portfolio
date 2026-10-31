import type { RichText } from '@/content/types';

/** Renders the *emphasis* convention of the content files. */
export function Rich({ text, emClassName }: { text: RichText; emClassName?: string }) {
  const parts = text.split(/\*([^*]+)\*/g);
  return (
    <>
      {parts.map((part, i) =>
        i % 2 ? (
          <em key={i} className={emClassName}>
            {part}
          </em>
        ) : (
          part
        ),
      )}
    </>
  );
}
