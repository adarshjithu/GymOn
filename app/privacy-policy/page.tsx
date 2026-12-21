import React from "react";
import type { Metadata } from "next";
import { ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "Privacy Policy | GYM ON",
  description:
    "Read the GymOn Privacy Policy to understand what personal information we collect, how we use it, who we share it with, and your choices.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-slate-50 min-h-screen py-16 text-slate-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Header */}
        <div className="text-center space-y-4">
          <div className="w-14 h-14 rounded-2xl bg-[#00b4d8]/10 text-[#00b4d8] mx-auto flex items-center justify-center">
            <ShieldCheck className="w-7 h-7" />
          </div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tight">
            GymOn Privacy Policy
          </h1>
          <p className="text-slate-600 text-base max-w-2xl mx-auto leading-relaxed">
            This Privacy Policy explains, in simple words, what personal information we collect, why
            we collect it, who we share it with, and what choices you have.
          </p>
          <p className="text-xs font-semibold text-slate-400">Last updated: 05-12-2026</p>
        </div>

        {/* Policy Content */}
        <div className="bg-white p-8 sm:p-10 rounded-3xl border border-slate-200 shadow-sm space-y-8 text-slate-600 text-sm sm:text-base leading-relaxed">
          <section className="space-y-2.5">
            <h2 className="text-xl font-black text-slate-900">1. Introduction</h2>
            <p>
              Welcome to GymOn (&ldquo;GymOn&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;,
              &ldquo;our&rdquo;). GymOn helps people find gyms and send a request to use a gym for
              a day, such as travellers, visitors, and people who prefer to use more than one gym.
              This Privacy Policy explains, in simple words, what personal information we collect,
              why we collect it, who we share it with, and what choices you have.
            </p>
            <p>
              By using our website at{" "}
              <a
                href="https://www.gymon.in"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#00b4d8] hover:underline"
              >
                www.gymon.in
              </a>
              , you agree to this Privacy Policy. If you do not agree, please do not use the
              website.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-xl font-black text-slate-900">
              2. What GymOn Does (and Does Not Do)
            </h2>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>GymOn is a platform that connects customers with independent gyms.</li>
              <li>GymOn does not own or run any of the gyms listed on the website.</li>
              <li>
                When you send an entry request, you are taken to WhatsApp to talk to the gym
                directly.
              </li>
              <li>
                At this time, you pay the gym directly at the gym. GymOn does not collect payments
                for gym entry and does not collect your card or bank details.
              </li>
              <li>You do not need to create an account to use GymOn as a customer.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-black text-slate-900">3. Information We Collect</h2>

            <div className="space-y-1.5">
              <h3 className="text-base font-bold text-slate-900">
                A. Information you give us as a customer
              </h3>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>Your name</li>
                <li>Your mobile number</li>
                <li>The gym you selected</li>
                <li>Your planned visit date and preferred time</li>
                <li>Any message or detail you choose to add to your request</li>
              </ul>
            </div>

            <div className="space-y-1.5">
              <h3 className="text-base font-bold text-slate-900">
                B. Information we collect automatically
              </h3>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>
                  <span className="font-semibold text-slate-900">Location:</span> If you allow your
                  device to share your location, we use it to show gyms near you. If you prefer, you
                  can type a location yourself instead.
                </li>
                <li>
                  <span className="font-semibold text-slate-900">Technical information:</span> such
                  as your IP address, browser type, device type and operating system, pages you
                  visit, and the date and time of your visit.
                </li>
                <li>
                  Some of this information may be collected through cookies or similar tools. See
                  Section 9.
                </li>
              </ul>
            </div>

            <div className="space-y-1.5">
              <h3 className="text-base font-bold text-slate-900">
                C. Information gym owners give us
              </h3>
              <p>
                If you are a gym owner or an authorised representative of a gym, you may give us:
              </p>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>Your name, mobile number and email address</li>
                <li>Gym name, address and contact number</li>
                <li>The official WhatsApp number for enquiries</li>
                <li>Photographs of the gym</li>
                <li>Facilities, opening hours and holiday information</li>
                <li>Day-entry prices</li>
                <li>Anything else needed to create and manage your gym listing</li>
              </ul>
            </div>

            <div className="space-y-1.5">
              <h3 className="text-base font-bold text-slate-900">
                D. Information we do not collect
              </h3>
              <p>
                Under the current version of GymOn, we do not collect customer passwords, customer
                accounts, credit or debit card details, bank details, or payments for gym entry.
              </p>
            </div>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-xl font-black text-slate-900">4. How We Use Your Information</h2>
            <p>We use your information to:</p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>Show you gyms near you or in the place you searched</li>
              <li>
                Record your entry request and show it to the gym you selected on the gym’s GymOn
                dashboard
              </li>
              <li>Help you start a WhatsApp conversation with that gym</li>
              <li>Set up, check, approve and manage gym listings</li>
              <li>Reply to your questions, complaints and support messages</li>
              <li>Understand how the website is used, fix problems and make it better</li>
              <li>Keep the website safe, and prevent misuse, fraud and spam</li>
              <li>Follow the law and respond to legal requests</li>
            </ul>
            <p>We do not sell your personal information to anyone.</p>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-xl font-black text-slate-900">
              5. How Entry Requests and WhatsApp Work
            </h2>
            <p>When you press the request button and send your details:</p>
            <ol className="list-decimal pl-5 space-y-1.5">
              <li>
                We record your request (name, mobile number, selected gym, visit date and time).
              </li>
              <li>
                We show these details to the gym you selected on the gym’s GymOn dashboard, so the
                gym can see your request.
              </li>
              <li>
                We take you to WhatsApp with a ready-made message addressed to that gym. The message
                includes your name and visit details, and you can check it before you press send.
              </li>
              <li>From then on, you and the gym talk directly on WhatsApp.</li>
            </ol>
            <p className="font-semibold text-slate-900 pt-1">Please understand:</p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>
                WhatsApp is a separate service run by another company. When you use it,
                WhatsApp&apos;s own terms and privacy policy apply, not ours.
              </li>
              <li>
                Sending a request is not a booking and does not guarantee entry. The gym decides
                whether it can accept you, and confirms availability and the final price.
              </li>
              <li>
                Once a gym has your details, the gym is responsible for how it uses them. GymOn does
                not control what a gym does with your details after it receives them, whether
                through the dashboard or on WhatsApp.
              </li>
            </ul>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-xl font-black text-slate-900">
              6. Why We Are Allowed to Use Your Information
            </h2>
            <p>We use your information based on:</p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>
                <span className="font-semibold text-slate-900">Your consent:</span> for example,
                when you submit a request form or allow location access. You can withdraw consent at
                any time (see Section 11).
              </li>
              <li>
                <span className="font-semibold text-slate-900">
                  Providing the service you asked for:
                </span>{" "}
                such as showing your request to a gym.
              </li>
              <li>
                <span className="font-semibold text-slate-900">
                  Legitimate and necessary purposes:
                </span>{" "}
                such as keeping the website secure and improving it.
              </li>
              <li>
                <span className="font-semibold text-slate-900">Legal duties:</span> where the law
                requires us to keep or share information.
              </li>
            </ul>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-xl font-black text-slate-900">
              7. Who We Share Information With
            </h2>
            <p>We share information only when needed, and only with:</p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>
                <span className="font-semibold text-slate-900">The gym you selected:</span> your
                name, mobile number, visit date, time and request details.
              </li>
              <li>
                <span className="font-semibold text-slate-900">Service providers:</span> companies
                that help us run the website, such as hosting, database, storage, maps, analytics
                (if used) and messaging providers. They may use your information only to provide
                their service to us.
              </li>
              <li>
                <span className="font-semibold text-slate-900">Authorities:</span> if the law
                requires it, or to protect the safety and rights of people or GymOn.
              </li>
              <li>
                <span className="font-semibold text-slate-900">A future owner:</span> if GymOn is
                ever sold, merged or transferred, your information may move to the new owner, who
                must continue to protect it.
              </li>
            </ul>
            <p>We do not sell or rent your information to anyone.</p>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-xl font-black text-slate-900">
              8. Third-Party Websites and Services
            </h2>
            <p>
              GymOn may link to or use services from other companies, such as WhatsApp and online
              maps. These have their own privacy practices. We are not responsible for them, so
              please read their policies.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-xl font-black text-slate-900">9. Cookies and Similar Tools</h2>
            <p>
              Cookies are small files saved on your device that help a website work and remember
              things. GymOn may use:
            </p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>
                <span className="font-semibold text-slate-900">Essential cookies:</span> needed for
                the website to work properly.
              </li>
              <li>
                <span className="font-semibold text-slate-900">Analytics tools:</span> to learn
                which pages are popular and how the website performs. [If we use tools such as
                Google Analytics, they will collect usage information through cookies.]
              </li>
            </ul>
            <p>
              You can block or delete cookies in your browser settings. Some parts of the website
              may not work well if you block essential cookies.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-xl font-black text-slate-900">
              10. How Long We Keep Your Information
            </h2>
            <p>
              We keep information only as long as we need it for the purposes in this policy, or as
              the law requires.
            </p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>
                <span className="font-semibold text-slate-900">Customer entry requests:</span> kept
                for about 36 months, then deleted or made anonymous.
              </li>
              <li>
                <span className="font-semibold text-slate-900">Gym listing information:</span> kept
                while the gym is listed, and for a reasonable time after removal for records and
                disputes.
              </li>
              <li>
                <span className="font-semibold text-slate-900">Technical information:</span> kept
                for a limited time as needed.
              </li>
            </ul>
            <p>You can ask us to delete your information earlier (see Section 11).</p>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-xl font-black text-slate-900">11. Your Rights and Choices</h2>
            <p>You can ask us to:</p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>Tell you what personal information we hold about you</li>
              <li>Correct information that is wrong or incomplete</li>
              <li>Delete your information</li>
              <li>Stop using your information, or withdraw a consent you gave</li>
            </ul>
            <p>
              To do this, write to{" "}
              <a
                href="mailto:gymonsupport@gmail.com"
                className="font-semibold text-[#00b4d8] hover:underline"
              >
                gymonsupport@gmail.com
              </a>
              . We may ask you to prove who you are before we act. We will reply within a reasonable
              time. Some information may need to be kept if the law requires it.
            </p>
            <p>
              You can also turn off location sharing in your device or browser settings at any time.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-xl font-black text-slate-900">
              12. Keeping Your Information Safe
            </h2>
            <p>
              We use reasonable steps to protect your information, such as limiting who can see it
              and using secure services. However, no website or internet connection is completely
              safe, so we cannot promise absolute security. Please do not share sensitive
              information, such as passwords or card numbers, in your request.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-xl font-black text-slate-900">13. Children</h2>
            <p>
              GymOn is meant only for people aged 18 and above. We do not knowingly collect
              information from anyone under 18. If you believe a child has given us information,
              please contact us and we will delete it.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-xl font-black text-slate-900">14. Transfers Outside India</h2>
            <p>
              Some of our service providers may store or process information on servers outside
              India. Where this happens, we will take reasonable steps to make sure your information
              is treated with appropriate care.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-xl font-black text-slate-900">
              15. Changes to GymOn and to This Policy
            </h2>
            <p>
              GymOn may add new features in future, such as paid plans for gyms or online payments.
              If that happens, we will update this policy before we start collecting new types of
              information, and will change the &ldquo;Last updated&rdquo; date above. Please check
              this page from time to time. If you keep using GymOn after an update, it means you
              accept the updated policy.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-xl font-black text-slate-900">16. Who We Are</h2>
            <p>
              GymOn is operated by Ismail k s, an individual, based in keralam, India. GymOn is not
              a registered company at this time.
            </p>
            <p>
              You can contact us at{" "}
              <a
                href="mailto:gymonsupport@gmail.com"
                className="font-semibold text-[#00b4d8] hover:underline"
              >
                gymonsupport@gmail.com
              </a>
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-xl font-black text-slate-900">17. Contact and Complaints</h2>
            <p>
              If you have a question, request or complaint about your information, please contact
              our Grievance Officer:
            </p>
            <p>
              Name: Ismail k s &nbsp; Email:{" "}
              <a
                href="mailto:gymonsupport@gmail.com"
                className="font-semibold text-[#00b4d8] hover:underline"
              >
                gymonsupport@gmail.com
              </a>{" "}
              &nbsp; Address: Palakkad, keralam.
            </p>
            <p>
              We aim to acknowledge your message within 48 hours and to resolve it within a
              reasonable time.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
