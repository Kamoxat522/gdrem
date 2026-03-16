import { paragraphs } from '../data/paragraphs'
import type { Paragraph } from '../types'

const LAW_PREFIX_MAP: Record<string, string> = {
  'BGB': 'bgb',
  'UrhG': 'urhg',
  'MarkenG': 'markeng',
  'ProdHG': 'prodhg',
  'ProdHaftG': 'prodhg',
  'UWG': 'uwg',
  'TMG': 'tmg',
  'PatG': 'patg',
  'GebrMG': 'gebrmg',
  'GeschmMG': 'geschmmg',
  'DesignG': 'designg',
  'HGB': 'hgb',
  'StGB': 'stgb',
  'GG': 'gg',
  'ZPO': 'zpo',
  'AEUV': 'aeuv',
  'InfoSoc-RL': 'infosoc-rl',
  'TRIPS': 'trips',
  'BVerG': 'bverg',
  'GWB': 'gwb',
  'TKG': 'tkg',
  'DSGVO': 'dsgvo',
  'RBÜ': 'rbue',
  'RBUe': 'rbue',
  'WUA': 'wua',
  'WIPO': 'wipo',
  'EPÜ': 'epue',
  'EGBGB': 'egbgb',
  'BGB-InfoV': 'bgb-infov',
  'VerbrKrRL': 'verbrkrrl',
  'Rom-I-VO': 'rom-i-vo',
  'Rom': 'rom-i-vo',
}

export function resolveParagraphRef(text: string): Paragraph | null {
  // Remove §§ or § prefix and trim
  const cleaned = text.replace(/^§§?\s*/, '').trim()

  // Extract paragraph number (first number sequence)
  const numMatch = cleaned.match(/^(\d+[a-g]?)/)
  if (!numMatch) return null
  const num = numMatch[1]

  // Extract law name - last word or known abbreviation
  // Try to find a known law name in the text
  for (const [lawName, prefix] of Object.entries(LAW_PREFIX_MAP)) {
    if (cleaned.includes(lawName)) {
      const candidateId = `${prefix}-${num}`
      const found = paragraphs.find(p => p.id === candidateId)
      if (found) return found
    }
  }

  // Fallback: try the last word as law name
  const words = cleaned.split(/\s+/)
  const lastWord = words[words.length - 1]
  const prefix = LAW_PREFIX_MAP[lastWord]
  if (prefix) {
    const candidateId = `${prefix}-${num}`
    const found = paragraphs.find(p => p.id === candidateId)
    if (found) return found
  }

  // Last resort: search by section number across all paragraphs
  const sectionPattern = `§ ${num}`
  return paragraphs.find(p => p.section.startsWith(sectionPattern)) || null
}
