
import React, { useCallback, useEffect, useRef, useState } from "react";

/* ---------- THEME ---------- */
const C = { forest: "#12301F", deep: "#0B2015", lime: "#C9F25A", mist: "#E9EFE8", dark: "#06130d" };

/* ---------- IMAGES (swap for your real photos) ---------- */
const imageCollection: Record<string, string> = {
  "ahu106-rooftop": "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=2000&q=85",
  "ahu119-two-stage": "https://images.unsplash.com/photo-1581092335878-2d9ff86ca2bf?w=2000&q=85",
  "ahu112-supply-exhaust": "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=2000&q=85",
  "project-snapshots": "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=2000&q=85",
  "ahu115-supply": "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?w=1000&q=85",
  "ahu115-exhaust": "https://images.unsplash.com/photo-1581092921461-eab62e97a780?w=1000&q=85",
  "novenco-zerax-fan": "https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=1000&q=85",
  "ahu119-panels": "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=1000&q=85",
  "anthem-bio-heat-pump": "https://images.unsplash.com/photo-1621905251918-48416bd8575a?w=1200&q=85",
  "compressor-heat-recovery": "https://images.unsplash.com/photo-1581092162384-8987c1d64718?w=1200&q=85",
  "diagram-schematic": "https://images.unsplash.com/photo-1581092921461-eab62e97a780?w=1200&q=85",
  "diagram-layout": "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?w=1200&q=85",
  "diagram-psychrometric": "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=1200&q=85",
  "lab106-temperature": "https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=900&q=85",
  "lab112-temperature": "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=900&q=85",
  "about-team": "https://images.unsplash.com/photo-1581092795360-fd1ca04f0952?w=1200&q=85",
};
const img = (n: string) => imageCollection[n] || imageCollection["ahu106-rooftop"];
const onErr = (e: React.SyntheticEvent<HTMLImageElement>) => {
  const el = e.currentTarget;
  if (!el.dataset.fb) {
    el.dataset.fb = "1";
    el.src = `https://placehold.co/1200x800/0B2015/C9F25A?text=${encodeURIComponent(el.alt || "Terra")}`;
  }
};

/* ---------- VIDEOS (placeholders: swap for your Bosch / AHU footage, e.g. /videos/ahu-roof.mp4) ---------- */
const videoCollection: Record<string, string> = {
  "hero-loop": "https://video-public.canva.com/VAHbSZeAPn8/v/kx6nx0v2y4.mp4",
  "plant-heat": "https://video-public.canva.com/VAHJe27A7_k/v/pnhkp9rhhy.mp4",
  "evaporation": "https://video-public.canva.com/VAG8ZfDQnEw/v/ls1vc09oy8.mp4",
  "field-trial": "https://video-public.canva.com/VAHAM9e6BHE/v/aju7c0pdby.mp4",
  "walkthrough": "https://video-public.canva.com/VAEk4GwAgzQ/v/3ea675c686.mp4",
};

type MediaItem = { kind: "image" | "video"; n: string; c: string; p?: string };

/* per-chapter media: first item is the wide banner, the rest fill a gallery below the text */
const chapterMedia: Record<string, MediaItem[]> = {
  prologue: [
    { kind: "video", n: "plant-heat", p: "project-snapshots", c: "Plants like this run on cooling, day and night" },
    { kind: "image", n: "project-snapshots", c: "Industrial infrastructure" },
    { kind: "image", n: "compressor-heat-recovery", c: "Mechanical cooling plant" },
  ],
  "chapter-one": [
    { kind: "image", n: "ahu106-rooftop", c: "AHU 106 on the Adugodi roof, Bosch Bengaluru" },
    { kind: "image", n: "lab106-temperature", c: "Lab 106 temperature display" },
    { kind: "image", n: "lab112-temperature", c: "Lab 112 temperature display" },
  ],
  "chapter-two": [
    { kind: "video", n: "evaporation", p: "diagram-schematic", c: "Evaporation: the oldest cooling mechanism" },
    { kind: "image", n: "diagram-schematic", c: "Air path: louvers, filter, fan, indirect pad, direct pad, mist eliminator" },
    { kind: "image", n: "diagram-psychrometric", c: "Psychrometric view of the two stages" },
  ],
  "chapter-three": [
    { kind: "image", n: "ahu119-two-stage", c: "Two-stage AHU 119" },
    { kind: "image", n: "novenco-zerax-fan", c: "Novenco Zerax axial fan" },
    { kind: "image", n: "ahu119-panels", c: "Electrical panels, AHU 119" },
    { kind: "image", n: "diagram-layout", c: "Supply AHU feeds the lab; a matching exhaust AHU removes hot air" },
  ],
  "chapter-four": [
    { kind: "video", n: "field-trial", p: "lab106-temperature", c: "Field trial: logging temperature, humidity and power" },
    { kind: "image", n: "lab106-temperature", c: "Lab 106 display reading 21 °C" },
    { kind: "image", n: "lab112-temperature", c: "Lab 112 display" },
  ],
  "chapter-five": [
    { kind: "image", n: "diagram-psychrometric", c: "Psychrometric plot of fresh, secondary, supply and room air" },
    { kind: "image", n: "ahu119-two-stage", c: "The unit behind the 0.15 kW/TR average" },
    { kind: "image", n: "ahu112-supply-exhaust", c: "Supply and exhaust units side by side" },
  ],
  "chapter-six": [
    { kind: "image", n: "ahu112-supply-exhaust", c: "AHU 112: supply and exhaust units on the roof" },
    { kind: "image", n: "ahu115-supply", c: "AHU 115 supply unit" },
    { kind: "image", n: "ahu115-exhaust", c: "AHU 115 exhaust unit" },
    { kind: "video", n: "walkthrough", p: "ahu106-rooftop", c: "Rooftop walk-through of the retrofit" },
    { kind: "image", n: "novenco-zerax-fan", c: "Novenco Zerax fan" },
    { kind: "image", n: "ahu119-panels", c: "Electrical panels" },
  ],
  "chapter-seven": [
    { kind: "image", n: "about-team", c: "The Terra Ecopreneurs engineering team" },
    { kind: "image", n: "ahu115-exhaust", c: "On site at Adugodi" },
    { kind: "image", n: "ahu119-panels", c: "Commissioning the panels" },
  ],
  "chapter-eight": [
    { kind: "image", n: "project-snapshots", c: "Turnkey retrofits across industrial leaders" },
    { kind: "image", n: "anthem-bio-heat-pump", c: "Anthem Bio: industrial heat pump" },
    { kind: "image", n: "compressor-heat-recovery", c: "Compressor heat recovery" },
    { kind: "image", n: "ahu119-two-stage", c: "Two-stage AHU 119" },
  ],
};

