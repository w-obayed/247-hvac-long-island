import React from 'react';
import Image from 'next/image';
import { Award, ShieldAlert, CheckCircle2 } from 'lucide-react';
import type { ManufacturerRecord } from '@/types/manufacturer';

interface ManufacturerCredentialsProps {
  manufacturer: ManufacturerRecord;
}

export default function ManufacturerCredentials({
  manufacturer,
}: ManufacturerCredentialsProps) {
  const verifiedCredentials = manufacturer.credentials.filter(
    (c) => c.published && c.verificationStatus === 'verified'
  );

  return (
    <section className="py-12 sm:py-14 bg-white border-b border-slate-200">
      <div className="mx-auto w-full max-w-screen-2xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-royal font-heading mb-2">
          <Award className="w-4 h-4" />
          <span>Credentials &amp; Verification</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-black text-navy font-heading mb-4">
          {manufacturer.name} Credentials &amp; Service Qualifications
        </h2>

        {verifiedCredentials.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {verifiedCredentials.map((cred) => (
              <div
                key={cred.name}
                className="bg-slate-50 rounded-2xl border border-slate-200 p-5 flex items-center gap-4"
              >
                {cred.badgeImage && (
                  <div className="relative w-24 h-16 flex-shrink-0 bg-white rounded-xl border border-slate-200 p-2">
                    <Image
                      src={cred.badgeImage}
                      alt={cred.name}
                      fill
                      sizes="96px"
                      className="object-contain object-center"
                    />
                  </div>
                )}
                <div>
                  <div className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-hvacGreen font-heading mb-1">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Verified Credential</span>
                  </div>
                  <h3 className="text-base font-extrabold text-navy font-heading">
                    {cred.name}
                  </h3>
                  <p className="text-xs text-slate-600 font-body mt-0.5">
                    Issued by {cred.issuingManufacturer}
                  </p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 flex items-start gap-4 max-w-3xl">
            <ShieldAlert className="w-6 h-6 text-royal flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="text-base font-extrabold text-navy font-heading mb-1">
                Independent {manufacturer.name} Service &amp; Installation
              </h3>
              <p className="text-sm text-slate-600 font-body leading-relaxed">
                247 HVAC of Long Island provides independent repair, maintenance,
                and replacement services for {manufacturer.name} equipment. We do
                not publish factory-authorized dealer designations unless
                explicitly verified by the manufacturer.
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
