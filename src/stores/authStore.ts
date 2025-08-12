import create from 'zustand';
import axios from 'axios';
import { getCSRFToken } from '../utils/csrf';


interface User {
  id: number;
  email: string;
  full_name: string;
  profile_picture: string | null;
}

interface AuthState {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (data: any) => Promise<void>;
  logout: () => Promise<void>;
  updateProfile: (data: any) => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  loading: false,
  
  login: async (email: string, password: string) => {
    try {
      set({ loading: true });
      const response = await axios.post('/api/users/login/', { email, password }, {
        headers: {
          'X-CSRFToken': getCSRFToken(),
        },
        withCredentials: true,
    });
      // const response = await axios.post('/api/users/login/', { email, password });privious code
      set({ user: response.data.user });
      return response
    } finally {
      set({ loading: false });
    }
  },
  

//added code#############


register: async (data) => {
  try {
    set({ loading: true });

    const formData = new FormData();
    formData.append('email', data.email);
    formData.append('username', data.email.split('@')[0]); // use email prefix as username
    formData.append('full_name', data.full_name);
    formData.append('password', data.password);
    formData.append('confirm_password', data.confirm_password);
    if (data.profile_picture) {
      formData.append('profile_picture', data.profile_picture);
    }

    const response = await axios.post('/api/users/register/', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
        'X-CSRFToken': getCSRFToken(),
      },
      withCredentials: true,
    });

    set({ user: response.data.user });
  } finally {
    set({ loading: false });
  }
},

  
  //previous code
  // register: async (data) => {
  //   try {
  //     set({ loading: true });
  //     const formData = new FormData();
  //     Object.keys(data).forEach(key => {
  //       formData.append(key, data[key]);
  //     });
  //     const response = await axios.post('/api/users/register/', formData);
  //     set({ user: response.data.user });
  //   } finally {
  //     set({ loading: false });
  //   }
  // },
  
  logout: async () => {
    try {
      await axios.post('/api/users/logout/', null, {
        headers: {
          'X-CSRFToken': getCSRFToken(),
        },
        withCredentials: true,
    });
      // await axios.post('/api/users/logout/');
      set({ user: null });
    } catch (error) {
      console.error('Logout error:', error);
    }
  },
  
  updateProfile: async (data) => {
    try {
      set({ loading: true });
      const formData = new FormData();
      Object.keys(data).forEach(key => {
        formData.append(key, data[key]);
      });
      const response = await axios.patch('/api/users/profile/', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
          'X-CSRFToken': getCSRFToken(),
        },
          withCredentials: true,
      });

      // const response = await axios.patch('/api/users/profile/', formData);
      set({ user: response.data });
    } finally {
      set({ loading: false });
    }
  },
}));