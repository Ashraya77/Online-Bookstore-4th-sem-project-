import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from '../profile/Sidebar';

function Profile() {
  const [profile, setProfile] = useState(null);

  const headers = {
    id: localStorage.getItem("id"),
    authorization: `Bearer ${localStorage.getItem("token")}`,
  };

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await axios.get(
          "http://localhost:1000/api/v1/get-user-information",
          { headers }
        );
        setProfile(response.data);
      } catch (error) {
        console.error("Error fetching profile data", error);
      }
    };

    fetchProfile();
  }, []);

  if (!profile) {
    return (
      <div className="flex items-center justify-center h-screen bg-stone-100">
        <p className="text-xl font-medium text-zinc-600">Loading profile...</p>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-stone-100">
      {/* Sidebar */}
      <div className="w-full p-4 bg-white border-r shadow-sm sm:w-64 border-zinc-200">
        <Sidebar data={profile} />
      </div>

      {/* Outlet (Page Content) */}
      <div className="flex-grow p-6 overflow-y-auto">
        <Outlet />
      </div>
    </div>
  );
}

export default Profile;
