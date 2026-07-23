"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform, useInView, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Mail } from "lucide-react";

/* ---------- botanical glyphs (inline SVG, drawn by hand) ---------- */

const LeafMark = ({ className = "", color = "var(--forest)" }: { className?: string; color?: string }) => (
  <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
    <path d="M32 4C18 14 12 28 12 42c0 8 6 16 20 18 14-2 20-10 20-18 0-14-6-28-20-38Z" stroke={color} strokeWidth="1.5" />
    <path d="M32 12v44M32 22c-5 3-8 7-9 12M32 22c5 3 8 7 9 12M32 34c-4 2-6 5-7 9M32 34c4 2 6 5 7 9" stroke={color} strokeWidth="1.2" strokeLinecap="round" />
  </svg>
);

const SprigMark = ({ className = "", color = "var(--amber)" }: { className?: string; color?: string }) => (
  <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
    <path d="M32 60V14" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
    <path d="M32 18c-8-2-13-7-15-13 7 1 12 5 15 13ZM32 18c8-2 13-7 15-13-7 1-12 5-15 13ZM32 30c-7-2-11-6-13-11 6 1 10 4 13 11ZM32 30c7-2 11-6 13-11-6 1-10 4-13 11ZM32 42c-5-1-8-4-9-8 4 1 7 3 9 8ZM32 42c5-1 8-4 9-8-4 1-7 3-9 8Z" stroke={color} strokeWidth="1.2" strokeLinejoin="round" />
  </svg>
);

const DropMark = ({ className = "", color = "var(--clay)" }: { className?: string; color?: string }) => (
  <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
    <path d="M32 6c-9 11-16 21-16 31 0 11 8 19 16 19s16-8 16-19c0-10-7-20-16-31Z" stroke={color} strokeWidth="1.5" strokeLinejoin="round" />
    <path d="M24 38c0 5 3 9 8 10" stroke={color} strokeWidth="1.2" strokeLinecap="round" />
  </svg>
);

const FernMark = ({ className = "", color = "var(--sage)" }: { className?: string; color?: string }) => (
  <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
    <path d="M32 60C32 40 32 20 32 4" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
    <path d="M32 12c-5 0-9-2-12-5 3-2 7-2 12 5ZM32 12c5 0 9-2 12-5-3-2-7-2-12 5ZM32 22c-6 0-11-2-14-6 4-2 8-2 14 6ZM32 22c6 0 11-2 14-6-4-2-8-2-14 6ZM32 34c-6 0-11-3-14-7 4-2 8-2 14 7ZM32 34c6 0 11-3 14-7-4-2-8-2-14 7ZM32 46c-5 0-9-2-11-6 3-2 7-2 11 6ZM32 46c5 0 9-2 11-6-3-2-7-2-11 6Z" stroke={color} strokeWidth="1.1" strokeLinejoin="round" />
  </svg>
);

const SeedMark = ({ className = "", color = "var(--forest)" }: { className?: string; color?: string }) => (
  <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
    <path d="M32 10c-10 6-16 16-16 26 0 9 7 16 16 16s16-7 16-16c0-10-6-20-16-26Z" stroke={color} strokeWidth="1.4" />
    <path d="M32 10v42M32 22c-4 2-7 5-9 9M32 22c4 2 7 5 9 9M32 34c-3 2-5 4-6 7M32 34c3 2 5 4 6 7" stroke={color} strokeWidth="1" strokeLinecap="round" />
  </svg>
);

const BloomMark = ({ className = "", color = "var(--amber)" }: { className?: string; color?: string }) => (
  <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
    <circle cx="32" cy="32" r="6" stroke={color} strokeWidth="1.4" />
    <path d="M32 26c-2-8-2-14 0-20 2 6 2 12 0 20ZM32 38c-2 8-2 14 0 20 2-6 2-12 0-20ZM26 32c-8 2-14 2-20 0 6-2 12-2 20 0ZM38 32c8 2 14 2 20 0-6-2-12-2-20 0ZM28 28c-6-4-10-9-12-15 6 2 10 7 12 15ZM36 36c6 4 10 9 12 15-6-2-10-7-12-15ZM36 28c6-4 10-9 12-15-6 2-10 7-12 15ZM28 36c-6 4-10 9-12 15 6-2 10-7 12-15Z" stroke={color} strokeWidth="1.1" strokeLinejoin="round" />
  </svg>
);

