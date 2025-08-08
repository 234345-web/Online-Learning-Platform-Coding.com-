import { Routes, Route } from 'react-router-dom';

import MainLayout from './components/MainLayout';

import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import Courses from './pages/Courses';
import CourseDetail from './pages/CourseDetail';

import AdminLogin from './Admin/AdminLogin';
import AdminDashboard from './Admin/AdminDashboard';
import ManageUsers from './Admin/ManageUsers';
import ManageCourses from './Admin/ManageCourses';
import PrivateRoute from './Admin/PrivateRoute';
import AdminContactMessages from './Admin/AdminContactMessages'; 

import Login from './pages/Login';
import Register from './pages/Register';

import RequireAuth from './RequireAuth'; // 🔐 NEW

function App() {
  const isAdmin = localStorage.getItem('isAdmin');

  return (
    <Routes>
      {/* 🔑 Login - Public */}
      <Route path="/" element={<Login />} />
      <Route path="/register" element={<Register />} /> 

      {/* 🌐 Main Website - Protected */}
      <Route
        path="/Home"
        element={
          <RequireAuth>
            <MainLayout>
            <Home />
            </MainLayout>
          </RequireAuth>
        }
      />
      <Route
        path="/about"
        element={
          <RequireAuth>
            <MainLayout>
            <About />
            </MainLayout>
          </RequireAuth>
        }
      />
      <Route
        path="/contact"
        element={
          <RequireAuth>
            <MainLayout>
            <Contact />
            </MainLayout>
          </RequireAuth>
        }
      />
      <Route
        path="/courses"
        element={
          <RequireAuth>
            <MainLayout>
            < Courses/>
            </MainLayout>
          </RequireAuth>
        }
      />
      <Route path="/courses/:id" 
      element=
      {
      <RequireAuth>
        <MainLayout>
        <CourseDetail />
        </MainLayout>
        </RequireAuth>
        } 
        />


      {/* 🔐 Admin */}
      <Route path="/admin/AdminLogin" element={<AdminLogin />} />
      <Route
        path="/admin/AdminDashboard"
        element={
          <PrivateRoute isAdmin={isAdmin}>
            <AdminDashboard />
          </PrivateRoute>
        }
      />
      <Route
        path="/admin/ManageUsers"
        element={
          <PrivateRoute isAdmin={isAdmin}>
            <ManageUsers />
          </PrivateRoute>
        }
      />
      <Route
        path="/admin/ManageCourses"
        element={
          <PrivateRoute isAdmin={isAdmin}>
            <ManageCourses />
          </PrivateRoute>
        }
      />
      <Route path="/admin/AdminContactMessages" 
      element={<AdminContactMessages />} />
    </Routes>
  );
}

export default App;
