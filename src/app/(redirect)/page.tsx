import { LanguageRedirect } from './LanguageRedirect';

export default function Root() {
  return (
    <>
      <LanguageRedirect />
      <noscript>
        <a href="/fr">Français</a> · <a href="/en">English</a>
      </noscript>
    </>
  );
}