/* ---------- decorative section divider glyph ---------- */
const DividerGlyph = ({ color = "var(--forest)" }: { color?: string }) => (
  <svg viewBox="0 0 120 24" fill="none" className="w-28 h-5" aria-hidden="true">
    <path d="M6 12h36" stroke={color} strokeWidth="1" strokeLinecap="round" />
    <path d="M60 4c-4 3-6 6-6 8s2 5 6 8c4-3 6-6 6-8s-2-5-6-8Z" stroke={color} strokeWidth="1.2" />
    <path d="M60 4v16M60 8c-2 1-3 3-3 4M60 8c2 1 3 3 3 4" stroke={color} strokeWidth="0.9" strokeLinecap="round" />
    <path d="M78 12h36" stroke={color} strokeWidth="1" strokeLinecap="round" />
  </svg>
);

/* ---------- shared motion variants ---------- */
const ease = [0.22, 1, 0.36, 1] as const;

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: (i: number = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.7, ease, delay: i * 0.08 } }),
};

/* ---------- product data ---------- */
type Product = {
  name: string;
  subtitle: string;
  glyph: "leaf" | "sprig" | "drop" | "fern" | "seed" | "bloom";
  ingredients: string[];
  nutrition: { label: string; value: string }[];
  span?: "tall" | "wide" | "normal";
};

const products: Product[] = [
  {
    name: "Tisane des clairières",
    subtitle: "Infusion du soir",
    glyph: "leaf",
    ingredients: ["Mélisse", "Camomille", "Aubépine", "Passiflore"],
    nutrition: [
      { label: "Portion", value: "1 sachet" },
      { label: "Énergie", value: "0 kcal" },
      { label: "Vitamine B3", value: "—" },
    ],
    span: "tall",
  },
  {
    name: "Gouttes d'écorce",
    subtitle: "Teinture mère",
    glyph: "drop",
    ingredients: ["Saule blanc", "Cannelle", "Gingembre"],
    nutrition: [
      { label: "Portion", value: "15 gouttes" },
      { label: "Énergie", value: "2 kcal" },
      { label: "Extrait sec", value: "0,3 g" },
    ],
    span: "normal",
  },
  {
    name: "Poudre de prairie",
    subtitle: "Complexe vert",
    glyph: "fern",
    ingredients: ["Ortie", "Pissenlit", "Alfalfa", "Luzerne"],
    nutrition: [
      { label: "Portion", value: "1 c. à café" },
      { label: "Énergie", value: "12 kcal" },
      { label: "Fer", value: "2,1 mg" },
    ],
    span: "normal",
  },
  {
    name: "Graines du matin",
    subtitle: "Muesli énergétique",
    glyph: "seed",
    ingredients: ["Chia", "Lin doré", "Citrouille", "Tournesol"],
    nutrition: [
      { label: "Portion", value: "30 g" },
      { label: "Énergie", value: "145 kcal" },
      { label: "Oméga-3", value: "3,8 g" },
      { label: "Fibres", value: "6,2 g" },
    ],
    span: "wide",
  },
  {
    name: "Fleur de tension",
    subtitle: "Cure saisonnière",
    glyph: "bloom",
    ingredients: ["Aubépine", "Olivier", "Ail des ours"],
    nutrition: [
      { label: "Portion", value: "2 gélules" },
      { label: "Énergie", value: "3 kcal" },
      { label: "Flavonoïdes", value: "—" },
    ],
    span: "normal",
  },
];

