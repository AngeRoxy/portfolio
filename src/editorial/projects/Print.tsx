import type { ProjectImage } from '@/content/projects';
import { useEdition } from '@/magazine/useEdition';
import styles from './projects.module.css';

/** A screenshot printed in graphite; its real colours develop under the cursor or the finger. */
export function Print({ image, className = '' }: { image: ProjectImage; className?: string }) {
  const { locale } = useEdition();
  return (
    <figure className={`${styles.print} ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element -- snapshot-friendly plain image */}
      <img src={image.src} width={image.width} height={image.height} alt={image.alt[locale]} decoding="async" />
    </figure>
  );
}
