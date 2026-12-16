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
      viewBox="14 -5 50 50"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <rect x="14" y="-5" width="50" height="50" rx="12" fill="#0B192C" />
      <path d="M44.9222 29.6603C44.9626 29.7084 45.0054 29.7551 45.0506 29.8004L49.6077 34.3575C50.4444 35.1941 51.8009 35.1941 52.6375 34.3575C53.4742 33.5208 53.4742 32.1643 52.6375 31.3277L50.9701 29.6603H44.9222Z" fill="#0045A5" />
      <path d="M33.5303 27.8877L25.3611 36.0568C24.5245 36.8935 24.5245 38.25 25.3611 39.0866C26.1978 39.9233 27.5543 39.9233 28.3909 39.0866L37.9058 29.5717C36.2788 29.4071 34.7807 28.8062 33.5303 27.8877Z" fill="#00B5F8" />
      <path d="M25.3644 8.71275C24.5278 7.87609 24.5278 6.5196 25.3645 5.68294C26.2011 4.84629 27.5576 4.84629 28.3943 5.68294L32.7888 10.0775C33.6255 10.9142 33.6255 12.2707 32.7888 13.1073C31.9522 13.944 30.5957 13.944 29.759 13.1073L25.3644 8.71275Z" fill="#6FCAFB" />
      <path d="M24.7285 7.18934C24.7285 6.00613 25.6877 5.04695 26.8709 5.04695C28.0541 5.04695 29.0133 6.00613 29.0133 7.18935V37.5769C29.0133 38.7601 28.0541 39.7193 26.8709 39.7193C25.6877 39.7193 24.7285 38.7601 24.7285 37.5769V7.18934Z" fill="#0097F6" />
      <path d="M52.6361 0.916303C51.7995 0.0796458 50.443 0.0796471 49.6063 0.916304L38.7534 11.7693H44.813L52.6361 3.94611C53.4728 3.10945 53.4728 1.75296 52.6361 0.916303Z" fill="#0089E9" />
      <path d="M48.9802 29.6542V32.8426C48.9802 34.0258 49.9394 34.985 51.1226 34.985C52.3058 34.985 53.265 34.0258 53.265 32.8426V29.6542H48.9802Z" fill="#0065C3" />
      <path d="M51.1288 0.28125C49.9456 0.28125 48.9864 1.24043 48.9864 2.42364V11.7693H53.2712V2.42365C53.2712 1.24043 52.312 0.28125 51.1288 0.28125Z" fill="#0064C4" />
      <path d="M52.5032 17.052L51.9228 18.9485C50.8654 18.596 49.7946 18.4198 48.7103 18.4198C47.9901 18.4198 47.6299 18.5807 47.6299 18.9025C47.6299 19.0903 47.7315 19.2224 47.9345 19.2991C48.1376 19.3719 48.5533 19.4676 49.1816 19.5864C49.4498 19.6324 49.6624 19.6669 49.8195 19.6898C50.1183 19.7511 50.3673 19.8048 50.5666 19.8508C50.7658 19.8929 50.9861 19.9523 51.2274 20.0289C51.4726 20.1017 51.6757 20.1802 51.8366 20.2645C51.9975 20.345 52.1603 20.4484 52.3251 20.5749C52.4898 20.6975 52.6182 20.8354 52.7101 20.9886C52.8059 21.1419 52.8806 21.3239 52.9343 21.5346C52.9917 21.7415 53.0205 21.9733 53.0205 22.2299C53.0205 23.1073 52.6948 23.795 52.0435 24.2931C51.3922 24.7873 50.4382 25.0344 49.1816 25.0344C48.3425 25.0344 47.5073 24.9214 46.6759 24.6953C45.8446 24.4655 45.1492 24.1226 44.5898 23.6667L45.5668 21.9483C46.0917 22.2855 46.674 22.5479 47.3138 22.7357C47.9537 22.9196 48.5686 23.0115 49.1586 23.0115C50.0513 23.0115 50.4976 22.8219 50.4976 22.4426C50.4976 22.366 50.4823 22.2989 50.4516 22.2414C50.421 22.1801 50.3654 22.1265 50.285 22.0805C50.2083 22.0346 50.1317 21.9982 50.0551 21.9713C49.9823 21.9407 49.8731 21.912 49.7275 21.8851C49.5819 21.8583 49.4536 21.8353 49.3425 21.8162C49.2352 21.797 49.082 21.774 48.8827 21.7472C48.6835 21.7166 48.5207 21.6897 48.3943 21.6668C47.8464 21.571 47.3847 21.4656 47.0093 21.3507C46.6376 21.2319 46.2986 21.0748 45.9921 20.8794C45.6856 20.684 45.4595 20.4312 45.3139 20.1209C45.1684 19.8105 45.0956 19.4389 45.0956 19.006C45.0956 17.2474 46.3445 16.3701 48.8425 16.3739C49.5973 16.3739 50.3022 16.4429 50.9573 16.5808C51.6125 16.7149 52.1278 16.872 52.5032 17.052Z" fill="#FFFFFF" stroke="#0B192C" stroke-width="2.4" stroke-linejoin="round" paint-order="stroke fill" />
      <path d="M42.5223 16.5837V24.8246H40.1202V20.6812L40.2121 19.7847H40.1431L40.0742 19.8824L38.0226 22.9914H36.4249L34.3503 19.8824L34.2929 19.7847H34.2239L34.3044 20.6812V24.8246H31.9022V16.5837H34.6434L37.1088 20.3651L37.1778 20.5547H37.2467L37.3157 20.3651L39.7639 16.5837H42.5223Z" fill="#FFFFFF" stroke="#0B192C" stroke-width="2.4" stroke-linejoin="round" paint-order="stroke fill" />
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

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2 lg:justify-self-end">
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
              className="inline-flex h-9 items-center gap-1.5 rounded-full bg-[var(--brand)] px-3.5 text-xs font-semibold whitespace-nowrap text-white shadow-xs transition-colors hover:bg-[var(--brand-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand)] sm:h-10 sm:px-5 sm:text-sm"
            >
              <span>Open Portal</span>
              <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>
      </header>

      <main id="top" className="overflow-x-clip">
        {/* Hero */}
        <section className="mx-auto max-w-[1240px] px-4 pt-10 pb-12 sm:px-8 sm:pt-18 sm:pb-20">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-5 inline-flex max-w-full flex-wrap items-center justify-center gap-1.5 rounded-full border border-[var(--brand-badge-border)] bg-[var(--brand-badge-bg)] px-3 py-1 text-center text-[11px] font-semibold text-[var(--brand-badge-text)] sm:gap-2 sm:px-3.5 sm:text-xs">
              <ShieldCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>24/7 External Brand, Domain &amp; Telegram Protection</span>
            </div>

            <h1 className="heading-balance text-[28px] leading-[1.15] font-extrabold tracking-tight text-[var(--text-ink)] sm:text-5xl sm:leading-[1.1]">
              Stop phishing clones, fake support accounts, and leaked credentials early.
            </h1>

            <p className="copy-pretty mx-auto mt-5 max-w-2xl text-sm text-[var(--text-body)] sm:text-lg">
              Match Systems Watcher continuously scans Certificate Transparency logs, lookalike
              domains, Telegram search, and stealer feeds - verifying real threats before they reach
              your customers.
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3 sm:mt-8">
              <a
                href={PORTAL_URL}
                className="inline-flex h-11 items-center gap-2 rounded-full bg-[var(--brand)] px-5 text-sm font-semibold whitespace-nowrap text-white shadow-sm transition-colors hover:bg-[var(--brand-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand)] sm:px-6"
              >
                <span>Sign In to Watcher Portal</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
              <a
                href="#alerts"
                className="inline-flex h-11 items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-5 text-sm font-semibold whitespace-nowrap text-[var(--text-ink)] transition-colors hover:bg-[var(--bg-subtle)] sm:px-6"
              >
                <span>See Alerts &amp; Reports</span>
              </a>
            </div>
          </div>

          {/* Dual Studio Stage Preview */}
          <div className="watcher-pedestal mt-10 rounded-3xl border border-[var(--border-hairline)] p-3.5 sm:mt-12 sm:p-7">
            <div className="grid gap-5 lg:grid-cols-[1.25fr_0.95fr]">
              {/* Left: Incident Console Preview */}
              <div className="min-w-0 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-4 shadow-xs sm:p-5">
                <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-hairline)] pb-3">
                  <div className="flex items-center gap-2">
                    <span className="inline-block h-2.5 w-2.5 shrink-0 rounded-full bg-[var(--brand)]" />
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
                    <div className="min-w-0">
                      <div className="break-all font-mono text-xs font-semibold text-[var(--text-ink)] sm:text-sm">
                        acme-wallet-connect[.]com
                      </div>
                      <div className="mt-0.5 text-xs text-[var(--text-muted)]">
                        Phishing Clone · Certificate Transparency + Screenshot
                      </div>
                    </div>
                    <span className="shrink-0 rounded-full border border-[var(--danger-border)] bg-[var(--danger-bg)] px-2.5 py-1 text-[11px] font-semibold text-[var(--danger-text)]">
                      Confirmed Threat
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 py-3">
                    <div className="min-w-0">
                      <div className="break-all font-mono text-xs font-semibold text-[var(--text-ink)] sm:text-sm">
                        @acme_support_helpbot
                      </div>
                      <div className="mt-0.5 text-xs text-[var(--text-muted)]">
                        Telegram Impersonation · Not in company whitelist
                      </div>
                    </div>
                    <span className="shrink-0 rounded-full border border-[var(--danger-border)] bg-[var(--danger-bg)] px-2.5 py-1 text-[11px] font-semibold text-[var(--danger-text)]">
                      Alert Dispatched
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 py-3">
                    <div className="min-w-0">
                      <div className="font-mono text-xs font-semibold text-[var(--text-ink)] sm:text-sm">
                        Stealer Credentials Batch (#412)
                      </div>
                      <div className="mt-0.5 text-xs text-[var(--text-muted)]">
                        Exposed Credentials · Masked in portal for review
                      </div>
                    </div>
                    <span className="shrink-0 rounded-full border border-[var(--ok-border)] bg-[var(--ok-bg)] px-2.5 py-1 text-[11px] font-semibold text-[var(--ok-text)]">
                      Verified Clean Domain
                    </span>
                  </div>
                </div>
              </div>

              {/* Right: Telegram Bot Card Preview */}
              <div className="flex min-w-0 flex-col justify-between rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-4 shadow-xs sm:p-5">
                <div>
                  <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-hairline)] pb-3">
                    <div className="flex items-center gap-2">
                      <Send className="h-4 w-4 shrink-0 text-[var(--brand)]" aria-hidden="true" />
                      <span className="text-xs font-bold tracking-wide text-[var(--text-ink)] uppercase">
                        Telegram Bot Feed
                      </span>
                    </div>
                    <span className="break-all font-mono text-[11px] font-medium text-[var(--text-muted)]">
                      @matchsystems_watcher_bot
                    </span>
                  </div>

                  <div className="space-y-3">
                    <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3.5 text-xs">
                      <div className="font-bold text-[var(--text-ink)]">
                        Critical alert: Live phishing clone
                      </div>
                      <div className="mt-1 text-[var(--text-body)]">Acme Digital Assets</div>
                      <div className="mt-1 break-all font-mono text-[var(--brand)]">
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
            <div className="min-w-0">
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

            <div className="flex min-w-0 flex-col justify-between rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5">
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
