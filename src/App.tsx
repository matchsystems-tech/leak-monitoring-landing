import {
  ArrowRight,
  ArrowUpRight,
  Bell,
  CheckCircle2,
  Eye,
  FileText,
  Globe,
  KeyRound,
  Lock,
  MessageSquareWarning,
  Moon,
  Send,
  ShieldAlert,
  ShieldCheck,
  Sun,
} from 'lucide-react';
import { useEffect, useState } from 'react';

import {
  applyColorScheme,
  type ColorSchemePreference,
  computeNextPreference,
  getStoredScheme,
  getSystemTheme,
  type ResolvedTheme,
  resolveTheme,
} from './theme';

const PORTAL_URL = 'https://watcher.matchsystems.tech';
const MAIN_SITE_URL = 'https://matchsystems.com';

type NotificationTabId = 'alerts' | 'weekly' | 'monthly' | 'portal';

function MatchSystemsMark({ className = 'h-8 w-8' }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="-8 -4 64 70"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <rect x="-8" y="-4" width="64" height="70" rx="16" fill="#0B192C" />
      <rect
        width="7.28272"
        height="16.6587"
        rx="3.64136"
        transform="matrix(0.704078 -0.710123 0.704078 0.710123 0 11.7412)"
        fill="#6FCBFB"
      />
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M21.7444 46.7358C19.0189 46.4859 16.531 45.4063 14.531 43.7495L2.55927 55.824C1.14333 57.2521 1.14333 59.5675 2.55928 60.9956C3.97522 62.4237 6.27093 62.4237 7.68687 60.9956L21.3287 47.2367C21.4844 47.0797 21.6229 46.9119 21.7444 46.7358Z"
        fill="#00B6F9"
      />
      <rect x="1.20654" y="7.78516" width="7.25152" height="54.8533" rx="3.62576" fill="#0097F6" />
      <ellipse cx="12.0876" cy="18.7602" rx="2.41717" ry="2.43793" fill="#60C0F2" />
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M45.8553 1.84256C44.4394 0.414458 42.1436 0.414459 40.7277 1.84256L23.959 18.7552H34.2142L45.8553 7.01418C47.2712 5.58608 47.2712 3.27067 45.8553 1.84256Z"
        fill="#0089E9"
      />
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M33.5452 46.8013L40.2704 53.5842C41.6864 55.0124 43.9821 55.0124 45.398 53.5842C46.814 52.1561 46.814 49.8407 45.398 48.4126L43.8004 46.8013H33.5452Z"
        fill="#0045A5"
      />
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M43.5093 0.475098C41.5069 0.475098 39.8835 2.0984 39.8835 4.10086V18.7641H47.1351V4.10086C47.1351 2.09841 45.5118 0.475098 43.5093 0.475098ZM47.1351 46.8002H39.8835V51.7027C39.8835 53.7051 41.5069 55.3284 43.5093 55.3284C45.5118 55.3284 47.1351 53.7051 47.1351 51.7027V46.8002Z"
        fill="#0065C4"
      />
    </svg>
  );
}

const CAPABILITIES = [
  {
    icon: Globe,
    title: 'Phishing & Lookalike Domains',
    desc: 'Monitors Certificate Transparency streams, typosquatting, and newly registered clones with headless browser DOM and visual inspection.',
  },
  {
    icon: MessageSquareWarning,
    title: 'Telegram Impersonation Radar',
    desc: 'Detects fake support agents, mirror channels, and scam bots using official resource whitelists to eliminate noise from legitimate team handles.',
  },
  {
    icon: KeyRound,
    title: 'Credential & Stealer Intelligence',
    desc: 'Tracks compromised employee and customer credentials without mislabeling clean corporate websites as infected infrastructure.',
  },
  {
    icon: Lock,
    title: 'Evidence Locker & Takedown Tracking',
    desc: 'Preserves screenshots and isolated HTML snapshots for registrar abuse reports and tracks resolution across active threat queues.',
  },
] as const;

const METRICS = [
  {
    value: 'Real-time',
    label: 'Certificate Transparency & domain lookalike pipeline',
  },
  {
    value: 'Multi-axis',
    label: 'Websites, Telegram entities, darknet feeds, and stealer logs',
  },
  {
    value: '< 1 min',
    label: 'Verified critical alert delivery to Telegram and email',
  },
  {
    value: 'Weekly + PDF',
    label: 'Monday 09:00 UTC digests and executive monthly PDF reports',
  },
] as const;

