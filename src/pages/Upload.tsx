import { useState } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';

// Function to retrieve the CSRF token from cookies
export function getCSRFToken(): string | undefined {
  const name = 'csrftoken';
  const cookieValue = document.cookie
    .split('; ')
    .find(row => row.startsWith(name + '='))
    ?.split('=')[1];
  return cookieValue;
}

export default function Upload() {
  const [title, setTitle] = useState('');
  const [image, setImage] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!image) {
      toast.error('Please select an image');
      return;
    }

    const formData = new FormData();
    formData.append('title', title);
    formData.append('image', image);

    setLoading(true);
    try {
      // Retrieve the CSRF token from the cookies
      const csrfToken = getCSRFToken();
      
      if (!csrfToken) {
        toast.error('CSRF token missing');
        return;
      }

      // Send the POST request with CSRF token and file data
      await axios.post('/api/images/group/', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
          'X-CSRFToken': csrfToken,  // Add CSRF token to headers
        },
        withCredentials: true,  // Include credentials for cross-origin requests
      });

      toast.success('Image uploaded successfully!');
      navigate('/gallery');
    } catch (error) {
      toast.error('Failed to upload image');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto bg-white p-8 rounded-lg shadow-md">
      <h2 className="font-bold mb-6">Upload Group Photo</h2>
      <form onSubmit={handleSubmit} className="row g-3">
        <div className="mb-3 row">
          <label className="block text-gray-700 mb-4">Title </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div>
          <label className=" mb-3 row">Image</label>
          <input
            type="file"
            onChange={(e) => e.target.files && setImage(e.target.files[0])}
            accept="image/*"
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
            multiple
          />
        </div>
        <div className="text-center">
        <button
          type="submit"
          disabled={loading}
          className="btn btn-primary mb-3 w-50"
        >
          {loading ? 'Uploading...' : 'Upload'}
        </button>
        </div>
      </form>
    </div>
  );
}
