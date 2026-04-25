import { Plus, Trash2, Search } from "lucide-react"
import { Pager } from "./Shared"

function UsersTab({ userForm, setUserForm, addUser, pagedUsers, formatDate, removeUser, userPage, totalUserPages, setUserPage, searchUser, setSearchUser }) {
  return (
    <section className="space-y-6">
      <h1 className="text-2xl font-semibold text-[#173e66]">Users</h1>

      <div className="flex items-center rounded-xl border border-[#d2e4f8] bg-white px-3 py-2">
        <Search size={16} className="text-[#5f83a7]" />
        <input value={searchUser} onChange={(e) => setSearchUser(e.target.value)} placeholder="Search users by email or name..." className="ml-2 flex-1 outline-none" />
      </div>

      <form onSubmit={addUser} className="grid gap-3 rounded-2xl border border-[#d7e8fa] bg-white p-5 shadow-sm md:grid-cols-3">
        <input value={userForm.fName} onChange={(e) => setUserForm((p) => ({ ...p, fName: e.target.value }))} placeholder="First Name" className="rounded-xl border border-[#d2e4f8] px-3 py-2" />
        <input value={userForm.lName} onChange={(e) => setUserForm((p) => ({ ...p, lName: e.target.value }))} placeholder="Last Name" className="rounded-xl border border-[#d2e4f8] px-3 py-2" />
        <input type="email" value={userForm.email} onChange={(e) => setUserForm((p) => ({ ...p, email: e.target.value }))} placeholder="Email" className="rounded-xl border border-[#d2e4f8] px-3 py-2" />
        <input type="password" value={userForm.password} onChange={(e) => setUserForm((p) => ({ ...p, password: e.target.value }))} placeholder="Password" className="rounded-xl border border-[#d2e4f8] px-3 py-2" />
        <input value={userForm.address} onChange={(e) => setUserForm((p) => ({ ...p, address: e.target.value }))} placeholder="Address" className="rounded-xl border border-[#d2e4f8] px-3 py-2" />
        <input value={userForm.phone} onChange={(e) => setUserForm((p) => ({ ...p, phone: e.target.value }))} placeholder="Phone" className="rounded-xl border border-[#d2e4f8] px-3 py-2" />
        <button type="submit" onClick={(e) => addUser(e)} className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#2f78bf] px-4 py-2 text-white md:col-span-3 cursor-pointer">
          <Plus size={16} /> Add User
        </button>
      </form>

      <div className="overflow-x-auto rounded-2xl border border-[#d7e8fa] bg-white p-4 shadow-sm">
        <table className="w-full min-w-225 text-left text-sm">
          <thead>
            <tr className="border-b border-[#e3eefb] text-[#5f83a7]">
              <th className="px-2 py-2">ID</th>
              <th className="px-2 py-2">Full Name</th>
              <th className="px-2 py-2">Email</th>
              <th className="px-2 py-2">Date Joined</th>
              <th className="px-2 py-2">Pending Lends</th>
              <th className="px-2 py-2">Action</th>
            </tr>
          </thead>
          <tbody>
            {pagedUsers.map((user) => (
              <tr key={user.id} className="border-b border-[#eff5fd] text-[#2c5277]">
                <td className="px-2 py-2">{user.id}</td>
                <td className="px-2 py-2">{user.fName} {user.lName}</td>
                <td className="px-2 py-2">{user.email}</td>
                <td className="px-2 py-2">{formatDate(user.joinedAt)}</td>
                <td className="px-2 py-2">{user.pendingLends ?? 0}</td>
                <td className="px-2 py-2">
                  <button type="button" onClick={() => removeUser(user.email)} className="inline-flex items-center gap-1 rounded-lg border border-[#f4ccd0] bg-[#fff5f6] px-2 py-1 text-[#b6424f] cursor-pointer">
                    <Trash2 size={14} /> Remove
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <Pager page={userPage} totalPages={totalUserPages} onPrev={() => setUserPage((p) => Math.max(1, p - 1))} onNext={() => setUserPage((p) => Math.min(totalUserPages, p + 1))} />
      </div>
    </section>
  )
}

export default UsersTab
