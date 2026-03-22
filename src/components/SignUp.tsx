import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import type { User } from "../auth/authSlice";
import { register } from "../auth/authSlice";
import { useDispatch } from "react-redux";
import type { AppDispatch } from "../app/store";
import { toast } from "react-toastify";

const SignUp = () => {
  const [formData, setFormData] = useState<User>({
    username: "",
    email: "",
    password: "",
  });

  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.username || !formData.email || !formData.password) {
      toast.warning("Vui lòng nhập đầy đủ thông tin");
      return;
    }

    dispatch(register({ user: formData }));

    toast.success("Đăng ký thành công!");
    navigate("/login");
  };

  return (
    <div className="flex justify-center items-center h-[80vh]">
      <form
        onSubmit={handleRegister}
        className="bg-white shadow-lg rounded-2xl p-8 w-[350px]"
      >
        <h2 className="text-2xl font-bold mb-5 text-center">Sign Up</h2>

        <input
          type="text"
          name="username"
          placeholder="Username"
          value={formData.username}
          onChange={handleChange}
          className="w-full border p-2 rounded-lg mb-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          className="w-full border p-2 rounded-lg mb-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
          className="w-full border p-2 rounded-lg mb-5 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />

        <button
          type="submit"
          className="w-full bg-green-500 text-white py-2 rounded-lg
                     transition-all duration-200 ease-in-out
                     hover:bg-green-600 hover:scale-105 active:scale-95"
        >
          Register
        </button>

        <p className="mt-4 text-center">
          Đã có tài khoản?{" "}
          <Link to="/login" className="text-blue-500 hover:underline">
            Sign In
          </Link>
        </p>
      </form>
    </div>
  );
};

export default SignUp;