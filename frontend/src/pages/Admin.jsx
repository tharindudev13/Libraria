import { BookOpen, Handshake, House, UserCircle, UserCog, Users } from "lucide-react"
import HomeTab from "./adminTabs/HomeTab"
import UsersTab from "./adminTabs/UsersTab"
import BooksTab from "./adminTabs/BooksTab"
import LendsTab from "./adminTabs/LendsTab"
import AdminsTab from "./adminTabs/AdminsTab"
import ProfileTab from "./adminTabs/ProfileTab"
import useAdminDashboard from "./adminTabs/useAdminDashboard"
import { formatDate } from "./adminTabs/dashboardUtils"

const TABS = [
  { key: "home", label: "Home", icon: House },
  { key: "users", label: "Users", icon: Users },
  { key: "books", label: "Books", icon: BookOpen },
  { key: "lends", label: "Lends", icon: Handshake },
  { key: "admins", label: "Admins", icon: UserCog },
  { key: "profile", label: "Profile", icon: UserCircle }
]

function Admin() {
  const {
    activeTab,
    setActiveTab,
    users,
    books,
    lends,
    admins,
    dashboardSummary,
    userPage,
    setUserPage,
    bookPage,
    setBookPage,
    lendPage,
    setLendPage,
    adminPage,
    setAdminPage,
    bookAutoFill,
    lendAutoFill,
    userForm,
    setUserForm,
    bookForm,
    setBookForm,
    lendForm,
    setLendForm,
    adminForm,
    setAdminForm,
    searchUser,
    setSearchUser,
    searchBook,
    setSearchBook,
    searchLend,
    setSearchLend,
    searchAdmin,
    setSearchAdmin,
    adminToken,
    profileAdmin,
    totalUserPages,
    totalBookPages,
    totalLendPages,
    totalAdminPages,
    pagedUsers,
    pagedBooks,
    pagedLends,
    pagedAdmins,
    fetchBookMeta,
    addUser,
    addBook,
    addLend,
    addAdmin,
    removeUser,
    removeBook,
    markLendReturned,
    removeAdmin
  } = useAdminDashboard()

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,#e9f4ff,#f8fcff_45%,#edf6ff)] text-[#1b436a]">
      <aside className="fixed left-0 top-0 z-20 hidden h-screen w-64 flex-col border-r border-[#cfe2f6] bg-white/95 px-4 py-5 shadow-[8px_0_30px_-24px_rgba(28,74,123,0.4)] md:flex">
        <div className="mb-5 rounded-xl border border-[#d8e8fa] bg-[#f2f8ff] p-3">
          <p className="text-xs uppercase tracking-[0.12em] text-[#6a8fb2]">Libraria</p>
          <h2 className="mt-1 text-lg font-semibold text-[#183f67]">Admin Panel</h2>
        </div>
        <nav className="flex flex-1 flex-col gap-2">
          {TABS.map((tab) => {
            const Icon = tab.icon
            const selected = tab.key === activeTab
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setActiveTab(tab.key)}
                className={`inline-flex items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition ${selected ? "bg-[#2f78bf] text-white shadow-md" : "bg-white text-[#2d547c] hover:bg-[#eef6ff]"}`}
              >
                <Icon size={17} />
                {tab.label}
              </button>
            )
          })}
        </nav>
      </aside>

      <div className="md:ml-64">
        <div className="sticky top-0 z-10 border-b border-[#d4e7fa] bg-white/85 px-4 py-3 backdrop-blur md:hidden">
          <div className="flex gap-2 overflow-x-auto">
            {TABS.map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setActiveTab(tab.key)}
                className={`whitespace-nowrap rounded-full border px-3 py-1.5 text-sm ${activeTab === tab.key ? "border-[#2f78bf] bg-[#2f78bf] text-white" : "border-[#d2e4f8] bg-white text-[#2f5f8f]"}`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <main className="mx-auto max-w-7xl px-4 py-6 md:px-8 md:py-8">
          {activeTab === "home" && <HomeTab users={users} books={books} lends={lends} admins={admins} dashboardSummary={dashboardSummary} formatDate={formatDate} onSwitchTab={setActiveTab} />}
          {activeTab === "users" && <UsersTab userForm={userForm} setUserForm={setUserForm} addUser={addUser} pagedUsers={pagedUsers} formatDate={formatDate} removeUser={removeUser} userPage={userPage} totalUserPages={totalUserPages} setUserPage={setUserPage} searchUser={searchUser} setSearchUser={setSearchUser} />}
          {activeTab === "books" && <BooksTab bookForm={bookForm} setBookForm={setBookForm} fetchBookMeta={fetchBookMeta} addBook={addBook} bookAutoFill={bookAutoFill} pagedBooks={pagedBooks} removeBook={removeBook} bookPage={bookPage} totalBookPages={totalBookPages} setBookPage={setBookPage} searchBook={searchBook} setSearchBook={setSearchBook} />}
          {activeTab === "lends" && <LendsTab lendForm={lendForm} setLendForm={setLendForm} fetchBookMeta={fetchBookMeta} addLend={addLend} lendAutoFill={lendAutoFill} pagedLends={pagedLends} formatDate={formatDate} markLendReturned={markLendReturned} lendPage={lendPage} totalLendPages={totalLendPages} setLendPage={setLendPage} searchLend={searchLend} setSearchLend={setSearchLend} />}
          {activeTab === "admins" && <AdminsTab adminForm={adminForm} setAdminForm={setAdminForm} addAdmin={addAdmin} pagedAdmins={pagedAdmins} formatDate={formatDate} removeAdmin={removeAdmin} adminPage={adminPage} totalAdminPages={totalAdminPages} setAdminPage={setAdminPage} searchAdmin={searchAdmin} setSearchAdmin={setSearchAdmin} />}
          {activeTab === "profile" && <ProfileTab profileAdmin={profileAdmin} formatDate={formatDate} adminToken={adminToken} />}
        </main>
      </div>
    </div>
  )
}

export default Admin
