
import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Sprout,
  Leaf,
  Users,
  Globe2,
  Wheat,
  Handshake,
  ShieldCheck,
  TrendingUp,
  Tractor,
  Coffee,
  PackageCheck,
  GraduationCap,
  Recycle,
  Target,
  CheckCircle2,
  Quote,
} from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, ease: "easeOut" as const },
  },
};

const stagger = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15 },
  },
};

const focusAreas = [
  {
    number: "01",
    title: "Quality",
    subtitle: "Growing better produce",
    description:
      "Improving intrinsic crop characteristics through scientific cultivation, ecosystem management and suitable crop varieties.",
    icon: Sprout,
    points: [
      "Scientific cultivation practices",
      "Crop variety and ecosystem management",
      "Coffee quality improvement",
    ],
  },
  {
    number: "02",
    title: "Quantity",
    subtitle: "Building reliable supply",
    description:
      "Helping farmers and FPOs aggregate their produce to meet consistent commercial demand and improve supply-chain efficiency.",
    icon: Wheat,
    points: [
      "Farmer produce aggregation",
      "Improved farm productivity",
      "Consistent commercial supply",
    ],
  },
  {
    number: "03",
    title: "Identity",
    subtitle: "Farming with responsibility",
    description:
      "Promoting regenerative agriculture, cleaner production methods and environmental and social compliance throughout the value chain.",
    icon: Leaf,
    points: [
      "Regenerative agriculture",
      "Reduced chemical dependency",
      "Environmental and social compliance",
    ],
  },
  {
    number: "04",
    title: "Delivery",
    subtitle: "Connecting farms to markets",
    description:
      "Strengthening post-harvest systems and supply-chain logistics to ensure dependable, timely delivery of quality agricultural produce.",
    icon: PackageCheck,
    points: [
      "Post-harvest infrastructure",
      "Market linkages and buyer access",
      "Reliable product delivery",
    ],
  },
];

const activities = [
  {
    number: "01",
    title: "Farmer Capacity Building",
    description:
      "Training farmers in scientific cultivation, modern farming techniques and improved post-harvest handling.",
    icon: GraduationCap,
  },
  {
    number: "02",
    title: "Quality Farm Inputs",
    description:
      "Providing high-quality seedlings, biofertilizers, decomposers and bioagents to support productive and sustainable farms.",
    icon: Sprout,
  },
  {
    number: "03",
    title: "Better Post-Harvest Practices",
    description:
      "Improving farm-level infrastructure with tarpaulin sheets, pepper deconing units and better handling systems to reduce crop losses.",
    icon: Tractor,
  },
  {
    number: "04",
    title: "Market Access & FPO Support",
    description:
      "Supporting Farmer Producer Organizations in differentiating produce, building partnerships and negotiating commercial sales.",
    icon: Handshake,
  },
];

const farmerGroups = [
  {
    name: "Biligiri Soligas Producer Company",
    location: "BR Hills, Chamarajanagar",
    count: "423",
    label: "Tribal shareholders",
    description:
      "Strengthening tribal coffee growers through collective aggregation, sustainable cultivation and direct commercial relationships with established exporters.",
    image:
      "https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=900&q=85",
    tag: "Tribal Farmer Empowerment",
  },
  {
    name: "Girisiri Sanjeevini Mahila Producer Company",
    location: "Chikkamagaluru, Karnataka",
    count: "1,000",
    label: "Women farmer members",
    description:
      "Partnering with a women-led FPO to improve scientific coffee and black pepper cultivation, processing, value addition and collective marketing.",
    image:
      "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=900&q=85",
    tag: "Women-led Agriculture",
  },
  {
    name: "Mudigere Mahila Farmer Producer Company",
    location: "Mudigere, Chikkamagaluru",
    count: "280",
    label: "Women farmer members",
    description:
      "Building the capabilities of women coffee and black pepper producers through modern inputs, farmer training and opportunities for collective marketing.",
    image:
      "https://images.unsplash.com/photo-1472396961693-142e6e269027?w=900&q=85",
    tag: "Inclusive Rural Growth",
  },
];

const partners = [
  "Unilever",
  "FCDO",
  "Coffee Board",
  "Spices Board",
];

