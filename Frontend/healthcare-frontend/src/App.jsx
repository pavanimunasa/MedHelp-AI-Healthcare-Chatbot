import Landing from './pages/Landing/Landing.jsx'
import Register from './pages/Register/Register.jsx'
import ForgotPassword from './pages/ForgotPassword/ForgotPassword.jsx'
import LoginModal from './pages/LoginPage/Login.jsx'

function App() {
  const path = window.location.pathname.replace(/\/+$/, '') || '/'

  if (path === '/register') {
    return <Register />
  }

  if (path === '/forgot-password') {
    return <ForgotPassword />
  }

  if (path === '/login') {
    return <LoginModal isOpen onClose={() => window.location.assign('/')} />
  }

  return <Landing />
}

export default App
