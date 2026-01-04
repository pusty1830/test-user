"use client";

import { useState } from "react";
import { User, Edit3, Mail, Phone } from "lucide-react";
import Modal from "../../components/Modal";

/* ===== MOCK STUDENT DATA ===== */
const student = {
  name: "Smruti Sahoo",
  email: "smruti@example.com",
  phone: "+91 9876543210",
  enrolledCourses: 5,
  profilePic: "https://i.pravatar.cc/150?img=32", // Placeholder
};

export default function ProfilePage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: student.name,
    email: student.email,
    phone: student.phone,
  });

  const handleEditClick = () => {
    setFormData({
      name: student.name,
      email: student.email,
      phone: student.phone,
    });
    setIsModalOpen(true);
  };

  const handleUpdate = () => {
    // Here you would typically make an API call to update the data
    console.log("Updating profile with:", formData);
    // For now, we'll just close the modal
    setIsModalOpen(false);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };
  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      {/* Page Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold">Profile</h1>
        <p className="text-gray-600">Manage your account details</p>
      </div>

      {/* Profile Card */}
      <div className="bg-white rounded-xl shadow p-6 max-w-2xl mx-auto flex flex-col sm:flex-row items-center sm:items-start gap-6">
        {/* Profile Picture */}
        <img
          src={student.profilePic}
          alt="Profile"
          className="w-32 h-32 rounded-full border-2 border-indigo-600 object-cover"
        />

        {/* Profile Info */}
        <div className="flex-1">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold">{student.name}</h2>
            <button
              onClick={handleEditClick}
              className="flex items-center gap-2 text-indigo-600 border border-indigo-600 cursor-pointer px-3 py-1 rounded-lg hover:bg-indigo-50"
            >
              <Edit3 size={16} /> Edit
            </button>
          </div>

          <div className="space-y-2 text-gray-600">
            <p className="flex items-center gap-2">
              <Mail size={16} /> {student.email}
            </p>
            <p className="flex items-center gap-2">
              <Phone size={16} /> {student.phone}
            </p>
            <p className="flex items-center gap-2">
              <User size={16} /> Enrolled Courses: {student.enrolledCourses}
            </p>
          </div>
        </div>
      </div>

      {/* Edit Profile Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Edit Profile"
      >
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Name
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Phone
            </label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleInputChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <div className="flex justify-end gap-3 pt-4">
            <button
              onClick={() => setIsModalOpen(false)}
              className="px-4 py-2 text-gray-600 border border-gray-300 rounded-md hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              onClick={handleUpdate}
              className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700"
            >
              Update
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
