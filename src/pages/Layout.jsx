import React, { lazy, Suspense } from "react";
import { Navigate, Route, Routes } from "react-router-dom";

const ProtectedRoute = lazy(() => import("../Routes/ProtectedRoute.jsx"));
const NavBar = lazy(() => import("../components/NavBar.jsx"));
const Contact = lazy(() => import("./Contact.jsx"));
const Home = lazy(() => import("./Home.jsx"));
const Product = lazy(() => import("./Product.jsx"));
const Login = lazy(() => import("./Login.jsx"));
const NotFound = lazy(() => import("./NotFound.jsx"));
const Wishlist = lazy(()=>import("./Wishlist.jsx"))

const Layout = ({ isAuthenticated }) => {
  return (
    <div>
      <NavBar />
      <main style={{ padding: "1em" }}>
        <Suspense fallback={<div>Loading...</div>}>
          <Routes>
            <Route path="/" element={<Navigate to="/home" />} />
            <Route path="/home" element={<Home />} />
            <Route path="/login" element={<Login />} />

            <Route
              element={<ProtectedRoute isAuthenticated={isAuthenticated} />}
            >
              <Route path="/product" element={<Product />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/wishlist" element={<Wishlist/>}/>
            </Route>

            {/* 404 Page */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
    </div>
  );
};

export default Layout;
