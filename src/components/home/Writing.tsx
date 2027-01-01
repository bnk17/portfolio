import { PenLine } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { ListRow } from './ListRow';

const SEGMENT_URL =
  'https://medium.diffuse.ly/segment-the-customer-data-platform-you-didnt-know-you-needed-5989b07c24ef';

export function Writing() {
  const { t } = useTranslation();

  return (
    <section
      className="sec sec-tight"
      id="writing"
      aria-labelledby="writing-label"
    >
      <h2 id="writing-label" className="label">
        {t('writing.label')}
      </h2>
      <ul className="lrows">
        <li>
          <ListRow
            leading={<PenLine size={20} aria-hidden="true" />}
            title={t('writing.segment.title')}
            subtitle={t('writing.segment.meta')}
            href={SEGMENT_URL}
            external
          />
        </li>
      </ul>
    </section>
  );
}
