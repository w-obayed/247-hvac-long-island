import serviceContentData from '@/data/generated/service-content.json';
import { getAllServices } from '@/lib/routing';
import type { ServiceContentRecord } from '@/types/service-content';
import type { ServiceRoute } from '@/types/routing';

const contentList = serviceContentData as ServiceContentRecord[];
const contentById = new Map<string, ServiceContentRecord>(
  contentList.map((item) => [item.serviceId, item])
);

export function getServiceContent(serviceId: string): ServiceContentRecord | undefined {
  return contentById.get(serviceId);
}

export function getOtherPillarHubs(currentPillarSlug: string): ServiceRoute[] {
  return getAllServices().filter(
    (s) => s.Route_Type === 'Pillar Hub' && s.Pillar_Slug !== currentPillarSlug
  );
}
