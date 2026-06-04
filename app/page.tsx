import Image from "next/image";
import {
  ArrowRight,
  CakeSlice,
  Clock,
  ExternalLink,
  Flame,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Pizza,
  UtensilsCrossed,
  Wine,
} from "lucide-react";
import { SectionHeading } from "./components/section-heading";
import { SiteHeader } from "./components/site-header";
import {
  contact,
  menuCategories,
  navItems,
  openingHours,
  reviews,
  trustBadges,
  trustStats,
  whyChooseUs,
} from "./data";

const shell = "mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8";

const primaryButton =
  "inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-[6px] bg-[var(--color-primary)] px-6 py-3 text-base font-bold text-white shadow-[0_12px_32px_rgba(176,32,32,0.25)] transition hover:bg-[var(--color-primary-hover)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-gold)] sm:w-auto";

const outlineButton =
  "inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-[6px] border border-[var(--color-gold)]/55 px-6 py-3 text-base font-bold text-[var(--color-gold-light)] transition hover:border-[var(--color-gold)] hover:bg-[var(--color-gold)]/12 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-gold)] sm:w-auto";

const lightButton =
  "inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-[6px] bg-[var(--color-text-dark)] px-6 py-3 text-base font-bold text-white shadow-[0_12px_32px_rgba(30,16,9,0.18)] transition hover:bg-[var(--color-primary)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-primary)] sm:w-auto";

const galleryItems = [
  {
    title: "Pizza przy piecu Moretti",
    subtitle: "Neapolitański charakter",
    imageSrc: "/images/vesuvio/pizza-przy-piecu.jpg",
    icon: <Pizza className="h-10 w-10" />,
    span: "md:row-span-2",
  },
  {
    title: "Wnętrze przy Rynku",
    subtitle: "Cegła, światło i włoski klimat",
    imageSrc: "/images/vesuvio/wnetrze.jpg",
    icon: <Wine className="h-10 w-10" />,
    span: "",
  },
  {
    title: "Makaron i pizza",
    subtitle: "Włoskie klasyki na miejscu",
    imageSrc: "/images/vesuvio/makaron-pizza.jpg",
    icon: <UtensilsCrossed className="h-10 w-10" />,
    span: "",
  },
  {
    title: "Ręczna praca",
    subtitle: "Ciasto, gnocchi i codzienne przygotowania",
    imageSrc: "/images/vesuvio/reczna-praca.jpg",
    icon: <CakeSlice className="h-10 w-10" />,
    span: "",
  },
];

const categoryRomanIndex: Record<string, string> = {
  Antipasti: "I",
  "Pizza Napoletana": "II",
  Pasta: "III",
  Secondi: "IV",
  Insalate: "V",
  Dolci: "VI",
  "Vini e Bevande": "VII",
};

const restaurantJsonLd = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: "Vesuvio Pizza & Pasta",
  description:
    "Pizza neapolitańska, świeże makarony i włoski klimat przy Rynku 12 w Gorlicach.",
  telephone: contact.phone,
  email: contact.email,
  servesCuisine: ["kuchnia włoska", "pizza neapolitańska", "makarony"],
  address: {
    "@type": "PostalAddress",
    streetAddress: "Rynek 12",
    postalCode: "38-300",
    addressLocality: "Gorlice",
    addressCountry: "PL",
  },
};

function StarIcon({ className = "h-4 w-4" }: Readonly<{ className?: string }>) {
  return (
    <svg viewBox="0 0 20 20" fill="currentColor" className={className} aria-hidden="true">
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
  );
}

function GoogleIcon({ className = "h-6 w-6" }: Readonly<{ className?: string }>) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
    </svg>
  );
}

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(restaurantJsonLd) }}
      />
      <SiteHeader />
      <main>
        <HeroSection />
        <MenuSection />
        <TrustSection />
        <ReviewsSection />
        <ApproachSection />
        <AboutSection />
        <GallerySection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}