const NOTIFICATION_TABS: Record<
  NotificationTabId,
  {
    label: string;
    badge: string;
    title: string;
    summary: string;
    bullets: string[];
    previewTitle: string;
    previewLines: string[];
  }
> = {
  alerts: {
    label: 'Instant Alerts',
    badge: 'Real-time · Text',
    title: 'Immediate action when a real threat appears',
    summary:
      'Only confirmed threats trigger instant Telegram or email notifications, keeping your incident response team focused on live attacks instead of noisy raw feeds.',
    bullets: [
      'Delivered to your private Telegram chat, security team group, or email',
      'Includes masked indicator preview and one-click link to captured evidence',
      'Toggled anytime per channel from your client portal',
    ],
    previewTitle: 'Critical alert: Live phishing clone',
    previewLines: [
      'Company: Acme Digital Assets',
      'Indicator: acme-support-login[.]com',
      'Action: View captured screenshot & HTML evidence ->',
    ],
  },
  weekly: {
    label: 'Weekly Digest',
    badge: 'Mondays 09:00 UTC · Text',
    title: 'Concise 7-day posture snapshot every Monday',
    summary:
      'Every Monday at 09:00 UTC, subscribed chats receive a compact executive summary of newly discovered threats, open takedowns, and resolved cases.',
    bullets: [
      'Consistent 09:00 UTC Monday schedule across all connected client chats',
      'Separates new findings, active takedowns, and taken-offline resources',
      'Zero attachment bloat - instant scan directly in Telegram or email',
    ],
    previewTitle: 'Weekly Security Summary',
    previewLines: [
      'Acme Digital Assets · Monday 09:00 UTC',
      'New threats: 4  |  Active / In takedown: 2  |  Offline / Resolved: 7',
      'Top evidence links included directly in message',
    ],
  },
  monthly: {
    label: 'Monthly PDF',
    badge: 'Monthly / On Demand · PDF',
    title: 'Board-ready PDF analytics and SLA breakdown',
    summary:
      'Comprehensive monthly PDF reporting for leadership, compliance teams, and presales reviews - available on schedule or on demand via your web portal and Match Systems manager.',
    bullets: [
      'Executive overview of threats neutralized and average time-to-takedown',
      'Timeline trends, redacted credential exposures, and scam infrastructure notes',
      'Available monthly or anytime on request through your Match Systems manager',
    ],
    previewTitle: 'Monthly Brand Protection Report (PDF)',
    previewLines: [
      'Period summary · Mean takedown speed & channel breakdown',
      'Verified phishing & Telegram impersonation evidence log',
      'Exported cleanly for management and compliance audits',
    ],
  },
  portal: {
    label: 'Web Portal',
    badge: 'Self-Service Control',
    title: 'One-click setup without command-line friction',
    summary:
      'Sign in to manage official domains, trusted Telegram handles, team access, and notification routing without memorizing bot commands.',
    bullets: [
      '1-click group invite link binds @matchsystems_watcher_bot cleanly',
      'Independent toggles for alerts, weekly summaries, and email delivery',
      'Isolated artifact viewer for safe inspection of phishing clones',
    ],
    previewTitle: 'Notifications · watcher.matchsystems.tech',
    previewLines: [
      'Critical Alerts: Enabled   |   Weekly Digest: Enabled',
      'Connected Chats: Security SOC Group (Active)',
      'Bot Connect Link: One-click authorization via Telegram',
    ],
  },
};

