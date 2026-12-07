import React from 'react';
import { CLINIC_INFO } from '../../data/axocompData';
import type { ViewId } from '../../types/axocomp';

interface LegalViewProps {
  mode: 'privacy' | 'terms' | 'accessibility';
  onNavigate: (view: ViewId) => void;
}

export function LegalView({ mode, onNavigate }: LegalViewProps) {
  const goContact = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    onNavigate('contact');
  };

  return (
    <section className="flex-1 bg-white py-[clamp(48px,8vw,112px)]">
      <div className="max-w-[1180px] mx-auto px-[clamp(18px,4vw,40px)]">
        <div className="max-w-[820px] grid gap-3.5 text-[17px] leading-[1.6] text-[#2A3850]">
          {mode !== 'privacy' && (
            <span className="inline-flex items-center gap-2.5 text-[13px] font-semibold tracking-[0.06em] uppercase text-[#5E6B7E]">
              <span
                aria-hidden="true"
                className="w-[18px] h-[3px] bg-[#E8590C]"
              />
              Legal
            </span>
          )}

          {mode === 'privacy' && (
            <>
              <h2 className="font-display font-extrabold text-[clamp(32px,4vw,48px)] text-[#13294B]">
                Notice of Privacy Practices
              </h2>

              <p className="inline-flex items-center gap-2.5 text-[13px] font-semibold tracking-[0.06em] uppercase text-[#5E6B7E]">
                <span
                  aria-hidden="true"
                  className="w-[18px] h-[3px] bg-[#E8590C] shrink-0"
                />
                Effective date: 1/4/2027
              </p>

              <div className="bg-[#FAF2D1] border border-[#EADBA0] rounded-[6px] p-5 mt-1">
                <p className="font-display font-extrabold text-[15px] tracking-[0.02em] uppercase text-[#13294B] leading-[1.5]">
                  THIS NOTICE DESCRIBES HOW MEDICAL INFORMATION ABOUT YOU MAY BE
                  USED AND DISCLOSED AND HOW YOU CAN GET ACCESS TO THIS
                  INFORMATION. PLEASE REVIEW IT CAREFULLY.
                </p>
              </div>

              <p>
                Axocomp Neurology sees patients at 4323 Carothers Pkwy, Ste.
                609, Franklin, TN 37067 (Franklin) and 5651 Frist Blvd., Ste
                416, Hermitage, TN 37076 (Hermitage). Questions about this
                notice, or to discuss it, contact our Privacy Officer: Jamelle
                Magee, phone:{' '}
                <a
                  href="tel:6156230750"
                  className="font-semibold text-[#B5450A] hover:underline tabular-nums"
                >
                  615-623-0750
                </a>
                , email{' '}
                <a
                  href="mailto:jmagee@axocomp.com"
                  className="font-semibold text-[#B5450A] hover:underline"
                >
                  jmagee@axocomp.com
                </a>
                .
              </p>

              <h3 className="font-display font-extrabold text-[21px] text-[#13294B] mt-[18px]">
                Your rights
              </h3>
              <p>
                When it comes to your health information, you have the right to:
              </p>
              <ul className="list-disc pl-5 grid gap-2">
                <li>
                  <b>Get a copy of your medical records,</b> on paper or
                  electronically, usually within 10 working days of your written
                  request. Looking at your records in our office and getting
                  them through our patient portal are free. Other copies cost a
                  reasonable, cost-based fee, posted in our offices and on our
                  website.
                </li>
                <li>
                  <b>Have us send an electronic copy</b> of your records to a
                  person or app you choose.
                </li>
                <li>
                  <b>Ask us to correct</b> information you think is wrong or
                  incomplete. We may say no, but we will tell you why in writing
                  within 60 days.
                </li>
                <li>
                  <b>Ask us to contact you privately,</b> for example at a
                  different phone number or address. We will say yes to
                  reasonable requests.
                </li>
                <li>
                  <b>Ask us to limit what we use or share.</b> We do not have to
                  agree, and we cannot limit what workers&rsquo; compensation
                  law requires or allows us to share. If you pay for a service
                  in full yourself, we will not share it with your health plan
                  if you ask.
                </li>
                <li>
                  <b>Get a list of those we shared your information with</b> for
                  up to six years, other than for treatment, payment, our
                  operations and a few other reasons. One list a year is free.
                </li>
                <li>
                  <b>Get a paper copy of this notice</b> at any time, and talk
                  with our contact person about it.
                </li>
                <li>
                  <b>Choose someone to act for you,</b> such as a legal guardian
                  or someone with your healthcare power of attorney.
                </li>
                <li>
                  <b>File a complaint</b> with our Privacy Officer or with the
                  U.S. Department of Health and Human Services Office for Civil
                  Rights at{' '}
                  <a
                    href="https://www.hhs.gov/ocr/complaints"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-[#B5450A] hover:underline"
                  >
                    www.hhs.gov/ocr/complaints
                  </a>{' '}
                  or{' '}
                  <a
                    href="tel:18003681019"
                    className="font-semibold text-[#B5450A] hover:underline tabular-nums"
                  >
                    1-800-368-1019
                  </a>
                  . We will not retaliate against you for filing a complaint.
                </li>
              </ul>

              <h3 className="font-display font-extrabold text-[21px] text-[#13294B] mt-[18px]">
                How we use and share your information
              </h3>
              <ul className="list-disc pl-5 grid gap-2">
                <li>
                  <b>Treatment.</b> With other doctors and providers caring for
                  you, including our EEG testing partner and any other clinical
                  vendors or Authorized Treating Physicians/Providers (ATP).
                </li>
                <li>
                  <b>Payment.</b> To bill and get paid by workers&rsquo;
                  compensation carriers, health plans, auto or liability
                  insurers, or you.
                </li>
                <li>
                  <b>Running our practice.</b> Through our management company
                  and vendors who sign agreements to protect your information.
                </li>
                <li>
                  <b>Workers&rsquo; compensation.</b> If we treat you for a work
                  injury, we may share your information with your employer, its
                  insurer or claims administrator, nurse case managers and the
                  Tennessee Bureau of Workers&rsquo; Compensation, as Tennessee
                  law allows, without your written permission.
                </li>
                <li>
                  <b>Care coordination.</b> With social service agencies and
                  community organizations that help with your care.
                </li>
                <li>
                  <b>People involved in your care.</b> With family or friends,
                  as authorized by you.
                </li>
                <li>
                  <b>Other uses the law allows or requires.</b> Public health
                  and safety, health oversight, reports of abuse or neglect,
                  lawsuits and court orders, law enforcement, coroners, organ
                  donation, research under strict rules, military and veterans,
                  national security, and serious threats to health or safety.
                </li>
              </ul>

              <h3 className="font-display font-extrabold text-[21px] text-[#13294B] mt-[18px]">
                Personal injury cases
              </h3>
              <p>
                We will not send your records to a lawyer or insurer in a
                personal injury case without your written authorization, a court
                order, or a subpoena that meets federal rules.
              </p>

              <h3 className="font-display font-extrabold text-[21px] text-[#13294B] mt-[18px]">
                Uses that need your written permission
              </h3>
              <p>
                Marketing, selling your information, most sharing of
                psychotherapy notes, and any use not described in this notice.
                You may take back your permission in writing at any time, except
                for what we have already done.
              </p>

              <h3 className="font-display font-extrabold text-[21px] text-[#13294B] mt-[18px]">
                Substance use disorder records
              </h3>
              <p>
                If we receive records about you from a federally assisted
                substance use disorder program, we will not use or share them in
                any civil, criminal, administrative or legislative case against
                you without your written consent or a court order.
              </p>

              <h3 className="font-display font-extrabold text-[21px] text-[#13294B] mt-[18px]">
                Our duties
              </h3>
              <p>
                The law requires us to keep your health information private,
                give you this notice, follow it, and tell you promptly if a
                breach puts your information at risk. We may change this notice.
                A new notice will apply to all information we have about you and
                will be posted in our offices and on our website.
              </p>
            </>
          )}

          {mode === 'terms' && (
            <>
              <h2 className="font-display font-extrabold text-[clamp(32px,4vw,48px)] text-[#13294B] mt-1">
                Terms of use
              </h2>
              <p className="text-[14px] text-[#5E6B7E]">
                Last updated: November 16, 2026
              </p>
              <p>
                These terms govern your use of axocomp.com, operated by Axocomp,
                PLLC (doing business as Axocomp Neurology) and Axocomp
                Management Services, LLC (collectively, &ldquo;Axocomp&rdquo;).
                By using the site, you agree to these terms. If you do not
                agree, please don&rsquo;t use the site.
              </p>
              <h3 className="font-display font-extrabold text-[21px] text-[#13294B] mt-[18px]">
                No medical advice
              </h3>
              <p>
                The content on this site, including our guide to Tennessee
                workers&rsquo; compensation, is general information. It is not
                medical advice, legal advice or a substitute for care from a
                qualified professional. Using this site does not create a
                physician-patient relationship. If you have a medical emergency,
                call 911.
              </p>
              <h3 className="font-display font-extrabold text-[21px] text-[#13294B] mt-[18px]">
                No legal advice
              </h3>
              <p>
                Information about workers&rsquo; compensation is a general
                summary and may not apply to your claim. For questions about
                your rights or benefits, contact the Tennessee Bureau of
                Workers&rsquo; Compensation or an attorney.
              </p>
              <h3 className="font-display font-extrabold text-[21px] text-[#13294B] mt-[18px]">
                Use of the site
              </h3>
              <p>
                You agree to use the site only for lawful purposes. You may not
                attempt to gain unauthorized access to the site or its systems,
                interfere with its operation, or use it to send unsolicited
                messages or harmful code.
              </p>
              <h3 className="font-display font-extrabold text-[21px] text-[#13294B] mt-[18px]">
                Intellectual property
              </h3>
              <p>
                The Axocomp name, logo, badge, tagline and site content are
                owned by Axocomp and protected by law. You may view and print
                pages for personal or internal business use. Any other use
                requires our written permission.
              </p>
              <h3 className="font-display font-extrabold text-[21px] text-[#13294B] mt-[18px]">
                Communications
              </h3>
              <p>
                Email and website messages are not secure channels for health
                information. Sending us a message does not create a patient or
                client relationship, and we cannot guarantee a response to
                unsolicited messages.
              </p>
              <h3 className="font-display font-extrabold text-[21px] text-[#13294B] mt-[18px]">
                Links to other websites
              </h3>
              <p>
                Links to outside websites are provided for convenience. We are
                not responsible for their content or practices.
              </p>
              <h3 className="font-display font-extrabold text-[21px] text-[#13294B] mt-[18px]">
                Disclaimer of warranties
              </h3>
              <p>
                The site is provided &ldquo;as is.&rdquo; We work to keep
                information accurate and current but make no warranties about
                its completeness, accuracy or availability.
              </p>
              <h3 className="font-display font-extrabold text-[21px] text-[#13294B] mt-[18px]">
                Limitation of liability
              </h3>
              <p>
                To the fullest extent permitted by law, Axocomp is not liable
                for any indirect, incidental or consequential damages arising
                from your use of the site.
              </p>
              <h3 className="font-display font-extrabold text-[21px] text-[#13294B] mt-[18px]">
                Governing law
              </h3>
              <p>
                These terms are governed by the laws of the State of Tennessee,
                without regard to its conflict-of-law rules.
              </p>
              <h3 className="font-display font-extrabold text-[21px] text-[#13294B] mt-[18px]">
                Changes to these terms
              </h3>
              <p>
                We may update these terms from time to time. Continued use of
                the site after a change means you accept the updated terms.
              </p>
              <h3 className="font-display font-extrabold text-[21px] text-[#13294B] mt-[18px]">
                Contact us
              </h3>
              <p>
                Questions about these terms can be sent through the{' '}
                <a
                  href="#contact"
                  onClick={goContact}
                  className="font-semibold text-[#B5450A] hover:underline"
                >
                  contact form
                </a>{' '}
                on this site.
              </p>
            </>
          )}

          {mode === 'accessibility' && (
            <>
              <h2 className="font-display font-extrabold text-[clamp(32px,4vw,48px)] text-[#13294B] mt-1">
                Accessibility statement
              </h2>
              <p className="text-[14px] text-[#5E6B7E]">
                Last updated: November 16, 2026
              </p>
              <p>
                Axocomp is committed to making this website usable by everyone,
                including people with disabilities. Many of the people we serve
                are recovering from injuries that affect how they see, read,
                move or use a computer, and we design with that in mind.
              </p>
              <h3 className="font-display font-extrabold text-[21px] text-[#13294B] mt-[18px]">
                Our standard
              </h3>
              <p>
                We aim to meet the Web Content Accessibility Guidelines (WCAG)
                2.1, Level AA. That standard covers text contrast, keyboard
                navigation, screen reader support, readable text sizes and
                clear structure.
              </p>
              <h3 className="font-display font-extrabold text-[21px] text-[#13294B] mt-[18px]">
                What we&rsquo;ve done
              </h3>
              <ul className="list-disc pl-5 grid gap-1.5">
                <li>
                  Text and background colors chosen for strong contrast
                </li>
                <li>
                  Pages that can be navigated with a keyboard, with visible
                  focus indicators
                </li>
                <li>Headings and labels that work with screen readers</li>
                <li>
                  Layouts that adjust to phones, tablets and enlarged text
                </li>
                <li>
                  Plain-language content, especially in our guide for injured
                  workers
                </li>
              </ul>
              <h3 className="font-display font-extrabold text-[21px] text-[#13294B] mt-[18px]">
                Ongoing work
              </h3>
              <p>
                Accessibility is an ongoing effort. We review the site as we add
                content, and we welcome feedback on anything that makes it
                harder to use.
              </p>
              <h3 className="font-display font-extrabold text-[21px] text-[#13294B] mt-[18px]">
                Need help or found a problem?
              </h3>
              <p>
                If you have trouble using any part of this site, or need
                information in another format, contact us through the{' '}
                <a
                  href="#contact"
                  onClick={goContact}
                  className="font-semibold text-[#B5450A] hover:underline"
                >
                  contact form
                </a>{' '}
                or call{' '}
                <a
                  href={CLINIC_INFO.phoneHref}
                  className="font-semibold text-[#B5450A] hover:underline tabular-nums"
                >
                  {CLINIC_INFO.phone}
                </a>{' '}
                or{' '}
                <a
                  href={CLINIC_INFO.tollFreeHref}
                  className="font-semibold text-[#B5450A] hover:underline"
                >
                  {CLINIC_INFO.tollFree}
                </a>
                . Tell us the page and the problem, and we will work to provide
                the information you need.
              </p>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
