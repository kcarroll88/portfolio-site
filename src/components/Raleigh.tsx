import SectionHeader from './SectionHeader';
import SetupCards from './SetupCards';
import IntakeDemo from './IntakeDemo';
import WorkProof from './WorkProof';
import { LOCAL_HREF, LOCAL_LABEL, LOCAL_TOWNS } from '@/lib/raleigh';

// Home-page section: done-for-you AI setups for Raleigh and Triangle small businesses.
export default function Raleigh() {
  return (
    <section id="raleigh" className="relative py-28 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <SectionHeader
          eyebrow="Raleigh small businesses"
          title={
            <>
              Done-for-you AI for <span className="text-gold-gradient">Raleigh small businesses</span>.
            </>
          }
          intro="I'm a Raleigh AI engineer taking on contract work for local businesses. Pick one job that eats your week, and I set up AI to handle it: connected to the tools you already use, tested on your real work, and handed over with a plain-English guide. Small scope, setups from $1,000, and a fixed price agreed before I start."
        />

        <SetupCards />

        <div id="demo" className="mt-24 scroll-mt-24">
          <IntakeDemo />
        </div>

        <div className="mt-24">
          <WorkProof />
        </div>

        <div className="mt-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <p className="eyebrow mb-3">Across the Triangle</p>
            <p className="text-sm leading-relaxed" style={{ color: 'var(--cream-muted)', fontFamily: 'var(--font-body)' }}>
              {LOCAL_TOWNS.join(' · ')}. Video call or coffee, your pick.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 shrink-0">
            <a href={LOCAL_HREF} className="btn-solid btn-lg">
              {LOCAL_LABEL}
            </a>
            <a href="/raleigh/" className="btn-ghost btn-lg">
              AI for Raleigh businesses →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
