import React from "react";
import { Route, Routes } from "react-router-dom";
import Home from "./Pages/Home";
import Contact from "./Pages/Contact";
import Auth from "./Pages/Auth";
import Book from "./Pages/Book";
import Footer from "./Components/Footer";
import Profile from "./Pages/Profile";
import VeiwSingleBook from "./Components/ViewSingleBook";
import { Slide, ToastContainer } from "react-toastify";
import AdminBooks from "./admin/pages/AdminBooks";
import AdminDashboards from "./admin/pages/AdminDashboards";
import AdminSettings from "./admin/pages/AdminSetting";
import PaymentSuccess from "./Components/PaymentSuccess";
import PaymentFailure from "./Components/PaymentFailure";

const App = () => {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/book" element={<Book />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<Auth />} />
        <Route path="/register" element={<Auth isFromRegister={true} />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/book/:id/viewBook" element={<VeiwSingleBook />} />
        <Route path="/admin-books" element={<AdminBooks/>}/>
        <Route path="/admin" element={<AdminDashboards/>}/>
        <Route path="/admin-setting" element={<AdminSettings/>}/>
        <Route path="/payment-success" element={<PaymentSuccess />}/>
        <Route path="/payment-failure" element={<PaymentFailure />}/>
      </Routes>
      <Footer />
      <ToastContainer
        position="top-center"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="colored"
        transition={Slide}
      />
    </div>
  );
};

export default App;
