import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import type { LocationProject, ServiceGalleryItem } from '@/lib/location-extras';

interface LocalProjectsSectionProps {
  locationName: string;
  /** Representative general HVAC service imagery (independent of verified local project records). */
  galleryItems?: ServiceGalleryItem[];
  /** Verified, approved company project records only — kept strictly separate from general gallery imagery. */
  projects?: LocationProject[];
  compact?: boolean;
}

export default function LocalProjectsSection({
  locationName,
  galleryItems = [],
  projects = [],
  compact = false,
}: LocalProjectsSectionProps) {
  const hasGallery = galleryItems.length > 0;
  const hasVerifiedProjects = projects.length > 0;

  if (!hasGallery && !hasVerifiedProjects) return null;

  const projectGridCols =
    projects.length === 1
      ? 'grid-cols-1 max-w-xl'
      : projects.length === 2
        ? 'grid-cols-1 sm:grid-cols-2 max-w-4xl'
        : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3';

  return (
    <section
      id="hvac-service-gallery"
      className="py-12 sm:py-16 md:py-20 bg-slate-50 text-slate-800"
    >
      <div className="mx-auto w-full max-w-screen-2xl px-4 sm:px-6 lg:px-8">
        {hasGallery && (
          <div>
            <div className="max-w-3xl mb-8 sm:mb-10">
              <span className="text-xs font-black uppercase tracking-widest text-royal font-heading">
                HVAC Equipment &amp; Services
              </span>
              <h2
                className={`mt-2 font-black text-navy tracking-tight font-heading ${
                  compact ? 'text-2xl sm:text-3xl' : 'text-3xl sm:text-4xl'
                }`}
              >
                HVAC Installation &amp; Service Gallery
              </h2>
              <p className="mt-3 text-base sm:text-lg text-slate-600 leading-relaxed font-body">
                Explore different heating, air conditioning, and HVAC systems and services we
                work with.
              </p>
            </div>

            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
              {galleryItems.map((item) => (
                <li key={item.id}>
                  <article className="group h-full flex flex-col bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm transition-all duration-300 hover:shadow-md hover:border-slate-300">
                    <div className="relative w-full aspect-[4/3] bg-slate-100 overflow-hidden">
                      <Image
                        src={item.image}
                        alt={item.imageAlt}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        style={{ objectPosition: item.objectPosition || 'center' }}
                        className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="flex flex-col flex-1 p-5 sm:p-6">
                      <h3 className="text-lg sm:text-xl font-black text-navy leading-snug font-heading">
                        {item.title}
                      </h3>
                      {item.description && (
                        <p className="mt-2 text-sm sm:text-base text-slate-600 leading-relaxed font-body">
                          {item.description}
                        </p>
                      )}
                    </div>
                  </article>
                </li>
              ))}
            </ul>

            <p className="mt-5 text-xs text-slate-500 font-body">
              Images represent HVAC systems and services and may not depict work completed at
              this specific location.
            </p>
          </div>
        )}

        {/* Strictly separated block for future company-verified & owner-approved local projects */}
        {hasVerifiedProjects && (
          <div
            id="verified-local-projects"
            className={hasGallery ? 'mt-14 sm:mt-16 pt-12 sm:pt-14 border-t border-slate-200' : ''}
          >
            <div className="max-w-3xl mb-8 sm:mb-10">
              <span className="text-xs font-black uppercase tracking-widest text-royal font-heading">
                Verified Local Installations
              </span>
              <h2
                className={`mt-2 font-black text-navy tracking-tight font-heading ${
                  compact ? 'text-2xl sm:text-3xl' : 'text-3xl sm:text-4xl'
                }`}
              >
                Verified HVAC Installations in {locationName}
              </h2>
              <p className="mt-3 text-base sm:text-lg text-slate-600 leading-relaxed font-body">
                Confirmed heating, cooling, and plumbing work completed by our team in{' '}
                {locationName}.
              </p>
            </div>

            <ul className={`grid gap-5 sm:gap-6 ${projectGridCols}`}>
              {projects.map((project) => (
                <li key={project.id}>
                  <article className="h-full flex flex-col bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
                    <div className="relative w-full aspect-[4/3] bg-slate-100">
                      <Image
                        src={project.image}
                        alt={project.imageAlt}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover object-center"
                      />
                    </div>
                    <div className="flex flex-col flex-1 p-5 sm:p-6">
                      <span className="text-xs font-black uppercase tracking-wider text-royal font-heading">
                        {project.category}
                      </span>
                      <h3 className="mt-1.5 text-xl font-black text-navy leading-snug font-heading">
                        {project.title}
                      </h3>
                      {(project.community || project.projectDate) && (
                        <p className="mt-1 text-sm font-semibold text-slate-500 font-body">
                          {[project.community, project.projectDate].filter(Boolean).join(' • ')}
                        </p>
                      )}
                      {project.description && (
                        <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed font-body">
                          {project.description}
                        </p>
                      )}
                      {project.serviceHref && (
                        <Link
                          href={project.serviceHref}
                          className="mt-4 pt-3 inline-flex items-center gap-1.5 text-sm font-bold text-royal hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-royal font-heading"
                        >
                          Learn about this service
                          <ArrowRight className="w-4 h-4" aria-hidden="true" />
                        </Link>
                      )}
                    </div>
                  </article>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
