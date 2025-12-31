import React from 'react';
import Image from 'next/image';
import Navigation from './Navigation';
import Footer from './Footer';

export default function Terms() {
  return (
    <>
      <header
        className="relative overflow-visible"
        style={{
          background: 'url(/images/bg-gradient.jpg) no-repeat center center',
          height: '140px',
        }}
      >
        <Navigation />
      </header>
      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-6 py-12">
        <h1 className="text-4xl font-bold text-center text-gray-900 mb-12">
          Terms of Use
        </h1>

        <div className="space-y-8 text-gray-700 leading-relaxed">
          {/* Overview */}
          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">Overview</h2>
            <p className="text-sm">
              These Terms of Use govern access to and use of NXGEN websites,
              copyrighted, software platforms, charging services, and any
              related tools or services we provide (collectively, the
              "Services"). By accessing or using the Services, you agree to be
              legally bound by these Terms. If you do not agree or are not
              allowed to use the Services, you agree to not use the Services.
            </p>
          </section>

          {/* 1. Eligibility */}
          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">
              1. Eligibility
            </h2>
            <p className="text-sm">
              You may use the Services only if you are able to form a legally
              binding contract under applicable law. If you are using the
              Services on behalf of an organization, you represent that you have
              authority to bind that organization to these Terms.
            </p>
          </section>

          {/* 2. Use of NXGEN Materials */}
          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">
              2. Use of NXGEN Materials
            </h2>
            <p className="text-sm">
              NXGEN provides you a limited, revocable, nonexclusive,
              nontransferable license to access and use the Services and to view
              and download materials made available through the Services solely
              for your personal or internal business use, as applicable, and you
              are permitted to create content using or derived from NXGEN
              existing content or materials where applicable through the
              Services subject to any limitations in the Services or any
              materials made available to be scanned, uploaded, or submitted by
              NXGEN acting.
            </p>
          </section>

          {/* 3. Intellectual Property */}
          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">
              3. Intellectual Property
            </h2>
            <p className="text-sm mb-2">
              All materials and technology made available to or made available
              through the Services, including text, graphics, images,
              photographs, videos, audio files, software, marks, software, and
              data (collectively, "NXGEN Materials"), and all related
              intellectual property rights are owned by NXGEN or its licensors
              and are protected by intellectual property laws.
            </p>
            <p className="text-sm">
              Except as these Terms permit, you may not copy, modify, reproduce,
              republish, upload, post, transmit or distribute, publicly display
              or license, sell, rent, lease or perform any NXGEN Materials or
              any Services content except as the foregoing are owned by NXGEN or
              its licensors and are protected by intellectual property laws.
              NXGEN is and all related intellectual property rights are owned by
              NXGEN or its licensors and are protected by intellectual property
              laws. You may not use them without prior written permission.
            </p>
          </section>

          {/* 4. Account Responsibilities */}
          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">
              4. Account Responsibilities
            </h2>
            <p className="text-sm">
              If you create an account, you are responsible for maintaining the
              confidentiality of your login credentials and for all activity
              under your account. You agree to provide accurate, current, and
              complete information. If you suspect your login has been
              compromised, notify us immediately.
            </p>
          </section>

          {/* 5. Acceptable Use */}
          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">
              5. Acceptable Use
            </h2>
            <p className="text-sm mb-2">
              You may not use the Services for any illegal, harmful, or
              unethical purposes and in compliance with all applicable laws and
              regulations. For example, you must not:
            </p>
            <div className="text-sm space-y-1 ml-4">
              <p>
                a. Attempt to gain unauthorized access to any system, account,
                or data related to the Services.
              </p>
              <p>
                b. Interfere with or disrupt the Services, servers, networks, or
                networks connected to the Services.
              </p>
              <p>
                c. Impersonate any person or entity, or falsely state or
                otherwise misrepresent your affiliation with a person or entity.
              </p>
              <p>
                d. Use an automated tools to scrape, harvest, or extract data
                from the Services without written authorization.
              </p>
              <p>
                e. Reverse engineer, decompile, or attempt to derive source code
                from the Services, except and only to the extent expressly
                permitted by law.
              </p>
              <p>
                f. Impersonate any person or entity, or falsely state or
                misrepresent your affiliation with a person or entity.
              </p>
              <p>
                g. Use the Services to infringe intellectual property rights,
                privacy rights, or other legal rights of any party.
              </p>
              <p>
                h. Use the Services to transmit any virus, or malicious code.
              </p>
              <p>
                i. Use the Services for unauthorized commercial use or
                solicitation of access.
              </p>
            </div>
            <p className="text-sm mt-2">
              NXGEN may investigate suspected violations and may cooperate with
              law enforcement where required, or appropriate.
            </p>
          </section>

          {/* 6. Charging Services and Use Tax Conduct */}
          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">
              6. Charging Services and Use Tax Conduct
            </h2>
            <p className="text-sm">
              Where NXGEN provides access to charging stations or related
              infrastructure, you agree to follow all posted instructions and
              safety guidelines. You may use charging equipment only for its
              intended purpose. You are responsible for any fees incurred, and
              fees may vary based on location, time, energy usage, and utility
              rate data by a third-party. Fees, rates, terms, and billing terms
              may be presented at the time of purchase or within applicable
              license agreement. You may use the Services only for legal
              purposes and in compliance with NXGEN policies and procedures.
            </p>
          </section>

          {/* 7. Fees, Payments, and Third Party Services */}
          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">
              7. Fees, Payments, and Third Party Services
            </h2>
            <p className="text-sm">
              Certain Services may require payment of fees, taxes, time, and
              billing terms may be presented at the time of purchase or within
              applicable license agreement.
            </p>
            <p className="text-sm mt-2">
              NXGEN may use third-party providers for payments, hosting,
              analytics, customer support, or other service components. Your use
              of third party provider services may be subject to their separate
              terms and policies, and NXGEN is not liable for third-party
              services.
            </p>
          </section>

          {/* 8. User Content */}
          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">
              8. User Content
            </h2>
            <p className="text-sm">
              If you submit any text, submit, upload, or transmit content
              through the Services, you grant NXGEN a worldwide, nonexclusive,
              royalty-free license to host, store, reproduce, modify, display,
              and distribute such content solely for operating, maintain, and
              improve the Services and to provide the Services to you.
            </p>
          </section>

          {/* 9. Privacy */}
          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">9. Privacy</h2>
            <p className="text-sm">
              NXGEN handles personal information in accordance with the NXGEN
              Privacy Policy. By using the Services, you acknowledge that you
              have reviewed the Privacy Policy and understand how information is
              collected, used, and shared.
            </p>
          </section>

          {/* 10. Termination and Suspension */}
          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">
              10. Termination and Suspension
            </h2>
            <p className="text-sm mb-2">
              NXGEN may suspend or terminate your access to all or part of the
              Services at any time if NXGEN reasonably believes:
            </p>
            <div className="text-sm space-y-1 ml-4">
              <p>1. You have violated or would violate these Terms;</p>
              <p>
                2. Your use poses a security risk or may harm NXGEN, other
                users, or third parties;
              </p>
              <p>
                3. Your account activity is fraudulent, abusive, or creates
                legal liability; or
              </p>
              <p>4. Continued access may create legal exposure for NXGEN.</p>
            </div>
            <p className="text-sm mt-2">
              You may remain responsible for obligations incurred prior to
              termination.
            </p>
          </section>

          {/* 11. Disclaimer of Warranties */}
          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">
              11. Disclaimer of Warranties
            </h2>
            <p className="text-sm">
              The Services are provided on an "as is" and "as available" basis.
              NXGEN disclaims all warranties to the maximum extent permitted by
              law, including implied warranties of merchantability, fitness for
              a particular purpose, title, and non-infringement. NXGEN makes no
              representation or warranty that:
            </p>
            <p className="text-sm mt-2">
              NXGEN does not warrant that the Services will be uninterrupted,
              error-free, secure, or free of harmful components.
            </p>
          </section>

          {/* 12. Limitation of Liability */}
          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">
              12. Limitation of Liability
            </h2>
            <p className="text-sm">
              To the maximum extent permitted by law, NXGEN will not be liable
              for indirect, incidental, special, consequential or punitive
              damages, or for any loss of profits, revenue, data, business
              interruption, or loss of use. Except to the extent your business
              arising out of or relating to the Services will not exceed the
              amount you paid to NXGEN for the specific Service giving rise to
              the claim (or one hundred dollars ($100) if you have not
              previously been advised of the possibility of such damages.
            </p>
            <p className="text-sm mt-2">
              NXGEN has no liability for any claim arising out of or relating to
              the Services where any fee-free use or available where prohibited
              by NXGEN, beyond that otherwise described under these Terms'
              "Mandatory binding arbitration" period providing the event.
            </p>
          </section>

          {/* 13. Indemnification */}
          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">
              13. Indemnification
            </h2>
            <p className="text-sm">
              You agree to defend, indemnify, and hold harmless NXGEN and its
              affiliates, officers, directors, employees, contractors, and
              agents from and against any claims, liabilities, damages, losses,
              and expenses, including without limitation, reasonable legal fees,
              arising out of or in any way connected to (a) your access to or
              use of the Services; (b) your User Content; or (c) your violation
              of any of these Terms or applicable law, or infringement of any
              third party.
            </p>
          </section>

          {/* 14. Links to Other Sites */}
          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">
              14. Links to Other Sites
            </h2>
            <p className="text-sm">
              The Services may include links to third party websites or tools.
              NXGEN does not control and is not responsible for third-party
              content, services, or privacy practices. Accessing third party
              links is at your own risk.
            </p>
          </section>

          {/* 15. Changes to These Terms */}
          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">
              15. Changes to These Terms
            </h2>
            <p className="text-sm">
              NXGEN may update these Terms from time to time. Updates will be
              effective when posted unless an effective date is stated.
              Continued use of the Services after any change constitutes your
              acceptance of the revised Terms.
            </p>
          </section>

          {/* 16. Governing Law and Venue */}
          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">
              16. Governing Law and Venue
            </h2>
            <p className="text-sm">
              These Terms are governed by the laws of the State of California,
              without regard to conflict of laws principles. Any legal
              proceeding will not be brought must be brought exclusively in the
              federal or state courts located in Los Angeles County, unless
              otherwise specified. You waive all objections.
            </p>
          </section>

          {/* 17. Dispute Resolution and Arbitration */}
          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">
              17. Dispute Resolution and Arbitration
            </h2>
            <p className="text-sm mb-2">
              If a dispute arises out of or relates to these Terms or the
              Services, the parties will first attempt to resolve it informally
              through both parties' legal representatives.
            </p>
            <p className="text-sm">
              If the dispute is not resolved, it may be resolved through binding
              arbitration administered by a recognized arbitration provider. The
              arbitration will be conducted in a single arbitrator in Los
              Angeles County, California, unless the parties agree otherwise.
            </p>
            <p className="text-sm mt-2">
              You and NXGEN agree that any dispute will be brought only in an
              individual capacity and not as a class, collective, or
              representative action.
            </p>
          </section>

          {/* 18. Contact */}
          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">
              18. Contact
            </h2>
            <p className="text-sm">
              For questions about these Terms or the Services, contact NXGEN
              through the contact form on our website or via the support
              channels listed on the NXGEN.org or website.
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
