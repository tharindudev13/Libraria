import { Plus, Trash2, Search } from "lucide-react"
import { Pager } from "./Shared"

function AdminsTab({ adminForm, setAdminForm, addAdmin, pagedAdmins, formatDate, removeAdmin, adminPage, totalAdminPages, setAdminPage, searchAdmin, setSearchAdmin }) {
  return (
    <section className="space-y-6">
      <h1 className="text-2xl font-semibold text-[#173e66]">Admins</h1>

      <div className="flex items-center rounded-xl border border-[#d2e4f8] bg-white px-3 py-2">
        <Search size={16} className="text-[#5f83a7]" />
        <input value={searchAdmin} onChange={(e) => setSearchAdmin(e.target.value)} placeholder="Search admins by email or name..." className="ml-2 flex-1 outline-none" />
      </div>

      <form onSubmit={addAdmin} className="grid gap-3 rounded-2xl border border-[#d7e8fa] bg-white p-5 shadow-sm md:grid-cols-3">
        <input value={adminForm.fullName} onChange={(e) => setAdminForm((p) => ({ ...p, fullName: e.target.value }))} placeholder="Full Name" className="rounded-xl border border-[#d2e4f8] px-3 py-2" />
        <input type="email" value={adminForm.email} onChange={(e) => setAdminForm((p) => ({ ...p, email: e.target.value }))} placeholder="Admin Email" className="rounded-xl border border-[#d2e4f8] px-3 py-2" />
        <input type="password" value={adminForm.password} onChange={(e) => setAdminForm((p) => ({ ...p, password: e.target.value }))} placeholder="Password" className="rounded-xl border border-[#d2e4f8] px-3 py-2" />
        <button type="submit" onClick={(e) => addAdmin(e)} className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#2f78bf] px-4 py-2 text-white md:col-span-3 cursor-pointer">
          <Plus size={16} /> Add Admin
        </button>
      </form>

      <div className="overflow-x-auto rounded-2xl border border-[#d7e8fa] bg-white p-4 shadow-sm">
        <table className="w-full min-w-215 text-left text-sm">
          <thead>
            <tr className="border-b border-[#e3eefb] text-[#5f83a7]">
              <th className="px-2 py-2">ID</th>
              <th className="px-2 py-2">Full Name</th>
              <th className="px-2 py-2">Email</th>
              <th className="px-2 py-2">Date Joined</th>
              <th className="px-2 py-2">Action</th>
            </tr>
          </thead>
          <tbody>
            {pagedAdmins.map((admin) => (
              <tr key={admin.id} className="border-b border-[#eff5fd] text-[#2c5277]">
                <td className="px-2 py-2">{admin.id}</td>
                <td className="px-2 py-2">{admin.fullName}</td>
                <td className="px-2 py-2">{admin.email}</td>
                <td className="px-2 py-2">{formatDate(admin.joinedAt)}</td>
                <td className="px-2 py-2">
                  <button type="button" onClick={() => removeAdmin(admin.email)} className="inline-flex items-center gap-1 rounded-lg border border-[#f4ccd0] bg-[#fff5f6] px-2 py-1 text-[#b6424f] cursor-pointer">
                    <Trash2 size={14} /> Remove
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <Pager page={adminPage} totalPages={totalAdminPages} onPrev={() => setAdminPage((p) => Math.max(1, p - 1))} onNext={() => setAdminPage((p) => Math.min(totalAdminPages, p + 1))} />
      </div>
    </section>
  )
}

export default AdminsTab
