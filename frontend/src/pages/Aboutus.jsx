import React from 'react';
import { FaLinkedin, FaTwitter, FaEnvelope } from 'react-icons/fa';
import mypic from "../assets/mypic.jpg"
import vume from "../assets/vume.png"

const team = [
  {
    name: 'Ashraya Nepali',
    role: 'Founder & CEO',
    image: mypic,
    email: 'aashray851@gmail.com',
   
  },
  {
    name: 'Vumi Sunar',
    role: 'Library Manager',
    image: vume,
    email: 'aman@example.com',
    
  },

];

const Aboutus = () => {
  return (
    <div className="min-h-screen px-6 py-10 bg-gradient-to-br from-teal-50 to-blue-100">
      {/* Hero */}
      <div className="max-w-5xl mx-auto mb-12 text-center">
        <h1 className="mb-4 text-4xl font-bold text-teal-800">About Us</h1>
        <p className="text-lg text-gray-600">
          Welcome to <span className="font-semibold text-teal-600">BookMedia</span>, your one-stop online bookstore.
          We’re passionate about connecting readers with the best books and providing a seamless reading experience.
          Our team is made up of tech enthusiasts, literature lovers, and customer service champions.
        </p>
      </div>

      {/* Team Section */}
      <div className="max-w-4xl mx-auto">
        <h2 className="mb-6 text-2xl font-semibold text-center text-gray-800">Meet Our Team</h2>
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
          {team.map((member, index) => (
            <div
              key={index}
              className="p-8 text-center transition duration-300 bg-white shadow-xl rounded-2xl hover:shadow-2xl"
            >
              <img
                src={member.image}
                alt={member.name}
                className="object-cover mx-auto mb-6 rounded-full shadow-lg w-36 h-36"
              />
              <h3 className="text-xl font-semibold text-gray-900">{member.name}</h3>
              <p className="mb-4 text-gray-600 text-md">{member.role}</p>
              
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Aboutus;
