import './index.css'
import './styles/work-history.css'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { SiteHeader } from '@/components/SiteHeader'

type Period = {
  start: string
  startLabel: string
  end?: string
  endLabel: string
  note?: string
}

type Outcome = { fact: string; impact: string; left?: string }

type Role = { period: Period; role: string; organization: string }

type WorkEntry = Role & { id: string } & (
  Outcome | { summary: string; highlights: string[]; venture: Role & Outcome }
)

const entries: WorkEntry[] = [
  {
    id: 'sonacity',
    period: { start: '2012-11', startLabel: 'Nov 2012', end: '2015-07', endLabel: 'Jul 2015' },
    role: 'Co-Founder, Head Engineer',
    organization: 'Sonacity Productions',
    fact: 'Co-founded the company and led engineering.',
    impact: 'Built multiple websites for the Central Florida Jewish community.',
  },
  {
    id: 'neoreach',
    period: {
      start: '2014-03',
      startLabel: 'Mar 2014',
      end: '2015-03',
      endLabel: 'Mar 2015',
      note: 'Concurrent role',
    },
    role: 'Full Stack Engineer',
    organization: 'NeoReach',
    fact: 'Built social login and third-party platform API integrations.',
    impact: 'Improved onboarding and removed manual data entry.',
  },
  {
    id: 'blkdg',
    period: { start: '2016-01', startLabel: 'Jan 2016', end: '2017-04', endLabel: 'Apr 2017' },
    role: 'Full Stack Engineer',
    organization: 'BLKDG',
    fact: 'Owned the complete development lifecycle.',
    impact: 'Contributed to a 90% customer satisfaction rate within the first quarter.',
  },
  {
    id: 'adeptry',
    period: { start: '2017-04', startLabel: 'Apr 2017', end: '2018-11', endLabel: 'Nov 2018' },
    role: 'Founder',
    organization: 'Adeptry',
    fact: 'Founded a software agency and delivered tailored client solutions.',
    impact: 'Delivered a multimedia-embeddable PDF editor for UNYP and an MVP for What the Fashion in India within three months.',
    left: 'Had to close business due to funding.',
  },
  {
    id: 'canvs-ai',
    period: { start: '2018-11', startLabel: 'Nov 2018', end: '2020-04', endLabel: 'Apr 2020' },
    role: 'Lead Frontend Developer',
    organization: 'Canvs AI',
    fact: 'Moved into the Lead Engineer role within six months, overseeing a team working on frontend and REST API design.',
    impact: 'Stabilized the product, improving user experience and system reliability.',
    left: 'COVID-19 forced layoffs.',
  },
  {
    id: 'aitv',
    period: {
      start: '2025-02',
      startLabel: 'Feb 2025',
      end: '2026-03',
      endLabel: 'Mar 2026',
      note: 'Overlaps Haxal',
    },
    role: 'Senior Full Stack Engineer',
    organization: 'AITV (Agentcoin)',
    fact: 'Built full-stack code and backend infrastructure for a streaming platform powered by AI agents.',
    impact: 'Resolved network failures within two weeks and improved distributed-system reliability within three months. The platform had over $4M in tokens sold and value staked.',
    left: 'AITV (Agentcoin) ran out of runway during a severe sector downturn.',
  },
  {
    id: 'haxal',
    period: { start: '2020-08', startLabel: 'Aug 2020', endLabel: 'Present' },
    role: 'Founder, Full Stack Engineer, Security Researcher',
    organization: 'Haxal LTD',
    summary: 'Boutique agency for Code4rena, Lumena Labs, 3xcalibur, ZetaChain, zkSync, and DataAnnotation.',
    highlights: [
      'Coordinated delivery of a crypto asset exchange from prototype through launch on a daily release cadence, reaching $4.5M in deposits at launch.',
      'Led UX interviews to set delivery priorities and reduced reported UX friction by 70% in six weeks.',
      'Built a UI service layer for real-time hardware sensor and biological data, increasing query speed by 30%.',
      'Delivered features for a $2.5M SBIR contract, contributing to full payment.',
      'Automated installation for non-technical staff, reducing deployment time by 90%.',
      'Audited currency and data flows in Solidity, Rust, and Go codebases and gRPC APIs; identified and mitigated vulnerabilities.',
      'Evaluated agentic tool use and production failure modes in DataAnnotation\'s evaluation harness.',
    ],
    venture: {
      period: { start: '2026-04', startLabel: 'Apr 2026', endLabel: 'Present' },
      role: 'Founder, Adoption Program and Readiness Platform',
      organization: 'iknowai.co',
      fact: 'Built a self-serve AI readiness assessment within three months, improving report delivery and guiding clients through targeted implementation paths.',
      impact: 'Ran 1,000+ discovery-first outreach touches over eight weeks with about a 5% reply rate, and led executive working sessions on practical AI adoption.',
    },
  },
]

function WorkPeriod({ period }: { period: Period }) {
  return (
    <div className="work-history__period">
      <time dateTime={period.start}>{period.startLabel}</time>
      <span>to</span>
      {period.end ? <time dateTime={period.end}>{period.endLabel}</time> : <span>{period.endLabel}</span>}
      {period.note ? <span className="work-history__overlap">{period.note}</span> : null}
    </div>
  )
}

function FactImpact({ fact, impact, left }: Outcome) {
  return (
    <>
      <p><span className="work-history__label">Fact</span> {fact}</p>
      <p><span className="work-history__label">Impact</span> {impact}</p>
      {left ? <p><span className="work-history__label">Left</span> {left}</p> : null}
    </>
  )
}

function WorkHistoryPage() {
  return (
    <>
      <SiteHeader page="work-history" />
      <main className="rail section work-history" id="main">
        <article className="work-history__article" aria-labelledby="work-history-title">
          <header className="work-history__intro">
            <h1 className="article-index-title" id="work-history-title">Work History</h1>
          </header>

          <ol
            className="work-history__timeline"
            aria-label="Work history, ending with the current job"
            role="list"
          >
            {entries.map((entry) => (
              <li className="work-history__entry" key={entry.id}>
                <WorkPeriod period={entry.period} />
                <div className="work-history__content">
                  <h2 className="work-history__role">
                    {entry.role}
                    <span className="work-history__organization">{entry.organization}</span>
                  </h2>
                  {'highlights' in entry ? (
                    <>
                      <p>{entry.summary}</p>
                      <ul className="work-history__highlights">
                        {entry.highlights.map((highlight) => (
                          <li key={highlight}>{highlight}</li>
                        ))}
                      </ul>
                      <div className="work-history__venture">
                        <h3 className="work-history__venture-name">{entry.venture.organization}</h3>
                        <WorkPeriod period={entry.venture.period} />
                        <p>{entry.venture.role}</p>
                        <FactImpact fact={entry.venture.fact} impact={entry.venture.impact} />
                      </div>
                    </>
                  ) : (
                    <FactImpact fact={entry.fact} impact={entry.impact} left={entry.left} />
                  )}
                </div>
              </li>
            ))}
          </ol>
        </article>
      </main>
    </>
  )
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <WorkHistoryPage />
  </StrictMode>,
)
