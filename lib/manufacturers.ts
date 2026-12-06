import manufacturersData from '@/data/generated/manufacturers.json';
import serviceMapData from '@/data/generated/manufacturer-service-map.json';
import locationMapData from '@/data/generated/manufacturer-location-map.json';
import { getAllLocations, getAllServices } from '@/lib/routing';
import type {
  ManufacturerLocationMapping,
  ManufacturerRecord,
  ManufacturerServiceMapping,
} from '@/types/manufacturer';
import type { LocationRoute, ServiceRoute } from '@/types/routing';

const MANUFACTURER_HERO_OVERRIDES: Record<string, string> = {
  bosch: '/images/services/reference-images/heat-pump-installation.jpg',
  fujitsu: '/images/services/heat-pump-repair/heat-pump-repair-image-2.jpg',
  daikin: '/images/services/reference-images/ac-installation.jpg',
  mitsubishi: '/images/services/heat-pump-repair/heat-pump-repair-image-3.jpg',
  carrier: '/images/services/reference-images/air-con-installation.jpg',
  trane: '/images/services/reference-images/furnace-installation.jpg',
  amana: '/images/services/heating-controls/heating-controls-image-2.jpg',
  goodman: '/images/services/air-conditioning-installation/air-conditioning-installation-image.jpg',
  tcl: '/images/services/air-conditioning-installation/air-conditioning-installation-image-2.jpg',
  rheem: '/images/services/reference-images/water-heater-installation.jpg',
  navien: '/images/services/reference-images/boiller-installation-repair-e1661179456943.jpg',
  'weil-mclain': '/images/services/boilers-water-heaters/boilers-water-heaters-image.jpg',
  williamson: '/images/services/heating-controls/heating-controls-image-3.jpg',
  'a-o-smith': '/images/services/boilers-water-heaters/boilers-water-heaters-image-2.jpg',
};

const MANUFACTURER_LOGO_OVERRIDES: Record<string, string> = {
  tcl: '/images/brand/company-logo/tcl-logo.svg',
  navien: '/images/brand/manufacturer-logos/navien-logo.svg',
  'weil-mclain': '/images/brand/company-logo/weil-mclain-logo.svg',
  williamson: '/images/brand/company-logo/williamson-logo.svg',
  'a-o-smith': '/images/brand/company-logo/a-o-smith-logo.svg',
};

const manufacturers = (manufacturersData as ManufacturerRecord[])
  .filter((m) => m.published)
  .map((m) => ({
    ...m,
    logo: m.logo || MANUFACTURER_LOGO_OVERRIDES[m.slug] || null,
    heroImage: MANUFACTURER_HERO_OVERRIDES[m.slug] || m.heroImage,
  }));
const serviceMappings = serviceMapData as ManufacturerServiceMapping[];
const locationMappings = locationMapData as ManufacturerLocationMapping[];

export function getAllManufacturers(): ManufacturerRecord[] {
  return manufacturers;
}

export function getManufacturerBySlug(slug: string): ManufacturerRecord | undefined {
  return manufacturers.find((m) => m.slug === slug);
}

export function getServicesForManufacturer(manufacturerId: string): ServiceRoute[] {
  const mapping = serviceMappings.find((m) => m.manufacturerId === manufacturerId);
  if (!mapping) return [];

  const serviceById = new Map(getAllServices().map((s) => [s.Service_ID, s]));
  return mapping.serviceIds
    .map((id) => serviceById.get(id))
    .filter((s): s is ServiceRoute => Boolean(s));
}

export function getManufacturersForService(serviceId: string): ManufacturerRecord[] {
  const matchingIds = new Set(
    serviceMappings
      .filter((m) => m.serviceIds.includes(serviceId))
      .map((m) => m.manufacturerId)
  );
  return manufacturers.filter((m) => matchingIds.has(m.id));
}

export function getLocationsForManufacturer(manufacturerId: string): {
  regions: LocationRoute[];
  featuredLocations: LocationRoute[];
} {
  const mapping = locationMappings.find((m) => m.manufacturerId === manufacturerId);
  if (!mapping) {
    return { regions: [], featuredLocations: [] };
  }

  const locationById = new Map(getAllLocations().map((l) => [l.Route_ID, l]));
  return {
    regions: mapping.regionRouteIds
      .map((id) => locationById.get(id))
      .filter((l): l is LocationRoute => Boolean(l)),
    featuredLocations: mapping.featuredLocationRouteIds
      .map((id) => locationById.get(id))
      .filter((l): l is LocationRoute => Boolean(l)),
  };
}
