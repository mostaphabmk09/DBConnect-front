import React, { useMemo, useState, useEffect, useRef } from "react";

type Testimonial = {
  id: number;
  name: string;
  role: string;
  text: string;
  image?: string;
};

// const testimonials: Testimonial[] = [
//   {
//     id: 1,
//     name: "Yassine B.",
//     role: "Projet e-commerce",
//     text:
//       "نشرت إعلان شراكة، وفي أقل من أسبوع تواصلت مع شخص مناسب. دابا خدامين مع بعضنا وبدينا أول مبيعات.",
//     image:
//       "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=1200",
//   },
//   {
//     id: 2,
//     name: "Salma R.",
//     role: "Startup food",
//     text:
//       "لقيت ناس عندهم تجربة حقيقية ونصائح صادقة. هاد الشي وفّر عليا بزاف ديال الأخطاء.",
//     image:
//       "https://images.unsplash.com/photo-1556761175-4b46a572b786?q=80&w=1200",
//   },
//   {
//     id: 3,
//     name: "Amine K.",
//     role: "Recherche associé",
//     text:
//       "التواصل كان سهل وواضح. الفكرة ديال النقاش قبل أي التزام عطاتني ثقة كبيرة.",
//     image:
//       "https://images.unsplash.com/photo-1551434678-e076c223a692?q=80&w=1200",
//   },
// ];
const testimonials = [
  {
    id: 1,
    name: "Yassine B.",
    role: "Projet restaurant – Casablanca",
    text: "لقيت شريك عبر المنصة وخدمنا مع بعضنا.",
  },
  {
    id: 2,
    name: "Khadija M.",
    role: "Commerce local – Rabat",
    text: "سولت الناس هنا وخديت خطوات واضحة.",
  },
  {
    id: 3,
    name: "Omar T.",
    role: "Investissement – Fès",
    text: "تعلمت بزاف قبل ما ندخل فشراكة.",
  },
  // نكرروهم باش يبان السلايدر
  {
    id: 4,
    name: "Yassine B.",
    role: "Projet restaurant – Casablanca",
    text: "لقيت شريك عبر المنصة وخدمنا مع بعضنا.",
  },
  {
    id: 5,
    name: "Khadija M.",
    role: "Commerce local – Rabat",
    text: "سولت الناس هنا وخديت خطوات واضحة.",
  },
];

const TestimonialCard = ({ t }: { t: Testimonial }) => (
  <div className="relative snap-start w-[320px] shrink-0 overflow-hidden rounded-3xl shadow-lg group">
    {/* Background image */}
    <img
      src={t.image}
      alt={t.name}
      className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
    />

    {/* Overlay */}
    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/60 to-slate-900/20" />

    {/* Content */}
    <div className="relative z-10 flex h-full flex-col justify-end p-5 text-white">
      <p className="text-sm leading-relaxed text-white/90">“{t.text}”</p>

      <div className="mt-4">
        <p className="font-bold">{t.name}</p>
        <p className="text-xs text-white/70">{t.role}</p>
      </div>

      <button className="mt-4 rounded-xl bg-white px-4 py-2 text-sm font-semibold text-slate-900 hover:bg-slate-100">
        Discuter avec cette personne
      </button>
    </div>
  </div>
);

