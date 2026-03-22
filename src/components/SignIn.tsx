import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { userAdmin, userNomal } from "../mock/mockdata";
import { useDispatch } from "react-redux";
import type { AppDispatch } from "../app/store";
import { login } from "../auth/authSlice";
import { toast } from "react-toastify";

interface SignInRequest {
  username: string;
  password: string;
}

const SignIn = () => {
  const [signInRequest, setSignInRequest] = useState<SignInRequest>({
    username: "",
    password: "",
  });

  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setSignInRequest({
      ...signInRequest,
      [name]: value,
    });
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();

    if (!signInRequest.username || !signInRequest.password) {
      toast.warning("Vui lòng nhập đầy đủ thông tin");
      return;
    }

    const matchNormal =
      signInRequest.username === userNomal.username &&
      signInRequest.password === userNomal.password;
    const matchAdmin =
      signInRequest.username === userAdmin.username &&
      signInRequest.password === userAdmin.password;

    const user = matchNormal ? userNomal : matchAdmin ? userAdmin : null;

    if (user) {
      const token = "1112313423784934839w483943w4";
      const role = user.username === "admin" ? "admin" : "";
      dispatch(
        login({
          token,
          role,
          user: {
            username: user.username,
            email: user.email,
            password: "",
          },
        })
      );
      toast.success("Đăng nhập thành công!");
      navigate("/");
    } else {
      toast.error("Sai thông tin đăng nhập!");
    }
  };

  return (
    <div className="flex justify-center items-center h-[80vh]">
      <form
        onSubmit={handleLogin}
        className="bg-white shadow-lg rounded-2xl p-8 w-[350px]"
      >
        <h2 className="text-2xl font-bold mb-5 text-center">Sign In</h2>

        <input
          type="text"
          name="username"
          placeholder="Username"
          value={signInRequest.username}
          onChange={handleChange}
          className="w-full border p-2 rounded-lg mb-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={signInRequest.password}
          onChange={handleChange}
          className="w-full border p-2 rounded-lg mb-5 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />

        <button
          type="submit"
          className="w-full bg-blue-500 text-white py-2 rounded-lg
                     transition-all duration-200 ease-in-out
                     hover:bg-blue-600 hover:scale-105 active:scale-95"
        >
          Login
        </button>

        <p className="mt-4 text-center">
          Chưa có tài khoản?{" "}
          <Link to="/register" className="text-blue-500 hover:underline">
            Sign Up
          </Link>
        </p>
      </form>
    </div>
  );
};

export default SignIn;