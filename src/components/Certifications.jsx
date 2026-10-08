import React from "react";
import { certifications } from "../data/certifications";

export default function Certifications() {
  return (
    <section id="certifications" className="section container">
      <h2 className="section-title">Certifications</h2>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {certifications.map((cert) => (
          <div
            key={cert.id}
            className="rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm hover:shadow-md transition-shadow p-6 flex flex-col items-center text-center"
          >
            {/* Badge */}
            {cert.badge && (
              <img
                src={cert.badge}
                alt={`${cert.title} badge`}
                className="w-20 h-20 object-contain mb-4"
              />
            )}

            {/* Title + Issuer */}
            <h3 className="text-lg font-semibold">{cert.title}</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              {cert.issuer}
            </p>

            {/* Date */}
            <p className="text-xs text-gray-500 dark:text-gray-500 mb-4">
              {cert.date}
            </p>

            {/* Credential Link */}
            <a
              href={cert.credentialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline mt-auto"
            >
              View Certificate
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}