function TestimonialsSection() {
  const ref = React.useRef<HTMLDivElement>(null);

  // auto scroll
  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const interval = setInterval(() => {
      el.scrollBy({ left: 340, behavior: "smooth" });
      if (el.scrollLeft + el.clientWidth >= el.scrollWidth - 10) {
        el.scrollTo({ left: 0, behavior: "smooth" });
      }
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  const scroll = (dir: "left" | "right") => {
    ref.current?.scrollBy({
      left: dir === "left" ? -340 : 340,
      behavior: "smooth",
    });
  };

  return (
    <section className="mx-auto max-w-6xl px-6 pb-20">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Expériences réelles</h2>
          <p className="mt-2 text-slate-600">
            Des personnes qui ont trouvé partenaires, conseils et opportunités.
          </p>
        </div>

        <div className="hidden sm:flex gap-2">
          <button
            onClick={() => scroll("left")}
            className="h-10 w-10 rounded-xl border border-slate-200 bg-white hover:bg-slate-50"
          >
            ←
          </button>
          <button
            onClick={() => scroll("right")}
            className="h-10 w-10 rounded-xl border border-slate-200 bg-white hover:bg-slate-50"
          >
            →
          </button>
        </div>
      </div>

      <div
        ref={ref}
        className="flex gap-6 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-4"
      >
        {testimonials.map((t) => (
          <TestimonialCard key={t.id} t={t} />
        ))}
      </div>
    </section>
  );
}

/* ===================== Types ===================== */
type PostType =
  | "Partenariat"
  | "Financement"
  | "Conseils/Expériences"
  | "Job"
  | "Immobilier";

type Post = {
  id: number;
  title: string;
  city: string;
  type: PostType;
  budget: string;
  tags: string[];
  trust: number;
};

/* ===================== Data ===================== */
const categories = [
  { id: "jobs", name: "Job", emoji: "🧑‍🍳" },
  { id: "partners", name: "Partenariat", emoji: "🤝" },
  { id: "funding", name: "Financement", emoji: "💰" },
  { id: "land", name: "Immobilier", emoji: "🏡" },
  { id: "advice", name: "Conseils", emoji: "📌" },
] as const;

const seedPosts: Post[] = [
  {
    id: 1,
    title: "Projet food maison — je cherche un partenaire marketing",
    city: "Casablanca",
    type: "Partenariat",
    budget: "Moyen",
    tags: ["food", "marketing", "partenaire"],
    trust: 4.6,
  },
  {
    id: 2,
    title: "Petit magasin — recherche associé pour investir",
    city: "Marrakech",
    type: "Financement",
    budget: "Faible",
    tags: ["commerce", "investissement", "associé"],
    trust: 4.2,
  },
  {
    id: 3,
    title:
      "Je veux parler avec des gens qui ont déjà lancé ce type de business",
    city: "Fès",
    type: "Conseils/Expériences",
    budget: "—",
    tags: ["documents", "expérience", "conseils"],
    trust: 4.8,
  },
];

/* ===================== Helpers ===================== */
const cn = (...c: Array<string | false | undefined>) =>
  c.filter(Boolean).join(" ");

const Badge = ({ children }: { children: React.ReactNode }) => (
  <span className="rounded-full border border-slate-200 bg-white/70 px-2.5 py-1 text-xs font-medium text-slate-700">
    {children}
  </span>
);

/* ===================== UI: Card ===================== */
const Card = ({ post }: { post: Post }) => (
  <div className="rounded-2xl border border-slate-200 bg-white/80 p-5 shadow-sm hover:shadow-md transition">
    <div className="flex items-start justify-between gap-3">
      <div>
        <h3 className="font-semibold text-slate-900">{post.title}</h3>
        <p className="mt-1 text-sm text-slate-600">
          {post.city} • <span className="font-medium">{post.type}</span> •
          Budget: <span className="font-medium">{post.budget}</span>
        </p>
      </div>

      <div className="rounded-xl bg-amber-50 px-3 py-2 text-xs font-bold text-amber-800 border border-amber-200">
        ⭐ {post.trust}
      </div>
    </div>

    <div className="mt-3 flex flex-wrap gap-2">
      {post.tags.map((t) => (
        <Badge key={t}>#{t}</Badge>
      ))}
    </div>

    <div className="mt-4 flex justify-between">
      <button className="rounded-xl bg-slate-900 px-4 py-2 text-sm text-white hover:bg-slate-800">
        Contacter
      </button>
      <button className="text-sm font-semibold text-indigo-600 hover:text-indigo-700">
        Détails →
      </button>
    </div>
  </div>
);

function LogoConnect({ className = "h-14 w-14" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Ta3awun"
    >
      <defs>
        <linearGradient id="connGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#60A5FA" />
          <stop offset="0.55" stopColor="#4F46E5" />
          <stop offset="1" stopColor="#22C55E" />
        </linearGradient>
      </defs>

      {/* Base */}
      <circle cx="32" cy="32" r="28" fill="rgba(255,255,255,0.12)" />
      <circle
        cx="32"
        cy="32"
        r="28"
        fill="none"
        stroke="url(#connGrad)"
        strokeWidth="4"
      />

      {/* Link line */}
      <path
        d="M20 36 C28 24, 36 24, 44 36"
        fill="none"
        stroke="white"
        strokeWidth="4"
        strokeLinecap="round"
        opacity="0.95"
      />

      {/* Nodes */}
      <circle cx="20" cy="36" r="5.2" fill="#22C55E" />
      <circle cx="44" cy="36" r="5.2" fill="#60A5FA" />
    </svg>
  );
}

function LogoConnectSpin({
  className = "h-14 w-14",
  ringSeconds = 10,
}: {
  className?: string;
  ringSeconds?: number;
}) {
  return (
    <div className={`relative ${className}`}>
      {/* Rotating ring (visible because of transparent side) */}
      <div
        className="absolute inset-0 rounded-full border-2 border-white/35 border-t-transparent
                   animate-spin"
        style={{ animationDuration: `${ringSeconds}s` }}
      />

      {/* Inner logo (static) */}
      <svg
        viewBox="0 0 64 64"
        className="absolute inset-0"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Ta3awun"
      >
        <defs>
          <linearGradient id="connGrad2" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#60A5FA" />
            <stop offset="0.55" stopColor="#4F46E5" />
            <stop offset="1" stopColor="#22C55E" />
          </linearGradient>
        </defs>

        {/* Base */}
        <circle cx="32" cy="32" r="28" fill="rgba(255,255,255,0.12)" />
        <circle
          cx="32"
          cy="32"
          r="28"
          fill="none"
          stroke="url(#connGrad2)"
          strokeWidth="4"
        />

        {/* Link */}
        <path
          d="M20 36 C28 24, 36 24, 44 36"
          fill="none"
          stroke="white"
          strokeWidth="4"
          strokeLinecap="round"
          opacity="0.95"
        />

        {/* Nodes */}
        <circle cx="20" cy="36" r="5.2" fill="#22C55E" />
        <circle cx="44" cy="36" r="5.2" fill="#60A5FA" />
      </svg>
    </div>
  );
}

function LogoConnectSpinGradient({
  className = "h-14 w-14",
  ringSeconds = 10,
}: {
  className?: string;
  ringSeconds?: number;
}) {
  return (
    <div className={`relative ${className}`}>
      {/* Rotating gradient ring (SVG) */}
      <svg
        viewBox="0 0 64 64"
        className="absolute inset-0 animate-spin"
        style={{ animationDuration: `${ringSeconds}s` }}
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="connRingGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#60A5FA" />
            <stop offset="0.55" stopColor="#4F46E5" />
            <stop offset="1" stopColor="#22C55E" />
          </linearGradient>
        </defs>

        {/* dashed circle to create a “gap” so spin is visible */}
        <circle
          cx="32"
          cy="32"
          r="29"
          fill="none"
          stroke="url(#connRingGrad)"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeDasharray="140 42" /* visible arc + gap */
          opacity="0.95"
        />
      </svg>

      {/* Static logo */}
      <svg
        viewBox="0 0 64 64"
        className="absolute inset-0"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Ta3awun"
      >
        <defs>
          <linearGradient id="connLogoGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#60A5FA" />
            <stop offset="0.55" stopColor="#4F46E5" />
            <stop offset="1" stopColor="#22C55E" />
          </linearGradient>
        </defs>

        <circle cx="32" cy="32" r="28" fill="rgba(255,255,255,0.12)" />
        <circle
          cx="32"
          cy="32"
          r="28"
          fill="none"
          stroke="url(#connLogoGrad)"
          strokeWidth="4"
        />

        <path
          d="M20 36 C28 24, 36 24, 44 36"
          fill="none"
          stroke="white"
          strokeWidth="4"
          strokeLinecap="round"
          opacity="0.95"
        />
        <circle cx="20" cy="36" r="5.2" fill="#22C55E" />
        <circle cx="44" cy="36" r="5.2" fill="#60A5FA" />
      </svg>
    </div>
  );
}

function LogoConnectRotating({
  className = "h-14 w-14",
  seconds = 14,
}: {
  className?: string;
  seconds?: number;
}) {
  return (
    <div
      className={`relative ${className} animate-spin`}
      style={{ animationDuration: `${seconds}s` }}
    >
      <svg
        viewBox="0 0 64 64"
        className="absolute inset-0"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Ta3awun"
      >
        <defs>
          <linearGradient id="connLogoGrad3" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#60A5FA" />
            <stop offset="0.55" stopColor="#4F46E5" />
            <stop offset="1" stopColor="#22C55E" />
          </linearGradient>
        </defs>

        <circle cx="32" cy="32" r="28" fill="rgba(255,255,255,0.12)" />
        <circle
          cx="32"
          cy="32"
          r="28"
          fill="none"
          stroke="url(#connLogoGrad3)"
          strokeWidth="4"
        />
        <path
          d="M20 36 C28 24, 36 24, 44 36"
          fill="none"
          stroke="white"
          strokeWidth="4"
          strokeLinecap="round"
          opacity="0.95"
        />
        <circle cx="20" cy="36" r="5.2" fill="#22C55E" />
        <circle cx="44" cy="36" r="5.2" fill="#60A5FA" />
      </svg>
    </div>
  );
}

function LogoUsersRotating({
  className = "h-14 w-14",
  seconds = 18,
}: {
  className?: string;
  seconds?: number;
}) {
  return (
    <div
      className={`relative ${className} animate-spin`}
      style={{ animationDuration: `${seconds}s` }}
    >
      <svg
        viewBox="0 0 64 64"
        className="absolute inset-0"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Ta3awun"
      >
        <defs>
          {/* Soft gradient (not flashy) */}
          <linearGradient id="softGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#6366F1" /> {/* indigo-500 */}
            <stop offset="1" stopColor="#34D399" /> {/* emerald-400 */}
          </linearGradient>
        </defs>

        {/* Base */}
        <circle cx="32" cy="32" r="28" fill="rgba(255,255,255,0.10)" />
        <circle
          cx="32"
          cy="32"
          r="28"
          fill="none"
          stroke="url(#softGrad)"
          strokeWidth="3.5"
        />

        {/* Connection line */}
        <path
          d="M22 36 C28 28, 36 28, 42 36"
          fill="none"
          stroke="white"
          strokeWidth="3.5"
          strokeLinecap="round"
          opacity="0.9"
        />

        {/* LEFT user */}
        <circle cx="22" cy="34" r="3.4" fill="#34D399" />
        <path
          d="M17 42c1.2-3.2 8-3.2 9.2 0"
          fill="none"
          stroke="#34D399"
          strokeWidth="3.2"
          strokeLinecap="round"
        />

        {/* RIGHT user */}
        <circle cx="42" cy="34" r="3.4" fill="#6366F1" />
        <path
          d="M36.8 42c1.2-3.2 8-3.2 9.2 0"
          fill="none"
          stroke="#6366F1"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

/* ===================== App ===================== */
export default function App() {
  const [isPaused, setIsPaused] = useState(false);
  const sliderRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isPaused) return;

    const slider = sliderRef.current;
    if (!slider) return;

    const interval = setInterval(() => {
      slider.scrollLeft += 1;

      if (slider.scrollLeft + slider.clientWidth >= slider.scrollWidth) {
        slider.scrollLeft = 0;
      }
    }, 15);

    return () => clearInterval(interval);
  }, [isPaused]);

  const [query, setQuery] = useState("");
  const [activeCat, setActiveCat] = useState<
    "all" | "jobs" | "partners" | "funding" | "land" | "advice"
  >("all");
  const [mobileOpen, setMobileOpen] = useState(false);

  const posts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return seedPosts.filter((p) => {
      const matchQuery =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.city.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q));

      const matchCat =
        activeCat === "all" ||
        (activeCat === "jobs" && p.type === "Job") ||
        (activeCat === "partners" && p.type === "Partenariat") ||
        (activeCat === "funding" && p.type === "Financement") ||
        (activeCat === "land" && p.type === "Immobilier") ||
        (activeCat === "advice" && p.type === "Conseils/Expériences");

      return matchQuery && matchCat;
    });
  }, [query, activeCat]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* ===================== NAVBAR ===================== */}
      <div className="sticky top-0 z-50">
        <div className="relative border-b border-white/10 bg-gradient-to-r from-indigo-700 to-indigo-900 text-white">
          <div className="mx-auto max-w-6xl px-6 py-3 flex items-center justify-between">
            {/* LEFT: Logo + Brand */}
            <div className="flex items-center gap-3">
              <img
                src="/logo.png"
                alt="DB Connect"
                className="h-10 w-10 md:h-11 md:w-11 object-contain drop-shadow"
              />
              <div className="leading-tight">
                <p className="font-black tracking-tight">Digital Bridge</p>
                <p className="hidden sm:block text-xs text-white/70">
                  Trouvez un partenaire
                </p>
              </div>
            </div>

            {/* CENTER: Menu */}
            <nav className="hidden md:flex items-center gap-1">
              {["Accueil", "Opportunités", "Expériences", "À propos"].map(
                (l) => (
                  <a
                    key={l}
                    href="#"
                    className="px-3 py-2 text-sm font-semibold text-white/90 hover:text-white rounded-xl hover:bg-white/10 transition"
                  >
                    {l}
                  </a>
                ),
              )}
            </nav>

            {/* RIGHT: Actions */}
            <div className="flex items-center gap-2">
              <button className="hidden sm:inline-flex rounded-xl border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold hover:bg-white/15 transition">
                Connexion
              </button>

              <button className="hidden sm:inline-flex rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800 transition">
                Publier
              </button>

              {/* Mobile toggle */}
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/20 bg-white/10 hover:bg-white/15 transition"
              >
                {mobileOpen ? "✕" : "☰"}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileOpen ? (
          <div className="md:hidden border-t border-white/10 bg-indigo-950/40 backdrop-blur">
            <div className="mx-auto max-w-6xl px-6 py-4 flex flex-col gap-2">
              {["Accueil", "Opportunités", "Expériences", "À propos"].map(
                (t) => (
                  <a
                    key={t}
                    className="rounded-xl px-3 py-2 text-sm font-semibold text-white/90 hover:bg-white/10"
                    href="#"
                    onClick={() => setMobileOpen(false)}
                  >
                    {t}
                  </a>
                ),
              )}

              <div className="pt-2 flex gap-2">
                <button className="flex-1 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold hover:bg-slate-50">
                  Connexion
                </button>
                <button className="flex-1 rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700">
                  Publier
                </button>
              </div>
            </div>
          </div>
        ) : null}
      </div>

      {/* ===================== HERO ===================== */}
      <header className="relative overflow-hidden bg-gradient-to-r from-indigo-700 to-indigo-900 text-white">
        <div className="pointer-events-none absolute inset-0 opacity-20">
          <img
            src="/bg-header.png"
            alt=""
            className="h-full w-full object-cover"
          />
        </div>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-indigo-950/20 via-indigo-950/20 to-indigo-950/60" />

        <div className="relative mx-auto max-w-6xl px-6 pt-14 pb-16 md:pt-16 md:pb-20 grid gap-10 md:grid-cols-2 items-center">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              Confiance + expériences + opportunités
            </div>

            <h1
              className="mt-4 text-2xl md:text-3xl font-black leading-tight"
              style={{
                animation: "fadeUp 1s ease-out forwards",
                opacity: 0,
              }}
            >
              Trouvez les bonnes personnes
              <br />
              pour lancer votre projet
            </h1>

            <p
              className="mt-4 text-white/90 text-base"
              style={{
                animation: "fadeUp 1s ease-out forwards",
                animationDelay: "0.4s",
                opacity: 0,
              }}
            >
              Une plateforme pour créer des partenariats, trouver du
              financement, recruter et apprendre via des expériences réelles.
            </p>

            <div className="relative mt-6 group transition duration-500">
              {/* Glow خلفي */}
              <div
                className="absolute -inset-4 rounded-[32px] bg-emerald-400/15 blur-2xl opacity-40
                transition duration-500 group-hover:opacity-60 group-hover:blur-3xl"
              />

              {/* Card */}
              <div
                className="relative rounded-3xl border border-emerald-300/40 
           bg-emerald-500/10 p-6 backdrop-blur-md 
           shadow-lg transition duration-500 ease-out
           group-hover:-translate-y-1 group-hover:scale-[1.01]
           group-hover:shadow-2xl group-hover:border-emerald-300/70"
              >
                <div className="flex items-start gap-4">
                  <div
                    className="flex h-12 w-12 items-center justify-center 
                      rounded-2xl bg-emerald-500 text-xl shadow-md
                      transition duration-500
                      group-hover:scale-110"
                  >
                    🏡
                  </div>

                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-white">
                      Investir à plusieurs dans l’immobilier
                    </h3>

                    <p className="mt-1 text-sm text-white/85">
                      Trouvez un partenaire pour acheter un terrain, un
                      appartement ou lancer un projet Airbnb.
                    </p>

                    <div className="mt-3 flex flex-wrap gap-2">
                      {["Terrain", "Appartement", "Airbnb", "Partenariat"].map(
                        (tag) => (
                          <span
                            key={tag}
                            className="rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-white/90
                         transition duration-300 group-hover:bg-white/25"
                          >
                            {tag}
                          </span>
                        ),
                      )}
                    </div>
                  </div>

                  <button
                    className="rounded-xl bg-white px-4 py-2 text-sm font-bold text-emerald-700 
                         transition duration-300
                         group-hover:bg-emerald-50 group-hover:scale-105"
                  >
                    Explorer
                  </button>
                </div>
              </div>
            </div>

            {/* SEARCH visible */}
            <div className="mt-6 rounded-2xl bg-white/10 backdrop-blur-md p-3 border border-white/15">
              <div className="flex gap-3">
                <div className="relative flex-1">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-white/60">
                    🔎
                  </span>

                  <input
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Rechercher: partenariat, financement..."
                    className="w-full rounded-xl bg-white/90 px-10 py-2.5 text-sm text-slate-900
                   outline-none focus:ring-2 focus:ring-indigo-400"
                  />
                </div>

                <button
                  className="rounded-xl bg-black/70 backdrop-blur 
                   px-6 py-2.5 text-sm font-semibold text-white 
                   border border-white/20 
                   hover:bg-black/80 transition duration-300"
                >
                  Rechercher
                </button>
              </div>
            </div>

            {/* <div className="mt-6 grid grid-cols-3 gap-3">
              {[
                { label: "Annonces", value: "120+" },
                { label: "Expériences", value: "80+" },
                { label: "Utilisateurs", value: "1.5k+" },
              ].map((s) => (
                <div
                  key={s.label}
                  className="rounded-2xl border border-white/20 bg-white/10 p-4 text-center"
                >
                  <p className="text-lg font-black">{s.value}</p>
                  <p className="text-xs text-white/80">{s.label}</p>
                </div>
              ))}
            </div> */}
          </div>

          <div className="hidden md:block">
            <div className="rounded-3xl bg-white/10 backdrop-blur border border-white/20 p-4 shadow-xl">
              <p className="text-sm font-semibold">⭐ Sécurité & confiance</p>
              <ul className="mt-4 space-y-3 text-sm text-white/90">
                <li>✔ Avis basés sur des expériences</li>
                <li>✔ Système de signalement</li>
                <li>✔ (Plus tard) profils vérifiés</li>
              </ul>

              <div className="mt-6 rounded-2xl border border-white/20 bg-white/10 p-4">
                <p className="text-sm font-semibold">MVP</p>
                <p className="mt-1 text-sm text-white/85">
                  Commencer simple: publier une annonce + recherche + contact +
                  notes.
                </p>
              </div>

              <button className="mt-6 rounded-xl bg-white px-6 py-2.5 text-sm font-bold text-slate-900 hover:bg-slate-100">
                Créer un compte
              </button>
            </div>
            <div className="mt-3 grid grid-cols-3 gap-3">
              {[
                { label: "Annonces", value: "120+", icon: "📄" },
                { label: "Expériences", value: "80+", icon: "⭐" },
                { label: "Utilisateurs", value: "1.5k+", icon: "👤" },
              ].map((s) => (
                <div
                  key={s.label}
                  className="rounded-2xl bg-white/10 backdrop-blur-sm border border-white/10 p-3 text-center
                 hover:bg-white/15 transition duration-300"
                >
                  <p className="text-base opacity-90">{s.icon}</p>

                  <p className="mt-1 text-lg font-extrabold text-white">
                    {s.value}
                  </p>

                  <p className="text-[11px] text-white/60 tracking-wide">
                    {s.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </header>
      {/* ===================== HOW IT WORKS / FEATURES ===================== */}
<section className="mx-auto max-w-6xl px-6 py-16">
  <div className="text-center max-w-2xl mx-auto">
    <h2 className="text-2xl md:text-3xl font-black text-slate-900">
      Découvrez la plateforme
    </h2>
    <p className="mt-3 text-slate-600">
      Des opportunités réelles, des échanges simples, basés sur la confiance.
    </p>
  </div>

  <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
    {[
      {
        icon: "🤝",
        title: "Partenariat",
        text: "Trouvez un associé pour lancer ou développer votre projet.",
      },
      {
        icon: "💰",
        title: "Financement",
        text: "Connectez-vous avec des investisseurs sérieux.",
      },
      {
        icon: "🧑‍💼",
        title: "Job",
        text: "Recrutez ou trouvez une opportunité professionnelle.",
      },
      {
        icon: "📌",
        title: "Conseils",
        text: "Apprenez des expériences réelles des autres membres.",
      },
    ].map((f, i) => (
      <div
        key={i}
        className="group rounded-3xl border border-slate-200 bg-white p-6 text-center shadow-sm
                   transition duration-500 ease-out hover:-translate-y-1 hover:shadow-lg"
      >
        <div
          className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 text-2xl
                     ring-1 ring-indigo-100 transition duration-500 group-hover:scale-110 group-hover:bg-indigo-100"
        >
          {f.icon}
        </div>

        <h3 className="mt-4 font-bold text-slate-900">{f.title}</h3>
        <p className="mt-2 text-sm text-slate-600 leading-relaxed">{f.text}</p>
      </div>
    ))}
  </div>
</section>




      {/* investissement immobilier */}
     <section className="w-full bg-slate-50 py-16">
  <div className="mx-auto max-w-6xl px-6">
    {/* Title */}
    <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
      <div>
        <h2 className="text-2xl md:text-3xl font-black text-slate-900">
          Investir à plusieurs dans l’immobilier
        </h2>
        <p className="mt-2 text-slate-600">
          Trouvez un partenaire pour acheter un terrain, un appartement, ou lancer un projet Airbnb.
        </p>
      </div>

      {/* Quick actions */}
      <div className="flex gap-2">
        <button className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-50 transition">
          Voir tout
        </button>
        <button className="rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800 transition">
          Publier un projet
        </button>
      </div>
    </div>

    {/* Optional mini filters (nice + fills space) */}
    <div className="mt-6 flex flex-wrap gap-2">
      {["Terrain", "Appartement", "Airbnb", "Investissement", "Location"].map((t) => (
        <button
          key={t}
          className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition"
        >
          {t}
        </button>
      ))}
    </div>

    {/* Grid */}
    <div className="mt-8 grid gap-6 lg:grid-cols-3">
      {/* ⭐ Featured card (signature) */}
      <div className="lg:col-span-2 group relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-7 shadow-sm transition duration-500 ease-out hover:-translate-y-1 hover:shadow-xl">
        {/* subtle gradient */}
        <div className="pointer-events-none absolute inset-0 opacity-0 transition duration-500 group-hover:opacity-100">
          <div className="absolute -right-24 -top-24 h-64 w-64 rounded-full bg-indigo-200/40 blur-3xl" />
          <div className="absolute -left-24 -bottom-24 h-64 w-64 rounded-full bg-emerald-200/40 blur-3xl" />
        </div>

        <div className="relative">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-slate-700">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              À la une
            </div>

            <div className="inline-flex items-center gap-2">
              <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-bold text-indigo-700">
                Airbnb
              </span>
              <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-700">
                50/50
              </span>
            </div>
          </div>

          <h3 className="mt-5 text-xl md:text-2xl font-black text-slate-900">
            Recherche partenaire — Terrain pour projet Airbnb
          </h3>

          <p className="mt-2 text-slate-600 leading-relaxed">
            Terrain pour projet touristique. Objectif: achat à deux + aménagement + mise en location.
          </p>

          <div className="mt-5 flex flex-wrap gap-2">
            {["📍 Marrakech", "Budget: Moyen", "ROI ciblé", "Projet sérieux"].map((b) => (
              <span
                key={b}
                className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-slate-700"
              >
                {b}
              </span>
            ))}
          </div>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-2xl bg-slate-900 text-white flex items-center justify-center font-black">
                A
              </div>
              <div className="leading-tight">
                <p className="text-sm font-bold text-slate-900">Ahmed</p>
                <p className="text-xs text-slate-500">Profil: 4.6 ⭐ • Répond vite</p>
              </div>
            </div>

            <div className="flex gap-2">
              <button className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-50 transition">
                Détails
              </button>
              <button className="rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700 transition">
                Discuter
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Right column: 2 compact cards */}
      <div className="grid gap-6">
        {[
          {
            city: "Casablanca",
            title: "Appartement pour location",
            desc: "Appartement à acheter à deux pour location longue durée.",
            author: "Youssef",
            tag: "Appartement",
          },
          {
            city: "Agadir",
            title: "Projet Airbnb — Appartement",
            desc: "Recherche partenaire sérieux pour projet touristique.",
            author: "Sara",
            tag: "Airbnb",
          },
        ].map((c) => (
          <div
            key={c.title}
            className="group rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition duration-500 ease-out hover:-translate-y-1 hover:shadow-lg"
          >
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold text-slate-500">📍 {c.city}</p>
              <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">
                {c.tag}
              </span>
            </div>

            <h3 className="mt-3 text-lg font-bold text-slate-900">{c.title}</h3>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">{c.desc}</p>

            <div className="mt-5 flex items-center justify-between">
              <span className="text-sm font-semibold text-slate-700">
                Par: <span className="font-bold">{c.author}</span>
              </span>

              <button className="rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800 transition">
                Discuter
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
</section>


      {/* ===================== CATEGORIES ===================== */}
      <section className="mx-auto max-w-6xl px-6 py-10">
        <h2 className="text-xl md:text-2xl font-bold">Catégories</h2>
        <p className="mt-2 text-sm md:text-base text-slate-600">
          Filtrer rapidement selon le type d’opportunité.
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          <button
            onClick={() => setActiveCat("all")}
            className={cn(
              "rounded-2xl px-4 py-2 text-sm font-semibold border transition",
              activeCat === "all"
                ? "bg-slate-900 text-white border-slate-900"
                : "bg-white border-slate-200 hover:bg-slate-50",
            )}
          >
            Tout
          </button>

          {categories.map((c) => (
            <button
              key={c.id}
              onClick={() => setActiveCat(c.id)}
              className={cn(
                "rounded-2xl px-4 py-2 text-sm font-semibold border transition",
                activeCat === c.id
                  ? "bg-indigo-600 text-white border-indigo-600"
                  : "bg-white border-slate-200 hover:bg-slate-50",
              )}
            >
              <span className="mr-2">{c.emoji}</span>
              {c.name}
            </button>
          ))}
        </div>
      </section>

      {/* ===================== POSTS ===================== */}
      <section className="mx-auto max-w-6xl px-6 pb-16">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="text-xl md:text-2xl font-bold">
              Dernières opportunités
            </h2>
            <p className="mt-2 text-sm md:text-base text-slate-600">
              Exemples de cards — on ajoutera la page détails après.
            </p>
          </div>

          <button className="hidden sm:inline-flex rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700">
            Publier une annonce
          </button>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {posts.map((p) => (
            <Card key={p.id} post={p} />
          ))}

          {posts.length === 0 ? (
            <div className="md:col-span-3 rounded-2xl border border-slate-200 bg-white/70 p-8 text-center text-slate-600">
              Aucun résultat. Essayez un autre mot-clé.
            </div>
          ) : null}
        </div>
      </section>

      {/* Expériences réelles, collaborations concrètes */}
      {/* ===================== TESTIMONIALS ===================== */}
      {/* <section className="bg-slate-50 py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-2xl">
            <h2 className="text-2xl md:text-3xl font-black text-slate-900">
              Expériences réelles, collaborations concrètes
            </h2>
            <p className="mt-3 text-slate-600">
              Découvrez comment des personnes ont collaboré, appris et lancé des projets ensemble.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              {
                name: "Yassine",
                role: "Projet café",
                text: "J’ai trouvé un associé pour mon café. On a commencé petit, mais avec une vision claire.",
              },
              {
                name: "Salma",
                role: "Boutique en ligne",
                text: "Grâce à la plateforme, j’ai compris les étapes avant de me lancer et évité des erreurs.",
              },
              {
                name: "Rachid",
                role: "Investisseur",
                text: "J’ai pu échanger avec des porteurs de projets sérieux, sans intermédiaires inutiles.",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="rounded-3xl bg-white p-6 shadow-sm hover:shadow-md transition"
              >
                <p className="text-slate-700 leading-relaxed">
                  “{item.text}”
                </p>

                <div className="mt-6 flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-indigo-100 flex items-center justify-center font-bold text-indigo-600">
                    {item.name[0]}
                  </div>

                  <div>
                    <p className="font-semibold text-slate-900">
                      {item.name}
                    </p>
                    <p className="text-sm text-slate-500">
                      {item.role}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section> */}
      {/* ===================== EXPERIENCES (SLIDER) ===================== */}
      {/* ===================== EXPERIENCES (SLIDER SIMPLE) ===================== */}
      <section className="mx-auto max-w-6xl px-6 pb-20">
        <div className="mb-6">
          <h2 className="text-2xl font-bold">Expériences réelles</h2>
          <p className="mt-2 text-slate-600">
            Des retours concrets de personnes qui sont passées à l’action.
          </p>
        </div>

        {/* Slider */}
        <div ref={sliderRef} className="flex gap-4 overflow-x-hidden pb-4">
          {testimonials.map((t) => (
            <div
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
              key={t.id}
              className="min-w-[320px] rounded-2xl border border-slate-200 bg-white p-5 shadow-sm hover:shadow-md transition"
            >
              {/* Text */}
              <p className="text-sm text-slate-700 leading-relaxed">
                “{t.text}”
              </p>

              {/* Footer */}
              <div className="mt-5 flex items-center justify-between">
                {/* Left */}
                <div>
                  <p className="font-semibold text-slate-900">{t.name}</p>
                  <p className="text-xs text-slate-500">{t.role}</p>
                </div>

                {/* Right */}
                <button className="rounded-xl border border-indigo-600 px-4 py-2 text-sm font-semibold text-indigo-600 hover:bg-indigo-50">
                  Discuter
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ===================== CTA ===================== */}
      <section className="mx-auto max-w-6xl px-6 pb-16">
        <div className="rounded-3xl border border-slate-200 bg-slate-900 px-6 py-10 text-white md:px-10">
          <div className="grid gap-6 md:grid-cols-12 md:items-center">
            <div className="md:col-span-8">
              <h3 className="text-2xl md:text-3xl font-black">
                Vous avez une opportunité ?
              </h3>
              <p className="mt-2 text-white/80">
                Publiez votre annonce en 1 minute et recevez des messages de
                personnes intéressées.
              </p>
            </div>
            <div className="md:col-span-4 flex md:justify-end">
              <button className="w-full md:w-auto rounded-xl bg-white px-6 py-3 text-sm font-bold text-slate-900 hover:bg-slate-100">
                Publier maintenant
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ===================== FOOTER ===================== */}
      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-6 py-10 text-sm text-slate-600 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} Digital Bridge — Plateforme de collaboration
          </p>
          <div className="flex gap-4">
            <a className="hover:text-indigo-700" href="#">
              Conditions
            </a>
            <a className="hover:text-indigo-700" href="#">
              Confidentialité
            </a>
            <a className="hover:text-indigo-700" href="#">
              Contact
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
