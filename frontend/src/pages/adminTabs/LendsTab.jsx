import { Plus, Trash2, Search } from "lucide-react"
import { Pager } from "./Shared"

function LendsTab({ lendForm, setLendForm, fetchBookMeta, addLend, lendAutoFill, pagedLends, formatDate, markLendReturned, lendPage, totalLendPages, setLendPage, searchLend, setSearchLend }) {
  return (
    <section className="space-y-6">
      <h1 className="text-2xl font-semibold text-[#173e66]">Lends</h1>

      <div className="flex items-center rounded-xl border border-[#d2e4f8] bg-white px-3 py-2">
        <Search size={16} className="text-[#5f83a7]" />
        <input value={searchLend} onChange={(e) => setSearchLend(e.target.value)} placeholder="Search lends by email, ISBN, or title..." className="ml-2 flex-1 outline-none" />
      </div>

      <form onSubmit={addLend} className="grid gap-3 rounded-2xl border border-[#d7e8fa] bg-white p-5 shadow-sm md:grid-cols-3">
        <input type="email" value={lendForm.userEmail} onChange={(e) => setLendForm((p) => ({ ...p, userEmail: e.target.value }))} placeholder="User Email" className="rounded-xl border border-[#d2e4f8] px-3 py-2" />
        <input
          value={lendForm.isbn}
          onChange={(e) => setLendForm((p) => ({ ...p, isbn: e.target.value }))}
          onBlur={() => fetchBookMeta(lendForm.isbn, "lend")}
          placeholder="Book ISBN"
          className="rounded-xl border border-[#d2e4f8] px-3 py-2"
        />
        <input value={lendForm.title} onChange={(e) => setLendForm((p) => ({ ...p, title: e.target.value }))} placeholder="Book Title" className="rounded-xl border border-[#d2e4f8] px-3 py-2" />
        <input value={lendForm.author} onChange={(e) => setLendForm((p) => ({ ...p, author: e.target.value }))} placeholder="Book Author" className="rounded-xl border border-[#d2e4f8] px-3 py-2" />
        <input type="date" value={lendForm.lendDate} onChange={(e) => setLendForm((p) => ({ ...p, lendDate: e.target.value }))} className="rounded-xl border border-[#d2e4f8] px-3 py-2" />
        <input type="date" value={lendForm.dueDate} onChange={(e) => setLendForm((p) => ({ ...p, dueDate: e.target.value }))} className="rounded-xl border border-[#d2e4f8] px-3 py-2" />
        <select value={lendForm.status} onChange={(e) => setLendForm((p) => ({ ...p, status: e.target.value }))} className="rounded-xl border border-[#d2e4f8] px-3 py-2">
          <option>Pending</option>
          <option>Returned</option>
        </select>
        <button type="submit" onClick={(e) => addLend(e)} className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#2f78bf] px-4 py-2 text-white cursor-pointer">
          <Plus size={16} /> Add Lend
        </button>
        <p className="text-xs text-[#6789ab] md:col-span-3">{lendAutoFill}</p>
      </form>

      <div className="overflow-x-auto rounded-2xl border border-[#d7e8fa] bg-white p-4 shadow-sm">
        <table className="w-full min-w-245 text-left text-sm">
          <thead>
            <tr className="border-b border-[#e3eefb] text-[#5f83a7]">
              <th className="px-2 py-2">ID</th>
              <th className="px-2 py-2">User Email</th>
              <th className="px-2 py-2">ISBN</th>
              <th className="px-2 py-2">Title</th>
              <th className="px-2 py-2">Author</th>
              <th className="px-2 py-2">Lend Date</th>
              <th className="px-2 py-2">Due Date</th>
              <th className="px-2 py-2">Status</th>
              <th className="px-2 py-2">Action</th>
            </tr>
          </thead>
          <tbody>
            {pagedLends.map((lend) => (
              <tr key={lend.id} className="border-b border-[#eff5fd] text-[#2c5277]">
                <td className="px-2 py-2">{lend.id}</td>
                <td className="px-2 py-2">{lend.userEmail}</td>
                <td className="px-2 py-2">{lend.isbn}</td>
                <td className="px-2 py-2">{lend.title}</td>
                <td className="px-2 py-2">{lend.author}</td>
                <td className="px-2 py-2">{formatDate(lend.lendDate)}</td>
                <td className="px-2 py-2">{formatDate(lend.dueDate)}</td>
                <td className="px-2 py-2">{lend.status}</td>
                <td className="px-2 py-2">
                  <button
                    type="button"
                    disabled={String(lend.status).toLowerCase() === "returned"}
                    onClick={() => markLendReturned(lend.id)}
                    className="inline-flex items-center gap-1 rounded-lg border border-[#f4ccd0] bg-[#fff5f6] px-2 py-1 text-[#b6424f] cursor-pointer disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <Trash2 size={14} /> Mark Returned
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <Pager page={lendPage} totalPages={totalLendPages} onPrev={() => setLendPage((p) => Math.max(1, p - 1))} onNext={() => setLendPage((p) => Math.min(totalLendPages, p + 1))} />
      </div>
    </section>
  )
}

export default LendsTab
