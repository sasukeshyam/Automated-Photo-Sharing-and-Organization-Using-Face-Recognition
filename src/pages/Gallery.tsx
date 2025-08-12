import { useState, useEffect } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';

interface GalleryImage {
  id: number;
  group_image: {
    id: number;
    image: string;
    title: string;
    upload_date: string;
  };
}

export default function Gallery() {
  const [images, setImages] = useState<GalleryImage[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchGallery();
  }, []);

  const fetchGallery = async () => {
    try {
      const id=JSON.parse(localStorage.getItem("user")).id
      const response = await axios.get('/api/images/gallery/');
      setImages(response.data);
    } catch (error) {
      toast.error('Failed to load gallery');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="text-center">Loading gallery...</div>;
  }

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">My Gallery</h2>
      {images.length === 0 ? (
        <p className="text-center text-gray-600">No images found in your gallery.</p>
      ) : (
        <div className="">
          {images.map((item) => (
            <div key={item.id} className="w-100">
              <img
                src={item.group_image.image}
                alt={item.group_image.title}
                // className="w-full h-48 object-cover"
                style={{width:"75%"}}
              />
              <div className="p-4">
                <h3 className="font-semibold">{item.group_image.title || 'Untitled'}</h3>
                <p className="text-sm text-gray-600">
                  {new Date(item.group_image.upload_date).toLocaleDateString()}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}