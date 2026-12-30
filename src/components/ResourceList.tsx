import type { ResourceItem } from '../data/siteConfig';
import { ResourceCard } from './ResourceCard';

interface ResourceListProps {
  resources: ResourceItem[];
}

export function ResourceList({ resources }: ResourceListProps) {
  const visibleResources = resources.filter((item) => item.enabled !== false);

  return (
    <section aria-label="Curated resources" className="w-full">
      <h2 className="sr-only">Curated Resources</h2>
      <ul className="flex flex-col gap-3.5 sm:gap-4">
        {visibleResources.map((resource, index) => (
          <li key={resource.id}>
            <ResourceCard resource={resource} index={index} />
          </li>
        ))}
      </ul>
    </section>
  );
}
