import { useSearch } from '@tanstack/react-router';
import { ModelManagement } from '@/features/settings/server/model-management';
import { isEngineCapabilityFilter } from '@/utils/engine-capabilities';

export function ModelsTab() {
  const search = useSearch({ strict: false }) as { capability?: unknown };
  const capability = isEngineCapabilityFilter(search.capability) ? search.capability : undefined;
  return (
    <div className="h-full flex flex-col">
      <ModelManagement capability={capability} />
    </div>
  );
}
