import { useState } from 'react';
import { useAuthStore } from '../stores/authStore';
import { toast } from 'react-toastify';

export default function Profile() {
  const { user, updateProfile, loading } = useAuthStore();
  const [formData, setFormData] = useState({
    full_name: user?.full_name || '',
    profile_picture: null as File | null,
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.type === 'file' && e.target.files) {
      setFormData({ ...formData, profile_picture: e.target.files[0] });
    } else {
      setFormData({ ...formData, [e.target.name]: e.target.value });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await updateProfile(formData);
      toast.success('Profile updated successfully!');
    } catch (error) {
      toast.error('Failed to update profile');
    }
  };

  return (
    <div className="max-w-md mx-auto bg-white p-8 rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-6">Profile</h2>
      <div className="mb-6">
        {user?.profile_picture && (
          <img
            src={user.profile_picture}
            alt="Profile"
            className="w-32 h-32 rounded-full mx-auto"
          />
        )}
      </div>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-gray-700 mb-2">Full Name</label>
          <input
            type="text"
            name="full_name"
            value={formData.full_name}
            onChange={handleChange}
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div>
          <label className="block text-gray-700 mb-2">New Profile Picture</label>
          <input
            type="file"
            name="profile_picture"
            onChange={handleChange}
            accept="image/*"
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="btn btn-primary"
        >
          {loading ? 'Updating...' : 'Update Profile'}
        </button>
      </form>
    </div>
  );

  // <div className="max-w-md mx-auto bg-white p-8 rounded-lg shadow-md">
  //   <h2 className="text-2xl font-bold mb-6 text-center">Profile</h2>

  //   <div className="mb-6 flex justify-center">
  //     {user?.profile_picture && (
  //       <img
  //         src={user.profile_picture}
  //         alt="Profile"
  //         className="w-32 h-32 rounded-full"
  //       />
  //     )}
  //   </div>

  //   <form onSubmit={handleSubmit} className="space-y-4">
  //     <div>
  //       <label className="block text-gray-700 mb-2">Full Name</label>
  //       <input
  //         type="text"
  //         name="full_name"
  //         value={formData.full_name}
  //         onChange={handleChange}
  //         className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
  //       />
  //     </div>

  //     <div>
  //       <label className="block text-gray-700 mb-2">New Profile Picture</label>
  //       <input
  //         type="file"
  //         name="profile_picture"
  //         onChange={handleChange}
  //         accept="image/*"
  //         className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
  //       />
  //     </div>

  //     <button
  //       type="submit"
  //       disabled={loading}
  //       className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 disabled:opacity-50"
  //     >
  //       {loading ? 'Updating...' : 'Update Profile'}
  //     </button>
  //   </form>
  // </div>
    

};