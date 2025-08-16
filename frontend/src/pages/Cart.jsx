import axios from "axios";
import React, { useEffect, useState } from "react";
import { AiFillDelete } from "react-icons/ai";
import { useNavigate } from "react-router-dom";
import cartpic from "../assets/emptycart.jpg";
import { loadStripe } from "@stripe/stripe-js";

function Cart() {
  const navigate = useNavigate();
  const [cart, setCart] = useState([]);
  const [total, setTotal] = useState(0);
  const [paymentMethod, setPaymentMethod] = useState("cod");

  const headers = {
    id: localStorage.getItem("id"),
    authorization: `Bearer ${localStorage.getItem("token")}`,
  };

  // Fetch cart items on mount
  useEffect(() => {
    const fetchCart = async () => {
      try {
        const response = await axios.get(
          "http://localhost:1000/api/v1/get-cart",
          { headers }
        );
        setCart(response.data.data);
      } catch (error) {
        console.error("Failed to fetch cart:", error.message);
      }
    };
    fetchCart();
  }, []);

  // Calculate total price whenever cart changes
  useEffect(() => {
    if (cart.length > 0) {
      const newTotal = cart.reduce((sum, item) => sum + Number(item.price), 0);
      setTotal(newTotal);
    } else {
      setTotal(0);
    }
  }, [cart]);

  // Delete item from cart
  const deleteItem = async (bookId) => {
    try {
      const response = await axios.put(
        `http://localhost:1000/api/v1/remove-from-cart/${bookId}`,
        {},
        { headers }
      );
      alert(response.data.message);
      // Refresh cart after deletion
      setCart((prev) => prev.filter((item) => item._id !== bookId));
    } catch (error) {
      console.error("Error removing item:", error.message);
    }
  };

  // Stripe payment flow
  const makePayment = async () => {
    const stripe = await loadStripe(
      "pk_test_51RgklmRQDK0xYzkMsE22z5jkmpbepjvi0EV2oo9lAgpKkVQVNb5HdyWEwOXgVT5D7wsnSdW0UvuGqxbPEJBELnmu00iTXL0vbK"
    );

    try {
      // Call backend to create a Stripe Checkout session
      const response = await axios.post(
        "http://localhost:1000/api/v1/create-checkout-session",
        { books: cart },
        { headers }
      );

      const sessionId = response.data.sessionId;
      // Redirect to Stripe Checkout page
      const result = await stripe.redirectToCheckout({ sessionId });

      if (result.error) {
        alert(result.error.message);
      }
    } catch (error) {
      console.error("Payment failed:", error.message);
      alert("Payment failed. Please try again.");
    }
  };

  // Place order (handles both COD and online)
  const PlaceOrder = async () => {
    if (paymentMethod === "online") {
      // Trigger online payment
      await makePayment();
    } else if (paymentMethod === "cod") {
      // Place order directly for COD
      try {
        const response = await axios.post(
          "http://localhost:1000/api/v1/place-order",
          { order: cart, paymentMethod: "cod" }, // Send payment method info if needed
          { headers }
        );
        alert(response.data.message);
        setCart([]);
        navigate("/profile/orderHistory");
      } catch (error) {
        console.error("Error placing order:", error.message);
      }
    }
  };

  if (cart.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-screen">
        <h1 className="text-5xl font-semibold text-zinc-400">Empty Cart</h1>
        <img src={cartpic} alt="empty cart" className="mt-6 lg:h-[50vh]" />
      </div>
    );
  }

  return (
    <div className="p-6 lg:px-24">
      <h1 className="mb-10 text-4xl font-bold text-center text-zinc-700">
        Your Cart
      </h1>

      <div className="space-y-6">
        {cart.map((item) => (
          <div
            key={item._id}
            className="flex flex-col items-center gap-6 p-4 bg-white border shadow-sm md:flex-row rounded-xl border-zinc-200"
          >
            <img
              src={item.url}
              alt="Book Cover"
              className="w-full md:w-[160px] h-[200px] object-cover rounded-md"
            />

            <div className="flex flex-col justify-between w-full">
              <div className="mb-2">
                <h2 className="text-2xl font-semibold text-zinc-800">
                  {item.title}
                </h2>
                <p className="mt-1 text-sm text-zinc-500">
                  {item.desc?.slice(0, 120)}...
                </p>
              </div>

              <div className="flex items-center justify-between mt-4">
                <h3 className="text-xl font-bold text-zinc-700">
                  Rs. {item.price}
                </h3>
                <button
                  onClick={() => deleteItem(item._id)}
                  className="p-2 text-red-700 bg-red-100 border border-red-400 rounded hover:bg-red-200"
                >
                  <AiFillDelete size={20} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Payment Method Dropdown */}
      <div className="mt-8 text-center">
        <label
          htmlFor="paymentMethod"
          className="mr-4 font-semibold text-zinc-700"
        >
          Choose Payment Method:
        </label>
        <select
          id="paymentMethod"
          value={paymentMethod}
          onChange={(e) => setPaymentMethod(e.target.value)}
          className="px-4 py-2 border rounded-md"
        >
          <option value="cod">Cash On Delivery (COD)</option>
          <option value="online">Online Payment</option>
        </select>
      </div>

      <div className="mt-10 text-center">
        <h2 className="mb-4 text-2xl font-bold text-zinc-700">
          Total: Rs. {total}
        </h2>
        <button
          onClick={PlaceOrder}
          className="px-6 py-3 font-medium text-white transition bg-teal-800 rounded-md hover:bg-green-500"
        >
          Place Your Order
        </button>
      </div>
    </div>
  );
}

export default Cart;
