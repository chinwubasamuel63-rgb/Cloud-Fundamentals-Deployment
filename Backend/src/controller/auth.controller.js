import Auth from "../model/auth.schema.js";

export const signup = async (req, res) => {
  try {
    // Extract user data from the request body
    const { username, email, password } = req.body;

    // Here you would typically add logic to validate the input, hash the password, and save the user to the database
    if (!username || !email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }
    // Check if the username or email already exists in the database
    const existingUser = await Auth.findOne({ $or: [{ username }, { email }] });
    if (existingUser) {
      return res
        .status(400)
        .json({ message: "Username or email already exists" });
    }
    // Create a new user instance and save it to the database
    const newUser = {
      username,
      email,
      password, // In a real application, make sure to hash the password before saving
    };
    // Save the user to the database
    const user = await Auth.create(newUser);
    res.status(201).json({ message: "User created successfully", user });
  } catch (error) {
    console.error("Error during signup:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const login = async (req, res) => {
  try {
    // Extract login credentials from the request body
    const { email, password } = req.body;
    // Validate the input and check if the user exists in the database
    if (!email || !password) {
      return res
        .status(400)
        .json({ message: "Email and password are required" });
    }
    // Find the user by email and compare the provided password with the stored hashed password
    const user = await Auth.findOne({ email });

    if (!user) {
      return res.status(400).json({ message: "Invalid email or password" });
    }
    // Compare the provided password with the stored hashed password
    const isMatch = await user.comparePassword(password);
    
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid email or password" });
    }
    // If the login is successful, you can generate a token (e.g., JWT) and send it back to the client
    res.status(200).json({
      message: "Login successful",
      user: {
        _id: user._id,
        username: user.username,
        email: user.email,
      },
    });
    
  } catch (error) {
    console.error("Error during login:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};
