import React from 'react';
import { ArrowLeft } from 'lucide-react';

interface TermsProps {
  onBack: () => void;
}

export const TermsConditions: React.FC<TermsProps> = ({ onBack }) => {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#040507] text-slate-900 dark:text-zinc-100">
      {/* Header */}
      <div className="bg-[#191c1e] text-white px-4 sm:px-6 lg:px-8 py-5">
        <div className="max-w-3xl mx-auto flex items-center gap-4">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-slate-300 hover:text-white text-sm transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to site
          </button>
          <div className="h-4 w-px bg-slate-600" />
          <span className="font-geist font-bold text-sm">Design Systems Web</span>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="font-geist font-bold text-3xl sm:text-4xl text-slate-900 dark:text-white mb-2">Terms and Conditions</h1>
        <p className="text-slate-500 dark:text-zinc-400 text-sm mb-8">Last updated: 1 December 2026. These terms apply to all web development work carried out by Dean Wilshaw (sole trader).</p>

        <div className="space-y-8 text-slate-700 dark:text-zinc-300 leading-relaxed">

          <section>
            <h2 className="font-geist font-bold text-lg text-slate-900 dark:text-white mb-3">1. The Parties</h2>
            <p>"Dean Wilshaw" (referred to as "I", "me", or "the developer") is a sole trader providing web development services. "The Client" refers to the individual or business engaging my services. By commissioning work, both parties agree to these terms.</p>
          </section>

          <section>
            <h2 className="font-geist font-bold text-lg text-slate-900 dark:text-white mb-3">2. Quotes and Project Scope</h2>
            <p className="mb-2">All quotes are provided based on the information supplied by the Client at the time of enquiry. A quote is valid for 30 days from issue. Work begins only once both parties have agreed the scope in writing (email or WhatsApp is sufficient) and a deposit has been received.</p>
            <p>Any significant changes to the agreed scope after work has begun may result in additional charges, which will be discussed and agreed before proceeding.</p>
          </section>

          <section>
            <h2 className="font-geist font-bold text-lg text-slate-900 dark:text-white mb-3">3. Payment Terms</h2>
            <ul className="list-disc pl-5 space-y-2">
              <li>A <strong>50% deposit</strong> is required before work commences.</li>
              <li>The remaining <strong>50% is due upon project completion</strong>, before the final site is handed over or made live.</li>
              <li>Payment is accepted via bank transfer. Details will be provided on invoice.</li>
              <li>If payment is not received within 14 days of the final invoice, I reserve the right to suspend or remove the completed work until payment is made.</li>
            </ul>
          </section>

          <section>
            <h2 className="font-geist font-bold text-lg text-slate-900 dark:text-white mb-3">4. Revisions</h2>
            <p className="mb-2">All projects include <strong>two rounds of revisions</strong> as standard. A revision round means a consolidated set of changes provided by the Client in one go.</p>
            <p>Additional revision rounds beyond the two included will be charged at an hourly rate agreed in advance.</p>
          </section>

          <section>
            <h2 className="font-geist font-bold text-lg text-slate-900 dark:text-white mb-3">5. Timelines and Delivery</h2>
            <p className="mb-2">Estimated timelines are provided in good faith and I will always aim to meet them. However, timelines depend on the Client providing content (text, images, logos) in a timely manner.</p>
            <p>If the Client fails to provide required content within 14 days of being requested, the project may be delayed without penalty to me.</p>
          </section>

          <section>
            <h2 className="font-geist font-bold text-lg text-slate-900 dark:text-white mb-3">6. Ownership and Intellectual Property</h2>
            <p className="mb-2">Upon receipt of full payment, the Client owns the completed website and all associated code created specifically for their project.</p>
            <p className="mb-2">I retain the right to use the project in my portfolio and for promotional purposes unless the Client requests otherwise in writing.</p>
            <p>Any third party assets (stock images, fonts, plugins) remain subject to their respective licences. It is the Client's responsibility to ensure they have the rights to any content they provide to me.</p>
          </section>

          <section>
            <h2 className="font-geist font-bold text-lg text-slate-900 dark:text-white mb-3">7. Hosting and Domain</h2>
            <p>I set up your hosting and domain. Once the work is finished, I move them into your own accounts, so you own them. I am happy to advise on suitable providers. I am not liable for any downtime, data loss, or issues caused by third party hosting or domain providers.</p>
          </section>

          <section>
            <h2 className="font-geist font-bold text-lg text-slate-900 dark:text-white mb-3">8. Cancellation</h2>
            <ul className="list-disc pl-5 space-y-2">
              <li>If the Client cancels after work has begun, the deposit is non refundable.</li>
              <li>If I am unable to complete the project for any reason, I will refund any payments made for work not yet delivered.</li>
            </ul>
          </section>

          <section>
            <h2 className="font-geist font-bold text-lg text-slate-900 dark:text-white mb-3">9. Limitation of Liability</h2>
            <p>I will always carry out work to the best of my ability. However, I cannot be held liable for any loss of business, revenue, or data arising from use of the website. My total liability in any dispute shall not exceed the total amount paid by the Client for the project in question.</p>
          </section>

          <section>
            <h2 className="font-geist font-bold text-lg text-slate-900 dark:text-white mb-3">10. Monthly Care Plan</h2>
            <p className="mb-2">The Monthly Care Plan is optional. Clients can add it at any time. It runs monthly with no minimum term and can be cancelled at any time. It covers small changes, like a new photo or updated text, and small fixes to keep the site working, up to 30 minutes of work a month.</p>
            <p>The care plan does not include new features, redesigns, or significant new development work.</p>
          </section>

          <section>
            <h2 className="font-geist font-bold text-lg text-slate-900 dark:text-white mb-3">11. Governing Law</h2>
            <p>These terms are governed by the laws of England and Wales.</p>
          </section>

          <section className="bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-xl p-5">
            <h2 className="font-geist font-bold text-lg text-slate-900 dark:text-white mb-2">Questions?</h2>
            <p>If you have any questions about these terms, please get in touch via WhatsApp or the quote form on the main site.</p>
          </section>

        </div>
      </div>
    </div>
  );
};

