import React from "react";
import { Link, useNavigate } from "react-router";
import Button from "../component/Button";
import { useRef, useState, useEffect } from "react";

const Login = () => {
  // Initialize navigation and state management hooks
    const navigate = useNavigate();
    const formRef = useRef(null);
    const submitDataRef = useRef(null);
    const [submitTrigger, setSubmitTrigger] = useState(0);
    const [statusMessage, setStatusMessage] = useState('');

    // Effect hook to handle login when submitTrigger changes
    useEffect(() => {
      // Check if there is data to submit before making the API call
        if (!submitDataRef.current) return;
// Function to perform the login API call
        const loginUser = async () => {
          // Get the data to submit from the ref and make a POST request to the login endpoint
            const data = submitDataRef.current;
            try {
                const response = await fetch('http://localhost:3000/api/auth/login', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify(data),
                });
// Check if the response is not ok and handle errors accordingly
                if (!response.ok) {
                    const errorData = await response.json();
                    setStatusMessage(errorData.message || 'Login failed');
                    return;
                }

                setStatusMessage('Login successful');
                navigate('/dashboard');
            } catch (error) {
                console.error('Login error:', error);
                setStatusMessage('Network error during login');
            }
        };
// Call the loginUser function to perform the login operation
        loginUser();
    }, [submitTrigger]);
// Function to handle form submission and trigger the login process
    function handleSubmit(event) {
      // Prevent the default form submission behavior and prepare the data to be submitted for login
        event.preventDefault();

        // Check if the form reference is available before accessing form elements
        if (!formRef.current) return;

        // Get the form data and store it in the submitDataRef to be used in the login API call
        const form = formRef.current;
        submitDataRef.current = {
            email: form.elements.email.value,
            password: form.elements.password.value,
        };
        console.log("Sending payload to backend:", submitDataRef.current);
        setSubmitTrigger((prev) => prev + 1);
    }

  return (
    <div className="login">
      <h1>Welcome Back</h1>
      <p className="desc">Please sign in to continue</p>

      <form className="login-form" ref={formRef} onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="email">Email:</label>
          <input type="email" id="email" name="email" required placeholder="Enter your email"/>
        </div>
        <div className="form-group">
          <label htmlFor="password">Password:</label>
          <input type="password" id="password" name="password" required placeholder="Enter your password"/>
        </div>

        <Button text="Sign In" />
      </form>

      <p>
        Don't have an account?{" "}
        <Link to="/signup" className="link">
          Sign up
        </Link>
      </p>
    </div>
  );
};

export default Login;
