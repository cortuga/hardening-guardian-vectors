// Verbose per-segment and per-item technical breakdowns rendered on solo posture pages (#/posture/<slug> and #/posture/<slug>/<item-id>).
// Every Stock Default issue maps 1-to-1 with its Guardian Hardened mitigation, verification check, and rollback path.

export const POSTURE_DETAILS = [
  {
    slug: 'forensic-evidence',
    area: 'Forensic Evidence & Visibility',
    exposedState: 'Erased in Hours',
    hardenedState: '12-Month Compressed Retention',
    lead:
      'Consumer operating systems ship with volatile or tight circular logs tuned to hide routine background churn—meaning an adversary who exploits a personal endpoint can execute Living-off-the-Land commands and watch Windows overwrite the evidence before anyone notices.',
    dwellImpact:
      'Closing this blind spot collapses an attacker\'s undetected dwell window: malicious binaries, PowerShell script blocks, command-line arguments, and persistence drops remain verifiable for 12 months instead of vanishing after an active evening session.',
    pairs: [
      {
        id: 'circular-evtx-rollover',
        issueTitle: '15–20 MB Circular Event Log Rollover',
        issueSummary:
          'Windows defaults cap core Security, System, and PowerShell channels around 15–20 MB circularly; high system noise or active intrusion overwrites proof within hours.',
        mitigationTitle: '12-Month AutoBackup & Daily Compressed Archiving',
        mitigationSummary:
          'Expands 6 core Windows channels (plus Tier 2 DFIR channels) using native AutoBackup (/rt:true /ab:true) paired with a daily SYSTEM archive task keeping ~1–3 GB/year compressed for 365 days.',
        controlIds: 'LOG-01, LOG-02, LOG-03',
        adversaryPlaybook:
          'Attackers intentionally trigger noisy failed service starts or background updates after initial compromise so small circular .evtx buffers wrap and self-purge initial intrusion proof in hours.',
        technicalImplementation:
          'Sets Security (256 MB), PowerShell/Operational (128 MB), System (128 MB), Application (128 MB), TaskScheduler/Operational (128 MB), and WMI-Activity (64 MB) to retain/AutoBackup, backed by an ACL-locked SYSTEM archive script (10 GB free-space floor, 365-day retention).',
        verificationCommand: 'powershell.exe -NoProfile -ExecutionPolicy Bypass -File .\\hardening-suite\\Invoke-GuardianHardening.ps1 -Mode Audit -Modules Logging',
        rollbackAction: 'Invoke-GuardianRollback.ps1 -Module Logging (reverts event sizes/retention while keeping archives intact unless -RemoveArchives is supplied)',
        extendedProblemStatement: {
          eyebrow: 'Expanded Digital Forensics Problem Statement',
          headline: 'Why Stock Windows Event Log Defaults Leave Personal Endpoints Forensically Blind',
          lead:
            'Consumer Windows 11 defaults cap Security, System, and PowerShell channels around 15–20 MB circularly and hard-cap C:\\Windows\\Prefetch at 1,024 files—prioritizing silent overwrite over digital forensics so proof of initial access vanishes within hours or days.',
          paragraphs: [
            'Stock operating systems tune logging purely to capture recent crashes or noisy driver hiccups without generating customer-support storage complaints. When an adversary exploits a personal endpoint using native scripting engines, scheduled tasks, or Living-off-the-Land binaries (LOLBins), even routine daily OS activity wraps those tiny 15–20 MB circular buffers and purges the exact timestamps needed to prove what executed first.',
            'Simply maximizing raw live .evtx files to multiple gigabytes creates a different problem on personal laptops: Event Viewer lags, query times crawl, and unpruned raw XML/EVTX logs burn precious disk capacity on modest SSDs. Worse, Windows enforces a hard 1,024-file ceiling in C:\\Windows\\Prefetch that evicts historical binary execution records as soon as a Guardian opens everyday web apps, games, or developer tools.',
            'The Guardian 12-month AutoBackup and daily compressed archiving protocol solves both constraints with near-zero CPU/RAM overhead and zero background commercial agents. Native Windows AutoBackup (/rt:true /ab:true) archives full channels automatically instead of wiping them, a daily 03:15AM SYSTEM worker compresses rolled logs and Prefetch deltas to ~1–3 GB/year (Standard) or ~2–6 GB/year (FOR508Full), and a strict 10 GB free-space safety floor guarantees weaker personal laptops never run out of disk.'
          ],
          gapCards: [
            {
              tag: 'Default Flaw #1',
              controlIds: 'LOG-01',
              title: 'Hours-Long 15–20 MB Circular Overwrite',
              body:
                'Out-of-the-box circular overwrite erases Security, PowerShell, and System events rapidly during normal patching or deliberate noise flooding—leaving zero trail if suspicious behavior is noticed days later.'
            },
            {
              tag: 'Default Flaw #2',
              controlIds: 'LOG-01 • LOG-02',
              title: 'Disabled & Undersized Persistence Channels',
              body:
                'Task Scheduler Operational, WMI-Activity, CodeIntegrity driver blocks, BITS transfers, RDP session logs, and Windows Firewall drop channels stay disabled or starved on consumer defaults.'
            },
            {
              tag: 'Default Flaw #3',
              controlIds: 'LOG-04',
              title: '1,024-File Windows Prefetch Eviction Wall',
              body:
                'Without daily .pf delta snapshotting before Windows deletes older Prefetch entries past 1,024 files, proof of a one-time malicious binary or loader execution disappears quietly during normal PC use.'
            },
            {
              tag: 'Default Flaw #4',
              controlIds: 'LOG-03',
              title: 'Uncompressed Log Bloat vs. Small Personal SSDs',
              body:
                'Holding years of uncompressed live logs slows UI inspection and risks saturating single-drive laptops—requiring Optimal ZIP compression, ACL isolation, 365-day pruning, and a 10 GB disk floor.'
            }
          ]
        },
        archivingPipeline: {
          eyebrow: '12-Month AutoBackup & Compression Protocol',
          headline: 'How the 4-Part Daily Archiving Pipeline Works Safely on Any Windows 11 PC',
          lead:
            'Implemented directly inside modules/01-Logging.ps1 with native .NET EventLogConfiguration, wevtutil, Task Scheduler, and System.IO.Compression—requiring zero third-party binaries or cloud connectors.',
          steps: [
            {
              number: '01',
              tag: 'Channel Expansion',
              controlIds: 'LOG-01 • LOG-02',
              title: 'Native AutoBackup Channel Caps',
              detail:
                'Sets Security (256 MB), PowerShell/Operational (128 MB), System (128 MB), Application (128 MB), TaskScheduler/Operational (128 MB), and WMI-Activity (64 MB)—plus 5 Tier 2 DFIR channels (Defender, CodeIntegrity, BITS, TS-LSM, Firewall at 64 MB each)—to AutoBackup (/rt:true /ab:true) so full channels roll into Archive-*.evtx rather than wrapping.'
            },
            {
              number: '02',
              tag: 'Daily 03:15AM Compression',
              controlIds: 'LOG-03',
              title: 'SYSTEM Zip Sweep (Guardian-DFIR-Archive-12Mo)',
              detail:
                'Scheduled task Guardian-DFIR-Archive-12Mo executes Invoke-GuardianArchive.ps1 as SYSTEM at 03:15AM, packs Archive-*.evtx files using Optimal compression into ACL-locked (SYSTEM/Administrators) EventLogs\\yyyy-MM folders, and deletes raw rolled .evtx files only after confirming a non-empty zip.'
            },
            {
              number: '03',
              tag: 'Execution History',
              controlIds: 'LOG-04',
              title: 'Prefetch Delta-Archiving Pipeline',
              detail:
                'Verifies EnablePrefetcher = 3 and SysMain Running, tracks LastWriteTimeUtc|Length signatures in prefetch-manifest.json, and captures newly executed or updated .pf files into Prefetch\\yyyy-MM\\Prefetch-Snapshot-*.zip before Windows evicts them.'
            },
            {
              number: '04',
              tag: 'Disk & Privacy Guard',
              controlIds: 'LOG-03 • Privacy',
              title: '365-Day Pruning & 10 GB Free-Space Safety Floor',
              detail:
                'Prefers secondary storage or falls back cleanly to ACL-locked C:\\ProgramData\\Guardian-DFIR\\Archive, prunes archives older than 365 days automatically, caps archive-run.log at 5 MB, and skips compression sweeps cleanly if free disk drops under 10 GB.'
            }
          ]
        },
        guardianTraining: {
          eyebrow: 'Cyber Guardian Readiness • Local DFIR & Defensive TTPs',
          headline: 'Why Cyber Guardians Maintain Expanded Local Logs to Sharpen DFIR & Defensive TTPs',
          lead:
            'Security fluency cannot be built strictly from slide decks. Managing a real 12-month compressed archive on your own personal PC turns everyday activity into an ethical, zero-cost forensic training range—while keeping 100% of telemetry strictly local under the Guardian\'s own custody.',
          paragraphs: [
            'Cyber Guardians who curate expanded local telemetry across Windows 11 Home or Pro gain continuous hands-on familiarity with genuine event schemas, parent-child process trees, Prefetch run counts, and benign background noise. When an anomaly actually strikes—at home or in an operational unit—recognition is muscle memory rather than guesswork.',
            'Crucially, this archive never phones home and never leaves the Guardian\'s machine. Pair read-only -Mode Audit / -Mode Verify checks with periodic local timeline reviews to practice digital forensics, SANS FOR508 / GIAC GCFA methodology, and defensive Cyber Guardian TTPs safely on your own hardware.'
          ],
          skillCards: [
            {
              badge: 'DFIR Timelines',
              controlIds: 'LOG-01 .. LOG-04 • FOR-01',
              title: '12-Month Super-Timeline Reconstruction',
              body:
                'Cross-reference compressed monthly Archive-*.evtx zips against Prefetch-Snapshot-*.zip deltas, W32Time sync status, USN Journal, and SRUM databases to practice reconstructing multi-week execution stories.'
            },
            {
              badge: 'Script & LOLBin Triage',
              controlIds: 'LOG-05 .. LOG-07',
              title: 'Event 4688 Command-Line & PowerShell 4104 Analysis',
              body:
                'Examine real process creation flags, 4689 terminations, PowerShell Script Block (4104) payloads, Task Scheduler triggers, and WMI subscriptions so decoded malicious stagers stand out against normal baseline scripts.'
            },
            {
              badge: 'Baseline Threat Hunting',
              controlIds: 'LOG-02 • LOG-09',
              title: 'Distinguishing Benign Noise From Intrusion Artifacts',
              body:
                'Monitor Defender alerts, CodeIntegrity driver blocks, BITS transfers, Windows Firewall drops, and optional low-noise Sysmon events to sharpen false-positive filtering and proactive threat-hunting judgment.'
            },
            {
              badge: 'Operator Discipline',
              controlIds: 'LOG-03 • Rollback',
              title: 'Defensive Cyber Guardian TTPs & Evidence Hygiene',
              body:
                'Build disciplined habits running non-destructive -Mode Audit checks, inspecting ACL-protected archive health (Logs\\archive-run.log), maintaining the 10 GB disk floor, and executing surgical per-module rollbacks.'
            }
          ]
        },
      },
      {
        id: 'blind-process-powershell',
        issueTitle: 'Blind Process & PowerShell Execution Logs',
        issueSummary:
          'Process Creation auditing (Event ID 4688) omits command-line arguments by default, blinding incident triage when built-in tools like powershell.exe or rundll32.exe abuse scripts.',
        mitigationTitle: '4688 Command Lines & PowerShell 4104/4103 Telemetry',
        mitigationSummary:
          'Enables Event ID 4688 command-line logging and PowerShell Script Block (4104) + Module (4103) telemetry while keeping console Transcription opt-in only to guard pasted secrets.',
        controlIds: 'LOG-05, LOG-06, LOG-07, LOG-08, LOG-09',
        adversaryPlaybook:
          'Encoded PowerShell stagers and LOLBins execute cleanly in memory while Event ID 4688 only records the benign executable path without flags, payloads, or parent-child lineage.',
        technicalImplementation:
          'Enables Process Creation (4688) via locale-independent auditpol GUID with ProcessCreationIncludeCmdLine_Enabled = 1, turns on PowerShell 4104/4103 logging, and adds Tier 2 process termination (4689) plus expanded logon/account/audit-tamper subcategories.',
        verificationCommand: 'auditpol /get /subcategory:"{0CCE922B-69AE-11D9-BED3-505054503030}"',
        rollbackAction: 'Invoke-GuardianRollback.ps1 -Module Logging -TierScope Tier2Only (steps down Tier 2 noise while preserving Tier 1 visibility)',
        extendedProblemStatement: {
          eyebrow: 'Expanded Endpoint Telemetry Problem Statement',
          headline: 'Why Retaining 12 Months of Logs Still Fails When Process Command Lines & Script Blocks Are Blind',
          lead:
            'Archiving Event Logs for a full year only solves half the DFIR visibility problem. On stock Windows 11, Event ID 4688 omits command-line parameters and PowerShell 4104/4103 logging stays off—so adversaries abusing built-in Windows binaries look identical to normal background tasks.',
          paragraphs: [
            'Modern offensive toolkits and AI-assisted penetration workflows rely heavily on Living-off-the-Land binaries (LOLBins) such as powershell.exe, cmd.exe, rundll32.exe, mshta.exe, and certutil.exe. When command-line auditing is missing, Windows logs that powershell.exe ran—without capturing the -EncodedCommand blob, download URL, or loader flag that distinguishes an intrusion from routine OS maintenance.',
            'Personal BYOD endpoints do not run heavy commercial EDR agents or connect back to enterprise Windows Event Forwarding servers. That makes disciplined native Windows auditing (LOG-05 through LOG-07) paired with optional local-staged low-noise Sysmon (LOG-09) the lowest-overhead way to gain deep process, script, driver, and socket visibility strictly inside the host itself.',
            'Crucially, telemetry depth still has to protect Guardian privacy and credentials: turning on global PowerShell Transcription everywhere risks flushing pasted API tokens, passwords, and SSH secrets to disk in plaintext. For that reason, LOG-08 stays OFF by default unless a Guardian explicitly enables -EnableTranscription into ACL-locked storage.'
          ],
          gapCards: [
            {
              tag: 'Blind Spot #1',
              controlIds: 'LOG-05',
              title: 'Command-Line Stripping on Event ID 4688',
              body:
                'Stock Windows omits ProcessCreationIncludeCmdLine_Enabled = 1, hiding every parameter, URL, script path, and base64 stager passed to powershell.exe or cmd.exe.'
            },
            {
              tag: 'Blind Spot #2',
              controlIds: 'LOG-07',
              title: 'Invisible In-Memory & Encoded PowerShell',
              body:
                'Without Script Block (4104) and Module (4103) auditing, multi-stage PowerShell downloaders decode and run entirely in RAM without writing scripts to disk.'
            },
            {
              tag: 'Blind Spot #3',
              controlIds: 'LOG-06 • LOG-09',
              title: 'Missing Exits, LOLBin Sockets & LSASS Probes',
              body:
                'Without Tier 2 Event 4689 process exits or optional Sysmon (Schema 4.90), transient loaders, LOLBin network/DNS lookups (Events 3/22), injection (Event 8), and lsass.exe access (Event 10) go unrecorded.'
            },
            {
              tag: 'Privacy Hazard #4',
              controlIds: 'LOG-08',
              title: 'Plaintext Credential Exposure From Blanket Transcription',
              body:
                'Forcing console Transcription on for daily developer/student work saves raw keystrokes and tokens to disk—making opt-in-only ACL-locked activation essential.'
            }
          ]
        },
        archivingPipeline: {
          eyebrow: 'Native LOLBin & Script Telemetry Architecture',
          headline: 'How the 4-Layer Local Process & Script Pipeline Operates Without Heavy EDR Bloat',
          lead:
            'Configured directly by hardening-suite/modules/01-Logging.ps1 and configs/sysmon-guardian.xml using native auditpol GUIDs, registry policies, and local-only Sysmon staging—zero cloud telemetry or third-party agents.',
          steps: [
            {
              number: '01',
              tag: 'Process + Args',
              controlIds: 'LOG-05',
              title: 'Locale-Independent 4688 & Full Command-Line Auditing',
              detail:
                'Sets auditpol.exe /set /subcategory:{0CCE922B-69AE-11D9-BED3-505054503030} /success:enable /failure:enable and writes ProcessCreationIncludeCmdLine_Enabled = 1 under Policies\\System\\Audit so every process launch logs both parent-child lineage and full CLI arguments.'
            },
            {
              number: '02',
              tag: 'De-Obfuscated Scripts',
              controlIds: 'LOG-07',
              title: 'PowerShell Script Block (4104) & Wildcard Module (4103)',
              detail:
                'Enables EnableScriptBlockLogging = 1, EnableModuleLogging = 1, and ModuleNames\\* = * so PowerShell captures the actual de-obfuscated script block content right at execution time—neutralizing Base64 and string-splitting evasion.'
            },
            {
              number: '03',
              tag: 'Lifecycle & Secret Guard',
              controlIds: 'LOG-06 • LOG-08',
              title: 'Tier 2 Process Exits (4689) & Opt-In-Only Transcription',
              detail:
                'Under FOR508Full, enables Process Termination (4689) plus 9 expanded logon, privilege, account, and audit-tamper auditpol GUIDs, while keeping EnableTranscripting OFF unless -EnableTranscription directs output strictly into ACL-locked PS-Transcripts.'
            },
            {
              number: '04',
              tag: 'Supply-Chain-Safe Sysmon',
              controlIds: 'LOG-09',
              title: 'Optional Local-Staged Sysmon64 + sysmon-guardian.xml',
              detail:
                'Refuses unverified internet auto-downloads; when Sysmon64.exe is locally staged (-InstallSysmon), binds Schema 4.90 sysmon-guardian.xml (sha256,IMPHASH, 256 MB AutoBackup) tracking LOLBin sockets/DNS (3/22), OEM drivers (6), user DLLs (7), injection (8), LSASS probes (10), persistence drops (11–14), and WMI (19–21).'
            }
          ]
        },
        guardianTraining: {
          eyebrow: 'Cyber Guardian Detection Lab • Local LOLBin & TTP Readiness',
          headline: 'How Studying Real Local Process & Script Telemetry Sharpens Cyber Guardian Detection Skills',
          lead:
            'Combining 12-month AutoBackup archives with full command-line and script-block logs turns your personal PC into a realistic, zero-cost detection lab—building sharp operational reflexes without touching government systems.',
          paragraphs: [
            'Even when commercial EDR or centralized SIEM tools handle enterprise alerts at work, Guardians who inspect local 4688 command lines, 4104 script blocks, and optional Sysmon events on their own laptops learn exact benign Windows patterns: how updates spawn powershell.exe, what legitimate OEM drivers look like, and how normal terminals behave.',
            'Because every byte stays local in ACL-protected logs and Tier 2 settings step back cleanly in one command via Invoke-GuardianRollback.ps1 -Module Logging -TierScope Tier2Only, Guardians can practice hands-on SANS FOR508 / GIAC GCFA threat hunting safely on everyday hardware.'
          ],
          skillCards: [
            {
              badge: 'Process Lineage',
              controlIds: 'LOG-05 • LOG-06',
              title: 'Spotting Abnormal Parent-Child & LOLBin Chains',
              body:
                'Inspect real 4688 command lines paired with 4689 termination timing to recognize healthy OS/installer trees so unexpected rundll32, mshta, certutil, or browser-spawned shells jump off the screen.'
            },
            {
              badge: 'Script De-Obfuscation',
              controlIds: 'LOG-07',
              title: 'Triaging PowerShell 4104 Blocks & 4103 Module Calls',
              body:
                'Practice tracing decoded payload execution inside PowerShell/Operational 4104 and 4103 events—rebuilding core SANS FOR508 script-triage muscle memory without simulated lab artifacts.'
            },
            {
              badge: 'Kernel & Socket Signals',
              controlIds: 'LOG-09',
              title: 'Correlating Sysmon Hashes, Injection & LSASS Probes',
              body:
                'When opt-in sysmon-guardian.xml is active, practice pivoting across sha256/IMPHASH process hashes, scripting-engine DNS/TCP activity (Events 3/22), CreateRemoteThread (Event 8), and LSASS access (Event 10).'
            },
            {
              badge: 'Signal-to-Noise Discipline',
              controlIds: 'LOG-08 • Rollback',
              title: 'Balancing Telemetry Depth, Secret Safety & Clean Rollback',
              body:
                'Practice why keeping Transcription opt-in protects personal API tokens/passwords and use -Mode Audit plus Invoke-GuardianRollback.ps1 -TierScope Tier2Only to tune signal-to-noise cleanly.'
            }
          ]
        },
      },
      {
        id: 'prefetch-1024-ceiling',
        issueTitle: '1,024-File Windows Prefetch Eviction Ceiling',
        issueSummary:
          'Windows 10/11 hard-caps C:\\Windows\\Prefetch at 1,024 .pf files—frequent app launches quietly evict historical program execution artifacts.',
        mitigationTitle: 'Daily Prefetch Delta-Archiving Pipeline',
        mitigationSummary:
          'Runs daily Prefetch delta-archiving into ACL-locked monthly archives paired with SysMain/EnablePrefetcher checks, overcoming the 1,024-file Windows ceiling safely without unsupported kernel hacks.',
        controlIds: 'LOG-04',
        adversaryPlaybook:
          'Even if a Guardian uses a personal PC for gaming, browsing, or coursework after a malicious binary runs once, normal Prefetch rotation flushes that attacker execution record before triage.',
        technicalImplementation:
          'Verifies EnablePrefetcher = 3 and SysMain running, then snapshots unseen or updated .pf files into ACL-restricted compressed monthly archives inside C:\\ProgramData\\Guardian-DFIR (or D:\\DFIR-Archive on dual-drive PCs).',
        verificationCommand: 'powershell.exe -NoProfile -ExecutionPolicy Bypass -File .\\hardening-suite\\Invoke-GuardianHardening.ps1 -Mode Verify -Modules Logging',
        rollbackAction: 'Invoke-GuardianRollback.ps1 -Module Logging disables the scheduled archive task cleanly in one command.',
      },
      {
        id: 'volatile-posix-artifacts',
        issueTitle: 'Volatile Linux Logs & Missing Forensic Readiness Checks',
        issueSummary:
          'Consumer Linux desktops often ship systemd-journald in small or volatile modes without execve auditing, losing command execution chains across reboots while skipping host DFIR artifact verification.',
        mitigationTitle: 'Persistent Capped journald, 52-Week logrotate & Artifact Audits',
        mitigationSummary:
          'Audits W32Time clock sync, USN Journal sizing, Volume Shadow Copies, SRUM, and Amcache on Windows—and deploys persistent capped journald, 52-week logrotate, and Tier 2 auditd on POSIX.',
        controlIds: 'FOR-01..02, PLOG-01..04, PFOR-01..02',
        adversaryPlaybook:
          'Simple reboots wipe RAM-backed journals on unconfigured Linux laptops, while skewed system clocks or tiny USN journals break timeline correlation across endpoints.',
        technicalImplementation:
          'Drops /etc/systemd/journald.conf.d/99-guardian.conf (512M persistent cap, 12-month retention), /etc/logrotate.d/guardian-dfir (52 weekly compressed cycles), and Tier 2 /etc/audit/rules.d/99-guardian.rules alongside read-only clock/FDE/DFIR artifact checks.',
        verificationCommand: './posix-hardening/guardian-posix-harden.sh --mode audit --modules logging,forensics',
        rollbackAction: 'guardian-posix-rollback.sh --module logging removes only 99-guardian drop-in files cleanly.',
      },
    ],
    controls: [
      {
        platform: 'Windows 11',
        ids: 'LOG-01 .. LOG-09, FOR-01 .. FOR-02',
        detail: '12-month AutoBackup logs, daily compressed archive task + Prefetch deltas, 4688 cmdlines, PS 4104/4103, optional low-noise Sysmon, & DFIR artifact checks.',
      },
      {
        platform: 'Linux & macOS',
        ids: 'PLOG-01 .. PLOG-04, PFOR-01 .. PFOR-02',
        detail: 'Capped persistent journald + 52-week compressed logrotate, Tier 2 auditd execve/identity rules, secret-safe keystroke defaults, NTP & FDE verification.',
      },
    ],
    usabilityNote:
      'Zero background tray apps or RAM-heavy commercial agents; uses native OS logging pipelines with a 10 GB free-space safety floor (~1–3 GB/yr typical).',
    rollbackNote:
      'Use Invoke-GuardianRollback.ps1 -Module Logging (or guardian-posix-rollback.sh --module logging) to revert log policies cleanly while retaining or optionally pruning archives.',
    relatedTrackIds: ['win11', 'posix', 'briefings'],
  },
  {
    slug: 'wireless-travel',
    area: 'Wireless & Travel Exposure',
    exposedState: 'Auto-Joining History',
    hardenedState: 'Explicit Manual Join & MAC Rotation',
    lead:
      'Airport, hotel, and coffee-shop Wi-Fi histories travel everywhere inside personal laptops and smartphones. Stock OS profiles continuously broadcast known SSIDs and auto-associate silently, letting cheap Evil Twin hardware intercept traffic in transit.',
    dwellImpact:
      'Forcing explicit manual association, hardware MAC rotation, and encrypted DNS strips away opportunistic passive reconnaissance and blocks automated wireless man-in-the-middle positioning—raising adversary time and operational noise during travel.',
    pairs: [
      {
        id: 'evil-twin-autojoin',
        issueTitle: 'Auto-Joining Saved Public & Cloud-Synced Wi-Fi',
        issueSummary:
          'Saved open or cloud-synced public Wi-Fi profiles trigger continuous beacon probing and auto-connect silently to spoofed SSIDs (Evil Twin / Karma attacks).',
        mitigationTitle: 'DPAPI Backup, Open-SSID Purge & Explicit Manual Join',
        mitigationSummary:
          'Captures clean DPAPI backups of prior Wi-Fi XMLs first, purges open/unused profiles, disables auto-switch/hosted networks, and requires explicit manual join on laptops (-DeviceRole Laptop).',
        controlIds: 'NET-01, MOB-08',
        adversaryPlaybook:
          'Cheap portable APs impersonate common hotel or coffee-shop network names in transit hubs, forcing consumer laptops and phones to connect automatically without user confirmation.',
        technicalImplementation:
          'Exports existing non-open Wi-Fi profiles encrypted via DPAPI before removing insecure open SSIDs, enforces netsh WLAN AllowExplicitCredentials=no / BlockedNetworks=hide, sets ConnectionMode=manual and autoSwitch=no, and shuts off mobile auto-join open Wi-Fi toggles.',
        verificationCommand: 'powershell.exe -NoProfile -ExecutionPolicy Bypass -File .\\hardening-suite\\Invoke-GuardianHardening.ps1 -Mode Audit -Modules NetworkWifi -DeviceRole Laptop',
        rollbackAction: 'Invoke-GuardianRollback.ps1 -Module NetworkWifi restores prior WLAN AutoConfig policies (without re-importing open profiles unless -RestoreWifiProfiles is passed).',
      },
      {
        id: 'static-mac-tracking',
        issueTitle: 'Static Hardware MAC Broadcast Tracking',
        issueSummary:
          'Static hardware MAC addresses allow passive antenna sensors across bases, hotels, and transit hubs to correlate device movement and link identity across locations.',
        mitigationTitle: 'Daily Hardware MAC Randomization Across All OSes',
        mitigationSummary:
          'Enforces daily Wi-Fi MAC randomization across Windows, NetworkManager on Linux, and per-network Private Wi-Fi Address settings on iOS and Android.',
        controlIds: 'NET-01, PNET-01, MOB-09',
        adversaryPlaybook:
          'Even when you never connect to an adversary router, periodic 802.11 probe frames containing a fixed factory MAC expose Guardian movement patterns near lodging or installations.',
        technicalImplementation:
          'Enables Windows WLAN hardware randomization, drops /etc/NetworkManager/conf.d/99-guardian-wifi.conf (wifi.scan-rand-mac-address=yes, random/stable cloned MAC), and verifies iOS Private Wi-Fi Address Rotating & Android Randomized MAC.',
        verificationCommand: 'netsh wlan show randomization',
        rollbackAction: 'netsh wlan set randomization enabled=no (or guardian-posix-rollback.sh --module network)',
      },
      {
        id: 'wired-desktop-wifi-leak',
        issueTitle: 'Idle Wi-Fi Radios & Wake-on-WLAN on Wired Desktops',
        issueSummary:
          'Wired desktop PCs with onboard Wi-Fi cards often keep passive wireless scanning, hosted networks, and Wake-on-WLAN enabled even while plugged into Ethernet.',
        mitigationTitle: 'Role-Aware Desktop Isolation When Ethernet Is Up',
        mitigationSummary:
          'Isolates wired desktop towers (-DeviceRole Desktop) via explicit SSID allow-lists, Wake-on-WLAN disabled, and disabling the wireless interface when Ethernet is verified Up.',
        controlIds: 'NET-01, PNET-01',
        adversaryPlaybook:
          'An attacker within wireless range can target an exposed home tower\'s secondary onboard Wi-Fi adapter to reach a personal workstation bypassing wired router ACLs.',
        technicalImplementation:
          'When -DeviceRole Desktop runs and wired Ethernet state is verified Up, applies denyall SSID policy alongside your explicit allow-list, disables Wake-on-WLAN (MCCSup off), and powers down the idle Wi-Fi adapter safely.',
        verificationCommand: 'powershell.exe -NoProfile -ExecutionPolicy Bypass -File .\\hardening-suite\\Invoke-GuardianHardening.ps1 -Mode Audit -DeviceRole Desktop -Modules NetworkWifi',
        rollbackAction: 'Re-run Invoke-GuardianRollback.ps1 -Module NetworkWifi (or toggle Wi-Fi adapter on in Windows Settings anytime).',
      },
      {
        id: 'cleartext-transit-dns',
        issueTitle: 'Plaintext Transit DNS & Idle Bluetooth Discovery',
        issueSummary:
          'Unencrypted plain DNS leaks every domain lookup to local hotel routers and transit ISPs while idle Bluetooth/AirDrop advertise nearby endpoints.',
        mitigationTitle: 'Encrypted Quad9 DNS & Idle Radio Discipline',
        mitigationSummary:
          'Encrypts transit DNS queries via Quad9 Encrypted DNS (.mobileconfig on iOS, Private DNS dns.quad9.net on Android) alongside idle Bluetooth/AirDrop/Quick Share shutoff.',
        controlIds: 'MOB-06, MOB-10',
        adversaryPlaybook:
          'Untrusted hotel gateways log unencrypted DNS port 53 traffic to map Guardian routines and inject forged responses, while open Bluetooth invites passive discovery.',
        technicalImplementation:
          'Installs removable Quad9 DoH profile (PayloadRemovalDisallowed=false, installed before iOS Lockdown Mode), configures Android Private DNS dns.quad9.net, and restricts AirDrop/Quick Share & idle Bluetooth inside OS Settings.',
        verificationCommand: 'Settings > General > VPN & Device Management (iOS) / Settings > Network & internet > Private DNS (Android)',
        rollbackAction: 'Remove the DNS profile in two taps on iOS or toggle Private DNS to Automatic on Android.',
      },
    ],
    controls: [
      {
        platform: 'Windows 11',
        ids: 'NET-01, NET-02',
        detail: 'Desktop vs. Laptop Wi-Fi policy split, manual join + daily MAC randomization, open profile cleanup, Wake-on-WLAN off, & Wi-Fi-only service unbinding.',
      },
      {
        platform: 'Linux & macOS',
        ids: 'PNET-01',
        detail: 'NetworkManager 99-guardian-wifi.conf randomized scan/connection MACs & Desktop wired-only wireless isolation.',
      },
      {
        platform: 'iOS & Android',
        ids: 'MOB-06, MOB-08 .. MOB-10',
        detail: 'Disable auto-join/open Wi-Fi notifications, idle Bluetooth/NFC off, rotating MAC addresses, & Quad9 DoH/DoT encrypted DNS.',
      },
    ],
    usabilityNote:
      'Trusted home/office WPA2/WPA3 credentials remain intact (just select your trusted SSID manually when opening your laptop in a new location).',
    rollbackNote:
      'Revert wireless rules alone via -Module NetworkWifi; previously saved non-open Wi-Fi XML exports stay recoverable if ever needed.',
    relatedTrackIds: ['win11', 'posix', 'ios', 'android'],
  },
  {
    slug: 'local-network',
    area: 'Local Network & Credential Poisoning',
    exposedState: 'Legacy Broadcasts Active',
    hardenedState: 'Poison Paths Blocked',
    lead:
      'Shared LANs and public hotspots become credential-harvesting hunting grounds when personal laptops answer unauthenticated multicast name queries (LLMNR, mDNS, NetBIOS) or negotiate legacy NTLM and guest SMB dialects.',
    dwellImpact:
      'Shutting down legacy broadcast responders, null-session enumeration, and unsolicited inbound sockets forces external or adjacent-host threats to abandon plug-and-play relay kits and burn substantially more effort.',
    pairs: [
      {
        id: 'llmnr-mdns-netbios-poison',
        issueTitle: 'Active LLMNR, mDNS & NetBIOS Broadcast Responders',
        issueSummary:
          'Active LLMNR, mDNS, and NetBIOS over TCP/IP responders reply to forged subnet name lookups, exposing NTLM hashes to Responder/Inveigh relays.',
        mitigationTitle: 'Broadcast Poisoners Disabled & Wi-Fi Bindings Stripped',
        mitigationSummary:
          'Disables LLMNR, mDNS, and non-infrastructure NetBIOS on Windows (and LLMNR/mDNS in systemd-resolved on Linux) while unbinding File/Printer Sharing on Wi-Fi adapters only.',
        controlIds: 'NET-02, NET-03, PNET-02',
        adversaryPlaybook:
          'Any typos or background share lookups on coffee-shop/dorm Wi-Fi cause Windows to shout multicast queries; a rogue laptop answers first and captures Net-NTLMv2 challenge hashes automatically.',
        technicalImplementation:
          'Sets EnableMulticast=0, EnableMDNS=0, NetbiosOptions=2 across wireless/non-infrastructure adapter GUIDs; unbinds ms_server/ms_msclient/vmware_bridge/ms_lldp on Wi-Fi only; drops 99-guardian-dns.conf on systemd Linux.',
        verificationCommand: 'powershell.exe -NoProfile -ExecutionPolicy Bypass -File .\\hardening-suite\\Invoke-GuardianHardening.ps1 -Mode Audit -Modules NetworkWifi',
        rollbackAction: 'Invoke-GuardianRollback.ps1 -Module NetworkWifi restores prior binding states and multicast settings cleanly.',
      },
      {
        id: 'weak-smb-ntlm-downgrade',
        issueTitle: 'Insecure SMB Guest Auth, SMBv1 & Anonymous Enumeration',
        issueSummary:
          'Permissive SMB defaults allow unauthenticated guest logons, legacy SMBv1, anonymous null-session enumeration, and weak NTLMv1 challenge-response downgrades.',
        mitigationTitle: 'NTLMv2 Only, SMBv1/Guest/Null Off & Tier 2 SMB Signing',
        mitigationSummary:
          'Enforces NTLMv2 only (LmCompatibilityLevel = 5), disables SMBv1, blocks insecure guest logons, restricts anonymous SMB enumeration (RestrictAnonymous = 1, RestrictNullSessAccess = 1), & adds Tier 2 SMB signing.',
        controlIds: 'NET-04',
        adversaryPlaybook:
          'Legacy dialects invite EternalBlue-era flaws, NTLMv1 relays, and Event 31018 guest-logon MitM servers posing as friendly network shares.',
        technicalImplementation:
          'Configures LmCompatibilityLevel=5, AllowInsecureGuestAuth=0, RestrictAnonymous=1, RestrictNullSessAccess=1, disables SMBv1 feature/protocol, and enforces RequireSecuritySignature=1 under Tier 2 FOR508Full.',
        verificationCommand: 'powershell.exe -NoProfile -ExecutionPolicy Bypass -Command "Get-SmbClientConfiguration | Select EnableSecuritySignature,RequireSecuritySignature,EnableInsecureGuestLogons"',
        rollbackAction: 'Invoke-GuardianRollback.ps1 -Module NetworkWifi -TierScope Tier2Only steps down mandatory signing if an older consumer NAS requires it.',
      },
      {
        id: 'exposed-inbound-firewalls',
        issueTitle: 'Unprotected Inbound Firewall Profiles Without Drop Logs',
        issueSummary:
          'Consumer firewalls or default macOS/Linux setups leave inbound services reachable on untrusted wireless subnets without drop telemetry.',
        mitigationTitle: 'Default-Deny Inbound Firewalls Across Win11, Linux & macOS',
        mitigationSummary:
          'Applies default-deny inbound firewall policies across Windows profiles, Linux ufw/nftables, and macOS Application Firewall—plus Tier 2 dropped-packet logging.',
        controlIds: 'NET-05, PNET-03',
        adversaryPlaybook:
          'Stock consumer devices plugged into hotel or apartment networks expose background media servers, printer listeners, and dev ports directly to local subnet scans.',
        technicalImplementation:
          'Sets Windows Defender Firewall Enabled=True and DefaultInboundAction=Block across Public/Private/Domain; applies ufw default deny incoming or macOS socketfilterfw --setglobalstate on; adds Tier 2 drop logging.',
        verificationCommand: 'netsh advfirewall show allprofiles',
        rollbackAction: 'Invoke-GuardianRollback.ps1 -Module NetworkWifi (or guardian-posix-rollback.sh --module network)',
      },
      {
        id: 'remote-registry-insecure-ssh',
        issueTitle: 'Dormant Remote Registry & Password-Based SSH Access',
        issueSummary:
          'Dormant RemoteRegistry services on Windows or default password-enabled SSH configs invite lateral probing on local networks.',
        mitigationTitle: 'RemoteRegistry Disabled & Conditional Atomic sshd Guard',
        mitigationSummary:
          'Disables dormant RemoteRegistry on Windows and drops atomic sshd hardening (no root login, no password auth) on Linux when sshd_config.d exists.',
        controlIds: 'NET-06, PNET-04',
        adversaryPlaybook:
          'RemoteRegistry enables credential/hive polling if compromised over LAN, while open SSH password authentication invites automated local-subnet brute-force attacks.',
        technicalImplementation:
          'Stops and disables RemoteRegistry on Windows, audits RDP/WinRM listeners non-destructively, and writes /etc/ssh/sshd_config.d/99-guardian.conf disabling PermitRootLogin and PasswordAuthentication on Linux.',
        verificationCommand: 'sc.exe qc RemoteRegistry',
        rollbackAction: 'guardian-posix-rollback.sh --module network removes 99-guardian sshd drop-in immediately without touching base sshd_config.',
      },
    ],
    controls: [
      {
        platform: 'Windows 11',
        ids: 'NET-02 .. NET-06',
        detail: 'LLMNR/mDNS/NetBIOS off, SMBv1/guest/anonymous SMB blocked, NTLMv2 enforced, Wi-Fi-only binding cleanup, Public Firewall block, RemoteRegistry disabled.',
      },
      {
        platform: 'Linux & macOS',
        ids: 'PNET-02 .. PNET-04',
        detail: 'systemd-resolved LLMNR/mDNS off, default-deny inbound ufw/nftables/macOS ALF, Tier 2 drop logging, & conditional sshd hardening.',
      },
    ],
    usabilityNote:
      'Outbound browsing, gaming, video calls, and authenticated home NAS shares work normally; only Tier 2 SMB signing warrants checking older consumer NAS boxes.',
    rollbackNote:
      'Step back just Tier 2 signing (-TierScope Tier2Only) or undo network settings (-Module NetworkWifi / --module network) without touching your logging baseline.',
    relatedTrackIds: ['win11', 'posix'],
  },
  {
    slug: 'mobile-baseband',
    area: 'Mobile Baseband & Zero-Click Defense',
    exposedState: 'Idle Radios & 2G Fallback',
    hardenedState: 'Weekly Reboots, 2G Off & Encrypted DNS',
    lead:
      'Smartphones carry zero-click messaging/browser exposure plus cellular baseband radios that accept unencrypted 2G tower downgrades—making personal phones prime targets for fake base stations (IMSI-catchers) and quiet crisis-window surveillance.',
    dwellImpact:
      'Weekly full power-off reboots evict volatile non-persistent RAM implants on schedule, disabling 2G neuters SMS-Blaster downgrades, and travel modes cut off risky parsing surfaces without rooting or battery-draining agents.',
    pairs: [
      {
        id: 'volatile-zero-click-persistence',
        issueTitle: 'Unrestarted Phones Hosting Volatile Zero-Click Implants',
        issueSummary:
          'Months without a full power-off reboot let in-memory zero-click implants linger undisturbed in volatile RAM across messaging and browser parsers.',
        mitigationTitle: 'Weekly Power-Off Reboots & Non-Root App Hygiene',
        mitigationSummary:
          'Enforces NSA-recommended weekly power-off restarts, App Store / Play Protect-only installs, automatic OS patching, and strict non-root/non-jailbreak boundaries.',
        controlIds: 'MOB-01, MOB-02, MOB-14',
        adversaryPlaybook:
          'Sophisticated mobile spyware frequently skips durable flash persistence to stay stealthy—surviving indefinitely simply because owners never fully power off their phones.',
        technicalImplementation:
          'Full hardware power-off/on cadence weekly clears volatile memory without wiping data; keeps verified boot/Secure Enclave intact and adds Registration Lock PINs on E2EE emergency comms.',
        verificationCommand: 'Settings > General > About (iOS Uptime) / Settings > About phone > Status > Up time (Android)',
        rollbackAction: 'Zero persistent system changes—everyday calling, texting, banking, and apps continue uninterrupted.',
      },
      {
        id: 'rogue-2g-base-station',
        issueTitle: 'Unencrypted 2G IMSI-Catcher & SMS-Blaster Downgrades',
        issueSummary:
          'Enabled 2G cellular fallback allows portable Stingray/SMS-Blaster towers to force unencrypted traffic, spoof sender IDs, and push phishing SMS past carrier filters.',
        mitigationTitle: '2G Radio Disabled & Travel Lockdown / Advanced Protection',
        mitigationSummary:
          'Blocks unencrypted 2G towers (Android Disable 2G toggle + Tier 2 iOS Lockdown Mode) and hardens high-risk TDY travel via Android Advanced Protection.',
        controlIds: 'MOB-03, MOB-04, MOB-05, MOB-16',
        adversaryPlaybook:
          'Portable fake base stations near airports, hotels, or installations force phones off encrypted 5G/LTE onto unauthenticated 2G GSM for interception or SMS injection.',
        technicalImplementation:
          'Android 14–16 SIM toggle Disable "Allow 2G" (or full Android Advanced Protection Mode for travel); iOS Tier 2 Lockdown Mode disables 2G/3G fallback automatically alongside risky web JIT and message attachments.',
        verificationCommand: 'Android: Settings > Network & internet > SIMs > Allow 2G = Off | iOS: Privacy & Security > Lockdown Mode',
        rollbackAction: 'Toggle Allow 2G back ON in 5 seconds or disable Lockdown / Advanced Protection anytime after travel.',
      },
      {
        id: 'control-center-radio-dns-leak',
        issueTitle: 'Tap-Only Control Center Toggles & Plain DNS Snooping',
        issueSummary:
          'Tap-only Control Center radio toggles leave Bluetooth/Wi-Fi chips scanning, while plain DNS exposes browsing lookups on untrusted hotspots.',
        mitigationTitle: 'Settings Radio Shutoff & Removable Encrypted Quad9 DNS',
        mitigationSummary:
          'Encrypts mobile DNS via an optional removable Quad9 DoH .mobileconfig (installed BEFORE iOS Lockdown Mode) or Android Private DNS (dns.quad9.net), with idle radios switched off in Settings.',
        controlIds: 'MOB-06, MOB-07, MOB-08, MOB-09, MOB-10',
        adversaryPlaybook:
          'iOS Control Center only pauses active accessory connections rather than disabling hardware scanning, while plaintext hotspot DNS lets rogue routers inspect every domain queried.',
        technicalImplementation:
          'Provides unsigned removable Quad9 DoH mobileconfig (PayloadRemovalDisallowed=false) plus Android Private DNS (dns.quad9.net), rotating Private Wi-Fi addresses, and Settings-level Bluetooth shutoff when away.',
        verificationCommand: 'iOS: Settings > General > VPN & Device Management | Android: Private DNS = dns.quad9.net',
        rollbackAction: 'Remove the DNS profile in two taps on iOS or switch Android Private DNS to Automatic.',
      },
      {
        id: 'unlocked-usb-juice-jacking',
        issueTitle: 'Unlocked USB Ports ("Juice Jacking") & Lock-Screen Leakage',
        issueSummary:
          'Unlocked USB charging ports on seatbacks or kiosks invite data extraction ("juice jacking"), lock-screen OTP shoulder surfing, and physical extraction.',
        mitigationTitle: 'Locked USB Blocking, Stolen Device Lock & Read-Only ADB Check',
        mitigationSummary:
          'Disables USB Accessories while locked (iOS) / enables locked USB Protection (Android) plus Stolen Device & Theft Lock, paired with strictly read-only non-root ADB posture checks.',
        controlIds: 'MOB-11, MOB-12, MOB-13, MOB-15',
        adversaryPlaybook:
          'Malicious charging cables/kiosks attempt locked-device data pairing, while visible lock-screen notification previews let attackers hijack SMS/MFA codes physically.',
        technicalImplementation:
          'Requires 6+ digit PINs, hides lock-screen sensitive previews, turns off iOS Accessories while locked, turns on Stolen Device/Theft Lock + SIM PIN, and optionally runs Invoke-GuardianAndroidAudit.ps1 (strictly read-only allowlist; prompts USB Debugging OFF after).',
        verificationCommand: 'powershell.exe -NoProfile -ExecutionPolicy Bypass -File .\\mobile-playbooks\\scripts\\Invoke-GuardianAndroidAudit.ps1',
        rollbackAction: 'Turn USB Debugging OFF immediately after auditing; all UI lockscreen toggles reverse independently in Settings.',
      },
    ],
    controls: [
      {
        platform: 'iOS 17–18+',
        ids: 'MOB-01 .. MOB-16',
        detail: 'Weekly reboot, removable Quad9 .mobileconfig (PayloadRemovalDisallowed = false), Lockdown Mode travel steps, & Accessories-while-locked off.',
      },
      {
        platform: 'Android 14–16+',
        ids: 'MOB-01 .. MOB-16',
        detail: 'Weekly reboot, Disable 2G, Private DNS (dns.quad9.net), Pixel/Samsung Theft Lock, Advanced Protection Mode, & optional read-only ADB auditor.',
      },
    ],
    usabilityNote:
      'Tier 1 daily toggles keep calls, 5G/LTE, banking, navigation, and messaging unaffected at 0% extra battery cost; reserve Lockdown / Advanced Protection for high-threat TDY travel.',
    rollbackNote:
      'Toggle individual mobile features back in 5 seconds inside Settings; delete the unsigned iOS DNS profile directly in VPN & Device Management anytime.',
    relatedTrackIds: ['ios', 'android'],
  },
  {
    slug: 'safety-reversibility',
    area: 'Safety & Reversibility',
    exposedState: 'Unverified Ad-Hoc Tweaks',
    hardenedState: 'Granular Module / Tier Rollback',
    lead:
      'Hardening scripts fail in real squadrons when operators fear breaking dual-boot rigs, locking UEFI variables, altering DoD-managed workstations, or getting stuck with monolithic irreversible changes.',
    dwellImpact:
      'Safe, predictable auditing and single-module reversibility empower widespread voluntary adoption across enlisted and officer ranks—shrinking the soft consumer perimeter adversaries rely on.',
    pairs: [
      {
        id: 'snapshotless-script-tweaks',
        issueTitle: 'Blind Registry / Script Edits With No Restore Snapshot',
        issueSummary:
          'Manual internet registry tweaks or aggressive debloaters overwrite settings with no snapshot record distinguishing prior values from absent keys.',
        mitigationTitle: 'Read-Only Audit Default & Modular Tier/Module Rollback',
        mitigationSummary:
          'Defaults to read-only Audit mode across every OS, captures exact pre-change snapshots, and ships Invoke-GuardianRollback.ps1 / guardian-posix-rollback.sh to undo one module, Tier 2 only, or everything cleanly.',
        controlIds: 'Audit / Rollback Engine',
        adversaryPlaybook:
          'When Guardians avoid hardening because a tweak might break a dev tool or home NAS, endpoints remain at weak consumer defaults indefinitely.',
        technicalImplementation:
          'Running with zero flags performs read-only Audit only; Apply writes timestamped JSON snapshots preserving key absence/presence before changes; Rollback accepts -Module, -TierScope Tier2Only|Tier1Only|All, and -PreviewOnly.',
        verificationCommand: 'powershell.exe -NoProfile -ExecutionPolicy Bypass -File .\\hardening-suite\\Invoke-GuardianRollback.ps1 -PreviewOnly',
        rollbackAction: 'Invoke-GuardianRollback.ps1 -TierScope Tier2Only (or -Module <Name> / -TierScope All)',
      },
      {
        id: 'uefi-bootloader-brick-risk',
        issueTitle: 'Irreversible Firmware Locks & Boot/Partition Mutations',
        issueSummary:
          'Permanent firmware locks (such as RunAsPPL UEFI lock = 1), bootloader edits, or partition changes risk catastrophic recovery headaches on dual-boot or personal laptops.',
        mitigationTitle: 'Zero Boot/Firmware Edits & Software-Reversible Protections',
        mitigationSummary:
          'Uses software-reversible LSASS protection (RunAsPPL = 2, zero UEFI lock), Vulnerable Driver Blocklist, and atomic POSIX drop-in files without modifying GRUB, LUKS/FileVault, SIP, or bootloaders.',
        controlIds: 'EXP-01..05, PEXP-01..03',
        adversaryPlaybook:
          'User-mode LSASS credential dumping and Bring-Your-Own-Vulnerable-Driver attacks harvest local secrets effortlessly unless LSA protection and driver blocklists are active.',
        technicalImplementation:
          'Enforces VulnerableDriverBlocklistEnable=1 and Tier 2 RunAsPPL=2 (explicitly avoiding permanent UEFI=1), Defender PUA/Network Protection, Audit-first ASR rules, and atomic 99-guardian-* Linux sysctls.',
        verificationCommand: 'powershell.exe -NoProfile -ExecutionPolicy Bypass -File .\\hardening-suite\\Invoke-GuardianHardening.ps1 -Mode Audit -Modules ExploitCredential',
        rollbackAction: 'Invoke-GuardianRollback.ps1 -Module ExploitCredential -TierScope Tier2Only cleanly removes RunAsPPL = 2 and Block-mode ASR rules.',
      },
      {
        id: 'gfe-authority-crossing',
        issueTitle: 'Accidentally Modifying DoD-Managed GFE / NIPR / SIPR Hosts',
        issueSummary:
          'Running personal hardening scripts on government-furnished or enterprise domain-joined workstations risks conflicting with DISA STIG baseline governance.',
        mitigationTitle: 'Programmatic .mil / Domain Hard-Stop Guards',
        mitigationSummary:
          'Enforces programmatic domain and .mil/workstation boundary checks across Windows and POSIX that halt execution immediately on DoD-managed equipment.',
        controlIds: 'Authority Guardrail',
        adversaryPlaybook:
          'Confusion between personal hygiene tools and managed government endpoints slows leadership approval and creates compliance blockers.',
        technicalImplementation:
          'Pre-flight probes Win32_ComputerSystem.PartOfDomain / .mil suffix / MDM indicators on Windows and AD/FreeIPA/MDM/dnsdomainname checks on POSIX, refusing Apply unless non-DoD personal ownership holds.',
        verificationCommand: 'powershell.exe -NoProfile -ExecutionPolicy Bypass -File .\\hardening-suite\\tests\\Test-GuardianSuite.ps1',
        rollbackAction: 'Hard-stop blocks execution before any write occurs on domain/GFE systems.',
      },
      {
        id: 'onedrive-shell-profile-hijack',
        issueTitle: 'Unguarded OneDrive Shell Profiles & Invasive Mobile Tools',
        issueSummary:
          'User-writable PowerShell/Bash profiles synced via OneDrive silently run injected code across machines, while unsafe mobile scripts risk rooting or profile lockouts.',
        mitigationTitle: 'SHA-256 Shell Guard, Removable iOS DNS & Read-Only ADB',
        mitigationSummary:
          'Secures shell profiles using admin-locked SHA-256 verification (PER-02 / PPER-02), removable iOS DNS profiles (PayloadRemovalDisallowed = false), and STRICT_READ_ONLY_NON_ROOT Android checks.',
        controlIds: 'PER-01..02, PPER-01..02, STRICT_READ_ONLY_NON_ROOT',
        adversaryPlaybook:
          'Dropping a single obfuscated line inside Documents\\PowerShell\\profile.ps1 gives quiet user persistence across every terminal launch.',
        technicalImplementation:
          'Sets RemoteSigned execution policy, hashes discovered $PROFILE & Git Bash startup files into admin-locked JSON, sets PayloadRemovalDisallowed=false in .mobileconfig, and blocks all ADB flash/root/write verbs by allowlist.',
        verificationCommand: 'powershell.exe -NoProfile -ExecutionPolicy Bypass -File .\\mobile-playbooks\\scripts\\Invoke-GuardianAndroidAudit.ps1 -VerifyReadOnlyContract',
        rollbackAction: 'Run Invoke-GuardianRollback.ps1 -Module ProfileGuard or guardian-posix-rollback.sh --module shell.',
      },
    ],
    controls: [
      {
        platform: 'Windows 11',
        ids: 'PER-01 .. PER-02, EXP-01 .. EXP-05',
        detail: 'RemoteSigned + SHA-256 shell guard, VBS/HVCI/Vulnerable Driver Blocklist, reversible RunAsPPL = 2, Audit-first ASR rules, & Invoke-GuardianRollback.ps1.',
      },
      {
        platform: 'Linux & macOS',
        ids: 'PPER-01 .. PPER-02, PEXP-01 .. PEXP-03',
        detail: 'umask 027, root-owned shell SHA-256 baseline, tiered 99-guardian-* sysctl drops, zero firmware edits, & guardian-posix-rollback.sh.',
      },
      {
        platform: 'Mobile',
        ids: 'STRICT_READ_ONLY_NON_ROOT',
        detail: 'Android ADB auditor blocks write/flash verbs by allowlist; iOS .mobileconfig omits MDM supervision and unlocks user removal.',
      },
    ],
    usabilityNote:
      'Guardians can inspect posture first with zero risk and selectively unwind Tier 2 kernel/signing rules anytime if older peripherals or dev workflows need headroom.',
    rollbackNote:
      'Run Invoke-GuardianRollback.ps1 -PreviewOnly (or guardian-posix-rollback.sh --preview) first, then pick -Module, -TierScope Tier2Only, or -TierScope All.',
    relatedTrackIds: ['win11', 'posix', 'ios', 'android', 'briefings'],
  },
];
