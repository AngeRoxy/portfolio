import { fontVariables } from '../fonts';
import '../globals.css';

export default function RedirectLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={fontVariables}>
      <body>{children}</body>
    </html>
  );
}
