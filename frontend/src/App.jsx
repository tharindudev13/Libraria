import { createBrowserRouter, createRoutesFromElements,Route, RouterProvider } from "react-router";
import RootLayout from "./layouts/RootLayout";
import Home from "./pages/Home";
import Profile from "./pages/Profile";
import Admin from "./pages/Admin";
import Login from "./pages/Login";
import { useSelector } from "react-redux";
import Categories from "./pages/Categories";
import AdminLogin from "./pages/AdminLogin";
import AdminLayout from "./layouts/AdminLayout";

function App(){

  const books = useSelector((state) => {return state.book.books})
  
  const categories = books.reduce((acc, book) => {
        const cat = book.category || "General";
        if (!acc[cat]) acc[cat] = [];
        acc[cat].push(book);
        return acc;
    }, {});

    
  
  const router = createBrowserRouter(
    createRoutesFromElements(
      <>
        <Route path='/' element={<RootLayout />}>
          <Route index element = {<Home />} />
          <Route path="profile" element={<Profile />} />
          <Route path="login" element={<Login/>} />
          {Object.keys(categories).map((category) =>(
            <Route path={`category/${category}`} element={<Categories category={category}/>} />
          ))}
        </Route>

        <Route path="admin" element={<AdminLayout />}>
          <Route index element={<Admin />} />
          <Route path="login" element={<AdminLogin />} />
        </Route>
      </>
    )
  )

return(
  <>
    <RouterProvider router={router} />
  </>
)
}

export default App;