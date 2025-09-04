import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const Profile = () => {
  const [user, setUser] = useState({
    name: "",
    email: "",
  });
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(true);

  // useEffect để lấy dữ liệu người dùng khi component được tải
  useEffect(() => {
    const fetchUserData = async () => {
      setLoading(true);
      try {
        // TODO: Thêm logic gọi API để lấy dữ liệu người dùng
        // Ví dụ: const response = await fetch('/api/user/profile');
        // const data = await response.json();
        // if (data.success) {
        //   setUser(data.user);
        // }
        // Dữ liệu giả lập đã được loại bỏ.
      } catch (error) {
        console.error("Error fetching user data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchUserData();
  }, []);

  const handleUpdate = async (event) => {
    event.preventDefault();
    setIsEditing(false);

    // TODO: Thêm logic gọi API để cập nhật dữ liệu người dùng
    console.log("Updating user profile:", user);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUser((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <p>Loading profile...</p>
      </div>
    );
  }

  return (
    <div>
      <form
        onSubmit={handleUpdate}
        className="flex flex-col items-center w-[90%] sm:max-w-96 m-auto mt-14 gap-4 text-gray-800"
      >
        <div className="inline-flex items-center gap-2 mb-2 mt-10">
          <p className="prata-regular text-3xl">User Profile</p>
          <hr className="border-none h-[1.5px] w-8 bg-gray-800" />
        </div>

        <div className="w-full flex flex-col gap-4">
          <div className="flex flex-col">
            <label className="text-sm text-gray-600 mb-1">Name</label>
            <input
              type="text"
              name="name"
              className="w-full px-3 py-2 border border-gray-800"
              value={user.name}
              onChange={handleChange}
              readOnly={!isEditing}
            />
          </div>

          <div className="flex flex-col">
            <label className="text-sm text-gray-600 mb-1">Email</label>
            <input
              type="email"
              name="email"
              className="w-full px-3 py-2 border border-gray-800 bg-gray-100 cursor-not-allowed"
              value={user.email}
              readOnly={true} // Email field is always read-only
            />
          </div>
        </div>

        <div className="w-full flex justify-between gap-4 mt-4">
          {isEditing ? (
            <>
              <button
                type="button"
                onClick={() => setIsEditing(false)}
                className="w-1/2 bg-gray-400 text-white font-light px-4 py-2"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="w-1/2 bg-black text-white font-light px-4 py-2"
              >
                Save
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={() => setIsEditing(true)}
              className="w-full bg-black text-white font-light px-8 py-2"
            >
              Edit Profile
            </button>
          )}
        </div>
      </form>
    </div>
  );
};

export default Profile;
