import React, { useEffect } from "react";
import Home from "./pages/Home";
import Navbar from "./components/Navbar";
import Footer from "./components/MyFooter";
import { Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import AllBooks from "./pages/AllBooks";
import Signup from "./pages/Signup";
import Profile from "./pages/Profile";
import ViewBookDetails from "./components/ViewBookDetails";
import { authAction } from "./Store/auth";
import { useDispatch, useSelector } from "react-redux";
import Favorite from "./components/Favorite";
import UserOrderHistory from "./components/UserOrderHistory";
import Cart from "./pages/Cart";
import Settings from "./profile/Settings";
import AllOrders from "./pages/AllOrders";
import AddBook from "./pages/AddBook";
import ManageBook from "./pages/ManageBooks";
import FavBook from "./Home/FavBook";
import Shortlisted from "./pages/Shortlisted";
import Aboutus from "./pages/Aboutus";
import EditBooks from "./pages/EditBooks";
import PaymentForm from "./pages/PaymentForm";
import { Elements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
function App() {
  const stripePromise = loadStripe("pk_test_51RgklmRQDK0xYzkMsE22z5jkmpbepjvi0EV2oo9lAgpKkVQVNb5HdyWEwOXgVT5D7wsnSdW0UvuGqxbPEJBELnmu00iTXL0vbK"); // Replace with your real Stripe public key

  const dispatch = useDispatch();
  const role = useSelector((state) => state.auth.role);
  useEffect(() => {
    if (
      localStorage.getItem("id") &&
      localStorage.getItem("token") &&
      localStorage.getItem("role")
    ) {
      dispatch(authAction.login());
      dispatch(authAction.changeRole(localStorage.getItem("role")));
    }
  }, []);
  return (
    <div>
      <Navbar />
      <Routes>
        <Route exact path="/" element={<Home />} />
        <Route path="/all-books" element={<AllBooks />} />
        <Route path="/Cart" element={<Cart />} />
        <Route path="/about-us" element={<Aboutus />} />
        <Route path="/Shortlist" element={<Shortlisted />} />
        <Route path="profile" element={<Profile />}>
          {role === "user" ? (
            <Route index element={<Favorite />} />
          ) : (
            <Route index element={<AllOrders />} />
          )}

          {role === "admin" && (
            <>
              <Route path="add-book" element={<AddBook />} />
              <Route path="manage-book" element={<ManageBook />} />
              <Route path="edit-book" element={<EditBooks />} />
            </>
          )}
          <Route path="/profile/orderHistory" element={<UserOrderHistory />} />
          <Route path="/profile/settings" element={<Settings />} />
        </Route>
        <Route path="/Signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route
          path="/payment"
          element={
            <Elements stripe={stripePromise}>
              <PaymentForm />
            </Elements>
          }
        />{" "}
        <Route path="/profile/edit-book/:id" element={<EditBooks />} />
        <Route path="/view-books-details/:id" element={<ViewBookDetails />} />
      </Routes>
    </div>
  );
}

export default App;
