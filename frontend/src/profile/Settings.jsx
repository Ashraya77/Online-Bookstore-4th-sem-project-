import React, { useEffect, useState } from "react";
import axios from "axios";

function Settings() {
  const [value, setValue] = useState({ address: " " });
  const [profileData, setProfileData] = useState();

  const headers = {
    id: localStorage.getItem("id"),
    authorization: `Bearer ${localStorage.getItem("token")}`,
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(
          "http://localhost:1000/api/v1/get-user-information",
          { headers }
        );
        setProfileData(response.data);
        setValue({ address: response.data.address });
      } catch (error) {
        console.error("Error fetching user data:", error);
      }
    };

    fetchData();
  }, []);

  const handleUpdate = async () => {
    try {
      const response = await axios.put(
        "http://localhost:1000/api/v1/update-address",
        { address: value.address },
        { headers }
      );
      alert("Address updated successfully");
    } catch (error) {
      console.error("Failed to update address:", error);
      alert("Update failed");
    }
  };

  return (
    <>
      {profileData && (
        <div className="flex items-start justify-center min-h-screen px-4 py-12 bg-gray-100 sm:px-6 lg:px-8">
          <div className="w-full max-w-4xl p-10 bg-white shadow-xl rounded-2xl">
            <h1 className="mb-8 text-4xl font-bold text-center text-gray-800">Settings</h1>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
              <div>
                <label className="block mb-1 text-sm font-medium text-gray-700">Username</label>
                <p className="p-3 font-semibold text-gray-800 bg-gray-200 rounded-lg">
                  {profileData.username}
                </p>
              </div>
              <div>
                <label className="block mb-1 text-sm font-medium text-gray-700">Email</label>
                <p className="p-3 font-semibold text-gray-800 bg-gray-200 rounded-lg">
                  {profileData.email}
                </p>
              </div>
              <div className="md:col-span-2">
                <label className="block mb-1 text-sm font-medium text-gray-700">Address</label>
                <textarea
                  className="w-full p-3 text-gray-800 border border-gray-300 rounded-lg bg-stone-100 focus:outline-none focus:ring-2 focus:ring-stone-400"
                  rows="5"
                  name="address"
                  placeholder="Enter your address"
                  value={value.address}
                  onChange={(e) =>
                    setValue({ ...value, address: e.target.value })
                  }
                ></textarea>
              </div>
              <div className="flex justify-end md:col-span-2">
                <button
                  className="px-6 py-3 font-semibold text-white transition duration-200 bg-blue-600 rounded-lg shadow-md hover:bg-blue-700"
                  onClick={handleUpdate}
                >
                  Update Address
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default Settings;
