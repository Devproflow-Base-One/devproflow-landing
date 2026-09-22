export const metadata = {
  title: 'Privacy Policy · DevProFlow',
  description: 'Privacy Policy for DevProFlow and Lumina Ecosystem products.',
};

export default function PrivacyPolicy() {
  return (
    <main className="min-h-screen bg-black text-white px-6 py-20 max-w-3xl mx-auto">
      <h1 className="text-4xl font-bold mb-2">Privacy Policy</h1>
      <p className="text-zinc-400 mb-10">Last updated: September 23, 2026</p>

      <section className="space-y-6 text-zinc-300 leading-relaxed">
        <div>
          <h2 className="text-xl font-semibold text-white mb-2">1. Introduction</h2>
          <p>
            DevProFlow ("we", "us", or "our") operates the website devproflow.com and related
            products under the Lumina Ecosystem. This Privacy Policy explains how we collect, use,
            and protect your data when you use our services. The website itself is a static
            showcase; sections covering Meta (Facebook/Instagram) data apply only to Lumina
            Ecosystem products that offer Meta sign-in or social-media integrations.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-semibold text-white mb-2">2. Data We Collect</h2>
          <ul className="list-disc list-inside space-y-1">
            <li>
              <strong>Account information:</strong> Name, email address, and profile data from
              Facebook/Instagram when you log in via Meta OAuth in products that offer it.
            </li>
            <li>
              <strong>Usage data:</strong> IP address, browser type, device information, and
              interaction logs.
            </li>
            <li>
              <strong>Instagram data:</strong> With your permission, products that connect
              Instagram access your Instagram Business Account insights (follower count, content
              views, demographics) via the Meta Graph API.
            </li>
            <li>
              <strong>Cookies:</strong> We use essential cookies for authentication and session
              management.
            </li>
          </ul>
        </div>

        <div>
          <h2 className="text-xl font-semibold text-white mb-2">3. How We Use Your Data</h2>
          <ul className="list-disc list-inside space-y-1">
            <li>To provide and maintain our services</li>
            <li>To display analytics and insights from your connected social media accounts</li>
            <li>To improve our products and user experience</li>
            <li>To send important service notifications</li>
            <li>To comply with legal obligations</li>
          </ul>
        </div>

        <div>
          <h2 className="text-xl font-semibold text-white mb-2">4. Data Sharing</h2>
          <p>We do not sell your personal data. We may share data with:</p>
          <ul className="list-disc list-inside space-y-1 mt-2">
            <li>
              Meta Platforms (Facebook/Instagram) — for OAuth authentication and Graph API access
            </li>
            <li>Cloud hosting providers — for infrastructure (VPS)</li>
            <li>Legal authorities — when required by law</li>
          </ul>
        </div>

        <div>
          <h2 className="text-xl font-semibold text-white mb-2">5. Data Storage & Security</h2>
          <p>
            Your data is stored on secured servers. Access tokens are encrypted and stored securely.
            We use HTTPS for all data transmission. Access is restricted to authorized personnel
            only.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-semibold text-white mb-2">6. Your Rights</h2>
          <ul className="list-disc list-inside space-y-1">
            <li>
              <strong>Access:</strong> You can request a copy of your data
            </li>
            <li>
              <strong>Deletion:</strong> You can request deletion of your data
            </li>
            <li>
              <strong>Opt-out:</strong> You can disconnect your social media accounts at any time
            </li>
            <li>
              <strong>Correction:</strong> You can update your information
            </li>
          </ul>
          <p className="mt-2">
            To exercise these rights, contact us at{' '}
            <a href="mailto:hello@devproflow.com" className="text-violet-400 underline">
              hello@devproflow.com
            </a>
          </p>
        </div>

        <div>
          <h2 className="text-xl font-semibold text-white mb-2">7. Data Deletion</h2>
          <p>
            To request data deletion, email{' '}
            <a href="mailto:hello@devproflow.com" className="text-violet-400 underline">
              hello@devproflow.com
            </a>{' '}
            with subject "Data Deletion Request". We will process your request within 30 days.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-semibold text-white mb-2">8. Third-Party Services</h2>
          <p>
            We use Meta Graph API to access Instagram and Facebook data. Meta's data practices are
            governed by their own policies at{' '}
            <a
              href="https://www.facebook.com/privacy/policy"
              target="_blank"
              rel="noopener noreferrer"
              className="text-violet-400 underline"
            >
              facebook.com/privacy/policy
            </a>
            .
          </p>
        </div>

        <div>
          <h2 className="text-xl font-semibold text-white mb-2">9. Children's Privacy</h2>
          <p>
            Our services are not directed to children under 13. We do not knowingly collect data
            from children.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-semibold text-white mb-2">10. Changes to This Policy</h2>
          <p>
            We may update this Privacy Policy from time to time. Changes will be posted on this page
            with an updated date.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-semibold text-white mb-2">11. Contact</h2>
          <p>
            Email:{' '}
            <a href="mailto:hello@devproflow.com" className="text-violet-400 underline">
              hello@devproflow.com
            </a>
            <br />
            Website:{' '}
            <a href="https://devproflow.com" className="text-violet-400 underline">
              devproflow.com
            </a>
          </p>
        </div>
      </section>

      <footer className="mt-16 pt-8 border-t border-zinc-800 text-zinc-500 text-sm">
        <p>&copy; 2026 DevProFlow · Lumina Labs. All rights reserved.</p>
      </footer>
    </main>
  );
}
