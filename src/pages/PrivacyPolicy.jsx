import { Link } from 'react-router-dom'
import { KeyRound, ArrowLeft } from 'lucide-react'

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-background text-ink font-body">
      <div className="max-w-3xl mx-auto px-6 sm:px-10 py-16 sm:py-24">
        <Link to="/" className="inline-flex items-center gap-2 text-sm text-accent lift-on-hover mb-10">
          <ArrowLeft className="h-4 w-4" /> Back home
        </Link>

        <div className="flex items-center gap-2 mb-8">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary">
            <KeyRound className="h-4.5 w-4.5 text-accent" strokeWidth={2.2} />
          </span>
          <span className="font-display font-semibold text-lg">Caleb Raymaker</span>
        </div>

        <h1 className="font-display font-bold text-4xl sm:text-5xl tracking-tight mb-2">Privacy Policy</h1>
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted mb-10">Last updated: July 2026</p>

        <div className="mb-10 p-5 rounded-3xl bg-accent/5 border border-accent/15">
          <p className="text-sm text-muted leading-relaxed">
            This is placeholder policy language generated for site scaffolding. Please have it reviewed by a
            licensed attorney before publishing, especially given the collection of real estate and financial
            information from clients.
          </p>
        </div>

        <div className="space-y-8 text-muted leading-relaxed">
          <section>
            <h2 className="font-display font-bold text-xl text-ink mb-2">Information I Collect</h2>
            <p>
              When you reach out through the contact form, I collect the information you provide — your name,
              email, phone number, zip code, and any details or property photos you choose to share.
            </p>
          </section>
          <section>
            <h2 className="font-display font-bold text-xl text-ink mb-2">How It's Used</h2>
            <p>
              Information you submit is used solely to respond to your inquiry and, if you become a client, to
              support the real estate transaction or financial planning services you request. Your information
              is never sold or shared with third-party marketers.
            </p>
          </section>
          <section>
            <h2 className="font-display font-bold text-xl text-ink mb-2">Data Security</h2>
            <p>
              I take reasonable steps to protect the information you share, whether it relates to a property
              you're buying or selling, or details relevant to a financial services conversation with GFI.
            </p>
          </section>
          <section>
            <h2 className="font-display font-bold text-xl text-ink mb-2">Your Choices</h2>
            <p>
              You may ask me to update or delete information you've shared at any time by emailing{' '}
              <a href="mailto:calebraymaker@gmail.com" className="text-accent hover:underline">
                calebraymaker@gmail.com
              </a>
              .
            </p>
          </section>
          <section>
            <h2 className="font-display font-bold text-xl text-ink mb-2">Contact</h2>
            <p>
              Questions about this policy can be sent to{' '}
              <a href="mailto:calebraymaker@gmail.com" className="text-accent hover:underline">
                calebraymaker@gmail.com
              </a>{' '}
              or by phone at (989) 280-9294.
            </p>
          </section>
        </div>
      </div>
    </div>
  )
}
