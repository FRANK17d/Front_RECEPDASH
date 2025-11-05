import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/common/ProtectedRoute';
import PublicRoute from './components/common/PublicRoute';
import SignIn from './pages/AuthPages/SignIn';
import ForgotPass from './pages/AuthPages/ForgotPass';
import AppLayout from './layout/AppLayout';
import Home from './pages/Dashboard/Home';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Redirección de la raíz a signin */}
          <Route path="/" element={<Navigate to="/iniciar-sesion" replace />} />
          
          {/* Auth Layout - Rutas públicas solo para empleados */}
          <Route path="/iniciar-sesion" element={<PublicRoute><SignIn /></PublicRoute>} />
          <Route path="/recuperar-contraseña" element={<PublicRoute><ForgotPass /></PublicRoute>} />

          {/* Dashboard Recepcionista - Rutas protegidas */}
          <Route element={
            <ProtectedRoute>
              <AppLayout />
            </ProtectedRoute>
          }>
            <Route path="/dashboard" element={<Home />} />
          </Route>
        </Routes>
      </Router>
    </AuthProvider>
  )
}

export default App
