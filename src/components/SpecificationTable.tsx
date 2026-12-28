import { ProductDimensionRow, Specification } from '../types';

export function SpecificationTable({
  specifications,
  dimensionsTable,
}: {
  specifications: Specification[];
  dimensionsTable?: ProductDimensionRow[];
}) {
  return (
    <div className="space-y-8">
      <div className="overflow-hidden rounded-lg border border-[#DCE5F0] bg-white">
        <div className="border-b border-[#DCE5F0] bg-[#0B2545] px-5 py-3 text-xs font-bold uppercase tracking-[0.14em] text-white">
          Technical Specifications
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <tbody className="divide-y divide-[#DCE5F0]">
              {specifications.map((spec, idx) => (
                <tr key={`${spec.label}-${idx}`} className={idx % 2 === 1 ? 'bg-[#F4F7FB]/70' : 'bg-white'}>
                  <th className="w-1/3 px-5 py-3.5 align-top font-semibold text-[#0B2545]">
                    {spec.label}
                  </th>
                  <td className="px-5 py-3.5 text-[#0F1D2E]">{spec.value || 'Contact us for details'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {dimensionsTable && dimensionsTable.length > 0 && (
        <div className="overflow-hidden rounded-lg border border-[#DCE5F0] bg-white">
          <div className="border-b border-[#DCE5F0] bg-[#1D63B8] px-5 py-3 text-xs font-bold uppercase tracking-[0.14em] text-white">
            Standard Models & Dimensions
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-[#F4F7FB] text-xs font-bold uppercase tracking-wider text-[#52657A]">
                <tr>
                  <th className="px-5 py-3">Model</th>
                  <th className="px-5 py-3">Dimensions (L × B × H)</th>
                  {dimensionsTable.some((r) => r.notes) && <th className="px-5 py-3">Notes</th>}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DCE5F0]">
                {dimensionsTable.map((row, idx) => (
                  <tr key={`${row.model}-${idx}`} className={idx % 2 === 1 ? 'bg-[#F4F7FB]/50' : 'bg-white'}>
                    <td className="whitespace-nowrap px-5 py-3 font-mono text-xs font-bold text-[#0B2545]">
                      {row.model}
                    </td>
                    <td className="px-5 py-3 text-[#0F1D2E]">{row.dimensions}</td>
                    {dimensionsTable.some((r) => r.notes) && (
                      <td className="px-5 py-3 text-xs text-[#52657A]">{row.notes || '—'}</td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
