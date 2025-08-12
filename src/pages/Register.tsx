import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "../stores/authStore";
import { toast } from "react-toastify";
import React from "react";

export default function Register() {
  const [formData, setFormData] = useState({
    email: "",
    username: "", //added################
    full_name: "",
    password: "",
    confirm_password: "",
    profile_picture: null as File | null,
  });

  const { register, loading } = useAuthStore();
  const navigate = useNavigate();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.type === "file" && e.target.files) {
      setFormData({ ...formData, profile_picture: e.target.files[0] });
    } else {
      setFormData({ ...formData, [e.target.name]: e.target.value });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.password !== formData.confirm_password) {
      toast.error("Passwords do not match!");
      return;
    }
    try {
      await register(formData);
      navigate("/gallery");
      toast.success("Registration successful!");
    } catch (error) {
      toast.error("Registration failed. Please try again.");
    }
  };

  return (
    <div className="max-w-md mx-auto bg-white p-8 rounded-lg shadow-md">
      <h2 className="font-bold mb-5 text-center">Register</h2>
      <form onSubmit={handleSubmit} className="row g-3">
        <div className="mb-3 row">
          <label for="inputPassword" class="col-sm-2 col-form-label">
            Email
          </label>
          <div className="col-sm-10">
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="form-control"
              required
            />
          </div>
        </div>
        <div className="mb-3 row">
          <label for="inputPassword" class="col-sm-2 col-form-label">
            Username
          </label>
          <div className="col-sm-10">
            <input
              type="text"
              name="full_name"
              value={formData.full_name}
              onChange={handleChange}
              className="form-control"
              required
            />
          </div>
        </div>
        <div className="mb-3 row">
          <label for="inputPassword" class="col-sm-2 col-form-label">
            Password
          </label>
          <div className="col-sm-10">
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              className="form-control"
              required
            />
          </div>
        </div>
        <div className="mb-3 row">
          <label for="inputPassword" class="col-sm-2 col-form-label">
            Confirm Password
          </label>
          <div className="col-sm-10">
            <input
              type="password"
              name="confirm_password"
              value={formData.confirm_password}
              onChange={handleChange}
              className="form-control"
              required
            />
          </div>
        </div>
        <div className="mb-3 row">
          <label for="inputPassword" class="col-sm-2 col-form-label">
            Profile Picture
          </label>
          <div className="col-sm-10">
            <input
              name="profile_picture"
              onChange={handleChange}
              accept="image/*"
              className="form-control"
              type="file"
              id="formFileMultiple"
            />
          </div>
        </div>
        <div className="text-center">
        <button
          type="submit"
          disabled={loading}
          className="btn btn-primary mb-3 w-25"
        >
          {loading ? "Registering..." : "Register"}
        </button>
        </div>
      </form>
    </div>
  );
}
