import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeadCell,
  TableRow,
} from "flowbite-react";

const AllOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const token = localStorage.getItem("token");
        const id = localStorage.getItem("id");

        const res = await axios.get("http://localhost:1000/api/v1/get-all-orders", {
          headers: {
            Authorization: `Bearer ${token}`,
            id: id,
          },
        });

        if (res.data.status === "Success") {
          setOrders(res.data.data);
        }
      } catch (error) {
        console.error("Error fetching orders", error);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  if (loading) return <p className="mt-10 text-lg text-center text-gray-600">Loading...</p>;

  return (
    <div className="min-h-screen px-4 my-12 bg-gray-100">
      <h2 className="mb-8 text-3xl font-bold text-blue-800">All Orders</h2>

      {orders.length === 0 ? (
        <p className="text-center text-gray-500">No orders found.</p>
      ) : (
        <div className="overflow-x-auto bg-white rounded-lg shadow-md">
          <Table className="min-w-full text-sm text-left text-gray-700">
            <TableHead className="bg-blue-100">
              <TableRow>
                <TableHeadCell className="text-white">No</TableHeadCell>
                <TableHeadCell className="text-white">Book Title</TableHeadCell>
                <TableHeadCell className="text-white">Order Date</TableHeadCell>
              </TableRow>
            </TableHead>

            <TableBody className="divide-y">
              {orders.map((order, index) => (
                <TableRow
                  className="transition-all duration-200 bg-white hover:bg-blue-50"
                  key={order._id}
                >
                  <TableCell className="font-medium text-gray-900">{index + 1}</TableCell>
                  <TableCell className="text-black">{order.book?.title || "Unknown"}</TableCell>
                  <TableCell className="text-black">
                    {new Date(order.createdAt).toLocaleString()}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}
    </div>
  );
};

export default AllOrders;
