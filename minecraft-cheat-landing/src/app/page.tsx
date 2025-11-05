export default function Home() {
  const features: {
    title: string;
    description: string;
    icon: "shield" | "sword" | "feather";
  }[] = [
    {
      title: "Undetectable Bypass",
      description:
        "Stay ahead of anti-cheat updates with adaptive packet spoofing and AI-driven detection evasion tuned for major servers.",
      icon: "shield",
    },
    {
      title: "Combat Dominance",
      description:
        "Perfectly timed criticals, reach optimization, and aim smoothing keep your fights looking legit while landing every hit.",
      icon: "sword",
    },
    {
      title: "Movement Freedom",
      description:
        "Glide, long-jump, and scaffold with humanized pathing that mimics real player input to slip past server-side checks.",
      icon: "feather",
    },
  ];

  const modules = [
    {
      name: "Crystal Engine",
      text: "Optimizes crystal placement with predictive aura sequencing and smart obsidian placement.",
    },
    {
      name: "Builder Suite",
      text: "Auto-towers, tracers, and legit scaffolds with pace control and randomization.",
    },
    {
      name: "Visual ESP",
      text: "Highly customizable ESP overlays with threat scoring and loot prioritization.",
    },
  ];

  const faqs = [
    {
      q: "Is VoidReach compatible with every Minecraft version?",
      a: "VoidReach officially supports 1.8.9 and 1.20.4 Forge/Fabric clients with automatic profile syncing.",
    },
    {
      q: "How often do you push updates?",
      a: "Engine patches ship weekly, with hotfixes pushed instantly when new anti-cheat signatures are detected.",
    },
    {
      q: "Do you offer refunds?",
      a: "We back every purchase with a 7-day no-questions-asked refund if the client fails to inject or perform.",
    },
  ];

  const stats = [
    { label: "Servers Supported", value: "120+" },
    { label: "Monthly Updates", value: "8" },
    { label: "Active Users", value: "32k" },
  ];

  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-950 text-slate-50">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-24 h-[28rem] w-[28rem] -translate-x-1/2 rounded-full bg-emerald-500/30 blur-3xl" />
        <div className="absolute inset-0 opacity-20 [background-image:radial-gradient(circle_at_1px,rgba(255,255,255,0.12)_1px,transparent_0)] [background-size:40px_40px]" />
        <div className="absolute left-0 top-0 h-64 w-64 -translate-x-1/3 -translate-y-1/2 rounded-full bg-emerald-600/20 blur-3xl" />
        <div className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-black via-slate-950/80 to-transparent" />
      </div>

      <header className="sticky top-0 z-10 border-b border-white/10 bg-slate-950/70 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <div className="flex items-center gap-2 text-xl font-semibold tracking-tight">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-emerald-500/20 text-emerald-300">
              VR
            </span>
            <span>VoidReach</span>
          </div>
          <nav className="hidden items-center gap-8 text-sm font-medium text-slate-300 md:flex">
            <a href="#modules" className="transition hover:text-white">
              Modules
            </a>
            <a href="#features" className="transition hover:text-white">
              Features
            </a>
            <a href="#pricing" className="transition hover:text-white">
              Pricing
            </a>
            <a href="#faq" className="transition hover:text-white">
              FAQ
            </a>
          </nav>
          <a
            href="#download"
            className="rounded-full bg-emerald-500 px-5 py-2 text-sm font-semibold text-black transition hover:bg-emerald-400"
          >
            Download Loader
          </a>
        </div>
      </header>

      <main className="mx-auto flex max-w-6xl flex-col gap-24 px-6 pb-24 pt-20 sm:pt-32">
        <section className="grid gap-16 lg:grid-cols-[1.15fr_1fr]">
          <div className="flex flex-col gap-8">
            <div className="inline-flex w-fit items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-emerald-300">
              Premium Minecraft Client
            </div>
            <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
              Dominate competitive servers with humanized automation.
            </h1>
            <p className="max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
              VoidReach is an elite cheat client engineered for stealth, speed,
              and precision. Our adaptive bypass engine keeps you invisible
              while intelligent modules execute every mechanic like a seasoned
              pro.
            </p>
            <div className="flex flex-wrap items-center gap-4" id="download">
              <a
                className="group flex items-center gap-3 rounded-full bg-emerald-500 px-6 py-3 text-sm font-semibold text-black transition hover:bg-emerald-400"
                href="#pricing"
              >
                Get Lifetime Access
                <svg
                  className="h-4 w-4 transition group-hover:translate-x-1"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M5 12h14m-7-7 7 7-7 7"
                  />
                </svg>
              </a>
              <a
                className="rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-slate-200 transition hover:border-white/40 hover:text-white"
                href="#modules"
              >
                Explore Modules
              </a>
            </div>
            <div className="grid w-full gap-6 rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur sm:grid-cols-3">
              {stats.map((item) => (
                <div key={item.label} className="flex flex-col gap-1">
                  <span className="text-sm text-slate-400">{item.label}</span>
                  <span className="text-2xl font-semibold text-white">
                    {item.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
          <div className="relative isolate">
            <div className="absolute inset-0 -z-10 rounded-3xl bg-gradient-to-br from-emerald-500/30 via-emerald-500/5 to-transparent blur-2xl" />
            <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-6 shadow-[0_45px_120px_-40px_rgba(16,185,129,0.5)]">
              <div className="mb-6 flex items-center justify-between">
                <span className="text-sm font-medium text-slate-400">
                  Live Match Overlay
                </span>
                <span className="rounded-md bg-emerald-500/20 px-2 py-1 text-xs font-semibold text-emerald-300">
                  Stealth Mode
                </span>
              </div>
              <div className="space-y-4 text-sm text-slate-300">
                <div className="flex items-center justify-between rounded-lg border border-white/10 bg-white/5 px-4 py-3">
                  <div>
                    <p className="font-semibold text-white">KillAura Smart</p>
                    <p className="text-xs text-slate-400">
                      Auto-target & legit CPS curve
                    </p>
                  </div>
                  <span className="text-xs text-emerald-300">Active</span>
                </div>
                <div className="flex items-center justify-between rounded-lg border border-white/5 bg-gradient-to-r from-emerald-500/10 to-emerald-500/5 px-4 py-3">
                  <div>
                    <p className="font-semibold text-white">Velocity Control</p>
                    <p className="text-xs text-slate-400">
                      Adaptive motion with hit scan sync
                    </p>
                  </div>
                  <span className="text-xs text-emerald-300">Synced</span>
                </div>
                <div className="flex items-center justify-between rounded-lg border border-white/10 bg-white/5 px-4 py-3">
                  <div>
                    <p className="font-semibold text-white">Crystal Aura</p>
                    <p className="text-xs text-slate-400">
                      Predictive detonation with safe radius
                    </p>
                  </div>
                  <span className="text-xs text-emerald-300">Queued</span>
                </div>
                <div className="rounded-2xl border border-white/10 bg-slate-950/60 p-4">
                  <p className="text-xs uppercase tracking-[0.4em] text-emerald-300">
                    Win Probability
                  </p>
                  <div className="mt-3 h-40 w-full overflow-hidden rounded-xl bg-slate-900">
                    <div className="relative h-full w-full">
                      <div className="absolute inset-x-0 top-1/2 h-px bg-gradient-to-r from-transparent via-emerald-500/40 to-transparent" />
                      <div className="absolute inset-4 rounded-lg bg-gradient-to-tr from-emerald-500/30 via-emerald-500/5 to-transparent shadow-[0_0_40px_rgba(16,185,129,0.25)]" />
                      <div className="absolute inset-4 grid grid-cols-6 gap-2">
                        {[68, 72, 69, 74, 81, 92].map((value, index) => (
                          <div
                            key={index}
                            className="flex flex-col justify-end rounded-md bg-emerald-500/30"
                            style={{ height: `${value}%` }}
                          >
                            <span className="mb-2 text-center text-[10px] font-medium text-emerald-200">
                              {value}%
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="features" className="space-y-12">
          <div className="flex flex-col gap-4">
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              Built to stay ahead of every patch.
            </h2>
            <p className="max-w-2xl text-base leading-relaxed text-slate-300">
              Our security research team reverse-engineers new defense layers
              within hours, feeding improvements into our bypass pipeline and
              keeping VoidReach undetected across the networks that matter.
            </p>
          </div>
          <div className="grid gap-6 lg:grid-cols-3">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="group flex h-full flex-col gap-4 rounded-3xl border border-white/10 bg-slate-900/50 p-6 transition hover:border-emerald-400/60 hover:bg-slate-900"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-500/15 text-emerald-300">
                  <FeatureIcon type={feature.icon} />
                </div>
                <h3 className="text-xl font-semibold text-white">
                  {feature.title}
                </h3>
                <p className="text-sm leading-relaxed text-slate-300">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section
          id="modules"
          className="grid gap-10 rounded-3xl border border-white/10 bg-gradient-to-br from-emerald-500/10 via-slate-950 to-slate-950 p-10 lg:grid-cols-[1fr_1.1fr]"
        >
          <div className="space-y-4">
            <p className="text-xs uppercase tracking-[0.4em] text-emerald-300">
              Core Modules
            </p>
            <h2 className="text-3xl font-semibold leading-tight text-white">
              Modular power, synced in the cloud.
            </h2>
            <p className="text-sm leading-relaxed text-slate-200">
              Craft playlists of combat, movement, and utility modules that sync
              across devices. Every toggle is version-controlled and gives you
              point-in-time rollback if a patch drops mid-fight.
            </p>
            <div className="rounded-2xl border border-emerald-400/30 bg-emerald-500/10 p-4 text-sm text-emerald-100">
              Auto cloud-backups guarantee you never lose a config, even after
              wipes. Import routines from pro teams with a single link.
            </div>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {modules.map((module) => (
              <div
                key={module.name}
                className="flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-slate-900/60 p-5"
              >
                <div>
                  <span className="text-xs uppercase tracking-[0.3em] text-emerald-400">
                    Module
                  </span>
                  <h3 className="mt-2 text-xl font-semibold text-white">
                    {module.name}
                  </h3>
                </div>
                <p className="mt-3 text-sm text-slate-300">{module.text}</p>
                <a
                  href="#"
                  className="mt-6 inline-flex items-center gap-2 text-xs font-semibold text-emerald-300 transition hover:text-emerald-200"
                >
                  View showcase
                  <svg
                    className="h-3.5 w-3.5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="m9 6 6 6-6 6" />
                  </svg>
                </a>
              </div>
            ))}
          </div>
        </section>

        <section className="grid gap-8 lg:grid-cols-[1fr_0.9fr]">
          <div className="space-y-4">
            <p className="text-xs uppercase tracking-[0.4em] text-emerald-300">
              Real Feedback
            </p>
            <h2 className="text-3xl font-semibold text-white sm:text-4xl">
              Trusted by scrim leaders and tournament grinders.
            </h2>
            <p className="text-sm leading-relaxed text-slate-300">
              VoidReach powers private rosters and top ladder teams worldwide.
              Our clients leverage the stealth modules to secure leaderboard
              placements while keeping accounts spotless.
            </p>
          </div>
          <div className="grid gap-4">
            <blockquote className="rounded-3xl border border-white/10 bg-slate-900/70 p-6 text-sm leading-relaxed text-slate-200">
              “Swapped to VoidReach mid-season and instantly saw win-rates jump.
              The legit velocity blend is miles ahead and replay-safe.”
              <footer className="mt-4 text-xs text-slate-400">
                — Hexen, Scrim Captain @ Solaris
              </footer>
            </blockquote>
            <blockquote className="rounded-3xl border border-white/10 bg-slate-900/70 p-6 text-sm leading-relaxed text-slate-200">
              “Auto crystal sequencing and obsidian placement is unreal. Our
              base defenses hold twice as long with motion scripts.”
              <footer className="mt-4 text-xs text-slate-400">
                — Vanta, HCF Builder
              </footer>
            </blockquote>
          </div>
        </section>

        <section
          id="pricing"
          className="grid gap-8 rounded-3xl border border-white/10 bg-slate-900/70 p-10 lg:grid-cols-[1.1fr_1fr]"
        >
          <div className="space-y-4">
            <p className="text-xs uppercase tracking-[0.4em] text-emerald-300">
              Choose Your Access
            </p>
            <h2 className="text-3xl font-semibold text-white">
              Simple pricing, constant updates.
            </h2>
            <p className="text-sm leading-relaxed text-slate-300">
              Every plan includes unlimited config slots, daily build pushes,
              and instant access to our bypass radar. Upgrade or downgrade any
              time from your dashboard.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="flex h-full flex-col justify-between rounded-3xl border border-white/15 bg-slate-950/70 p-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-semibold text-white">Monthly</h3>
                  <span className="rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-semibold text-emerald-300">
                    Most Flexible
                  </span>
                </div>
                <p className="text-3xl font-semibold text-white">$25</p>
                <p className="text-xs text-slate-400">
                  Full feature stack, loader updates, standard support.
                </p>
              </div>
              <a
                href="#"
                className="mt-6 inline-flex items-center justify-center rounded-full bg-white px-4 py-2 text-sm font-semibold text-black transition hover:bg-emerald-400 hover:text-black"
              >
                Start Monthly
              </a>
            </div>
            <div className="flex h-full flex-col justify-between rounded-3xl border border-emerald-400/40 bg-emerald-500/10 p-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-semibold text-white">
                    Lifetime
                  </h3>
                  <span className="rounded-full bg-emerald-400/30 px-3 py-1 text-xs font-semibold text-emerald-100">
                    Best Value
                  </span>
                </div>
                <p className="text-3xl font-semibold text-white">$180</p>
                <p className="text-xs text-emerald-100">
                  Priority bypass previews, private beta modules, white-glove
                  support channel.
                </p>
              </div>
              <a
                href="#"
                className="mt-6 inline-flex items-center justify-center rounded-full bg-emerald-500 px-4 py-2 text-sm font-semibold text-black transition hover:bg-emerald-400"
              >
                Unlock Lifetime
              </a>
            </div>
          </div>
        </section>

        <section
          id="faq"
          className="grid gap-8 rounded-3xl border border-white/10 bg-slate-900/70 p-10 lg:grid-cols-[1fr_1.5fr]"
        >
          <div className="space-y-4">
            <p className="text-xs uppercase tracking-[0.4em] text-emerald-300">
              FAQ
            </p>
            <h2 className="text-3xl font-semibold text-white">
              Everything you need to know.
            </h2>
            <p className="text-sm text-slate-300">
              Still curious? Open a ticket in the VoidReach hub for personal
              onboarding and private module previews.
            </p>
          </div>
          <div className="space-y-4">
            {faqs.map((item) => (
              <details
                key={item.q}
                className="group rounded-2xl border border-white/10 bg-slate-950/60 p-5 text-sm transition"
              >
                <summary className="flex cursor-pointer items-center justify-between text-left font-semibold text-white marker:hidden">
                  {item.q}
                  <span className="ml-4 inline-flex h-7 w-7 items-center justify-center rounded-full border border-emerald-500/40 text-xs text-emerald-300 transition group-open:bg-emerald-500/20">
                    +
                  </span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  {item.a}
                </p>
              </details>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 bg-black/40">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-10 text-sm text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2 text-base font-semibold text-white">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-emerald-500/20 text-emerald-300">
              VR
            </span>
            VoidReach
          </div>
          <p className="text-xs text-slate-500">
            VoidReach is intended for educational purposes. Use responsibly.
          </p>
          <div className="flex items-center gap-4 text-xs">
            <a href="#" className="transition hover:text-white">
              Terms
            </a>
            <a href="#" className="transition hover:text-white">
              Privacy
            </a>
            <a href="#" className="transition hover:text-white">
              Support
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

function FeatureIcon({ type }: { type: "shield" | "sword" | "feather" }) {
  if (type === "sword") {
    return (
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        className="h-6 w-6 fill-current"
      >
        <path d="M4.5 19.5 9 15l-.75-.75a1.06 1.06 0 0 1 0-1.5L12 9l-.88-.88a1.06 1.06 0 0 1 0-1.5l2.38-2.37a1.5 1.5 0 0 1 2.12 0l1.25 1.25a1.5 1.5 0 0 1 0 2.12L14.5 10a1.06 1.06 0 0 1-1.5 0L12 9l-2.71 2.71a1.06 1.06 0 0 1-1.5 0L7 11l-2.5 2.5a1.5 1.5 0 0 0 0 2.12L4.5 16.5 3 18v3h3l1.5-1.5Z" />
      </svg>
    );
  }

  if (type === "feather") {
    return (
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        className="h-6 w-6 fill-current"
      >
        <path d="M20.47 3.53a5 5 0 0 0-7.07 0L4 12.93V20h7.07l9.4-9.4a5 5 0 0 0 0-7.07ZM9.88 18H6v-3.88l6.59-6.59 2.83 2.83Zm8.48-8.48-1.42 1.42-2.83-2.83 1.42-1.42a3 3 0 0 1 4.24 4.24Z" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="h-6 w-6 fill-current"
    >
      <path d="M12 2 4 5v6c0 5.25 3.25 10.16 8 11 4.75-.84 8-5.75 8-11V5Zm0 15a3 3 0 0 1-3-3h2a1 1 0 0 0 2 0c0-1-1.5-1.25-2.47-1.53C9.26 12.05 8 11.59 8 10a4 4 0 0 1 4-4 4 4 0 0 1 4 4h-2a2 2 0 0 0-4 0c0 .68.59.9 1.47 1.17C13.17 11.76 16 12.61 16 14a3 3 0 0 1-3 3Z" />
    </svg>
  );
}
