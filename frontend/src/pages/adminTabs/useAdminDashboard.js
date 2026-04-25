import { useCallback, useEffect, useMemo, useState } from "react"
import { decodeJwtPayload, toDateInput } from "./dashboardUtils"

const API_BASE = "http://localhost:8090/api/v1/admin"

const authHeaders = () => {
  const token = localStorage.getItem("admin_token")
  return {
    Authorization: `Bearer ${token}`,
    "Content-Type": "application/json"
  }
}

function useAdminDashboard() {
  const [activeTab, setActiveTab] = useState("home")

  const [users, setUsers] = useState([])
  const [books, setBooks] = useState([])
  const [lends, setLends] = useState([])
  const [admins, setAdmins] = useState([])

  const [dashboardSummary, setDashboardSummary] = useState({
    totalUsers: 0,
    totalBooks: 0,
    totalLends: 0,
    recentUsers: [],
    recentBooks: [],
    recentLends: [],
    recentAdmins: []
  })

  const [userPage, setUserPage] = useState(1)
  const [bookPage, setBookPage] = useState(1)
  const [lendPage, setLendPage] = useState(1)
  const [adminPage, setAdminPage] = useState(1)

  const [bookAutoFill, setBookAutoFill] = useState("")
  const [lendAutoFill, setLendAutoFill] = useState("")

  const [userForm, setUserForm] = useState({ fName: "", lName: "", email: "", password: "", address: "", phone: "" })
  const [bookForm, setBookForm] = useState({ isbn: "", title: "", author: "", category: "", totalCopies: "" })
  const [lendForm, setLendForm] = useState({
    userEmail: "",
    isbn: "",
    title: "",
    author: "",
    lendDate: toDateInput(),
    dueDate: toDateInput(),
    status: "Pending"
  })
  const [adminForm, setAdminForm] = useState({ fullName: "", email: "", password: "" })

  const [searchUser, setSearchUser] = useState("")
  const [searchBook, setSearchBook] = useState("")
  const [searchLend, setSearchLend] = useState("")
  const [searchAdmin, setSearchAdmin] = useState("")

  const adminToken = localStorage.getItem("admin_token")
  const payload = decodeJwtPayload(adminToken)
  const loggedAdminEmail = payload?.sub || payload?.email || "admin@libraria.com"
  const [profileAdmin, setProfileAdmin] = useState({
    id: loggedAdminEmail,
    fullName: "Library Administrator",
    email: loggedAdminEmail,
    joinedAt: "-"
  })

  const filteredUsers = useMemo(() => users.filter(u => u.email.toLowerCase().includes(searchUser.toLowerCase()) || `${u.fName} ${u.lName}`.toLowerCase().includes(searchUser.toLowerCase())), [users, searchUser])
  const filteredBooks = useMemo(() => books.filter(b => b.isbn.toLowerCase().includes(searchBook.toLowerCase()) || b.title.toLowerCase().includes(searchBook.toLowerCase()) || b.author.toLowerCase().includes(searchBook.toLowerCase())), [books, searchBook])
  const filteredLends = useMemo(() => lends.filter(l => l.userEmail.toLowerCase().includes(searchLend.toLowerCase()) || l.isbn.toLowerCase().includes(searchLend.toLowerCase()) || l.title.toLowerCase().includes(searchLend.toLowerCase())), [lends, searchLend])
  const filteredAdmins = useMemo(() => admins.filter(a => a.email.toLowerCase().includes(searchAdmin.toLowerCase()) || `${a.fName} ${a.lName}`.toLowerCase().includes(searchAdmin.toLowerCase())), [admins, searchAdmin])

  const totalUserPages = Math.max(1, Math.ceil(filteredUsers.length / 10))
  const totalBookPages = Math.max(1, Math.ceil(filteredBooks.length / 10))
  const totalLendPages = Math.max(1, Math.ceil(filteredLends.length / 10))
  const totalAdminPages = Math.max(1, Math.ceil(filteredAdmins.length / 10))

  const safeUserPage = Math.min(userPage, totalUserPages)
  const safeBookPage = Math.min(bookPage, totalBookPages)
  const safeLendPage = Math.min(lendPage, totalLendPages)
  const safeAdminPage = Math.min(adminPage, totalAdminPages)

  const pagedUsers = useMemo(() => filteredUsers.slice((safeUserPage - 1) * 10, safeUserPage * 10), [filteredUsers, safeUserPage])
  const pagedBooks = useMemo(() => filteredBooks.slice((safeBookPage - 1) * 10, safeBookPage * 10), [filteredBooks, safeBookPage])
  const pagedLends = useMemo(() => filteredLends.slice((safeLendPage - 1) * 10, safeLendPage * 10), [filteredLends, safeLendPage])
  const pagedAdmins = useMemo(() => filteredAdmins.slice((safeAdminPage - 1) * 10, safeAdminPage * 10), [filteredAdmins, safeAdminPage])

  const mapUser = (user) => ({
    id: user.email,
    fName: user.fName || "",
    lName: user.lName || "",
    email: user.email,
    joinedAt: "-",
    pendingLends: user.pendingLends ?? 0,
    role: user.role
  })

  const mapBook = (book) => ({
    isbn: book.isbn,
    title: book.title,
    author: book.author,
    category: book.category,
    totalCopies: book.totalCopies ?? 0,
    availableCopies: book.availableCopies ?? 0
  })

  const mapLend = (lend) => ({
    id: lend.lendId,
    userEmail: lend.email,
    isbn: lend.isbn,
    title: lend.title || "-",
    author: lend.author || "-",
    lendDate: lend.lendDate,
    dueDate: lend.dueDate,
    status: lend.status
  })

  const mapAdmin = (admin) => ({
    id: admin.email,
    fullName: `${admin.fName || ""} ${admin.lName || ""}`.trim() || admin.email,
    email: admin.email,
    joinedAt: "-"
  })

  const refreshDashboard = useCallback(async () => {
    try {
      const response = await fetch(`${API_BASE}/dashboard`, {
        headers: authHeaders()
      })
      if (!response.ok) return
      const payload = await response.json()
      setDashboardSummary({
        totalUsers: payload.totalUsers ?? 0,
        totalBooks: payload.totalBooks ?? 0,
        totalLends: payload.totalLends ?? 0,
        recentUsers: payload.recentUsers || [],
        recentBooks: payload.recentBooks || [],
        recentLends: payload.recentLends || [],
        recentAdmins: payload.recentAdmins || []
      })
    } catch {
      // Keep previous summary on network errors
    }
  }, [])

  const refreshUsers = useCallback(async () => {
    const response = await fetch(`${API_BASE}/users?page=0&size=500`, {
      headers: authHeaders()
    })
    if (!response.ok) return
    const payload = await response.json()
    const mapped = (payload.content || []).map(mapUser)
    setUsers(mapped)
    setUserPage((current) => Math.min(current, Math.max(1, Math.ceil(mapped.length / 10))))
  }, [])

  const refreshBooks = useCallback(async () => {
    const response = await fetch(`${API_BASE}/books?page=0&size=500`, {
      headers: authHeaders()
    })
    if (!response.ok) return
    const payload = await response.json()
    const mapped = (payload.content || []).map(mapBook)
    setBooks(mapped)
    setBookPage((current) => Math.min(current, Math.max(1, Math.ceil(mapped.length / 10))))
  }, [])

  const refreshLends = useCallback(async () => {
    const response = await fetch(`${API_BASE}/lends?page=0&size=500`, {
      headers: authHeaders()
    })
    console.log("[DEBUG] Lends response status:", response.status)
    if (!response.ok) {
      console.log("[DEBUG] Lends fetch failed with status:", response.status)
      return
    }
    const payload = await response.json()
    console.log("[DEBUG] Lends payload:", payload)
    const mapped = (payload.content || []).map(mapLend)
    console.log("[DEBUG] Mapped lends:", mapped)
    setLends(mapped)
    setLendPage((current) => Math.min(current, Math.max(1, Math.ceil(mapped.length / 10))))
  }, [])

  const refreshAdmins = useCallback(async () => {
    const response = await fetch(`${API_BASE}/admins?page=0&size=500`, {
      headers: authHeaders()
    })
    if (!response.ok) return
    const payload = await response.json()
    const mapped = (payload.content || []).map(mapAdmin)
    setAdmins(mapped)
    setAdminPage((current) => Math.min(current, Math.max(1, Math.ceil(mapped.length / 10))))
  }, [])

  const refreshProfile = useCallback(async () => {
    try {
      const response = await fetch(`${API_BASE}/profile/${encodeURIComponent(loggedAdminEmail)}`, {
        headers: authHeaders()
      })
      if (!response.ok) return
      const admin = await response.json()
      setProfileAdmin({
        id: admin.email,
        fullName: `${admin.fName || ""} ${admin.lName || ""}`.trim() || admin.email,
        email: admin.email,
        joinedAt: "-"
      })
    } catch {
      // Keep fallback profile
    }
  }, [loggedAdminEmail])

  const refreshAllAdminData = useCallback(async () => {
    await Promise.all([
      refreshUsers(),
      refreshBooks(),
      refreshLends(),
      refreshAdmins(),
      refreshDashboard(),
      refreshProfile()
    ])
  }, [refreshUsers, refreshBooks, refreshLends, refreshAdmins, refreshDashboard, refreshProfile])

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      refreshAllAdminData()
    }, 0)

    return () => clearTimeout(timeoutId)
  }, [refreshAllAdminData])

  const fetchBookMeta = async (isbn, target = "book") => {
    if (!isbn) return
    const clean = isbn.trim()
    try {
      const response = await fetch(`https://openlibrary.org/isbn/${clean}.json`)
      if (!response.ok) {
        if (target === "book") setBookAutoFill("Could not fetch details for this ISBN.")
        else setLendAutoFill("Could not fetch details for this ISBN.")
        return
      }

      const data = await response.json()
      let authorName = ""
      if (Array.isArray(data.authors) && data.authors.length > 0 && data.authors[0].key) {
        const authorRes = await fetch(`https://openlibrary.org${data.authors[0].key}.json`)
        if (authorRes.ok) {
          const authorData = await authorRes.json()
          authorName = authorData?.name || ""
        }
      }

      if (target === "book") {
        setBookForm((prev) => ({ ...prev, title: prev.title || data.title || "", author: prev.author || authorName || "" }))
        setBookAutoFill("Title and author auto-filled from ISBN.")
      } else {
        setLendForm((prev) => ({ ...prev, title: prev.title || data.title || "", author: prev.author || authorName || "" }))
        setLendAutoFill("Title and author auto-filled from ISBN.")
      }
    } catch {
      if (target === "book") setBookAutoFill("ISBN lookup failed. Check network and try again.")
      else setLendAutoFill("ISBN lookup failed. Check network and try again.")
    }
  }

  const addUser = async (e) => {
    console.log("[DEBUG] addUser called", e)
    e.preventDefault()
    console.log("[DEBUG] userForm:", userForm)
    if (!userForm.fName || !userForm.lName || !userForm.email || !userForm.password) {
      console.log("[DEBUG] Validation failed - missing required fields")
      return
    }
    console.log("[DEBUG] Validation passed - calling API")
    try {
      const response = await fetch(`${API_BASE}/users`, {
        method: "POST",
        headers: authHeaders(),
        body: JSON.stringify({
          email: userForm.email,
          password: userForm.password,
          fName: userForm.fName,
          lName: userForm.lName,
          Address: userForm.address,
          phone: userForm.phone ? Number(userForm.phone) : null
        })
      })
      console.log("[DEBUG] API response:", response.status)
      if (!response.ok) {
        const errorText = await response.text()
        console.error(`Failed to add user: ${response.status}`, errorText)
        return
      }
      console.log("[DEBUG] User added successfully")
      setUserForm({ fName: "", lName: "", email: "", password: "", address: "", phone: "" })
      await Promise.all([refreshUsers(), refreshDashboard()])
    } catch (err) {
      console.error("Error adding user:", err)
    }
  }

  const addBook = async (e) => {
    console.log("[DEBUG] addBook called", e)
    e.preventDefault()
    console.log("[DEBUG] bookForm:", bookForm)
    if (!bookForm.isbn || !bookForm.title || !bookForm.author || !bookForm.totalCopies) {
      console.log("[DEBUG] Validation failed - missing required fields")
      return
    }
    console.log("[DEBUG] Validation passed - calling API")
    try {
      const response = await fetch(`${API_BASE}/books`, {
        method: "POST",
        headers: authHeaders(),
        body: JSON.stringify({
          isbn: bookForm.isbn,
          title: bookForm.title,
          author: bookForm.author,
          category: bookForm.category || "General",
          total_copies: Number(bookForm.totalCopies),
          available_copies: Number(bookForm.totalCopies)
        })
      })
      console.log("[DEBUG] API response:", response.status)
      if (!response.ok) {
        const errorText = await response.text()
        console.error(`Failed to add book: ${response.status}`, errorText)
        return
      }
      console.log("[DEBUG] Book added successfully")
      setBookForm({ isbn: "", title: "", author: "", category: "", totalCopies: "" })
      setBookAutoFill("")
      await Promise.all([refreshBooks(), refreshDashboard()])
    } catch (err) {
      console.error("Error adding book:", err)
    }
  }

  const addLend = async (e) => {
    e.preventDefault()
    if (!lendForm.userEmail || !lendForm.isbn || !lendForm.lendDate || !lendForm.dueDate) return

    try {
      const response = await fetch(`${API_BASE}/lends`, {
        method: "POST",
        headers: authHeaders(),
        body: JSON.stringify({
          userEmail: lendForm.userEmail,
          isbn: lendForm.isbn,
          title: lendForm.title || "",
          lendDate: lendForm.lendDate,
          dueDate: lendForm.dueDate,
          status: lendForm.status
        })
      })
      if (!response.ok) {
        const errorText = await response.text()
        console.error(`Failed to add lend: ${response.status}`, errorText)
        return
      }
      setLendForm({
        userEmail: "",
        isbn: "",
        title: "",
        author: "",
        lendDate: toDateInput(),
        dueDate: toDateInput(new Date(Date.now() + 1000 * 60 * 60 * 24 * 14)),
        status: "Pending"
      })
      setLendAutoFill("")
      await Promise.all([refreshLends(), refreshDashboard()])
    } catch (err) {
      console.error("Error adding lend:", err)
    }
  }

  const addAdmin = async (e) => {
    e.preventDefault()
    if (!adminForm.fullName || !adminForm.email || !adminForm.password) return

    try {
      const chunks = adminForm.fullName.trim().split(/\s+/)
      const fName = chunks.shift() || ""
      const lName = chunks.join(" ")

      const response = await fetch(`${API_BASE}/admins`, {
        method: "POST",
        headers: authHeaders(),
        body: JSON.stringify({
          email: adminForm.email,
          password: adminForm.password,
          fName,
          lName
        })
      })
      if (!response.ok) {
        const errorText = await response.text()
        console.error(`Failed to add admin: ${response.status}`, errorText)
        return
      }
      setAdminForm({ fullName: "", email: "", password: "" })
      await Promise.all([refreshAdmins(), refreshDashboard()])
    } catch (err) {
      console.error("Error adding admin:", err)
    }
  }

  const removeUser = async (email) => {
    await fetch(`${API_BASE}/users/${encodeURIComponent(email)}`, {
      method: "DELETE",
      headers: authHeaders()
    })
    await Promise.all([refreshUsers(), refreshDashboard()])
  }

  const removeBook = async (isbn) => {
    await fetch(`${API_BASE}/books/${encodeURIComponent(isbn)}`, {
      method: "DELETE",
      headers: authHeaders()
    })
    await Promise.all([refreshBooks(), refreshDashboard()])
  }

  const markLendReturned = async (lendId) => {
    await fetch(`${API_BASE}/lends/${lendId}/return`, {
      method: "PUT",
      headers: authHeaders()
    })
    await Promise.all([refreshLends(), refreshDashboard()])
  }

  const removeAdmin = async (email) => {
    await fetch(`${API_BASE}/admins/${encodeURIComponent(email)}`, {
      method: "DELETE",
      headers: authHeaders()
    })
    await Promise.all([refreshAdmins(), refreshDashboard()])
  }

  return {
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
  }
}

export default useAdminDashboard
