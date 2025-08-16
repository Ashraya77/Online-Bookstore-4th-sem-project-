import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { authAction } from '../Store/auth';

function Sidebar({ data }) {
  const dispatch = useDispatch();
  const history = useNavigate();
  const role = useSelector((state) => state.auth.role); 
  return (
    <div className="flex flex-col items-center w-full max-w-xs p-6 shadow-xl rounded-2xl bg-gradient-to-b from-teal-100 via-white to-teal-300">
      <img
        src={data.avatar}
        alt="Avatar"
        className="w-24 h-24 rounded-full "
      />

      <p className="mt-4 text-2xl font-bold tracking-wide text-teal-800">
        {data.username}
      </p>

      <p className="text-sm text-teal-800">{data.email}</p>

      <div className="w-full h-px my-6 bg-purple-300" />

      {/* USER ROLE LINKS */}
      {role === "user" && (
        <div className="flex flex-col w-full gap-3">
          <Link
            to="/profile"
            className="w-full px-4 py-2 font-medium text-center text-white transition duration-200 bg-teal-800 rounded-xl hover:bg-teal-600"
          >
            Favorites
          </Link>
          <Link
            to="/profile/orderHistory"
            className="w-full px-4 py-2 font-medium text-center text-white transition duration-200 bg-teal-800 rounded-xl hover:bg-teal-600"
          >
            Order History
          </Link>
          <Link
            to="/profile/settings"
            className="w-full px-4 py-2 font-medium text-center text-white transition duration-200 bg-teal-800 rounded-xl hover:bg-teal-600"
          >
            Settings
          </Link>
        </div>
      )}

      {/* ADMIN ROLE LINKS */}
      {role === "admin" && (
        <div className="flex flex-col w-full gap-3">
          <Link
            to="/profile"
            className="w-full px-4 py-2 font-medium text-center text-white transition duration-200 bg-teal-800 rounded-xl hover:bg-teal-600"
          >
            All Orders
          </Link>
          <Link
            to="/profile/add-book"
            className="w-full px-4 py-2 font-medium text-center text-white transition duration-200 bg-teal-800 rounded-xl hover:bg-teal-600"
          >
            Add Book
          </Link>
          <Link
            to="/profile/manage-book"
            className="w-full px-4 py-2 font-medium text-center text-white transition duration-200 bg-teal-800 rounded-xl hover:bg-teal-600"
          >
            Manage Book
          </Link>
        
          
          
        </div>
      )}

      {/* LOGOUT BUTTON */}
      <button
        className="w-full px-4 py-2 mt-6 font-semibold text-center text-white transition duration-200 bg-red-500 cursor-pointer cur rounded-xl hover:bg-red-600"
        onClick={() => {
          dispatch(authAction.logout());
          dispatch(authAction.changeRole("user"));
          localStorage.removeItem("id");
          localStorage.removeItem("token");
          localStorage.removeItem("role");
          history("/");
        }}
      >
        Log Out
      </button>
    </div>
  );
}

export default Sidebar;
