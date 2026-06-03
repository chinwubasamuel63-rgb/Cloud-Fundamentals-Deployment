import React from "react";
import Button from "../component/Button";
import { Link, useNavigate } from "react-router";
import { useRef, useState, useEffect } from "react";

const Signup = () => {
  const navigate = useNavigate();
  const formRef = useRef(null);
  const submitDataRef = useRef(null);
  const [submitTrigger, setSubmitTrigger] = useState(0);
  const [statusMessage, setStatusMessage] = useState('');

  useEffect(() => {
    if (!submitDataRef.current) return;

    const registerUser = async () => {
      const data = submitDataRef.current;
      try {
        const response = await fetch('http://localhost:3000/api/auth/register', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(data),
        });

        if (!response.ok) {
          const errorData = await response.json();
          setStatusMessage(errorData.message || 'Signup failed');
          return;
        }

        setStatusMessage('Signup successful');
        navigate('/dashboard');
      } catch (error) {
        console.error('Signup error:', error);
        setStatusMessage('Network error during signup');
      }
    };

    registerUser();
  }, [submitTrigger]);

  function handleSubmit(event) {
    event.preventDefault();
    if (!formRef.current) return;

    const form = formRef.current;
    submitDataRef.current = {
      username: form.elements.username.value,
      email: form.elements.email.value,
      password: form.elements.password.value,
    };

    setSubmitTrigger((prev) => prev + 1);
  }

  return (
    <div className="signup">
      <h2>Create an Account</h2>
      <p className="desc">Join us today and create your account</p>

      <form className="signup-form" ref={formRef} onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="name">Username:</label>
          <input
            type="text"
            id="username"
            name="username"
            required
            placeholder="Enter your username"
          />
        </div>
        <div className="form-group">
          <label htmlFor="email">Email:</label>
          <input
            type="email"
            id="email"
            name="email"
            required
            placeholder="Enter your email"
          />
        </div>
        <div className="form-group">
          <label htmlFor="password">Password:</label>
          <input
            type="password"
            id="password"
            name="password"
            required
            placeholder="Enter your password"
          />
        </div>
        <Button text="Sign Up" Link to="/login"/>
      </form>
      {statusMessage && <p className="status">{statusMessage}</p>}
      <p>
        Already have an account?{" "}
        <Link to="/login" className="link">
          Sign in
        </Link>
      </p>
    </div>
  );
};

export default Signup;
