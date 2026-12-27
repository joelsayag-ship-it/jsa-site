import { LIEN_AVIS_GOOGLE, type AvisClient } from "../components/avis-clients";

/**
 * Bandeau discret d'avis Google réels (clients attestation ou prévisionnel).
 * Pas de balisage d'étoiles (données structurées) : texte simple, avec lien vers la fiche Google.
 */
export default function AvisAttestations({ avis }: { avis: AvisClient[] }) {
  if (avis.length === 0) return null;
  return (
    <section className="bg-white py-12 md:py-14 px-4 md:px-8" aria-labelledby="avis-attestations">
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-2 mb-6">
          <h2 id="avis-attestations" className="text-xl md:text-2xl font-extrabold text-gray-900">
            Ils nous ont confié leur attestation ou leur prévisionnel
          </h2>
          <a
            href={LIEN_AVIS_GOOGLE}
            target="_blank"
            rel="noopener noreferrer"
            className="text-turquoise-500 hover:underline font-semibold text-sm whitespace-nowrap"
          >
            Tous nos avis sur Google →
          </a>
        </div>
        <div className="grid md:grid-cols-3 gap-4">
          {avis.map((a) => (
            <figure key={a.name} className="border border-gray-200 rounded-xl p-5 flex flex-col gap-2">
              <div className="flex gap-0.5" aria-label="5 étoiles sur 5">
                {[1, 2, 3, 4, 5].map((n) => (
                  <svg key={n} className="w-3.5 h-3.5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <blockquote className="text-gray-700 text-sm leading-relaxed flex-1">{a.text}</blockquote>
              <figcaption className="text-xs font-semibold text-gray-500">
                {a.name} · avis Google
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
