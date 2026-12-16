// Isolated lay-language content model resynthesized from the USSF Cyber Hygiene White Paper
// and Executive Brief. Zero OPSEC identifiers; strict Personal / BYOD scope.

export const SITE_CONTENT = {
  brand: {
    title: 'GUARDIAN HYGIENE',
    subtitle: 'PERSONAL ENDPOINT RESILIENCE',
    boundaryPill: 'PERSONAL / BYOD ONLY • ZERO DoD GFE',
    reviewerNote: 'Prepared for review by Senior Master Sergeant Kloeppel',
    classification: 'UNCLASSIFIED • COMMUNITY / ORGANIZATIONAL ADVOCACY RELEASE',
  },

  hero: {
    eyebrow: 'U.S. Space Force Personal Cyber Hygiene Initiative',
    headline: 'Raise the Security Threshold on Every Personal Device Guardians Rely On',
    lead:
      'Adversaries do not only target fortified government networks—they target our everyday personal laptops and phones to build covert pivot networks and disrupt emergency coordination. Guardian Hygiene equips every Space Force Guardian with lightweight, zero-interference, fully reversible defense at zero cost.',
    primaryCta: 'See Stock vs. Hardened Posture',
    secondaryCta: 'Select Your Device Track',
    emblemTitle: 'Cost & Time-Horizon Imposition',
    emblemBody:
      'Forcing AI-accelerated zero-day exploits out of quiet consumer defaults into noisy, costly trial-and-error while shrinking adversary dwell time.',
    telemetryStats: [
      { value: '56', label: 'Verified Controls' },
      { value: '$0', label: 'Licensing Cost' },
      { value: '5 OS', label: 'Win11 • POSIX • iOS • Android' },
      { value: '100%', label: 'Modular Rollback' },
    ],
  },

  problemStatement: {
    eyebrow: 'The Strategic Problem',
    title: 'Why Personal Laptops and Phones Are Lowest-Hanging Fruit',
    subtitle:
      'Complex software always hides rare edge-case defects, and autonomous agentic AI tools like ARTEX now chain those flaws into operational attacks in minutes rather than weeks.',
    pillars: [
      {
        tag: 'Agentic AI & Zero-Days',
        title: 'Autonomous Tools Like ARTEX Compress Attack Timelines',
        body:
          'Open-source multi-agent AI penetration platforms such as ARTEX (BaaRai/ARTEX) map assets and chain exploits automatically at machine speed—making weak consumer OS defaults untenable against rapid zero-day staging.',
      },
      {
        tag: 'Personal-Device Diving Board',
        title: 'Co-Opted Hardware Becomes an Enemy Weapon System',
        body:
          'An unhardened personal laptop or phone on hotel, airport, or home Wi-Fi acts as an adversary "diving board" and multi-point infection vector. Hardening across thousands of Guardians compounds the entry barrier exponentially.',
      },
      {
        tag: 'Troop Confusion & Comms Risk',
        title: 'Defending Against Data Poisoning & Emergency Disruption',
        body:
          'In a crisis onset, compromised personal devices let adversaries sever or spoof off-network coordination and inject poisoned information—inducing troop confusion precisely when unit communication integrity matters most.',
      },
    ],
    annexCallout: {
      eyebrow: 'Deep Technical Analysis & Beginner Setup',
      title: 'See How Every Control Neutralizes Agentic AI Playbooks—or Jump Straight to Click-by-Click Setup',
      body: 'Technical Annex A maps BaaRai/ARTEX autonomous kill chains directly to our 56 Windows 11, POSIX, and Mobile controls. New to running scripts? Use our plain-English Step-by-Step Instructions.',
      annexHref: '#/info/technical-annex-a',
      annexLabel: 'Read Technical Annex A (ARTEX)',
      guideHref: '#/info/step-by-step-instructions',
      guideLabel: 'Open Step-by-Step Instructions',
    },
  },

  missionSolution: {
    eyebrow: 'Our Defensive Approach',
    title: 'Bolster Cyber Hygiene Across All Guardians Without Breaking Daily Life',
    subtitle:
      'Grounded in SANS FOR508 digital forensics and NSA Mobile Best Practices, our framework raises local thresholds without commercial bloat or complex setup.',
    principles: [
      {
        badge: 'Cost & Dwell Defense',
        title: 'Extend Time-to-Break-In, Shrink Dwell Time',
        body:
          'Eliminating auto-join public Wi-Fi, local credential poisoning, and open listening ports forces attackers to expend dramatically more time and noise—while 12-month tamper-resistant logging traps intrusions early instead of letting short circular logs erase clues.',
      },
      {
        badge: 'Universal Accessibility',
        title: 'Minimal CPU, RAM, Disk & Battery Drag',
        body:
          'Zero memory-resident agents, no background mobile battery drain, and clean ~1–3 GB/year compressed desktop log archives allow older budget laptops and everyday phones to stay fast for school, gaming, and development.',
      },
      {
        badge: 'Seamless & Reversible',
        title: 'Read-Only First, Modular Undo Anytime',
        body:
          'Every script is built to stay lightweight and invisible in daily use—defaulting to read-only inspection, never touching firmware, bootloaders, or partitions, and shipping simple per-module and per-tier rollback tools if anything ever behaves unexpectedly.',
      },
      {
        badge: 'Strict Authority Line',
        title: 'Strictly Personal BYOD—Never Touching DoD GFE',
        body:
          'Programmatic domain and workstation guards enforce a hard stop against .mil, NIPR, SIPR, and DoD-managed equipment. Guardians protect their personal edge cleanly while enterprise teams govern DoD assets.',
      },
    ],
  },

  postureComparison: {
    eyebrow: 'Interactive Posture Shift',
    title: 'Consumer Out-of-the-Box Defaults vs. Guardian Hardened',
    subtitle:
      'Toggle between a typical personal device out of the box and Tier 1 Guardian Hygiene—click any posture heading below to open its full solo deep-dive breakdown.',
    exposedScore: 22,
    hardenedScore: 94,
    exposedSummary: 'Short circular logs, auto-joining public Wi-Fi, broadcast leaks, and rapid evidence loss.',
    hardenedSummary: '12-month tamper-locked timelines, silent wireless isolation, verified integrity, and 1-command rollback.',
    dimensions: [
      {
        slug: 'forensic-evidence',
        area: 'Forensic Evidence & Visibility',
        exposedState: 'Erased in Hours',
        exposedDesc: 'Small 15–20 MB circular event logs overwrite rapidly, hiding initial access and commands.',
        hardenedState: '12-Month Compressed Retention',
        hardenedDesc: 'AutoBackup logs, command-line history, and Prefetch delta snapshots stay intact for a full year.',
      },
      {
        slug: 'wireless-travel',
        area: 'Wireless & Travel Exposure',
        exposedState: 'Auto-Joining History',
        exposedDesc: 'Cloud-synced airport/hotel profiles broadcast probes and invite silent Evil Twin connections.',
        hardenedState: 'Explicit Manual Join & MAC Rotation',
        hardenedDesc: 'Open profiles purged, daily MAC rotation enabled, and desktop Wi-Fi isolated when wired.',
      },
      {
        slug: 'local-network',
        area: 'Local Network & Credential Poisoning',
        exposedState: 'Legacy Broadcasts Active',
        exposedDesc: 'LLMNR, mDNS, NetBIOS, guest SMB, and legacy NTLM answer spoofed subnet requests.',
        hardenedState: 'Poison Paths Blocked',
        hardenedDesc: 'Broadcast responders turned off, NTLMv2 enforced, anonymous SMB blocked, and inbound firewalls closed.',
      },
      {
        slug: 'mobile-baseband',
        area: 'Mobile Baseband & Zero-Click Defense',
        exposedState: 'Idle Radios & 2G Fallback',
        exposedDesc: 'Unencrypted 2G downgrades, persistent RAM state, and unlocked USB charging invite tampering.',
        hardenedState: 'Weekly Reboots, 2G Off & Encrypted DNS',
        hardenedDesc: 'Non-root NSA practices disrupt memory implants while Lockdown/Advanced Protection secure travel.',
      },
      {
        slug: 'safety-reversibility',
        area: 'Safety & Reversibility',
        exposedState: 'Unverified Ad-Hoc Tweaks',
        exposedDesc: 'Manual registry edits or third-party cleaners risk locking up workflows with no restore trail.',
        hardenedState: 'Granular Module / Tier Rollback',
        hardenedDesc: 'Exact snapshots let Guardians preview and undo a single module, single tier, or the full baseline.',
      },
    ],
  },

  osTracks: [
    {
      id: 'win11',
      category: 'desktop',
      badge: 'Desktop & Laptop',
      title: 'Modern Windows 11 Suite',
      metrics: '24 Controls • PowerShell 5.1 • 12/12 Tests',
      summary:
        'Turns consumer Windows 11 PCs from short-memory, broadcast-heavy defaults into resilient endpoints with 12-month forensics, Wi-Fi/SMB defense, and kernel/credential guardrails.',
      highlights: [
        'Role-aware Desktop vs. Laptop wireless hardening & single-drive archive fallback',
        'Includes Standard (all Guardians) and FOR508Full (cyber operators) tiers',
        'Dedicated Invoke-GuardianRollback.ps1 undoes single modules, Tier 2 only, or all tiers cleanly',
      ],
      quickStart: 'powershell.exe -NoProfile -ExecutionPolicy Bypass -File .\\hardening-suite\\Invoke-GuardianHardening.ps1',
      docRef: 'hardening-suite/CONTROL-MATRIX.md',
      downloads: [
        {
          id: 'win11-bundle',
          label: 'Download Complete Windows 11 Bundle (.zip)',
          filename: 'Guardian-Desktop-Windows11-v1.zip',
          note: 'Full suite: orchestrator, 5 modules, Tier 1/2 profiles, Sysmon config, & tests',
          primary: true,
        },
        {
          id: 'win11-main',
          label: 'Invoke-GuardianHardening.ps1',
          filename: 'Invoke-GuardianHardening.ps1',
          note: 'Main PowerShell 5.1 orchestrator (defaults to safe read-only Audit mode)',
        },
        {
          id: 'win11-rollback',
          label: 'Invoke-GuardianRollback.ps1',
          filename: 'Invoke-GuardianRollback.ps1',
          note: 'Granular per-module or per-tier rollback helper with -PreviewOnly',
        },
      ],
    },
    {
      id: 'posix',
      category: 'desktop',
      badge: 'Desktop & Laptop',
      title: 'POSIX.1 Linux & macOS Suite',
      metrics: '16 Controls • Portable Bash • 7/7 Sandbox Tests',
      summary:
        'Protects personal Linux distributions and macOS notebooks using clean drop-in configurations rather than rewriting vendor system files.',
      highlights: [
        'Persistent capped journald + 52-week logrotate & Tier 2 auditd command visibility',
        'Default-deny inbound firewall, MAC randomization, LLMNR/mDNS off & conditional SSH hardening',
        'Zero GRUB, partition, LUKS/FileVault-key, or SIP changes; atomic drop-in rollback script',
      ],
      quickStart: './posix-hardening/guardian-posix-harden.sh --mode audit',
      docRef: 'posix-hardening/POSIX-CONTROL-MATRIX.md',
      downloads: [
        {
          id: 'posix-bundle',
          label: 'Download Complete Linux & macOS Bundle (.zip)',
          filename: 'Guardian-Desktop-POSIX-Linux-macOS-v1.zip',
          note: 'Full suite: Bash hardening orchestrator, 5 modules, rollback tool, & tests',
          primary: true,
        },
        {
          id: 'posix-main',
          label: 'guardian-posix-harden.sh',
          filename: 'guardian-posix-harden.sh',
          note: 'Portable Bash (>= 3.2) entry point supporting audit, dryrun, apply, verify',
        },
        {
          id: 'posix-rollback',
          label: 'guardian-posix-rollback.sh',
          filename: 'guardian-posix-rollback.sh',
          note: 'Granular atomic drop-in undo helper (--module, --tier, --preview)',
        },
      ],
    },
    {
      id: 'ios',
      category: 'mobile',
      badge: 'Mobile • iOS',
      title: 'iOS Hygiene Playbook',
      metrics: 'iOS 17–18+ • Zero Jailbreak • NSA Aligned',
      summary:
        'Non-jailbroken 5-minute iPhone and iPad checklist plus TDY travel protocol aligned to NSA Mobile Device Best Practices with zero background battery drain.',
      highlights: [
        'Weekly full power-off reboot, Private Wi-Fi Address rotation, AirDrop restricted, and Stolen Device Protection',
        'Optional removable Quad9 DoH profile (guardian-encrypted-dns.mobileconfig) with zero MDM locks',
        'Tier 2 Lockdown Mode travel guide (install .mobileconfig BEFORE enabling) plus locked-USB accessory block',
      ],
      quickStart: 'mobile-playbooks/ios/iOS-Hardening-Playbook.md',
      docRef: 'mobile-playbooks/ios/guardian-encrypted-dns.mobileconfig',
      downloads: [
        {
          id: 'ios-dns-profile',
          label: 'Download Encrypted Quad9 DNS Profile (.mobileconfig)',
          filename: 'guardian-encrypted-dns.mobileconfig',
          note: 'Removable DoH profile (install BEFORE turning Lockdown Mode on)',
          primary: true,
        },
        {
          id: 'ios-playbook',
          label: 'iOS-Hardening-Playbook.md',
          filename: 'iOS-Hardening-Playbook.md',
          note: 'Step-by-step Tier 1 everyday checklist & Tier 2 Lockdown Mode guide',
        },
        {
          id: 'travel-card',
          label: 'Travel-TDY-Quick-Card.md',
          filename: 'Travel-TDY-Quick-Card.md',
          note: '1-page Pre-Departure, Transit, and Return mobile protocol card',
        },
        {
          id: 'mobile-pre-tdy',
          label: 'Invoke-GuardianMobilePreTdy.ps1',
          filename: 'Invoke-GuardianMobilePreTdy.ps1',
          note: 'Companion Pre-TDY & Return automation script (iOS DoH/Shortcuts + Android ADB)',
        },
      ],
    },
    {
      id: 'android',
      category: 'mobile',
      badge: 'Mobile • Android',
      title: 'Android Hygiene Playbook',
      metrics: 'Android 14–16+ • Zero Root • Read-Only ADB Audit',
      summary:
        'Non-rooted Pixel and Samsung One UI 5-minute hardening guide plus an optional PC-side read-only posture auditor structurally incapable of rooting or modifying device settings.',
      highlights: [
        'Weekly reboot, Disable 2G (blocks IMSI-catchers/SMS Blasters), Private DNS (dns.quad9.net), and Theft Lock',
        'Tier 2 Android Advanced Protection Mode for TDY travel: blocks sideloading, 2G, insecure Wi-Fi, & locked USB',
        'Optional Invoke-GuardianAndroidAudit.ps1 runs strictly read-only ADB queries and prompts USB Debugging OFF',
      ],
      quickStart: 'powershell.exe -NoProfile -ExecutionPolicy Bypass -File .\\mobile-playbooks\\scripts\\Invoke-GuardianAndroidAudit.ps1',
      docRef: 'mobile-playbooks/android/Android-Hardening-Playbook.md',
      downloads: [
        {
          id: 'android-playbook',
          label: 'Download Android Hygiene Playbook (.md)',
          filename: 'Android-Hardening-Playbook.md',
          note: 'Non-root Pixel & Samsung One UI Tier 1/Tier 2 checklist',
          primary: true,
        },
        {
          id: 'android-audit',
          label: 'Invoke-GuardianAndroidAudit.ps1',
          filename: 'Invoke-GuardianAndroidAudit.ps1',
          note: 'Optional strictly read-only non-root PC-side ADB posture auditor',
        },
        {
          id: 'travel-card',
          label: 'Travel-TDY-Quick-Card.md',
          filename: 'Travel-TDY-Quick-Card.md',
          note: '1-page Pre-Departure, Transit, and Return mobile protocol card',
        },
        {
          id: 'mobile-pre-tdy',
          label: 'Invoke-GuardianMobilePreTdy.ps1',
          filename: 'Invoke-GuardianMobilePreTdy.ps1',
          note: 'Companion Pre-TDY & Return automation script (Android ADB + iOS DoH/Shortcuts)',
        },
      ],
    },
    {
      id: 'briefings',
      category: 'leadership',
      fullWidth: true,
      badge: 'Leadership & Policy',
      title: 'White Paper & Presentation Package',
      metrics: 'UNCLASSIFIED • Prepared for Senior Master Sergeant Kloeppel',
      summary:
        'Executive white paper, Technical Annex A (BaaRai/ARTEX threat modeling), AI zero-day logic-flaw dossier, 30-second elevator brief, and 8-slide briefing deck for unit adoption.',
      highlights: [
        'Progressive disclosure framing tailored cleanly for both senior leadership and cyber specialists',
        'Maps autonomous agentic AI kill chains (ARTEX) directly to implemented cross-OS controls',
        'OS-segmented Guardian Release Kit verified via cryptographic SHA256SUMS.txt',
      ],
      quickStart: 'white-paper/USSF-Cyber-Hygiene-White-Paper.md',
      docRef: 'presentation/Executive-Brief-and-Specs.md',
      downloads: [
        {
          id: 'briefings-bundle',
          label: 'Download Complete Briefing & White Paper Bundle (.zip)',
          filename: 'Guardian-Leadership-Briefing-Docs-v1.zip',
          note: 'White paper, Technical Annex A (ARTEX), AI zero-day dossier, elevator brief, & 8-slide deck',
          primary: true,
        },
        {
          id: 'white-paper',
          label: 'USSF-Cyber-Hygiene-White-Paper.md',
          filename: 'USSF-Cyber-Hygiene-White-Paper.md',
          note: 'Complete U.S. Space Force white paper prepared for SMSgt Kloeppel',
        },
        {
          id: 'technical-annex-a',
          label: 'Technical-Annex-Agentic-AI-Threat-Modeling-and-Remediation.md',
          filename: 'Technical-Annex-Agentic-AI-Threat-Modeling-and-Remediation.md',
          note: 'Technical Annex A analyzing BaaRai/ARTEX autonomous AI pentesting & unified cross-OS remediation',
        },
        {
          id: 'step-by-step-instructions',
          label: 'Guardian-Release-Kit-README.md (Step-by-Step Reference)',
          filename: 'Guardian-Release-Kit-README.md',
          note: 'Plain-language OS-segmented setup, verification, and rollback reference',
        },
        {
          id: 'exec-brief',
          label: 'Executive-Brief-and-Specs.md',
          filename: 'Executive-Brief-and-Specs.md',
          note: '30-second elevator brief and architectural specification summary',
        },
      ],
    },
  ],

  footer: {
    notice:
      'UNOFFICIAL PERSONAL CYBER HYGIENE INITIATIVE • STRICTLY FOR PERSONALLY OWNED DEVICES (NEVER RUN ON DoD NIPR, SIPR, OR GFE SYSTEMS).',
    meta:
      'Modular Web3 Orbital Architecture • Zero External Trackers • Protected via Static AES-256-GCM Gate Option • Reviewed for Senior Master Sergeant Kloeppel',
  },
};

export const FEEDBACK_CONFIG = {
  // Base64-encoded forwarding address decoded client-side at runtime
  recipientEmailB64: 'Y2dzdXN0YWluYWJpbGl0eUBnbWFpbC5jb20=',
  categories: [
    'Script / Download Error',
    'Unclear Instructions',
    'Website UI / Link Issue',
    'General Suggestion',
  ],
  platforms: [
    'Not Applicable / General',
    'Windows 11',
    'Linux',
    'macOS',
    'iOS',
    'Android',
  ],
  opsecReminder:
    'OPSEC Reminder: Do not include personal workstation names, passwords, IP addresses, or any DoD/NIPR/SIPR details.',
};
