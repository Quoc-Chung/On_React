import './App.css'
import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'
import Book from './pages/Book'
import NewBook from './pages/NewBook'
import NotFound from './pages/NotFound'
import { Routes, Route } from 'react-router-dom'
import BookList from './pages/BookList'
import RoleRoute from './router/RoleRoute'
import RequireAuth from './router/RequireAuth'
import GuestRoute from './router/GuestRoute'
import SignIn from './components/SignIn'
import SignUp from './components/SignUp'
import Admin from './components/Admin'

function App() {
  return (
    <Routes>
      <Route
        path="/login"
        element={
          <GuestRoute>
            <SignIn />
          </GuestRoute>
        }
      />
      <Route
        path="/register"
        element={
          <GuestRoute>
            <SignUp />
          </GuestRoute>
        }
      />

      <Route element={<RequireAuth />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/book" element={<BookList />} />
        <Route path="/book/:id" element={<Book />} />
        <Route path="/newbook" element={<NewBook />} />
        <Route
          path="/admin"
          element={
            <RoleRoute role="admin">
              <Admin />
            </RoleRoute>
          }
        />
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}

export default App


// URL /about
//   → RequireAuth (có token?)
//       → Outlet
//           → About