import React from "react";
import { useForm } from "react-hook-form";
import axios from "axios";
import "../styles/signin.css";

const SignInPage = () => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm({
    defaultValues: {
      indexNo: "",
      password: "",
    },
  });

  // Submit handler
  const onSubmit = async (data) => {
    try {
      // Map frontend field to backend field
      const payload = {
        indexNumber: data.indexNo, // Backend expects "indexNumber"
        password: data.password,
      };

      // API call to backend
      const res = await axios.post(
        "http://127.0.0.1:5000/api/babies/signin",
        payload
      );

      // Extract returned fields from backend
      const { babyId, name, indexNumber } = res.data;

      // Save in localStorage
      localStorage.setItem(
        "loggedInBaby",
        JSON.stringify({ babyId, name, indexNumber })
      );

      alert(`Welcome ${name}! Redirecting to dashboard...`);

      // Redirect to dashboard with baby ID
      window.location.href = `/dashboard/${babyId}`;

      reset();
    } catch (error) {
      if (error.response) {
        alert(error.response.data.message || "Invalid index number or password");
      } else {
        alert("Server not reachable. Please try again.");
      }
    }
  };

  return (
    <main className="signin-page">
      {/* Header */}
      <header className="signin-header">
        <div className="header-content">
          <img
            src="https://cdn.builder.io/api/v1/image/assets/e09f38c6c5bb47fd98017c4c3e025f45/e174f074a79993df098b56bfdb3e4af0a507f0ac?placeholderIfAbsent=true"
            alt="Sign in illustration"
            className="header-image"
          />
          <h1 className="header-title">SIGN IN</h1>
        </div>
      </header>

      {/* Form */}
      <section className="signin-form-container">
        <form
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          className="signin-form"
        >
          <SignInInput
            label="Index No."
            name="indexNo"
            placeholder="Enter your index number"
            register={register}
            error={errors.indexNo}
            required
          />

          <SignInInput
            label="Password"
            name="password"
            type="password"
            placeholder="Enter your password"
            register={register}
            error={errors.password}
            required
          />

          <button
            type="submit"
            disabled={isSubmitting}
            className="signin-button"
          >
            {isSubmitting ? "SIGNING IN..." : "SIGN IN"}
          </button>
          <a href="/" className="back-link">Back </a>
        </form>
      </section>
    </main>
  );
};

// Reusable input field component
const SignInInput = ({
  label,
  name,
  type = "text",
  placeholder,
  register,
  error,
  required = false,
}) => {
  return (
    <div className="signin-input-container">
      <label htmlFor={name} className="input-label">
        {label}
      </label>
      <div className="input-wrapper">
        <input
          id={name}
          type={type}
          placeholder={placeholder}
          {...register(name, {
            required: required ? `${label} is required` : false,
          })}
          className="input-field"
        />
        {error && <span className="error-message">{error.message}</span>}
        
      </div>
     
    </div>
    
  );
};

export default SignInPage;



