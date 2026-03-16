export interface TopicTag {
  id: string
  label: string
  color: string
}

export interface Paragraph {
  id: string
  section: string
  title: string
  law: string
  summary: string
  tags: string[]
  relatedCases: string[]
}

export interface LegalCase {
  id: string
  court: string
  date: string
  caseNumber: string
  parties: string
  title: string
  summary: string
  fullText: string
  tags: string[]
  relatedParagraphs: string[]
}

export interface ExamQuestion {
  id: string
  source: string
  questionNumber: string
  topic: string
  question: string
  solution: string
  solutionType: 'freitext' | 'stichpunkte'
  frequency: number
  tags: string[]
  relatedParagraphs: string[]
}

export interface ConsolidatedExamQuestion {
  id: string
  topic: string
  question: string
  solution: string
  solutionType: 'freitext' | 'stichpunkte'
  frequency: number
  sources: string[]
  tags: string[]
  relatedParagraphs: string[]
}

export interface LectureSubsection {
  id: string
  title: string
  content: string
}

export interface LectureSection {
  id: string
  topicNumber: number
  title: string
  content: string
  subsections: LectureSubsection[]
}

export const TOPIC_TAGS: TopicTag[] = [
  { id: 'immaterialgueterrecht', label: 'Immaterialgüterrecht', color: '#3b82f6' },
  { id: 'urheberrecht', label: 'Urheberrecht', color: '#8b5cf6' },
  { id: 'gewerblicher-rechtsschutz', label: 'Gewerblicher Rechtsschutz', color: '#6366f1' },
  { id: 'computersoftware', label: 'Computersoftware', color: '#06b6d4' },
  { id: 'vertragsrecht', label: 'Vertragsrecht', color: '#10b981' },
  { id: 'softwarevertraege', label: 'Softwareverträge', color: '#14b8a6' },
  { id: 'agb', label: 'AGB', color: '#f59e0b' },
  { id: 'produkthaftung', label: 'Produkthaftung', color: '#ef4444' },
  { id: 'produzentenhaftung', label: 'Produzentenhaftung', color: '#dc2626' },
  { id: 'open-source', label: 'Open Source', color: '#22c55e' },
  { id: 'vertragsabschluesse-internet', label: 'Vertragsabschlüsse Internet', color: '#0ea5e9' },
  { id: 'domainprobleme', label: 'Domainprobleme', color: '#a855f7' },
  { id: 'willenserklaerung', label: 'Willenserklärung', color: '#f97316' },
  { id: 'widerrufsrecht', label: 'Widerrufsrecht', color: '#ec4899' },
  { id: 'kaufvertragsrecht', label: 'Kaufvertragsrecht', color: '#84cc16' },
]

export function getTagByID(id: string): TopicTag | undefined {
  return TOPIC_TAGS.find(t => t.id === id)
}
