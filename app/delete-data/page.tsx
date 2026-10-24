export const metadata = {
  title: 'Data Deletion Policy · DevProFlow',
  description: 'Data Deletion instructions for DevProFlow and Lumina Ecosystem products.',
};

export default function DataDeletion() {
  return (
    <main className="min-h-screen bg-black text-white px-6 py-20 max-w-3xl mx-auto">
      <h1 className="text-4xl font-bold mb-2">Data Deletion Policy</h1>
      <p className="text-zinc-400 mb-10">Last updated: September 23, 2026</p>

      <section className="space-y-6 text-zinc-300 leading-relaxed">
        <div>
          <h2 className="text-xl font-semibold text-white mb-2">How to Delete Your Data</h2>
          <p>
            If you want to delete your data from DevProFlow or a Lumina Ecosystem product
            (including data shared via Meta sign-in), follow these steps:
          </p>
        </div>

        <div>
          <h2 className="text-xl font-semibold text-white mb-2">Option 1: Email Request</h2>
          <ol className="list-decimal list-inside space-y-1">
            <li>
              Send an email to{' '}
              <a href="mailto:hello@devproflow.com" className="text-violet-400 underline">
                hello@devproflow.com
              </a>
            </li>
            <li>Use subject line: "Data Deletion Request"</li>
            <li>Include your registered email address</li>
            <li>We will process your request within 30 days</li>
          </ol>
        </div>

        <div>
          <h2 className="text-xl font-semibold text-white mb-2">Option 2: Disconnect via Meta</h2>
          <ol className="list-decimal list-inside space-y-1">
            <li>
              Go to{' '}
              <a
                href="https://www.facebook.com/settings"
                target="_blank"
                rel="noopener noreferrer"
                className="text-violet-400 underline"
              >
                Facebook Settings
              </a>
            </li>
            <li>Click "Apps and Websites"</li>
            <li>Find "Lumina" in the list</li>
            <li>Click "Remove" to revoke access and delete data</li>
          </ol>
        </div>

        <div>
          <h2 className="text-xl font-semibold text-white mb-2">What Gets Deleted</h2>
          <ul className="list-disc list-inside space-y-1">
            <li>Your account information</li>
            <li>Stored access tokens</li>
            <li>Cached Instagram/Facebook data</li>
            <li>Analytics history linked to your account</li>
          </ul>
        </div>

        <div>
          <h2 className="text-xl font-semibold text-white mb-2">Contact</h2>
          <p>
            Email:{' '}
            <a href="mailto:hello@devproflow.com" className="text-violet-400 underline">
              hello@devproflow.com
            </a>
          </p>
        </div>
      </section>

      <footer className="mt-16 pt-8 border-t border-zinc-800 text-zinc-500 text-sm">
        <p>
          &copy; 2026 DevProFlow · Lumina Labs. All rights reserved.
        </p>
      </footer>
    </main>
  );
}
