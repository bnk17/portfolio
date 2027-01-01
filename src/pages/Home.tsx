import { Helmet } from 'react-helmet-async';
import { useTranslation } from 'react-i18next';
import { Hero } from '@/components/home/Hero';
import { Stack } from '@/components/home/Stack';
import { Projects } from '@/components/home/Projects';
import { Experience } from '@/components/home/Experience';
import { Writing } from '@/components/home/Writing';

export function Home() {
  const { t } = useTranslation();

  return (
    <div className="col">
      <Helmet>
        <title>{t('seo.home.title')}</title>
        <meta name="description" content={t('seo.home.description')} />
        <meta property="og:title" content={t('seo.home.title')} />
        <meta property="og:description" content={t('seo.home.description')} />
        <meta name="twitter:title" content={t('seo.home.title')} />
        <meta name="twitter:description" content={t('seo.home.description')} />
      </Helmet>
      <Hero />
      <Stack />
      <Projects />
      <Experience />
      <Writing />
    </div>
  );
}
