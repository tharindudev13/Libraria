import { Sparkles } from "lucide-react"
import { DashboardTable, StatCard } from "./Shared"

function HomeTab({ users, books, lends, admins, dashboardSummary, formatDate, onSwitchTab }) {
  const fallbackUsers = [...users].slice(0, 5).map((u) => ({
    id: u.id,
    fullName: `${u.fName} ${u.lName}`,
    email: u.email,
    joinedAt: formatDate(u.joinedAt),
    pendingLends: u.pendingLends ?? 0
  }))

  const fallbackBooks = [...books].slice(0, 5).map((b) => ({
    isbn: b.isbn,
    title: b.title,
    author: b.author,
    category: b.category,
    totalCopies: b.totalCopies
  }))

  const fallbackLends = [...lends].slice(0, 5).map((l) => ({
    id: l.id,
    userEmail: l.userEmail,
    isbn: l.isbn,
    lendDate: formatDate(l.lendDate),
    status: l.status
  }))

  const fallbackAdmins = [...admins].slice(0, 5).map((a) => ({
    id: a.id,
    fullName: a.fullName,
    email: a.email,
    joinedAt: formatDate(a.joinedAt)
  }))

  const recentUsers = dashboardSummary?.recentUsers?.length ? dashboardSummary.recentUsers : fallbackUsers
  const recentBooks = dashboardSummary?.recentBooks?.length ? dashboardSummary.recentBooks : fallbackBooks
  const recentLends = dashboardSummary?.recentLends?.length ? dashboardSummary.recentLends : fallbackLends
  const recentAdmins = dashboardSummary?.recentAdmins?.length ? dashboardSummary.recentAdmins : fallbackAdmins

  const totalUsers = dashboardSummary?.totalUsers ?? users.length
  const totalBooks = dashboardSummary?.totalBooks ?? books.length
  const totalLends = dashboardSummary?.totalLends ?? lends.length

  return (
    <section className="space-y-6">
      <div className="flex items-center gap-2 text-[#2d608f]">
        <Sparkles size={17} />
        <h1 className="text-2xl font-semibold text-[#173e66]">Dashboard Home</h1>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Total Users" value={totalUsers} />
        <StatCard label="Total Books" value={totalBooks} />
        <StatCard label="Total Lends" value={totalLends} />
      </div>

      <DashboardTable
        title="5 Recently Added Users"
        linkLabel="Go to Users tab"
        onLinkClick={() => onSwitchTab("users")}
        columns={[
          { key: "id", label: "ID" },
          { key: "fullName", label: "Full Name" },
          { key: "email", label: "Email" },
          { key: "joinedAt", label: "Date Joined" },
          { key: "pendingLends", label: "Pending Lends" }
        ]}
        rows={recentUsers}
      />

      <DashboardTable
        title="5 Recently Added Books"
        linkLabel="Go to Books tab"
        onLinkClick={() => onSwitchTab("books")}
        columns={[
          { key: "isbn", label: "ISBN" },
          { key: "title", label: "Title" },
          { key: "author", label: "Author" },
          { key: "category", label: "Category" },
          { key: "totalCopies", label: "Total Copies" }
        ]}
        rows={recentBooks}
      />

      <DashboardTable
        title="5 Recent Lends"
        linkLabel="Go to Lends tab"
        onLinkClick={() => onSwitchTab("lends")}
        columns={[
          { key: "id", label: "ID" },
          { key: "userEmail", label: "User Email" },
          { key: "isbn", label: "ISBN" },
          { key: "lendDate", label: "Lend Date" },
          { key: "status", label: "Status" }
        ]}
        rows={recentLends}
      />

      <DashboardTable
        title="5 Recently Added Admins"
        linkLabel="Go to Admins tab"
        onLinkClick={() => onSwitchTab("admins")}
        columns={[
          { key: "id", label: "ID" },
          { key: "fullName", label: "Full Name" },
          { key: "email", label: "Email" },
          { key: "joinedAt", label: "Date Joined" }
        ]}
        rows={recentAdmins}
      />
    </section>
  )
}

export default HomeTab
