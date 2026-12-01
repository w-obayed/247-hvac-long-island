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
  bosch: '/image-website/heat-pump-installation.jpg',
  fujitsu: '/247 havc/heat-pump-repair/76ecb7ff-c205-4870-89c2-1a635b45a88c.jpg',
  daikin: '/image-website/ac-installation.jpg',
  mitsubishi: '/247 havc/heat-pump-repair/0534fe6f-9e80-4a28-b54a-52e0613d1633.jpg',
  carrier: '/image-website/air-con-installation.jpg',
  trane: '/image-website/furnace-installation.jpg',
  amana: '/247 havc/heating-and-controls/b6b2e363-be7c-4237-826d-42fa15ed795d.jpg',
  goodman: '/image-website/ac-installation-bd.jpg',
  tcl: '/247 havc/ac-installation/d15da339-7a3d-483e-97b4-ddcf34115191.jpg',
  rheem: '/image-website/water-heater-installation.jpg',
  navien: '/image-website/boiller-installation-repair-e1661179456943.jpg',
  'weil-mclain': '/247 havc/boiler-water-heater/e4530e79-2715-4272-bc27-de76ee87e960.jpg',
  williamson: '/247 havc/heating-and-controls/9c5c6fb1-1cf9-428f-b13b-40cdb76bc5fe.jpg',
  'a-o-smith': '/247 havc/boiler-water-heater/278da669-a5fc-4950-8e6f-8bd0a60a9768.jpg',
};

const MANUFACTURER_LOGO_OVERRIDES: Record<string, string> = {
  tcl: '/image-website/manufacturers/tcl-logo.svg',
  navien: '/image-website/manufacturers/navien-logo.svg',
  'weil-mclain': '/image-website/manufacturers/weil-mclain-logo.svg',
  williamson: '/image-website/manufacturers/williamson-logo.svg',
  'a-o-smith': '/image-website/manufacturers/a-o-smith-logo.svg',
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
