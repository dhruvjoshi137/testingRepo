import { useState } from "react";
import { Toast } from "./Toast";
import { apiUrl } from "../config/api";

const initialFormState = {
  name: "",
  email: "",
  phone: "",
  skills: "",
  city: "",
  experience: "beginner",
};

export default function VolunteerRegistrationForm() {
  const [formData, setFormData] = useState(initialFormState);
  const [toast, setToast] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({
      ...current,
      [name]: value,
    }));
  };

  const validateForm = () => {
    if (!formData.name.trim()) {
      setToast({ message: "Name is required", type: "error" });
      return false;
    }
    if (!formData.email.trim()) {
      setToast({ message: "Email is required", type: "error" });
      return false;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setToast({ message: "Invalid email format", type: "error" });
      return false;
    }
    if (!formData.phone.trim()) {
      setToast({ message: "Phone is required", type: "error" });
      return false;
    }
    if (formData.phone.length < 10) {
      setToast({ message: "Phone number must be at least 10 digits", type: "error" });
      return false;
    }
    return true;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch(apiUrl("/api/volunteers"), {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to submit registration");
      }

      setFormData(initialFormState);
      setToast({
        message: "Registration submitted successfully!",
        type: "success",
      });
    } catch (error) {
      setToast({ message: error.message, type: "error" });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
      <div className="form-container">
        <form onSubmit={handleSubmit} className="volunteer-form">
          <div className="form-header">
            <h2>Volunteer Registration</h2>
            <p className="form-subtitle">Join our volunteer community today</p>
          </div>

          <div className="form-group">
            <label htmlFor="name">Full Name *</label>
            <input
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your full name"
              required
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="email">Email Address *</label>
              <input
                id="email"
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="your.email@example.com"
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="phone">Phone Number *</label>
              <input
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="10-digit phone number"
                required
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="city">City</label>
              <input
                id="city"
                name="city"
                value={formData.city}
                onChange={handleChange}
                placeholder="Your city"
              />
            </div>
            <div className="form-group">
              <label htmlFor="experience">Experience Level</label>
              <select
                id="experience"
                name="experience"
                value={formData.experience}
                onChange={handleChange}
              >
                <option value="beginner">Beginner</option>
                <option value="intermediate">Intermediate</option>
                <option value="advanced">Advanced</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="skills">Skills & Expertise</label>
            <textarea
              id="skills"
              name="skills"
              value={formData.skills}
              onChange={handleChange}
              placeholder="Tell us about your skills (e.g., Teaching, Coding, Design, etc.)"
              rows="4"
            ></textarea>
            <small className="form-hint">Comma-separated or describe your expertise</small>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="btn btn-primary submit-btn"
          >
            {isSubmitting ? "Submitting..." : "Submit Registration"}
          </button>
        </form>
      </div>
    </>
  );
}