export default function App() {
  const [schemePref, setSchemePref] = useState<ColorSchemePreference>(() => getStoredScheme());
  const [systemTheme, setSystemTheme] = useState<ResolvedTheme>(() => getSystemTheme());
  const [activeTab, setActiveTab] = useState<NotificationTabId>('alerts');

  const resolvedTheme = resolveTheme(schemePref, systemTheme);

  useEffect(() => {
    applyColorScheme(schemePref);
  }, [schemePref]);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const onSystemChange = () => setSystemTheme(mq.matches ? 'dark' : 'light');
    mq.addEventListener('change', onSystemChange);

    const onStorage = (e: StorageEvent) => {
      if (e.key === 'color-scheme') {
        setSchemePref(getStoredScheme());
      }
    };
    window.addEventListener('storage', onStorage);

    return () => {
      mq.removeEventListener('change', onSystemChange);
      window.removeEventListener('storage', onStorage);
    };
  }, []);

  const toggleTheme = () => {
    setSchemePref(computeNextPreference(resolvedTheme, systemTheme));
  };

  const tabData = NOTIFICATION_TABS[activeTab];

  return (
    <div className="watcher-backdrop min-h-dvh text-[var(--text-ink)]">
      <div aria-hidden="true" className="scroll-progress-bar" />

      <header className="sticky top-0 z-30 border-b border-[var(--border-hairline)] bg-[var(--bg-header)] backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1240px] items-center justify-between gap-3 px-4 sm:h-[72px] sm:px-8 lg:grid lg:grid-cols-[1fr_auto_1fr]">
          <a
            href="#top"
            className="inline-flex items-center gap-2.5 text-left lg:justify-self-start focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand)]"
          >
            <MatchSystemsMark className="h-9 w-9 shrink-0 rounded-xl shadow-sm" />
            <span className="flex items-center gap-2">
              <span className="text-sm font-bold tracking-tight text-[var(--text-ink)] sm:text-base">
                Match Systems
              </span>
              <span className="rounded-full border border-[var(--brand-badge-border)] bg-[var(--brand-badge-bg)] px-2 py-0.5 text-[11px] font-semibold tracking-wide text-[var(--brand-badge-text)] uppercase">
                Watcher
              </span>
            </span>
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden h-10 items-center gap-1 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-1 shadow-xs lg:flex lg:justify-self-center"
          >
            <a
              href="#capabilities"
              className="inline-flex h-8 items-center rounded-full px-3.5 text-[13.5px] font-semibold text-[var(--text-body)] transition-colors hover:bg-[var(--bg-subtle)] hover:text-[var(--text-ink)]"
            >
              Capabilities
            </a>
            <a
              href="#workflow"
              className="inline-flex h-8 items-center rounded-full px-3.5 text-[13.5px] font-semibold text-[var(--text-body)] transition-colors hover:bg-[var(--bg-subtle)] hover:text-[var(--text-ink)]"
            >
              Workflow
            </a>
            <a
              href="#alerts"
              className="inline-flex h-8 items-center rounded-full px-3.5 text-[13.5px] font-semibold text-[var(--text-body)] transition-colors hover:bg-[var(--bg-subtle)] hover:text-[var(--text-ink)]"
            >
              Alerts &amp; Reports
            </a>
            <a
              href={MAIN_SITE_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-8 items-center gap-1 rounded-full px-3.5 text-[13.5px] font-semibold text-[var(--text-body)] transition-colors hover:bg-[var(--bg-subtle)] hover:text-[var(--text-ink)]"
            >
              <span>Match Systems</span>
              <ArrowUpRight className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
            </a>
          </nav>

          <div className="flex items-center gap-2 lg:justify-self-end">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={resolvedTheme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
              title={resolvedTheme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--text-ink)] transition-colors hover:bg-[var(--bg-subtle-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand)] sm:h-10 sm:w-10"
            >
              {resolvedTheme === 'dark' ? (
                <Sun className="h-4 w-4 text-amber-400" aria-hidden="true" />
              ) : (
                <Moon className="h-4 w-4 text-[var(--text-body)]" aria-hidden="true" />
              )}
            </button>

            <a
              href={PORTAL_URL}
              className="inline-flex h-9 items-center gap-1.5 rounded-full bg-[var(--brand)] px-4 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-[var(--brand-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand)] sm:h-10 sm:px-5 sm:text-sm"
            >
              <span>Open Portal</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </header>

      <main id="top">
        {/* Hero */}
        <section className="mx-auto max-w-[1240px] px-4 pt-12 pb-14 sm:px-8 sm:pt-18 sm:pb-20">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[var(--brand-badge-border)] bg-[var(--brand-badge-bg)] px-3.5 py-1 text-xs font-semibold text-[var(--brand-badge-text)]">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              <span>24/7 External Brand, Domain &amp; Telegram Protection</span>
            </div>

            <h1 className="heading-balance text-3xl font-extrabold tracking-tight text-[var(--text-ink)] sm:text-5xl sm:leading-[1.1]">
              Stop phishing clones, fake support accounts, and leaked credentials early.
            </h1>

            <p className="copy-pretty mx-auto mt-5 max-w-2xl text-base text-[var(--text-body)] sm:text-lg">
              Match Systems Watcher continuously scans Certificate Transparency logs, lookalike
              domains, Telegram search, and stealer feeds - verifying real threats before they reach
              your customers.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <a
                href={PORTAL_URL}
                className="inline-flex h-11 items-center gap-2 rounded-full bg-[var(--brand)] px-6 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[var(--brand-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand)]"
              >
                <span>Sign In to Watcher Portal</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#alerts"
                className="inline-flex h-11 items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-6 text-sm font-semibold text-[var(--text-ink)] transition-colors hover:bg-[var(--bg-subtle)]"
              >
                <span>See Alerts &amp; Reports</span>
              </a>
            </div>
          </div>

          {/* Dual Studio Stage Preview */}
          <div className="watcher-pedestal mt-12 rounded-3xl border border-[var(--border-hairline)] p-4 sm:p-7">
            <div className="grid gap-5 lg:grid-cols-[1.25fr_0.95fr]">
              {/* Left: Incident Console Preview */}
              <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-5 shadow-xs">
                <div className="mb-4 flex items-center justify-between gap-2 border-b border-[var(--border-hairline)] pb-3">
                  <div className="flex items-center gap-2">
                    <span className="inline-block h-2.5 w-2.5 rounded-full bg-[var(--brand)]" />
                    <span className="text-xs font-bold tracking-wide text-[var(--text-ink)] uppercase">
                      Active Threat Queue
                    </span>
                  </div>
                  <span className="rounded-full bg-[var(--bg-subtle)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--text-muted)]">
                    Isolated Evidence Ready
                  </span>
                </div>

                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 py-3">
                    <div>
                      <div className="font-mono text-xs font-semibold text-[var(--text-ink)] sm:text-sm">
                        acme-wallet-connect[.]com
                      </div>
                      <div className="mt-0.5 text-xs text-[var(--text-muted)]">
                        Phishing Clone · Certificate Transparency + Screenshot
                      </div>
                    </div>
                    <span className="rounded-full border border-[var(--danger-border)] bg-[var(--danger-bg)] px-2.5 py-1 text-[11px] font-semibold text-[var(--danger-text)]">
                      Confirmed Threat
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 py-3">
                    <div>
                      <div className="font-mono text-xs font-semibold text-[var(--text-ink)] sm:text-sm">
                        @acme_support_helpbot
                      </div>
                      <div className="mt-0.5 text-xs text-[var(--text-muted)]">
                        Telegram Impersonation · Not in company whitelist
                      </div>
                    </div>
                    <span className="rounded-full border border-[var(--danger-border)] bg-[var(--danger-bg)] px-2.5 py-1 text-[11px] font-semibold text-[var(--danger-text)]">
                      Alert Dispatched
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 py-3">
                    <div>
                      <div className="font-mono text-xs font-semibold text-[var(--text-ink)] sm:text-sm">
                        Stealer Credentials Batch (#412)
                      </div>
                      <div className="mt-0.5 text-xs text-[var(--text-muted)]">
                        Exposed Credentials · Masked in portal for review
                      </div>
                    </div>
                    <span className="rounded-full border border-[var(--ok-border)] bg-[var(--ok-bg)] px-2.5 py-1 text-[11px] font-semibold text-[var(--ok-text)]">
                      Verified Clean Domain
                    </span>
                  </div>
                </div>
              </div>

              {/* Right: Telegram Bot Card Preview */}
              <div className="flex flex-col justify-between rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-5 shadow-xs">
                <div>
                  <div className="mb-4 flex items-center justify-between gap-2 border-b border-[var(--border-hairline)] pb-3">
                    <div className="flex items-center gap-2">
                      <Send className="h-4 w-4 text-[var(--brand)]" aria-hidden="true" />
                      <span className="text-xs font-bold tracking-wide text-[var(--text-ink)] uppercase">
                        Telegram Bot Feed
                      </span>
                    </div>
                    <span className="font-mono text-[11px] font-medium text-[var(--text-muted)]">
                      @matchsystems_watcher_bot
                    </span>
                  </div>

                  <div className="space-y-3">
                    <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3.5 text-xs">
                      <div className="font-bold text-[var(--text-ink)]">
                        Critical alert: Live phishing clone
                      </div>
                      <div className="mt-1 text-[var(--text-body)]">Acme Digital Assets</div>
                      <div className="mt-1 font-mono text-[var(--brand)]">
                        acme-wallet-connect[.]com
                      </div>
                      <div className="mt-2 font-semibold text-[var(--brand)]">
                        View incident &amp; screenshot -&gt;
                      </div>
                    </div>

                    <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3.5 text-xs">
                      <div className="font-bold text-[var(--text-ink)]">Weekly Security Summary</div>
                      <div className="mt-1 text-[var(--text-muted)]">Mondays · 09:00 UTC</div>
                      <div className="mt-1.5 text-[var(--text-body)]">
                        New: 4 · Active: 2 · Offline / Resolved: 7
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between gap-2 border-t border-[var(--border-hairline)] pt-3 text-xs text-[var(--text-muted)]">
                  <span>Instant setup via 1-click Telegram invite link</span>
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[var(--ok-text)]" aria-hidden="true" />
                </div>
              </div>
            </div>
          </div>

          {/* 4 Metric Strip */}
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {METRICS.map((m) => (
              <div
                key={m.value}
                className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-5 py-4"
              >
                <div className="tabular-nums text-xl font-extrabold tracking-tight text-[var(--text-ink)]">
                  {m.value}
                </div>
                <p className="mt-1 text-xs leading-relaxed text-[var(--text-body)]">{m.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Capabilities */}
        <section id="capabilities" className="mx-auto max-w-[1240px] px-4 py-12 sm:px-8 sm:py-16">
          <div className="max-w-2xl">
            <h2 className="heading-balance text-2xl font-extrabold tracking-tight text-[var(--text-ink)] sm:text-3xl">
              Full visibility across your external attack surface
            </h2>
            <p className="copy-pretty mt-3 text-sm text-[var(--text-body)] sm:text-base">
              Built for crypto platforms, payment providers, and high-trust digital brands that need
              actionable signal rather than unverified noise.
            </p>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {CAPABILITIES.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.title}
                  className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-6 transition-colors hover:border-[var(--border-strong)]"
                >
                  <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--brand-badge-border)] bg-[var(--brand-badge-bg)] text-[var(--brand)]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="text-base font-bold text-[var(--text-ink)]">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-body)]">{item.desc}</p>
                </article>
              );
            })}
          </div>
        </section>

        {/* Workflow */}
        <section id="workflow" className="mx-auto max-w-[1240px] px-4 py-12 sm:px-8 sm:py-16">
          <div className="rounded-3xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-6 sm:p-10">
            <h2 className="heading-balance text-2xl font-extrabold tracking-tight text-[var(--text-ink)] sm:text-3xl">
              How onboarding and monitoring work
            </h2>
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              <div>
                <div className="tabular-nums text-xs font-bold tracking-wider text-[var(--brand)] uppercase">
                  Step 01
                </div>
                <h3 className="mt-2 text-base font-bold text-[var(--text-ink)]">
                  Register Brand Footprint
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-body)]">
                  Define official domains, brand keywords, approved social channels, and trusted
                  Telegram handles so legitimate assets are cleanly excluded.
                </p>
              </div>
              <div>
                <div className="tabular-nums text-xs font-bold tracking-wider text-[var(--brand)] uppercase">
                  Step 02
                </div>
                <h3 className="mt-2 text-base font-bold text-[var(--text-ink)]">
                  Continuous Discovery &amp; Triage
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-body)]">
                  Automated crawlers inspect live lookalike sites, Telegram accounts, and leak feeds,
                  capturing evidence and scoring malice without spamming your team.
                </p>
              </div>
              <div>
                <div className="tabular-nums text-xs font-bold tracking-wider text-[var(--brand)] uppercase">
                  Step 03
                </div>
                <h3 className="mt-2 text-base font-bold text-[var(--text-ink)]">
                  Instant Alerts &amp; Reports
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-body)]">
                  Bind your SOC Telegram group or email in one click from the portal to receive
                  instant alerts, Monday digests, and monthly executive PDFs.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Interactive Alerts & Reports */}
        <section id="alerts" className="mx-auto max-w-[1240px] px-4 py-12 sm:px-8 sm:py-16">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <h2 className="heading-balance text-2xl font-extrabold tracking-tight text-[var(--text-ink)] sm:text-3xl">
                Alerts, digests, and self-service portal controls
              </h2>
              <p className="copy-pretty mt-3 text-sm text-[var(--text-body)] sm:text-base">
                Every team chooses exact notification channels, schedules, and report formats from a
                single dashboard.
              </p>
            </div>
          </div>

          <div
            role="tablist"
            aria-label="Notification modes"
            className="mt-7 inline-flex flex-wrap gap-1.5 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-1.5"
          >
            {(Object.keys(NOTIFICATION_TABS) as NotificationTabId[]).map((tabId) => {
              const selected = activeTab === tabId;
              return (
                <button
                  key={tabId}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveTab(tabId)}
                  className={`cursor-pointer rounded-xl px-4 py-2 text-sm font-semibold transition-colors ${
                    selected
                      ? 'bg-[var(--brand)] text-white shadow-xs'
                      : 'text-[var(--text-body)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-ink)]'
                  }`}
                >
                  {NOTIFICATION_TABS[tabId].label}
                </button>
              );
            })}
          </div>

          <div
            role="tabpanel"
            className="mt-5 grid gap-6 rounded-3xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-6 lg:grid-cols-[1.15fr_0.85fr] lg:p-8"
          >
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--brand-badge-border)] bg-[var(--brand-badge-bg)] px-3 py-1 text-xs font-semibold text-[var(--brand-badge-text)]">
                {activeTab === 'monthly' ? (
                  <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                ) : activeTab === 'portal' ? (
                  <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <Bell className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                <span>{tabData.badge}</span>
              </span>

              <h3 className="mt-4 text-xl font-bold text-[var(--text-ink)] sm:text-2xl">
                {tabData.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-body)] sm:text-base">
                {tabData.summary}
              </p>

              <ul className="mt-5 space-y-2.5 text-sm text-[var(--text-body)]">
                {tabData.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2.5">
                    <ShieldAlert
                      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--brand)]"
                      aria-hidden="true"
                    />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5">
              <div>
                <div className="text-xs font-bold tracking-wider text-[var(--text-muted)] uppercase">
                  Sample Output
                </div>
                <div className="mt-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-4">
                  <div className="text-sm font-bold text-[var(--text-ink)]">
                    {tabData.previewTitle}
                  </div>
                  <div className="mt-2 space-y-1.5 font-mono text-xs text-[var(--text-body)]">
                    {tabData.previewLines.map((line) => (
                      <div key={line}>{line}</div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href={PORTAL_URL}
                  className="inline-flex h-10 items-center gap-1.5 rounded-full bg-[var(--brand)] px-5 text-sm font-semibold text-white transition-colors hover:bg-[var(--brand-hover)]"
                >
                  <span>Go to Watcher Portal</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[var(--border-hairline)] bg-[var(--bg-elevated)]">
        <div className="mx-auto flex max-w-[1240px] flex-col gap-6 px-4 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <div className="flex items-start gap-3">
            <MatchSystemsMark className="h-9 w-9 shrink-0 rounded-xl" />
            <div>
              <div className="text-sm font-bold text-[var(--text-ink)]">
                Match Systems Watcher
              </div>
              <p className="mt-0.5 text-xs text-[var(--text-muted)]">
                MATCH SYSTEMS CYBERSECURITY L.L.C. · I Rise Tower, 12th Floor, Office 55, Barsha
                Heights, Dubai, UAE
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-xs font-semibold text-[var(--text-body)]">
            <a href={PORTAL_URL} className="transition-colors hover:text-[var(--brand)]">
              Watcher Portal
            </a>
            <a
              href={MAIN_SITE_URL}
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-[var(--brand)]"
            >
              matchsystems.com
            </a>
            <a href="mailto:info@matchsystems.com" className="transition-colors hover:text-[var(--brand)]">
              info@matchsystems.com
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
