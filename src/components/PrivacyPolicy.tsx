import React, { useState } from 'react';
import { ArrowLeft, Check, Copy } from 'lucide-react';

interface PrivacyProps {
  onBack: () => void;
}

export const PrivacyPolicy: React.FC<PrivacyProps> = ({ onBack }) => {
  const [copied, setCopied] = useState(false);

  const handleEmailClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (navigator.clipboard) {
      navigator.clipboard.writeText('dean.wilshaw.web@gmail.com');
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
    window.open(
      'https://mail.google.com/mail/?view=cm&fs=1&to=dean.wilshaw.web@gmail.com',
      '_blank',
      'noopener,noreferrer'
    );
  };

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
        <h1 className="font-geist font-bold text-3xl sm:text-4xl text-slate-900 dark:text-white mb-2">
          Privacy policy
        </h1>
        <p className="text-slate-500 dark:text-zinc-400 text-sm mb-8">
          Last updated: 1 December 2026. This page explains what personal data Design Systems Web collects, why it is used, who receives it, how long it is kept and what your rights are under the UK General Data Protection Regulation (UK GDPR) and the Data Protection Act 2018.
        </p>

        <div className="space-y-8 text-slate-700 dark:text-zinc-300 leading-relaxed">

          <section>
            <h2 className="font-geist font-bold text-lg text-slate-900 dark:text-white mb-3">
              1. Who I am
            </h2>
            <p>
              Dean Wilshaw, trading as Design Systems Web, is a sole trader and the data controller for the personal data collected through this website and my client work.
            </p>
            <p className="mt-2">
              Trading address: 9 Bankside Court, Alsager, Cheshire, ST7, UK.<br />
              <span className="inline-flex flex-wrap items-center gap-2">
                <span>Email:</span>
                <a
                  href="mailto:dean.wilshaw.web@gmail.com"
                  onClick={handleEmailClick}
                  className="text-[#D90429] hover:underline"
                  title="Click to copy address and open Gmail"
                >
                  dean.wilshaw.web@gmail.com
                </a>
                {copied ? (
                  <span className="inline-flex items-center gap-1 text-[11px] font-mono font-semibold px-2 py-0.5 rounded bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 border border-emerald-300 dark:border-emerald-800">
                    <Check className="w-3 h-3" />
                    Copied!
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={handleEmailClick}
                    className="inline-flex items-center gap-1 text-[11px] font-mono text-slate-500 hover:text-slate-800 dark:text-zinc-400 dark:hover:text-zinc-200 px-2 py-0.5 rounded border border-slate-200 dark:border-zinc-800 hover:bg-slate-200 dark:hover:bg-zinc-800 transition-colors"
                    title="Copy email to clipboard and open Gmail"
                  >
                    <Copy className="w-3 h-3" />
                    <span>Copy</span>
                  </button>
                )}
              </span><br />
              Phone: <a href="tel:07348733365" className="text-[#D90429] hover:underline">07348 733365</a>
            </p>
          </section>

          <section>
            <h2 className="font-geist font-bold text-lg text-slate-900 dark:text-white mb-3">
              2. What data is collected and how
            </h2>
            <div className="space-y-4">
              <div>
                <p className="font-semibold text-slate-900 dark:text-white mb-1">
                  When you visit this website
                </p>
                <p>
                  Every page load sends your IP address and basic browser request details to Vercel (which hosts the site) and Google Fonts (which serves the site&apos;s fonts).
                </p>
              </div>

              <div>
                <p className="font-semibold text-slate-900 dark:text-white mb-1">
                  When you use the Website Health Check
                </p>
                <ul className="list-disc pl-5 space-y-1.5">
                  <li>
                    Entering a website address sends that address to my server and to Google PageSpeed Insights so the tool can test mobile speed and page quality.
                  </li>
                  <li>
                    Your IP address is held temporarily in server memory for up to 1 hour to enforce the limit of 5 checks and 2 emailed reports per hour. It is not saved to a database.
                  </li>
                  <li>
                    If you ask for the report by email, your email address is used to send you the report. A copy containing your email address, the website checked, the grade and the report is also sent to me. I never send marketing emails, and I will not contact you from a Health Check unless you get in touch with me first.
                  </li>
                </ul>
              </div>

              <div>
                <p className="font-semibold text-slate-900 dark:text-white mb-1">
                  When you submit the quote form
                </p>
                <p>
                  I collect your name, email address, phone number and the project details you enter.
                </p>
              </div>

              <div>
                <p className="font-semibold text-slate-900 dark:text-white mb-1">
                  When you message, call or email me directly
                </p>
                <p>
                  If you contact me on WhatsApp, by phone or by email, I receive your phone number or email address, your name or profile name, and whatever you include in your message.
                </p>
              </div>

              <div>
                <p className="font-semibold text-slate-900 dark:text-white mb-1">
                  When you become a client
                </p>
                <p>
                  I hold the contact details, project files and billing details needed to build your website or web tool and issue invoices.
                </p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="font-geist font-bold text-lg text-slate-900 dark:text-white mb-3">
              3. Cookies, browser storage and client websites
            </h2>
            <p>
              This website does not use advertising cookies, analytics trackers or marketing pixels.
            </p>
            <p className="mt-2">
              If you switch between light and dark mode, your browser saves one setting (<code className="text-sm font-mono">theme</code>) in local storage on your device so it remembers your choice.
            </p>
            <p className="mt-2">
              The My work section links to live websites I have built for clients (and may show them in a preview frame). Each client website is run by that business under its own privacy terms, not this policy.
            </p>
          </section>

          <section>
            <h2 className="font-geist font-bold text-lg text-slate-900 dark:text-white mb-3">
              4. Why I use your data and the lawful basis
            </h2>
            <p className="mb-3">
              I only use your personal data for the specific reasons below. Your details are never sold, rented or added to marketing lists.
            </p>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong>Quote requests and client work:</strong> To reply to your enquiry, prepare a fixed quote and build or maintain your website, quote form, web tool or event screen. Lawful basis: taking steps at your request before entering into a contract, and performance of a contract (UK GDPR Article 6(1)(b)).
              </li>
              <li>
                <strong>Website Health Check and emailed reports:</strong> To check the website address you enter, email the report you asked for, send me a copy so I can reply if you get in touch, and prevent abuse with the hourly limit. Lawful basis: legitimate interests (Article 6(1)(f)). My legitimate interests are providing a free check for business owners, delivering requested reports and keeping the tool working reliably.
              </li>
              <li>
                <strong>General enquiries by phone, email or WhatsApp:</strong> To answer questions that are not a quote request. Lawful basis: legitimate interests (Article 6(1)(f)). My legitimate interest is responding to people who contact my business.
              </li>
              <li>
                <strong>Hosting the website and loading fonts:</strong> To serve fast, secure, readable pages. Lawful basis: legitimate interests (Article 6(1)(f)). My legitimate interests are running and protecting the website.
              </li>
              <li>
                <strong>Invoices and tax records:</strong> To keep accurate sole trader accounts for HMRC. Lawful basis: legal obligation (Article 6(1)(c)).
              </li>
            </ul>
            <p className="mt-3">
              <strong>Do you have to provide your details?</strong> You do not need to give any personal details to browse this site or run an on-screen Website Health Check. If you want a quote, an emailed Health Check report or to hire me, I need your contact details so I can reply or carry out the work. If you become a client, invoice details are required by law for tax records.
            </p>
            <p className="mt-2">
              <strong>Automated decisions:</strong> I do not use your data for automated decision-making or profiling.
            </p>
          </section>

          <section>
            <h2 className="font-geist font-bold text-lg text-slate-900 dark:text-white mb-3">
              5. Who receives your data
            </h2>
            <p className="mb-3">
              I use the following companies to run this site and handle enquiries. Some process data on my instructions; others run their own services as independent providers.
            </p>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong>Vercel Inc. (website hosting):</strong> Hosts this website and its serverless functions. Receives visitor IP addresses, city and country level location derived from IP, and server logs under Vercel&apos;s Privacy Notice.
              </li>
              <li>
                <strong>Resend (Plus Five Five, Inc.) (email sending, data processor):</strong> Sends quote form emails to me and Website Health Check report emails to you and to me.
              </li>
              <li>
                <strong>ImprovMX Incorporated (email forwarding, data processor):</strong> Forwards emails sent to dean@designsystemsweb.co.uk to my Gmail inbox. Inbound mail is deleted as soon as it is delivered; ImprovMX does not log email contents.
              </li>
              <li>
                <strong>Google LLC (email provider, web fonts and speed checks, independent data controller):</strong> My business inbox is a free Gmail account provided by Google LLC as an independent data controller, not a data processor. Google Fonts serves the fonts on this site (receiving your IP address, requested font URL, browser details and page URL; it sets no cookies and Google states it does not use font requests for ad profiling). Google PageSpeed Insights receives the website address entered into the Website Health Check.
              </li>
              <li>
                <strong>WhatsApp LLC (messaging, independent provider):</strong> If you message me on WhatsApp, WhatsApp LLC handles your messages and account details under WhatsApp&apos;s UK Terms of Service and UK Privacy Policy.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="font-geist font-bold text-lg text-slate-900 dark:text-white mb-3">
              6. Transfers outside the UK
            </h2>
            <p className="mb-3">
              Vercel Inc., Resend (Plus Five Five, Inc.), Google LLC, WhatsApp LLC and ImprovMX Incorporated are US companies, so personal data is processed outside the UK (including in the United States, the EEA and, for WhatsApp, Singapore).
            </p>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong>Vercel Inc.:</strong> States certification under the UK Extension to the EU-U.S. Data Privacy Framework (a UK adequacy decision). See{' '}
                <a
                  href="https://vercel.com/legal/privacy-notice"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#D90429] hover:underline"
                >
                  Vercel Privacy Notice
                </a>.
              </li>
              <li>
                <strong>Google LLC (Gmail, Google Fonts, PageSpeed Insights):</strong> Certified under the UK Extension to the EU-U.S. Data Privacy Framework, and uses approved Standard Contractual Clauses where required. See{' '}
                <a
                  href="https://policies.google.com/privacy/frameworks?hl=en-GB"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#D90429] hover:underline"
                >
                  Google Data Transfers
                </a>.
              </li>
              <li>
                <strong>Resend (Plus Five Five, Inc.):</strong> Complies with the UK Extension to the EU-U.S. Data Privacy Framework and incorporates the EU Standard Contractual Clauses with the UK Addendum in its Data Processing Addendum. See{' '}
                <a
                  href="https://resend.com/legal/dpa"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#D90429] hover:underline"
                >
                  Resend Data Processing Addendum
                </a>.
              </li>
              <li>
                <strong>WhatsApp LLC:</strong> Relies on UK adequacy regulations (for the EEA and Israel) and the UK International Data Transfer Agreement or UK Addendum to the EU Standard Contractual Clauses. See{' '}
                <a
                  href="https://www.whatsapp.com/legal/privacy-policy-uk"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#D90429] hover:underline"
                >
                  WhatsApp UK Privacy Policy
                </a>.
              </li>
              <li>
                <strong>ImprovMX Incorporated:</strong> Handles inbound mail transiently in France (EEA, covered by UK adequacy regulations) and uses outbound servers in France and the US. ImprovMX states it is not certified under the Data Privacy Framework and relies on Standard Contractual Clauses in its Data Processing Agreement. See{' '}
                <a
                  href="https://improvmx.com/transparency/gdpr-compliance/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#D90429] hover:underline"
                >
                  ImprovMX GDPR Compliance
                </a>.
              </li>
            </ul>
            <p className="mt-3">
              You can read each provider&apos;s transfer terms at the links above, or email me if you would like a copy of the safeguards that apply to your data.
            </p>
          </section>

          <section>
            <h2 className="font-geist font-bold text-lg text-slate-900 dark:text-white mb-3">
              7. How long I keep your data
            </h2>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong>Enquiries and WhatsApp messages that do not become work:</strong> Deleted within one month.
              </li>
              <li>
                <strong>Website Health Check report emails:</strong> Deleted from my inbox within one month.
              </li>
              <li>
                <strong>Emails sent by this site (quote requests and Health Check reports):</strong> Resend deletes them after 30 days. ImprovMX deletes forwarded emails straight after delivery and keeps delivery metadata logs for 7 days.
              </li>
              <li>
                <strong>IP addresses used for the Health Check hourly limit:</strong> Held in server memory for up to 1 hour only.
              </li>
              <li>
                <strong>Client project emails and files:</strong> Kept until the work is finished and handed over, or while you are on a Website Care plan.
              </li>
              <li>
                <strong>Invoices and payment records:</strong> Kept for at least 5 years after the 31 January Self Assessment deadline for the relevant tax year, as required by HMRC.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="font-geist font-bold text-lg text-slate-900 dark:text-white mb-3">
              8. Your rights
            </h2>
            <p className="mb-2">Under UK GDPR, you have the following rights over your personal data:</p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>
                <strong>Right of access:</strong> Ask for a copy of the personal data I hold about you.
              </li>
              <li>
                <strong>Right to rectification:</strong> Ask me to correct inaccurate or incomplete details.
              </li>
              <li>
                <strong>Right to erasure:</strong> Ask me to delete your personal data where there is no legal reason for me to keep it.
              </li>
              <li>
                <strong>Right to restrict processing:</strong> Ask me to limit how I use your data in certain situations.
              </li>
              <li>
                <strong>Right to data portability:</strong> Ask for the personal data you gave me electronically for a quote request or under a client contract in a portable format.
              </li>
            </ul>

            <div className="bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-xl p-5 mt-5">
              <h3 className="font-geist font-bold text-base text-slate-900 dark:text-white mb-2">
                Your right to object
              </h3>
              <p>
                Where I rely on <strong>legitimate interests</strong> to use your personal data (such as the Website Health Check, general enquiries, or website hosting and fonts), you have the right to object to that use at any time. If you object, I will stop using your data for that purpose unless I can show a strong, lawful reason that overrides your interests.
              </p>
            </div>

            <p className="mt-4">
              To use any of these rights, email{' '}
              <a
                href="mailto:dean.wilshaw.web@gmail.com"
                onClick={handleEmailClick}
                className="text-[#D90429] hover:underline"
                title="Click to copy address and open Gmail"
              >
                dean.wilshaw.web@gmail.com
              </a>{' '}
              or message me on WhatsApp at{' '}
              <a href="tel:07348733365" className="text-[#D90429] hover:underline">
                07348 733365
              </a>. I will reply without charge within one month (or let you know within that month if a complex or repeated request needs up to two extra months).
            </p>
          </section>

          <section>
            <h2 className="font-geist font-bold text-lg text-slate-900 dark:text-white mb-3">
              9. How to complain
            </h2>
            <p>
              If you are unhappy with how I have handled your personal data, please contact me first so I can put it right. You also have the right to complain to the Information Commissioner&apos;s Office (ICO) at{' '}
              <a
                href="https://ico.org.uk"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#D90429] hover:underline font-semibold"
              >
                ico.org.uk
              </a>{' '}
              or by calling 0303 123 1113.
            </p>
          </section>

        </div>
      </div>
    </div>
  );
};
