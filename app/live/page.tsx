import type { Metadata } from 'next'
import Link from 'next/link'
import styles from './live.module.css'

export const metadata: Metadata = {
  title: 'PRF Live | Research, protection, composition and assurance',
  description:
    'Explore PRF through connected research, protected withdrawal, forensic, building and simulation experiences.',
}

const journeys = [
  {
    number: '01',
    audience: 'Researchers · auditors · security teams',
    title: 'Research with PRF',
    description:
      'Investigate economic systems, compare assumptions and follow a result back to its source and evidence.',
    links: [
      { href: '/research', label: 'Explore research and findings' },
      { href: '/demos/what-breaks-under-stress', label: 'Examine a stressed withdrawal' },
      { href: '/notebooks', label: 'Browse notebooks and reproduction steps' },
      { href: 'https://dev.dw0eyz6pokuud.amplifyapp.com', label: 'Open Ask PRF (login required)', external: true },
    ],
    note: 'Ask PRF can discover and run existing PRF tools. The prepared workspace currently has one protected-withdrawal case; canonical workflow-scoped artifact availability is not exposed by its CLI, and the isolated researcher REPL is not connected to Ask PRF.',
  },
  {
    number: '02',
    audience: 'Protocol teams · financial institutions',
    title: 'Protected by PRF',
    description:
      'See how a declared allocation policy treats participants when total withdrawal requests exceed available liquidity.',
    links: [
      { href: '/demos/liquidity-shortfall', label: 'Explore the 100 requested / 70 available example' },
      { href: '/demos/where-did-every-token-go', label: 'Trace the accounting' },
      { href: '/demos/composed-pro-rata-settlement', label: 'Inspect the local settlement example' },
    ],
    note: 'The hosted Lab executes an allocation experiment. The settlement walkthrough is a local demonstration, not a public-chain deployment.',
  },
  {
    number: '03',
    audience: 'Developers · architects · partners',
    title: 'Build with PRF',
    description:
      'Explore how economic definitions, protection policies, manifests, simulations and assurance checks fit together.',
    links: [
      { href: '/framework', label: 'Explore the framework' },
      { href: '/use-cases/partial-fill', label: 'Follow the partial-fill use case' },
      { href: '/notebooks', label: 'Open the research notebook catalogue' },
    ],
    note: 'The existing Lab exercise demonstrates composition for a specific protected-withdrawal application; it is not a general-purpose application generator.',
  },
]

const experiences = [
  {
    title: 'Forensic information',
    description: 'Navigate recorded operations, accounting, results, receipts and supporting evidence. Available artifacts and verification scope depend on the particular record.',
    href: '/demos/where-did-every-token-go',
    link: 'Explore operation evidence',
    status: 'Existing demonstrations',
  },
  {
    title: 'Simulation and adversarial modelling',
    description: 'Compare withdrawal policies, orderings, shortfall and concurrent execution using the existing simulation and notebook surfaces.',
    href: '/demos/what-breaks-under-stress',
    link: 'Compare stressed scenarios',
    status: 'Existing models and notebooks',
  },
  {
    title: 'Appeal bonds and research challenges',
    description: 'Inspect modeled appeal and challenge lifecycles. Bond return, reward, slashing and finality depend on the applicable policy and evidence.',
    href: '/demos/can-you-challenge-a-research-finding',
    link: 'Examine a research challenge',
    status: 'Modeled examples',
  },
  {
    title: 'Manifest and composition',
    description: 'Inspect how a concrete application composes economic behaviour, protection and assurance requirements.',
    href: '/demos/composed-pro-rata-settlement',
    link: 'Inspect the composed example',
    status: 'Existing Lab example',
  },
  {
    title: 'Benchmarks, scenarios and findings',
    description: 'Browse existing benchmark and scenario records with their stated scope. Execution completion alone does not establish financial finality.',
    href: '/benchmarks',
    link: 'Browse benchmarks',
    status: 'Existing records',
  },
  {
    title: 'Executable notebooks',
    description: 'Start with published notebook views and follow each demonstration’s reproduction instructions to its executable research source.',
    href: '/notebooks',
    link: 'Browse notebooks',
    status: 'Catalogue and published views',
  },
]

export default function PrfLivePage() {
  return (
    <main className={styles.page}>
      <header className={styles.hero}>
        <p className={styles.eyebrow}>PRF Live · Reference experiences</p>
        <h1>Research, protection, composition and assurance.</h1>
        <p className={styles.lede}>
          Follow one protected-withdrawal application through the perspectives
          of researchers, protocol operators and builders. Each link leads to an
          existing PRF demonstration, notebook or research surface.
        </p>
        <div className={styles.fixture}>
          <span>Shared reference example</span>
          <strong>100 USDC requested · 70 USDC available</strong>
          <p>Alice requests 50, Bob 30 and Carol 20. The recorded pro-rata allocation is 35, 21 and 14 USDC, with 30 USDC unmet. This is an allocation result, not a blockchain settlement.</p>
        </div>
      </header>

      <section className={styles.journeys} aria-labelledby="journeys-title">
        <div className={styles.sectionIntro}>
          <p className={styles.eyebrow}>Three flagship journeys</p>
          <h2 id="journeys-title">Choose your perspective</h2>
        </div>
        <div className={styles.journeyGrid}>
          {journeys.map((journey) => (
            <article className={styles.journey} key={journey.number}>
              <span className={styles.number}>{journey.number}</span>
              <p className={styles.audience}>{journey.audience}</p>
              <h3>{journey.title}</h3>
              <p>{journey.description}</p>
              <ul>
                {journey.links.map((link) => (
                  <li key={link.href}>
                    {link.external
                      ? <a href={link.href} target="_blank" rel="noreferrer">{link.label} ↗</a>
                      : <Link href={link.href}>{link.label} →</Link>}
                  </li>
                ))}
              </ul>
              <p className={styles.note}>{journey.note}</p>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.more} aria-labelledby="more-title">
        <div className={styles.sectionIntro}>
          <p className={styles.eyebrow}>Connected experiences</p>
          <h2 id="more-title">Explore the rest of the PRF system</h2>
          <p>These experiences build on the same application, scenarios and evidence.</p>
        </div>
        <div className={styles.experienceGrid}>
          {experiences.map((experience) => (
            <article className={styles.experience} key={experience.title}>
              <span className={styles.status}>{experience.status}</span>
              <h3>{experience.title}</h3>
              <p>{experience.description}</p>
              <Link href={experience.href}>{experience.link} →</Link>
            </article>
          ))}
        </div>
      </section>

      <aside className={styles.scope}>
        <h2>Read each result in scope</h2>
        <p>
          PRF Live brings together deployed tools, modeled behaviour, local
          demonstrations and published research. A specification or notebook
          does not prove deployment. A simulation does not prove settlement.
          A recorded invariant check is not independent verification unless an
          independent verifier actually ran.
        </p>
      </aside>
    </main>
  )
}
