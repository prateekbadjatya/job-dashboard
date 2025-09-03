import BadRequestError from "../errors/bad-request.js";
import User from "../models/User.js";
import { StatusCodes } from "http-status-codes";
// import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export const register = async (req, res) => {
  try {
    const user = await User.create({
      ...req.body,
    });

    //The res.cookie() function sends a Set-Cookie header in the HTTP response. Browsers automatically store this cookie in memory or disk (depending on the cookie settings). You don’t need to write any code in React to save it.

    /*   After the response, the browser stores the cookie with:
  Name: token
  Value: the JWT
  Flags: HttpOnly, Secure, SameSite, etc.
  Because it’s HTTP-only, JavaScript running on your page cannot read document.cookie for this cookie. This is intentional for security. */

    /* When you call any endpoint that requires authentication:
  const response = await axiosInstance.get('/auth/profile');
  The browser automatically adds the cookie in the Cookie header:
  Cookie: token=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
  The backend reads this cookie, validates the JWT, and responds accordingly.
   */
    /* 
    No — you cannot read an HTTP-only cookie from JavaScript (including the browser console). That’s the whole point of httpOnly: true. */

    res.cookie("token", user.getToken(), {
      httpOnly: true, // JS cannot access it
      sameSite: "strict", // CSRF protection
      maxAge: 2 * 24 * 60 * 60 * 1000, // 2 days
      // maxAge: 60 * 1000, //1min for testing
    });

    res.status(StatusCodes.CREATED).json({
      // token: user.getToken(),
      user: {
        name: user.getName(),
      },
    });
  } catch (error) {
    throw new BadRequestError(`Something went wrong : ${error?.message}`);
  }
};

export const authCheck = async (req, res) => {
  try {
    const token = req.cookies.token; // HTTP-only cookie
    if (!token) {
      return res
        .status(StatusCodes.UNAUTHORIZED)
        .json({ authenticated: false });
    }

    // Verify JWT
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    res.status(StatusCodes.OK).json({
      authenticated: true,
      user: {
        id: decoded.id,
        name: decoded.name,
        email: decoded.email,
        role: decoded.role, // now available
      },
    });
  } catch (error) {
    res.status(StatusCodes.UNAUTHORIZED).json({ authenticated: false });
  }
};

export const login = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    throw new BadRequestError("Please email and Password");
  }

  const user = await User.findOne({
    email,
  });

  if (!user) {
    throw new UnauthenticatedError("User does not found");
  }

  let isPasswordCorrect = await user.comparePassword(password);

  if (!isPasswordCorrect) {
    throw new UnauthenticatedError("Invalid Credentials");
  }

  const token = user.getToken();

  res.cookie("token", token, {
    httpOnly: true, // JS cannot access it
    sameSite: "strict", // CSRF protection
    maxAge: 2 * 24 * 60 * 60 * 1000, // 2 days
    // maxAge: 60 * 1000, //1min for testing
  });

  res.status(StatusCodes.OK).json({
    // token,
    user: {
      name: user.name,
    },
  });
};
