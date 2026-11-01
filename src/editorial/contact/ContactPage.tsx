import { useEffect, useState } from 'react';
import { contact } from '@/content/contact';
import { profile } from '@/content/profile';
import { flipController } from '@/magazine/FlipController';
import { useEdition } from '@/magazine/useEdition';
import { delay, Folio, Kicker } from '../shared/marks';
import styles from './contact.module.css';

const LINKS = [contact.email, contact.whatsapp, contact.linkedin, contact.github];

/** The last page: how to reach Roxanne, her CV, and the colophon of the issue. */
export function ContactPage({ page }: { page: number }) {
  const { locale, dict } = useEdition();
  const [copied, setCopied] = useState(false);
  const [lead, tail] = dict.contact.title;

  useEffect(() => {
    if (!copied) return;
    const t = window.setTimeout(() => setCopied(false), 2200);
    return () => window.clearTimeout(t);
  }, [copied]);

  const copyEmail = () => {
    navigator.clipboard?.writeText(contact.email.display).then(
      () => setCopied(true),
      () => setCopied(false),
    );
  };

  return (
    <div className={styles.page}>
      <div className={styles.scroll}>
        <Kicker number="06">{dict.chapters.contact}</Kicker>

        <h2 className={styles.title}>
          <span className="rv" data-rv="mask" style={delay(100)}>
            {lead}
          </span>
          <span className={`${styles.titleTail} rv`} data-rv="mask" style={delay(230)}>
            {tail}
          </span>
        </h2>

        <p className={`${styles.availability} rv`} style={delay(400)}>
          <span className={styles.pulse} aria-hidden />
          {profile.availability[locale]}
        </p>

        <ul className={styles.links}>
          {LINKS.map((link, i) => {
            const external = link.href.startsWith('http');
            return (
              <li key={link.label} className={`${styles.link} rv`} style={delay(480 + i * 80)}>
                <a
                  className={styles.linkMain}
                  href={link.href}
                  {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                >
                  <span className={styles.linkLabel}>{link.label}</span>
                  <span className={styles.linkValue}>{link.display}</span>
                  <span className={styles.linkArrow} aria-hidden>
                    {external ? '↗' : '→'}
                  </span>
                </a>
                {link === contact.email && (
                  <button type="button" className={styles.copy} onClick={copyEmail} aria-live="polite">
                    {copied ? dict.contact.copied : dict.contact.copy}
                  </button>
                )}
              </li>
            );
          })}
        </ul>

        <a className={`${styles.cv} rv`} style={delay(820)} href={contact.cv.href} download={contact.cv.filename}>
          <span>{dict.ui.cv}</span>
          <span className={styles.cvMeta}>PDF ↓</span>
        </a>

        <footer className={`${styles.signoff} rv`} data-rv="fade" style={delay(900)}>
          <div className={styles.signature}>
            <span className={styles.monogram} aria-hidden>
              RK
            </span>
            <span className={styles.colophon}>
              {profile.firstName} {profile.lastName} · {profile.location[locale]}
              <br />
              {dict.edition.name} · {dict.edition.issue}
              {profile.edition.number} · {profile.edition.year}
              <br />
              {dict.contact.interests} : {profile.interests[locale].join(' · ')}
            </span>
          </div>
          <button type="button" className={styles.close} onClick={() => flipController.goTo(1)}>
            <span aria-hidden>↺</span> {dict.contact.close}
          </button>
        </footer>
      </div>
      <Folio page={page} side="left" />
    </div>
  );
}
