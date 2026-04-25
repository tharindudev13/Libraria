function ProfileTab({ profileAdmin, formatDate, adminToken }) {
  return (
    <section className="space-y-5">
      <h1 className="text-2xl font-semibold text-[#173e66]">Admin Profile</h1>
      <div className="rounded-2xl border border-[#d8e8fa] bg-white p-6 shadow-sm">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <p className="text-xs uppercase tracking-widest text-[#7093b5]">Admin ID</p>
            <p className="mt-1 text-lg font-medium text-[#1f496f]">{profileAdmin.id}</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-widest text-[#7093b5]">Full Name</p>
            <p className="mt-1 text-lg font-medium text-[#1f496f]">{profileAdmin.fullName}</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-widest text-[#7093b5]">Email</p>
            <p className="mt-1 text-lg font-medium text-[#1f496f]">{profileAdmin.email}</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-widest text-[#7093b5]">Date Joined</p>
            <p className="mt-1 text-lg font-medium text-[#1f496f]">{formatDate(profileAdmin.joinedAt)}</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-widest text-[#7093b5]">Role</p>
            <p className="mt-1 text-lg font-medium text-[#1f496f]">ADMIN</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-widest text-[#7093b5]">Session Token</p>
            <p className="mt-1 text-sm text-[#47698c]">{adminToken ? "Available" : "Not Found"}</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ProfileTab
