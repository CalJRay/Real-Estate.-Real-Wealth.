import { Link } from 'react-router-dom'
import { KeyRound, ArrowLeft } from 'lucide-react'

export default function Terms() {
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

        <h1 className="font-display font-bold text-4xl sm:text-5xl tracking-tight mb-2">Terms of Use</h1>
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted mb-10">Last updated: July 2026</p>

        <div className="mb-10 p-5 rounded-3xl bg-accent/5 border border-accent/15">
          <p className="text-sm text-muted leading-relaxed">
            This is placeholder terms language generated for site scaffolding. Please have it reviewed by a
            licensed attorney before publishing — real estate and financial services carry specific regulatory
            and disclosure requirements in Michigan.
          </p>
        </div>

        <div className="space-y-8 text-muted leading-relaxed">
          <section>
            <h2 className="font-display font-bold text-xl text-ink mb-2">Using This Site</h2>
            <p>
              This website is provided for informational purposes to introduce Caleb Raymaker's real estate and
              financial services. Nothing on this site constitutes a binding offer, contract, or financial advice.
            </p>
          </section>
          <section>
            <h2 className="font-display font-bold text-xl text-ink mb-2">No Guarantee of Results</h2>
            <p>
              Real estate market conditions and financial outcomes vary. Statements on this site are general in
              nature and are not a guarantee of any specific result for your transaction or financial plan.
            </p>
          </section>
          <section>
            <h2 className="font-display font-bold text-xl text-ink mb-2">Professional Relationships</h2>
            <p>
              Real estate services are provided through Century 21 Signature Realty. Financial services are
              provided through GFI. Submitting the contact form does not, by itself, create a client
              relationship — that begins once we've spoken and agreed to move forward.
            </p>
          </section>
          <section>
            <h2 className="font-display font-bold text-xl text-ink mb-2">Contact</h2>
            <p>
              Questions about these terms can be sent to{' '}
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
