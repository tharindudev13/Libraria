import { Plus, Trash2, Search } from "lucide-react"
import { Pager } from "./Shared"

function BooksTab({ bookForm, setBookForm, fetchBookMeta, addBook, bookAutoFill, pagedBooks, removeBook, bookPage, totalBookPages, setBookPage, searchBook, setSearchBook }) {
     

    return (
    <section className="space-y-6">
      <h1 className="text-2xl font-semibold text-[#173e66]">Books</h1>

      <div className="flex items-center rounded-xl border border-[#d2e4f8] bg-white px-3 py-2">
        <Search size={16} className="text-[#5f83a7]" />
        <input value={searchBook} onChange={(e) => setSearchBook(e.target.value)} placeholder="Search books by ISBN, title, or author..." className="ml-2 flex-1 outline-none" />
      </div>

      <form onSubmit={addBook} className="grid gap-3 rounded-2xl border border-[#d7e8fa] bg-white p-5 shadow-sm md:grid-cols-3">
        <input
          value={bookForm.isbn}
          onChange={(e) => setBookForm((p) => ({ ...p, isbn: e.target.value }))}
          onBlur={() => fetchBookMeta(bookForm.isbn, "book")}
          placeholder="ISBN"
          className="rounded-xl border border-[#d2e4f8] px-3 py-2"
        />
        <input value={bookForm.title} onChange={(e) => setBookForm((p) => ({ ...p, title: e.target.value }))} placeholder="Title" className="rounded-xl border border-[#d2e4f8] px-3 py-2" />
        <input value={bookForm.author} onChange={(e) => setBookForm((p) => ({ ...p, author: e.target.value }))} placeholder="Author" className="rounded-xl border border-[#d2e4f8] px-3 py-2" />
        <input value={bookForm.category} onChange={(e) => setBookForm((p) => ({ ...p, category: e.target.value }))} placeholder="Category" className="rounded-xl border border-[#d2e4f8] px-3 py-2" />
        <input type="number" value={bookForm.totalCopies} onChange={(e) => setBookForm((p) => ({ ...p, totalCopies: e.target.value }))} placeholder="Total Copies" className="rounded-xl border border-[#d2e4f8] px-3 py-2" />
        <button type="submit" onClick={(e) => addBook(e)} className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#2f78bf] px-4 py-2 text-white cursor-pointer">
          <Plus size={16} /> Add Book
        </button>
        <p className="text-xs text-[#6789ab] md:col-span-3">{bookAutoFill}</p>
      </form>

      <div className="overflow-x-auto rounded-2xl border border-[#d7e8fa] bg-white p-4 shadow-sm">
        <table className="w-full min-w-230 text-left text-sm">
          <thead>
            <tr className="border-b border-[#e3eefb] text-[#5f83a7]">
              <th className="px-2 py-2">ISBN</th>
              <th className="px-2 py-2">Title</th>
              <th className="px-2 py-2">Author</th>
              <th className="px-2 py-2">Category</th>
              <th className="px-2 py-2">Total Copies</th>
              <th className="px-2 py-2">Action</th>
            </tr>
          </thead>
          <tbody>
            {pagedBooks.map((book) => (
              <tr key={book.isbn} className="border-b border-[#eff5fd] text-[#2c5277]">
                <td className="px-2 py-2">{book.isbn}</td>
                <td className="px-2 py-2">{book.title}</td>
                <td className="px-2 py-2">{book.author}</td>
                <td className="px-2 py-2">{book.category}</td>
                <td className="px-2 py-2">{book.totalCopies}</td>
                <td className="px-2 py-2">
                  <button type="button" onClick={() => removeBook(book.isbn)} className="inline-flex items-center gap-1 rounded-lg border border-[#f4ccd0] bg-[#fff5f6] px-2 py-1 text-[#b6424f] cursor-pointer">
                    <Trash2 size={14} /> Remove
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <Pager page={bookPage} totalPages={totalBookPages} onPrev={() => setBookPage((p) => Math.max(1, p - 1))} onNext={() => setBookPage((p) => Math.min(totalBookPages, p + 1))} />
      </div>
    </section>
  )
}

export default BooksTab
