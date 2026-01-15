"use client";
import React from "react";
export default function HeroSection() {
  return (
    <section className="relative overflow-hidden py-20 text-gray-900">
      {/* Background: gradient + subtle texture */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-purple-100 via-white to-blue-100" />
      <div className="pointer-events-none absolute inset-0 opacity-[0.18] [background-image:radial-gradient(#000_1px,transparent_1px)] [background-size:18px_18px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center opacity-0 animate-[fadeIn_700ms_ease-out_forwards]">
          <h1 className="mb-6 text-4xl font-bold text-gray-900 sm:text-5xl md:text-6xl">
            Remote Tier-2 Technical Support &amp; IT Escalation Services
          </h1>

          <p className="mx-auto mb-4 max-w-4xl text-lg text-gray-800 sm:text-xl md:text-2xl">
            Expert-level technical troubleshooting and IT escalation management
            for enterprises worldwide. We bridge the gap between basic support
            and advanced engineering, ensuring swift resolution of complex
            technical issues with minimal downtime.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4 text-sm">
            <div className="rounded-full bg-white/80 px-4 py-2 shadow-md backdrop-blur-sm">
              <span className="font-semibold text-gray-900">Published:</span>{" "}
              <span className="text-gray-800">January 10, 2026</span>
            </div>

            <div className="rounded-full bg-white/80 px-4 py-2 shadow-md backdrop-blur-sm">
              <span className="font-semibold text-gray-900">Last Updated:</span>{" "}
              <span className="text-gray-800">January 14, 2026</span>
            </div>

            <div className="flex items-center gap-2 rounded-full bg-white/80 px-4 py-2 shadow-md backdrop-blur-sm">
              <span className="text-yellow-500" aria-label="5 star rating">
                {"★★★★★"}
              </span>
              <span className="font-semibold text-gray-900">4.9/5</span>
              <span className="text-gray-800">(2,847 reviews)</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z"
            className="fill-gray-50"
          />
        </svg>
      </div>

      {/* Local keyframes (Tailwind arbitrary animation uses this) */}
      <style jsx global>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </section>
  );
}
