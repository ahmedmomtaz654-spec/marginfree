import { useTranslation } from 'react-i18next'
import Button from '../components/common/Button'
import Container from '../components/common/Container'
import { usePageMeta } from '../hooks/usePageMeta'

export default function NotFound() {
  const { t } = useTranslation()
  usePageMeta(t('meta.notFoundTitle'))
  return (
    <Container className="py-24 text-center">
      <h1 className="text-6xl font-black text-brand">404</h1>
      <p className="mb-6 mt-2 text-xl">{t('notFound.text')}</p>
      <Button to="/">{t('nav.home')}</Button>
    </Container>
  )
}
