export type Lang = 'en' | 'ru';

export const LANG_LABELS: Record<Lang, string> = {
  en: 'English',
  ru: 'Russian',
};

export const LANG_ORDER: readonly Lang[] = ['en', 'ru'];

export type NotificationTabId = 'alerts' | 'weekly' | 'monthly' | 'portal';

const LANG_KEY = 'watcher-lang';

export function getStoredLang(): Lang | null {
  if (typeof window === 'undefined') return null;
  try {
    const val = window.localStorage.getItem(LANG_KEY);
    if (val === 'en' || val === 'ru') return val;
  } catch {
    // Ignore storage errors
  }
  return null;
}

export function saveStoredLang(lang: Lang): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(LANG_KEY, lang);
  } catch {
    // Ignore storage errors
  }
}

export function detectBrowserLang(): Lang | null {
  if (typeof window === 'undefined') return null;
  const langs = window.navigator.languages?.length
    ? window.navigator.languages
    : [window.navigator.language];
  for (const item of langs) {
    const lower = item?.toLowerCase() ?? '';
    if (lower.startsWith('ru')) return 'ru';
    if (lower.startsWith('en')) return 'en';
  }
  return null;
}

export function resolveInitialLang(): Lang {
  return getStoredLang() ?? detectBrowserLang() ?? 'en';
}

export interface LandingCopy {
  docTitle: string;
  navAriaLabel: string;
  langGroupAriaLabel: string;
  nav: {
    capabilities: string;
    workflow: string;
    alerts: string;
    brandSite: string;
  };
  themeLabel: (resolved: 'light' | 'dark') => string;
  headerCtaDesktop: string;
  headerCtaMobile: string;
  hero: {
    badge: string;
    title: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
  };
  preview: {
    queueTitle: string;
    queueBadge: string;
    rows: readonly {
      indicator: string;
      meta: string;
      status: string;
      tone: 'danger' | 'ok';
    }[];
    botFeedTitle: string;
    criticalTitle: string;
    criticalOrg: string;
    criticalIndicator: string;
    criticalLink: string;
    weeklyTitle: string;
    weeklySchedule: string;
    weeklyStats: string;
    footerNote: string;
  };
  metrics: readonly {
    value: string;
    label: string;
  }[];
  capabilitiesSection: {
    title: string;
    subtitle: string;
    items: readonly {
      id: 'domains' | 'telegram' | 'credentials' | 'takedown';
      title: string;
      desc: string;
    }[];
  };
  advantageSection: {
    badge: string;
    title: string;
    subtitle: string;
    tiers: readonly {
      tag: string;
      title: string;
      desc: string;
      highlighted?: boolean;
    }[];
    stages: readonly {
      step: string;
      title: string;
      desc: string;
    }[];
  };
  workflowSection: {
    title: string;
    steps: readonly {
      step: string;
      title: string;
      desc: string;
    }[];
  };
  alertsSection: {
    title: string;
    subtitle: string;
    tabListAriaLabel: string;
    sampleOutput: string;
    cta: string;
    tabs: Record<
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
    >;
  };
  footer: {
    productName: string;
    legalLine: string;
    portalLink: string;
  };
}

