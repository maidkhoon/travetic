import type { Metadata } from 'next';
import { EMAIL, PHONE, WHATSAPP } from '@/lib/site';
export const metadata: Metadata = { title: 'Contact', description: 'Talk to Travetic — plan a trip or onboard your travel agency.' };

const field = 'mt-1 w-full rounded-lg border border-navy/20 bg-white px-3 py-2 outline-none focus:border-teal';

export default function Contact() {
  return (
    <main className="mx-auto grid max-w-5xl gap-12 px-5 py-16 md:grid-cols-2">
      <div>
        <h1 className="font-serif text-4xl font-bold">Let&apos;s talk</h1>
        <p className="mt-4 text-navy/70">Planning a trip, or running a travel agency? Tell us a little and we will reply within a day.</p>
        <ul className="mt-8 space-y-3">
          <li><a className="font-semibold text-teal" href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
          <li><a className="font-semibold text-teal" href={`tel:${PHONE.replace(/\s/g, '')}`}>{PHONE}</a></li>
          <li><a className="font-semibold text-teal" href={WHATSAPP}>Chat on WhatsApp</a></li>
        </ul>
      </div>
      <form action={`https://formsubmit.co/${EMAIL}`} method="POST" className="space-y-4">
        <input type="hidden" name="_subject" value="New enquiry from travetic.com" />
        <input type="hidden" name="_next" value="https://travetic.com/thanks" />
        <input type="text" name="_honey" className="hidden" tabIndex={-1} autoComplete="off" />
        <label className="block text-sm font-medium">I am a
          <select name="type" className={field}><option>Traveler</option><option>Travel agency</option><option>Other</option></select>
        </label>
        <label className="block text-sm font-medium">Name
          <input name="name" required className={field} />
        </label>
        <label className="block text-sm font-medium">Email
          <input name="email" type="email" required className={field} />
        </label>
        <label className="block text-sm font-medium">Phone / WhatsApp
          <input name="phone" type="tel" className={field} />
        </label>
        <label className="block text-sm font-medium">Message
          <textarea name="message" rows={4} required className={field} />
        </label>
        <button className="w-full rounded-full bg-navy px-6 py-3 font-semibold text-white hover:bg-navy/90">Send message</button>
        <p className="text-xs text-navy/60">By sending, you agree to our <a className="underline" href="/privacy">Privacy Policy</a>.</p>
      </form>
    </main>
  );
}
