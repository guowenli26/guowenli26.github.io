// Rank the venue using a single edition across publication years.
export const ccfDirectory = 'https://www.ccf.org.cn/Academic_Evaluation/By_category/2026-03-31/870181.shtml'
export const ieeeList = 'https://open.ieee.org/wp-content/uploads/IEEE-Title-List-December-2026-CAPES.pdf#page=3'

// CCF seventh edition (2026), pp. 35, 47, 52 and 57.
const venues = {
  AAAI: { ccf: 'A' },
  NeurIPS: { ccf: 'A' },
  CVPR: { ccf: 'A' },
  ICML: { ccf: 'A' },
  ICLR: { ccf: 'A' },
  KDD: { ccf: 'A' },
  'ACM MM': { ccf: 'A' },
  'IEEE TNNLS': { ccf: 'B', index: 'SCIE', quartile: 'Q1' }
}

export function venueRating({venue, status}) {
  if (status !== 'published' && status !== 'accepted') return null
  return Object.hasOwn(venues, venue) ? venues[venue] : null
}