export const COPY: Record<Lang, LandingCopy> = {
  en: {
    docTitle: 'MatchSystems Watcher - External Brand Protection & Threat Intelligence',
    navAriaLabel: 'Primary navigation',
    langGroupAriaLabel: 'Interface language',
    nav: {
      capabilities: 'Capabilities',
      workflow: 'How It Works',
      alerts: 'Alerts & Reports',
      brandSite: 'MatchSystems',
    },
    themeLabel: (resolved) =>
      resolved === 'dark' ? 'Switch to light theme' : 'Switch to dark theme',
    headerCtaDesktop: 'Open Portal',
    headerCtaMobile: 'Portal',
    hero: {
      badge: '24/7 External Brand, Domain & Telegram Protection',
      title: 'Stop phishing clones, fake support accounts, and leaked credentials early.',
      subtitle:
        'MatchSystems Watcher continuously scans Certificate Transparency logs, lookalike domains, Telegram search, and stealer feeds - verifying real threats before they reach your customers.',
      primaryCta: 'Sign In to Watcher Portal',
      secondaryCta: 'See Alerts & Reports',
    },
    preview: {
      queueTitle: 'Active Threat Queue',
      queueBadge: 'Isolated Evidence Ready',
      rows: [
        {
          indicator: 'acme-wallet-connect[.]com',
          meta: 'Phishing Clone · Certificate Transparency + Screenshot',
          status: 'Confirmed Threat',
          tone: 'danger',
        },
        {
          indicator: '[@]acme_support_helpbot',
          meta: 'Telegram Impersonation · Not in company whitelist',
          status: 'Alert Dispatched',
          tone: 'danger',
        },
        {
          indicator: 'Stealer Credentials Batch (#412)',
          meta: 'Exposed Credentials · Masked in portal for review',
          status: 'Verified Clean Domain',
          tone: 'ok',
        },
      ],
      botFeedTitle: 'Telegram Bot Feed',
      criticalTitle: 'Critical alert: Live phishing clone',
      criticalOrg: 'Acme Digital Assets',
      criticalIndicator: 'acme-wallet-connect[.]com',
      criticalLink: 'View incident & screenshot ->',
      weeklyTitle: 'Weekly Security Summary',
      weeklySchedule: 'Mondays · 09:00 UTC',
      weeklyStats: 'New: 4 · Active: 2 · Offline / Resolved: 7',
      footerNote: 'Instant setup via 1-click Telegram invite link',
    },
    metrics: [
      {
        value: 'Real-time',
        label: 'Certificate Transparency & domain lookalike pipeline',
      },
      {
        value: 'Multi-axis',
        label: 'Websites, Telegram profiles and bots, darknet feeds, and stealer logs',
      },
      {
        value: '< 1 min',
        label: 'Verified critical alert delivery to Telegram and email',
      },
      {
        value: 'Weekly + PDF',
        label: 'Monday 09:00 UTC digests and executive monthly PDF reports',
      },
    ],
    capabilitiesSection: {
      title: 'Full visibility across your external attack surface',
      subtitle:
        'Built for crypto platforms, payment providers, and high-trust digital brands that need actionable signal rather than unverified noise.',
      items: [
        {
          id: 'domains',
          title: 'Phishing & Lookalike Domains',
          desc: 'Monitors Certificate Transparency streams, typosquatting, and newly registered clones with headless browser DOM and visual inspection.',
        },
        {
          id: 'telegram',
          title: 'Telegram Impersonation Radar',
          desc: 'Detects fake support agents, mirror channels, and scam bots using official resource whitelists to eliminate noise from legitimate team handles.',
        },
        {
          id: 'credentials',
          title: 'Credential & Stealer Intelligence',
          desc: 'Tracks compromised employee and customer credentials without mislabeling clean corporate websites as infected infrastructure.',
        },
        {
          id: 'takedown',
          title: 'Evidence Locker & Takedown Tracking',
          desc: 'Preserves screenshots and isolated HTML snapshots for registrar abuse reports and tracks resolution across active threat queues.',
        },
      ],
    },
    advantageSection: {
      badge: 'Full-Cycle Protection Advantage',
      title: 'Beyond monitoring: takedown, AML wallet attribution, and asset freeze',
      subtitle:
        'Many vendors alert on lookalikes or file search-engine warnings, and a few handle registrar takedowns. MatchSystems closes the entire financial attack loop under one roof - from detection and infrastructure removal to KYT wallet attribution and stolen-asset freeze.',
      tiers: [
        {
          tag: 'Market Baseline',
          title: 'Monitoring Only',
          desc: 'Detects clones or files browser search warnings while phishing domains, fake bots, and attacker wallets keep operating.',
        },
        {
          tag: 'Partial Protection',
          title: 'Monitoring + Takedown',
          desc: 'Submits registrar and platform abuse reports, but loses visibility as soon as stolen crypto moves on-chain.',
        },
        {
          tag: 'MatchSystems Full Cycle',
          title: 'Monitoring + Takedown + AML Attribution + Freeze',
          desc: 'Takes down phishing domains and Telegram impersonators, immediately tags attacker wallets in the MatchSystems AML/KYT graph, and escalates to exchange and issuer asset freezes.',
          highlighted: true,
        },
      ],
      stages: [
        {
          step: '01',
          title: '24/7 Monitoring',
          desc: 'Phishing clones, fake Telegram support, drainers, and leaked credentials verified without false noise.',
        },
        {
          step: '02',
          title: 'Infrastructure Takedown',
          desc: 'DOM snapshots and screenshots packaged for registrar, hosting, and Telegram abuse removal.',
        },
        {
          step: '03',
          title: 'AML Wallet Attribution',
          desc: 'Attacker and drainer addresses are flagged in the MatchSystems KYT compliance base for exchanges and VASPs.',
        },
        {
          step: '04',
          title: 'Investigation & Freeze',
          desc: 'Direct escalation to MatchSystems Investigations to trace funds across chains and coordinate freezes.',
        },
      ],
    },
    workflowSection: {
      title: 'How onboarding and monitoring work',
      steps: [
        {
          step: 'Step 01',
          title: 'Register Brand Footprint',
          desc: 'Define official domains, brand keywords, approved social channels, and trusted Telegram handles so legitimate assets are cleanly excluded.',
        },
        {
          step: 'Step 02',
          title: 'Continuous Discovery & Verification',
          desc: 'Automated crawlers inspect live lookalike sites, Telegram accounts, and leak feeds, capturing evidence and scoring malice without spamming your team.',
        },
        {
          step: 'Step 03',
          title: 'Instant Alerts & Reports',
          desc: 'Bind your team Telegram group or email in one click from the portal to receive instant alerts, Monday digests, and monthly executive PDFs.',
        },
      ],
    },
    alertsSection: {
      title: 'Alerts, digests, and self-service portal controls',
      subtitle:
        'Every team chooses exact notification channels, schedules, and report formats from a single dashboard.',
      tabListAriaLabel: 'Notification modes',
      sampleOutput: 'Sample Notification',
      cta: 'Go to Watcher Portal',
      tabs: {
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
            'Comprehensive monthly PDF reporting for leadership, compliance teams, and presales reviews - available on schedule or on demand via your web portal and MatchSystems manager.',
          bullets: [
            'Executive overview of threats neutralized and average time-to-takedown',
            'Timeline trends, redacted credential exposures, and scam infrastructure notes',
            'Available monthly or anytime on request through your MatchSystems manager',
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
            'One-time invite link adds @matchsystems_watcher_bot to your group chat - no token entry needed',
            'Independent toggles for alerts, weekly summaries, and email delivery',
            'Isolated artifact viewer for safe inspection of phishing clones',
          ],
          previewTitle: 'Notifications · watcher.matchsystems.tech',
          previewLines: [
            'Critical Alerts: Enabled   |   Weekly Digest: Enabled',
            'Connected Chats: Security Team Group (Active)',
            'Bot Connect Link: One-click authorization via Telegram',
          ],
        },
      },
    },
    footer: {
      productName: 'MatchSystems Watcher',
      legalLine:
        'MATCH SYSTEMS CYBERSECURITY L.L.C. · I Rise Tower, 12th Floor, Office 55, Barsha Heights, Dubai, UAE',
      portalLink: 'Watcher Portal',
    },
  },
  ru: {
    docTitle: 'MatchSystems Watcher - Внешняя защита бренда, доменов и Telegram',
    navAriaLabel: 'Основная навигация',
    langGroupAriaLabel: 'Язык интерфейса',
    nav: {
      capabilities: 'Возможности',
      workflow: 'Как это работает',
      alerts: 'Алерты и отчеты',
      brandSite: 'MatchSystems',
    },
    themeLabel: (resolved) =>
      resolved === 'dark' ? 'Включить светлую тему' : 'Включить темную тему',
    headerCtaDesktop: 'Открыть панель',
    headerCtaMobile: 'Панель',
    hero: {
      badge: 'Мониторинг бренда, доменов и Telegram 24/7',
      title: 'Выявляйте фишинговые клоны, фейки поддержки и утечки паролей до удара по клиентам.',
      subtitle:
        'MatchSystems Watcher непрерывно отслеживает сертификаты Certificate Transparency, домены-двойники, поиск Telegram и стилер-логи, отсеивая шум и доставляя только подтвержденные угрозы.',
      primaryCta: 'Войти в панель Watcher',
      secondaryCta: 'Форматы отчетов',
    },
    preview: {
      queueTitle: 'Очередь угроз',
      queueBadge: 'Изолированные улики готовы',
      rows: [
        {
          indicator: 'acme-wallet-connect[.]com',
          meta: 'Фишинг-клон · Certificate Transparency + скриншот',
          status: 'Угроза подтверждена',
          tone: 'danger',
        },
        {
          indicator: '[@]acme_support_helpbot',
          meta: 'Фейк в Telegram · Нет в белом списке компании',
          status: 'Алерт отправлен',
          tone: 'danger',
        },
        {
          indicator: 'Выгрузка стилеров (#412)',
          meta: 'Скомпрометированные доступы · Маскированы в панели',
          status: 'Официальный домен чист',
          tone: 'ok',
        },
      ],
      botFeedTitle: 'Лента Telegram-бота',
      criticalTitle: 'Критичный алерт: живой фишинговый клон',
      criticalOrg: 'Acme Digital Assets',
      criticalIndicator: 'acme-wallet-connect[.]com',
      criticalLink: 'Открыть инцидент и скриншот ->',
      weeklyTitle: 'Еженедельная сводка безопасности',
      weeklySchedule: 'Понедельник · 09:00 UTC',
      weeklyStats: 'Новые: 4 · В работе: 2 · Сняты: 7',
      footerNote: 'Подключение группы за 1 клик по инвайт-ссылке Telegram',
    },
    metrics: [
      {
        value: 'Онлайн 24/7',
        label: 'Поток Certificate Transparency и мониторинг похожих доменов',
      },
      {
        value: 'Все каналы',
        label: 'Сайты, профили и боты Telegram, даркнет-фиды и стилер-логи',
      },
      {
        value: '< 1 мин',
        label: 'Доставка подтвержденных критичных алертов в Telegram и на почту',
      },
      {
        value: 'Сводка + PDF',
        label: 'Дайджест каждый понедельник в 09:00 UTC и ежемесячный PDF-отчет',
      },
    ],
    capabilitiesSection: {
      title: 'Полный контроль внешнего периметра без ложного шума',
      subtitle:
        'Платформа создана для криптосервисов, платежных систем и цифровых брендов, которым важны подтвержденные факты и скорость блокировки.',
      items: [
        {
          id: 'domains',
          title: 'Фишинг и домены-двойники',
          desc: 'Отслеживание потоков Certificate Transparency, тайпсквоттинга и свежих клонов с headless-осмотром DOM и снятием скриншотов.',
        },
        {
          id: 'telegram',
          title: 'Радар фейков в Telegram',
          desc: 'Поиск поддельной поддержки, зеркал каналов и скам-ботов с проверкой по белому списку официальных ресурсов компании.',
        },
        {
          id: 'credentials',
          title: 'Контроль утечек и стилеров',
          desc: 'Отслеживание слитых паролей сотрудников и пользователей без ложных пометок чистого корпоративного домена как зараженного.',
        },
        {
          id: 'takedown',
          title: 'Сбор улик и контроль снятия',
          desc: 'Изолированное хранение HTML-снимков и скриншотов для жалоб регистраторам и отслеживание статуса до полной блокировки.',
        },
      ],
    },
    advantageSection: {
      badge: 'Главное отличие MatchSystems',
      title: 'Больше чем мониторинг: снос, AML-разметка кошельков и фриз',
      subtitle:
        'На рынке много сканеров мониторинга и жалоб в поисковую выдачу, значительно меньше команд с реальным сносом доменов, и практически нет решений полного цикла: мониторинг + снос инфраструктуры + AML-разметка кошельков + фриз украденных средств.',
      tiers: [
        {
          tag: 'Базовый рынок',
          title: 'Только мониторинг',
          desc: 'Находит клоны или кидает жалобы в поисковую выдачу, пока сами домены, фейк-боты и кошельки мошенников продолжают сбор средств.',
        },
        {
          tag: 'Частичная защита',
          title: 'Мониторинг и снос',
          desc: 'Добивается блокировки доменов и аккаунтов у регистраторов и площадок, но не контролирует движение украденной крипты.',
        },
        {
          tag: 'Полный цикл MatchSystems',
          title: 'Мониторинг + Снос + AML-разметка + Фриз',
          desc: 'Сносит фишинговые домены и фейки в Telegram, сразу размечает кошельки атакующих в AML/KYT-графе MatchSystems и переводит кейс на блокировку и фриз активов.',
          highlighted: true,
        },
      ],
      stages: [
        {
          step: '01',
          title: 'Мониторинг 24/7',
          desc: 'Фишинговые клоны, фейки поддержки в Telegram, дрейнеры и утечки паролей без ложного шума.',
        },
        {
          step: '02',
          title: 'Реальный снос ресурса',
          desc: 'Готовая доказательная база со скриншотами и HTML для блокировки через регистраторов, хостинги и Telegram.',
        },
        {
          step: '03',
          title: 'AML-разметка кошельков',
          desc: 'Кошельки мошенников и дрейнеров сразу получают риск-метки в AML/KYT-базе MatchSystems для бирж и обменников.',
        },
        {
          step: '04',
          title: 'Расследование и фриз',
          desc: 'Бесшовная передача в команду расследований MatchSystems для трассировки средств и координации заморозки.',
        },
      ],
    },
    workflowSection: {
      title: 'Как устроены подключение и мониторинг',
      steps: [
        {
          step: 'Шаг 01',
          title: 'Задайте периметр бренда',
          desc: 'Укажите официальные домены, ключевые названия, соцсети и доверенные Telegram-аккаунты, чтобы легитимные ресурсы автоматически исключались.',
        },
        {
          step: 'Шаг 02',
          title: 'Поиск, осмотр и фильтрация',
          desc: 'Краулеры проверяют подозрительные сайты, Telegram-профили и базы утечек, собирают доказательства и отсекают шум до показа команде.',
        },
        {
          step: 'Шаг 03',
          title: 'Моментальные алерты и отчеты',
          desc: 'Подключите рабочий чат в Telegram или почту в один клик из панели, чтобы получать срочные алерты, еженедельные сводки и ежемесячные PDF.',
        },
      ],
    },
    alertsSection: {
      title: 'Алерты, сводки и управление в веб-панели',
      subtitle:
        'Каждая команда самостоятельно настраивает каналы доставки, расписание и формат отчетности в единой панели.',
      tabListAriaLabel: 'Режимы уведомлений',
      sampleOutput: 'Пример уведомления',
      cta: 'Перейти в панель Watcher',
      tabs: {
        alerts: {
          label: 'Срочные алерты',
          badge: 'Мгновенно · Текст',
          title: 'Реакция сразу в момент подтверждения угрозы',
          summary:
            'Мгновенные уведомления приходят только по подтвержденным атакам, чтобы команда безопасности реагировала на реальные инциденты, а не разгребала сырой поток.',
          bullets: [
            'Доставка в личный чат Telegram, групповой чат команды безопасности или на почту',
            'Безопасный предпросмотр индикатора и прямая ссылка на собранные улики',
            'Независимые переключатели для каждого канала прямо в веб-панели',
          ],
          previewTitle: 'Критичный алерт: живой фишинговый клон',
          previewLines: [
            'Компания: Acme Digital Assets',
            'Индикатор: acme-support-login[.]com',
            'Действие: Открыть скриншот и HTML-улики ->',
          ],
        },
        weekly: {
          label: 'Сводка за неделю',
          badge: 'Пн 09:00 UTC · Текст',
          title: 'Короткий срез угроз каждый понедельник',
          summary:
            'Каждый понедельник в 09:00 UTC подключенные чаты получают емкую текстовую сводку по новым угрозам, активным жалобам и заблокированным ресурсам.',
          bullets: [
            'Фиксированное расписание по понедельникам в 09:00 UTC для всех клиентов',
            'Раздельная статистика: новые находки, в работе и уже снятые угрозы',
            'Без тяжелых вложений - читается за секунду прямо в Telegram или письме',
          ],
          previewTitle: 'Еженедельная сводка безопасности',
          previewLines: [
            'Acme Digital Assets · Понедельник 09:00 UTC',
            'Новые угрозы: 4  |  В работе: 2  |  Сняты / Закрыты: 7',
            'Ссылки на ключевые инциденты сразу внутри сообщения',
          ],
        },
        monthly: {
          label: 'PDF-отчет за месяц',
          badge: 'Раз в месяц / По запросу · PDF',
          title: 'Готовый PDF-отчет для руководства и комплаенса',
          summary:
            'Детальный ежемесячный PDF-отчет со статистикой блокировок и инцидентов доступен по расписанию или в любой момент через панель и вашего менеджера MatchSystems.',
          bullets: [
            'Итоговая статистика нейтрализованных угроз и среднее время снятия',
            'Динамика атак, обезличенная сводка утечек и разбор инфраструктуры мошенников',
            'Формируется раз в месяц или по запросу через вашего менеджера MatchSystems',
          ],
          previewTitle: 'Ежемесячный отчет защиты бренда (PDF)',
          previewLines: [
            'Итоги периода · Средняя скорость блокировки и каналы угроз',
            'Реестр подтвержденных фишинг-доменов и фейков Telegram',
            'Готовый формат для руководства, комплаенса и аудитов',
          ],
        },
        portal: {
          label: 'Веб-панель',
          badge: 'Самостоятельная настройка',
          title: 'Подключение за один клик без ручных команд',
          summary:
            'Управляйте официальными доменами, белым списком Telegram, доступами сотрудников и правилами уведомлений прямо из браузера.',
          bullets: [
            'Одноразовая ссылка добавляет @matchsystems_watcher_bot в групповой чат без ввода токена',
            'Отдельные переключатели срочных алертов, недельной сводки и email-копий',
            'Изолированная песочница для безопасного просмотра фишинговых страниц',
          ],
          previewTitle: 'Уведомления · watcher.matchsystems.tech',
          previewLines: [
            'Срочные алерты: Включены   |   Сводка за неделю: Включена',
            'Чаты: Группа команды безопасности (Активен)',
            'Привязка бота: Авторизация в Telegram за 1 клик',
          ],
        },
      },
    },
    footer: {
      productName: 'MatchSystems Watcher',
      legalLine:
        'MATCH SYSTEMS CYBERSECURITY L.L.C. · I Rise Tower, 12th Floor, Office 55, Barsha Heights, Dubai, UAE',
      portalLink: 'Панель Watcher',
    },
  },
};