function HeroSection() {
  return (
    <section
      id="start"
      className="relative min-h-[100svh] overflow-hidden bg-[#0D0906] pt-24 text-white lg:pt-28"
    >
      <video autoPlay loop muted playsInline poster="/images/vesuvio/vesuvio-cover.jpg" className="absolute inset-0 h-full w-full object-cover">
        <source src="/hero_video.mp4" type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(13,9,6,0.92)_0%,rgba(13,9,6,0.76)_42%,rgba(13,9,6,0.30)_100%)]" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#0D0906] to-transparent" />

      <div className={`${shell} relative z-10 flex min-h-[calc(94svh-6rem)] flex-col justify-center py-12 sm:py-16`}>
        <div className="max-w-3xl">
          <div className="animate-fade-up flex items-center gap-3">
            <div className="h-px w-8 bg-[var(--color-gold)]/70" />
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[var(--color-gold-light)]">
              Ristorante Italiano · Gorlice
            </p>
          </div>

          <div className="animate-fade-up delay-75 mt-6">
            <h1 className="font-[family-name:var(--font-cormorant)] text-6xl font-semibold italic leading-[0.9] tracking-wide text-white sm:text-8xl lg:text-9xl">
              Vesuvio
            </h1>
            <p className="mt-2 font-[family-name:var(--font-cormorant)] text-3xl font-semibold italic text-[var(--color-gold)] sm:text-5xl">
              Pizza & Pasta
            </p>
          </div>

          <p className="animate-fade-up delay-150 mt-7 max-w-2xl text-lg leading-8 text-[var(--color-text-light)]/82 sm:text-xl">
            Składniki prosto spod Wezuwiusza, pizza i makarony jak we Włoszech. Dużo pasji, jeszcze więcej miłości i smak, który wciąga.
          </p>

          <div className="animate-fade-up delay-225 mt-7 grid max-w-sm gap-3 sm:flex sm:max-w-none sm:flex-wrap sm:items-center">
            <div className="inline-flex min-w-0 items-center gap-2 rounded-[6px] border border-white/12 bg-black/35 px-4 py-2.5 backdrop-blur sm:gap-3">
              <span className="text-sm font-bold text-white">96% poleca</span>
              <div className="flex shrink-0 text-[#FBBC05]">
                {[1, 2, 3, 4, 5].map((i) => (
                  <StarIcon key={i} className="h-3.5 w-3.5" />
                ))}
              </div>
              <span className="text-xs text-white/55">23 opinie</span>
            </div>
            <div className="inline-flex min-w-0 items-center gap-2 rounded-[6px] border border-white/12 bg-black/25 px-4 py-2.5 text-sm font-semibold text-white/76 backdrop-blur">
              <MapPin className="h-4 w-4 shrink-0 text-[var(--color-gold)]" />
              <span className="truncate">Rynek 12, Gorlice</span>
            </div>
          </div>

          <div className="animate-fade-up delay-300 mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#menu" className={primaryButton}>
              Zobacz menu
              <ArrowRight className="h-4 w-4" />
            </a>
            <a href={contact.phoneHref} className={outlineButton}>
              <Phone className="h-4 w-4" />
              Zadzwoń teraz
            </a>
          </div>
        </div>

        <ul className="animate-fade-up delay-400 mt-10 grid max-w-3xl gap-3 sm:grid-cols-3">
          {trustBadges.map((badge) => (
            <li
              key={badge}
              className="flex items-center gap-2.5 rounded-[6px] border border-[var(--color-gold)]/20 bg-white/5 px-4 py-3 text-sm font-semibold text-[var(--color-text-light)] backdrop-blur"
            >
              <span className="h-2 w-2 shrink-0 rounded-full bg-[var(--color-gold)]" aria-hidden="true" />
              {badge}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function MenuSection() {
  return (
    <section id="menu" className="overflow-hidden bg-[var(--color-bg-dark)]">
      <div className="relative bg-[var(--color-bg-mid)] py-16 text-white sm:py-20">
        <div className="absolute inset-0 vesuvio-grid opacity-60" />
        <div className={`${shell} relative grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end`}>
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[var(--color-gold)]">
              Il nostro menu
            </p>
            <h2 className="mt-4 font-[family-name:var(--font-cormorant)] text-5xl font-semibold italic leading-[0.95] sm:text-6xl lg:text-7xl">
              Neapolitańskie klasyki, bez skrótów.
            </h2>
          </div>
          <p className="max-w-xl text-base leading-8 text-[var(--color-text-light)]/72 lg:justify-self-end">
            Pizza z charakterystycznym rantem, świeże makarony, włoskie desery i wina. Karta jest krótka tam, gdzie liczy się jakość, a bogata tam, gdzie chce się wracać.
          </p>
        </div>
      </div>

      <div className="relative py-14 sm:py-20">
        <div className="absolute inset-0 vesuvio-grid opacity-35" />
        <div className={`${shell} relative`}>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {menuCategories.map((category, i) => (
              <article
                key={category.name}
                className="animate-fade-up group relative overflow-hidden rounded-[8px] border border-white/8 bg-white/[0.035] p-6 backdrop-blur transition hover:-translate-y-1 hover:border-[var(--color-gold)]/35 hover:bg-white/[0.06] hover:shadow-[0_24px_64px_rgba(0,0,0,0.38)]"
                style={{ animationDelay: `${i * 70}ms` }}
              >
                <span
                  className="pointer-events-none absolute -right-2 -top-4 select-none font-[family-name:var(--font-cormorant)] text-[5.5rem] font-bold italic leading-none text-white/[0.03]"
                  aria-hidden="true"
                >
                  {categoryRomanIndex[category.name] ?? "I"}
                </span>
                <div className="relative border-b border-[var(--color-border-dark)] pb-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[8px] border border-[var(--color-gold)]/25 bg-[var(--color-gold)]/10 text-[var(--color-gold)]">
                      {category.icon}
                    </div>
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--color-gold)]/70">
                        {category.note}
                      </p>
                      <h3 className="font-[family-name:var(--font-cormorant)] text-3xl font-semibold text-white">
                        {category.name}
                      </h3>
                    </div>
                  </div>
                </div>

                <div className="relative mt-5 space-y-4">
                  {category.items.map((item) => (
                    <div key={item.name} className="flex items-start gap-2.5">
                      <span className="mt-[8px] h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-gold)]/65" aria-hidden="true" />
                      <div className="min-w-0 flex-1">
                        <h4 className="flex items-center gap-1.5 text-sm font-bold text-[var(--color-text-light)]">
                          {item.name}
                          {item.spicy ? <Flame className="h-4 w-4 text-amber-400" aria-label="Pikantne" /> : null}
                        </h4>
                        <p className="mt-1 text-xs leading-5 text-[var(--color-text-light)]/58">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function TrustSection() {
  return (
    <section id="opinie" className="relative overflow-hidden bg-[var(--color-bg-warm)] py-20 sm:py-24">
      <div className={`${shell} grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center`}>
        <SectionHeading
          eyebrow="Zaufanie gości"
          title="Gorlice już mają swój włoski adres."
          description="W opiniach powtarzają się trzy rzeczy: bardzo dobra pizza, świeże makarony i atmosfera, w której naprawdę można poczuć Włochy."
        />

        <div className="grid gap-4 sm:grid-cols-3">
          {trustStats.map((stat) => (
            <article key={stat.label} className="rounded-[8px] border border-[var(--color-border-light)] bg-[var(--color-bg-card)] p-5 shadow-[0_18px_48px_rgba(30,16,9,0.06)]">
              <p className="font-[family-name:var(--font-cormorant)] text-5xl font-semibold italic leading-none text-[var(--color-primary)]">
                {stat.value}
              </p>
              <h3 className="mt-4 text-xs font-bold uppercase tracking-[0.14em] text-[var(--color-text-dark)]">
                {stat.label}
              </h3>
              <p className="mt-3 text-sm leading-6 text-[var(--color-text-mid)]">
                {stat.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function ReviewsSection() {
  return (
    <section className="overflow-hidden bg-[var(--color-bg-warm)] pb-20 sm:pb-24">
      <div className="border-y border-[var(--color-border-light)] bg-white px-4 py-3">
        <div className={`${shell} flex items-center justify-between gap-6 overflow-hidden`}>
          <div className="flex min-w-0 items-center gap-5">
            {["Pizza", "Pasta", "Tiramisu", "Wina", "Rynek 12", "Gorlice"].map((word) => (
              <span key={word} className="shrink-0 text-xs font-bold uppercase tracking-[0.18em] text-[var(--color-primary)]/68">
                {word}
              </span>
            ))}
          </div>
          <div className="hidden shrink-0 items-center gap-2 sm:flex">
            <GoogleIcon className="h-4 w-4" />
            <div className="flex text-[#FBBC05]">
              {[1, 2, 3, 4, 5].map((i) => (
                <StarIcon key={i} className="h-3 w-3" />
              ))}
            </div>
            <span className="text-xs font-bold text-[var(--color-text-dark)]">opinie gości</span>
          </div>
        </div>
      </div>

      <div className={`${shell} pt-16`}>
        <div className="grid gap-10 lg:grid-cols-[1fr_0.78fr] lg:items-end">
          <SectionHeading
            eyebrow="Co mówią goście"
            title="Najlepsze reklamy piszą ludzie po kolacji."
            description="W tej sekcji wykorzystaliśmy opinie dostarczone we wklejonym tekście, skrócone do formy, która dobrze działa na stronie."
          />
          <a href={contact.googleReviewsHref} target="_blank" rel="noreferrer" className={`${lightButton} lg:justify-self-end`}>
            Zobacz opinie
            <ExternalLink className="h-4 w-4" />
          </a>
        </div>

        <div className="marquee-mask mt-12 overflow-hidden">
          <div className="animate-marquee flex w-max gap-4">
            {[...reviews, ...reviews].map((review, index) => (
              <article
                key={`${review.author}-${index}`}
                className="flex w-[300px] shrink-0 flex-col rounded-[8px] border border-[var(--color-border-light)] bg-white p-5 shadow-[0_12px_36px_rgba(30,16,9,0.05)] transition hover:-translate-y-1 hover:shadow-[0_20px_56px_rgba(30,16,9,0.09)] sm:w-[350px]"
              >
                <div className="flex items-center gap-3">
                  <div
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-bold text-white"
                    style={{ backgroundColor: review.avatarColor }}
                    aria-hidden="true"
                  >
                    {review.initial}
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold text-[var(--color-text-dark)]">
                      {review.author}
                    </p>
                    <p className="truncate text-xs text-[var(--color-text-mid)]">
                      {review.role}
                    </p>
                  </div>
                </div>

                <div className="mt-3 flex items-center justify-between gap-2">
                  <div className="flex gap-0.5 text-[#FBBC05]">
                    {Array.from({ length: review.rating }, (_, i) => i + 1).map((n) => (
                      <StarIcon key={n} className="h-4 w-4" />
                    ))}
                  </div>
                  <span className="text-xs text-[var(--color-text-mid)]">{review.date}</span>
                </div>

                <p className="mt-3 flex-1 text-sm leading-6 text-[var(--color-text-dark)]/82">
                  {review.text}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ApproachSection() {
  return (
    <section id="podejscie" className="relative overflow-hidden bg-[var(--color-bg-dark)] py-20 text-white sm:py-28">
      <div className="absolute inset-0 vesuvio-grid opacity-35" />
      <div className={`${shell} relative`}>
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-[var(--color-gold)]">
            Podejście Vesuvio
          </p>
          <h2 className="mt-4 font-[family-name:var(--font-cormorant)] text-5xl font-semibold italic leading-[0.95] text-white sm:text-6xl">
            Szanujemy prostotę włoskiego smaku.
          </h2>
          <p className="mt-5 text-base leading-8 text-[var(--color-text-light)]/70">
            To sekcja przeniesiona z układu Małej Italii: cztery filary, spokojny rytm i wyraźne wartości. Treść jest już w pełni pod Vesuvio.
          </p>
        </div>

        <div className="relative mt-16">
          <div
            className="absolute left-0 right-0 top-[1.75rem] hidden h-px lg:block"
            style={{
              background:
                "linear-gradient(to right, transparent 0%, rgba(200,151,62,0.35) 15%, rgba(200,151,62,0.35) 85%, transparent 100%)",
            }}
            aria-hidden="true"
          />

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {whyChooseUs.map((item, index) => (
              <div key={item.title} className="group relative">
                <div className="relative mb-8 hidden h-14 items-start lg:flex">
                  <div className="relative h-3.5 w-3.5 rounded-full border-2 border-[var(--color-gold)] bg-[var(--color-bg-dark)] shadow-[0_0_16px_rgba(200,151,62,0.4)] transition-all duration-300 group-hover:bg-[var(--color-gold)]" />
                </div>

                <span
                  className="pointer-events-none absolute right-0 top-0 select-none font-[family-name:var(--font-cormorant)] font-bold italic leading-none text-white/[0.03] lg:-top-2"
                  style={{ fontSize: "clamp(5rem, 10vw, 9rem)" }}
                  aria-hidden="true"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>

                <div className="relative">
                  <span className="font-sans text-sm font-semibold tracking-widest text-[var(--color-gold)]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-3 font-[family-name:var(--font-cormorant)] text-3xl font-semibold leading-tight text-white">
                    {item.title}
                  </h3>
                  <div className="mt-3 h-px w-8 bg-[var(--color-gold)]/50 transition-all duration-500 group-hover:w-16 group-hover:bg-[var(--color-gold)]" />
                  <p className="mt-4 text-sm leading-7 text-[var(--color-text-light)]/62">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 flex justify-center">
          <a href="#kontakt" className={primaryButton}>
            Zarezerwuj swój stół
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <section id="o-nas" className="overflow-hidden bg-[var(--color-bg-warm)] py-20 sm:py-24">
      <div className={`${shell} grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-center`}>
        <div className="gallery-img-wrap relative overflow-hidden rounded-[8px] border border-[var(--color-border-light)] shadow-[0_24px_70px_rgba(30,16,9,0.12)]">
          <div className="relative aspect-[4/5] w-full sm:aspect-[5/4] lg:aspect-[4/5]">
            <Image
              src="/images/vesuvio/wnetrze.jpg"
              alt="Wnętrze Vesuvio Pizza & Pasta w Gorlicach"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
          <div className="absolute inset-x-5 bottom-5 rounded-[6px] border border-white/20 bg-[var(--color-bg-dark)]/86 px-5 py-4 backdrop-blur-sm">
            <p className="font-[family-name:var(--font-cormorant)] text-lg font-semibold italic text-[var(--color-text-light)]">
              &ldquo;Przez chwilę można poczuć się jak we Włoszech.&rdquo;
            </p>
            <p className="mt-1.5 text-xs font-bold uppercase tracking-wide text-[var(--color-gold)]">
              Opinia gościa Vesuvio
            </p>
          </div>
        </div>

        <div>
          <SectionHeading
            eyebrow="O nas"
            title="Włoski rytm przy gorlickim rynku."
            description="Vesuvio Pizza & Pasta to miejsce na pizzę neapolitańską, świeże makarony i wieczór, który ma pachnieć bazylią, oliwą i rozgrzanym piecem."
          />
          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {[
              "Pizza z puszystym rantem i składnikami wysokiej jakości.",
              "Makarony przygotowywane na miejscu, chwalone w opiniach gości.",
              "Ciepłe wnętrze z cegłą, zielenią i włoskim światłem.",
              "Adres w centrum Gorlic: Rynek 12, blisko spaceru i spotkań.",
            ].map((text) => (
              <div key={text} className="flex items-start gap-3 rounded-[6px] border border-[var(--color-border-light)] bg-white/72 p-4">
                <span className="mt-0.5 h-2 w-2 shrink-0 rounded-full bg-[var(--color-primary)]" aria-hidden="true" />
                <p className="text-sm font-semibold leading-6 text-[var(--color-text-dark)]">{text}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href={contact.phoneHref} className={lightButton}>
              <Phone className="h-4 w-4" />
              Zadzwoń
            </a>
            <a href="#galeria" className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-[6px] border border-[var(--color-primary)]/35 px-6 py-3 text-base font-bold text-[var(--color-primary)] transition hover:bg-[var(--color-primary)]/8 sm:w-auto">
              Galeria
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function GallerySection() {
  return (
    <section id="galeria" className="bg-[var(--color-bg-mid)] py-20 text-white sm:py-24">
      <div className={shell}>
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
          <SectionHeading
            eyebrow="Galeria"
            title="Kadry z Vesuvio."
            description="Użyte zdjęcia pochodzą z lokalnych materiałów zapisanych z Facebooka: pizza przy piecu, wnętrze, ręczna praca i włoskie klasyki."
            inverted
          />
          <div className="relative overflow-hidden rounded-[8px] border border-white/8">
            <Image
              src="/images/vesuvio/vesuvio-cover.jpg"
              alt="Vesuvio i pizza neapolitańska w klimacie południa Włoch"
              width={1024}
              height={1024}
              className="h-64 w-full object-cover sm:h-72"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-bg-dark)]/80 to-transparent" />
            <p className="absolute bottom-5 left-5 right-5 font-[family-name:var(--font-cormorant)] text-3xl font-semibold italic text-white">
              Smak inspirowany okolicami Wezuwiusza.
            </p>
          </div>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {galleryItems.map((item, index) => (
            <figure
              key={item.title}
              className={`gallery-img-wrap rounded-[8px] border border-white/8 ${item.span}`}
            >
              <div className={`relative w-full ${index === 0 ? "h-full min-h-[440px]" : "aspect-[4/3]"}`}>
                <Image
                  src={item.imageSrc}
                  alt={item.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
              <div className="gallery-overlay">
                <div>
                  <div className="text-[var(--color-gold)]" aria-hidden="true">{item.icon}</div>
                  <figcaption className="mt-2 font-[family-name:var(--font-cormorant)] text-3xl font-semibold italic text-white">
                    {item.title}
                  </figcaption>
                  <p className="text-sm font-semibold text-[var(--color-text-light)]/80">{item.subtitle}</p>
                </div>
              </div>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function ContactSection() {
  return (
    <section id="kontakt" className="bg-[var(--color-bg-warm)] py-20 sm:py-24">
      <div className={shell}>
        <SectionHeading
          eyebrow="Kontakt"
          title="Twój stolik przy Rynku 12."
          description="Najpewniejsza droga do rezerwacji to telefon. Możesz też napisać mailowo albo sprawdzić aktualności na Facebooku."
          centered
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <aside className="space-y-4">
            <ContactCard icon={<Phone className="h-5 w-5" />} label="Telefon" value={contact.phoneLabel} href={contact.phoneHref} />
            <ContactCard icon={<Mail className="h-5 w-5" />} label="E-mail" value={contact.email} href={`mailto:${contact.email}`} />
            <ContactCard icon={<MapPin className="h-5 w-5" />} label="Adres" value={contact.address} href={contact.directionsHref} />
            <a href={contact.facebookHref} target="_blank" rel="noreferrer" className={`${lightButton} w-full sm:w-full`}>
              <MessageCircle className="h-4 w-4" />
              Napisz na Facebooku
            </a>
          </aside>

          <div className="rounded-[8px] border border-[var(--color-border-light)] bg-white p-5 shadow-[0_20px_60px_rgba(30,16,9,0.06)] sm:p-6">
            <div className="grid gap-5 lg:grid-cols-[1fr_0.9fr]">
              <div>
                <h3 className="font-[family-name:var(--font-cormorant)] text-3xl font-semibold italic text-[var(--color-text-dark)]">
                  Lokalizacja
                </h3>
                <MapEmbed />
                <a href={contact.directionsHref} target="_blank" rel="noreferrer" className="mt-4 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-[6px] border border-[var(--color-primary)]/35 px-5 py-2.5 text-sm font-bold text-[var(--color-primary)] transition hover:bg-[var(--color-primary)]/8">
                  <MapPin className="h-4 w-4" />
                  Wyznacz trasę
                </a>
              </div>

              <div>
                <h3 className="font-[family-name:var(--font-cormorant)] text-3xl font-semibold italic text-[var(--color-text-dark)]">
                  Godziny
                </h3>
                <dl className="mt-4 space-y-3">
                  {openingHours.map((row) => (
                    <div key={row.day} className="flex items-center justify-between gap-4 border-b border-[var(--color-border-light)] pb-2 text-sm last:border-b-0">
                      <dt className="font-bold text-[var(--color-text-dark)]">{row.day}</dt>
                      <dd className="text-right font-semibold text-[var(--color-text-mid)]">{row.hours}</dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-5 rounded-[6px] border border-[var(--color-border-light)] bg-[var(--color-bg-card)] p-4">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[var(--color-primary)]">
                    <Clock className="h-4 w-4" />
                    Rezerwacje
                  </div>
                  <p className="mt-2 text-sm leading-6 text-[var(--color-text-mid)]">
                    W weekendy i przy większych grupach najlepiej zadzwonić wcześniej.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactCard({
  icon,
  label,
  value,
  href,
}: Readonly<{
  icon: React.ReactNode;
  label: string;
  value: string;
  href: string;
}>) {
  const isExternal = href.startsWith("http");

  return (
    <a
      href={href}
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noreferrer" : undefined}
      className="group flex items-center gap-4 rounded-[8px] border border-[var(--color-border-light)] bg-white p-5 shadow-[0_14px_44px_rgba(30,16,9,0.05)] transition hover:-translate-y-0.5 hover:border-[var(--color-primary)]/28 hover:shadow-[0_18px_54px_rgba(30,16,9,0.09)]"
    >
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[8px] bg-[var(--color-primary)]/10 text-[var(--color-primary)]">
        {icon}
      </span>
      <span className="min-w-0">
        <span className="block text-xs font-bold uppercase tracking-[0.14em] text-[var(--color-primary)]">
          {label}
        </span>
        <span className="mt-1 block break-words text-sm font-bold text-[var(--color-text-dark)]">
          {value}
        </span>
      </span>
    </a>
  );
}

function MapEmbed() {
  return (
    <div className="relative mt-4 h-56 overflow-hidden rounded-[6px] border border-[var(--color-border-light)]">
      <iframe
        src={contact.mapsEmbedSrc}
        width="100%"
        height="100%"
        style={{ border: 0 }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        title="Lokalizacja Vesuvio Pizza & Pasta w Gorlicach"
      />
    </div>
  );
}

function Footer() {
  return (
    <footer className="bg-[var(--color-bg-dark)] py-14 text-white">
      <div className={shell}>
        <div className="grid gap-x-8 gap-y-10 text-center sm:grid-cols-2 sm:text-left lg:grid-cols-[1.4fr_0.7fr_0.85fr_0.85fr]">
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex justify-center sm:justify-start">
              <Image
                src="/logo.jpg"
                alt="Vesuvio Pizza & Pasta"
                width={120}
                height={120}
                className="h-20 w-20 rounded-full border border-[var(--color-gold)]/30 object-cover"
              />
            </div>
            <p className="mx-auto mt-5 max-w-sm leading-7 text-[var(--color-text-light)]/62 sm:mx-0">
              Pizza neapolitańska, świeże makarony i włoski klimat w centrum Gorlic.
            </p>
          </div>

          <div>
            <h2 className="text-xs font-bold uppercase tracking-widest text-[var(--color-gold)]">
              Nawigacja
            </h2>
            <ul className="mt-4 space-y-2.5">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a className="text-sm font-semibold text-[var(--color-text-light)]/62 transition hover:text-[var(--color-gold)]" href={item.href}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-bold uppercase tracking-widest text-[var(--color-gold)]">
              Kontakt
            </h2>
            <ul className="mt-4 space-y-3 text-sm font-semibold">
              <li>
                <a href={contact.phoneHref} className="text-[var(--color-text-light)]/62 transition hover:text-white">
                  {contact.phoneLabel}
                </a>
              </li>
              <li>
                <a href={`mailto:${contact.email}`} className="break-all text-[var(--color-text-light)]/62 transition hover:text-white">
                  {contact.email}
                </a>
              </li>
              <li className="text-[var(--color-text-light)]/62">{contact.address}</li>
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-bold uppercase tracking-widest text-[var(--color-gold)]">
              Znajdź nas
            </h2>
            <div className="mt-4 flex flex-wrap justify-center gap-2 sm:justify-start">
              {[
                { label: "Facebook", href: contact.facebookHref },
                { label: "Google", href: contact.googleReviewsHref },
              ].map((item) => (
                <a key={item.label} href={item.href} target="_blank" rel="noreferrer" className="rounded-[6px] border border-white/10 px-3 py-2 text-sm font-bold text-[var(--color-text-light)]/70 transition hover:bg-white/6 hover:text-white">
                  {item.label}
                </a>
              ))}
            </div>
            <div className="mt-5 flex justify-center gap-1 text-[#FBBC05] sm:justify-start">
              {[1, 2, 3, 4, 5].map((i) => (
                <StarIcon key={i} className="h-4 w-4" />
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center gap-4 border-t border-white/10 pt-7 sm:flex-row sm:justify-between">
          <p className="text-center text-xs text-[var(--color-text-light)]/42 sm:text-left">
            © {new Date().getFullYear()} Vesuvio Pizza & Pasta · Gorlice
          </p>
          <a href="#kontakt" className="text-xs font-semibold text-[var(--color-text-light)]/42 transition hover:text-white">
            Rezerwacje i kontakt
          </a>
        </div>
      </div>
    </footer>
  );
}
