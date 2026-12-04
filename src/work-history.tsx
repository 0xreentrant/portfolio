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

type Engagement = {
  name: string
  period: Period
  fact: string
  impact: string
}

type WorkEntry = {
  id: string
  period: Period
  role: string
  organization: string
  fact: string
  impact: string
  engagements?: Engagement[]
}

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
    period: { start: '2017-04', startLabel: 'Apr 2017', end: '2018-06', endLabel: 'Jun 2018' },
    role: 'Founder',
    organization: 'Adeptry',
    fact: 'Founded a software agency and delivered tailored client solutions.',
    impact: 'Delivered a multimedia-embeddable PDF editor for UNYP and an MVP for What the Fashion in India within three months.',
  },
  {
    id: 'canvs-ai',
    period: { start: '2018-11', startLabel: 'Nov 2018', end: '2020-04', endLabel: 'Apr 2020' },
    role: 'Lead Frontend Developer',
    organization: 'Canvs AI',
    fact: 'Moved into the Lead Engineer role within six months, overseeing a team working on frontend and REST API design.',
    impact: 'Stabilized the product, improving user experience and system reliability.',
  },
  {
    id: 'haxal',
    period: { start: '2020-08', startLabel: 'Aug 2020', end: '2025-05', endLabel: 'May 2025' },
    role: 'Founder, Full Stack Engineer, Security Researcher',
    organization: 'Haxal LTD',
    fact: 'Founded a boutique agency, working across full-stack engineering and software security for Code4rena, Lumena Labs, 3xcalibur, ZetaChain, and zkSync.',
    impact: 'Delivered features for a $2.5M SIBR contract and security audits that identified and mitigated over 100 vulnerabilities.',
    engagements: [
      {
        name: 'Lumena Labs',
        period: { start: '2020-08', startLabel: 'Aug 2020', end: '2021-09', endLabel: 'Sep 2021' },
        fact: 'Built a UI service layer for hardware sensors and a biological data model, and delivered features for a $2.5M SIBR contract.',
        impact: 'Increased query speed by 30% and reduced deployment time by 90%, contributing to full contract payment.',
      },
      {
        name: '3xcalibur',
        period: {
          start: '2022-02',
          startLabel: 'Feb 2022',
          end: '2022-12',
          endLabel: 'Dec 2022',
        },
        fact: 'Coordinated product, engineering, and stakeholder delivery through the launch of a crypto asset exchange.',
        impact: 'The exchange received $4.5M in launch deposits. The company ran out of runway during the sector collapse.',
      },
      {
        name: 'Security auditing',
        period: { start: '2022-12', startLabel: 'Dec 2022', end: '2025-05', endLabel: 'May 2025' },
        fact: 'Audited currency and data flows across Solidity, Rust, and Go codebases, plus gRPC APIs.',
        impact: 'Identified and helped mitigate over 100 vulnerabilities in financial applications.',
      },
    ],
  },
  {
    id: 'dataannotation',
    period: {
      start: '2025-01',
      startLabel: 'Jan 2025',
      endLabel: 'Present',
      note: 'Concurrent role',
    },
    role: 'Independent Contractor',
    organization: 'DataAnnotation',
    fact: 'Rated AI response accuracy and evaluated inference capabilities across frontier models.',
    impact: 'Worked with stakeholders to define dimensions for evaluating model performance.',
  },
  {
    id: 'aitv',
    period: {
      start: '2025-02',
      startLabel: 'Feb 2025',
      end: '2026-03',
      endLabel: 'Mar 2026',
      note: 'Overlaps Haxal and DataAnnotation',
    },
    role: 'Senior Full Stack Engineer',
    organization: 'AITV (Agentcoin)',
    fact: 'Built full-stack code and backend infrastructure for a streaming platform powered by AI agents.',
    impact: 'Resolved network failures within four weeks and improved distributed-system reliability within three months. The platform had over $4M in tokens sold and value staked. The company ran out of runway during the sector collapse.',
  },
  {
    id: 'iknowai',
    period: { start: '2026-04', startLabel: 'Apr 2026', endLabel: 'Present' },
    role: 'Founder, Adoption Program and Readiness Platform',
    organization: 'iknowai.co',
    fact: 'Built a self-serve AI readiness assessment within three months, improving report delivery and guiding clients through targeted implementation paths.',
    impact: 'Ran 1,000+ discovery-first outreach touches over eight weeks with about a 5% reply rate, and led executive working sessions on practical AI adoption.',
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

function WorkHistoryPage() {
  return (
    <>
      <SiteHeader page="work-history" />
      <main className="rail section work-history" id="main">
        <article className="work-history__article" aria-labelledby="work-history-title">
          <header className="work-history__intro">
            <h1 className="article-index-title" id="work-history-title">Work History</h1>
            <p className="article-index-lede">
              A chronological view of my engineering, security, and AI work, including the scope and outcomes of each role.
            </p>
            <p className="work-history__context">
              3xcalibur and AITV (Agentcoin) ran out of runway during a severe sector downturn. The entries below separate those company outcomes from the work delivered.
            </p>
          </header>

          <ol
            className="work-history__timeline"
            aria-label="Work history in chronological order"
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
                  <p><span className="work-history__label">Fact</span> {entry.fact}</p>
                  <p><span className="work-history__label">Impact</span> {entry.impact}</p>
                  {entry.engagements ? (
                    <ol
                      className="work-history__engagements"
                      aria-label="Dated Haxal engagements"
                      role="list"
                    >
                      {entry.engagements.map((engagement) => (
                        <li className="work-history__engagement" key={engagement.name}>
                          <WorkPeriod period={engagement.period} />
                          <div className="work-history__content">
                            <h3 className="work-history__role">{engagement.name}</h3>
                            <p><span className="work-history__label">Fact</span> {engagement.fact}</p>
                            <p><span className="work-history__label">Impact</span> {engagement.impact}</p>
                          </div>
                        </li>
                      ))}
                    </ol>
                  ) : null}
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
