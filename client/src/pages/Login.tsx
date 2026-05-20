import { Link, useNavigate } from "react-router-dom";
import { useAuthStore } from "../store/authStore";

const Login = () => {
  const navigate = useNavigate();

  const { setAuth } = useAuthStore();

  const handleLogin = () => {
    setAuth(
      {
        id: "1",
        username: "Aryan",
        email: "aryan@example.com",
      },
      "fake-jwt-token"
    );

    navigate("/");
  };

  return (
    <div className="h-screen flex items-center justify-center bg-[#0b141a]">
      <div className="w-full max-w-md bg-[#202c33] p-8 rounded-2xl shadow-xl">
        
        <h1 className="text-3xl font-bold text-white mb-8 text-center">
          Login
        </h1>

        <div className="space-y-4">

          <input
            type="email"
            placeholder="Email"
            className="
              w-full
              bg-[#2a3942]
              text-white
              px-4
              py-3
              rounded-xl
              outline-none
            "
          />

          <input
            type="password"
            placeholder="Password"
            className="
              w-full
              bg-[#2a3942]
              text-white
              px-4
              py-3
              rounded-xl
              outline-none
            "
          />

          <button
            onClick={handleLogin}
            className="
              w-full
              bg-green-500
              hover:bg-green-600
              transition
              text-white
              py-3
              rounded-xl
              font-semibold
            "
          >
            Login
          </button>

          <p className="text-gray-400 text-center">
            Don't have an account?{" "}

            <Link
              to="/register"
              className="text-green-400"
            >
              Register
            </Link>
          </p>

        </div>
      </div>
    </div>
  );
};

export default Login;