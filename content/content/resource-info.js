// Modular registry of standalone Resource Information Pages (#/info/<slug>).
// New deliverable info briefs can be appended here cleanly one item at a time without modifying router logic.

export const RESOURCE_INFO_PAGES = [
  {
    slug: 'travel-card',
    downloadId: 'travel-card',
    filename: 'Travel-TDY-Quick-Card.md',
    shortLabel: 'Travel-TDY-Quick-Card.md',
    repoPath: 'mobile-playbooks/Travel-TDY-Quick-Card.md',
    badge: 'Mobile Travel Protocol • MOB-16',
    eyebrow: 'Standalone Resource Info Brief • Personal / BYOD Only',
    title: 'TDY & High-Risk Travel Mobile Quick-Card',
    subtitle:
      'Why a 1-Page Pre-Departure, In-Transit, and Post-Return Protocol Matters for Personally Owned Smartphones',
    metrics: 'iOS 17–18+ & Android 14–16+ • Zero Root • Zero Jailbreak • 5-Min Prep',
    summary:
      'Travel-TDY-Quick-Card.md condenses the Phase 3 mobile hardening guides (iOS-Hardening-Playbook.md and Android-Hardening-Playbook.md) into one offline, printable, five-minute operational checklist for personal smartphones during Temporary Duty (TDY), conferences, exercises, or international transit. It covers exactly what to verify before leaving home, how to lock down radios and charging on the road, and how to inspect and safely step down Tier 2 travel restrictions after returning home—without modifying DoD government-furnished equipment or rooting any device.',

    problemStatement: {
      eyebrow: 'Problem Statement & Travel Threat Model',
      headline: 'Why Travel Turns Personal Smartphones Into High-Value Targets',
      lead:
        'Adversaries do not have to defeat hardened government enclaves if they can compromise a Guardian’s unhardened personal smartphone in an airport concourse, billeting lobby, or overseas hotel—turning everyday BYOD phones into an intelligence beacon, relay node, or lever to disrupt off-network crisis coordination.',
      paragraphs: [
        'Full mobile security manuals are essential as references, but on travel day under tight packing schedules or pre-mission deadlines, dense multi-page guides get skipped. When personnel hurry through airport departures without a short sequence, the highest-leverage protections—disabling 2G downgrades, blocking untrusted auto-join Wi-Fi, carrying a USB data blocker, and ordering iOS Lockdown Mode AFTER encrypted DNS installation—are the exact steps most likely to be missed or done out of order.',
        'At the same time, high-traffic transit corridors dramatically tilt economics in favor of attackers equipped with modern exploits. Airports, hotels, rideshares, and overseas telecom roaming links expose personal phones simultaneously to rogue cellular base stations, Evil Twin Wi-Fi access points, physical USB charging kiosks, and zero-click messaging payloads—requiring zero insider access to DoD infrastructure.',
        'The Travel-TDY-Quick-Card solves the operational gap between technical knowledge and repeatable execution. By organizing 16 NSA-aligned mobile practices into three chronological stages—5 minutes before departure, clear rules while in transit, and fast integrity verification on return—every Guardian and non-cyber specialist can raise the cost and time horizon demanded of an adversary while preserving emergency communications and zero background battery drain.'
      ],
      threatVectors: [
        {
          tag: 'Cellular Intercept',
          controlIds: 'MOB-05',
          title: 'Rogue 2G Base Stations (IMSI-Catchers & SMS Blasters)',
          body:
            'By default, many consumer cellular profiles retain backward compatibility with legacy unencrypted 2G GSM signaling. Portable fake towers near transit hubs or hotels force nearby phones to downgrade from 4G/5G onto weak 2G channels to intercept traffic, track location, or push malicious smishing payloads bypassing carrier spam filters.'
        },
        {
          tag: 'Wireless & DNS Sniffing',
          controlIds: 'MOB-08 • MOB-09 • MOB-10',
          title: 'Evil Twin Wi-Fi & Unencrypted Hotel DNS Hijacking',
          body:
            'Smartphones continuously probe for remembered café, airport, and hotel SSIDs and happily accept plaintext ISP/hotel DNS replies. Attackers impersonate familiar network names to trigger silent auto-joins, harvest traffic metadata, or inject captive-portal exploits before users open a browser.'
        },
        {
          tag: 'Physical & Port Exposure',
          controlIds: 'MOB-11 • MOB-12',
          title: 'Public USB "Juice Jacking" & Lock-Screen Tampering',
          body:
            'Gate kiosks, rental-car consoles, and nightstand USB sockets expose USB data pins directly to mobile operating systems. Without locked-USB restrictions and a hardware power-only data blocker, a compromised charging port can enumerate device identifiers or attempt malicious USB protocol handshakes while locked.'
        },
        {
          tag: 'Zero-Click & Persistence',
          controlIds: 'MOB-01 • MOB-03 • MOB-04 • MOB-06 • MOB-07',
          title: 'Volatile Memory Implants & Proximity RF Leakage',
          body:
            'AI-assisted discovery accelerates non-persistent zero-click exploits against mobile browsers, WebFonts, rich attachments, Bluetooth stacks, and nearby sharing services. Without Lockdown Mode / Advanced Protection during elevated risk and weekly full reboots, memory-resident implants stay undisturbed across multi-week trips.'
        }
      ]
    },

    purposeAndDesign: [
      {
        badge: '5-Minute Field Actionability',
        title: 'Built for Travel Day, Offline Bags & Low Cognitive Load',
        body:
          'Fits on a single Markdown/print sheet divided cleanly into Before Departure, In Transit, and Post-Return checkboxes so Guardians never have to cross-reference nested menus mid-itinerary.'
      },
      {
        badge: '100% Native & Non-Root',
        title: 'Zero Jailbreak, Zero Rooting, Zero Battery Drain',
        body:
          'Every toggle relies strictly on Apple and Google native security controls (Lockdown Mode, Advanced Protection Mode, Private DNS, Disable 2G, Stolen Device / Theft Lock) with zero background agent overhead.'
      },
      {
        badge: 'Order-of-Operations Safeguard',
        title: 'Prevents the iOS Lockdown DNS Trap',
        body:
          'Activating iOS Lockdown Mode blocks installation of new configuration profiles. Stage 1 explicitly orders installing guardian-encrypted-dns.mobileconfig BEFORE toggling Lockdown Mode so Quad9 DoH DNS protection remains active during travel.'
      },
      {
        badge: 'Clean Post-Return Recovery',
        title: 'Temporary Tier 2 Surge With Permanent Tier 1 Baseline',
        body:
          'Tier 2 travel locks (Safari JIT off, sideloading off, unknown FaceTime restricted) are temporary overlays for higher-risk transit—Stage 3 explains how to audit unexpected changes and step back to everyday Tier 1 frictionlessly.'
      }
    ],

    stages: [
      {
        number: '01',
        name: 'Stage 1 — Before Departure',
        context: 'Trusted Home Network • ~5 Minutes',
        goal:
          'Close known CVEs, lock down DNS encryption in the correct order, activate Tier 2 travel defenses, and minimize stored travel data before leaving home.',
        actions: [
          {
            controlIds: 'MOB-02 • MOB-13',
            title: 'Patch OS, Baseband & Messaging Apps + Create Encrypted Home Backup',
            instruction:
              'Install every queued iOS/Android OS update, Google Play System update, and emergency E2EE messaging update, then run a clean encrypted local or end-to-end encrypted cloud backup before leaving.',
            rationale:
              'Eliminates publicly patched N-day exploits before leaving trusted bandwidth and guarantees you can cleanly factory-wipe a suspect phone on return without losing family photos or records.'
          },
          {
            controlIds: 'MOB-10',
            title: 'Install Encrypted DNS First (BEFORE Tier 2 Lockdown on iOS)',
            instruction:
              'On iOS, install guardian-encrypted-dns.mobileconfig first so Quad9 DoH is bound cleanly. On Android, verify Settings -> Network & internet -> Private DNS is set to dns.quad9.net.',
            rationale:
              'Once iOS Lockdown Mode is enabled, Apple blocks installation of configuration profiles. Installing DoH first ensures every cellular and fallback lookup resolves over encrypted TLS to a threat-blocking resolver.'
          },
          {
            controlIds: 'MOB-03 • MOB-04 • MOB-05',
            title: 'Activate Tier 2 Travel Locks & Verify 2G Disabled',
            instruction:
              'On iOS, enable Settings -> Privacy & Security -> Lockdown Mode (which automatically restricts JIT, WebFonts, unknown FaceTime, rich attachments, and 2G/3G downgrades). On Android, enable Advanced Protection Mode and confirm Allow 2G = OFF.',
            rationale:
              'Cuts off the largest browser, message-parser, APK-sideloading, and IMSI-catcher attack paths while crossing untrusted commercial networks and regional hubs.'
          },
          {
            controlIds: 'MOB-08 • MOB-12 • MOB-13',
            title: 'Prune Wi-Fi History, Sensitive Data, SIM PIN & Pack Power-Only Blocker',
            instruction:
              'Forget unused/open Wi-Fi SSIDs, remove non-essential travel-sensitive photos or documents, verify SIM PIN + carrier port-out lock, and pack your own wall adapter plus a USB-C power-only data blocker.',
            rationale:
              'Stops automatic SSID probe broadcasting, raises physical SIM-swap resistance, and eliminates reliance on untrusted public charging data pins.'
          }
        ]
      },
      {
        number: '02',
        name: 'Stage 2 — In Transit',
        context: 'Airports, Rideshares, Hotels & Shared Networks',
        goal:
          'Shrink silent wireless and USB exposure during the highest-risk travel hours while interrupting non-persistent memory implants.',
        actions: [
          {
            controlIds: 'MOB-06 • MOB-08',
            title: 'Turn Wi-Fi, Bluetooth & NFC Off Inside Full OS Settings',
            instruction:
              'Disable Wi-Fi, Bluetooth, and NFC directly inside the Settings app whenever not actively needed—never rely solely on Quick Settings / Control Center toggles or assume Airplane Mode kills Bluetooth.',
            rationale:
              'Mobile Control Center pills often only disconnect current accessories while leaving wireless radios scanning and discoverable to nearby sniffers or proximity exploits.'
          },
          {
            controlIds: 'MOB-05 • MOB-10 • MOB-12',
            title: 'Zero Public Wi-Fi & Zero Direct Public USB Ports',
            instruction:
              'Prefer carrier LTE/5G data (with 2G blocked) or your own trusted hotspot instead of hotel or airport Wi-Fi; always interpose your personal wall charger or hardware USB data blocker when charging away from quarters.',
            rationale:
              'Removes Evil Twin MITM, rogue captive portal injection, and USB data-line attack paths in a single operational habit.'
          },
          {
            controlIds: 'MOB-01',
            title: 'Execute Weekly Full Power-Off Reboots',
            instruction:
              'Perform a complete power-off and restart at least once every seven days on extended TDY—and immediately after passing through untrusted international or dense transit hubs.',
            rationale:
              'Since non-rooted mobile OSes protect verified system partitions aggressively, many modern mobile exploits remain volatile in memory. A full cold reboot forces attackers back to square one and forces repeated noisy re-exploitation.'
          },
          {
            controlIds: 'MOB-07 • MOB-11',
            title: 'Enforce Billeting & Sensitive-Space Physical OPSEC',
            instruction:
              'Never leave unlocked or unattended personal phones outside billeting safes, keep notifications hidden on the lock screen, and leave personal devices strictly outside sensitive briefings or SCIF perimeters.',
            rationale:
              'Prevents brief physical tampering, shoulder-surfed two-factor codes, and RF/acoustic risk around sensitive facilities.'
          }
        ]
      },
      {
        number: '03',
        name: 'Stage 3 — Post-Return',
        context: 'Back on Trusted Home Network',
        goal:
          'Patch any zero-day fixes shipped mid-trip, verify no unexpected profiles or certificates appeared, and safely return to low-friction daily settings.',
        actions: [
          {
            controlIds: 'MOB-01 • MOB-02',
            title: 'Apply Queued Updates & Perform a Clean Reboot at Home',
            instruction:
              'Connect to your trusted home network, install pending OS, baseband, and app patches released during travel, and reboot cleanly once updates complete.',
            rationale:
              'Closes any vulnerabilities disclosed while traveling and clears residual session state before resuming normal home workflows.'
          },
          {
            controlIds: 'MOB-15',
            title: 'Audit Unexpected Device Profiles, Apps, DNS & Certificates',
            instruction:
              'On iOS, inspect Settings -> General -> VPN & Device Management plus your Apple Account "Devices" list for unfamiliar profiles or logins. On Android, optionally connect via trusted home USB cable to run Invoke-GuardianAndroidAudit.ps1 (strictly read-only non-root check of 2G, Private DNS, third-party packages, and user CA trusts)—then turn USB Debugging OFF immediately afterward.',
            rationale:
              'Detects silent configuration profiles, unexpected CA roots, or sideloaded packages without rooting or altering device firmware.'
          },
          {
            controlIds: 'MOB-03 • MOB-04 • MOB-10',
            title: 'Keep Tier 1 Permanent; Step Down Tier 2 Only If Needed',
            instruction:
              'Leave Weekly Reboot, Disable 2G, Private DNS / DoH profile, idle Bluetooth/Wi-Fi off, Stolen Device / Theft Lock, and SIM PIN permanently active. Turn off iOS Lockdown Mode (or heavy travel restrictions) only if everyday browser/web-app compatibility requires it.',
            rationale:
              'Separates near-zero-friction daily cyber hygiene (permanent) from travel surge controls (repeatable on demand before the next TDY).'
          }
        ]
      }
    ],

    platformNotes: {
      ios: {
        platform: 'Apple iOS / iPadOS',
        versions: 'iOS 17–18+',
        keyPath: 'Settings > Privacy & Security > Lockdown Mode',
        criticalWarning:
          'CRITICAL ORDER: Install guardian-encrypted-dns.mobileconfig BEFORE turning on Lockdown Mode. Lockdown Mode intentionally blocks new configuration profile installs; PayloadRemovalDisallowed stays false so you can remove DNS anytime when Lockdown is off.',
        bullets: [
          'Lockdown Mode automatically suppresses 2G/3G fallback, Safari JIT JavaScript compilation, risky message attachments, and unknown FaceTime callers.',
          'Disable Bluetooth inside Settings > Bluetooth (not Control Center) before boarding flights or entering crowded hubs.',
          'Verify Settings > Face ID & Passcode > Accessories is OFF so locked Lightning/USB-C ports refuse data connections.'
        ]
      },
      android: {
        platform: 'Android (Pixel & Samsung One UI)',
        versions: 'Android 14–16+',
        keyPath: 'Settings > Security & privacy > Advanced protection',
        criticalWarning:
          'USB AUDITING OPSEC: Only enable USB Debugging at home over your own trusted personal Windows 11 PC when running Invoke-GuardianAndroidAudit.ps1—turn USB Debugging OFF and revoke authorizations immediately afterward.',
        bullets: [
          'Disable Allow 2G under SIM / Mobile network settings (or via Android 16 Advanced Protection) to defeat Stingray / SMS Blaster downgrades.',
          'Set Settings > Network & internet > Private DNS to dns.quad9.net or security.cloudflare-dns.com.',
          'Enable Theft Detection Lock, Offline Device Lock, and Find My Device, and keep unknown app installs / sideloading OFF.'
        ]
      }
    },

    safetyAndRollback:
      'Lightweight, non-root, fully reversible guarantee: Travel-TDY-Quick-Card.md never requests jailbreaking, unlocking bootloaders, flashing partitions, or MDM enrollment. iOS guardian-encrypted-dns.mobileconfig explicitly sets PayloadRemovalDisallowed = false for two-tap removal, Lockdown Mode reverts in one toggle + reboot, Android Private DNS and 2G settings revert individually in 5 seconds, and both Invoke-GuardianAndroidAudit.ps1 and Invoke-GuardianMobilePreTdy.ps1 pass strict non-root safety contracts verified by Test-MobileSuite.ps1 (11/11 PASS). Strictly Personal / BYOD Only—never modify DoD-issued GFE phones.',

    companionDownload: {
      id: 'mobile-pre-tdy',
      filename: 'Invoke-GuardianMobilePreTdy.ps1',
      label: 'Download Companion Pre-TDY Automation Script (Invoke-GuardianMobilePreTdy.ps1)',
      note: 'Automates supported non-root Android ADB travel toggles (Private DNS, Bluetooth/Wi-Fi scan off, 30s lock), launches exact OS screens for Allow 2G & Advanced Protection, and guides iOS DoH + Apple Shortcuts checklists.',
    },

    relatedTrackIds: ['ios', 'android'],
    relatedPostureSlug: 'mobile-baseband'
  },
  {
    slug: 'ios-dns-profile',
    downloadId: 'ios-dns-profile',
    filename: 'guardian-encrypted-dns.mobileconfig',
    shortLabel: 'guardian-encrypted-dns.mobileconfig',
    repoPath: 'mobile-playbooks/ios/guardian-encrypted-dns.mobileconfig',
    badge: 'iOS Encrypted DNS Profile • MOB-10',
    eyebrow: 'Standalone Resource Info Brief • Personal / BYOD iOS Only',
    title: 'Guardian Encrypted DNS (Quad9 DoH) Profile',
    subtitle:
      'System-Wide DNS-over-HTTPS Protection for Personal iPhones & iPads Without Jailbreaking, MDM Locks, or Battery-Draining VPN Apps',
    metrics: 'iOS 17–18+ & iPadOS • Apple XML .mobileconfig • 0% Background App Drain • User-Removable',
    summary:
      'guardian-encrypted-dns.mobileconfig is a lightweight, 56-line native Apple XML Property List configuration profile (not a daemon script or third-party VPN app) that hooks directly into iOS’s built-in DNS subsystem. Once installed, iOS routes every domain lookup system-wide—across Wi-Fi and cellular—through encrypted DNS-over-HTTPS (DoH) to Quad9 (https://dns.quad9.net/dns-query) using pre-bound IPv4/IPv6 bootstrap addresses so hotel routers, airport hotspots, and cellular middleboxes cannot observe, alter, or hijack queries. Because PayloadRemovalDisallowed stays false and no MDM payload exists, Guardians keep 100% physical ownership and can toggle or remove the profile anytime.',

    problemStatement: {
      eyebrow: 'Problem Statement & DNS Exposure Threat Model',
      headline: 'Why Unencrypted Default iOS DNS Leaks Every Move on Wi-Fi and Cellular',
      lead:
        'Out of the box, consumer iOS devices broadcast DNS queries in cleartext UDP port 53 to whatever local router, airport portal, coffee shop, or mobile gateway DHCP hands them—letting passive listeners log app activity and forge malicious destinations even before encrypted HTTPS connections begin.',
      paragraphs: [
        'Every time a personal smartphone checks weather, opens email, fetches an emergency coordination app, or loads a browser link, its very first step is translating a domain name into an IP address. On consumer stock settings, those DNS requests leave the radio unencrypted over UDP/53, giving local network operators, compromised transit routers, and roaming middleboxes a real-time ledger of every service the device contacts and a trivial path to answer with spoofed IP addresses.',
        'Installing commercial third-party DNS or local VPN wrapper apps introduces another problem: background memory/battery consumption, opaque commercial telemetry policies, and virtual VPN slot conflicts when a Guardian actually needs a trusted personal VPN. Many service members either leave unencrypted DNS exposed or abandon noisy add-on apps entirely.',
        'guardian-encrypted-dns.mobileconfig eliminates both weaknesses by invoking Apple’s own native com.apple.dnsSettings.managed framework directly in the OS network stack. With zero background processes, zero battery penalty, hardcoded Quad9 bootstrap IPs to defeat initial resolution hijacking, and built-in malware/phishing domain blocking at the resolver, it raises adversary time and exploit complexity across personal iOS devices while remaining completely non-root and reversible.'
      ],
      threatVectors: [
        {
          tag: 'Metadata Harvesting',
          controlIds: 'MOB-10',
          title: 'Cleartext UDP/53 Profiling Across Wi-Fi & Cellular Gateways',
          body:
            'Standard DHCP-assigned resolvers receive unencrypted domain names from every background app on the device. Untrusted hotel networks, airport hotspots, and ISP middleboxes can trivially build behavioral timelines and map which emergency communication or travel tools a Guardian uses.'
        },
        {
          tag: 'Traffic Redirection',
          controlIds: 'MOB-08 • MOB-10',
          title: 'Local DNS Spoofing & Captive-Portal Injection',
          body:
            'Because unencrypted UDP DNS carries zero cryptographic server authentication, an attacker sharing the same local subnet can race legitimate replies and steer HTTP/link fetches toward adversary-controlled phishing portals or browser parser exploits.'
        },
        {
          tag: 'Bootstrap Hijack',
          controlIds: 'MOB-10',
          title: 'DNS Bootstrap Loops & Fallback to Hostile Local Resolvers',
          body:
            'If an encrypted DNS configuration relies solely on a hostname URL without fallback server IP addresses, iOS must ask the untrusted local DHCP resolver how to locate the DoH server first—creating an exploitable chicken-and-egg window where an attacker can blackhole or downgrade lookups.'
        },
        {
          tag: 'Malware & Phishing C2',
          controlIds: 'MOB-10 • MOB-14',
          title: 'Direct Resolution of Known Spyware & Phishing Infrastructure',
          body:
            'Stock consumer DNS servers faithfully resolve domains flagged for active phishing campaigns, exploit kits, and command-and-control callbacks. Filtering known malicious domains at the Quad9 recursive layer adds an automatic, zero-CPU tripwire before a socket ever connects.'
        }
      ]
    },

    togglesSummary: {
      eyebrow: 'iOS System State Changes',
      heading: 'Exact Toggles Turned On, Bypassed & Left Untouched',
      onChip: 'Turned On / Enforced',
      onHeading: 'Active Protections Applied by This Profile',
      offChip: 'Turned Off / Bypassed',
      offHeading: 'Weak Defaults Blocked & Lock Flags Kept Off',
      untouchedChip: 'Explicitly Untouched • Zero Invasive Access',
      untouchedHeading: 'What This Configuration Never Touches on Your iPhone or iPad',
      turnedOn: [
        {
          setting: 'System-Wide Encrypted DNS Profile',
          path: 'Settings > General > VPN & Device Management > DNS',
          state: 'ACTIVE (Quad9 DoH)',
          detail:
            'Switches iOS active DNS management from local DHCP Automatic to "Guardian Encrypted DNS (Quad9 DoH)" across all apps and system daemons.'
        },
        {
          setting: 'DNS-over-HTTPS (TLS-Encrypted Transport)',
          path: 'DNSSettings.DNSProtocol -> HTTPS',
          state: 'ON (TCP/443 HTTPS)',
          detail:
            'Wraps all system DNS lookups in verified HTTPS encryption to https://dns.quad9.net/dns-query over both Wi-Fi and LTE/5G cellular connections.'
        },
        {
          setting: 'Pre-Bound Dual-Stack Resolver Bootstrap IPs',
          path: 'DNSSettings.ServerAddresses (IPv4 & IPv6)',
          state: 'BOUND (4 IPs)',
          detail:
            'Pins 9.9.9.9, 149.112.112.112, 2620:fe::fe, and 2620:fe::9 so iOS establishes TLS straight to Quad9 without querying local router DNS first.'
        },
        {
          setting: 'Resolver-Layer Threat Blocking',
          path: 'Quad9 Recursive Resolver Filtering',
          state: 'ON (Native Resolver)',
          detail:
            'Blocks lookups for confirmed malware, spyware C2, and phishing domains inside Quad9’s resolver without scanning device files or draining battery.'
        }
      ],
      turnedOff: [
        {
          setting: 'Unencrypted DHCP / ISP UDP Port 53 Lookups',
          path: 'Stock Automatic Local Resolver Fallback',
          state: 'BYPASSED / OFF',
          detail:
            'Prevents Wi-Fi routers, public hotspots, and transit gateways from reading domain requests in plaintext or injecting unauthenticated UDP DNS answers.'
        },
        {
          setting: 'MDM Profile Removal Lock',
          path: 'PayloadRemovalDisallowed -> false',
          state: 'LOCK OFF (Removable)',
          detail:
            'Explicitly keeps profile removal locks turned OFF so Guardians can delete the profile cleanly in two taps whenever desired.'
        }
      ],
      untouched: [
        {
          setting: 'Zero MDM Device Supervision',
          detail:
            'Contains zero com.apple.mdm payloads; no organization or server can remotely lock, wipe, locate, or configure your personal iPhone.'
        },
        {
          setting: 'Zero Custom Root CA / TLS Interception',
          detail:
            'Installs zero certificate authority payloads—end-to-end TLS encryption for banking, Signal, iMessage, and HTTPS sites remains strictly untouched.'
        },
        {
          setting: 'Zero VPN Tunnel Hijacking',
          detail:
            'Uses iOS’s dedicated native DNS settings slot rather than a dummy local VPN tunnel, leaving your personal VPN app free to run cleanly alongside zero battery overhead.'
        },
        {
          setting: 'Zero Other Settings Altered Automatically',
          detail:
            'Does not alter iOS Lockdown Mode, passcodes, AirDrop, Bluetooth, or cellular 2G switches—those stay under explicit Guardian toggle control.'
        }
      ]
    },

    elementsSectionEyebrow: 'Main-Point-by-Main-Point Bundle Anatomy',
    elementsSectionTitle: 'Every Configuration Directive Inside the Profile Explained',
    elementBreakdown: [
      {
        number: '01',
        xmlKey: 'Top-Level Profile Envelope',
        controlIds: 'BYOD Metadata • PayloadVersion 1',
        title: 'Profile Identity, Organization Scope & Unique Manifest Identifiers',
        snippet:
          '<key>PayloadDisplayName</key>\n<string>Guardian Encrypted DNS (Quad9 DoH)</string>\n<key>PayloadIdentifier</key>\n<string>org.guardian-hygiene.encrypted-dns-quad9</string>\n<key>PayloadOrganization</key>\n<string>Guardian Personal Cyber Hygiene Baseline (UNCLASSIFIED / BYOD Only)</string>\n<key>PayloadType</key>\n<string>Configuration</string>\n<key>PayloadUUID</key>\n<string>9F4A2C1E-7B83-4D6A-9E21-5C84A1B730D2</string>',
        whatItDoes:
          'Declares standard Apple Configuration envelope metadata so iOS Settings recognizes the file cleanly under VPN & Device Management, labels its exact BYOD Unclassified scope, and tracks upgrades safely without conflicting with any other profiles.',
        hardeningFocus:
          'Replaces opaque third-party configuration files with a deterministic, inspectable open XML envelope carrying zero organizational telemetry or tracking identifiers.'
      },
      {
        number: '02',
        xmlKey: 'PayloadRemovalDisallowed',
        controlIds: 'Reversible • Instant Undo',
        title: 'Mandatory User-Controlled Removability Flag (<false/>)',
        snippet:
          '<key>PayloadRemovalDisallowed</key>\n<false/>',
        whatItDoes:
          'Explicitly instructs iOS never to lock or pin this configuration profile against deletion by the device owner, preserving full physical control inside Settings.',
        hardeningFocus:
          'Hard structural safeguard guaranteeing the profile can never mimic MDM lock-in or trap a Guardian if a legacy hotel portal requires temporarily stepping back to stock DNS.'
      },
      {
        number: '03',
        xmlKey: 'PayloadType: com.apple.dnsSettings.managed',
        controlIds: 'MOB-10 • Native OS Stack',
        title: 'Apple Native Managed DNS System Hook (Zero Third-Party Daemons)',
        snippet:
          '<key>PayloadType</key>\n<string>com.apple.dnsSettings.managed</string>\n<key>PayloadDisplayName</key>\n<string>Encrypted DNS (Quad9 HTTPS)</string>\n<key>PayloadIdentifier</key>\n<string>org.guardian-hygiene.dns.3C7E91B4-2A58-4F19-A6D0-8B4E12C957F4</string>',
        whatItDoes:
          'Binds directly to Apple’s native encrypted DNS API across the entire operating system rather than spawning a dummy local VPN process or background app.',
        hardeningFocus:
          'Enforces encryption across third-party apps and background OS services while keeping CPU/battery draw at 0% and avoiding untrusted App Store DNS utilities.'
      },
      {
        number: '04',
        xmlKey: 'DNSSettings: DNSProtocol & ServerURL',
        controlIds: 'MOB-10 • Quad9 DoH',
        title: 'TLS-Authenticated DNS-over-HTTPS Transport & Endpoint',
        snippet:
          '<key>ServerName</key>\n<string>Quad9 Encrypted DNS (DoH)</string>\n<key>DNSSettings</key>\n<dict>\n  <key>DNSProtocol</key>\n  <string>HTTPS</string>\n  <key>ServerURL</key>\n  <string>https://dns.quad9.net/dns-query</string>',
        whatItDoes:
          'Switches DNS resolution from unauthenticated plaintext UDP port 53 to verified HTTPS (TCP port 443) pointing strictly to Quad9’s non-commercial threat-blocking DoH endpoint.',
        hardeningFocus:
          'Eliminates passive Wi-Fi/carrier DNS sniffing and local UDP spoofing while dropping resolution of known phishing and malware C2 infrastructure before connections establish.'
      },
      {
        number: '05',
        xmlKey: 'DNSSettings: ServerAddresses',
        controlIds: 'MOB-10 • Anti-Bootstrap Hijack',
        title: 'Hardcoded Dual-Stack IPv4 & IPv6 Resolver Bootstrap Addresses',
        snippet:
          '<key>ServerAddresses</key>\n<array>\n  <string>9.9.9.9</string>\n  <string>149.112.112.112</string>\n  <string>2620:fe::fe</string>\n  <string>2620:fe::9</string>\n</array>',
        whatItDoes:
          'Supplies primary and secondary Anycast IPv4 and IPv6 addresses directly alongside the HTTPS URL so iOS can reach Quad9 immediately upon joining any new network.',
        hardeningFocus:
          'Closes the classic initial-connection race condition verified offline by Test-MobileSuite.ps1: iOS never has to trust a rogue router’s UDP DNS just to look up dns.quad9.net.'
      },
      {
        number: '06',
        xmlKey: 'PayloadDescription & Sequencing',
        controlIds: 'MOB-03 • MOB-10 Ordering Guard',
        title: 'Lockdown Mode Ordering Rule & Open-Source Hash Verification',
        snippet:
          '<key>PayloadDescription</key>\n<string>Configures system-wide Encrypted DNS (Quad9 DNS-over-HTTPS) for personally owned iOS endpoints. Install BEFORE turning on Lockdown Mode.</string>',
        whatItDoes:
          'Documents the exact installation dependency directly inside the iOS profile preview screen and supports cryptographic SHA-256 verification before installation.',
        hardeningFocus:
          'Prevents Guardians from accidentally locking themselves out by enabling iOS Lockdown Mode first (which blocks new profile installs) and explains why self-audited open XML profiles show "Not Signed" in iOS unless developer-signed.'
      }
    ],

    purposeAndDesign: [
      {
        badge: 'Zero Battery Overhead',
        title: 'System-Native Encryption Without VPN Wrapper Bloat',
        body:
          'Runs inside iOS’s own networking daemon instead of holding open a virtual VPN loop—giving budget/older iPhones encrypted DNS at 0% extra battery or RAM cost.'
      },
      {
        badge: 'Cryptographic Integrity',
        title: 'Inspectable 56-Line XML Matching SHA256SUMS.txt',
        body:
          'Every line of the profile is plain XML text validated offline by Test-MobileSuite.ps1. iOS labels self-hosted unsigned profiles "Not Signed"—verifying against SHA256SUMS.txt guarantees zero tampering.'
      },
      {
        badge: 'TDY Readiness Coupling',
        title: 'Pairs Cleanly With iOS Lockdown Mode (When Installed First)',
        body:
          'Install the .mobileconfig once before travel, verify it under VPN & Device Management > DNS, and then toggle Lockdown Mode on/off for TDY without losing encrypted DNS.'
      },
      {
        badge: '2-Tap Off-Ramp',
        title: 'Never Traps Captive Portals or Local Home Hardware',
        body:
          'If an airline Wi-Fi portal requires raw local DHCP momentarily, switch Settings > General > VPN & Device Management > DNS to Automatic or tap Remove Profile anytime.'
      }
    ],

    stagesSectionEyebrow: 'Installation, Verification & Removal Workflow',
    stagesSectionTitle: 'How to Verify, Install, Confirm & Undo on Personal iOS',

    stages: [
      {
        number: '01',
        name: 'Stage 1 — Verify Hash & Sequence Before Lockdown Mode',
        context: 'Before Installing • ~1 Minute',
        goal:
          'Confirm cryptographic integrity against the Release Kit manifest and ensure Apple Lockdown Mode is temporarily OFF before importing.',
        actions: [
          {
            controlIds: 'MOB-03 • MOB-10',
            title: 'Confirm Lockdown Mode Is OFF During Initial Profile Install',
            instruction:
              'Check Settings -> Privacy & Security -> Lockdown Mode. If it is already ON, turn it off for two minutes so iOS allows configuration profile installation, then turn it back ON afterward.',
            rationale:
              'Apple blocks new .mobileconfig imports while Lockdown Mode is active as a defense against forced MDM enrollment. Installing DoH first lets both protections run together.'
          },
          {
            controlIds: 'SHA-256 Verify',
            title: 'Verify Profile Integrity & Transfer Safely to Your Personal iPhone',
            instruction:
              'Compare the downloaded guardian-encrypted-dns.mobileconfig SHA-256 hash against SHA256SUMS.txt (or the SHA-256 indicator shown on download), then open it via Files, iCloud Drive, or AirDrop on your personal iPhone.',
            rationale:
              'Because this community profile does not embed a third-party commercial Apple Developer certificate, iOS displays "Not Signed" in Settings—hash verification proves the XML matches our audited baseline byte for byte.'
          }
        ]
      },
      {
        number: '02',
        name: 'Stage 2 — Install Profile & Confirm Active Quad9 DoH Routing',
        context: 'iOS Settings App • ~1 Minute',
        goal:
          'Move the downloaded profile out of the staging queue, activate native HTTPS DNS resolution, and verify Settings shows it bound.',
        actions: [
          {
            controlIds: 'MOB-10',
            title: 'Approve Downloaded Profile Under VPN & Device Management',
            instruction:
              'Open Settings -> tap "Profile Downloaded" (or Settings -> General -> VPN & Device Management) -> tap "Guardian Encrypted DNS (Quad9 DoH)" -> Install -> enter your device passcode -> confirm Install.',
            rationale:
              'Apple requires local device-owner passcode confirmation for every manually installed configuration profile, preventing silent remote installation.'
          },
          {
            controlIds: 'MOB-10 • Verify',
            title: 'Verify Active Binding Under DNS & Re-Enable Travel Lockdown If Needed',
            instruction:
              'Open Settings -> General -> VPN & Device Management -> DNS and confirm "Guardian Encrypted DNS (Quad9 DoH)" has a checkmark. If traveling or on TDY, you may now enable Settings -> Privacy & Security -> Lockdown Mode cleanly.',
            rationale:
              'Confirms system-wide HTTPS DNS enforcement across Wi-Fi and cellular before entering untrusted airport, hotel, or conference networks.'
          }
        ]
      },
      {
        number: '03',
        name: 'Stage 3 — Captive-Portal Temporary Pause or Complete Removal',
        context: 'Anytime Needed • 2 Taps',
        goal:
          'Step back temporarily for strict captive portals or cleanly remove the profile with zero lingering system changes.',
        actions: [
          {
            controlIds: 'Usability Bypass',
            title: 'Switch Temporarily to Automatic Only If an In-Flight Portal Stalls',
            instruction:
              'If a hotel or airline login splash screen refuses to open under DoH, go to Settings -> General -> VPN & Device Management -> DNS -> select Automatic to sign in, then switch right back to Guardian Encrypted DNS (Quad9 DoH).',
            rationale:
              'Lets you bypass restrictive captive-portal interceptors cleanly for 30 seconds without deleting your hardened configuration.'
          },
          {
            controlIds: 'PayloadRemovalDisallowed=false',
            title: 'Remove Completely in Two Taps Anytime',
            instruction:
              'Go to Settings -> General -> VPN & Device Management -> tap "Guardian Encrypted DNS (Quad9 DoH)" -> tap "Remove Profile" and confirm your passcode.',
            rationale:
              'Demonstrates true zero lock-in: all system DNS routing immediately reverts to Apple stock defaults with zero leftover files or daemons.'
          }
        ]
      }
    ],

    safetyAndRollback:
      'Zero-MDM, non-jailbreaking, and 100% removable: guardian-encrypted-dns.mobileconfig contains only com.apple.dnsSettings.managed with PayloadRemovalDisallowed set to false and zero root CA certificates or supervision locks. Schema, DoH URL, and 4-address bootstrap fallback rules are continuously verified offline by Test-MobileSuite.ps1 (8/8 PASS). Strictly Personal / BYOD Only—never install manual profiles on DoD-managed GFE devices.',

    relatedTrackIds: ['ios'],
    relatedPostureSlug: 'mobile-baseband',
    relatedPostureLabel: 'Inspect Mobile Baseband & DNS Posture Brief'
  },
  {
    slug: 'win11-main',
    downloadId: 'win11-main',
    filename: 'Invoke-GuardianHardening.ps1',
    shortLabel: 'Invoke-GuardianHardening.ps1',
    repoPath: 'hardening-suite/Invoke-GuardianHardening.ps1',
    badge: 'Windows 11 Orchestrator • 24 FOR508 Controls',
    eyebrow: 'Standalone Script Info Brief • Personal / BYOD Windows 11 Only',
    title: 'Windows 11 24-Control Hardening Orchestrator',
    subtitle:
      'Universal PowerShell 5.1 Suite Delivering 12-Month FOR508 Telemetry, Wi-Fi/SMB Hardening & Reversible Kernel Protections Across Personal Desktops & Laptops',
    metrics: 'Windows 11 Home / Pro / Edu / Ent • PowerShell 5.1 • Read-Only Audit Default • 12/12 Tests',
    summary:
      'Invoke-GuardianHardening.ps1 is the modular PowerShell 5.1 orchestrator governing 24 SANS FOR508 / GIAC GCFA hardening controls across five independent modules (Logging, ProfileGuard, NetworkWifi, ExploitCredential, and ForensicReadiness). By default, running the script with zero parameters executes a strictly read-only Audit pass that scores the PC and writes a JSON/Markdown scorecard without changing any OS setting. When invoked with -Mode Apply, it distinguishes Standard (all Guardians) from FOR508Full (cyber operators), adapts wireless rules by Desktop vs. Laptop role, records timestamped pre-change snapshots + DPAPI Wi-Fi backups, enforces RunAsPPL = 2 without permanent UEFI firmware locks, and pairs with Invoke-GuardianRollback.ps1 for single-module or single-tier reversal anytime.',

    problemStatement: {
      eyebrow: 'Problem Statement & Windows 11 Threat Model',
      headline: 'Why Stock Windows 11 Consumer Defaults Fail Personal Guardians & Aid Adversary Pivoting',
      lead:
        'A fresh Windows 11 Home or Pro laptop is tuned for effortless home sharing and silent auto-reconnection, not adversary resistance—combining 15–20 MB circular event logs that overwrite initial access clues in hours with permissive wireless/broadcast responders and exposed credential boundaries.',
      paragraphs: [
        'Modern adversaries pair AI-assisted bug discovery with protocol fuzzing across legacy Windows networking and consumer defaults. On a stock personal laptop, small circular logs wipe Security, PowerShell, and Task Scheduler evidence almost immediately, while Windows hard-caps C:\\Windows\\Prefetch at 1,024 .pf files so extended forensic timelines vanish even on lightly used systems.',
        'At the network edge, cloud-synced Wi-Fi profiles silently probe for remembered hotel or airport SSIDs, local name-resolution listeners (LLMNR, mDNS, NetBIOS) answer credential-poisoning tools on shared subnets, and unhardened wireless NIC bindings advertise file-sharing services over public Wi-Fi—multiplying adversary reach without ever touching a government workstation.',
        'Invoke-GuardianHardening.ps1 closes these weak consumer defaults systematically while respecting hardware limits and user convenience: unsupported Pro/Enterprise controls on Windows 11 Home report NOT_APPLICABLE_EDITION gracefully instead of erroring, single-drive laptops fall back cleanly to ACL-locked C:\\ProgramData\\Guardian-DFIR\\Archive, and nothing ever edits bootloaders, partitions, BitLocker keys, or DoD-managed domains.'
      ],
      threatVectors: [
        {
          tag: 'Forensic Blind Spots',
          controlIds: 'LOG-01 .. LOG-09',
          title: 'Hours-Long Log Rollover & Missing Command-Line Telemetry',
          body:
            'Default 15–20 MB logs overwrite rapidly under background OS noise, process creation omits command arguments (4688), PowerShell script block logging stays unconfigured, and the 1,024-file Prefetch cap evicts older LOLBin execution history.'
        },
        {
          tag: 'Profile Persistence',
          controlIds: 'PER-01 .. PER-02',
          title: 'Unguarded PowerShell & User-Writable Startup Hijacking',
          body:
            'Permissive execution policies leave internet-tagged downloads unchecked, while PowerShell and Git Bash startup profiles (especially inside synced OneDrive Documents folders) can be silently backdoored without admin tamper verification.'
        },
        {
          tag: 'Wireless & Broadcast Poisoning',
          controlIds: 'NET-01 .. NET-06',
          title: 'Auto-Join Evil Twins, LLMNR/NetBIOS Relays & Null-Session SMB',
          body:
            'Synced open SSIDs invite automated association on travel Wi-Fi; active LLMNR, mDNS, and NetBIOS broadcast listeners leak hashes to local responders; and legacy NTLMv1/SMBv1/guest/anonymous SMB paths plus RemoteRegistry expose local endpoints.'
        },
        {
          tag: 'Kernel & LSASS Exposure',
          controlIds: 'EXP-01 .. EXP-05 • FOR-01..02',
          title: 'Unprotected Credential Memory, BYOVD Drivers & Missing Readiness Checks',
          body:
            'Without the Vulnerable Driver Blocklist, WDigest disabled, Defender PUA/Network Protection, ASR telemetry, and reversible LSASS PPL protection, post-exploitation tools dump credentials directly from lsass.exe or load vulnerable third-party IO drivers.'
        }
      ]
    },

    togglesSummary: {
      eyebrow: 'Windows 11 System State Changes',
      heading: 'Exact Controls Turned On, Blocked & Explicitly Untouched',
      onChip: 'Turned On / Enforced',
      onHeading: 'Forensic Telemetry, Integrity & Protocol Defenses Enabled',
      offChip: 'Turned Off / Restricted',
      offHeading: 'Unsafe Consumer Defaults & Legacy Protocols Disabled',
      untouchedChip: 'Explicitly Untouched • Lightweight & Zero DoD Interference',
      untouchedHeading: 'Safeguards & Boundaries Preserved by Hard Guardrails',
      turnedOn: [
        {
          setting: '12-Month AutoBackup Logs, Daily Archiver & Prefetch Delta Task',
          path: 'LOG-01 .. LOG-04 -> wevtutil (/rt:true /ab:true) + Invoke-GuardianArchive.ps1',
          state: 'ON (365-Day Retention)',
          detail:
            'Expands Security (256 MB), PowerShell, System, Application, TaskScheduler, and WMI caps (plus Tier 2 Defender, CodeIntegrity, BITS, RDP LSM, Firewall logs) with compressed daily .evtx/.pf snapshots and 10 GB free-space safety pruning.'
        },
        {
          setting: 'Command-Line Process (4688) & PowerShell Script Block (4104/4103)',
          path: 'LOG-05 • LOG-07 (Tier 2 adds LOG-06 4689 Termination & Extended auditpol)',
          state: 'ON (Full Lineage)',
          detail:
            'Enables ProcessCreationIncludeCmdLine_Enabled = 1 and PowerShell 4104/4103 telemetry using locale-independent auditpol GUIDs so LOLBins and decoded loaders leave clear forensic proof.'
        },
        {
          setting: 'RemoteSigned Execution Policy & Schema v2 SHA-256 Profile Guard',
          path: 'PER-01 • PER-02 -> $PSHOME\\profile.ps1 + profile-hash.json',
          state: 'ON (SHA-256 Verified)',
          detail:
            'Blocks unsigned Zone.Identifier downloads while keeping local authoring smooth, and checks PowerShell (including OneDrive-redirected profiles) + Git Bash startup files against admin-locked hashes before execution.'
        },
        {
          setting: 'NTLMv2 Only, Default-Deny Firewall, BYOVD Blocklist, Defender & RunAsPPL = 2',
          path: 'NET-04 • NET-05 • EXP-01 .. EXP-04',
          state: 'ON (Tier 1 + Tier 2 PPL)',
          detail:
            'Enforces LmCompatibilityLevel = 5, Defender Firewall DefaultInboundAction = Block, VulnerableDriverBlocklistEnable = 1, PUA + Network Protection + ASR Audit (Tier 2 optional Block), and reversible RunAsPPL = 2 (no UEFI lock).'
        }
      ],
      turnedOff: [
        {
          setting: 'Auto-Joining Public Wi-Fi, Open SSIDs & Wired-Up Desktop Wireless',
          path: 'NET-01 (WLAN AutoConfig + netsh Manual Mode / MAC Rotation)',
          state: 'OFF / PURGED',
          detail:
            'Laptops purge legacy/open synced profiles and set ConnectionMode=manual, autoSwitch=no, Randomization=daily; Desktops enforce allow-list + denyall and disable the Wi-Fi NIC when Ethernet is Up.'
        },
        {
          setting: 'Wi-Fi File-Sharing Bindings, Wake-on-WLAN, LLMNR, mDNS & NetBIOS',
          path: 'NET-02 • NET-03 (Wi-Fi NIC only — wired & VMware virtual NICs kept)',
          state: 'DISABLED ON WI-FI',
          detail:
            'Unbinds ms_server, ms_msclient, vmware_bridge, LLDP/LLTD only on the Wi-Fi adapter and disables EnableMulticast, EnableMDNS, and NetbiosOptions = 2 to neutralize local subnet poisoning.'
        },
        {
          setting: 'SMBv1, Insecure Guest Auth, Null-Session Enumeration, WDigest & RemoteRegistry',
          path: 'NET-04 • NET-06 • EXP-02',
          state: 'OFF / RESTRICTED',
          detail:
            'Blocks SMBv1, AllowInsecureGuestAuth = 0, RestrictAnonymous = 1, RestrictNullSessAccess = 1, disables RemoteRegistry service, and sets WDigest UseLogonCredential = 0 (Tier 2 adds SMB signing).'
        },
        {
          setting: 'Plaintext PowerShell Keystroke Transcription',
          path: 'LOG-08 (-EnableTranscription)',
          state: 'OFF BY DEFAULT',
          detail:
            'Deliberately left disabled unless explicitly opted into with -EnableTranscription so API tokens or secrets pasted into developer consoles are never flushed unencrypted to disk.'
        }
      ],
      untouched: [
        {
          setting: 'DoD NIPR, SIPR, .mil Domains & Managed GFE Systems',
          detail:
            'Assert-GuardianExecutionBoundary (PRE-01) hard-blocks .mil domains and Active Directory systems unless a personal non-.mil lab explicitly passes -AllowDomainJoinedLab.'
        },
        {
          setting: 'Boot Configuration, Partitions, BitLocker Keys & UEFI Variables',
          detail:
            'Zero bcdedit, diskpart, BitLocker protector, or permanent UEFI firmware mutations—EXP-02 uses reversible RunAsPPL = 2 rather than UEFI-locked 1.'
        },
        {
          setting: 'Wired Ethernet, VMware Virtual Adapters & Local Dev Scripts',
          detail:
            'NET-02 isolates only physical Wi-Fi adapters while leaving wired Ethernet and VM bridges intact, and RemoteSigned lets Guardians write/run local unsigned scripts seamlessly.'
        },
        {
          setting: 'Zero Live Changes Under Default Audit / DryRun Execution',
          detail:
            'Running Invoke-GuardianHardening.ps1 with no arguments runs read-only -Mode Audit (never modifies registry, services, Wi-Fi profiles, or scheduled tasks).'
        }
      ]
    },

    elementsSectionEyebrow: 'Main-Point-by-Main-Point Suite Architecture',
    elementsSectionTitle: 'Every Stage & Control Module Inside the Windows 11 Suite Explained',
    elementBreakdown: [
      {
        number: '01',
        xmlKey: 'Invoke-GuardianHardening.ps1 • Preflight',
        controlIds: 'PRE-01 .. PRE-03 • Lib/Common.ps1',
        title: 'Boundary, Edition, Chassis Role & Single-Drive Archive Discovery',
        snippet:
          '$hostProfile = Get-GuardianHostProfile -RequestedRole $DeviceRole\nAssert-GuardianExecutionBoundary -Mode $Mode -HostProfile $hostProfile -AllowDomainJoinedLab:$AllowDomainJoinedLab\n$archivePlan = Resolve-GuardianArchiveRoot -RequestedArchiveRoot $ArchiveRoot -ProfileConfig $profileConfig',
        whatItDoes:
          'Inspects Windows 11 edition (Home vs. Pro/Enterprise), detects Desktop vs. Laptop hardware chassis/battery, blocks .mil/domain endpoints from accidental mutation, and selects secondary fixed storage or falls back cleanly to ACL-locked C:\\ProgramData\\Guardian-DFIR\\Archive.',
        hardeningFocus:
          'Guarantees non-destructive Audit defaults, safe cross-edition compatibility (NOT_APPLICABLE_EDITION instead of script crashes), and hard policy containment strictly to Personal / BYOD PCs.'
      },
      {
        number: '02',
        xmlKey: 'modules/01-Logging.ps1',
        controlIds: 'LOG-01 .. LOG-09 • Sysmon Optional',
        title: '12-Month AutoBackup Logs, Prefetch Delta Archiving & LOLBin Telemetry',
        snippet:
          '.\\Invoke-GuardianHardening.ps1 -Mode Apply -Profile FOR508Full [-InstallSysmon] [-EnableTranscription]\n# Security 256MB + PS 4104/4103 + 4688 CmdLine + daily SYSTEM archive + 365-day pruning',
        whatItDoes:
          'Expands core and Tier 2 Windows Event Log channels with native AutoBackup, deploys an ACL-locked daily scheduled archival worker for .evtx logs and .pf delta zips, enables 4688 command lines & PowerShell 4104/4103, and optionally binds pinned Sysmon XML telemetry.',
        hardeningFocus:
          'Eliminates adversary dwell-time hiding inside Windows’ 15–20 MB circular logs and 1,024-file Prefetch eviction window, shrinking post-breach detection and reconstruction gaps at ~1–3 GB/year.',
        deepLinks: [
          {
            href: '#/posture/forensic-evidence/circular-evtx-rollover?mode=hardened',
            label: 'Open Expanded 12-Month AutoBackup & Guardian DFIR Brief'
          },
          {
            href: '#/posture/forensic-evidence/blind-process-powershell?mode=hardened',
            label: 'Open Expanded 4688 / PowerShell & Sysmon LOLBin Brief'
          }
        ]
      },
      {
        number: '03',
        xmlKey: 'modules/02-ProfileGuard.ps1',
        controlIds: 'PER-01 .. PER-02 • Schema v2',
        title: 'RemoteSigned Policy & SHA-256 PowerShell / Git Bash Startup Guard',
        snippet:
          '# Enforces LocalMachine RemoteSigned + admin-locked $PSHOME\\profile.ps1\n# Hashes dynamic $PROFILE paths (including OneDrive redirection) & Git Bash bash.bashrc',
        whatItDoes:
          'Locks PowerShell execution policy to RemoteSigned and establishes a Schema v2 SHA-256 verification baseline covering PowerShell and Git Bash startup profiles plus forbidden shadow file paths.',
        hardeningFocus:
          'Detects silent startup persistence backdoors injected into user-writable shell or OneDrive directories immediately before shell code executes.'
      },
      {
        number: '04',
        xmlKey: 'modules/03-NetworkWifi.ps1',
        controlIds: 'NET-01 .. NET-06 • Role-Aware',
        title: '5-Layer Wireless, Broadcast Poisoning, SMB/NTLM & Firewall Hardening',
        snippet:
          '# Snapshot + DPAPI Wi-Fi XML backup -> WLAN Manual/MAC Rotation -> Unbind ms_server on Wi-Fi\n# Disable LLMNR/mDNS/NetBIOS -> NTLMv2 + SMB1 Off + RestrictAnonymous=1 -> Inbound FW Block',
        whatItDoes:
          'Wraps netsh UTF-8 encoding cleanly for Unicode SSIDs, isolates Desktop wired-up wireless or sets Laptop manual join + daily MAC rotation, unbinds Wi-Fi lateral sharing, shuts off LLMNR/mDNS/NetBIOS, blocks guest/anonymous SMB & NTLMv1, closes Inbound Firewall defaults, and disables RemoteRegistry.',
        hardeningFocus:
          'Drastically increases attacker effort and time-horizon on airport, hotel, and home networks while keeping existing home LAN SMB and explicit outbound app traffic smooth.'
      },
      {
        number: '05',
        xmlKey: 'modules/04-ExploitCredential.ps1',
        controlIds: 'EXP-01 .. EXP-05 • Reversible PPL',
        title: 'VBS/HVCI, BYOVD Blocklist, LSASS PPL=2 & Defender ASR Safeguards',
        snippet:
          '# EXP-01: VulnerableDriverBlocklistEnable = 1 & LOLDrivers inventory\n# EXP-02 (Tier 2): RunAsPPL = 2 (no permanent UEFI lock) & UseLogonCredential = 0\n# EXP-04: Core Defender ASR rules in AuditMode first (-PromoteAsrToBlock opt-in)',
        whatItDoes:
          'Audits VBS/HVCI hardware state, enforces Microsoft’s Vulnerable Driver Blocklist, configures Defender PUA/Network Protection and staged ASR rules (Audit first, optional Block), and applies Tier 2 RunAsPPL = 2 + WDigest off.',
        hardeningFocus:
          'Defeats BYOVD driver abuse, user-mode LSASS credential dumping, and macro/script downloaders while guaranteeing non-UEFI reversibility.'
      },
      {
        number: '06',
        xmlKey: '05-ForensicReadiness.ps1 + Rollback',
        controlIds: 'FOR-01 .. FOR-02 • Granular Undo',
        title: 'Timeline Artifact Audit & Single-Module / Tier Snapshot Rollback',
        snippet:
          '.\\hardening-suite\\Invoke-GuardianRollback.ps1 -PreviewOnly -TierScope Tier2Only\n.\\hardening-suite\\Invoke-GuardianRollback.ps1 -Module NetworkWifi -TierScope Tier2Only',
        whatItDoes:
          'Audits W32Time clock sync, NTFS USN Journal ($UsnJrnl), Volume Shadow Copies (VSS), SRUDB.dat, and Amcache.hve health, while Invoke-GuardianRollback.ps1 previews and restores exact pre-change snapshots for one module, Tier 2 only, Tier 1 only, or all controls.',
        hardeningFocus:
          'Verifies DFIR artifact availability prior to incidents and guarantees any compatibility friction (e.g., Tier 2 SMB signing vs. an older NAS) steps back cleanly in seconds without reimaging.'
      }
    ],

    purposeAndDesign: [
      {
        badge: 'Read-Only Safe Default',
        title: 'Never Mutates Unless You Explicitly Pass -Mode Apply',
        body:
          'Guardians can test, score, and export JSON/Markdown evidence on any Windows 11 Home or Pro PC right out of the box with zero registry or firewall modifications.'
      },
      {
        badge: 'Two-Tier & Two-Role Fit',
        title: 'Adapts to All Guardians (Standard) or Operators (FOR508Full)',
        body:
          'Standard minimizes day-to-day friction across Desktops and Laptops, while FOR508Full unlocks deeper auditd-equivalent event logs, LSASS RunAsPPL = 2, SMB signing, and optional Sysmon.'
      },
      {
        badge: 'Near-Zero Hardware Drag',
        title: 'No Heavy Commercial Agent — Built on Native Windows Subsystems',
        body:
          'Relies on native Event Log AutoBackup, Task Scheduler, Defender, WFP Firewall, and PowerShell 5.1—running smoothly even on older low-RAM student or personal laptops (~1–3 GB/year archive).'
      },
      {
        badge: 'Granular Snapshot Recovery',
        title: 'Preview & Roll Back One Module, Tier 2 Only, or Full Suite',
        body:
          'Distinguishes prior registry values from absent keys in timestamped JSON snapshots, preserving 12-month log archives and purged public SSIDs unless -RemoveArchives or -RestoreWifiProfiles are passed.'
      }
    ],

    stagesSectionEyebrow: 'Safe Execution & Recovery Workflow',
    stagesSectionTitle: 'How to Audit, Apply, Verify & Safely Roll Back on Personal Windows 11',

    stages: [
      {
        number: '01',
        name: 'Stage 1 — Non-Destructive Audit & DryRun (Non-Elevated Safe)',
        context: 'Zero OS Changes • 30 Seconds',
        goal:
          'Inspect hardware role detection, edition support, free storage floor, and baseline drift without requiring Administrator rights or altering the PC.',
        actions: [
          {
            controlIds: 'Audit / Verify',
            title: 'Run the Default Read-Only Posture Scorecard',
            instruction:
              'powershell.exe -NoProfile -ExecutionPolicy Bypass -File .\\hardening-suite\\Invoke-GuardianHardening.ps1 (or add -Profile FOR508Full -DeviceRole Laptop).',
            rationale:
              'Produces timestamped JSON and Markdown reports under scratch\\reports\\ (or %TEMP%\\Guardian-DFIR) showing PASS, DRIFT, and NOT_APPLICABLE_EDITION across all 24 controls.'
          },
          {
            controlIds: 'DryRun + Tests',
            title: 'Simulate Changes & Run Offline 12/12 Self-Tests',
            instruction:
              'Run -Mode DryRun -Profile Standard to preview intended actions, and optionally run .\\hardening-suite\\tests\\Test-GuardianSuite.ps1 to verify AST, OPSEC, and rollback integrity locally.',
            rationale:
              'Confirms exact actions, archive path selection, and KeepWifiProfiles allow-lists before making any persistent OS modification.'
          }
        ]
      },
      {
        number: '02',
        name: 'Stage 2 — Elevated Apply & Verification',
        context: 'Elevated Admin PowerShell 5.1 • Personal PC Only',
        goal:
          'Capture pre-change snapshots + DPAPI Wi-Fi backups, apply the chosen tier/role idempotently, and confirm clean post-apply verification.',
        actions: [
          {
            controlIds: 'Apply',
            title: 'Apply Standard (All Guardians) or FOR508Full (Technical Operators)',
            instruction:
              'From an elevated Administrator Windows PowerShell window on your personal PC: .\\hardening-suite\\Invoke-GuardianHardening.ps1 -Mode Apply -Profile Standard -KeepWifiProfiles "HomeSSID". (Reboot if applying Tier 2 EXP-02 RunAsPPL.)',
            rationale:
              'Saves exact prior values into SnapshotDir before changing settings, applies all active modules cleanly, and lets you isolate specific modules via -Modules Logging,NetworkWifi.'
          },
          {
            controlIds: 'Verify',
            title: 'Confirm Zero Drift & Profile Integrity',
            instruction:
              'Run .\\hardening-suite\\Invoke-GuardianHardening.ps1 -Mode Verify -Profile Standard after applying (and after intentional shell edits run Update-ProfileHash.ps1).',
            rationale:
              'Verifies scheduled archival task readiness, event log capacities, firewall defaults, SMB/NTLM settings, and Schema v2 profile SHA-256 hashes match target posture.'
          }
        ]
      },
      {
        number: '03',
        name: 'Stage 3 — Preview & Granular Module/Tier Rollback Anytime',
        context: 'Invoke-GuardianRollback.ps1 • Reversible Design',
        goal:
          'Step down individual friction points safely—like Tier 2 SMB signing against a home NAS—without losing Tier 1 protections.',
        actions: [
          {
            controlIds: 'PreviewOnly',
            title: 'Preview Affected Modules & Snapshot Availability Safely',
            instruction:
              '.\\hardening-suite\\Invoke-GuardianRollback.ps1 -PreviewOnly -Module NetworkWifi -TierScope Tier2Only',
            rationale:
              'Confirm which timestamped snapshot files will be restored without touching live OS state.'
          },
          {
            controlIds: 'RollbackScope',
            title: 'Undo Tier 2 Only, One Module, or All Controls Cleanly',
            instruction:
              'Run elevated Invoke-GuardianRollback.ps1 -Module NetworkWifi -TierScope Tier2Only (steps down Tier 2 SMB signing/FW logging while preserving Tier 1), or -TierScope All to restore prior state (add -RestoreWifiProfiles / -RemoveArchives only if explicitly desired).',
            rationale:
              'Guarantees true zero lock-in: preserves forensic continuity and purged unsafe Wi-Fi profiles by default while restoring functional compatibility immediately.'
          }
        ]
      }
    ],

    safetyAndRollback:
      'Lightweight, fully reversible, and strict Personal / BYOD guarantee: Invoke-GuardianHardening.ps1 defaults strictly to read-only Audit, hard-blocks .mil / DoD-managed workstations via Assert-GuardianExecutionBoundary (PRE-01), never touches bcdedit, partitions, or BitLocker keys, uses reversible RunAsPPL = 2, and reverses per-module or per-tier via Invoke-GuardianRollback.ps1. Validated continuously by Test-GuardianSuite.ps1 (12/12 PASS).',

    relatedTrackIds: ['win11'],
    relatedPostureSlug: 'forensic-evidence',
    relatedPostureLabel: 'Inspect Forensic Evidence Posture Brief'
  },
  {
    slug: 'posix-main',
    downloadId: 'posix-main',
    filename: 'guardian-posix-harden.sh',
    shortLabel: 'guardian-posix-harden.sh',
    repoPath: 'posix-hardening/guardian-posix-harden.sh',
    badge: 'POSIX.1 Orchestrator • 16 Controls',
    eyebrow: 'Standalone Script Info Brief • Personal / BYOD Linux & macOS Only',
    title: 'POSIX.1 Linux & macOS Atomic Drop-In Orchestrator',
    subtitle:
      'Portable Bash (>= 3.2) Suite Enforcing 16 FOR508 Controls Across Linux & macOS via Removable 99-guardian-* Drop-In Files',
    metrics: 'Linux (systemd) & macOS • Bash >= 3.2 • Read-Only Audit Default • 7/7 Sandbox Tests',
    summary:
      'guardian-posix-harden.sh is a portable Bash (>= 3.2, tested from stock macOS Bash through modern Linux distributions) orchestrator enforcing 16 SANS FOR508 / GIAC GCFA controls across five modular domains (logging, shell, network, kernel, and forensics). Instead of wrapping system binaries or editing monolithic upstream configuration files in place, it writes cleanly isolated 99-guardian-* drop-in files into Linux/macOS drop-in directories, defaults strictly to read-only --mode audit, supports isolated --root-dir testing without root privileges, and pairs with guardian-posix-rollback.sh to strip back one module, Tier 2 only, or all tiers in seconds with zero GRUB, partition, LUKS, FileVault, or SIP risk.',

    problemStatement: {
      eyebrow: 'Problem Statement & POSIX Threat Model',
      headline: 'Why Personal Linux & macOS Laptops Still Expose High-Leverage Gaps Out of the Box',
      lead:
        'Linux and macOS enforce stronger default user-versus-kernel boundaries than stock consumer Windows, but unhardened consumer Linux installations and macOS notebooks still leave volatile boot logs, open broadcast name responders, disabled host firewalls, static Wi-Fi MACs, and exposed diagnostic interfaces.',
      paragraphs: [
        'Many desktop Linux distributions configure systemd-journald with small caps or volatile RAM storage and ship without auditd command-line execution rules—wiping initial access and lateral-movement trails across a single reboot. On stock macOS laptops, the Application Firewall often sits disabled out of the box unless explicitly switched on.',
        'Across shared airport, hotel, or coffee-shop networks, unconfigured Linux resolvers frequently keep LLMNR and mDNS responders active (enabling Responder-style local poisoning) while static Wi-Fi MAC addresses enable cross-venue wireless tracking. At the kernel boundary, permissive defaults around ptrace scope, dmesg ring buffers, unprivileged eBPF, and password-enabled OpenSSH widen local and subnet exploit paths.',
        'guardian-posix-harden.sh addresses these exact POSIX gaps while avoiding the number-one danger of manual Unix hardening scripts: corrupting distribution configs, breaking bootloaders, or tripping Apple System Integrity Protection. Using isolated 99-guardian-* drop-ins preserves every upstream vendor config untouched and lets Guardians audit safely first or remove any individual layer anytime.'
      ],
      threatVectors: [
        {
          tag: 'Ephemeral Logs & Missing Lineage',
          controlIds: 'PLOG-01 .. PLOG-04',
          title: 'Volatile Reboot Log Loss & Absent execve Command Auditing',
          body:
            'Volatile consumer journald defaults erase recent telemetry upon reboot, uncompressed text logs rotate away quickly, and stock Linux systems omit 64-bit auditd execve/identity/sudoers rules needed to trace initial script execution.'
        },
        {
          tag: 'Shell Persistence & Umask',
          controlIds: 'PPER-01 .. PPER-02',
          title: 'World-Readable Script Outputs & Unmonitored Dotfiles',
          body:
            'Permissive default umasks can expose newly generated user scripts or forensic logs globally on multi-user workstations, while silent edits to ~/.bashrc, ~/.zshrc, ~/.profile, or ~/.bash_profile persist undetected across terminal sessions.'
        },
        {
          tag: 'Subnet Poisoning, MACs & SSH',
          controlIds: 'PNET-01 .. PNET-04',
          title: 'LLMNR/mDNS Responders, Static Probe MACs & Password SSH',
          body:
            'Active Linux LLMNR/mDNS daemons answer spoofed LAN queries; unrandomized Wi-Fi radios leak hardware MAC addresses across travel hubs; disabled firewalls expose local ports; and password/root OpenSSH invites brute-force attempts.'
        },
        {
          tag: 'Kernel Diagnostics & Crypto Gaps',
          controlIds: 'PEXP-01 .. PEXP-03 • PFOR-01..02',
          title: 'Permissive ptrace/dmesg/eBPF Interfaces & Clock Drift',
          body:
            'Unhardened sysctl defaults allow same-UID ptrace credential snooping, expose kernel pointers/dmesg buffers, or allow unprivileged eBPF, while missing NTP/disk-encryption audits risk unencrypted disks or fractured timelines.'
        }
      ]
    },

    togglesSummary: {
      eyebrow: 'Linux & macOS System State Changes',
      heading: 'Exact Drop-Ins Turned On, Blocked & Explicitly Untouched',
      onChip: 'Turned On / Drop-Ins Enforced',
      onHeading: 'Logging, Shell, Network & Kernel Hardening Drop-Ins Added',
      offChip: 'Turned Off / Restricted',
      offHeading: 'Broadcast Poisoning, Exposed SSH & Legacy Defaults Disabled',
      untouchedChip: 'Explicitly Untouched • Atomic & Fully Reversible',
      untouchedHeading: 'Boot, Vendor Files, Crypto Keys & Boundaries Preserved',
      turnedOn: [
        {
          setting: 'Persistent Capped Journald (512M / 12 Months) & 52-Week Logrotate',
          path: 'PLOG-01 • PLOG-02 -> 99-guardian.conf + /etc/logrotate.d/guardian-dfir',
          state: 'ON (Bounded 12-Mo)',
          detail:
            'Configures persistent compressed systemd-journald storage capped at 512M (12month max retention) plus weekly 52-rotate logrotate into ACL-locked /var/log/guardian-dfir (macOS audits Unified Logging & /var/audit BSM).'
        },
        {
          setting: 'Tier 2 Linux 64-Bit auditd Execution & Persistence Rules',
          path: 'PLOG-03 -> /etc/audit/rules.d/99-guardian.rules',
          state: 'ON (FOR508Full)',
          detail:
            'Traces arch=b64 execve/execveat command lines, /etc/passwd and /etc/shadow writes, sudoers changes, systemd unit edits, and init_module kernel loads for full DFIR reconstruction.'
        },
        {
          setting: 'Umask 027 Drop-In & Root-Owned SHA-256 Shell Dotfile Baseline',
          path: 'PPER-01 • PPER-02 -> /etc/profile.d/99-guardian-umask.sh + shell-hashes.sha256',
          state: 'ON (SHA-256 Guarded)',
          detail:
            'Restricts default permissions on newly created user artifacts (umask 027) and stores admin-owned SHA-256 checksums for ~/.bashrc, ~/.zshrc, ~/.profile, and ~/.bash_profile verified under --mode audit/verify.'
        },
        {
          setting: 'MAC Randomization, Default-Deny Firewall & Independent Tier 1/2 Sysctl Drop-Ins',
          path: 'PNET-01/03 • PEXP-01/02 -> 99-guardian-wifi.conf + 99-guardian-tier1/2.conf',
          state: 'ON (Atomic Layers)',
          detail:
            'Enables NetworkManager MAC randomization (Desktop isolates Wi-Fi when wired), enforces ufw/macOS socketfilterfw inbound deny, and splits Tier 1 (yama.ptrace_scope=1, dmesg_restrict=1, rp_filter=1, ASLR=2) from Tier 2 sysctl hardenings.'
        }
      ],
      turnedOff: [
        {
          setting: 'LLMNR & MulticastDNS Broadcast Responders (Linux systemd-resolved)',
          path: 'PNET-02 -> /etc/systemd/resolved.conf.d/99-guardian-dns.conf',
          state: 'LLMNR=no / mDNS=no',
          detail:
            'Shuts off LLMNR and MulticastDNS responders (and audits Avahi status) so untrusted coffee-shop and airport subnets cannot spoof local hostname resolution.'
        },
        {
          setting: 'Password, Root, KbdInteractive & X11 OpenSSH Access (When sshd Is Present)',
          path: 'PNET-04 -> /etc/ssh/sshd_config.d/99-guardian.conf',
          state: 'KEY-ONLY / ROOT OFF',
          detail:
            'Applies PermitRootLogin no, PasswordAuthentication no, KbdInteractiveAuthentication no, X11Forwarding no, and MaxAuthTries 3 via drop-in whenever sshd_config.d exists (macOS audits Remote Login state).'
        },
        {
          setting: 'Interactive Terminal Keystroke / Transcript Capture',
          path: 'PLOG-04 (Secret-Hygiene Guardrail)',
          state: 'OFF BY DEFAULT',
          detail:
            'Explicitly keeps shell stdin/keystroke logging disabled so Guardians and developers never leak pasted API keys, SSH passphrases, or secrets to plaintext disk logs.'
        }
      ],
      untouched: [
        {
          setting: 'Zero Bootloader, Partition, LUKS, FileVault, or macOS SIP Mutations',
          detail:
            'Never edits GRUB, systemd-boot, EFI partitions, /etc/fstab, LUKS keyslots, FileVault recovery keys, or Apple System Integrity Protection (csrutil).'
        },
        {
          setting: 'Monolithic Vendor System Configs Left 100% Unmodified In Place',
          detail:
            'Uses strictly named 99-guardian-* drop-in files rather than patching vendor /etc/sysctl.conf, journald.conf, or sshd_config directly—deleting the drop-in restores exact vendor behavior.'
        },
        {
          setting: 'DoD .mil Networks, Active Directory, FreeIPA & Enterprise MDM',
          detail:
            'PRE-01 unconditionally blocks .mil domains and blocks enterprise domain/MDM hosts unless an explicit --allow-domain-lab flag overrides a non-.mil personal lab.'
        },
        {
          setting: 'Zero Live Changes Under --mode audit (Default) or --root-dir Sandbox',
          detail:
            'Running ./posix-hardening/guardian-posix-harden.sh without flags inspects posture read-only, and --root-dir redirects all writes into a temporary test sandbox cleanly.'
        }
      ]
    },

    elementsSectionEyebrow: 'Main-Point-by-Main-Point POSIX Architecture',
    elementsSectionTitle: 'Every Stage & Atomic Drop-In Module Inside the POSIX Suite Explained',
    elementBreakdown: [
      {
        number: '01',
        xmlKey: 'guardian-posix-harden.sh • Preflight',
        controlIds: 'PRE-01 • Bash >= 3.2',
        title: 'Boundary Check, OS/Role Auto-Detection & --root-dir Sandbox Engine',
        snippet:
          './posix-hardening/guardian-posix-harden.sh --mode audit --profile standard --role auto\n# Supports --mode audit|dryrun|apply|verify|rollback and isolated --root-dir <sandbox>',
        whatItDoes:
          'Parses portable POSIX flags without associative arrays or GNU-only dependencies (running cleanly from stock macOS Bash 3.2 through Linux Bash 5.x), detects Darwin vs. Linux and Desktop vs. Laptop role, enforces PRE-01 boundary & sudo root guards, and supports --root-dir isolation for full non-root CI testing.',
        hardeningFocus:
          'Ensures safe out-of-the-box inspection on every personal UNIX-like laptop while guaranteeing accidental .mil/GFE runs or unprivileged live writes abort immediately.'
      },
      {
        number: '02',
        xmlKey: 'modules/01-logging.sh',
        controlIds: 'PLOG-01 .. PLOG-04',
        title: 'Journald Persistence, 52-Week Logrotate & Tier 2 auditd Drop-Ins',
        snippet:
          '# /etc/systemd/journald.conf.d/99-guardian.conf -> Storage=persistent, Compress=yes, SystemMaxUse=512M, MaxRetentionSec=12month\n# Tier 2 /etc/audit/rules.d/99-guardian.rules -> execve/execveat (b64), passwd/shadow, sudoers, init_module',
        whatItDoes:
          'Configures bounded 12-month Linux journald persistence and weekly compressed rotation into ACL-locked /var/log/guardian-dfir, adds Tier 2 kernel auditd syscall/persistence rules, audits macOS Unified Logging + BSM /var/audit, and preserves secret safety (PLOG-04).',
        hardeningFocus:
          'Closes transient RAM-only log wipeouts and provides Windows Event ID 4688-equivalent command-line execution visibility on Linux.'
      },
      {
        number: '03',
        xmlKey: 'modules/02-shell-guard.sh',
        controlIds: 'PPER-01 .. PPER-02',
        title: 'Strict Default Umask (027) & SHA-256 Shell Startup Verification',
        snippet:
          '# /etc/profile.d/99-guardian-umask.sh -> umask 027\n# /etc/guardian-dfir/shell-hashes.sha256 hashes ~/.bashrc, ~/.zshrc, ~/.profile, ~/.bash_profile',
        whatItDoes:
          'Drops in umask 027 for newly created scripts/artifacts on Linux and hashes existing user shell rc/profile startup files into root/admin-owned storage verified during audit and verify modes.',
        hardeningFocus:
          'Stops unauthorized shell startup backdoors and accidental world-readable script/log exposure early without altering normal developer dotfiles.'
      },
      {
        number: '04',
        xmlKey: 'modules/03-network-wifi.sh',
        controlIds: 'PNET-01 .. PNET-04',
        title: 'Wi-Fi MAC Rotation, LLMNR/mDNS Off, Default Firewall & SSH Drop-Ins',
        snippet:
          '# 99-guardian-wifi.conf -> wifi.scan-rand-mac-address=yes + cloned-mac-address=stable/random\n# 99-guardian-dns.conf -> LLMNR=no, MulticastDNS=no\n# sshd_config.d/99-guardian.conf -> PermitRootLogin no, PasswordAuthentication no, MaxAuthTries 3',
        whatItDoes:
          'Configures NetworkManager scan/connection MAC randomization (isolating Desktop Wi-Fi when wired NIC is active), disables systemd-resolved LLMNR/mDNS, applies default-deny inbound firewall (ufw or macOS socketfilterfw), and conditionally hardens OpenSSH via drop-in only if sshd exists.',
        hardeningFocus:
          'Neutralizes Responder broadcast poisoning, Wi-Fi MAC tracking, exposed laptop listeners, and password brute-forcing without touching outbound browsing or Dev tools.'
      },
      {
        number: '05',
        xmlKey: 'modules/04-kernel-credential.sh',
        controlIds: 'PEXP-01 .. PEXP-03',
        title: 'Independent Tier 1 / Tier 2 Sysctl Drop-Ins & Platform Readiness Audit',
        snippet:
          '# /etc/sysctl.d/99-guardian-tier1.conf -> yama.ptrace_scope=1, dmesg_restrict=1, rp_filter=1, ASLR=2\n# /etc/sysctl.d/99-guardian-tier2.conf -> kptr_restrict=2, unprivileged_bpf_disabled=1, fs.suid_dumpable=0',
        whatItDoes:
          'Separates everyday Tier 1 sysctl kernel protections from stricter Tier 2 developer-impacting constraints (kptr_restrict=2, BPF restrict) across two distinct drop-in files, and runs a read-only audit of AppArmor/SELinux on Linux plus SIP/Gatekeeper/XProtect/FileVault on macOS.',
        hardeningFocus:
          'Raises the bar against process-memory scraping and kernel/eBPF exploits while allowing Tier 2 kernel locks to step down in one command without touching Tier 1.'
      },
      {
        number: '06',
        xmlKey: '05-forensic-readiness.sh + Rollback',
        controlIds: 'PFOR-01 .. PFOR-02 • Atomic Undo',
        title: 'NTP / Disk-Encryption Audits & Granular guardian-posix-rollback.sh',
        snippet:
          './posix-hardening/guardian-posix-rollback.sh --preview --module kernel --tier tier2\nsudo ./posix-hardening/guardian-posix-rollback.sh --tier tier2',
        whatItDoes:
          'Audits NTP clock sync (timedatectl/chronyc/sntp) and full-disk encryption (LUKS/FileVault) readiness without mutations, and pairs with guardian-posix-rollback.sh to preview and remove strictly 99-guardian-* drop-ins for one module, Tier 2 only, Tier 1 only, or all tiers.',
        hardeningFocus:
          'Guarantees reliable DFIR timelines, physical-theft encryption checks, and zero permanent lock-in if any local tool (such as an eBPF profiler or tracer) needs Tier 2 stepped back.'
      }
    ],

    purposeAndDesign: [
      {
        badge: 'Zero Vendor File Rewrites',
        title: 'Atomic 99-guardian-* Drop-Ins Over In-Place Sed Patching',
        body:
          'Every configuration lands in its own named 99-guardian-* file inside standard drop-in directories so OS upgrades never conflict and rollback deletes only what Guardian added.'
      },
      {
        badge: 'True Cross-POSIX Reach',
        title: 'Bash >= 3.2 Portability Across Linux Distros & macOS',
        body:
          'Avoids Bash 4+ associative arrays and GNU-only flags so stock macOS laptops and modern systemd Linux desktops share one clean, inspectable codebase with Unix LF line endings enforced via .gitattributes.'
      },
      {
        badge: 'Sandboxed CI & Non-Root Preview',
        title: 'Full Apply / Verify / Rollback Tested Inside Temp --root-dir',
        body:
          'Automated Bash & PowerShell tests exercise preflight guards, drop-in creation, SHA-256 shell tamper detection, and tiered rollback cleanly inside temporary directories without touching any live host.'
      },
      {
        badge: 'Tiered Kernel Compatibility',
        title: 'Step Down Tier 2 Sysctls Without Disturbing Tier 1',
        body:
          'If a software engineer needs unprivileged BPF tracing or cross-process debugging tools temporarily, guardian-posix-rollback.sh --module kernel --tier tier2 removes only 99-guardian-tier2.conf cleanly.'
      }
    ],

    stagesSectionEyebrow: 'Safe Execution & Recovery Workflow',
    stagesSectionTitle: 'How to Audit, Apply Drop-Ins, Verify & Roll Back on Personal Linux / macOS',

    stages: [
      {
        number: '01',
        name: 'Stage 1 — Read-Only Audit & DryRun (Zero Privileges Needed)',
        context: 'Default Audit Mode • Zero OS Changes',
        goal:
          'Inspect detected OS, Chassis Role, boundary guardrails, and existing telemetry/firewall drift safely before elevating.',
        actions: [
          {
            controlIds: 'PRE-01 • Audit',
            title: 'Run the Read-Only Baseline Audit & Self-Tests',
            instruction:
              'chmod +x ./posix-hardening/*.sh; ./posix-hardening/guardian-posix-harden.sh --mode audit --profile standard (or --profile for508full). Optionally run ./posix-hardening/tests/test-posix-suite.sh to exercise the full sandbox suite locally.',
            rationale:
              'Emits structured JSON and Markdown scorecards under scratch/posix-reports/ (or /tmp/guardian-posix-reports) without writing a single drop-in to /etc.'
          },
          {
            controlIds: 'DryRun',
            title: 'Simulate Planned 99-guardian-* Drop-In Targets',
            instruction:
              './posix-hardening/guardian-posix-harden.sh --mode dryrun --profile standard --role laptop',
            rationale:
              'Shows exact drop-in file paths tailored to your OS and Desktop vs. Laptop role prior to touching system configuration.'
          }
        ]
      },
      {
        number: '02',
        name: 'Stage 2 — Elevated Apply & Integrity Verification',
        context: 'Personal Linux / macOS • Atomic Drop-Ins',
        goal:
          'Deploy strictly scoped 99-guardian-* files safely and confirm clean post-apply verification.',
        actions: [
          {
            controlIds: 'Apply',
            title: 'Apply Selected Profile & Modules with Root Privileges',
            instruction:
              'sudo ./posix-hardening/guardian-posix-harden.sh --mode apply --profile standard (or pass --modules logging,network to deploy specific layers selectively).',
            rationale:
              'Writes isolated 99-guardian-* drop-in files, captures pre-change snapshots, initializes /etc/guardian-dfir/shell-hashes.sha256, and skips non-applicable optional subsystems (like OpenSSH if absent) cleanly.'
          },
          {
            controlIds: 'Verify',
            title: 'Confirm Clean Posture & Shell Dotfile SHA-256 Parity',
            instruction:
              'sudo ./posix-hardening/guardian-posix-harden.sh --mode verify --profile standard',
            rationale:
              'Re-audits active drop-ins, permissions, and shell startup hashes against target state to surface unexpected tampering or configuration drift.'
          }
        ]
      },
      {
        number: '03',
        name: 'Stage 3 — Read-Only Preview & Modular Drop-In Rollback',
        context: 'guardian-posix-rollback.sh • Clean Removal',
        goal:
          'Step down individual Tier 2 restrictions or remove a single module cleanly while leaving vendor system configs intact.',
        actions: [
          {
            controlIds: '--preview',
            title: 'Preview Target Module & Tier Rollback Safely',
            instruction:
              './posix-hardening/guardian-posix-rollback.sh --preview --module kernel --tier tier2',
            rationale:
              'Displays exact target module, tier scope, and clean rollback scope confirmation without requiring sudo or changing disk state.'
          },
          {
            controlIds: '--tier / --module',
            title: 'Undo Tier 2 Only, One Module, or All Drop-Ins',
            instruction:
              'sudo ./posix-hardening/guardian-posix-rollback.sh --tier tier2 (steps FOR508Full back to Standard), --module network --tier all, or --tier all for complete removal.',
            rationale:
              'Deletes only matching 99-guardian-* drop-ins and restores captured snapshots, cleanly returning the system to exact vendor behavior.'
          }
        ]
      }
    ],

    safetyAndRollback:
      'Lightweight, atomic drop-in, and strict Personal / BYOD guarantee: guardian-posix-harden.sh defaults to read-only --mode audit, unconditionally blocks .mil and enterprise domain/MDM systems, never touches GRUB, systemd-boot, EFI partitions, /etc/fstab, LUKS, FileVault, or macOS SIP (csrutil), never alters vendor configs in place, and removes strictly 99-guardian-* drop-ins per-module or per-tier via guardian-posix-rollback.sh. Continuously verified via test-posix-suite.sh (7/7 PASS) and Test-PosixSuite.ps1 (4/4 PASS).',

    relatedTrackIds: ['posix'],
    relatedPostureSlug: 'local-network',
    relatedPostureLabel: 'Inspect Local Network & Firewall Posture Brief'
  },
  {
    slug: 'android-audit',
    downloadId: 'android-audit',
    filename: 'Invoke-GuardianAndroidAudit.ps1',
    shortLabel: 'Invoke-GuardianAndroidAudit.ps1',
    repoPath: 'mobile-playbooks/scripts/Invoke-GuardianAndroidAudit.ps1',
    badge: 'Android Non-Root Auditor • MOB-15',
    eyebrow: 'Standalone Script Info Brief • Personal / BYOD Android Only',
    title: 'Strictly Read-Only Non-Root Android ADB Auditor',
    subtitle:
      'PC-Side PowerShell 5.1 Verifier Inspecting Personal Android Posture Over Temporary Home USB Without Rooting, Flashing, Background Apps, or Mutations',
    metrics: 'Android 14–16+ (Pixel & Samsung One UI) • STRICT_READ_ONLY_NON_ROOT • Offline Mock Mode • 8/8 Tests',
    summary:
      'Invoke-GuardianAndroidAudit.ps1 is a PowerShell 5.1 PC-side verification script designed for personal Pixel and Samsung One UI devices aligned to NSA Mobile Device Best Practices. Connecting temporarily over a trusted home USB cable via locally staged official Google platform-tools (adb.exe), it executes strictly allowlisted read-only queries—never mutating settings, sideloading APKs, rooting kernels, or flashing partitions—writes JSON/Markdown compliance scorecards (or runs offline via -MockDumpFile), and always emits mandatory Check ADB-07 reminding the Guardian to turn USB Debugging OFF immediately afterward.',

    problemStatement: {
      eyebrow: 'Problem Statement & Android Verification Threat Model',
      headline: 'Why Personal Android Devices Need Verifiable Posture Audits Without Rooting or Invasive Apps',
      lead:
        'Rooting an Android phone breaks Verified Boot and hardware key attestation—violating core NSA defense rules—while consumer on-device scanner apps burn battery, request invasive permissions, and obscure deep baseband or trust-store settings across OEM menus.',
      paragraphs: [
        'Unlike Windows 11 desktops where admins can query local policy directly from PowerShell, modern non-rooted Android isolates every app in an unprivileged sandbox. Checking whether Private DNS is bound, background BLE/Wi-Fi scanning is silent, legacy 2G cellular fallback is disabled, sideloading is off, or an unexpected User-Added CA certificate slipped onto the device normally forces Guardians to hunt manually through different Pixel and Samsung Settings menus.',
        'At the same time, trusting random mobile utility APKs or careless ADB scripts carries serious operational danger: any script able to call adb root, remount, fastboot, install, or settings put risks corrupting device integrity or leaving a phone permanently altered during critical readiness windows.',
        'Invoke-GuardianAndroidAudit.ps1 closes that verification gap safely by wrapping adb.exe inside an explicit STRICT_READ_ONLY_NON_ROOT code contract. Because Invoke-AdbReadOnly physically rejects rooting, flashing, pushing, and modifying verbs—verified automatically by -VerifyReadOnlyContract—Guardians and technical operators gain repeatable JSON/Markdown compliance proof completely in memory over temporary home USB, followed by mandatory USB Debugging teardown.'
      ],
      threatVectors: [
        {
          tag: 'Build Integrity & Plaintext DNS',
          controlIds: 'ADB-01 • ADB-02',
          title: 'Stale Patch Levels, Debug Builds & Cleartext DHCP DNS',
          body:
            'Missed OS security patches (checked against a 120-day currency window), non-release-keys / debuggable builds, or Private DNS left set to Off / Automatic leave browsers and apps exposed to known CVEs and hotel/ISP DNS tampering.'
        },
        {
          tag: 'Baseband 2G & APK Sideloading',
          controlIds: 'ADB-03 • ADB-04',
          title: 'Fake 2G Base Stations (Stingrays / SMS Blasters) & Sideload Risks',
          body:
            'Keeping Allow 2G active permits silent cellular downgrades onto unencrypted 2G links, while disabling Google Play Protect ADB verification or allowing unknown non-market APK installations widens malware initial-access paths.'
        },
        {
          tag: 'Passive Radio Probing',
          controlIds: 'ADB-05',
          title: 'Silent Always-On Wi-Fi & Bluetooth Low Energy Background Scanning',
          body:
            'Even when main toggles appear quiet, enabled public-network notifications, wifi_scan_always_enabled, and ble_scan_always_enabled broadcast background discovery traffic and expose presence patterns across airports and offices.'
        },
        {
          tag: 'Rogue CA Certs & Exposed USB',
          controlIds: 'ADB-06 • ADB-07',
          title: 'Unexpected User CA Roots, App Bloat & Forgotten USB Debugging',
          body:
            'Hidden third-party packages or unexpected UserAddedCAs in dumpsys trust invite TLS interception—and leaving USB Debugging ON after maintenance creates a serious physical port exposure if the phone is later lost or plugged into public infrastructure.'
        }
      ]
    },

    togglesSummary: {
      eyebrow: 'Runtime Safety Contract & Query Scope',
      heading: 'Exact Read-Only Queries Allowed, Dangerous Verbs Blocked & Boundaries Untouched',
      onChip: 'Permitted Read-Only Queries',
      onHeading: 'Allowlisted Inspection Commands Executed by Invoke-AdbReadOnly',
      offChip: 'Actively Blocked in Code',
      offHeading: 'Rooting, Flashing & Mutating ADB Verbs Rejected Hard',
      untouchedChip: 'Explicitly Untouched • Zero Device Mutations',
      untouchedHeading: 'What This Auditor Never Changes or Inspects on Your Phone',
      turnedOn: [
        {
          setting: 'Device Discovery & Non-Mutating Build Properties',
          path: 'adb devices + shell getprop (ro.product.model, release, security_patch, build.tags, debuggable)',
          state: 'READ-ONLY (ADB-01)',
          detail:
            'Verifies authorized device attachment and checks official release-keys signing, non-debuggable kernel status (ro.debuggable=0), OS release, and 120-day security patch currency.'
        },
        {
          setting: 'Global & Secure Security Preference Reads',
          path: 'shell settings get (global / secure) — strictly get verb enforced',
          state: 'READ-ONLY (ADB-02/03/05)',
          detail:
            'Inspects private_dns_mode, private_dns_specifier, advanced_protection_enabled, verifier_verify_adb_installs, install_non_market_apps, wifi_networks_available_notification_on, wifi_scan_always_enabled, and ble_scan_always_enabled.'
        },
        {
          setting: 'Cellular Telephony State Inspection (2G Check)',
          path: 'shell dumpsys telephony.registry',
          state: 'READ-ONLY (ADB-04)',
          detail:
            'Parses 2G restriction indicators gracefully across OEMs—reporting PASS when 2GBlocked/NR|LTE-only appears, DRIFT if allow_2g=true is present, or clean MANUAL_CHECK when vendor firmware masks radio bitmasks from non-root shells.'
        },
        {
          setting: 'Third-Party Package Count & User CA Trust Store Inspection',
          path: 'shell pm list packages -3 + shell dumpsys trust',
          state: 'READ-ONLY (ADB-06)',
          detail:
            'Counts installed third-party packages (warning above >120 apps for footprint discipline) and inspects dumpsys trust for unexpected UserAddedCAs certificates.'
        }
      ],
      turnedOff: [
        {
          setting: 'Root Escalation & Partition Remounting',
          path: 'adb root • adb unroot • adb remount • shell su -c ...',
          state: 'BLOCKED IN CODE',
          detail:
            'Invoke-AdbReadOnly unconditionally rejects any top-level verb outside devices/shell and rejects su inside shell, guaranteeing zero root escalation or system partition writes.'
        },
        {
          setting: 'Bootloader, Recovery Flashing & Package Installation',
          path: 'reboot bootloader • sideload • install • fastboot • push',
          state: 'BLOCKED IN CODE',
          detail:
            'Verified automatically by -VerifyReadOnlyContract against 9 disallowed patterns—the auditor cannot reboot to bootloader, flash OTAs, push binaries, or install APKs onto your phone.'
        },
        {
          setting: 'Settings Writes, Package Removal & Non-Allowlisted Dumpsys Services',
          path: 'settings put • pm uninstall • arbitrary dumpsys (e.g. battery / sms)',
          state: 'BLOCKED IN CODE',
          detail:
            'Restricts settings strictly to get, pm strictly to list, and dumpsys strictly to telephony.registry and trust—throwing an immediate exception on any write attempt or unapproved service.'
        }
      ],
      untouched: [
        {
          setting: 'Zero Device Settings or Hardware States Mutated',
          detail:
            'Because zero write verbs exist inside Invoke-AdbReadOnly, the auditor is structurally incapable of toggling Android settings, altering 2G radios, wiping storage, or disrupting normal phone operation.'
        },
        {
          setting: 'Zero Silent Binary or Network Downloads',
          detail:
            'If official Google adb.exe is not staged locally under mobile-playbooks\\bin\\platform-tools\\ or on PATH, the script cleanly reports ADB_NOT_STAGED rather than downloading executables silently.'
        },
        {
          setting: 'Zero Personal Messages, Photos, Contacts, or App Data Read',
          detail:
            'Never queries SMS, call logs, email, photos, gallery files, browser history, or messaging databases—only configuration metadata, installed package count, and CA trust state.'
        },
        {
          setting: 'Zero DoD GFE Android Devices or Enterprise MDM Changes',
          detail:
            'Designed strictly for personally owned Pixel and Samsung One UI phones alongside the manual iOS/Android checklists; never connect DoD-managed phones.'
        }
      ]
    },

    elementsSectionEyebrow: 'Main-Point-by-Main-Point Script Architecture',
    elementsSectionTitle: 'Every Guardrail & Audit Check Inside Invoke-GuardianAndroidAudit.ps1 Explained',
    elementBreakdown: [
      {
        number: '01',
        xmlKey: 'Invoke-AdbReadOnly • Contract Guard',
        controlIds: 'STRICT_READ_ONLY_NON_ROOT',
        title: 'Runtime Command Allowlist & 9-Pattern Self-Verification Switch',
        snippet:
          '$allowedTopVerbs = @(\'devices\', \'shell\')\n$allowedShellVerbs = @(\'getprop\', \'settings\', \'dumpsys\', \'pm\')\n# Only settings get, pm list, dumpsys telephony.registry|trust permitted; -VerifyReadOnlyContract tests 9 blocks',
        whatItDoes:
          'Strips any -s <serial> selector first, then validates every command token against explicit top-level and subcommand allowlists before spawning adb.exe.',
        hardeningFocus:
          'Establishes cryptographic/structural trust: even under parameter edge cases, write/root/flash arguments throw a hard exception before an ADB command can run.'
      },
      {
        number: '02',
        xmlKey: 'Resolve-GuardianAdbPath & -MockDumpFile',
        controlIds: 'ADB-00 • Zero Silent Downloads',
        title: 'Local Official Platform-Tools Lookup & Offline Mock CI Support',
        snippet:
          '.\\mobile-playbooks\\scripts\\Invoke-GuardianAndroidAudit.ps1 -VerifyReadOnlyContract\n.\\mobile-playbooks\\scripts\\Invoke-GuardianAndroidAudit.ps1 -MockDumpFile .\\mock.json',
        whatItDoes:
          'Resolves adb.exe strictly from an explicit -AdbPath, locally staged mobile-playbooks\\bin\\platform-tools\\adb.exe, or existing PATH (emitting ADB_NOT_STAGED cleanly if missing), and supports JSON snapshots via -MockDumpFile.',
        hardeningFocus:
          'Prevents unverified supply-chain downloads while enabling automated 8/8 regression testing without attaching physical hardware.'
      },
      {
        number: '03',
        xmlKey: 'ADB-01 & ADB-02 Checks',
        controlIds: 'MOB-02 • MOB-10',
        title: 'Release-Keys / Debuggable Integrity, 120-Day Patch & Private DNS (DoT)',
        snippet:
          '# ADB-01 checks BuildTags -match release-keys, ro.debuggable == 0, & SecurityPatch age <= 120 days\n# ADB-02 enforces PrivateDnsMode -ieq hostname + non-empty PrivateDnsSpecifier (e.g. dns.quad9.net)',
        whatItDoes:
          'Confirms the phone runs an official production image with recent security patches and routes system DNS queries over TLS (DNS-over-TLS) rather than Automatic or Off.',
        hardeningFocus:
          'Flags stale vendor builds, rooted/debug kernels, and plaintext hotel/ISP DNS snooping in a single pass.'
      },
      {
        number: '04',
        xmlKey: 'ADB-03 & ADB-04 Checks',
        controlIds: 'MOB-04 • MOB-05',
        title: 'Advanced Protection, Play Protect ADB Check & Cellular 2G Audit',
        snippet:
          '# ADB-03 inspects advanced_protection_enabled, verifier_verify_adb_installs, install_non_market_apps\n# ADB-04 parses telephony.registry -> PASS (NR|LTE / 2GDisabled), DRIFT (2G on), or MANUAL_CHECK',
        whatItDoes:
          'Checks Android Tier 2 Advanced Protection Mode, APK sideload prevention, ADB package verifier flags, and legacy 2G cellular downgrade restrictions.',
        hardeningFocus:
          'Verifies protection against sideloaded spyware and Stingray/SMS-Blaster 2G base stations while avoiding false failures when OEMs mask 2G flags from unprivileged shells.'
      },
      {
        number: '05',
        xmlKey: 'ADB-05 & ADB-06 Checks',
        controlIds: 'MOB-06 • MOB-08',
        title: 'Background Wi-Fi/BLE Scan Hygiene & Third-Party App / User CA Audit',
        snippet:
          '# ADB-05 flags wifi_networks_available_notification_on=1, wifi_scan_always_enabled=1, ble_scan_always_enabled=1\n# ADB-06 flags ThirdPartyPackageCount > 120 or UserAddedCAs >= 1 in dumpsys trust',
        whatItDoes:
          'Audits background beacon-leak toggles across Wi-Fi and Bluetooth Low Energy plus installed non-system app volume and user-installed root CA certificates.',
        hardeningFocus:
          'Surfaces covert location-tracking radio scans and unauthorized TLS-interception CA certificates silently installed via browser downloads.'
      },
      {
        number: '06',
        xmlKey: 'ADB-07 & Dual Scorecards',
        controlIds: 'Mandatory Teardown • JSON/MD',
        title: 'Mandatory USB Debugging Off Prompt & Timestamped DFIR Reports',
        snippet:
          '# ADB-07 [WARN]: Turn Developer Options > USB Debugging OFF & tap Revoke USB debugging authorizations\n# Writes scratch\\mobile-reports\\guardian-android-audit-<timestamp>.json + .md',
        whatItDoes:
          'Appends a high-visibility WARN action item on every live or mock run instructing the user to disable USB Debugging and revoke trusted RSA keys, while saving UTF-8 JSON and Markdown scorecards.',
        hardeningFocus:
          'Eliminates residual physical USB debugging exposure after verification completes while maintaining uniform compliance history alongside Windows and POSIX scripts.'
      }
    ],

    purposeAndDesign: [
      {
        badge: 'Structurally Non-Root',
        title: 'Impossible to Root, Flash, Unlock, or Alter a Phone',
        body:
          'By hard-blocking every write, push, install, sideload, fastboot, and root verb inside Invoke-AdbReadOnly, Guardians get script-level certainty even on primary personal phones.'
      },
      {
        badge: 'Clean Supply Chain',
        title: 'Zero Silent Downloads or Unvetted Scanner APKs',
        body:
          'Never pulls executables from the internet at runtime and never installs anything onto Android storage—relying strictly on official Google platform-tools staged intentionally by the owner.'
      },
      {
        badge: 'OEM-Realistic Parsing',
        title: 'Handles Masked Carrier Telephony Gracefully (MANUAL_CHECK)',
        body:
          'When carrier firmware shields 2G status from non-root shells, ADB-04 flags a clear MANUAL_CHECK prompt referencing Settings UI paths rather than emitting noisy false DRIFT errors.'
      },
      {
        badge: 'Automated CI Parity',
        title: 'Hardened vs. Drifted Scenarios Tested 8/8 Offline',
        body:
          'Test-MobileSuite.ps1 exercises both hardened and drifted -MockDumpFile runs plus all 9 blocked verb contract tests every commit.'
      }
    ],

    stagesSectionEyebrow: 'Safe Execution & Teardown Workflow',
    stagesSectionTitle: 'How to Verify the Contract, Audit Temporarily & Lock USB Back Down',

    stages: [
      {
        number: '01',
        name: 'Stage 1 — Verify Read-Only Contract & Stage Official Google ADB Locally',
        context: 'Personal Windows 11 PC • Offline Prep',
        goal:
          'Prove zero write capability before connecting hardware and stage official Google platform-tools safely.',
        actions: [
          {
            controlIds: '-VerifyReadOnlyContract',
            title: 'Run the Built-In Anti-Root Contract Verification',
            instruction:
              'powershell.exe -NoProfile -ExecutionPolicy Bypass -File .\\mobile-playbooks\\scripts\\Invoke-GuardianAndroidAudit.ps1 -VerifyReadOnlyContract',
            rationale:
              'Confirms in <1 second without any phone connected that all 9 rooting, flashing, sideloading, and settings-writing patterns are blocked.'
          },
          {
            controlIds: 'Official Platform-Tools',
            title: 'Place Google adb.exe Locally or on PATH (Trusted Home USB Only)',
            instruction:
              'Download official Google Android SDK Platform-Tools directly from developer.android.com into mobile-playbooks\\bin\\platform-tools\\adb.exe (or ensure adb.exe is on PATH). Do NOT run on shared/public PCs.',
            rationale:
              'Maintains verified upstream binary provenance on your own trusted workstation.'
          }
        ]
      },
      {
        number: '02',
        name: 'Stage 2 — Temporary USB Debugging Audit Over Trusted Home Cable',
        context: 'Pixel / Samsung One UI • ~60 Seconds',
        goal:
          'Generate an authoritative JSON + Markdown compliance scorecard against live Android telemetry in memory.',
        actions: [
          {
            controlIds: 'Temporary RSA Trust',
            title: 'Enable USB Debugging Momentarily & Approve Only Your Home PC Fingerprint',
            instruction:
              'On your personal Android phone, turn on Settings -> System -> Developer options -> USB debugging, plug into your personal PC, and tap Allow on the RSA fingerprint dialog for this single session.',
            rationale:
              'Minimizes the physical debug exposure window strictly to the 60-second audit pass at home.'
          },
          {
            controlIds: 'ADB-01 .. ADB-07',
            title: 'Execute Read-Only Audit & Inspect Drift Scorecard',
            instruction:
              'powershell.exe -NoProfile -ExecutionPolicy Bypass -File .\\mobile-playbooks\\scripts\\Invoke-GuardianAndroidAudit.ps1',
            rationale:
              'Inspects build tags, 120-day patches, Private DNS, Advanced Protection, 2G state, Wi-Fi/BLE scans, package count, and user CAs cleanly—writing reports to scratch\\mobile-reports\\.'
          }
        ]
      },
      {
        number: '03',
        name: 'Stage 3 — Mandatory Immediate Teardown (Critical OPSEC Step)',
        context: 'ADB-07 • Non-Negotiable Final Action',
        goal:
          'Close USB debugging immediately after reading your scorecard so the physical port returns to locked travel posture.',
        actions: [
          {
            controlIds: 'ADB-07 Teardown',
            title: 'Turn USB Debugging OFF & Tap Revoke USB Debugging Authorizations',
            instruction:
              'Unplug the cable, open Settings -> System -> Developer options -> toggle USB debugging OFF, and tap Revoke USB debugging authorizations immediately.',
            rationale:
              'Prevents physical USB debugging access or stored PC trust tokens from weakening locked-device USB protections while traveling or on TDY.'
          },
          {
            controlIds: 'UI Remediation',
            title: 'Fix Any Reported DRIFT Findings Directly in Android Settings UI',
            instruction:
              'Use Android-Hardening-Playbook.md paths (e.g., Private DNS = dns.quad9.net, Allow 2G = OFF, Wi-Fi/BLE scanning = OFF) rather than ADB writes to remediate any drifted setting.',
            rationale:
              'Keeps all configuration changes 100% owner-driven through native OS UI with instant individual reversal anytime.'
          }
        ]
      }
    ],

    safetyAndRollback:
      'STRICT_READ_ONLY_NON_ROOT guarantee: Invoke-GuardianAndroidAudit.ps1 makes zero mutations to connected phones—so zero rollback of ADB actions is ever needed. Nine rooting, flashing, pushing, and settings-writing patterns are tested as blocked on every run of Test-MobileSuite.ps1 (8/8 PASS). Any settings adjusted manually via Android-Hardening-Playbook.md (Private DNS, Allow 2G, Advanced Protection, Bluetooth/NFC) revert cleanly in seconds via native Pixel or Samsung Settings. Strictly Personal / BYOD Only.',

    relatedTrackIds: ['android'],
    relatedPostureSlug: 'mobile-baseband',
    relatedPostureLabel: 'Inspect Mobile Baseband & Zero-Click Posture Brief'
  },
  {
    slug: 'posix-rollback',
    downloadId: 'posix-rollback',
    filename: 'guardian-posix-rollback.sh',
    shortLabel: 'guardian-posix-rollback.sh',
    repoPath: 'posix-hardening/guardian-posix-rollback.sh',
    badge: 'POSIX.1 Granular Undo • Atomic Rollback',
    eyebrow: 'Standalone Recovery Script Brief • Personal / BYOD Linux & macOS Only',
    title: 'POSIX.1 Atomic Drop-In Rollback Helper',
    subtitle:
      'Non-Root Preview & Surgical Per-Module or Per-Tier Recovery Removing Strictly 99-guardian-* Drop-In Files Without Touching Vendor Configs',
    metrics: 'Linux (systemd) & macOS • Bash >= 3.2 • Non-Root --preview • 7/7 Sandbox Tests',
    summary:
      'guardian-posix-rollback.sh is the dedicated surgical undo helper pairing with guardian-posix-harden.sh across Linux and macOS endpoints. Rather than rewriting vendor files or risking bootloaders and full-disk encryption, it delegates cleanly to --mode rollback scoped by --module (logging, shell, network, kernel, forensics) and --tier (all, tier1, tier2), supports zero-privilege --preview inspection first, deletes only Guardian’s isolated 99-guardian-* drop-in files, preserves historical archives under /var/log/guardian-dfir, and restores prior UFW state only when pnet_ufw_prior.state shows UFW started inactive.',

    problemStatement: {
      eyebrow: 'Problem Statement & Safe Reversibility Model',
      headline: 'Why Recovering Safely Matters Just as Much as Hardening Linux & macOS',
      lead:
        'Service members and developers hesitate to apply strict OS hardening when a bad sysctl, kernel tracing rule, or firewall rule can break workflow tools—especially on Unix systems where hand-editing core /etc config files makes clean removal error-prone.',
      paragraphs: [
        'Traditional one-way hardening scripts patch monolithic configuration files like /etc/sysctl.conf, /etc/ssh/sshd_config, or /etc/systemd/journald.conf directly in place. When a developer needs unprivileged eBPF profiling, cross-process debugging, or an extra LAN port for a course project, stripping out dozens of mixed edits without clobbering package updates or vendor defaults is slow and risky.',
        'At the same time, blanket undo tools create the opposite problem: rolling back an entire system just to relax one Tier 2 kernel toggle forces a Guardian to give up persistence logging, shell hash verification, MAC randomization, and inbound firewall rules that caused zero friction.',
        'guardian-posix-rollback.sh eliminates that all-or-nothing trap through independent atomic drop-ins. A single non-root --preview check shows the exact target scope safely, --tier tier2 steps FOR508Full controls back down to Standard while keeping every Tier 1 defense active, and --tier all strips every 99-guardian-* file cleanly back to vendor defaults with zero GRUB, EFI, LUKS, FileVault, or SIP risk.'
      ],
      threatVectors: [
        {
          tag: 'Tier 2 Kernel / Dev Friction',
          controlIds: 'PEXP-RBK • PLOG-RBK',
          title: 'Developer Tracing, eBPF & Auditd Volume Trade-Offs',
          body:
            'Tier 2 FOR508Full deploys 99-guardian-tier2.conf (kptr_restrict=2, unprivileged_bpf_disabled=1, fs.suid_dumpable=0) and 99-guardian.rules for auditd. Stepping down ONLY --tier tier2 resolves developer tool friction without sacrificing Tier 1 protections.'
        },
        {
          tag: 'LAN / Firewall Compatibility',
          controlIds: 'PNET-RBK • pnet_ufw_prior.state',
          title: 'Temporary Subnet Discovery or Prior Active Firewall Preservation',
          body:
            'If local device discovery or a trusted LAN workflow hits firewall or DNS filters, --module network --tier all (or --tier tier2 for logging only) reverts targeted rules while respecting whether ufw was originally active via pnet_ufw_prior.state.'
        },
        {
          tag: 'Forensic Evidence Loss Risk',
          controlIds: 'PLOG-RBK • PPER-RBK',
          title: 'Preserving Historical Archives While Stepping Back Active Drop-Ins',
          body:
            'Careless cleanup scripts wipe historical /var/log/guardian-dfir archives or leave half-removed dotfiles behind. PLOG-RBK removes only active logging/logrotate/auditd drop-ins while preserving captured DFIR archives cleanly.'
        },
        {
          tag: 'Destructive Rollback Anxiety',
          controlIds: 'PRE-01 • --preview',
          title: 'Preventing Accidental Unscoped or Cross-Domain Rollbacks',
          body:
            'Running elevated system modifications blindly risks altering vendor configs or managed environments. guardian-posix-rollback.sh enforces PRE-01 (.mil/MDM block), --preview dry checks, and --root-dir sandboxing before touching /etc.'
        }
      ]
    },

    togglesSummary: {
      eyebrow: 'POSIX Drop-In Recovery Matrix',
      heading: 'Exact Drop-Ins Removed by Scope, Artifacts Preserved & Safeguards Untouched',
      onChip: 'Removed / Reverted by Scope',
      onHeading: 'Drop-In Files Cleaned per Module & Tier Scope',
      offChip: 'Preserved Across Undo',
      offHeading: 'Forensic History, Tier 1 Baselines & Prior Firewalls Kept Intact',
      untouchedChip: 'Explicitly Untouched • Pure Drop-In Safety',
      untouchedHeading: 'Vendor Files, Disk Encryption & Firmware Protected',
      turnedOn: [
        {
          setting: 'Kernel Sysctl Rollback (PEXP-RBK)',
          path: 'modules/04-kernel-credential.sh -> 99-guardian-tier2.conf / tier1.conf',
          state: 'RESTORED + sysctl --system',
          detail:
            'Removes /etc/sysctl.d/99-guardian-tier2.conf on tier2 or all (dropping kptr_restrict/BPF locks), removes 99-guardian-tier1.conf on tier1 or all, and runs sysctl --system cleanly to reload exact vendor sysctls.'
        },
        {
          setting: 'Network, DNS, SSH & Firewall Drop-In Rollback (PNET-RBK)',
          path: 'modules/03-network-wifi.sh -> 99-guardian-wifi/dns/ssh & firewall-tier1/2',
          state: 'SCOPE-GATED UNDO',
          detail:
            'Tier 2 removes firewall-tier2.conf and lowers ufw logging to low; Tier 1 / All removes 99-guardian-wifi.conf, 99-guardian-dns.conf, firewall-tier1.conf, and sshd_config.d/99-guardian.conf.'
        },
        {
          setting: 'Logging & Auditd Drop-In Rollback (PLOG-RBK)',
          path: 'modules/01-logging.sh -> 99-guardian.rules / 99-guardian.conf / logrotate',
          state: 'DROP-INS CLEANED',
          detail:
            'Tier 2 removes /etc/audit/rules.d/99-guardian.rules; Tier 1 / All removes /etc/systemd/journald.conf.d/99-guardian.conf and /etc/logrotate.d/guardian-dfir cleanly.'
        },
        {
          setting: 'Umask & Shell Hash Baseline Rollback (PPER-RBK)',
          path: 'modules/02-shell-guard.sh -> /etc/profile.d/99-guardian-umask.sh + shell-hashes.sha256',
          state: 'TIER 1 / ALL UNDO',
          detail:
            'Tier 2 explicitly preserves Tier 1 umask and shell baseline checks untouched; Tier 1 / All cleanly removes 99-guardian-umask.sh and shell-hashes.sha256.'
        }
      ],
      turnedOff: [
        {
          setting: 'Tier 1 Controls Protected During --tier tier2 Step-Down',
          path: '--tier tier2 (PPER-RBK, journald, NetworkManager MAC rand, T1 sysctl)',
          state: 'TIER 1 KEPT ON',
          detail:
            'Stepping down from FOR508Full to Standard strips only Tier 2 auditd/eBPF/dropped-packet logging rules while leaving 12-month journald, umask 027, LLMNR/mDNS off, and Tier 1 firewall active.'
        },
        {
          setting: 'Pre-Existing /var/log/guardian-dfir Archives Preserved',
          path: 'PLOG-RBK -> /var/log/guardian-dfir preserved',
          state: 'EVIDENCE KEPT',
          detail:
            'Never deletes captured historical DFIR logs under /var/log/guardian-dfir when rolling back active configuration drop-ins.'
        },
        {
          setting: 'Pre-Existing Active UFW Firewall Kept Running',
          path: 'PNET-RBK -> checks ${GUARDIAN_SNAPSHOT_DIR}/pnet_ufw_prior.state',
          state: 'PRIOR UFW HONORED',
          detail:
            'Disables ufw on rollback ONLY if pnet_ufw_prior.state recorded it inactive before hardening ran—an already-active firewall stays enabled.'
        }
      ],
      untouched: [
        {
          setting: 'Zero Edits to Upstream Vendor Configuration Files',
          detail:
            'Original distribution files (/etc/sysctl.conf, /etc/ssh/sshd_config, /etc/systemd/journald.conf) were never modified during apply and remain intact.'
        },
        {
          setting: 'Zero GRUB, systemd-boot, EFI, fstab, LUKS, FileVault, or SIP Writes',
          detail:
            'Hard rollback boundary guarantees bootloaders, partition tables, encryption keys, and macOS System Integrity Protection (csrutil) are never touched.'
        },
        {
          setting: 'Zero Changes to System During --preview Inspection',
          detail:
            'Passing --preview prints targeted module, tier scope, root prefix, and safety guarantee with zero root privileges and zero disk writes.'
        },
        {
          setting: 'Zero Modification on .mil or Unapproved Domain Hosts',
          detail:
            'Delegating via guardian-posix-harden.sh enforces PRE-01 boundary & root guards prior to applying any live rollback under /.'
        }
      ]
    },

    elementsSectionEyebrow: 'Main-Point-by-Main-Point Recovery Architecture',
    elementsSectionTitle: 'Every Preview Flag & Per-Module Rollback Handler Explained',
    elementBreakdown: [
      {
        number: '01',
        xmlKey: 'guardian-posix-rollback.sh • Preview Flag',
        controlIds: 'Non-Root • Zero Writes',
        title: 'Safe --preview Dry Check & Explicit Safety Banner',
        snippet:
          './posix-hardening/guardian-posix-rollback.sh --preview --module kernel --tier tier2\n# Outputs Target Module(s), Target Tier Scope, Root Prefix & Clean Rollback Scope confirmation without sudo',
        whatItDoes:
          'Prints the exact resolved module list, tier scope (all, tier1, or tier2), and --root-dir prefix locally without calling the orchestrator or altering any file.',
        hardeningFocus:
          'Lets Guardians verify what layer will change before entering a sudo password—eliminating fat-finger rollback mistakes.'
      },
      {
        number: '02',
        xmlKey: 'guardian-posix-rollback.sh • CLI Delegation',
        controlIds: '--mode rollback • --root-dir',
        title: 'Uniform Flag Translation & Orchestrator Execution (exec)',
        snippet:
          'cmd_args=("--mode" "rollback" "--modules" "$MODULE" "--rollback-scope" "$TIER_SCOPE" "--root-dir" "$ROOT_DIR")\nexec "$ORCHESTRATOR" "${cmd_args[@]}"',
        whatItDoes:
          'Translates ergonomic rollback flags (--module, --tier, --report-dir, --snapshot-dir, --allow-domain-lab) cleanly into guardian-posix-harden.sh --mode rollback and emits standard JSON/Markdown audit reports.',
        hardeningFocus:
          'Shares one authoritative source of truth for boundary checks (PRE-01), snapshot resolution, and compliance reporting across Apply and Rollback.'
      },
      {
        number: '03',
        xmlKey: '01-logging.sh • PLOG-RBK',
        controlIds: 'Logging Undo • Preserves Logs',
        title: 'Surgical Removal of Auditd, Journald & Logrotate Drop-Ins',
        snippet:
          'if [ "$rollback_scope" = "tier2" ] || [ "$rollback_scope" = "all" ]; then guardian_remove_dropin "$au_rel" "plog_auditd"; fi\n# Tier1/All also removes 99-guardian.conf + guardian-dfir logrotate; keeps /var/log/guardian-dfir',
        whatItDoes:
          'Splits Tier 2 kernel audit rules (99-guardian.rules) from Tier 1 journald/logrotate configs cleanly while preserving existing logs under /var/log/guardian-dfir.',
        hardeningFocus:
          'Stops noisy syscall auditing anytime without erasing forensic log archives collected prior to rollback.'
      },
      {
        number: '04',
        xmlKey: '02-shell-guard.sh • PPER-RBK',
        controlIds: 'Shell Undo • Tier 2 Safe',
        title: 'Tier-Aware Umask 027 & Dotfile Hash Baseline Cleanup',
        snippet:
          'if [ "$rollback_scope" = "tier2" ]; then return 0; fi # preserves Tier 1 umask & shell hashes\nguardian_remove_dropin "/etc/profile.d/99-guardian-umask.sh" "pper_umask"',
        whatItDoes:
          'Protects Tier 1 umask and dotfile SHA-256 verification whenever stepping down Tier 2 only, and cleanly removes both drop-ins when rolling back Tier 1 or All.',
        hardeningFocus:
          'Maintains startup script integrity automatically during partial Tier 2 downgrades.'
      },
      {
        number: '05',
        xmlKey: '03-network-wifi.sh • PNET-RBK',
        controlIds: 'Network Undo • UFW Prior State',
        title: 'Wireless MAC, Broadcast DNS, SSH & State-Aware Firewall Restore',
        snippet:
          '# Tier 2 -> drops firewall-tier2.conf & sets ufw logging low\n# Tier 1 / All -> removes 99-guardian-wifi.conf, dns.conf, sshd 99-guardian.conf & honors pnet_ufw_prior.state',
        whatItDoes:
          'Removes targeted network drop-ins cleanly and inspects pnet_ufw_prior.state so ufw is disabled only if it was inactive before Guardian ran.',
        hardeningFocus:
          'Prevents accidentally tearing down a Guardian’s pre-existing firewall setup during rollback.'
      },
      {
        number: '06',
        xmlKey: '04-kernel-credential.sh • PEXP-RBK',
        controlIds: 'Kernel Undo • sysctl --system',
        title: 'Independent Tier 1 / Tier 2 Sysctl Drop-In Removal & Reload',
        snippet:
          'guardian_remove_dropin "/etc/sysctl.d/99-guardian-tier2.conf" "pexp_sysctl_t2"\nif [ "${GUARDIAN_ROOT_DIR:-/}" = "/" ] && command -v sysctl >/dev/null 2>&1; then sysctl --system; fi',
        whatItDoes:
          'Deletes the targeted Tier 2 and/or Tier 1 sysctl drop-in file and invokes sysctl --system live on Linux so active kernel parameters revert immediately to vendor settings.',
        hardeningFocus:
          'Ensures kernel parameter restoration takes effect immediately without requiring dangerous config rewrites or emergency initramfs edits.'
      }
    ],

    purposeAndDesign: [
      {
        badge: 'Non-Root Preview First',
        title: 'Inspect Target Scope Without Sudo Before Touching /etc',
        body:
          '--preview outputs resolved module names, tier scope, root path, and rollback scope confirmation locally before running any elevated undo command.'
      },
      {
        badge: 'Step Down Tier 2 Only',
        title: 'Keep Everyday Tier 1 Defenses When Relaxing Developer Locks',
        body:
          'Running --tier tier2 reverts strict kernel/auditd/firewall-logging additions back to the comfortable Tier 1 Standard baseline in one command.'
      },
      {
        badge: 'Evidence & Firewall Smart',
        title: 'Respects Prior UFW State & Preserves Collected DFIR Logs',
        body:
          'Checks pnet_ufw_prior.state instead of blindly disabling firewalls and leaves collected /var/log/guardian-dfir archives untouched.'
      },
      {
        badge: 'JSON/MD Audit Trail',
        title: 'Every Rollback Emits Complete Compliance Reports',
        body:
          'Delegating through guardian-posix-harden.sh --mode rollback records ROLLED_BACK entries and exact timestamps just like Audit and Apply runs.'
      }
    ],

    stagesSectionEyebrow: 'Step-by-Step Recovery Workflow',
    stagesSectionTitle: 'How to Preview, Step Down Tier 2, or Fully Revert POSIX Hardening',

    stages: [
      {
        number: '01',
        name: 'Stage 1 — Non-Root Preview Inspection (--preview)',
        context: 'Zero Sudo Required • Zero Writes',
        goal:
          'Confirm exact module and tier targets locally before invoking root rollback.',
        actions: [
          {
            controlIds: '--preview',
            title: 'Preview Kernel Tier 2 or Module-Scoped Removal Safely',
            instruction:
              './posix-hardening/guardian-posix-rollback.sh --preview --module kernel --tier tier2',
            rationale:
              'Verifies spelling of --module and --tier scopes and prints exact non-destructive safety boundaries with zero disk changes.'
          }
        ]
      },
      {
        number: '02',
        name: 'Stage 2 — Execute Targeted Tier 2 Step-Down or Single-Module Rollback',
        context: 'Sudo Recovery • Minimal Disruption',
        goal:
          'Resolve compatibility issues with specific modules or Tier 2 kernel locks while leaving unaffected controls on.',
        actions: [
          {
            controlIds: '--tier tier2',
            title: 'Step Down Only FOR508Full Extras (Preserving Tier 1)',
            instruction:
              'sudo ./posix-hardening/guardian-posix-rollback.sh --tier tier2 (or add --module kernel / --module network to isolate one subsystem).',
            rationale:
              'Removes 99-guardian-tier2.conf, 99-guardian.rules, and Tier 2 firewall logging immediately while retaining 12-month journald, umask 027, MAC randomization, LLMNR/mDNS off, and Tier 1 firewall rules.'
          }
        ]
      },
      {
        number: '03',
        name: 'Stage 3 — Complete Removal & Post-Rollback Baseline Verification',
        context: 'All Tiers • Snapshot Restored',
        goal:
          'Strip every 99-guardian-* drop-in cleanly and confirm vendor state.',
        actions: [
          {
            controlIds: '--tier all',
            title: 'Remove All Modules & Verify Vendor State Restoration',
            instruction:
              'sudo ./posix-hardening/guardian-posix-rollback.sh --tier all (and check the emitted JSON/Markdown scorecard under scratch/posix-reports/ or /tmp/guardian-posix-reports).',
            rationale:
              'Deletes all Guardian drop-ins, reloads sysctl --system, restores prior UFW inactive state if applicable, and preserves vendor configs and /var/log/guardian-dfir archives untouched.'
          }
        ]
      }
    ],

    safetyAndRollback:
      'Atomic full-reversibility guarantee: guardian-posix-rollback.sh removes only 99-guardian-* drop-in files added by Guardian, never modifies vendor /etc defaults, never alters GRUB, systemd-boot, EFI, /etc/fstab, LUKS, FileVault, or macOS SIP (csrutil), preserves historical logs in /var/log/guardian-dfir, honors pnet_ufw_prior.state, and is continuously verified by sandboxed Apply -> Verify -> Tier2/Full Rollback tests in test-posix-suite.sh (7/7 PASS) and Test-PosixSuite.ps1 (4/4 PASS).',

    relatedTrackIds: ['posix'],
    relatedPostureSlug: 'safety-reversibility',
    relatedPostureLabel: 'Inspect Safety & Reversibility Posture Brief'
  },
  {
    slug: 'win11-rollback',
    downloadId: 'win11-rollback',
    filename: 'Invoke-GuardianRollback.ps1',
    shortLabel: 'Invoke-GuardianRollback.ps1',
    repoPath: 'hardening-suite/Invoke-GuardianRollback.ps1',
    badge: 'Windows 11 Rollback Helper • Snapshot Recovery',
    eyebrow: 'Standalone Script Info Brief • Personal / BYOD Windows 11 Only',
    title: 'Windows 11 Granular Rollback & Clean Restoration Helper',
    subtitle:
      'Lightweight, Snapshot-Backed One-Command Reversal for Any Module, Tier, or Complete Baseline When Anything Behaves Unexpectedly',
    metrics: 'PowerShell 5.1 • -PreviewOnly Non-Admin Check • Preserves Archives & Safe Defaults • 12/12 Tests',
    summary:
      'Guardian hardening scripts are built specifically to stay lightweight, efficient, and invisible in daily use so gaming, coursework, coding, and normal apps run with zero drag. Still, feeling cautious before running security scripts you did not write yourself is completely healthy. Invoke-GuardianRollback.ps1 validates that caution with total transparency: you can run -PreviewOnly without administrator rights to inspect available pre-change snapshots, or cleanly revert one module, Tier 2 extras only (-TierScope Tier2Only), or all changes in seconds without reimaging.',

    problemStatement: {
      eyebrow: 'Peace-of-Mind Architecture & Smooth Compatibility',
      headline: 'Built for Invisible Daily Performance—and Instant One-Command Reversal If Anything Behaves Unexpectedly',
      lead:
        'A personal security script should never force you into an awkward troubleshooting session or make you choose between security and an older home printer, NAS, or software tool working smoothly.',
      paragraphs: [
        'Traditional system-tweaking scripts often feel stressful because users do not know what changed or how to back out selectively if a specific workflow behaves differently afterward. When a utility lacks clear restoration tools, careful users understandably hesitate to adopt it at all.',
        'Invoke-GuardianHardening.ps1 prevents that friction upfront by recording timestamped JSON snapshots (distinguishing pre-existing registry values from previously absent keys) plus encrypted DPAPI Wi-Fi backups before writing a single setting, and keeping Tier 2 advanced operator rules cleanly separated from everyday Tier 1 defaults.',
        'If you ever notice unexpected behavior—such as an older consumer NAS struggling with mandatory Tier 2 SMB signing or a legacy debug tool hitting an ASR rule—Invoke-GuardianRollback.ps1 restores exact prior Windows settings with surgical scope (-Module, -TierScope Tier2Only|Tier1Only|All) while leaving your 12-month log archives and cleaned open Wi-Fi posture protected by default.'
      ],
      threatVectors: [
        {
          tag: 'Legacy Home NAS Compatibility',
          controlIds: 'NetworkWifi • Tier2Only',
          title: 'Older Storage Appliances & Strict Tier 2 SMB Signing',
          body:
            'While Tier 1 Standard works seamlessly with home NAS devices, enabling Tier 2 FOR508Full RequireSecuritySignature can occasionally clash with aging consumer NAS firmware. Reversing just -Module NetworkWifi -TierScope Tier2Only restores NAS access immediately.'
        },
        {
          tag: 'Specialized Dev & Study Tools',
          controlIds: 'ExploitCredential • Logging',
          title: 'Relaxing Tier 2 Rules Without Dropping Core Hygiene',
          body:
            'If a specialized university IDE, hardware flasher, or local lab driver interacts unexpectedly with strict Tier 2 Defender ASR rules or extended audit channels, -TierScope Tier2Only steps cleanly back to Standard while keeping everyday Tier 1 shields on.'
        },
        {
          tag: 'Wireless Role Adjustments',
          controlIds: 'NetworkWifi • Prechange',
          title: 'Changing Desktop Wired/Wi-Fi Switching Behavior',
          body:
            'If you switch a workstation from wired Ethernet back to Wi-Fi or temporarily need local wireless discovery, -Module NetworkWifi restores exact pre-change WLAN AutoConfig, interface bindings, and multicast policies from network-prechange-*.json.'
        },
        {
          tag: 'Transparent Preview Confidence',
          controlIds: '-PreviewOnly • Non-Admin',
          title: 'Verifying Exact Targets Before Modifying Any Setting',
          body:
            'Guardians never have to run a rollback blind: passing -PreviewOnly without administrator privileges displays targeted modules, active tier scope, snapshot folder path, and matched snapshot filenames before any write occurs.'
        }
      ]
    },

    togglesSummary: {
      eyebrow: 'Windows 11 Snapshot Restoration Matrix',
      heading: 'Exact Settings Restored Cleanly, Controls Stepped Back & Safeguards Preserved',
      onChip: 'Restored From Pre-Change Snapshots',
      onHeading: 'Exact Original Windows Defaults & Registry Keys Re-Applied',
      offChip: 'Guardian Rules Stepped Back',
      offHeading: 'Selected Modules or Tier 2 Controls Cleanly Unwound',
      untouchedChip: 'Protected & Preserved by Default • Safe Continuity',
      untouchedHeading: 'Important Safeguards Left Intact Unless Explicitly Requested Otherwise',
      turnedOn: [
        {
          setting: 'Exact Pre-Change Registry Presence & Values',
          path: 'logging / profileguard / network / exploit-prechange-*.json',
          state: 'SNAPSHOT RESTORED',
          detail:
            'Replays each timestamped JSON snapshot cleanly—deleting keys that were previously absent and restoring prior DWORD/String values that existed before hardening.'
        },
        {
          setting: 'Event Log Channel Caps & Retention Modes',
          path: '-Module Logging (-TierScope All | Tier2Only | Tier1Only)',
          state: 'EVTX POLICY REVERTED',
          detail:
            'Returns Core or Tier 2 Event Log channel max-size caps and retention modes to captured pre-change values and disables the daily scheduled archive task on Tier 1/All rollback.'
        },
        {
          setting: 'WLAN Policies, Wi-Fi Bindings & Firewall Profiles',
          path: '-Module NetworkWifi (-TierScope All | Tier2Only)',
          state: 'NETWORK RESTORED',
          detail:
            'Reverts SMB signing / drop logging on Tier2Only or restores prior Wi-Fi AutoConfig, NIC bindings, LLMNR/mDNS/NetBIOS, and inbound firewall settings on Tier 1/All.'
        },
        {
          setting: 'ExploitGuard, RunAsPPL = 2 & Defender ASR Rules',
          path: '-Module ExploitCredential (-TierScope Tier2Only | All)',
          state: 'KERNEL / ASR REVERTED',
          detail:
            'Steps RunAsPPL = 2, WDigest settings, and strict ASR blocking cleanly back to prior values whenever Tier 2 or ExploitCredential rollback is requested.'
        }
      ],
      turnedOff: [
        {
          setting: 'Tier 2 Advanced Controls Only (-TierScope Tier2Only)',
          path: 'FOR508Full -> Standard Step-Down',
          state: 'TIER 2 REMOVED',
          detail:
            'Lets you keep daily Tier 1 protections (12-month core logs, profile guard, manual Wi-Fi, NTLMv2, Public Firewall) active while clearing only Tier 2 extras.'
        },
        {
          setting: 'Single Module Target (-Module <Name>)',
          path: 'Logging | ProfileGuard | NetworkWifi | ExploitCredential',
          state: 'SINGLE MODULE UNDO',
          detail:
            'Restores just the isolated subsystem showing compatibility friction—leaving the other four modules completely untouched.'
        },
        {
          setting: 'Scheduled Archive Worker & PowerShell Guard Wrapper',
          path: 'Guardian-DFIR-Archive-12Mo & $PSHOME\\profile.ps1 wrapper',
          state: 'CLEANLY REMOVED ON FULL UNDO',
          detail:
            'Removes the scheduled compression task and profile hash-verification wrapper smoothly when rolling back Logging or ProfileGuard.'
        }
      ],
      untouched: [
        {
          setting: '12-Month Compressed Forensic Archives Kept Safe',
          detail:
            'Collected monthly EventLogs and Prefetch zips remain safely preserved on disk unless you explicitly supply -RemoveArchives.'
        },
        {
          setting: 'Insecure Open Wi-Fi Profiles Not Re-Exposed Automatically',
          detail:
            'DPAPI-backed Wi-Fi XML backups stay stored rather than silently re-importing open airport/hotel networks unless you explicitly supply -RestoreWifiProfiles.'
        },
        {
          setting: 'ForensicReadiness (FOR-01..02) & System Hardware State',
          detail:
            'ForensicReadiness is strictly read-only with nothing to undo, and neither Apply nor Rollback touches BIOS/UEFI firmware, bootloaders, partitions, or BitLocker keys.'
        },
        {
          setting: 'DoD NIPR, SIPR & .mil Managed Workstations',
          detail:
            'Delegates through Invoke-GuardianHardening.ps1 so .mil domains and enterprise-managed systems remain hard-blocked before any action.'
        }
      ]
    },

    elementsSectionEyebrow: 'Main-Point-by-Main-Point Recovery Architecture',
    elementsSectionTitle: 'Every Parameter, Snapshot Pattern & Safety Switch Inside Invoke-GuardianRollback.ps1 Explained',
    elementBreakdown: [
      {
        number: '01',
        xmlKey: '-PreviewOnly (Non-Elevated Dry Inspect)',
        controlIds: 'Read-Only Preview • Zero Writes',
        title: 'Safe Non-Admin Snapshot Inspection Before Running Any Undo',
        snippet:
          '.\\hardening-suite\\Invoke-GuardianRollback.ps1 -PreviewOnly -Module NetworkWifi -TierScope Tier2Only',
        whatItDoes:
          'Resolves target modules, TierScope, SnapshotDir, and matches latest logging/profileguard/network/exploit-prechange-*.json files locally without admin prompts or system changes.',
        hardeningFocus:
          'Removes guesswork and builds confidence: you see the exact snapshot file and scope before executing elevated rollback.'
      },
      {
        number: '02',
        xmlKey: '-Module (Single or Multi-Module Scope)',
        controlIds: '5 Domain Filters • Default: All',
        title: 'ValidateSet Isolation Across Logging, ProfileGuard, NetworkWifi & ExploitCredential',
        snippet:
          '[ValidateSet(\'All\', \'Logging\', \'ProfileGuard\', \'NetworkWifi\', \'ExploitCredential\', \'ForensicReadiness\')]\n[string[]]$Module = @(\'All\')',
        whatItDoes:
          'Restricts restoration strictly to the specific subsystem(s) you name (accepting one module or a comma-separated list) while marking ForensicReadiness read-only.',
        hardeningFocus:
          'Eliminates all-or-nothing rollback friction when only one feature interacts with a legacy app or NAS.'
      },
      {
        number: '03',
        xmlKey: '-TierScope (All | Tier1Only | Tier2Only)',
        controlIds: 'Surgical Tier Step-Down',
        title: 'Step Down Tier 2 Extras Back to Standard While Keeping Core Hygiene',
        snippet:
          '.\\hardening-suite\\Invoke-GuardianRollback.ps1 -TierScope Tier2Only',
        whatItDoes:
          'Delegates -RollbackScope Tier2Only so Tier 2 rules (RunAsPPL = 2, SMB signing, Block-mode ASR, Tier 2 firewall/audit channels) unwind cleanly while Tier 1 remains active.',
        hardeningFocus:
          'Preserves high-value baseline security effortlessly even when strict operator settings need relaxation.'
      },
      {
        number: '04',
        xmlKey: 'Latest Pre-Change Snapshot Resolution',
        controlIds: 'Pre-Change JSON Artifacts',
        title: 'Automatic Timestamped Snapshot Matching & Baseline Fallback',
        snippet:
          '$latest = Get-ChildItem -LiteralPath $SnapshotDir -Filter $pat -File | Sort-Object Name -Descending | Select-Object -First 1',
        whatItDoes:
          'Selects the newest pre-change JSON snapshot captured prior to Apply (or falls back cleanly to safe baseline defaults if snapshots were stored externally).',
        hardeningFocus:
          'Ensures accurate restoration of the exact original Windows values rather than blunt generic resets.'
      },
      {
        number: '05',
        xmlKey: '-RestoreWifiProfiles & -RemoveArchives',
        controlIds: 'Explicit Opt-In Switches',
        title: 'Protective Defaults Preserving Evidence & Purged Open Networks',
        snippet:
          '# Both switches default to $false so archives and open-SSID cleanups stay safe unless explicitly opted in',
        whatItDoes:
          'Refuses to re-import old open Wi-Fi profiles or delete 12-month compressed .evtx/.pf archives unless you intentionally include -RestoreWifiProfiles or -RemoveArchives.',
        hardeningFocus:
          'Guarantees routine troubleshooting never erases valuable forensic history or re-exposes travel Wi-Fi probing silently.'
      },
      {
        number: '06',
        xmlKey: 'Orchestrator Delegation & -PassThru',
        controlIds: 'Invoke-GuardianHardening.ps1 -Mode Rollback',
        title: 'Unified Execution, Compliance Reporting & Automation Support',
        snippet:
          '& $orchestratorPath @invArgs # Passes Mode=Rollback, Modules, RollbackScope, SnapshotDir, ReportDir, PassThru',
        whatItDoes:
          'Delegates validated arguments cleanly to Invoke-GuardianHardening.ps1 in Rollback mode, generating structured JSON/Markdown audit reports under scratch\\reports\\.',
        hardeningFocus:
          'Guarantees rollback actions pass identical .mil boundary checks and produce clear verification logs just like Apply.'
      }
    ],

    purposeAndDesign: [
      {
        badge: 'Built To Be Invisible',
        title: 'Engineered for Zero Interference With Everyday PC Use',
        body:
          'Zero resident tray bloat, negligible ~1–3 GB/yr disk usage, and standard user ergonomics ensure most Guardians never notice the hardening suite running at all.'
      },
      {
        badge: 'Zero Guesswork',
        title: 'Always Verify Targets Non-Destructively With -PreviewOnly',
        body:
          'Preview matched snapshot files, module targets, and tier scopes without administrator privileges before touching any Windows setting.'
      },
      {
        badge: 'Surgical Scope',
        title: 'Undo Just One Module or Just Tier 2 In Seconds',
        body:
          'If one older NAS or specialized tool hits a snag, unwind only -Module NetworkWifi or -TierScope Tier2Only while keeping everything else protected.'
      },
      {
        badge: 'Clean Escape Hatch',
        title: 'One Command Returns Windows 11 Back to Exact Prior State',
        body:
          'Running elevated -TierScope All restores exact pre-change snapshots cleanly and verifies completion via JSON/Markdown reporting and Test-GuardianSuite.ps1 (12/12 PASS).'
      }
    ],

    stagesSectionEyebrow: 'Step-by-Step Restoration Workflow',
    stagesSectionTitle: 'How to Preview Safely, Relax One Setting, or Restore Complete Prior State',

    stages: [
      {
        number: '01',
        name: 'Stage 1 — Non-Admin Safe Preview (-PreviewOnly)',
        context: 'Zero OS Writes • Recommended First Check',
        goal:
          'Inspect available pre-change snapshots and verify target scope safely with zero elevation.',
        actions: [
          {
            controlIds: '-PreviewOnly',
            title: 'Preview Matched Snapshots & Scope in PowerShell 5.1',
            instruction:
              'powershell.exe -NoProfile -ExecutionPolicy Bypass -File .\\hardening-suite\\Invoke-GuardianRollback.ps1 -PreviewOnly',
            rationale:
              'Prints exact module status, snapshot JSON filenames, and preservation flags cleanly without altering Windows.'
          }
        ]
      },
      {
        number: '02',
        name: 'Stage 2 — Targeted Relaxation (-TierScope Tier2Only or -Module)',
        context: 'Administrator PowerShell • Keeps Tier 1 Intact',
        goal:
          'Resolve unexpected behavior with one peripheral, NAS, or dev app while keeping everyday defenses active.',
        actions: [
          {
            controlIds: 'Tier2Only • Single Module',
            title: 'Step Back Tier 2 Extras or Isolate One Module',
            instruction:
              'In Administrator PowerShell: .\\hardening-suite\\Invoke-GuardianRollback.ps1 -TierScope Tier2Only (or target -Module NetworkWifi -TierScope Tier2Only for legacy NAS compatibility).',
            rationale:
              'Restores strict Tier 2 rules in seconds while leaving everyday Tier 1 logging, profile integrity, manual Wi-Fi, and Firewall active.'
          }
        ]
      },
      {
        number: '03',
        name: 'Stage 3 — Complete Baseline Undo (-TierScope All) & Audit Verify',
        context: 'Administrator PowerShell • Full Snapshot Restoration',
        goal:
          'Undo every module back to pre-hardening Windows configuration whenever desired.',
        actions: [
          {
            controlIds: '-TierScope All • Audit Verify',
            title: 'Restore Full Pre-Change Snapshots Cleanly',
            instruction:
              'In Administrator PowerShell: .\\hardening-suite\\Invoke-GuardianRollback.ps1 -TierScope All (optionally add -RestoreWifiProfiles or -RemoveArchives if desired; inspect scratch\\reports\\ afterward).',
            rationale:
              'Replays every module snapshot cleanly back to pre-change state and generates a timestamped Markdown/JSON rollback report.'
          }
        ]
      }
    ],

    safetyTitle: 'Lightweight Stability, Full Reversibility & Personal / BYOD Guarantee',
    safetyAndRollback:
      'Invoke-GuardianRollback.ps1 pairs snapshot-backed precision with strict Personal / BYOD guardrails tested by Test-GuardianSuite.ps1 (12/12 PASS): firmware variables, UEFI locks, boot records, partitions, BitLocker keys, and DoD-managed workstations remain completely untouched, while compressed forensic archives and cleaned open Wi-Fi records stay protected unless explicitly requested with -RemoveArchives or -RestoreWifiProfiles.',

    relatedTrackIds: ['win11'],
    relatedPostureSlug: 'safety-reversibility',
    relatedPostureLabel: 'Inspect Safety & Reversibility Posture Brief'
  },
  {
    slug: 'technical-annex-a',
    downloadId: 'technical-annex-a',
    filename: 'Technical-Annex-Agentic-AI-Threat-Modeling-and-Remediation.md',
    shortLabel: 'Technical Annex A (ARTEX)',
    repoPath: 'white-paper/annexes/Technical-Annex-Agentic-AI-Threat-Modeling-and-Remediation.md',
    badge: 'Technical Annex A • ARTEX Threat Model',
    eyebrow: 'Standalone Resource Info Brief • Personal / BYOD Only',
    title: 'Technical Annex A: Threat Modeling Agentic AI (ARTEX) & Unified Remediation',
    subtitle:
      'Eliminating the Personal-Device "Diving Board," Defeating Multi-Point Infection & Data Poisoning, and Multiplying Entry Barriers Force-Wide',
    metrics: '56 Controls Mapped • Windows 11 + POSIX + Mobile • Fully Reversible',
    summary:
      'Technical Annex A supplements the main USSF Cyber Hygiene White Paper with a deep technical threat model against open-source autonomous agentic AI penetration-testing frameworks such as BaaRai/ARTEX. It traces how unhardened consumer defaults act as an adversary "diving board" that co-opts personal devices into part of an enemy weapon system—inducing troop confusion, multi-point infection, and data poisoning—and maps every implemented Windows 11, POSIX, Mobile, Release Kit, and AES-256-GCM Portal control to the exact kill-chain stages they break.',

    problemStatement: {
      eyebrow: 'Agentic AI Threat Model (BaaRai/ARTEX)',
      headline: 'Why Autonomous AI Orchestration Turns Consumer Defaults Into Weapon Systems',
      lead:
        'Autonomous agentic platforms like ARTEX (github.com/BaaRai/ARTEX) replace slow manual probing with closed-loop Planner–Worker multi-agent orchestration backed by Shared Asset and Exploration graphs—compressing exploit chaining against unhardened personal hardware from weeks to minutes.',
      paragraphs: [
        'In an unhardened consumer environment, personal laptops and smartphones carry permissive broadcast discovery (LLMNR, mDNS, NetBIOS), open/hidden-SSID Wi-Fi auto-join, wireless file-sharing bindings, legacy NTLM negotiation, 2G cellular fallback, and plaintext DNS. Instead of merely stealing local files, adversaries leverage personal devices as an expansive diving board to stage zero-day vulnerabilities and co-opt service members’ trusted hardware into distributed staging and pivot infrastructure.',
        'Worse, compromised personal devices create multi-point cross-device infection vectors across residential, hotel, and travel subnets while allowing adversaries to spoof or sever off-network emergency coordination and inject poisoned information designed to trigger troop confusion during crisis onset.',
        'Raising local thresholds on one device helps that user; deploying zero-cost, fully reversible hardening consistently across thousands of Guardians compounds the adversary’s barrier to entry exponentially—starving Shared Asset Graphs, exhausting Exploration Graphs, and forcing noisy machine-speed behavior into 12-month tamper-locked forensic tripwires.'
      ],
      threatVectors: [
        {
          tag: 'Autonomous Orchestration',
          controlIds: 'BaaRai/ARTEX',
          title: 'Closed-Loop Planner–Worker Kill-Chain Chaining',
          body:
            'Planner agents break objectives into concurrent intents dispatched to Worker agents running live recon and exploit tooling tracked across Shared Asset and Per-Task Exploration graphs. Self-hosted forks using local Ollama models can strip human-approval and scope brakes entirely.'
        },
        {
          tag: 'Adversary Diving Board',
          controlIds: 'NET-01..06 • PNET-01..04 • MOB-05..10',
          title: 'Multi-Point Lateral Pivoting & Protocol Ingress',
          body:
            'Enabled LLMNR, mDNS, NetBIOS, Wi-Fi SMB bindings, open Wi-Fi auto-join, and 2G fallback let a single compromised device poison and infect surrounding personal hardware on shared home, airport, or hotel networks.'
        },
        {
          tag: 'Crisis Tempo Disruption',
          controlIds: 'EXP-02 • MOB-11..14 • UAC Token Filter',
          title: 'Troop Confusion, Data Poisoning & Emergency Hijack',
          body:
            'Stolen LSASS/browser/OAuth tokens, weak phone locks, or unencrypted DNS/SMS channels enable false emergency cues, schedule/contact data poisoning, and disruption of off-network Guardian-to-leadership coordination.'
        },
        {
          tag: 'Stealth Dwell Extension',
          controlIds: 'LOG-01..09 • PLOG-01..04 • FOR-01..02',
          title: 'Machine-Speed Burst Erasure on Stock Rolling Logs',
          body:
            'Stock 15–20 MB circular .evtx files, Windows’ 1,024-file Prefetch cap, and volatile consumer journald configs overwrite high-tempo automated execution bursts before incident triage ever begins.'
        }
      ]
    },

    purposeAndDesign: [
      {
        badge: 'Zero-Day Reachability Cut',
        title: 'A Zero-Day in a Disabled Protocol Cannot Execute',
        body:
          'Disabling LLMNR, mDNS, NetBIOS, NTLMv1, SMBv1, anonymous SMB, RemoteRegistry, Wi-Fi SMB bindings, and 2G baseband fallback removes entire protocol classes before any patch is needed.'
      },
      {
        badge: 'Force-Wide Barrier Scaling',
        title: 'Multiplying Entry Friction Across Thousands of Guardians',
        body:
          'Lightweight native PowerShell 5.1, atomic POSIX drop-ins, and zero-drain mobile toggles scale cleanly even to older budget hardware without licensing costs or commercial bloat.'
      },
      {
        badge: 'Gated Plaintext Integrity',
        title: 'Readable Scripts Behind PBKDF2-SHA256 + AES-256-GCM',
        body:
          'Keeping downloadable scripts un-obfuscated preserves operator trust and avoids AV/EDR false positives, while the static cryptographic portal gate blocks open-web AI recon scraping.'
      },
      {
        badge: 'Stability-First Engineering',
        title: 'Reversible Snapshots, Drop-Ins & Non-Root Guardrails',
        body:
          'Strict .mil/DoD exclusions (PRE-02), RunAsPPL = 2 without UEFI lock, atomic 99-guardian-* POSIX files, and granular rollback scripts prevent firmware/bootlock or workflow lockouts.'
      }
    ],

    stagesSectionEyebrow: 'Unified 4-Stage Kill-Chain Remediation',
    stagesSectionTitle: 'How Our Implemented Controls Break Each Agentic AI Stage',
    stages: [
      {
        number: '01',
        name: 'Stage 1 — Starving the Shared Asset Graph (Ingress & Protocol Stripping)',
        context: 'Windows 11 NET-01..06 • POSIX PNET-01..04 • Mobile MOB-05..10',
        goal:
          'Eliminate exposed wireless, broadcast, cellular, and inbound listening services so automated scanners find zero cheap footholds.',
        actions: [
          {
            controlIds: 'NET-01..06 • PNET-01..04 • MOB-05..10',
            title: 'Strip Broadcast Poisoning, Rogue Wi-Fi, Anonymous SMB & 2G Fallback',
            instruction:
              'Disable LLMNR/mDNS/NetBIOS, strip Wi-Fi file-sharing/L2 bindings, enforce NTLMv2 + no guest/anon SMB, block all inbound firewall profiles, enable MAC randomization, disable 2G, and bind Quad9 encrypted DNS (DoH/DoT).',
            rationale:
              'Deprives ARTEX-class Asset Graphs of lateral relay paths, Evil Twin auto-joins, IMSI-catcher SMS injection, and local DNS poisoning.'
          }
        ]
      },
      {
        number: '02',
        name: 'Stage 2 — Exhausting the Exploration Graph (Shell, Driver & Kernel Barriers)',
        context: 'Windows 11 PER/EXP • POSIX PPER/PEXP • Mobile MOB-01..04, 12',
        goal:
          'Block trivial script persistence, vulnerable hardware drivers (BYOVD), JIT zero-click parsers, and kernel introspection primitives.',
        actions: [
          {
            controlIds: 'PER-01..02 • EXP-01/03/04 • PPER/PEXP • MOB-01..04/12',
            title: 'Enforce Admin-Locked Shell Hashes, Blocklist/ASR & Tiered Kernel Drop-Ins',
            instruction:
              'Lock PowerShell/Git Bash startup SHA-256 hashes in System32 (or /etc/guardian-dfir), enforce VulnerableDriverBlocklistEnable = 1 + 6 ASR rules, apply Linux sysctl ptrace/kptr/eBPF drop-ins, reboot phones weekly, and use Tier 2 Lockdown/Advanced Protection on travel.',
            rationale:
              'Forces agentic exploration loops into deterministic dead ends when attempting script backdoors, macro/JS execution, or kernel driver abuse.'
          }
        ]
      },
      {
        number: '03',
        name: 'Stage 3 — Blocking Weapon-System Co-Option, Tokens & Data Poisoning',
        context: 'EXP-02 • UAC Remote Token Filter • LOG-08 • MOB-11/13/14/16',
        goal:
          'Stop credential/session-token theft and protect resilient off-network emergency communications.',
        actions: [
          {
            controlIds: 'EXP-02 • LOG-08 • MOB-11/13/14/16',
            title: 'Harden LSASS, Preserve UAC Token Filtering & Secure Emergency Comms',
            instruction:
              'Enable reversible RunAsPPL = 2 and WDigest off, retain LocalAccountTokenFilterPolicy = 0, keep transcription OFF by default, audit OAuth grants/passkeys, enforce 6+ digit mobile PINs + Stolen Device/Theft Lock + SIM PIN, and lock E2EE emergency apps with Registration Lock PINs.',
            rationale:
              'Prevents attackers from dumping memory credentials, hijacking persistent OAuth/browser sessions, or spoofing unit leadership comms.'
          }
        ]
      },
      {
        number: '04',
        name: 'Stage 4 — Machine-Speed Tripwires & Dwell-Time Collapse',
        context: 'Windows LOG-01..09 & FOR-01..02 • POSIX PLOG/PFOR • Mobile MOB-15',
        goal:
          'Capture automated execution bursts in tamper-resistant 12-month timelines without slowing daily work.',
        actions: [
          {
            controlIds: 'LOG-01..09 • PLOG-01..04 • FOR/PFOR • MOB-15',
            title: 'Preserve 12-Month AutoBackup, Prefetch Deltas, auditd & Read-Only Audits',
            instruction:
              'Maintain 6+5 AutoBackup channels with daily 03:15 AM compression (~1–3 GB/yr), delta-archive Prefetch before the 1,024-file cap, capture 4688/4104/4689 (and optional Sysmon 4.90) or Linux auditd execve, sync NTP clocks, and run non-root Android ADB audits temporarily.',
            rationale:
              'Collapses adversary dwell time by ensuring automated exploitation bursts remain preserved on ACL-locked local storage for rapid triage.'
          }
        ]
      }
    ],

    safetyTitle: 'Unified Reversible Stability & Access-Gated Distribution',
    safetyAndRollback:
      'Technical Annex A unifies Windows 11 (12/12 PASS), Mobile (8/8 PASS), POSIX Bash (7/7 PASS), Website (7/7 PASS), and SHA256SUMS.txt (0 OPSEC leaks). Every automated tool enforces strict Personal/BYOD boundaries, avoids UEFI/bootloader/root mutations, and provides granular one-command rollback.',

    ctaTitle: 'Download Technical Annex A or Follow the Beginner Setup Guide',
    relatedTrackIds: ['briefings', 'win11', 'posix', 'ios', 'android'],
    relatedPostureSlug: 'local-network',
    relatedPostureLabel: 'Inspect Local Network Containment Posture Brief'
  },
  {
    slug: 'step-by-step-instructions',
    downloadId: 'step-by-step-instructions',
    filename: 'Guardian-Release-Kit-README.md',
    shortLabel: 'Step-by-Step Instructions',
    repoPath: 'README.md',
    badge: 'Beginner Walkthrough • Zero Jargon',
    eyebrow: 'Standalone Resource Info Brief • Personal / BYOD Only',
    title: 'Step-by-Step Instructions: Zero-to-Protected & Easy Undo',
    subtitle:
      'Plain-English, Click-by-Click Guide for Non-Technical Guardians Across Windows 11, Mac/Linux, iPhone, and Android',
    metrics: '5–10 Min Setup • Safe Read-Only Check First • 1-Command Undo Anytime',
    summary:
      'Never run a security script before? Start here. This plain-English guide walks you click by click from downloading the right bundle for your personal computer or phone, checking what would change safely without touching anything, turning on everyday protection, verifying it worked, and completely undoing any setting whenever you want—with zero technical jargon.',

    problemStatement: {
      eyebrow: 'Why We Made This Simple',
      headline: 'Strong Security Only Works If Everyone Can Apply It Safely',
      lead:
        'You should not need a cybersecurity degree to keep your personal laptop or phone safe from Wi-Fi snoops, fake cell towers, or stolen logins.',
      paragraphs: [
        'Technical guides often jump straight into acronyms and long commands, causing non-technical users to either skip protection completely or hesitate out of fear they might break their laptop or lose home Wi-Fi.',
        'Every Guardian script is designed to run a harmless read-only inspection first—just looking at your device and writing a report card without changing a single setting. Only when you deliberately choose to apply changes does it turn on everyday protection, and a dedicated undo script reverses everything cleanly.'
      ],
      threatVectors: [
        {
          tag: 'Everyday Risk 1',
          controlIds: 'NET-01 • MOB-08',
          title: 'Public Wi-Fi Auto-Connect Traps',
          body:
            'Out of the box, laptops and phones remember airport, hotel, and coffee-shop Wi-Fi names and try to reconnect automatically—making it easy for a nearby attacker to impersonate that network.'
        },
        {
          tag: 'Everyday Risk 2',
          controlIds: 'LOG-01 • PLOG-01',
          title: 'Erased Security Clues',
          body:
            'Default Windows logs overwrite themselves quickly—meaning if something suspicious ever happens on your laptop, the trail can disappear before anyone can check it.'
        },
        {
          tag: 'Everyday Risk 3',
          controlIds: 'NET-02..05 • PNET-03',
          title: 'Open Doors on Shared Networks',
          body:
            'Default consumer sharing and local discovery settings broadcast your device name to strangers sharing the same hotel or apartment Wi-Fi.'
        },
        {
          tag: 'Everyday Risk 4',
          controlIds: 'MOB-05 • MOB-10 • MOB-12',
          title: 'Fake Cell Towers & Risky Phone Charging',
          body:
            'Leaving legacy 2G turned on, using unencrypted hotel DNS, or plugging phones straight into public USB ports exposes calls, texts, and data while traveling.'
        }
      ]
    },

    purposeAndDesign: [
      {
        badge: 'Step 1: Look Only',
        title: 'Harmless Practice Check Before Any Change',
        body:
          'Running the script by itself makes ZERO changes to your computer. It only checks how your device looks right now and saves a simple report card.'
      },
      {
        badge: 'Personal Devices Only',
        title: 'Automatic Safety Lock Against Work Computers',
        body:
          'The tools refuse to run on .mil or government-managed laptops. Only run them on computers and phones you personally own.'
      },
      {
        badge: 'Exact Copy-Paste',
        title: 'No Guessing Flags, Menus, or File Names',
        body:
          'Every step below gives the exact button to click or exact line to copy and paste—including how to put your home Wi-Fi name in safely.'
      },
      {
        badge: '100% Reversible',
        title: 'Easy Preview & Complete Undo Anytime',
        body:
          'If a home printer, old NAS drive, or app ever acts differently, you can preview and undo one piece or undo everything back to normal in under a minute.'
      }
    ],

    stagesSectionEyebrow: 'Click-by-Click Beginner Walkthrough',
    stagesSectionTitle: 'From First Download to Fully Protected—and How to Undo Everything',
    stages: [
      {
        number: '01',
        name: 'Stage 1 — Before You Click Anything (30-Second Prep)',
        context: 'Personal Devices Only • Pick Your Bundle',
        goal:
          'Make sure you are on your own personal device, download the right folder for your system, and extract it cleanly.',
        actions: [
          {
            controlIds: 'PRE-02 Safety Check',
            title: 'Confirm Personal Device Only & Download Your OS Bundle',
            instruction:
              'Make sure you are NOT on a government/DoD work computer. Scroll to OS Tracks on the home page, open your device card (Windows 11, Linux/macOS, iOS, or Android), and click the main Download Bundle button. (Optional: click Show Full under SHA-256 to verify the file fingerprint.)',
            rationale:
              'Each bundle contains only the clean files for your specific device—keeping setup simple and uncluttered.'
          }
        ]
      },
      {
        number: '02',
        name: 'Stage 2 — Windows 11 Click-by-Click (Check → Protect → Verify → Undo)',
        context: 'Personal Windows 11 Laptop or Desktop • ~5 Minutes',
        goal:
          'Unzip the Windows bundle, run a safe read-only check first, turn on Tier 1 Standard protection, and know the exact undo command.',
        actions: [
          {
            controlIds: 'Unzip + Safe Check',
            title: 'Step A: Extract Folder & Run the Safe Check (Makes Zero Changes)',
            instruction:
              'Right-click Guardian-Desktop-Windows11-v1.zip → click Extract All → click Extract. Open the new folder, click the address bar, type powershell, and press Enter. Paste this harmless check command: .\\hardening-suite\\Invoke-GuardianHardening.ps1',
            rationale:
              'Running without extra options checks your PC safely without changing any setting and shows you a report card.'
          },
          {
            controlIds: 'Apply + Verify',
            title: 'Step B: Turn On Protection (Admin PowerShell) & Confirm',
            instruction:
              'Click Start → type Windows PowerShell → right-click → Run as administrator. Use cd to move into your extracted folder, replace YourHomeWiFi with your real home Wi-Fi name, and run: .\\hardening-suite\\Invoke-GuardianHardening.ps1 -Mode Apply -Profile Standard -DeviceRole Auto -KeepWifiProfiles "YourHomeWiFi" — then confirm with: .\\hardening-suite\\Invoke-GuardianHardening.ps1 -Mode Verify -Profile Standard',
            rationale:
              'Applies everyday Standard protection without slowing down games or apps, keeps your trusted home Wi-Fi safe, and verifies every control is active.'
          },
          {
            controlIds: 'Easy Undo',
            title: 'Step C: How to Undo Everything Anytime',
            instruction:
              'Preview what undo will touch (changes nothing): .\\hardening-suite\\Invoke-GuardianRollback.ps1 -PreviewOnly — then to undo everything back to how it was before: .\\hardening-suite\\Invoke-GuardianRollback.ps1 -TierScope All',
            rationale:
              'Restores your exact saved settings automatically while keeping your compressed history safe.'
          }
        ]
      },
      {
        number: '03',
        name: 'Stage 3 — Linux & macOS Click-by-Click (Check → Protect → Verify → Undo)',
        context: 'Personal Linux or Mac • ~5 Minutes',
        goal:
          'Unzip the POSIX bundle, mark the script runnable, check safely first, apply Standard protection, and preview/undo anytime.',
        actions: [
          {
            controlIds: 'Audit → Apply → Verify',
            title: 'Step A: Unzip, Check Safely, Apply & Verify',
            instruction:
              'Double-click Guardian-Desktop-POSIX-Linux-macOS-v1.zip to unzip it. Open Terminal, cd into the unzipped folder, and run: chmod +x posix-hardening/guardian-posix-harden.sh posix-hardening/guardian-posix-rollback.sh — Check safely (zero changes): ./posix-hardening/guardian-posix-harden.sh — Apply Standard: sudo ./posix-hardening/guardian-posix-harden.sh --mode apply --profile standard — Verify: sudo ./posix-hardening/guardian-posix-harden.sh --mode verify',
            rationale:
              'Uses tiny separate 99-guardian-* files so your original Mac or Linux settings files are never overwritten.'
          },
          {
            controlIds: 'Easy Undo',
            title: 'Step B: Preview & Undo Everything Anytime',
            instruction:
              'Preview without changing anything: ./posix-hardening/guardian-posix-rollback.sh --preview — Undo everything back to default: sudo ./posix-hardening/guardian-posix-rollback.sh --tier all',
            rationale:
              'Cleanly removes the drop-in files and restores original vendor defaults in seconds.'
          }
        ]
      },
      {
        number: '04',
        name: 'Stage 4 — iPhone (iOS) & Android Click-by-Click (Toggles & Instant Undo)',
        context: 'Personal Smartphone • ~5 Minutes • Zero Rooting',
        goal:
          'Turn on built-in phone privacy toggles in the right order without draining battery or risking device locks.',
        actions: [
          {
            controlIds: 'iPhone (iOS) 5-Min Setup',
            title: 'iPhone: Weekly Reboot, Encrypted DNS First, Then Lockdown for Travel',
            instruction:
              '1) Power off and restart your iPhone once a week. 2) Turn Bluetooth & Wi-Fi off in Settings (not Control Center) when not using them. 3) Set Settings → Wi-Fi → (i) → Private Wi-Fi Address = Rotating, and turn off Ask to Join Networks. 4) In Settings → Face ID & Passcode, turn Accessories OFF and Stolen Device Protection ON. 5) BEFORE travel Lockdown Mode, install guardian-encrypted-dns.mobileconfig first, then toggle Lockdown Mode ON in Privacy & Security. (Undo anytime by toggling Lockdown Mode off or tapping Remove Profile in VPN & Device Management.)',
            rationale:
              'Installing the encrypted DNS profile BEFORE turning on Lockdown Mode prevents Apple from blocking the new DNS profile.'
          },
          {
            controlIds: 'Android 5-Min Setup',
            title: 'Android: Disable 2G, Set Quad9 Private DNS & Travel Protection',
            instruction:
              '1) Restart your phone once a week. 2) Open Settings → Network & internet → SIMs → turn Allow 2G OFF. 3) Under Settings → Network & internet → Private DNS, choose Private DNS provider hostname and type dns.quad9.net. 4) Turn Bluetooth/NFC off when idle and set Wi-Fi MAC Privacy to Randomized. 5) Turn on Theft Detection Lock and (for travel) Advanced Protection Mode in Security & privacy. (Undo anytime by switching those same Settings toggles back off.)',
            rationale:
              'Blocks fake 2G cell towers and public Wi-Fi DNS snooping using 100% built-in Android settings with zero battery drain.'
          },
          {
            controlIds: 'Invoke-GuardianMobilePreTdy.ps1',
            title: 'Optional: Companion Pre-TDY Script & 1-Tap iPhone Home Screen Icon',
            instruction:
              'Phones do not run PowerShell (.ps1) files directly—run the script from your personal Windows PC after unzipping the Mobile bundle. Test safely first (changes nothing): .\\mobile-playbooks\\scripts\\Invoke-GuardianMobilePreTdy.ps1 -PreviewOnly. For Android (USB cable attached with USB Debugging temporarily ON): run .\\mobile-playbooks\\scripts\\Invoke-GuardianMobilePreTdy.ps1 -Platform Android -Stage PreTdy before travel (it applies Private DNS, Bluetooth/Wi-Fi scan off, and 30s lock, then opens Settings screens for Allow 2G & Advanced Protection) and run -Stage Return when home (turn USB Debugging OFF immediately after). For iPhone: run .\\mobile-playbooks\\scripts\\Invoke-GuardianMobilePreTdy.ps1 -Platform iOS to verify your DoH profile and build the 2-minute 5-button "Guardian TDY Hygiene" Apple Shortcut pinned as a 1-tap icon right on your Home Screen.',
            rationale:
              'Gives non-technical Guardians a repeatable 1-tap travel icon on iPhone and automated non-root travel setup and return undo on Android without risking device stability.'
          }
        ]
      }
    ],

    safetyTitle: 'Zero-Risk Beginner Promise & Need-Help Feedback Link',
    safetyAndRollback:
      'None of these steps root phones, flash firmware, lock BIOS/UEFI, or touch DoD workstations. If any step feels confusing or an error pops up, click Feedback below and share what happened (remembering never to include passwords or personal computer names).',

    ctaTitle: 'Download the Release Kit README or Open Your Device Track',
    relatedTrackIds: ['win11', 'posix', 'ios', 'android', 'briefings'],
    relatedPostureSlug: 'safety-reversibility',
    relatedPostureLabel: 'Inspect Safety & Reversibility Posture Brief'
  }
];

export function findResourceInfo(idOrSlug) {
  if (!idOrSlug) return null;
  const key = String(idOrSlug).toLowerCase();
  return (
    RESOURCE_INFO_PAGES.find(
      (r) => r.slug.toLowerCase() === key || r.downloadId.toLowerCase() === key
    ) || null
  );
}
