import type { Metadata } from 'next';
import { Page } from '@/components/Shell';
export const metadata: Metadata = { title: 'About', description: 'Travetic is built in Himachal Pradesh for independent travel agencies and the travelers they serve.' };

export default function About() {
  return (
    <Page title="About Travetic">
      <p>Travetic is an AI-powered operating system for travel businesses. We started in Himachal Pradesh — Shimla, Manali, Kullu, Dharamshala, Spiti and Karsog — where small, independent agencies do brilliant work but run it from spreadsheets and chat apps.</p>
      <h2>What we are building</h2>
      <ul>
        <li>An AI planner that knows the region and your supplier rates</li>
        <li>Fast, accurate quotes with margins and taxes handled</li>
        <li>A CRM, supplier hub, bookings and payment tracking in one place</li>
        <li>A marketplace where travelers post trips and trusted agencies bid</li>
      </ul>
      <h2>Why</h2>
      <p>Local agencies know the mountains best. Our job is to give them the tools of a big company, and give travelers a fair, transparent way to find them.</p>
      <p><a className="font-semibold text-teal underline" href="/contact">Get in touch</a> — we would love to hear from you.</p>
    </Page>
  );
}
