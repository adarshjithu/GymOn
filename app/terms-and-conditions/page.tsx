import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { FileText } from "lucide-react";

export const metadata: Metadata = {
  title: "Terms & Conditions | GYM ON",
  description:
    "Read the GymOn Terms and Conditions covering day-pass gym requests, customer responsibilities, gym partner terms, fees, and liability.",
};

export default function TermsAndConditionsPage() {
  return (
    <div className="bg-slate-50 min-h-screen py-16 text-slate-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Header */}
        <div className="text-center space-y-4">
          <div className="w-14 h-14 rounded-2xl bg-[#00b4d8]/10 text-[#00b4d8] mx-auto flex items-center justify-center">
            <FileText className="w-7 h-7" />
          </div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tight">
            GymOn Terms and Conditions
          </h1>
          <p className="text-slate-600 text-base max-w-2xl mx-auto leading-relaxed">
            Please read these Terms and Conditions (&ldquo;Terms&rdquo;) carefully before using the
            GymOn website at [website address]. By using GymOn, you agree to these Terms. If you do
            not agree, please do not use the website.
          </p>
          <p className="text-xs font-semibold text-slate-400">Last updated: 05-12-2026</p>
        </div>

        {/* Terms Content */}
        <div className="bg-white p-8 sm:p-10 rounded-3xl border border-slate-200 shadow-sm space-y-8 text-slate-600 text-sm sm:text-base leading-relaxed">
          <section className="space-y-2.5">
            <h2 className="text-xl font-black text-slate-900">1. About GymOn</h2>
            <p>
              GymOn is operated by Ismail k s, an individual, based in keralam, India. Contact:
              gymonsupport.com
            </p>
            <p>
              GymOn is an online platform that helps people find gyms and send a request to use a
              gym. GymOn is only a connecting platform. We do not own, run, manage or control any
              gym listed on the website. Every gym is an independent business.
            </p>
            <p>
              GymOn is built for people who want day-pass access to a gym: travellers and visitors,
              people who prefer to use more than one gym, people who often miss their gym, and
              people who do not live in one fixed place. GymOn is not a monthly membership service.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-xl font-black text-slate-900">2. Who Can Use GymOn</h2>
            <p>
              You must be 18 years or older to use GymOn. By using the website, you confirm that you
              are at least 18 and that the information you give is true and correct.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-xl font-black text-slate-900">
              3. How GymOn Works (For Customers)
            </h2>
            <ol className="list-decimal pl-5 space-y-1.5">
              <li>You search for gyms using your location or a place you type.</li>
              <li>You choose a gym and press the request button.</li>
              <li>You enter your name, mobile number, visit date and preferred time.</li>
              <li>You are taken to WhatsApp to talk directly to the gym.</li>
              <li>The gym tells you if it can accept you and confirms the final price.</li>
              <li>If the gym agrees, you visit the gym and pay the gym directly.</li>
            </ol>
            <p>
              At this time, using GymOn is free for customers, and GymOn does not collect any
              payment for gym entry.
            </p>
            <h3 className="text-base font-bold text-slate-900 pt-1">
              Important things to understand
            </h3>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>Sending a request is not a booking and does not guarantee entry.</li>
              <li>
                The gym decides whether to accept you, and may refuse or cancel for its own reasons,
                such as it being full, closed, or its own rules.
              </li>
              <li>
                The prices, facilities, photos and timings shown on GymOn are given by the gyms.
                They may change, and the gym&apos;s final confirmation is what counts.
              </li>
              <li>GymOn does not offer one pass that works at every gym.</li>
              <li>
                Any agreement about entry, price or payment is between you and the gym only.
              </li>
            </ul>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-xl font-black text-slate-900">4. Customer Responsibilities</h2>
            <p>When using GymOn, you agree to:</p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>Give correct name, phone number and details.</li>
              <li>Follow the rules, timings and instructions of the gym you visit.</li>
              <li>Behave politely and respectfully with gym staff and other members.</li>
              <li>Not use GymOn for anything illegal, harmful, false or abusive.</li>
              <li>Not send spam, fake requests or repeated requests to gyms.</li>
              <li>Not try to hack, copy, damage or misuse the website.</li>
            </ul>
            <p>GymOn may block anyone who breaks these rules.</p>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-xl font-black text-slate-900">5. Health and Safety</h2>
            <p>Exercise can be risky. By using a gym you find on GymOn, you agree that:</p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>You are responsible for your own health and safety.</li>
              <li>
                You are physically fit enough to exercise and have spoken to a doctor if you have
                any health concern.
              </li>
              <li>
                Gym equipment, trainers, safety and cleanliness are the gym&apos;s responsibility,
                not GymOn&apos;s.
              </li>
              <li>
                GymOn does not check, certify or guarantee the quality, safety, hygiene or equipment
                of any gym.
              </li>
            </ul>
            <p>
              Any injury, loss or problem that happens at a gym is a matter between you and that
              gym.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-black text-slate-900">
              6. Terms for Gym Owners and Partners
            </h2>
            <p>If you list a gym on GymOn, you also agree to the following.</p>

            <div className="space-y-1.5">
              <h3 className="text-base font-bold text-slate-900">Your information</h3>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>
                  You are the owner of the gym, or you have the owner&apos;s permission to list it.
                </li>
                <li>
                  All details you give (name, address, photos, facilities, hours, prices, WhatsApp
                  number) are true, correct and kept up to date.
                </li>
                <li>You will not post fake, misleading or copied information.</li>
              </ul>
            </div>

            <div className="space-y-1.5">
              <h3 className="text-base font-bold text-slate-900">Photos and content</h3>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>
                  You own the photos and content you upload, or have the right to use them.
                </li>
                <li>
                  You give GymOn permission to show your gym&apos;s name, photos, details and prices
                  on the website and in GymOn&apos;s promotion, free of charge, for as long as your
                  gym is listed.
                </li>
                <li>
                  Your photos must not show people&apos;s faces or private moments without their
                  permission.
                </li>
              </ul>
            </div>

            <div className="space-y-1.5">
              <h3 className="text-base font-bold text-slate-900">Prices and customers</h3>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>
                  You set your own day-entry price. You are responsible for the price you show and
                  for honoring what you confirm to a customer.
                </li>
                <li>
                  You decide whether to accept each customer, and you collect payment directly.
                </li>
                <li>
                  You will reply to customers honestly and politely and treat them fairly.
                </li>
                <li>
                  You are responsible for your gym&apos;s safety, licenses, permits, insurance,
                  equipment and staff, and for following all laws that apply to your gym.
                </li>
              </ul>
            </div>

            <div className="space-y-1.5">
              <h3 className="text-base font-bold text-slate-900">Customer information</h3>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>
                  Customer details shown to you on your GymOn dashboard or sent to you on WhatsApp
                  are only for handling that customer&apos;s request.
                </li>
                <li>
                  You must keep them private, must not sell them, and must not use them for
                  marketing without the customer&apos;s permission.
                </li>
              </ul>
            </div>

            <div className="space-y-1.5">
              <h3 className="text-base font-bold text-slate-900">Approval and removal</h3>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>
                  GymOn may check, approve, change, hide or remove any listing at any time, for
                  example if information is false, customers complain, or the Terms are broken.
                </li>
                <li>
                  You can ask us to remove your listing at any time by writing to{" "}
                  <a
                    href="mailto:gymonsupport@gmail.com"
                    className="font-semibold text-[#00b4d8] hover:underline"
                  >
                    gymonsupport@gmail.com
                  </a>
                  .
                </li>
              </ul>
            </div>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-xl font-black text-slate-900">7. Fees</h2>
            <p>
              GymOn is currently free for both customers and gym owners. In future, GymOn may start
              charging gym owners, for example a subscription, or may introduce online payments. If
              this happens:
            </p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>We will tell you clearly in advance and update these Terms.</li>
              <li>New fees will never be charged to you without your agreement.</li>
              <li>You may choose to leave GymOn instead of accepting the new fees.</li>
            </ul>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-xl font-black text-slate-900">
              8. Our Content and Your Use of the Website
            </h2>
            <p>
              The GymOn name, logo, design, text and software belong to GymOn or its owner. You may
              use the website for your own personal use only. You may not copy, sell, collect
              (scrape) or reuse our content without written permission.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-xl font-black text-slate-900">9. Third-Party Services</h2>
            <p>
              GymOn uses or links to other services such as WhatsApp and online maps. They are run
              by other companies and have their own terms and privacy policies. GymOn is not
              responsible for them or for anything that happens through them.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-xl font-black text-slate-900">10. No Guarantees</h2>
            <p>
              We work to keep GymOn useful and accurate, but we do not promise that:
            </p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>
                The website will always work, be free of errors, or be available at all times.
              </li>
              <li>Information on the website is complete, correct or up to date.</li>
              <li>Any gym will accept your request or have space for you.</li>
              <li>
                Gym owners will get any customers or earn any money by listing on GymOn.
              </li>
            </ul>
            <p>
              GymOn is provided &ldquo;as is&rdquo; and &ldquo;as available&rdquo;, to the extent
              allowed by law.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-xl font-black text-slate-900">
              11. Limits on Our Responsibility
            </h2>
            <p>
              To the fullest extent allowed by law, GymOn and its owner are not responsible for:
            </p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>
                Anything a gym does or fails to do, including refusing entry, changing prices, poor
                service or unsafe conditions.
              </li>
              <li>Injury, illness, loss, theft or damage that happens at a gym.</li>
              <li>Disagreements between customers and gyms about price, entry or payment.</li>
              <li>Losses caused by wrong information given by a gym or a user.</li>
              <li>
                Problems caused by WhatsApp, maps, internet failures or other outside services.
              </li>
              <li>
                Indirect or follow-on losses, such as lost income, lost opportunity or lost time.
              </li>
            </ul>
            <p>
              Nothing in these Terms removes any right you have under Indian law that cannot be
              removed. If GymOn is found responsible for any loss, our responsibility will be
              limited to the extent allowed by law.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-xl font-black text-slate-900">12. Compensation (Indemnity)</h2>
            <p>
              If you break these Terms, break the law, or give false information, and this causes a
              claim or loss against GymOn, you agree to compensate GymOn for that loss, to the
              extent allowed by law. For gym owners, this includes claims from customers about your
              gym&apos;s services, safety or conduct.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-xl font-black text-slate-900">13. Privacy</h2>
            <p>
              Your use of GymOn is also covered by our{" "}
              <Link
                href="/privacy-policy"
                className="font-semibold text-[#00b4d8] hover:underline"
              >
                Privacy Policy
              </Link>
              , which explains how we handle your personal information. Please read it together with
              these Terms.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-xl font-black text-slate-900">
              14. Suspending or Ending Access
            </h2>
            <p>
              We may suspend or stop your access to GymOn, or remove a gym listing, at any time if
              we believe these Terms have been broken or the website is being misused. You may stop
              using GymOn at any time.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-xl font-black text-slate-900">15. Changes to These Terms</h2>
            <p>
              We may change these Terms from time to time, for example when we add new features or
              fees. We will update the &ldquo;Last updated&rdquo; date above. If you keep using
              GymOn after changes, it means you accept the new Terms.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-xl font-black text-slate-900">
              16. Governing Law and Disputes
            </h2>
            <p>
              These Terms are governed by the laws of India. If a dispute cannot be settled by
              talking to each other first, the courts of the place where GymOn’s operator is based
              will have jurisdiction.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-xl font-black text-slate-900">17. General Terms</h2>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>
                <span className="font-semibold text-slate-900">How you accept these Terms:</span>{" "}
                You accept them by using the website, by ticking an &ldquo;I agree&rdquo; box, or
                by sending a request or registering a gym.
              </li>
              <li>
                <span className="font-semibold text-slate-900">Whole agreement:</span> These Terms
                and the Privacy Policy are the complete agreement between you and GymOn about the
                website.
              </li>
              <li>
                <span className="font-semibold text-slate-900">If part is invalid:</span> If a
                court finds any part of these Terms invalid, the rest stays in force.
              </li>
              <li>
                <span className="font-semibold text-slate-900">No waiver:</span> If we do not
                enforce a right straight away, we have not given it up.
              </li>
              <li>
                <span className="font-semibold text-slate-900">No partnership:</span> GymOn is not
                your partner, agent, employer or representative, and not the partner, agent or
                employer of any gym.
              </li>
              <li>
                <span className="font-semibold text-slate-900">Events outside our control:</span> We
                are not responsible for delay or failure caused by things we cannot control, such as
                internet or server failure, natural disasters, strikes, or government orders.
              </li>
              <li>
                <span className="font-semibold text-slate-900">Transfer:</span> You may not transfer
                your rights under these Terms to anyone else. GymOn may transfer its rights to a
                new owner of the website.
              </li>
              <li>
                <span className="font-semibold text-slate-900">Reporting problems:</span> If you see
                a wrong listing, an unsafe gym or misuse of the website, please tell us at{" "}
                <a
                  href="mailto:gymonsupport@gmail.com"
                  className="font-semibold text-[#00b4d8] hover:underline"
                >
                  gymonsupport@gmail.com
                </a>{" "}
                so we can look into it.
              </li>
            </ul>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-xl font-black text-slate-900">18. Complaints and Contact</h2>
            <p>For any complaint, question or request, contact our Grievance Officer:</p>
            <p>
              Name: Ismail k s &nbsp; Email: gymonsupport.com &nbsp; Address: Palakkad, Keralam,
              678684, india.
            </p>
            <p>
              We aim to reply within 48 hours and to resolve the matter within a reasonable time.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
