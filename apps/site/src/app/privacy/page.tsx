import type { Metadata } from 'next';
import { Page } from '@/components/Shell';
import { EMAIL } from '@/lib/site';
export const metadata: Metadata = { title: 'Privacy Policy' };

export default function Privacy() {
  return (
    <Page title="Privacy Policy">
      <p>Last updated: December 2026. This policy explains how Travetic (&ldquo;we&rdquo;) handles information on travetic.com.</p>
      <h2>What we collect</h2>
      <p>Only what you send us through the contact form or by email, WhatsApp or phone: your name, email, phone number, and your message. We also see basic, anonymous visit statistics.</p>
      <h2>How we use it</h2>
      <ul>
        <li>To reply to your enquiry and discuss trips or onboarding</li>
        <li>To improve the website and our product</li>
      </ul>
      <h2>Sharing</h2>
      <p>We do not sell your data. Contact-form messages pass through our form provider (FormSubmit) to reach our inbox. Our website is hosted on Cloudflare.</p>
      <h2>Your choices</h2>
      <p>You can ask us to access, correct or delete your information at any time by writing to <a className="underline" href={`mailto:${EMAIL}`}>{EMAIL}</a>.</p>
    </Page>
  );
}
