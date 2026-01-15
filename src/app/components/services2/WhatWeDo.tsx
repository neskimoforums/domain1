// app/components/RoleOverviewSection.tsx
export default function WhatWeDo() {
  return (
    <section className="bg-gray-50 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="mb-12 text-center text-3xl font-bold text-transparent bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text sm:text-4xl">
          What We Do: Role Overview
        </h2>

        <div className="mb-16 grid gap-8 md:grid-cols-3">
          {/* Card 1 */}
          <div className="rounded-xl bg-white p-8 shadow-lg transition duration-200 hover:-translate-y-2 hover:shadow-2xl">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-purple-100">
              <svg
                className="h-8 w-8 text-purple-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>

            <h3 className="mb-3 text-center text-xl font-bold">Role</h3>
            <p className="text-center text-gray-600">
              Tier-2 Technical Support Specialists serve as advanced
              troubleshooting experts who handle escalated issues from Tier-1,
              performing in-depth analysis and resolution of complex technical
              problems.
            </p>
          </div>

          {/* Card 2 */}
          <div className="rounded-xl bg-white p-8 shadow-lg transition duration-200 hover:-translate-y-2 hover:shadow-2xl">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-blue-100">
              <svg
                className="h-8 w-8 text-blue-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                />
              </svg>
            </div>

            <h3 className="mb-3 text-center text-xl font-bold">Responsibility</h3>
            <p className="text-center text-gray-600">
              Managing complex ticket escalations, coordinating with vendor
              support, performing system diagnostics, maintaining documentation,
              and ensuring SLA compliance while minimizing business impact.
            </p>
          </div>

          {/* Card 3 */}
          <div className="rounded-xl bg-white p-8 shadow-lg transition duration-200 hover:-translate-y-2 hover:shadow-2xl">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-pink-100">
              <svg
                className="h-8 w-8 text-pink-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M13 10V3L4 14h7v7l9-11h-7z"
                />
              </svg>
            </div>

            <h3 className="mb-3 text-center text-xl font-bold">Skills</h3>
            <p className="text-center text-gray-600">
              Advanced networking knowledge, server administration, database
              management, scripting capabilities, vendor software expertise,
              analytical problem-solving, and exceptional communication skills.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
