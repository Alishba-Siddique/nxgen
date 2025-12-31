import Footer from './Footer';
import Navigation from './Navigation';

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen  z-50">
      {/* Header with gradient background */}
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
      <main className="max-w-7xl mx-auto px-8 py-16 z-0">
        <h1
          className="text-5xl font-bold text-center mb-16 font-epilogue"
          style={{ color: '#484848' }}
        >
          Privacy Policy
        </h1>

        {/* Overview Section */}
        <section className="mb-12">
          <h2
            className="text-4xl font-medium mb-3"
            style={{ color: '#484848' }}
          >
            Overview
          </h2>
          <p
            className="text-[22px] leading-relaxed"
            style={{ color: '#4a4a4a' }}
          >
            NXGEN respects your privacy and is committed to protecting personal
            information with transparency, accountability, and security. This
            Privacy Policy explains how NXGEN collects, uses, stores, and shares
            personal information when you interact with our websites,
            applications, charging infrastructure, and related services. This
            policy applies to all NXGEN platforms and services, including our
            website, mobile applications, EV charging software, and any future
            products or services operated by NXGEN.
          </p>
        </section>

        {/* Scope and Definitions */}
        <section className="mb-12">
          <h2
            className="text-4xl font-medium  mb-3"
            style={{ color: '#484848' }}
          >
            Scope and Definitions
          </h2>
          <p
            className="text-[22px] leading-relaxed"
            style={{ color: '#4a4a4a' }}
          >
            For the purposes of this policy:
          </p>
          <ul className="text-[22px] space-y-2" style={{ color: '#4a4a4a' }}>
            <li className="leading-relaxed">
              • “NXGEN,” “we,” “us,” or “our” refers to NXGEN and its affiliated
              entities.
            </li>
            <li className="leading-relaxed">
              • “Services” refers to NXGEN's EV charging platforms, software,
              websites, mobile applications, and related operational tools.
            </li>
            <li className="leading-relaxed">
              • “You” or “User” refers to any individual or entity using NXGEN
              services, including drivers, property operators, partners, and
              website visitors.
            </li>
          </ul>
        </section>

        {/* NXGEN's Role */}
        <section className="mb-12">
          <h2
            className="text-4xl font-medium  mb-3"
            style={{ color: '#484848' }}
          >
            NXGEN's Role
          </h2>
          <p
            className="text-[22px] leading-relaxed mb-3"
            style={{ color: '#4a4a4a' }}
          >
            NXGEN acts as a data controller for personal information collected
            directly through our platforms and as a data processor where we
            operate charging services on behalf of site owners or partners.
            <br />
            Information We Collect
          </p>
        </section>
      </main>

      {/* Personal Information */}
      <section
        className="mb-12 w-full max-w-full px-8 py-16 z-0"
        style={{ backgroundColor: '#F1F1FF' }}
      >
        <h2
          className="max-w-7xl mx-auto text-4xl font-bold  mb-3"
          style={{ color: '#484848' }}
        >
          Personal Information
        </h2>
        <h3
          className="max-w-7xl mx-auto text-4xl mt-4 font-medium mb-4"
          style={{ color: '#484848' }}
        >
          NXGEN may collect the following categories of information:
        </h3>

        <div
          className="max-w-7xl mx-auto grid grid-cols-2 gap-x-8 gap-y-3 text-[22px]"
          style={{ color: '#4a4a4a' }}
        >
          <div className="space-y-3">
            <p className="leading-relaxed">
              • Contact Information (name, email address, phone number)
            </p>
            <p className="leading-relaxed">
              • Account Details (username, credentials, account preferences)
            </p>
            <p className="leading-relaxed">
              • Payment Information (processed securely via compliant
              third-party payment processors)
            </p>
            <p className="leading-relaxed">
              • Vehicle Information (make, model, year)
            </p>
          </div>

          <div className="space-y-3">
            <p className="leading-relaxed">
              • Charging Session Data (charger ID, session duration, energy
              consumed, timestamps)
            </p>
            <p className="leading-relaxed">
              • Location Information (approximate location to enable charger
              discovery and usage optimization)
            </p>
            <p className="leading-relaxed">
              • Operational Data (IP address, device identifiers, browser type,
              operating system)
            </p>
          </div>
        </div>
      </section>
      <main className="max-w-7xl mx-auto px-8 py-16 z-0">
        {/* How We Use Information */}
        <section className="mb-12">
          <h2
            className="text-4xl font-medium  mb-3"
            style={{ color: '#484848' }}
          >
            How We Use Information
          </h2>
          <p
            className="text-[22px] leading-relaxed mb-3"
            style={{ color: '#4a4a4a' }}
          >
            We use personal information to:
          </p>
          <ul className="text-[22px] space-y-2" style={{ color: '#4a4a4a' }}>
            <li className="leading-relaxed">
              • Provide and operate NXGEN charging services
            </li>
            <li className="leading-relaxed">
              • Authenticate users and process charging sessions
            </li>
            <li className="leading-relaxed">
              • Facilitate payments, receipts, and transaction history
            </li>
            <li className="leading-relaxed">
              • Monitor and optimize charger performance
            </li>
            <li className="leading-relaxed">
              • Communicate service updates, support responses, and operational
              notices
            </li>
            <li className="leading-relaxed">
              • Improve platform functionality, security, and user experience
            </li>
            <li className="leading-relaxed">
              • Comply with legal and regulatory obligations
            </li>
          </ul>
        </section>

        {/* How Information is Collected */}
        <section className="mb-12">
          <h2
            className="text-4xl font-medium  mb-3"
            style={{ color: '#484848' }}
          >
            How Information is Collected
          </h2>
          <p
            className="text-[22px] leading-relaxed mb-3"
            style={{ color: '#4a4a4a' }}
          >
            Information is collected in the following ways:
          </p>
          <div className="text-[22px] space-y-2" style={{ color: '#4a4a4a' }}>
            <p className="leading-relaxed">
              1. Directly from you when you create an account, initiate a
              charging session, or contact NXGEN
            </p>
            <p className="leading-relaxed">
              2. Automatically through use of our websites, apps, and charging
              infrastructure
            </p>
            <p className="leading-relaxed">
              3. Indirectly through third-party service providers supporting
              payments, analytics, hosting, or customer support
            </p>
          </div>
        </section>

        {/* Sharing of Information */}
        <section className="mb-12">
          <h2
            className="text-4xl font-medium  mb-3"
            style={{ color: '#484848' }}
          >
            Sharing of Information
          </h2>
          <p
            className="text-[22px] leading-relaxed mb-3"
            style={{ color: '#4a4a4a' }}
          >
            NXGEN does not sell personal information.
          </p>
          <p
            className="text-[22px] leading-relaxed mb-3"
            style={{ color: '#4a4a4a' }}
          >
            We may share information with:
          </p>
          <ul className="text-[22px] space-y-2" style={{ color: '#4a4a4a' }}>
            <li className="leading-relaxed">
              • Service providers (hosting, analytics, payment processing,
              communications, marketing)
            </li>
            <li className="leading-relaxed">
              • Charging site operators (for operational, billing, and support
              purposes)
            </li>
            <li className="leading-relaxed">
              • Legal or regulatory authorities when required by law or to
              protect NXGEN's rights, safety, or property
            </li>
            <li className="leading-relaxed">
              • All service providers are contractually required to protect
              personal data and use it only for prescribed purposes
            </li>
          </ul>
        </section>

        {/* Data Security */}
        <section className="mb-12">
          <h2
            className="text-4xl font-medium  mb-3"
            style={{ color: '#484848' }}
          >
            Data Security
          </h2>
          <p
            className="text-[22px] leading-relaxed mb-3"
            style={{ color: '#4a4a4a' }}
          >
            NXGEN applies administrative, technical, and organizational
            safeguards designed to protect personal information, including:
          </p>
          <ul className="text-[22px] space-y-2" style={{ color: '#4a4a4a' }}>
            <li className="leading-relaxed">
              • Encrypted data transmission (TLS)
            </li>
            <li className="leading-relaxed">
              • Access controls and authentication
            </li>
            <li className="leading-relaxed">• Secure cloud infrastructure</li>
            <li className="leading-relaxed">
              • Regular security monitoring and risk assessments
            </li>
          </ul>
          <p
            className="text-[22px] leading-relaxed mt-3"
            style={{ color: '#4a4a4a' }}
          >
            Payment data is handled exclusively by PCI-compliant third-party
            providers.
          </p>
        </section>

        {/* Data Storage and Retention */}
        <section className="mb-12">
          <h2
            className="text-4xl font-medium  mb-3"
            style={{ color: '#484848' }}
          >
            Data Storage and Retention
          </h2>
          <p
            className="text-[22px] leading-relaxed mb-3"
            style={{ color: '#4a4a4a' }}
          >
            Personal information is stored in secure data centers located in the
            United States unless otherwise disclosed.
          </p>
          <ul className="text-[22px] space-y-2" style={{ color: '#4a4a4a' }}>
            <li className="leading-relaxed">
              • Transaction and billing records are retained as required for
              accounting, legal, and compliance purposes
            </li>
            <li className="leading-relaxed">
              • Operational and analytics data is retained only as long as
              necessary to support service delivery and improvements
            </li>
          </ul>
        </section>

        {/* Your Privacy Rights */}
        <section className="mb-12">
          <h2
            className="text-4xl font-medium  mb-3"
            style={{ color: '#484848' }}
          >
            Your Privacy Rights
          </h2>
          <p
            className="text-[22px] leading-relaxed mb-3"
            style={{ color: '#4a4a4a' }}
          >
            Depending on your location, you may have the right to:
          </p>
          <ul className="text-[22px] space-y-2" style={{ color: '#4a4a4a' }}>
            <li className="leading-relaxed">
              • Access personal information we hold about you
            </li>
            <li className="leading-relaxed">
              • Correct or update inaccurate information
            </li>
            <li className="leading-relaxed">
              • Request deletion of personal information (subject to legal
              obligations)
            </li>
            <li className="leading-relaxed">
              • Restrict or object to certain processing activities
            </li>
            <li className="leading-relaxed">
              • Opt out of marketing communications
            </li>
          </ul>
          <p
            className="text-[22px] leading-relaxed mb-3 mt-3"
            style={{ color: '#4a4a4a' }}
          >
            Requests can be submitted by contacting us at
            privacy@nxgen[dot].com. We may require identity verification before
            processing requests.
          </p>
        </section>

        {/* Cookies and Tracking */}
        <section className="mb-12">
          <h2
            className="text-4xl font-medium  mb-3"
            style={{ color: '#484848' }}
          >
            Cookies and Tracking Technologies
          </h2>
          <p
            className="text-[22px] leading-relaxed mt-3 mb-3"
            style={{ color: '#4a4a4a' }}
          >
            NXGEN websites and applications may use the following:
          </p>
          <ul className="text-[22px] space-y-2" style={{ color: '#4a4a4a' }}>
            <li className="leading-relaxed">
              • Cookie: core website functionality
            </li>
            <li className="leading-relaxed">
              • Analyze traffic and performance
            </li>
            <li className="leading-relaxed">• Improve user experience</li>
          </ul>
          <p
            className="text-[22px] leading-relaxed mb-3 mt-3"
            style={{ color: '#4a4a4a' }}
          >
            You can manage cookie preferences through your browser settings,
            though disabling cookies may limit certain features.
          </p>
        </section>

        {/* Third-Party Links */}
        <section className="mb-12">
          <h2
            className="text-4xl font-medium  mb-3"
            style={{ color: '#484848' }}
          >
            Third-Party Links
          </h2>
          <p
            className="text-[22px] leading-relaxed mt-3 mb-3"
            style={{ color: '#4a4a4a' }}
          >
            NXGEN platforms may contain links to third-party websites or
            services. NXGEN is not responsible for the privacy practices of
            those third parties, and we encourage you to review their policies
            separately.
          </p>
        </section>

        {/* International Users */}
        <section className="mb-12">
          <h2
            className="text-4xl font-medium  mb-3"
            style={{ color: '#484848' }}
          >
            International Users
          </h2>
          <p
            className="text-[22px] leading-relaxed mt-3 mb-3"
            style={{ color: '#4a4a4a' }}
          >
            NXGEN services are operated primarily within North America. If you
            access NXGEN services from outside the United States, you
            acknowledge that your information may be transferred to and
            processed in countries with different data protection laws.
          </p>
        </section>

        {/* Updates to This Policy */}
        <section className="mb-12">
          <h2
            className="text-4xl font-medium  mb-3"
            style={{ color: '#484848' }}
          >
            Updates to This Policy
          </h2>
          <p
            className="text-[22px] leading-relaxed mt-3 mb-3"
            style={{ color: '#4a4a4a' }}
          >
            NXGEN may update this Privacy Policy periodically; the most current
            version will always be available on our website, with the "Last
            updated" date noted above.
          </p>
        </section>
      </main>
      <Footer />
    </div>
  );
}
