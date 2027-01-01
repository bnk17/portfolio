import { useTranslation } from 'react-i18next';
import { useGetProjects } from '@/data/projects';
import { OptimizedImage } from '@/components/ui/OptimizedImage';
import { ListRow } from './ListRow';

export function Projects() {
  const { t } = useTranslation();
  const projects = useGetProjects();

  return (
    <section
      className="sec sec-tight"
      id="projects"
      aria-labelledby="projects-label"
    >
      <h2 id="projects-label" className="label">
        {t('nav.projects')}
      </h2>
      <ul className="lrows">
        {projects.map((project) => {
          const image = project.images?.logo_img ?? project.images?.cover_img;
          return (
            <li key={project.id}>
              <ListRow
                leading={
                  image ? (
                    <OptimizedImage
                      containerClassName="size-10 rounded-md"
                      src={image}
                      alt=""
                    />
                  ) : null
                }
                title={project.homeTitle}
                subtitle={project.subtitle}
                to={`/project/${project.id}`}
              />
            </li>
          );
        })}
      </ul>
    </section>
  );
}