const MediaTile = ({ m, className = "" }: { m: MediaItem; className?: string }) => (
  <figure className={`group relative m-0 overflow-hidden bg-black ${className}`}>
    {m.kind === "video" ? (
      <video
        src={videoCollection[m.n]}
        poster={img(m.p ?? "project-snapshots")}
        controls muted loop playsInline preload="metadata"
        className="absolute inset-0 h-full w-full object-cover"
      />
    ) : (
      <img src={img(m.n)} alt={m.c} loading="lazy" onError={onErr}
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.2s] group-hover:scale-105" />
    )}
    <figcaption className="pointer-events-none absolute bottom-0 left-0 bg-black/75 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-sm">
      {m.kind === "video" ? "▶ " : ""}{m.c}
    </figcaption>
  </figure>
);

/* ---------- HOOKS ---------- */
const reduced = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function useInView<T extends HTMLElement>(threshold = 0.15) {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (reduced() || !("IntersectionObserver" in window)) return setSeen(true);
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setSeen(true), io.disconnect()), { threshold });
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return [ref, seen] as const;
}

const Reveal = ({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) => {
  const [ref, seen] = useInView<HTMLDivElement>(0.12);
  return (
    <div ref={ref} className={`tv-reveal ${seen ? "is-in" : ""} ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
};

/* ---------- TYPOGRAPHY ---------- */
const Big = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
  <h2 className={`tv-big text-[clamp(31px,5.95vw,98px)] ${className}`}>{children}</h2>
);

const ChapterLabel = ({ n, label }: { n: string; label: string }) => (
  <div className="mb-4 flex items-center gap-4">
    <span className="tv-big text-[clamp(40px,6vw,80px)] leading-none" style={{ color: C.lime }}>{n}</span>
    <span className="text-[11px] font-extrabold uppercase tracking-[0.25em]" style={{ color: C.lime }}>{label}</span>
  </div>
);

const goTo = (k: string) => window.dispatchEvent(new CustomEvent("tv-go", { detail: k }));

/* ---------- STORY DATA ---------- */
type Chapter = {
  id: string;
  number: string;
  label: string;
  title: string;
  subtitle?: string;
  paras: (string | React.ReactNode)[];
  dark?: boolean;
  formula?: { title: string; eq: string; defs: string[] };
  table?: { headers: string[]; rows: string[][] };
};

const chapters: Chapter[] = [
  {
    id: "prologue",
    number: "00",
    label: "Prologue",
    title: "the problem we set out to solve.",
    subtitle: "Every day, somewhere in the world, a manufacturing plant hums with activity.",
    paras: [
      "Inside, machines whir, furnaces glow, and test benches simulate the harshest conditions—heat, humidity, vibration, salt spray—to prove that components can survive the real world. But all that work generates enormous heat. And keeping that heat at bay has traditionally meant one thing: compressor-based air conditioning, gulping electricity, burning through operating budgets, and quietly contributing to the very climate problem the world is trying to solve.",
      "The numbers tell a stark story. Heating, ventilation, and air-conditioning (HVAC) systems are becoming one of the predominant consumers of electrical energy worldwide, and their demand is expected to rise further as ambient temperatures climb. The International Energy Agency estimates that space cooling alone accounted for roughly 7% of global electricity consumption and about 1 billion tonnes of CO₂ emissions from electricity use in 2022.",
      "For industrial facilities that require large quantities of fresh air—engine test laboratories, manufacturing floors, once-through-air applications—the challenge is even sharper. Conventional chiller-based AHUs must cool enormous volumes of outside air, often under brutal Indian summers where ambient temperatures soar past 40°C. The energy penalty is staggering.",
      "But what if there was a way to cool air that didn't rely on compressors at all? What if, instead of mechanical refrigeration, we could harness the oldest cooling mechanism known to nature—the evaporation of water?",
      "This is the story of how a team at Terra Ecopreneurs, working with BMS College of Engineering and Bosch Limited, turned that ancient principle into a modern engineering solution. It is a story of thermodynamics, thoughtful design, and measured results. And it begins, as all good engineering stories do, with a very specific problem in a very specific room.",
    ],
  },
  {
    id: "chapter-one",
    number: "01",
    label: "Chapter One",
    title: "the room that needed saving.",
    subtitle: "Lab 1 at the Bosch Adugodi facility in Bengaluru is not an ordinary room.",
    paras: [
      "It is an automotive environmental reliability, safety, and material-characterization laboratory—a place where components are pushed to their limits to prove they can survive the real world. Inside its 20-foot by 33.5-foot footprint, with a 15-foot ceiling, engineers run temperature-humidity chambers that produce controlled cycles of heat, humidity, and condensation for accelerated ageing of electronic modules, sensors, and assemblies. An IP water-spray bench simulates rain, splash, and water ingress to verify enclosure sealing, corrosion resistance, and electrical safety. An explosion-proof environmental chamber tests components that may release flammable vapours, gases, or energy during charging, thermal cycling, or failure conditions. A high-temperature furnace supports heat treatment, curing, and thermal ageing studies.",
      "The equipment load alone is 60 kilowatts. Add occupancy, lighting, and transmission gains through walls and windows, and the total heat load climbs to 289,865 BTU per hour—roughly 24.2 tons of refrigeration. The room demands approximately 16,700 cubic feet per minute of supply air, with a total fresh-air requirement of 22,500 CFM once secondary air is accounted for.",
      "The target: maintain the lab between 23°C and 25°C, even when the Bengaluru sun pushes ambient temperatures to 34–35°C. And the room requires substantial fresh air—not recirculated air, but once-through ventilation to keep the environment clean and safe.",
      "The conventional solution would have been an air-cooled chiller system, with its compressors, refrigerant circuits, condenser fans, and belt-driven centrifugal fans. Such systems typically operate at 0.9 to 1.3 kW per ton of refrigeration—call it 1.1 kW/TR on average. For a 24-TR load, that means roughly 26 kW of connected power, running all day, every day. The energy bills would be substantial. The carbon footprint would be significant. And the maintenance—compressors, belts, refrigerant—would be ongoing.",
      "The team at Terra Ecopreneurs believed there was a better way. They believed in evaporative cooling.",
    ],
    table: {
      headers: ["Parameter", "Unit", "Value"],
      rows: [
        ["Room Area", "Sq.ft", "670"],
        ["Room Volume", "cft", "10,050"],
        ["Equipment Load", "kW", "60"],
        ["Occupancy", "Nos", "10"],
        ["Target Room Temperature", "°C", "23–25"],
        ["Total Heat Load", "BTU/hr", "289,865"],
        ["Ton of Refrigeration", "TR", "24.2"],
        ["Supply Air", "CFM", "16,700"],
        ["Secondary Air (30%)", "CFM", "5,800"],
        ["Total Fresh Air", "CFM", "22,500"],
        ["Water Evaporation (DEC + IDEC)", "Lts/h", "165–170"],
        ["Water Evaporation (DEC + IDEC)", "Lts/day", "1,500–1,600"],
      ],
    },
  },
  {
    id: "chapter-two",
    number: "02",
    label: "Chapter Two",
    title: "the physics of thirst.",
    subtitle: "When water evaporates, it absorbs heat. This is the latent heat of vaporization.",
    paras: [
      "A desert cooler, a swamp cooler, a clay pot in a Rajasthan summer—these all rely on the same physics. But there's a catch. Conventional direct evaporative cooling does two things at once: it lowers the dry-bulb temperature, but it also increases the moisture content of the air. The air gets cooler, but it also gets more humid. For some applications, that's fine. For a precision laboratory where humidity must be controlled, it's a problem.",
      "The solution is a two-stage system. And this is where the engineering gets elegant.",
      "In the first stage—indirect evaporative cooling (IDEC)—the primary air stream is pre-cooled without adding any moisture. Here's how it works: outdoor air passes through one side of a heat exchanger as a secondary airstream. This secondary air is cooled by evaporation as it passes through wetted media, and in doing so, it cools the surfaces of the heat exchanger. On the other side of those surfaces, the primary airstream is sensibly cooled—its temperature drops, but no moisture is added. The enthalpy of the primary air decreases. The leaving dry-bulb temperature of the primary air must always be above the entering wet-bulb temperature of the secondary airstream—that's the thermodynamic limit—but the primary air emerges cooler and no damper than it entered.",
      "In the second stage—direct evaporative cooling (DEC)—the now pre-cooled primary air is drawn through porous wetted pads. As it passes, some of the water evaporates, absorbing sensible heat from the air and lowering its dry-bulb temperature further. The heat and mass transfer between air and water is adiabatic—no sensible cooling occurs externally—but the air's dry-bulb temperature drops while its wet-bulb temperature stays constant. The air approaches saturation.",
      "Together, these two stages can lower the supply air dry-bulb temperature by 10°F (5.5°C) or more below the secondary air wet-bulb temperature. And they do it with a fraction of the electrical energy required by a compressor.",
      "This was the principle the Terra Ecopreneurs team set out to implement at industrial scale.",
    ],
    dark: true,
    formula: {
      title: "Wet-Bulb Depression Efficiency (IDEC)",
      eq: "WBDE = 100 × (t₁ − t₂) / (t₁ − t′ₛ)",
      defs: [
        "t₁ = DBT of entering primary air (°C)",
        "t₂ = DBT of leaving primary air (°C)",
        "t′ₛ = WBT of entering secondary air (°C)",
      ],
    },
  },
  {
    id: "chapter-three",
    number: "03",
    label: "Chapter Three",
    title: "designing the machine.",
    subtitle: "The design process began with heat-load estimation.",
    paras: [
      "Using ISHRAE E-20 and Carrier HAP software, the team calculated that the lab required approximately 24 TR of cooling with an airflow requirement of about 12,200 CFM. But considering system safety and design margins, they selected an AHU with approximately 26 TR of cooling capacity and a higher supply-air quantity of 16,700 CFM. The total fresh air requirement—including secondary air—came to 22,500 CFM. Water evaporation for both the DEC and IDEC stages was estimated at 165–170 liters per hour, or roughly 1,500–1,600 liters per day under design conditions.",
      "The AHU they designed is a study in integrated engineering. Air enters through inlet louvers and passes through a pre-filter section before reaching the axial fan section. The fan is a high-efficiency EC Plus axial fan—a direct-drive, permanent-magnet motor design that eliminates the mechanical transmission losses of belts and pulleys. Variable-frequency drive (VFD) control allows precise airflow modulation, matching fan speed to actual demand rather than running at constant full speed.",
      "After the fan, the air passes through the indirect evaporative cooling pad, where it is sensibly cooled without moisture addition. Then it moves through the direct evaporative cooling pad, where further cooling occurs through controlled evaporation. A mist eliminator captures any entrained water droplets before the processed supply air is delivered to the lab. Secondary hot moist air is exhausted separately.",
      "Water circulation is handled by a dual-pump arrangement—one duty pump and one standby—ensuring system availability even during maintenance. The water distribution piping and spraying arrangement are designed to distribute water uniformly across the evaporative cooling media. Uniform wetting is critical: dry sections would reduce heat and mass transfer performance. A UV-C water treatment system controls biological growth—bacteria, fungi, algae—that could otherwise clog the media, cause biofouling, and deteriorate thermal performance.",
      "The entire system is coordinated by a PLC-based automatic control system. It takes inputs from ambient air, room air, IDEC-after air, DEC-after air, and supply air. It analyzes the data and issues instructions to the IDEC/DEC pumps and the VFD. If the supply air temperature falls below 15°C, or water level exceeds set limits, the circulation pump shuts off automatically. The control system reduces dependence on manual intervention and continuously optimizes fan speed and water circulation according to operating requirements.",
    ],
    table: {
      headers: ["Component", "Function"],
      rows: [
        ["Inlet Louvers", "Protect against rain and debris"],
        ["Pre-Filter Section", "Capture particulates before cooling"],
        ["EC Plus Axial Fan", "High-efficiency direct-drive airflow"],
        ["IDEC Pad", "Sensible pre-cooling, no moisture added"],
        ["DEC Pad", "Adiabatic cooling, approaches saturation"],
        ["Mist Eliminator", "Capture entrained water droplets"],
        ["Dual Pumps", "Duty + standby water circulation"],
        ["UV-C System", "Biological growth control"],
        ["PLC Controller", "Automatic coordination of pumps and VFD"],
        ["VFD", "Precise fan speed modulation"],
      ],
    },
  },
  {
    id: "chapter-four",
    number: "04",
    label: "Chapter Four",
    title: "the trials.",
    subtitle: "Installation complete, the team embarked on a series of field trials.",
    paras: [
      "They monitored everything: fresh-air temperature and relative humidity, secondary-air conditions, supply-air conditions, room temperature and humidity, airflow, fan power, pump power, and overall system power. The trials were conducted under varying ambient conditions throughout the day, capturing the system's performance across the full range of Bengaluru's summer.",
      "The data told a compelling story. Across the entire trial period, total electrical power remained in a narrow range of approximately 2.55–3.06 kW. Calculated cooling capacity varied between approximately 12.12 and 23.32 TR—a variation expected because evaporative cooling performance depends on ambient psychrometric conditions, particularly the available wet-bulb depression. The resulting instantaneous specific energy performance ranged from approximately 0.11 to 0.22 kW/TR. The average was approximately 0.15 kW/TR.",
      "The room temperature remained within the desired 23–25°C range even when ambient temperatures reached 34–35°C. The system was working.",
    ],
    dark: true,
    table: {
      headers: ["Time", "FA Temp", "FA RH", "SA Temp", "Room Temp", "TR", "Total Power", "Eff"],
      rows: [
        ["11:00", "30.0°C", "39%", "17.6°C", "19.9°C", "21.41", "2.63 kW", "0.12"],
        ["12:00", "31.3°C", "36.8%", "18.6°C", "22.2°C", "23.17", "3.06 kW", "0.13"],
        ["13:00", "31.8°C", "27.7%", "18.2°C", "21.3°C", "12.12", "2.63 kW", "0.22"],
        ["14:30", "32.0°C", "29.8%", "18.2°C", "22.1°C", "16.39", "2.63 kW", "0.16"],
        ["16:00", "32.0°C", "32.8%", "17.8°C", "23.2°C", "23.32", "2.55 kW", "0.11"],
        ["17:00", "30.2°C", "33.2%", "17.8°C", "23.0°C", "14.10", "2.55 kW", "0.18"],
      ],
    },
  },
  {
    id: "chapter-five",
    number: "05",
    label: "Chapter Five",
    title: "the numbers that matter.",
    subtitle: "A conventional air-cooled chiller system typically operates at 0.9–1.3 kW/TR.",
    paras: [
      "The two-stage evaporative cooling system achieved an average of 0.15 kW/TR. That's approximately 86% energy savings. Daily energy consumption: approximately 27 kWh. For a system delivering 16–25 TR of cooling across a full operating day, that's remarkable. The conventional chiller would have consumed roughly 190 kWh per day for the same cooling output.",
      "The water consumption is the trade-off. The system requires approximately 165–170 liters per hour of evaporation under design conditions—roughly 1,500–1,600 liters per day. But water is a renewable resource, and the system includes provisions for water quality management.",
      "The design specifies TDS below 200 ppm, pH between 7.0 and 8.5, hardness of 50–150 mg/L, electrical conductivity of 100–200 μS/cm, no algae, ammonia below 2 mg/L, chloride below 150 ppm, and turbidity below 5 NTU. There is no automatic bleed-off arrangement; instead, the plant maintenance team monitors water quality and drains the water accordingly. The recommendation is to complete a bleed-off of around 300 liters once every 15 days.",
      "The psychrometric analysis confirms the thermodynamic story. The measured dry-bulb temperature and relative humidity values were plotted on a psychrometric chart for ambient fresh air, supply air, room air, and secondary exhaust air. The plot shows the indirect stage pre-cooling the air without moisture addition, followed by the direct stage cooling further along the constant wet-bulb line. The process is exactly as thermodynamics predicts.",
    ],
    formula: {
      title: "Direct Saturation Efficiency (DEC)",
      eq: "εₑ = 100 × (t₁ − t₂) / (t₁ − t′ₛ)",
      defs: [
        "εₑ = direct evaporative cooling efficiency (%)",
        "t₁ = DBT of entering air (°C)",
        "t₂ = DBT of leaving air (°C)",
        "t′ₛ = thermodynamic WBT of entering air (°C)",
      ],
    },
  },
  {
    id: "chapter-six",
    number: "06",
    label: "Chapter Six",
    title: "beyond the lab.",
    subtitle: "The same principles apply wherever high fresh-air quantities are required.",
    paras: [
      "As per BEE/ECBC or NBC climate classification, two-stage evaporative cooling performs well in moderate climates like Bengaluru, hot-dry climates like Jaipur, and composite climates like Delhi. It is far less effective in coastal warm-humid zones—Mumbai, Chennai, Kolkata—where the ambient wet-bulb temperature is already high and the available wet-bulb depression is limited.",
      "The Bosch project was a turnkey retrofit: four supply AHUs (three at 15,000 CFM and one at 33,500 CFM) and four exhaust AHUs (three at 15,000 CFM and one at 41,000 CFM). The supply AHUs were manufactured by DRI; the exhaust AHUs by Terraeco. The supply fans were Novenco Zerax fans—six standard and three ATEX-rated for explosion-proof applications. The scope included duct work modification and electrical panels. The achievement: established 21°C from 40°C in the test-bench lab.",
      "The photographs tell their own story. AHU 106, 112, and 115 sit on the Adugodi rooftop, their louvered intake faces angled toward the Bengaluru sky. The supply and exhaust units stand side by side, connected by ductwork that snakes across the roof. Inside the lab, a digital display reads 21.0°C while the whiteboard behind it records the day's measurements: 'Fresh Air (System) – 31.1°C,' 'After IDEC – 26.7°C,' 'After DEC – 21.0°C,' 'Room Temperature – 21.0°C.' The numbers are written in dry-erase marker, but they represent real, measured, verified performance.",
    ],
    table: {
      headers: ["System", "Quantity", "Capacity"],
      rows: [
        ["Supply AHU (DRI)", "3 Nos", "15,000 CFM"],
        ["Supply AHU (DRI)", "1 No", "33,500 CFM"],
        ["Exhaust AHU (Terraeco)", "3 Nos", "15,000 CFM"],
        ["Exhaust AHU (Terraeco)", "1 No", "41,000 CFM"],
        ["Novenco Zerax Fans", "6 Standard", "—"],
        ["Novenco Zerax Fans", "3 ATEX", "—"],
      ],
    },
  },
  {
    id: "chapter-seven",
    number: "07",
    label: "Chapter Seven",
    title: "the team behind the cooling.",
    subtitle: "This story is not just about thermodynamics and equipment.",
    paras: [
      "It is about people who believed that engineering could be a force for sustainability.",
      "Rajendra Sagar is a specialist practitioner in Energy & Environment, Energy Efficiency, Sustainability, and Industry 4.0, with over 20 years of professional experience spanning consulting, sales and business development, technology solutions, and project management. He is the Director of Terra Ecopreneurs LLP, an organization focused on developing and implementing innovative solutions in energy efficiency, sustainability, and smart agriculture. Rajendra holds a Bachelor of Engineering in Mechanical Engineering from Jawaharlal National College of Engineering (JNNC), Kuvempu University, India, and is a Certified Energy Auditor accredited by the Bureau of Energy Efficiency (BEE), Government of India.",
      "Prior to establishing Terra Ecopreneurs, he worked as a Regional Sales Manager at Bosch Limited, where he was responsible for developing and disseminating advanced energy-efficiency, HVAC, and digital solutions across industrial and commercial sectors. His experience at Bosch gave him extensive exposure to industrial energy systems, technology adoption, customer engagement, solution development, and business development.",
      "Shyam V Nambiar, Tom Joby, and Dr. Sudarshan B from the Department of Mechanical Engineering at BMS College of Engineering, Bengaluru, brought academic rigor and research discipline to the project. Their involvement ensured that the design was grounded in sound thermodynamic principles and that the performance analysis was rigorous and defensible.",
      "And behind them, the team at Terra Ecopreneurs—engineers, technicians, project managers—who turned drawings into ductwork, calculations into commissioned systems, and promises into measured results.",
    ],
    dark: true,
  },
  {
    id: "chapter-eight",
    number: "08",
    label: "Chapter Eight",
    title: "what comes next.",
    subtitle: "The Bosch Adugodi project is a proof point.",
    paras: [
      "It demonstrates that two-stage evaporative cooling can provide a viable low-energy cooling solution for industrial laboratories and other once-through-air applications where the required indoor conditions fall within the operating capability of evaporative cooling technology.",
      "But the story is far from over. Terra Ecopreneurs is already applying these principles across other sectors. The company's portfolio includes multi-effect evaporative cooling for AHUs and ECUs, EC/EC Plus fan retrofits, heat pumps for hot water up to 90°C, air-compressor heat recovery, waste heat recovery from boilers, furnaces, test beds, and DG exhaust, IBMS with AI platforms and Industry 4.0 automation, solar and wind solutions, and energy audits aligned with ISO 50001 and carbon footprint studies.",
      "The clients include Bosch, UTC, SRF, BidP, JaP, Biocon, and Anthem Bio—industrial leaders who understand that energy efficiency is not just an environmental imperative but an economic one. The technologies deliver measurable savings: 40–50% for multi-effect evaporative cooling, 40–70% for EC/EC Plus fans, 40–60% for heat pumps, 80–90% for air-compressor heat recovery, 60–80% for waste heat recovery. Payback periods range from 1.5 to 3.5 years.",
      "The company was founded in 2024 by Rajendra Sagar and Ashwin Kumar, with Tier-1 contractor partners. Their philosophy is technology-neutral: they choose what saves the most at each site, deliver it turnkey, and stand behind savings they measure. They don't leave until it's right.",
    ],
    table: {
      headers: ["Technology", "Energy Savings", "Payback"],
      rows: [
        ["Multi-effect evaporative cooling", "40–50%", "1.5–2.5 yrs"],
        ["EC / EC Plus fans", "40–70%", "1.5–2 yrs"],
        ["Heat pumps", "40–60%", "1.5–2 yrs"],
        ["Air-compressor heat recovery", "80–90%", "2.5–3.5 yrs"],
        ["Waste heat recovery", "60–80%", "2.5–3.5 yrs"],
      ],
    },
  },
];

const heroStats = [
  ["40 → 21 °C", "Lab temperature achieved"],
  ["0.15 kW/TR", "Measured average"],
  ["~86%", "Lower cooling energy"],
  ["8 AHUs", "Retrofitted, turnkey"],
];

/* ---------- TABLE ---------- */
const DataTable = ({ headers, rows, dark }: { headers: string[]; rows: string[][]; dark?: boolean }) => (
  <div className="mt-8 overflow-x-auto">
    <table className="w-full min-w-[500px] border-collapse text-sm">
      <thead>
        <tr className={`border-b-2 text-left text-[11px] font-extrabold uppercase tracking-wider ${dark ? "border-white/20 text-white/60" : "border-[#0B2015]/20 text-[#0B2015]/60"}`}>
          {headers.map((h) => <th key={h} className="px-3 py-3">{h}</th>)}
        </tr>
      </thead>
      <tbody>
        {rows.map((r, i) => (
          <tr key={i} className={`border-b text-sm ${dark ? "border-white/10 text-white/85" : "border-[#0B2015]/10 text-[#0B2015]/90"}`}>
            {r.map((c, j) => <td key={j} className={`px-3 py-3 ${j === 0 ? "font-semibold" : ""}`}>{c}</td>)}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

/* ---------- FORMULA ---------- */
const FormulaCard = ({ title, eq, defs, dark }: { title: string; eq: string; defs: string[]; dark?: boolean }) => (
  <div className={`my-8 border-l-4 p-6 ${dark ? "bg-white/5" : "bg-[#12301F]/5"}`} style={{ borderColor: C.lime }}>
    <p className="mb-3 text-[11px] font-extrabold uppercase tracking-wider" style={{ color: dark ? C.lime : C.forest }}>{title}</p>
    <p className={`mb-4 font-mono text-[clamp(16px,2vw,22px)] font-bold ${dark ? "text-white" : "text-[#0B2015]"}`}>{eq}</p>
    <ul className={`space-y-1 text-xs ${dark ? "text-white/70" : "text-[#0B2015]/70"}`}>
      {defs.map((d) => <li key={d}>• {d}</li>)}
    </ul>
  </div>
);

/* ---------- CHAPTER (one full panel) ---------- */
const ChapterSection = ({ chapter }: { chapter: Chapter }) => {
  const dark = chapter.dark;
  return (
    <section
      id={chapter.id}
      className="relative min-h-[100dvh] px-[clamp(24px,10vw,150px)] pb-32 pt-24 md:pt-32"
      style={{ background: dark ? C.deep : C.mist, color: dark ? "#fff" : C.deep }}
    >
      <Reveal>
        <ChapterLabel n={chapter.number} label={chapter.label} />
        <Big className="max-w-4xl">{chapter.title}</Big>
        {chapter.subtitle && (
          <p className={`mt-6 max-w-2xl text-base font-medium leading-relaxed ${dark ? "text-white/80" : "text-[#0B2015]/80"}`}>{chapter.subtitle}</p>
        )}
      </Reveal>

      {chapterMedia[chapter.id]?.[0] && (
        <Reveal delay={80} className="mt-12">
          <MediaTile m={chapterMedia[chapter.id][0]} className="h-[260px] md:h-[420px]" />
        </Reveal>
      )}

      <div className="mt-12 grid gap-10 lg:grid-cols-[1.4fr_1fr]">
        <div className="space-y-6">
          {chapter.paras.map((p, i) => (
            <Reveal key={i} delay={i * 40}>
              <p className={`text-[15px] leading-[1.85] md:text-base ${dark ? "text-white/85" : "text-[#0B2015]/85"}`}>{p}</p>
            </Reveal>
          ))}
          {chapter.formula && (
            <Reveal delay={120}><FormulaCard {...chapter.formula} dark={dark} /></Reveal>
          )}
        </div>

        <aside className="space-y-6">
          {chapter.table && (
            <Reveal delay={100}>
              <div className={`p-6 md:p-8 ${dark ? "bg-[#12301F]" : "bg-white"}`} style={{ borderTop: `4px solid ${C.lime}` }}>
                <p className="mb-1 text-[11px] font-extrabold uppercase tracking-wider" style={{ color: dark ? C.lime : C.forest }}>Data</p>
                <h3 className={`tv-big mb-2 text-2xl ${dark ? "text-white" : "text-[#0B2015]"}`}>at a glance.</h3>
                <DataTable headers={chapter.table.headers} rows={chapter.table.rows} dark={dark} />
              </div>
            </Reveal>
          )}
        </aside>
      </div>

      {(chapterMedia[chapter.id]?.length ?? 0) > 1 && (
        <div className="mt-16 grid grid-cols-2 gap-2 md:grid-cols-3">
          {chapterMedia[chapter.id].slice(1).map((m, k) => (
            <Reveal key={m.n + k} delay={(k % 3) * 90}>
              <MediaTile m={m} className="h-44 md:h-60" />
            </Reveal>
          ))}
        </div>
      )}
    </section>
  );
};

/* ---------- EPILOGUE / CONTACT ---------- */
const Epilogue = () => (
  <section id="epilogue" className="relative min-h-[100dvh] overflow-hidden px-[clamp(24px,10vw,150px)] pb-32 pt-28 text-white" style={{ background: C.dark }}>
    <img src={img("project-snapshots")} alt="" onError={onErr} loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-20" />
    <Reveal className="relative">
      <ChapterLabel n="09" label="Epilogue" />
      <Big className="max-w-4xl">cooling a<br />greener future.</Big>
    </Reveal>
    <div className="relative mt-12 grid gap-12 lg:grid-cols-[1.3fr_1fr]">
      <div className="space-y-6">
        {[
          "The story of the two-stage evaporative cooling AHU at Bosch Adugodi is, in one sense, a story about a machine. It is a story about inlet louvers, pre-filters, axial fans, indirect evaporative cooling pads, direct evaporative cooling pads, mist eliminators, submersible pumps, UV-C water treatment systems, PLC controls, VFDs, and ductwork. It is a story about wet-bulb depression efficiency, direct saturation efficiency, psychrometric charts, and specific energy performance.",
          "But in a larger sense, it is a story about a choice. A choice to ask whether the conventional way—the compressor, the refrigerant, the chiller—is really the only way. A choice to explore an alternative that has been available all along, hidden in the physics of evaporation. A choice to measure, verify, and prove that the alternative works.",
          "The results are clear: 23–25°C room temperature maintained with 34–35°C ambient. 16–25 TR cooling capacity. 0.15 kW/TR average specific energy performance. 27 kWh per day. 86% energy savings compared to conventional air-cooled chillers.",
          "Those numbers matter. They matter to the plant manager who sees the electricity bill drop. They matter to the sustainability officer who reports the carbon reduction. They matter to the engineers who designed the system and the technicians who installed it. And they matter to the planet, which needs every tonne of CO₂ avoided.",
          "The technology has limitations. It works best in moderate, hot-dry, and composite climates. It requires water. It requires maintenance. It is not a universal solution. But where it fits, it fits beautifully.",
        ].map((p, i) => (
          <Reveal key={i} delay={i * 50}>
            <p className="text-[15px] leading-[1.85] text-white/85">{p}</p>
          </Reveal>
        ))}
        <Reveal delay={300}>
          <p className="tv-big mt-4 text-[clamp(22px,3.2vw,42px)]" style={{ color: C.lime }}>
            from 40° to 21°.<br />from conventional to sustainable.
          </p>
        </Reveal>
      </div>

      <Reveal delay={200}>
        <div className="h-full border-t-4 bg-white/[0.04] p-8 backdrop-blur-sm" style={{ borderColor: C.lime }}>
          <p className="mb-2 text-[11px] font-extrabold uppercase tracking-[0.25em]" style={{ color: C.lime }}>Contact</p>
          <h3 className="tv-big mb-6 text-3xl">let's build something that matters.</h3>
          <address className="not-italic text-sm leading-relaxed text-white/75">
            <strong className="text-white">Terra Ecopreneurs LLP</strong><br />
            #117 KPSC Layout, Jnanabharathi 2nd Stage,<br />
            Nagadevanahalli, Bangalore 560056
          </address>
          <div className="mt-6 space-y-2 text-sm">
            <a href="tel:+919900108813" className="block text-white/85 hover:text-white">+91-9900108813</a>
            <a href="tel:+919739200525" className="block text-white/85 hover:text-white">+91-9739200525</a>
            <a href="mailto:Rajendra@TerraECO.in" className="block text-white/85 hover:text-white">Rajendra@TerraECO.in</a>
            <a href="mailto:Ashwin@TerraECO.in" className="block text-white/85 hover:text-white">Ashwin@TerraECO.in</a>
            <a href="mailto:Connect@TerraECO.in" className="block text-white/85 hover:text-white">Connect@TerraECO.in</a>
          </div>
          <div className="mt-8 flex flex-wrap gap-3 text-[12px] font-extrabold">
            <a href="mailto:Connect@TerraECO.in" className="px-5 py-3 text-[#0B2015]" style={{ background: C.lime }}>EMAIL US</a>
            <a href="tel:+919900108813" className="border border-white/40 px-5 py-3 transition hover:bg-white hover:text-[#0B2015]">CALL NOW</a>
          </div>
        </div>
      </Reveal>
    </div>
  </section>
);

/* every chapter lives inside the slider and is revealed one by one (order must match ORDER below) */
const PANELS: { key: string; label: string; render: () => React.ReactNode }[] = [
  ...chapters.map((c) => ({
    key: c.id,
    label: `${c.number} · ${c.label}`,
    render: () => <ChapterSection chapter={c} />,
  })),
  { key: "epilogue", label: "Epilogue", render: () => <Epilogue /> },
];

const ORDER = ["hero", ...PANELS.map((p) => p.key)];
const pad = (n: number) => String(n).padStart(2, "0");

/* ============================ SLIDER ============================ */
function HeroSlider({ ready }: { ready: boolean }) {
  const N = 1 + PANELS.length;
  const [i, setI] = useState(0);
  const [visited, setVisited] = useState<number[]>([0]);
  const idx = useRef(0);
  const lock = useRef(false);
  const lastMove = useRef(0);
  const heroRef = useRef<HTMLElement>(null);
  const scrollers = useRef<(HTMLDivElement | null)[]>([]);

  /* autoplay state */
  const [auto, setAuto] = useState(true);
  const pausedUntil = useRef(0);

  const go = useCallback((n: number) => {
    if (lock.current || n === idx.current || n < 0 || n >= N) return;
    lock.current = true;
    const from = idx.current;
    idx.current = n;
    setI(n);
    setVisited((v) => (v.includes(n) ? v : [...v, n]));
    const el = scrollers.current[n];
    if (el) {
      el.scrollTop = n > from ? 0 : el.scrollHeight;
      el.focus({ preventScroll: true });
    } else {
      (document.activeElement as HTMLElement | null)?.blur?.();
    }
    window.setTimeout(() => (lock.current = false), 1400);
  }, [N]);

  useEffect(() => {
    const el = heroRef.current;
    if (!el || !ready) return;
    const cur = () => scrollers.current[idx.current] ?? null;
    const atEnd = (s: HTMLElement | null) => !s || s.scrollTop + s.clientHeight >= s.scrollHeight - 3;
    const atStart = (s: HTMLElement | null) => !s || s.scrollTop <= 0;

    // A chapter scrolls inside itself first; only at its top or bottom edge does the wheel move to the next one.
    const wheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) < 4) return;
      const s = cur();
      const settled = performance.now() - lastMove.current > 400;
      if (e.deltaY > 0 && idx.current < N - 1 && atEnd(s)) { e.preventDefault(); if (settled) go(idx.current + 1); }
      else if (e.deltaY < 0 && idx.current > 0 && atStart(s)) { e.preventDefault(); if (settled) go(idx.current - 1); }
    };
    const onScroll = () => { lastMove.current = performance.now(); };

    let y0 = 0, startEnd = false, startStart = false;
    const ts = (e: TouchEvent) => { y0 = e.touches[0].clientY; const s = cur(); startEnd = atEnd(s); startStart = atStart(s); };
    const te = (e: TouchEvent) => {
      const d = y0 - e.changedTouches[0].clientY;
      const s = cur();
      if (d > 50 && startEnd && atEnd(s)) go(idx.current + 1);
      if (d < -50 && startStart && atStart(s)) go(idx.current - 1);
    };
    const key = (e: KeyboardEvent) => {
      const s = cur();
      const settled = performance.now() - lastMove.current > 400;
      if (["ArrowDown", "PageDown"].includes(e.key) && atEnd(s) && settled) { e.preventDefault(); go(idx.current + 1); }
      else if (["ArrowUp", "PageUp"].includes(e.key) && atStart(s) && settled) { e.preventDefault(); go(idx.current - 1); }
      else if (!s && e.key === "ArrowRight") go(idx.current + 1);
      else if (!s && e.key === "ArrowLeft") go(idx.current - 1);
    };
    const jump = (e: Event) => { const k = ORDER.indexOf((e as CustomEvent<string>).detail); if (k >= 0) go(k); };

    el.addEventListener("wheel", wheel, { passive: false });
    el.addEventListener("scroll", onScroll, true);
    el.addEventListener("touchstart", ts, { passive: true });
    el.addEventListener("touchend", te, { passive: true });
    window.addEventListener("keydown", key);
    window.addEventListener("tv-go", jump);
    return () => {
      el.removeEventListener("wheel", wheel);
      el.removeEventListener("scroll", onScroll, true);
      el.removeEventListener("touchstart", ts);
      el.removeEventListener("touchend", te);
      window.removeEventListener("keydown", key);
      window.removeEventListener("tv-go", jump);
    };
  }, [go, N, ready]);

  /* AUTOPLAY: hold on each slide, slowly scroll tall chapters, then advance.
     Pauses for 6s after any user interaction; disabled for prefers-reduced-motion. */
  useEffect(() => {
    if (!ready || !auto || reduced()) return;
    const el = heroRef.current;
    const pause = () => { pausedUntil.current = performance.now() + 6000; };
    const evts = ["wheel", "touchstart", "pointerdown", "keydown"] as const;
    evts.forEach((ev) => (ev === "keydown" ? window : el)?.addEventListener(ev, pause, { passive: true }));

    let raf = 0, last = performance.now();
    let lastIdx = -1, pos = 0, holdUntil = 0, endSet = false;

    const tick = (t: number) => {
      const dt = Math.min(64, t - last); last = t;
      if (!lock.current && t > pausedUntil.current) {
        const n = idx.current;
        const s = scrollers.current[n] ?? null;
        if (n !== lastIdx) {            // new slide: hold first, then start moving
          lastIdx = n; endSet = false;
          pos = s ? s.scrollTop : 0;
          holdUntil = t + (s ? 2500 : 6000);
        }
        if (t >= holdUntil) {
          const atEnd = !s || s.scrollTop + s.clientHeight >= s.scrollHeight - 3;
          if (!atEnd && s) {            // gentle reading-speed scroll (~45 px/s)
            if (Math.abs(s.scrollTop - pos) > 2) pos = s.scrollTop; // resync after manual scroll
            pos += dt * 0.045;
            s.scrollTop = pos;
          } else if (!endSet) {         // reached the bottom: pause briefly
            endSet = true; holdUntil = t + 2500;
          } else if (n < N - 1) {
            go(n + 1);
          }
        }
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      evts.forEach((ev) => (ev === "keydown" ? window : el)?.removeEventListener(ev, pause));
    };
  }, [ready, auto, N, go]);

  const labels = ["A Terra Ecopreneurs story", ...PANELS.map((p) => p.label)];
  const slideState = (k: number) => (k === i && ready ? "s-on" : k < i ? "s-before" : "s-after");

  return (
    <section id="top" ref={heroRef} className="relative h-[100dvh] w-full overflow-hidden bg-black text-white">
      {/* opening slide */}
      <div className={`tv-s ${slideState(0)}`} aria-hidden={i !== 0}>
        <div className="tv-layer tv-bg" style={{ background: C.deep }}>
          <video
            src={videoCollection["hero-loop"]} poster={img("ahu106-rooftop")}
            autoPlay muted loop playsInline preload="auto"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0" style={{ background: "linear-gradient(100deg,rgba(11,32,21,.88),rgba(11,32,21,.35) 60%,rgba(11,32,21,.6))" }} />
          <div className="absolute inset-0" style={{ background: "radial-gradient(circle at 20% 20%, rgba(201,242,90,0.18), transparent 45%), radial-gradient(circle at 80% 80%, rgba(18,48,31,0.9), transparent 55%)" }} />
          <div className="absolute inset-0 opacity-[0.05]" style={{ backgroundImage: "linear-gradient(rgba(255,255,255,.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.6) 1px, transparent 1px)", backgroundSize: "64px 64px" }} />
        </div>
        <h1 className="tv-title tv-big absolute left-[clamp(24px,10vw,150px)] top-[42%] z-10 text-[clamp(36px,7.35vw,119px)]">
          the story of<br />cooling a<br /><span style={{ color: C.lime }}>greener future.</span>
        </h1>
        <div className="tv-copy absolute bottom-[14vh] left-6 right-6 z-10 text-[13px] leading-relaxed md:bottom-auto md:left-auto md:right-[clamp(24px,8vw,130px)] md:top-[42%] md:w-[min(300px,30vw)] md:-translate-y-1/2">
          <span className="mb-2 block text-xs font-medium opacity-70">A Terra Ecopreneurs story</span>
          From a 40 °C test-bench lab in Bengaluru to 21 °C without a compressor: the design, implementation and measured performance of a two-stage evaporative cooling AHU.
          <button onClick={() => goTo("prologue")} className="mt-4 block w-fit border-b-2 border-current pb-0.5 text-xs font-extrabold">READ THE STORY</button>
        </div>
        <div className="tv-copy absolute inset-x-[clamp(24px,10vw,150px)] bottom-[11vh] z-10 hidden grid-cols-4 gap-3 md:grid">
          {heroStats.map(([v, l]) => (
            <div key={v} className="border border-white/15 bg-white/[0.03] p-4 backdrop-blur-sm">
              <div className="tv-big text-[clamp(18px,2vw,28px)]" style={{ color: C.lime }}>{v}</div>
              <div className="mt-1.5 text-[11px] leading-snug text-white/60">{l}</div>
            </div>
          ))}
        </div>
        <div className="tv-dim" />
      </div>

      {/* chapters, each arriving as its own layer; tall ones scroll inside */}
      {PANELS.map((p, m) => {
        const k = 1 + m;
        return (
          <div key={p.key} className={`tv-s ${slideState(k)}`} aria-hidden={k !== i}>
            <div ref={(el) => { scrollers.current[k] = el; }} tabIndex={-1} aria-label={p.label}
              className="tv-pan tv-hide absolute inset-0 overflow-y-auto overscroll-contain bg-black outline-none">
              {visited.includes(k) && p.render()}
            </div>
            <div className="tv-dim" />
          </div>
        );
      })}

      {/* chrome: counter, chapter name, autoplay toggle, contact, dots */}
      <div className="pointer-events-none absolute bottom-6 left-7 right-7 z-20 flex items-center justify-between text-[11px] font-extrabold tracking-wider mix-blend-difference">
        <div className="flex items-center gap-6">
          <span className="font-medium tabular-nums">{pad(i + 1)} / {pad(N)}</span>
          <span className="hidden font-medium opacity-80 sm:inline">{labels[i]}</span>
        </div>
        <div className="pointer-events-auto flex items-center gap-6">
          <button onClick={() => setAuto((a) => !a)}>{auto ? "PAUSE" : "AUTOPLAY"}</button>
          <button onClick={() => goTo("epilogue")}>CONTACT</button>
        </div>
      </div>
      <div className="absolute right-7 top-1/2 z-20 hidden -translate-y-1/2 flex-col gap-2.5 mix-blend-difference md:flex">
        {labels.map((l, k) => (
          <button key={l} aria-label={l} title={l} onClick={() => go(k)}
            className={`h-1.5 w-1.5 rounded-full bg-white transition ${k === i ? "scale-150 opacity-100" : "opacity-40"}`} />
        ))}
      </div>
    </section>
  );
}

/* ============================ OPENING REVEAL ============================ */
/** Black-to-green curtain: the room cools from 40° to 21°, then the curtain lifts. */
const Intro = ({ onReveal }: { onReveal: () => void }) => {
  const [n, setN] = useState(40);
  const [out, setOut] = useState(false);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const body = document.body;
    const unlock = () => { body.style.overflow = ""; };
    if (reduced()) { onReveal(); setGone(true); return; }
    body.style.overflow = "hidden";
    let raf = 0;
    let t1 = 0;
    const t0 = performance.now();
    const run = (t: number) => {
      const k = Math.min(1, (t - t0) / 2600);
      setN(Math.round(40 - 19 * (1 - Math.pow(1 - k, 2))));
      if (k < 1) raf = requestAnimationFrame(run);
      else {
        setOut(true);
        onReveal();
        t1 = window.setTimeout(() => { setGone(true); unlock(); }, 1500);
      }
    };
    raf = requestAnimationFrame(run);
    return () => { cancelAnimationFrame(raf); window.clearTimeout(t1); unlock(); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (gone) return null;
  const t = (40 - n) / 19;
  const mix = (a: number[], b: number[]) => `rgb(${a.map((x, i) => Math.round(x + (b[i] - x) * t)).join(",")})`;
  return (
    <div role="status" aria-label="Loading Terra Ecopreneurs"
      className="tv-intro fixed inset-0 z-[100] flex flex-col justify-between p-7 text-white"
      style={{ background: mix([58, 26, 16], [11, 32, 21]), clipPath: out ? "inset(0 0 100% 0)" : "inset(0)" }}>
      <div className="flex items-center gap-4">
        <span className="flex h-9 w-9 items-center justify-center rounded-full text-[11px] font-extrabold text-[#0B2015]" style={{ background: C.lime }}>TE</span>
        <span className="text-[11px] font-extrabold tracking-wider">TERRA ECOPRENEURS</span>
      </div>
      <div>
        <div className="tv-big text-[clamp(84px,22.4vw,322px)]" style={{ color: out ? "#fff" : C.lime }}>{n}°</div>
        <p className="mt-4 text-xs font-medium opacity-80">Cooling a greener future</p>
      </div>
      <div className="h-[3px] w-full bg-white/20"><div className="h-full origin-left" style={{ background: C.lime, transform: `scaleX(${t})` }} /></div>
    </div>
  );
};

/* ============================ PAGE ============================ */
export default function TerraEcoStory() {
  const [ready, setReady] = useState(false);
  return (
    <div className="h-[100dvh] overflow-hidden bg-black antialiased" style={{ fontFamily: "'Inter', system-ui, sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');
        a:focus-visible, button:focus-visible { outline: 2px solid ${C.lime}; outline-offset: 4px; }

        .tv-big { font-weight: 800; line-height: .86; letter-spacing: -.055em; text-transform: lowercase; margin: 0; }

        /* layered split slider: new layer wipes up, old layer shrinks away, a dark veil covers both while they swap */
        .tv-s { position: absolute; inset: 0; background: #000; z-index: 1;
          clip-path: inset(100% 0 0 0);
          transition: clip-path 1.3s cubic-bezier(.77,0,.18,1); }
        .tv-s.s-on     { clip-path: inset(0); z-index: 3; }
        .tv-s.s-before { clip-path: inset(0 0 100% 0); }
        .tv-s.s-after  { clip-path: inset(100% 0 0 0); }

        .tv-dim { position: absolute; inset: 0; z-index: 5; background: #000; opacity: 0; pointer-events: none;
          transition: opacity 1.3s cubic-bezier(.77,0,.18,1); }
        .s-before .tv-dim, .s-after .tv-dim { opacity: .55; }

        .tv-layer { position: absolute; inset: 0; transition: transform 1.3s cubic-bezier(.77,0,.18,1); }
        .s-after  .tv-bg { transform: translateY(25vh); }
        .s-before .tv-bg { transform: translateY(-25vh); }
        .s-on     .tv-bg { transform: none; }

        .tv-title { transform: translateY(-50%); transition: transform 1.3s cubic-bezier(.77,0,.18,1), opacity .8s; }
        .s-after  .tv-title { transform: translateY(-50%) translateY(45vh); opacity: 0; }
        .s-before .tv-title { transform: translateY(-50%) translateY(-45vh); }
        .s-on     .tv-title { transform: translateY(-50%); opacity: 1; }

        .tv-copy { transition: transform 1.3s cubic-bezier(.77,0,.18,1), opacity .8s; }
        .s-after  .tv-copy { transform: translateY(60px); opacity: 0; }
        .s-before .tv-copy { transform: translateY(-60px); }
        .s-on     .tv-copy { transform: none; opacity: 1; }

        .tv-pan { transition: transform 1.3s cubic-bezier(.77,0,.18,1); }
        .s-after  .tv-pan { transform: translateY(30vh); }
        .s-before .tv-pan { transform: translateY(-25vh); }
        .s-on     .tv-pan { transform: none; }

        .tv-reveal { opacity: 0; transform: translate3d(0, 28px, 0); transition: opacity .9s cubic-bezier(.2,.7,.2,1), transform .9s cubic-bezier(.2,.7,.2,1); }
        .tv-reveal.is-in { opacity: 1; transform: none; }

        .tv-intro { transition: clip-path 1.4s cubic-bezier(.77,0,.18,1), background-color .3s; }
        .tv-hide { scrollbar-width: none; }
        .tv-hide::-webkit-scrollbar { display: none; }

        @media (prefers-reduced-motion: reduce) {
          .tv-s, .tv-layer, .tv-title, .tv-copy, .tv-pan, .tv-dim { transition-duration: .01s !important; }
          .tv-reveal { opacity: 1; transform: none; transition: none; }
        }
      `}</style>

      <Intro onReveal={() => setReady(true)} />
      <HeroSlider ready={ready} />
    </div>
  );
}