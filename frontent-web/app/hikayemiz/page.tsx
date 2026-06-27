import type { Metadata } from 'next'
import { StoryExperience } from '@/components/story/story-experience'

export const metadata: Metadata = {
  title: '12.000 Yıl Öncesinden Bugüne — Intention',
  description:
    'Göbeklitepe, kolektif niyetin 12.000 yıllık hikayesi. İnsanlar şehirler kurmadan, devletler doğmadan önce ortak bir niyet etrafında bir araya geldi.',
}

export default function HikayemizPage() {
  return <StoryExperience />
}
