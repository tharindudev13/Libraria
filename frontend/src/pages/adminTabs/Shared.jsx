import { ChevronLeft, ChevronRight } from "lucide-react"

export function StatCard({ label, value }) {
  return (
    <div className="rounded-2xl border border-[#d9e8f8] bg-white p-5 shadow-sm">
      <p className="text-xs uppercase tracking-[0.12em] text-[#6284a8]">{label}</p>
      <p className="mt-2 text-3xl font-semibold text-[#183f67]">{value}</p>
    </div>
  )
}

export function Pager({ page, totalPages, onPrev, onNext }) {
  return (
    <div className="mt-4 flex items-center justify-between rounded-xl border border-[#dce9f8] bg-[#f9fcff] px-3 py-2 text-sm text-[#3d6083]">
      <button
        type="button"
        onClick={onPrev}
        disabled={page === 1}
        className="inline-flex items-center gap-1 rounded-lg border border-[#ccdff3] bg-white px-3 py-1.5 disabled:cursor-not-allowed disabled:opacity-40"
      >
        <ChevronLeft size={16} /> Prev
      </button>
      <span>Page {page} of {totalPages}</span>
      <button
        type="button"
        onClick={onNext}
        disabled={page >= totalPages}
        className="inline-flex items-center gap-1 rounded-lg border border-[#ccdff3] bg-white px-3 py-1.5 disabled:cursor-not-allowed disabled:opacity-40"
      >
        Next <ChevronRight size={16} />
      </button>
    </div>
  )
}

export function DashboardTable({ title, columns, rows, linkLabel, onLinkClick }) {
  return (
    <section className="rounded-2xl border border-[#d8e8fa] bg-white p-5 shadow-sm">
      <div className="mb-4 flex items-center justify-between gap-3">
        <h3 className="text-lg font-semibold text-[#183f67]">{title}</h3>
        <button type="button" onClick={onLinkClick} className="text-sm font-medium text-[#2f6ea7] hover:text-[#204b73]">
          {linkLabel}
        </button>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-180 border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-[#e2edf9] text-[#5a7ea1]">
              {columns.map((col) => (
                <th key={col.key} className="px-3 py-2 font-medium">{col.label}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.length === 0 ? (
              <tr>
                <td className="px-3 py-4 text-[#7592af]" colSpan={columns.length}>No records yet.</td>
              </tr>
            ) : (
              rows.map((row, idx) => (
                <tr key={`${title}-${idx}`} className="border-b border-[#eef4fc] text-[#294f74]">
                  {columns.map((col) => (
                    <td key={`${title}-${idx}-${col.key}`} className="px-3 py-2">{row[col.key]}</td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </section>
  )
}
