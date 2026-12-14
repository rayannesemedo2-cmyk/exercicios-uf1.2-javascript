export default function Cartao({ pais, guardado, aoAlternar }) {
  const capital = pais.capital?.[0] || "Sem capital";

  return (
    <article className="rounded-xl border p-4 shadow-sm">
      <img
        src={pais.flags.png}
        alt={pais.flags.alt || `Bandeira de ${pais.name.common}`}
        className="mb-3 h-32 w-full rounded-lg object-cover"
      />
      <h2 className="text-lg font-semibold">{pais.name.common}</h2>
      <p>Capital: {capital}</p>
      <p>População: {pais.population.toLocaleString("pt-PT")}</p>
      <button
        type="button"
        aria-pressed={guardado}
        onClick={() => aoAlternar(pais)}
        className="mt-3 rounded bg-sky-700 px-3 py-1 text-white"
      >
        {guardado ? "Guardado" : "Guardar"}
      </button>
    </article>
  );
}