export default function Agriculture() {
  const [activeArea, setActiveArea] = useState(0);

  return (
    <main className="overflow-hidden bg-[#F7F8F2] text-[#183B2B]">

      {/* HERO SECTION */}
    
        <section className="relative min-h-[680px] overflow-hidden bg-[#102C20] lg:min-h-[780px]">

        {/* Background Image */}
        <div
            className="absolute inset-0 bg-cover bg-center opacity-40"
            style={{
            backgroundImage:
                "url('https://images.unsplash.com/photo-1448375240586-882707db888b?w=2000&q=90')",
            }}
        />

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B2118] via-[#102C20]/85 to-[#102C20]/20" />

        {/* Decorative Circles */}
        <div className="absolute -right-32 top-20 h-[500px] w-[500px] rounded-full border border-white/10" />
        <div className="absolute -right-16 top-36 h-[350px] w-[350px] rounded-full border border-white/10" />

        {/* Hero Content */}
        <div className="relative mx-auto flex min-h-[680px] max-w-[1440px] items-center px-6 py-28 sm:px-10 lg:min-h-[780px] lg:px-20">

            <motion.div
            initial="hidden"
            animate="visible"
            variants={stagger}
            className="max-w-4xl"
            >

            {/* Eyebrow */}
            <motion.div
                variants={fadeUp}
                className="mb-8 flex items-center gap-3"
            >
                <span className="h-px w-12 bg-[#B9D39B]" />

                <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[#C9DDAE]">
                Sustainable Agriculture
                </span>
            </motion.div>

            {/* Heading */}
            <motion.h1
                variants={fadeUp}
                className="text-5xl font-semibold leading-[1.08] tracking-[-0.045em] text-white sm:text-6xl lg:text-[86px]"
            >
                Growing a
                <br />

                <span className="font-serif italic font-normal text-[#B9D39B]">
                Sustainable
                </span>

                <br />

                Future Together.
            </motion.h1>

            {/* Description */}
            <motion.p
                variants={fadeUp}
                className="mt-8 max-w-2xl text-base leading-8 text-white/75 sm:text-lg"
            >
                Empowering farming communities through better agricultural
                practices, stronger market connections and sustainable
                livelihoods for generations to come.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
                variants={fadeUp}
                className="mt-10 flex flex-wrap items-center gap-5"
            >

                <a
                href="#transform"
                className="group inline-flex items-center gap-4 rounded-full bg-[#B9D39B] px-8 py-4 text-sm font-semibold text-[#183B2B] transition-all duration-300 hover:bg-white"
                >
                Explore Our Approach

                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                </a>

                <a
                href="#impact"
                className="inline-flex items-center gap-2 text-sm font-medium text-white transition-colors duration-300 hover:text-[#B9D39B]"
                >
                Discover Our Impact

                <ArrowDown className="h-4 w-4" />
                </a>

            </motion.div>

            </motion.div>

        </div>

        </section>


      {/* INTRODUCTION */}
      <section className="px-6 py-24 sm:px-10 lg:px-20 lg:py-32">
        <div className="mx-auto grid max-w-[1280px] items-center gap-16 lg:grid-cols-2 lg:gap-24">

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUp}
          >
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#78965C]">
              Agriculture & Livelihoods
            </span>

            <h2 className="mt-6 text-4xl font-semibold leading-tight tracking-[-0.04em] text-[#183B2B] sm:text-5xl lg:text-[58px]">
              Better farming.
              <br />
              <span className="font-serif italic font-normal text-[#78965C]">
                Stronger communities.
              </span>
            </h2>

            <p className="mt-7 text-base leading-8 text-[#647568]">
              Sustainable agriculture is about more than growing crops.
              It is about creating opportunities for farmers, improving
              the quality of agricultural produce and building resilient
              rural economies.
            </p>

            <p className="mt-5 text-base leading-8 text-[#647568]">
              Terra Ecopreneurs works with tribal and marginal farming
              communities in Karnataka to strengthen coffee and black
              pepper value chains. Through farmer capacity building,
              improved inputs, Farmer Producer Organizations and direct
              market linkages, we help create a more sustainable and
              commercially viable agricultural ecosystem.
            </p>

            <div className="mt-9 flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#E4EBDD]">
                <Sprout className="h-6 w-6 text-[#547B46]" />
              </div>
              <p className="max-w-xs text-sm font-semibold leading-6 text-[#183B2B]">
                Supporting farmers. Strengthening value chains. Sustaining livelihoods.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative h-[430px] overflow-hidden rounded-[4px] sm:h-[550px]">
              <img
                src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1200&q=90"
                alt="Green agricultural landscape"
                className="h-full w-full object-cover transition duration-700 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#102C20]/65 to-transparent" />

              <div className="absolute bottom-8 left-8 right-8">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C9DDAE]">
                  Our Commitment
                </p>
                <h3 className="mt-3 max-w-sm text-3xl font-semibold leading-tight text-white">
                  Agriculture that creates lasting value.
                </h3>
              </div>
            </div>

          
          </motion.div>
        </div>
      </section>

      {/* TRANSFORM PROGRAMME */}
      <section
        id="transform"
        className="relative overflow-hidden bg-[#183B2B] px-6 py-24 text-white sm:px-10 lg:px-20 lg:py-32"
      >
        <div className="absolute -right-32 -top-32 h-[500px] w-[500px] rounded-full border border-white/10" />
        <div className="absolute -right-16 -top-16 h-[350px] w-[350px] rounded-full border border-white/10" />

        <div className="relative mx-auto max-w-[1280px]">

          <div className="grid gap-14 lg:grid-cols-[1fr_0.8fr] lg:items-end">

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
            >
              <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#B9D39B]">
                Our Flagship Initiative
              </span>

              <h2 className="mt-6 max-w-3xl text-4xl font-semibold leading-tight tracking-[-0.04em] sm:text-5xl lg:text-[62px]">
                Transforming the future of
                <span className="font-serif italic font-normal text-[#B9D39B]">
                  {" "}tribal farming.
                </span>
              </h2>

              <p className="mt-7 max-w-2xl text-base leading-8 text-white/65">
                Through the TRANSFORM programme, Terra Ecopreneurs
                supports tribal and marginal coffee and black pepper
                producers in Karnataka by connecting farmers with
                commercial market demand, sustainable farming practices
                and stronger agricultural value chains.
              </p>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              className="border-l border-[#B9D39B]/40 pl-7"
            >
              <p className="text-xs uppercase tracking-[0.2em] text-[#B9D39B]">
                Programme Partnership
              </p>

              <h3 className="mt-5 text-3xl font-semibold">
                TRANSFORM
              </h3>

              <p className="mt-3 text-sm leading-7 text-white/65">
                A programme funded by Unilever and the Foreign,
                Commonwealth & Development Office (FCDO).
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                {partners.slice(0, 2).map((partner) => (
                  <span
                    key={partner}
                    className="rounded-full border border-white/20 px-5 py-2 text-xs font-semibold text-white/80"
                  >
                    {partner}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>

          <div className="mt-16 grid gap-5 border-t border-white/15 pt-12 sm:grid-cols-3">

            {[
              {
                icon: Coffee,
                title: "Coffee & Pepper",
                desc: "Supporting quality cultivation, processing and commercial opportunities.",
              },
              {
                icon: Users,
                title: "Farmer Communities",
                desc: "Strengthening tribal and marginal producers through collective action.",
              },
              {
                icon: Globe2,
                title: "Market Connections",
                desc: "Creating stronger relationships between producers and commercial buyers.",
              },
            ].map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={fadeUp}
                  className="group border border-white/10 bg-white/[0.035] p-7 transition duration-300 hover:border-[#B9D39B]/50 hover:bg-white/[0.08]"
                >
                  <Icon className="h-8 w-8 text-[#B9D39B]" />
                  <h3 className="mt-7 text-xl font-semibold">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-white/60">
                    {item.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FOUR FOCUS AREAS */}
      <section className="px-6 py-24 sm:px-10 lg:px-20 lg:py-32">
        <div className="mx-auto max-w-[1280px]">

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="mx-auto max-w-3xl text-center"
          >
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#78965C]">
              Our Agricultural Framework
            </span>

            <h2 className="mt-6 text-4xl font-semibold leading-tight tracking-[-0.04em] sm:text-5xl lg:text-[58px]">
              Four pillars.
              <br />
              <span className="font-serif italic font-normal text-[#78965C]">
                One sustainable value chain.
              </span>
            </h2>

            <p className="mt-6 text-base leading-8 text-[#647568]">
              We align agricultural production with commercial market
              requirements through four interconnected focus areas.
            </p>
          </motion.div>

          <div className="mt-16 grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">

            <div className="space-y-2">
              {focusAreas.map((area, index) => {
                const Icon = area.icon;
                const isActive = activeArea === index;

                return (
                        <button
        key={area.number}
        onClick={() => setActiveArea(index)}
        className={`flex w-full items-center gap-5 border-b border-[#DDE3D8] px-5 py-6 text-left transition duration-300 ${
            isActive
            ? "bg-[#E8EFE2]"
            : "hover:bg-[#EEF1E9]"
        }`}
        >
        <span
            className={`text-sm font-semibold ${
            isActive ? "text-[#78965C]" : "text-[#A1AA9D]"
            }`}
        >
            {area.number}
        </span>

        <div className="flex-1">
            <h3 className="text-xl font-semibold text-[#183B2B]">
            {area.title}
            </h3>
            <p className="mt-1 text-xs text-[#7C8A7E]">
            {area.subtitle}
            </p>
        </div>
        </button>
                );
              })}
            </div>

            <motion.div
              key={activeArea}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="flex min-h-[390px] flex-col justify-between bg-[#E7EDDF] p-8 sm:p-12"
            >
              {(() => {
                const area = focusAreas[activeArea];
                const Icon = area.icon;

                return (
                  <>
                    <div>
                      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#183B2B]">
                        <Icon className="h-8 w-8 text-[#B9D39B]" />
                      </div>

                      <p className="mt-8 text-xs font-bold uppercase tracking-[0.2em] text-[#78965C]">
                        Focus Area {area.number}
                      </p>

                      <h3 className="mt-3 text-4xl font-semibold text-[#183B2B]">
                        {area.title}
                      </h3>

                      <p className="mt-5 max-w-xl text-base leading-8 text-[#647568]">
                        {area.description}
                      </p>
                    </div>

                    <div className="mt-9 space-y-4 border-t border-[#CBD7C4] pt-7">
                      {area.points.map((point) => (
                        <div
                          key={point}
                          className="flex items-center gap-3 text-sm font-medium text-[#365342]"
                        >
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-[#78965C]" />
                          {point}
                        </div>
                      ))}
                    </div>
                  </>
                );
              })()}
            </motion.div>
          </div>
        </div>
      </section>

      {/* WHAT WE DO */}
      <section className="bg-[#EDF1E8] px-6 py-24 sm:px-10 lg:px-20 lg:py-32">
        <div className="mx-auto max-w-[1280px]">

          <div className="grid gap-8 lg:grid-cols-[1fr_0.8fr] lg:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#78965C]">
                From Field to Market
              </span>

              <h2 className="mt-6 text-4xl font-semibold leading-tight tracking-[-0.04em] text-[#183B2B] sm:text-5xl lg:text-[58px]">
                Practical solutions.
                <br />
                <span className="font-serif italic font-normal text-[#78965C]">
                  Meaningful change.
                </span>
              </h2>
            </div>

            <p className="max-w-lg text-base leading-8 text-[#647568]">
              We work alongside farming communities and FPOs to
              translate sustainable agricultural practices into
              measurable improvements across the farming ecosystem.
            </p>
          </div>

          <div className="mt-16 grid gap-x-12 gap-y-12 md:grid-cols-2">

            {activities.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.number}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.2 }}
                  variants={fadeUp}
                  className="group flex gap-6 border-b border-[#CDD8CA] pb-10"
                >
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#183B2B] transition duration-300 group-hover:bg-[#78965C]">
                    <Icon className="h-6 w-6 text-white" />
                  </div>

                  <div>
                    <div className="mb-3 text-xs font-bold tracking-[0.2em] text-[#91A187]">
                      {item.number}
                    </div>

                    <h3 className="text-2xl font-semibold text-[#183B2B]">
                      {item.title}
                    </h3>

                    <p className="mt-4 text-sm leading-7 text-[#647568]">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FARMER GROUPS */}
      <section
        id="impact"
        className="px-6 py-24 sm:px-10 lg:px-20 lg:py-32"
      >
        <div className="mx-auto max-w-[1280px]">

          <div className="flex flex-col justify-between gap-7 lg:flex-row lg:items-end">

            <div>
              <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#78965C]">
                People at the Heart of Our Work
              </span>

              <h2 className="mt-6 max-w-3xl text-4xl font-semibold leading-tight tracking-[-0.04em] text-[#183B2B] sm:text-5xl lg:text-[58px]">
                Empowering farmers.
                <br />
                <span className="font-serif italic font-normal text-[#78965C]">
                  Transforming livelihoods.
                </span>
              </h2>
            </div>

            <p className="max-w-md text-sm leading-7 text-[#647568]">
              Through partnerships with Farmer Producer Organizations,
              we support collective growth, stronger market access
              and more inclusive rural development.
            </p>
          </div>

          <div className="mt-16 grid gap-7 lg:grid-cols-3">

            {farmerGroups.map((group, index) => (
              <motion.article
                key={group.name}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.15 }}
                variants={fadeUp}
                className="group overflow-hidden border border-[#E1E7DD] bg-white"
              >
                <div className="relative h-[260px] overflow-hidden">
                  <img
                    src={group.image}
                    alt={group.name}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#102C20]/60 to-transparent" />

                  <span className="absolute bottom-5 left-5 rounded-full bg-[#B9D39B] px-4 py-2 text-[10px] font-bold uppercase tracking-wider text-[#183B2B]">
                    {group.tag}
                  </span>
                </div>

                <div className="p-7">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#78965C]">
                    {group.location}
                  </p>

                  <h3 className="mt-4 min-h-[64px] text-xl font-semibold leading-7 text-[#183B2B]">
                    {group.name}
                  </h3>

                  <p className="mt-4 min-h-[105px] text-sm leading-7 text-[#758276]">
                    {group.description}
                  </p>

                  <div className="mt-7 flex items-center justify-between border-t border-[#E5EAE1] pt-6">
                    <div>
                      <span className="text-3xl font-semibold text-[#183B2B]">
                        {group.count}
                      </span>
                      <p className="mt-1 text-[11px] text-[#829082]">
                        {group.label}
                      </p>
                    </div>

                  
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* COFFEE AND PEPPER */}
      <section className="bg-[#102C20] text-white">
        <div className="grid lg:grid-cols-2">

          <div className="relative min-h-[450px] overflow-hidden lg:min-h-[650px]">
            <img
              src="https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=1200&q=90"
              alt="Coffee beans and coffee cultivation"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#102C20]/70 via-transparent to-transparent" />

            <div className="absolute bottom-9 left-8 sm:left-12">
              <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#C9DDAE]">
                Coffee & Black Pepper
              </span>
              <h3 className="mt-4 text-4xl font-semibold">
                From the farm
                <br />
                to the world.
              </h3>
            </div>
          </div>

          <div className="flex items-center px-7 py-20 sm:px-14 lg:px-16">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
            >
              <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#B9D39B]">
                Building Better Value Chains
              </span>

              <h2 className="mt-7 text-4xl font-semibold leading-tight tracking-[-0.04em] sm:text-5xl">
                Beyond cultivation.
                <br />
                <span className="font-serif italic font-normal text-[#B9D39B]">
                  Towards value creation.
                </span>
              </h2>

              <p className="mt-7 text-base leading-8 text-white/65">
                Quality is central to building commercially viable
                agricultural value chains. Terra Ecopreneurs has
                supported coffee producers in understanding quality
                parameters and identifying opportunities to improve
                pre-harvest and post-harvest practices.
              </p>

              <p className="mt-5 text-base leading-8 text-white/65">
                Through technical guidance, processing improvements,
                value addition and buyer connections, farmers can
                create differentiated produce and access better
                commercial opportunities.
              </p>

              <div className="mt-10 grid grid-cols-2 gap-6 border-t border-white/15 pt-8">
                <div>
                  <Coffee className="h-7 w-7 text-[#B9D39B]" />
                  <h4 className="mt-4 text-lg font-semibold">Coffee</h4>
                  <p className="mt-2 text-xs leading-6 text-white/50">
                    Quality enhancement and specialty processing.
                  </p>
                </div>

                <div>
                  <Leaf className="h-7 w-7 text-[#B9D39B]" />
                  <h4 className="mt-4 text-lg font-semibold">Black Pepper</h4>
                  <p className="mt-2 text-xs leading-6 text-white/50">
                    Sustainable cultivation and improved market access.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* IMPACT APPROACH */}
      <section className="px-6 py-24 sm:px-10 lg:px-20 lg:py-32">
        <div className="mx-auto max-w-[1280px]">

          <div className="mx-auto max-w-3xl text-center">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#78965C]">
              Our Impact Model
            </span>

            <h2 className="mt-6 text-4xl font-semibold leading-tight tracking-[-0.04em] text-[#183B2B] sm:text-5xl lg:text-[56px]">
              Creating impact at
              <br />
              <span className="font-serif italic font-normal text-[#78965C]">
                every stage.
              </span>
            </h2>
          </div>

          <div className="relative mt-20">
            <div className="absolute left-[25px] top-8 hidden h-px w-[calc(100%-50px)] bg-[#CAD8C4] lg:block" />

            <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">

              {[
                {
                  number: "01",
                  title: "Empower",
                  description:
                    "Strengthening farmers and FPOs through training, knowledge and organizational support.",
                  icon: Users,
                },
                {
                  number: "02",
                  title: "Improve",
                  description:
                    "Introducing better inputs, scientific practices and quality-focused production.",
                  icon: TrendingUp,
                },
                {
                  number: "03",
                  title: "Connect",
                  description:
                    "Building partnerships between farmer organizations and commercial market players.",
                  icon: Handshake,
                },
                {
                  number: "04",
                  title: "Sustain",
                  description:
                    "Creating scalable agricultural models that support long-term environmental and social value.",
                  icon: Globe2,
                },
              ].map((item) => {
                const Icon = item.icon;

                return (
                  <motion.div
                    key={item.number}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={fadeUp}
                    className="relative"
                  >
                    <div className="relative z-10 flex h-[52px] w-[52px] items-center justify-center rounded-full border border-[#B9CDAF] bg-[#F7F8F2]">
                      <Icon className="h-5 w-5 text-[#547B46]" />
                    </div>

                    <span className="mt-8 block text-xs font-bold tracking-[0.2em] text-[#91A187]">
                      {item.number}
                    </span>

                    <h3 className="mt-3 text-2xl font-semibold text-[#183B2B]">
                      {item.title}
                    </h3>

                    <p className="mt-4 text-sm leading-7 text-[#758276]">
                      {item.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* PARTNERSHIP */}
      <section className="bg-[#EDF1E8] px-6 py-20 sm:px-10 lg:px-20">
        <div className="mx-auto max-w-[1280px]">
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">

            <div>
              <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#78965C]">
                Collaborative Ecosystem
              </span>

              <h2 className="mt-5 text-3xl font-semibold leading-tight text-[#183B2B] sm:text-4xl">
                Progress happens
                <br />
                <span className="font-serif italic font-normal text-[#78965C]">
                  through partnership.
                </span>
              </h2>

              <p className="mt-5 max-w-lg text-sm leading-7 text-[#647568]">
                We collaborate with farmer organizations, technical
                institutions, government bodies and commercial partners
                to build an enabling ecosystem for sustainable agriculture.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              {[
                { name: "Unilever", sub: "Programme Partner" },
                { name: "FCDO", sub: "Programme Funder" },
                { name: "Coffee Board", sub: "Technical Support" },
                { name: "Spices Board", sub: "Technical Support" },
              ].map((partner) => (
                <div
                  key={partner.name}
                  className="flex min-h-[145px] flex-col items-center justify-center border border-[#D5DFD0] bg-white p-5 text-center transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <span className="text-lg font-bold tracking-tight text-[#183B2B]">
                    {partner.name}
                  </span>
                  <span className="mt-3 text-[10px] uppercase tracking-wider text-[#8A9788]">
                    {partner.sub}
                  </span>
                </div>
              ))}
            </div>

          </div>
        </div>
      </section>

     

    </main>
  );
}
