import { Link } from "react-router-dom";

const Register = () => {
  return (
    <div className="h-screen flex items-center justify-center bg-[#0b141a]">
      
      <div className="w-full max-w-md bg-[#202c33] p-8 rounded-2xl shadow-xl">
        
        <h1 className="text-3xl font-bold text-white mb-8 text-center">
          Register
        </h1>

        <div className="space-y-4">

          <input
            type="text"
            placeholder="Username"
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
            Create Account
          </button>

          <p className="text-gray-400 text-center">
            Already have an account?{" "}
            <Link
              to="/login"
              className="text-green-400"
            >
              Login
            </Link>
          </p>

        </div>
      </div>
    </div>
  );
};

export default Register;