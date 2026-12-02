/**
 * Central image map for all 8 solution pages.
 * Every page gets its OWN list, and no image repeats inside one page.
 * These are Unsplash placeholders. To use your own photos, replace any
 * entry with a local path, e.g. "/images/solutions/ibms/hero.jpg".
 * If a URL fails to load, the <Img> component shows a green gradient instead of a broken icon.
 */
const u = (id: string, w = 1400) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=70`;

export const IMAGES = {
  // 01 Energy efficiency: 13 images (it has 4 case studies)
  efficiency: [
    u("1581092918056-0c4c3acd3789"), // 0 hero: engineers on plant floor
    u("1565793298595-6a879b1d9492"), // 1 machinery
    u("1537462715879-360eeb61a0ad"), // 2 factory
    u("1567789884554-0b844b597180"), // 3 factory floor
    u("1473341304170-971dccb5ac1e"), // 4 power lines
    u("1504917595217-d4dc5ebe6122"), // 5 industrial worker
    u("1581094794329-c8112a89af12"), // 6 engineers
    u("1504328345606-18bbc8c9d7d1"), // 7 metalwork
    u("1486406146926-c627a92ad1ab"), // 8 glass building
    u("1497366754035-f200968a6e72"), // 9 office
    u("1500382017468-9049fed747ef"), // 10 open field
    u("1560179707-f14e90ef3623"), // 11 office tower
    u("1545324418-cc1a3fa10c00"), // 12 skyscrapers
  ],
  // 02 Integrated building management
  ibms: [
    u("1486406146926-c627a92ad1ab"),
    u("1551288049-bebda4e38f71"), // dashboard
    u("1545324418-cc1a3fa10c00"),
    u("1497366754035-f200968a6e72"),
    u("1518770660439-4636190af475"), // circuit
    u("1460925895917-afdab827c52f"), // analytics
  ],
  // 03 Digital solutions and automation
  digital: [
    u("1558494949-ef010cbdcc31"),
    u("1531297484001-80022131f5a1"),
    u("1504384308090-c894fdcc538d"),
    u("1567789884554-0b844b597180"),
    u("1551288049-bebda4e38f71"),
    u("1581092918056-0c4c3acd3789"),
  ],
  // 04 Pre-fabricated structures
  prefab: [
    u("1504328345606-18bbc8c9d7d1"),
    u("1530124566582-a618bc2615dc"),
    u("1565608438257-fac3c27beb36"),
    u("1504917595217-d4dc5ebe6122"),
    u("1537462715879-360eeb61a0ad"),
    u("1581094794329-c8112a89af12"),
    u("1565793298595-6a879b1d9492"),
  ],
  // 05 Press components
  press: [
    u("1565608438257-fac3c27beb36"),
    u("1530124566582-a618bc2615dc"),
    u("1565793298595-6a879b1d9492"),
    u("1581092918056-0c4c3acd3789"),
    u("1567789884554-0b844b597180"),
    u("1504328345606-18bbc8c9d7d1"),
  ],
  // 06 Solar and wind
  solar: [
    u("1509391366360-2e959784a276"),
    u("1466611653911-95081537e5b7"),
    u("1532601224476-15c79f2f7a51"),
    u("1508514177221-188b1cf16e9d"),
    u("1497435334941-8c899ee9e8e9"),
    u("1548337138-e87d889cc369"),
  ],
  // 07 Energy audits
  audits: [
    u("1454165804606-c3d57bc86b40"),
    u("1581092918056-0c4c3acd3789"),
    u("1473341304170-971dccb5ac1e"),
    u("1450101499163-c8848c66ca85"),
    u("1554224155-6726b3ff858f"),
    u("1521737604893-d14cc237f11d"),
  ],
  // 08 Sustainability management
  sustainability: [
    u("1542601906990-b4d3fb778b09"),
    u("1441974231531-c6227db76b6e"),
    u("1473448912268-2022ce9509d8"),
    u("1500382017468-9049fed747ef"),
    u("1509391366360-2e959784a276"),
    u("1521737604893-d14cc237f11d"),
    u("1470071459604-3b5ec3a7fe05"),
    u("1464822759023-fed622ff2c3b"),
  ],
} as const;