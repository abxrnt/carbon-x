import { FAQ } from "@/components/faq";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import {
  faqs,
  features,
  impactSignals,
  metrics,
  navItems,
  rewardPartners,
  roles,
  roadmap,
  serveGroups,
  steps,
} from "@/lib/site-content";

function BrandMark() {
  return (
    <span className="brand-mark" aria-hidden="true">
      <svg viewBox="0 0 32 32" fill="none">
        <path
          d="M24.6 9.4c0 8.4-6.8 15.2-15.2 15.2-1.7 0-3.3-.3-4.8-.8 1.8-6.9 7.4-12.2 14.4-13.5-.8 2.1-2.3 4-4.2 5.3 3.7-.4 7-2.4 9.2-5.6.4-.2.6-.4.6-.6Z"
          className="brand-stroke"
        />
        <path
          d="M13.7 7.2c6.1 0 11 4.9 11 11 0 1.7-.4 3.4-1.1 4.8-2.8-2.8-4.4-6.6-4.4-10.7 0-1.2.1-2.3.4-3.4-2.2.1-4.3.8-6.1 2 .9-2 2.5-3.7 4.6-4.8-.8-.6-2.5-.9-4.4-.9Z"
          className="brand-fill"
        />
      </svg>
    </span>
  );
}

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M7 17 17 7M17 7h-8m8 0v8"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function Home() {
  return (
    <div className="page-shell">
      <div className="page-backdrop" aria-hidden="true" />
      <SiteHeader navItems={navItems} />

      <main>
        <section className="hero-section" id="top">
          <div className="container hero-grid">
            <Reveal className="hero-copy" y={36}>
              <div className="eyebrow">
                <BrandMark />
                Gamified climate action for India
              </div>

              <h1>
                Make every sustainable action count and make it worth
                something.
              </h1>

              <p className="hero-text">
                Carbon-X helps people reduce their carbon footprint through
                everyday behavior. Users log verified low-carbon actions, earn
                X-Coins, move up a public leaderboard, and unlock rewards that
                make sustainability financially viable.
              </p>

              <div className="hero-actions">
                <a href="#beta" className="button button-primary">
                  Join the beta
                  <ArrowIcon />
                </a>
                <a href="#platform" className="button button-secondary">
                  Explore the platform
                </a>
              </div>

              <div className="hero-trust-row">
                {impactSignals.map((signal) => (
                  <div key={signal.title} className="trust-pill">
                    <span className="trust-pill-icon">{signal.icon}</span>
                    <div>
                      <strong>{signal.title}</strong>
                      <span>{signal.copy}</span>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal className="hero-visual" x={36}>
              <div className="orbit orbit-a" />
              <div className="orbit orbit-b" />
              <div className="hero-stage">
                <div className="hero-stage-panel glass-card">
                  <div className="stage-topline">
                    <span>Beta launch roadmap</span>
                    <span>Mid 2026</span>
                  </div>

                  <div className="device-frame">
                    <div className="device-notch" />
                    <div className="device-screen">
                      <div className="device-header">
                        <span>Hello, Arman</span>
                        <small>Track your carbon impact</small>
                      </div>

                      <div className="device-grid">
                        <div className="device-card">
                          <span>Transport</span>
                          <strong>12 actions</strong>
                        </div>
                        <div className="device-card">
                          <span>Energy</span>
                          <strong>8 actions</strong>
                        </div>
                        <div className="device-card">
                          <span>Waste</span>
                          <strong>5 actions</strong>
                        </div>
                      </div>

                      <div className="coin-card">
                        <div>
                          <span>X-Coin balance</span>
                          <strong>3,250</strong>
                        </div>
                        <p>Earn more by logging verified sustainable habits.</p>
                      </div>

                      <div className="chart-card">
                        <div className="chart-head">
                          <strong>Carbon reduction</strong>
                          <span>This month</span>
                        </div>
                        <div className="chart-bars" aria-hidden="true">
                          <span style={{ height: "28%" }} />
                          <span style={{ height: "45%" }} />
                          <span style={{ height: "62%" }} />
                          <span style={{ height: "81%" }} />
                          <span style={{ height: "72%" }} />
                          <span style={{ height: "92%" }} />
                        </div>
                        <div className="chart-foot">
                          <span>24 kg CO2e saved</span>
                          <strong>67% to goal</strong>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="floating-panel panel-left">
                    <span>Leaderboard rank</span>
                    <strong>#18</strong>
                    <small>Top 6% this week</small>
                  </div>

                  <div className="floating-panel panel-right">
                    <span>Cash incentive trigger</span>
                    <strong>1 ton CO2e</strong>
                    <small>Wallet payout when verified</small>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="metrics-section">
          <div className="container metrics-grid">
            {metrics.map((metric, index) => (
              <Reveal
                className="metric-card glass-card"
                key={metric.label}
                delay={index * 0.08}
                y={24}
              >
                <span>{metric.label}</span>
                <strong>{metric.value}</strong>
                <p>{metric.copy}</p>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="section-shell" id="features">
          <div className="container">
            <SectionHeading
              align="left"
              eyebrow="Why Carbon-X"
              title="Behavior change designed for people who would not act without incentives."
              description="Carbon-X turns climate responsibility into a daily product loop: track actions, quantify reduction, earn rewards, and stay engaged through visible progress."
            />

            <div className="feature-grid">
              {features.map((feature, index) => (
                <Reveal
                  key={feature.title}
                  className={`feature-card feature-accent-${(index % 4) + 1}`}
                  delay={index * 0.06}
                  y={24}
                >
                  <div className="feature-icon">{feature.icon}</div>
                  <h3>{feature.title}</h3>
                  <p>{feature.copy}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="section-shell muted-surface" id="how-it-works">
          <div className="container">
            <SectionHeading
              eyebrow="How it works"
              title="A clear incentive loop from action to impact to reward."
              description="The platform is structured to make climate-positive choices easy to log, visible to others, and valuable to the user."
            />

            <div className="timeline-grid">
              {steps.map((step, index) => (
                <Reveal
                  key={step.step}
                  className="timeline-card"
                  delay={index * 0.08}
                  y={26}
                >
                  <div className="timeline-index">{step.step}</div>
                  <h3>{step.title}</h3>
                  <p>{step.copy}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="section-shell" id="platform">
          <div className="container showcase-grid">
            <Reveal className="showcase-copy" y={28}>
              <SectionHeading
                align="left"
                eyebrow="Platform experience"
                title="A product that feels like progress, not a lecture."
                description="The experience blends app-style feedback, localized carbon calculations, streaks, rank movement, and reward visibility so users see a reason to return."
              />

              <div className="stacked-list">
                <div className="stack-card">
                  <span>Activity logging</span>
                  <p>
                    Predefined sustainable actions with India-specific use cases
                    and localized emission factors.
                  </p>
                </div>
                <div className="stack-card">
                  <span>Progress tracking</span>
                  <p>
                    Weekly goals, streaks, challenge cycles, and leaderboard
                    movement that reinforce habit formation.
                  </p>
                </div>
                <div className="stack-card">
                  <span>Reward engine</span>
                  <p>
                    X-Coins convert user effort into brand rewards now, with
                    wallet or bank incentives planned for verified ton-level
                    reduction.
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal className="showcase-panels" x={28}>
              <div className="dashboard-panel glass-card">
                <div className="dashboard-topline">
                  <span>Member dashboard</span>
                  <strong>Live behavior signal layer</strong>
                </div>

                <div className="dashboard-score">
                  <span>Impact score</span>
                  <strong>842</strong>
                  <small>+14% vs last month</small>
                </div>

                <div className="dashboard-progress">
                  <div>
                    <span>Monthly reduction goal</span>
                    <strong>74%</strong>
                  </div>
                  <div className="progress-track" aria-hidden="true">
                    <span />
                  </div>
                </div>

                <div className="dashboard-columns">
                  <div className="mini-panel">
                    <span>Current streak</span>
                    <strong>11 days</strong>
                    <small>Habit loop active</small>
                  </div>
                  <div className="mini-panel">
                    <span>Rewards unlocked</span>
                    <strong>06</strong>
                    <small>Brands available</small>
                  </div>
                </div>
              </div>

              <div className="leaderboard-card glass-card">
                <div className="dashboard-topline">
                  <span>Leaderboard snapshot</span>
                  <strong>Community visibility</strong>
                </div>

                <div className="leaderboard-list">
                  {[
                    ["Aarav", "91 kg CO2e"],
                    ["Nisha", "84 kg CO2e"],
                    ["Arman", "76 kg CO2e"],
                    ["Ritika", "73 kg CO2e"],
                  ].map(([name, score], index) => (
                    <div key={name} className="leaderboard-row">
                      <div>
                        <strong>0{index + 1}</strong>
                        <span>{name}</span>
                      </div>
                      <small>{score}</small>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="section-shell tinted-surface" id="rewards">
          <div className="container">
            <SectionHeading
              eyebrow="Rewards ecosystem"
              title="Reward catalog designed to make climate action tangible."
              description="Gift vouchers and brand incentives provide an immediate payoff, while the roadmap extends toward verified direct-value payouts for larger reductions."
            />

            <div className="reward-grid">
              {rewardPartners.map((partner, index) => (
                <Reveal
                  key={partner.name}
                  className="reward-card"
                  delay={index * 0.05}
                  y={24}
                >
                  <div
                    className="reward-icon"
                    style={{ background: partner.tone }}
                    aria-hidden="true"
                  >
                    {partner.mark}
                  </div>
                  <h3>{partner.name}</h3>
                  <p>{partner.copy}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="section-shell" id="audience">
          <div className="container split-section">
            <Reveal className="split-panel" y={26}>
              <SectionHeading
                align="left"
                eyebrow="Who we serve"
                title="Built for users, communities, and partners who want measurable impact."
                description="Carbon-X is designed to work as a consumer habit product first, while creating long-term value for campuses, climate programs, and brand partnerships."
              />

              <div className="serve-grid">
                {serveGroups.map((group, index) => (
                  <div key={group.title} className="serve-card">
                    <span>0{index + 1}</span>
                    <h3>{group.title}</h3>
                    <p>{group.copy}</p>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal className="split-panel roadmap-panel" x={28}>
              <div className="roadmap-shell glass-card">
                <div className="dashboard-topline">
                  <span>Execution roadmap</span>
                  <strong>From beta data to verified payouts</strong>
                </div>

                <div className="roadmap-list">
                  {roadmap.map((item) => (
                    <div key={item.phase} className="roadmap-row">
                      <div className="roadmap-phase">{item.phase}</div>
                      <div>
                        <h3>{item.title}</h3>
                        <p>{item.copy}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="section-shell muted-surface" id="beta">
          <div className="container beta-shell">
            <Reveal className="beta-copy" y={28}>
              <SectionHeading
                align="left"
                eyebrow="Beta and contributor call"
                title="The MVP is live in beta and built to gather real user behavior data."
                description="Carbon-X is already in phase-one testing because investor conversations need validated engagement signals, not just mockups. We are also open to mission-aligned contributors who want to help build the platform."
              />

              <div className="beta-notes">
                <div className="beta-note">
                  <strong>Current focus</strong>
                  <p>
                    Real usage data, retention patterns, activity logging depth,
                    and incentive response.
                  </p>
                </div>
                <div className="beta-note">
                  <strong>Compensation model</strong>
                  <p>
                    Early contributors are considered on an incentive-based
                    structure instead of fixed monthly compensation.
                  </p>
                </div>
              </div>

              <div className="hero-actions">
                <a href="mailto:hello@carbon-x.com" className="button button-primary">
                  Request beta access
                  <ArrowIcon />
                </a>
                <a href="#roles" className="button button-secondary">
                  View open roles
                </a>
              </div>
            </Reveal>

            <Reveal className="roles-shell" x={26}>
              <div className="roles-grid" id="roles">
                {roles.map((role) => (
                  <div key={role.title} className="role-card glass-card">
                    <span>{role.type}</span>
                    <h3>{role.title}</h3>
                    <p>{role.copy}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        <section className="section-shell">
          <div className="container faq-shell">
            <SectionHeading
              eyebrow="FAQ"
              title="Questions investors, users, and contributors are likely to ask."
              description="The site is positioned to explain what Carbon-X does now, what is planned next, and how the economics of participation work."
            />

            <FAQ items={faqs} />
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
