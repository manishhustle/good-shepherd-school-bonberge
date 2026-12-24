import { PageHeader } from '../components/PageHeader';
import { SCHOOL_INFO } from '../data/schoolData';

export function PrivacyPage() {
  return (
    <>
      <PageHeader
        kicker="Data Protection & Privacy"
        title="Privacy Policy (Rwanda Law N° 058/2021)"
        subtitle={`How ${SCHOOL_INFO.name} collects, safeguards, and handles personal information in compliance with Rwanda’s Law N° 058/2021 Relating to the Protection of Personal Data and Privacy.`}
      />

      <section className="py-14 sm:py-20 bg-[#FAF8F5]">
        <div className="mx-auto max-w-[820px] px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-[#E5DFD3] bg-white p-7 sm:p-10 space-y-7 text-[15px] leading-[1.8] text-[#57534E]">
            <section>
              <h2 className="font-serif text-2xl font-semibold text-[#1B4332]">
                1. Information We Collect
              </h2>
              <p className="mt-2">
                When parents or guardians submit an online admission application, inquiry, or
                contact form, we collect only the information necessary for educational enrollment
                and communication—such as student name, date of birth, applying class, parent
                contact details, and (for transfer students) the Rwanda SDMS Student Code, previous
                school name, and supporting academic records.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-2xl font-semibold text-[#1B4332]">
                2. Purpose &amp; Lawful Basis
              </h2>
              <p className="mt-2">
                Personal data is processed strictly with explicit parent/guardian consent solely
                for admissions assessment, learner placement, statutory NESA/SDMS reporting, parent
                communication, and student safety. We never sell or share learner records for
                commercial marketing.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-2xl font-semibold text-[#1B4332]">
                3. Security &amp; Retention
              </h2>
              <p className="mt-2">
                Submitted records are protected with input sanitization, spam protection, role-based
                staff authentication, and encrypted HTTPS transmission in production. Records are
                retained only as long as required for active enrollment and Rwandan educational
                compliance.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-2xl font-semibold text-[#1B4332]">
                4. Your Rights Under Law N° 058/2021
              </h2>
              <p className="mt-2">
                Parents and guardians have the right to request access to, correction of, or
                deletion of their submitted personal data (subject to mandatory educational record
                retention), and to withdraw consent by contacting the school administration at{' '}
                <strong className="text-[#1C1917]">{SCHOOL_INFO.email}</strong> or visiting{' '}
                {SCHOOL_INFO.fullAddress}.
              </p>
            </section>
          </div>
        </div>
      </section>
    </>
  );
}
