import type { Metadata } from 'next';
import { Page } from '@/components/Shell';
import { EMAIL } from '@/lib/site';
export const metadata: Metadata = { title: 'Terms of Use' };

export default function Terms() {
  return (
    <Page title="Terms of Use">
      <p>Last updated: December 2026. By using travetic.com you agree to these terms.</p>
      <h2>The site</h2>
      <p>This website provides information about Travetic. Content is for general information and may change without notice.</p>
      <h2>Trips and agencies</h2>
      <p>Travetic is a technology platform. Trips are provided by independent travel agencies; any booking is an agreement between you and that agency.</p>
      <h2>Acceptable use</h2>
      <p>Do not misuse the site, attempt to disrupt it, or submit false or harmful content.</p>
      <h2>Liability</h2>
      <p>The site is provided as is. To the extent permitted by law, we are not liable for losses arising from its use.</p>
      <h2>Contact</h2>
      <p>Questions: <a className="underline" href={`mailto:${EMAIL}`}>{EMAIL}</a>.</p>
    </Page>
  );
}