const recipeEntries = [
  {
    title: "Bol du matin aux graines dorées",
    excerpt: "Chia, lin et lait végétal — une base réconfortante pour démarrer la journée en douceur.",
    tag: "Petit-déjeuner",
  },
  {
    title: "Infusion des clairières",
    excerpt: "Mélisse et camomille infusées lentement, un rituel du soir pour ralentir avant la nuit.",
    tag: "Boissons",
  },
  {
    title: "Salade de prairie",
    excerpt: "Jeunes pousses d'ortie et pissenlit, vinaigrette à l'huile de lin — la poudre verte saupoudrée au dernier moment.",
    tag: "Déjeuner",
  },
];

/* ---------- page ---------- */
export default function Page() {
  const prefersReduced = useReducedMotion();
  const heroRef = useRef<HTMLDivElement>(null);
  const savoirFaireRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress: heroProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const { scrollYProgress: sfProgress } = useScroll({ target: savoirFaireRef, offset: ["start end", "end start"] });

  const heroGlyphY = useTransform(heroProgress, [0, 1], [0, prefersReduced ? 0 : -120]);
  const heroGlyphRotate = useTransform(heroProgress, [0, 1], [0, prefersReduced ? 0 : 18]);
  const sfGlyphY = useTransform(sfProgress, [0, 1], [80, prefersReduced ? 0 : -80]);

  return (
    <main className="bg-[var(--cream)] text-[var(--forest)] overflow-x-hidden">
      {/* ============================================================
          HERO — identité laboratoire
         ============================================================ */}
      <section ref={heroRef} className="relative min-h-[100svh] flex flex-col justify-between px-6 md:px-12 lg:px-20 pt-28 md:pt-32 pb-10">
        {/* amber band — discreet */}
        <div className="pointer-events-none absolute top-0 right-0 h-full w-[42%] bg-gradient-to-b from-[var(--amber)]/8 via-[var(--amber)]/4 to-transparent" />
        <div className="pointer-events-none absolute top-0 left-0 h-1 w-full bg-gradient-to-r from-transparent via-[var(--amber)]/40 to-transparent" />

        {/* floating botanical glyph */}
        <motion.div
          style={{ y: heroGlyphY, rotate: heroGlyphRotate }}
          className="pointer-events-none absolute right-4 md:right-12 lg:right-24 top-1/2 -translate-y-1/2 w-56 md:w-72 lg:w-96 opacity-90"
          aria-hidden="true"
        >
          <SprigMark color="var(--amber)" className="w-full h-full" />
        </motion.div>

        {/* eyebrow */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="show"
          className="relative z-10 flex items-center gap-3"
        >
          <span className="h-px w-10 bg-[var(--forest)]/40" />
          <span className="text-xs md:text-sm tracking-[0.28em] uppercase text-[var(--forest)]/70 font-medium">
            Laboratoire artisanal · Compléments alimentaires
          </span>
        </motion.div>

        {/* oversized wordmark */}
        <div className="relative z-10 flex-1 flex items-center">
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease, delay: 0.15 }}
            className="font-display font-light leading-[0.82] tracking-tight text-[18vw] md:text-[15vw] lg:text-[12.5vw] text-[var(--forest)]"
          >
            Helia<span className="text-[var(--amber)] italic font-normal">ntys</span>
          </motion.h1>
        </div>

        {/* centered-baseline accroche */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={2}
          className="relative z-10 flex flex-col md:flex-row md:items-end md:justify-between gap-6"
        >
          <p className="font-display text-xl md:text-2xl lg:text-3xl leading-snug max-w-xl text-[var(--forest)]/85">
            Compléments alimentaires fabriqués maison, pensés comme un geste de soin — transparent sur les ingrédients, fidèle aux plantes.
          </p>
          <div className="flex items-center gap-4">
            <Link
              href="#produits"
              className="group inline-flex items-center gap-2 text-sm tracking-wide text-[var(--forest)] hover:text-[var(--clay)] transition-colors"
            >
              <span className="border-b border-[var(--forest)]/30 group-hover:border-[var(--clay)] pb-0.5 transition-colors">
                Voir la collection
              </span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </motion.div>
      </section>

      {/* ============================================================
          COLLECTION COMPLÉMENTS
         ============================================================ */}
      <section id="produits" className="relative px-6 md:px-12 lg:px-20 py-24 md:py-36">
        {/* section header */}
        <div className="mb-16 md:mb-24 max-w-3xl">
          <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-80px" }} className="flex items-center gap-3 mb-6">
            <LeafMark color="var(--forest)" className="w-6 h-6" />
            <span className="text-xs tracking-[0.28em] uppercase text-[var(--forest)]/60">La collection</span>
          </motion.div>
          <motion.h2
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            custom={1}
            className="font-display text-5xl md:text-7xl lg:text-8xl leading-[0.95] text-[var(--forest)]"
          >
            Cinq compléments,<br />
            <span className="italic text-[var(--amber)]">dessinés à la main.</span>
          </motion.h2>
          <motion.p
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            custom={2}
            className="mt-8 text-lg md:text-xl text-[var(--forest)]/70 max-w-xl leading-relaxed"
          >
            
            Chaque fiche déclare ses ingrédients et ses valeurs nutritionnelles — l&apos;information précède le désir.
          </motion.p>
        </div>

        {/* editorial grid — irregular */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
          {products.map((p, i) => {
            const colSpan = p.span === "wide" ? "lg:col-span-2" : "";
            const rowSpan = p.span === "tall" ? "lg:row-span-2" : "";
            const Glyph = {
              leaf: LeafMark,
              sprig: SprigMark,
              drop: DropMark,
              fern: FernMark,
              seed: SeedMark,
              bloom: BloomMark,
            }[p.glyph];

            return (
              <motion.article
                key={p.name}
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: "-60px" }}
                custom={i}
                className={`group relative flex flex-col ${colSpan} ${rowSpan}`}
              >
                {/* card */}
                <div className="relative flex flex-col h-full border-t border-[var(--forest)]/15 pt-6">
                  {/* glyph */}
                  <div className="flex items-start justify-between mb-8">
                    <Glyph color="var(--forest)" className="w-14 h-14 md:w-16 md:h-16 transition-transform duration-500 group-hover:rotate-6" />
                    <span className="font-display text-2xl text-[var(--forest)]/20 italic">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>

                  {/* name */}
                  <h3 className="font-display text-3xl md:text-4xl leading-tight text-[var(--forest)] mb-1">
                    {p.name}
                  </h3>
                  <p className="text-sm tracking-wide uppercase text-[var(--clay)] mb-6">{p.subtitle}</p>

                  {/* ingredients */}
                  <div className="mb-6">
                    <p className="text-xs tracking-[0.2em] uppercase text-[var(--forest)]/50 mb-3">Ingrédients</p>
                    <ul className="flex flex-wrap gap-x-4 gap-y-1.5">
                      {p.ingredients.map((ing) => (
                        <li key={ing} className="flex items-center gap-1.5 text-[var(--forest)]/80 text-sm">
                          <span className="w-1 h-1 rounded-full bg-[var(--sage)]" />
                          {ing}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* nutrition table */}
                  <div className="mt-auto">
                    <p className="text-xs tracking-[0.2em] uppercase text-[var(--forest)]/50 mb-3">Valeurs nutritionnelles</p>
                    <dl className="divide-y divide-[var(--forest)]/10">
                      {p.nutrition.map((n) => (
                        <div key={n.label} className="flex items-baseline justify-between py-2">
                          <dt className="text-sm text-[var(--forest)]/60">{n.label}</dt>
                          <dd className="font-display text-lg text-[var(--forest)]">{n.value}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        <div className="flex justify-center mt-20">
          <DividerGlyph color="var(--forest)" />
        </div>
      </section>

      {/* ============================================================
          SAVOIR-FAIRE — LE LABORATOIRE
         ============================================================ */}
      <section id="savoir-faire" ref={savoirFaireRef} className="relative px-6 md:px-12 lg:px-20 py-24 md:py-40 overflow-hidden">
        {/* filigrane botanical */}
        <motion.div
          style={{ y: sfGlyphY }}
          className="pointer-events-none absolute -right-20 md:right-10 top-10 w-80 md:w-[28rem] opacity-[0.07]"
          aria-hidden="true"
        >
          <FernMark color="var(--forest)" className="w-full h-full" />
        </motion.div>

        <div className="relative z-10 mx-auto max-w-2xl">
          <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-80px" }} className="flex items-center gap-3 mb-12">
            <SprigMark color="var(--amber)" className="w-6 h-6" />
            <span className="text-xs tracking-[0.28em] uppercase text-[var(--forest)]/60">Le laboratoire</span>
          </motion.div>

          <motion.h2
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            custom={1}
            className="font-display text-4xl md:text-6xl leading-[1.05] text-[var(--forest)] mb-16"
          >
            Ce qui se fabrique <span className="italic text-[var(--amber)]">à la main</span> se voit dans la transparence.
          </motion.h2>

          {/* narrative paragraphs with roman numerals */}
          <div className="space-y-16">
            {[
              {
                numeral: "I",
                text: "Heliantys n'est pas une marque industrielle. Les compléments sont préparés en petites quantités, dans un laboratoire où chaque lot reste lisible — du premier ingrédient à la dernière goutte.",
              },
              {
                numeral: "II",
                text: "La transparence n'est pas un argument de vente, c'est la condition de fabrication. Les ingrédients sont nommés, les valeurs nutritionnelles sont déclarées, les plantes sont choisies pour ce qu'elles sont — pas pour ce qu'elles promettent.",
              },
              {
                numeral: "III",
                text: "Le laboratoire ne formule pas de promesses médicales. Il propose des gestes simples, des préparations honnêtes, et le plaisir de comprendre ce que l'on prend.",
              },
            ].map((para, i) => (
              <motion.div
                key={para.numeral}
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: "-60px" }}
                custom={i}
                className="flex gap-6 md:gap-10"
              >
                <span className="font-display text-5xl md:text-7xl leading-none text-[var(--amber)] italic shrink-0 w-16 md:w-20">
                  {para.numeral}
                </span>
                <p className="text-lg md:text-xl leading-relaxed text-[var(--forest)]/80 pt-2 md:pt-3">
                  {para.text}
                </p>
              </motion.div>
            ))}
          </div>

          <div className="flex justify-center mt-20">
            <DividerGlyph color="var(--forest)" />
          </div>
        </div>
      </section>

      {/* ============================================================
          RECETTES HEALTHY — APERÇU BLOG
         ============================================================ */}
      <section id="recettes" className="relative px-6 md:px-12 lg:px-20 py-24 md:py-36">
        <div className="mb-16 md:mb-24 max-w-3xl">
          <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-80px" }} className="flex items-center gap-3 mb-6">
            <BloomMark color="var(--amber)" className="w-6 h-6" />
            <span className="text-xs tracking-[0.28em] uppercase text-[var(--forest)]/60">Le journal santé</span>
          </motion.div>
          <motion.h2
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            custom={1}
            className="font-display text-5xl md:text-7xl lg:text-8xl leading-[0.95] text-[var(--forest)]"
          >
            Recettes pour <span className="italic text-[var(--sage)]">prendre soin.</span>
          </motion.h2>
        </div>

        {/* offset list — left-right stagger */}
        <div className="flex flex-col gap-10 md:gap-14">
          {recipeEntries.map((r, i) => {
            const offset = i % 2 === 0 ? "md:ml-0" : "md:ml-24 lg:ml-40";
            return (
              <motion.article
                key={r.title}
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: "-60px" }}
                custom={i}
                className={`group ${offset} w-full md:w-[80%] lg:w-[70%]`}
              >
                <div className="flex flex-col md:flex-row md:items-baseline gap-4 md:gap-8 border-t border-[var(--forest)]/15 pt-6 hover:border-[var(--amber)]/40 transition-colors">
                  <span className="font-display text-3xl md:text-4xl text-[var(--forest)]/25 italic shrink-0 w-12">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="flex-1">
                    <h3 className="font-display text-2xl md:text-4xl lg:text-5xl leading-tight text-[var(--forest)] mb-3 group-hover:text-[var(--amber)] transition-colors">
                      {r.title}
                    </h3>
                    <p className="text-base md:text-lg text-[var(--forest)]/65 max-w-xl leading-relaxed mb-4">
                      {r.excerpt}
                    </p>
                    <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--sage)]/15 text-[var(--forest)] text-xs tracking-wide">
                      <span className="w-1.5 h-1.5 rounded-full bg-[var(--sage)]" />
                      {r.tag}
                    </span>
                  </div>
                  <ArrowUpRight className="w-6 h-6 text-[var(--forest)]/30 group-hover:text-[var(--clay)] group-hover:rotate-45 transition-all duration-300 shrink-0" />
                </div>
              </motion.article>
            );
          })}
        </div>

        <div className="flex justify-center mt-20">
          <DividerGlyph color="var(--forest)" />
        </div>
      </section>

      {/* ============================================================
          CONTACT — REJOINDRE LE LABORATOIRE
         ============================================================ */}
      <section id="contact" className="relative px-6 md:px-12 lg:px-20 py-28 md:py-40 bg-[var(--forest)] text-[var(--cream)] overflow-hidden">
        {/* amber ornament */}
        <div className="pointer-events-none absolute -right-10 md:right-16 top-1/2 -translate-y-1/2 w-72 md:w-96 opacity-25" aria-hidden="true">
          <SprigMark color="var(--amber)" className="w-full h-full" />
        </div>
        <div className="pointer-events-none absolute left-10 md:left-20 bottom-10 w-40 opacity-15" aria-hidden="true">
          <LeafMark color="var(--amber)" className="w-full h-full" />
        </div>

        <div className="relative z-10 mx-auto max-w-2xl text-center flex flex-col items-center">
          <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-80px" }} className="flex items-center gap-3 mb-10">
            <span className="h-px w-10 bg-[var(--amber)]/50" />
            <span className="text-xs tracking-[0.28em] uppercase text-[var(--amber)]">Nous contacter</span>
            <span className="h-px w-10 bg-[var(--amber)]/50" />
          </motion.div>

          <motion.h2
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            custom={1}
            className="font-display text-5xl md:text-7xl lg:text-8xl leading-[0.95] mb-8"
          >
            Un laboratoire,<br />
            <span className="italic text-[var(--amber)]">une porte ouverte.</span>
          </motion.h2>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            custom={2}
            className="text-lg md:text-xl text-[var(--cream)]/75 leading-relaxed max-w-lg mb-12"
          >
            Vous souhaitez en savoir plus sur un complément, comprendre un ingrédient, ou exprimer votre intérêt ? Écrivez-nous — le laboratoire répond lui-même.
          </motion.p>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            custom={3}
            className="flex flex-col sm:flex-row items-center gap-4"
          >
            <Link
              href="/auth"
              className="group inline-flex items-center gap-3 px-8 py-4 bg-[var(--clay)] text-[var(--cream)] rounded-full text-base font-medium tracking-wide hover:bg-[var(--clay)]/90 transition-all hover:scale-[1.03]"
            >
              <Mail className="w-5 h-5" />
              <span>Exprimer mon intérêt</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-6 py-4 text-[var(--cream)]/70 hover:text-[var(--amber)] transition-colors text-base"
            >
              <span className="border-b border-[var(--cream)]/30 hover:border-[var(--amber)] pb-0.5 transition-colors">
                
                Revenir à l&apos;accueil
              </span>
            </Link>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
