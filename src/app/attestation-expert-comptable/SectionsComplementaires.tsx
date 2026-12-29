import Link from "next/link";
import type { SectionComplementaire } from "./attestations-data";

/**
 * Sections complémentaires d'une page attestation (cas particuliers, tableau comparatif).
 * Le tableau reste un vrai <table> ; sur mobile, chaque ligne s'affiche en bloc avec le nom de la colonne.
 */
export default function SectionsComplementaires({ sections }: { sections?: SectionComplementaire[] }) {
  if (!sections || sections.length === 0) return null;
  return (
    <>
      {sections.map((s, i) => {
        const fondVert = i % 2 === 1;
        return (
          <section
            key={s.id}
            id={s.id}
            className={`${fondVert ? "bg-[#F1F8EA]" : "bg-white"} py-16 md:py-20 px-4 md:px-8 scroll-mt-20`}
          >
            <div className="max-w-5xl mx-auto">
              <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 leading-tight mb-4">{s.titre}</h2>
              <p className="text-gray-600 leading-relaxed max-w-3xl mb-8">{s.intro}</p>

              {s.cas && s.cas.length > 0 && (
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-8">
                  {s.cas.map((c) => (
                    <div key={c.titre} className={`${fondVert ? "bg-white" : "bg-[#F1F8EA]"} rounded-2xl p-6`}>
                      <h3 className="font-extrabold text-gray-900 mb-2 text-lg">{c.titre}</h3>
                      <p className="text-gray-600 text-sm leading-relaxed">{c.texte}</p>
                    </div>
                  ))}
                </div>
              )}

              {s.tableau && (
                <div className="mb-8">
                  <table className="w-full text-sm bg-white rounded-2xl overflow-hidden border border-gray-100">
                    <caption className="sr-only">{s.tableau.legende}</caption>
                    <thead className="hidden md:table-header-group bg-gray-50 text-gray-500">
                      <tr>
                        {s.tableau.colonnes.map((col, ci) => (
                          <th key={ci} scope="col" className="text-left px-4 py-3 font-semibold">
                            {col}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {s.tableau.lignes.map((ligne) => (
                        <tr key={ligne[0]} className="block md:table-row border-t border-gray-100 py-3 md:py-0">
                          {ligne.map((cellule, ci) =>
                            ci === 0 ? (
                              <th
                                key={ci}
                                scope="row"
                                className="block md:table-cell text-left px-4 pt-1 md:py-3 font-extrabold text-gray-900 md:w-1/5"
                              >
                                {cellule}
                              </th>
                            ) : (
                              <td
                                key={ci}
                                data-label={s.tableau!.colonnes[ci]}
                                className="block md:table-cell px-4 py-1 md:py-3 text-gray-700 leading-relaxed before:content-[attr(data-label)_'_:_'] before:font-semibold before:text-gray-500 md:before:content-none"
                              >
                                {cellule}
                              </td>
                            ),
                          )}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {s.note && <p className="text-sm text-gray-500 leading-relaxed max-w-3xl">{s.note}</p>}

              {s.lien && (
                <p className="text-gray-700 leading-relaxed max-w-3xl mt-4">
                  {s.lien.avant}
                  <Link href={s.lien.href} className="text-turquoise-600 font-semibold hover:underline">
                    {s.lien.label}
                  </Link>
                  {s.lien.apres ?? ""}
                </p>
              )}
            </div>
          </section>
        );
      })}
    </>
  );
}
