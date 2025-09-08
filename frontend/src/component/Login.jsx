import { useForm } from "react-hook-form";
import { Link } from "react-router-dom";

function Login() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    console.log("Form Data:", data);
  };
  return (
    <div className="flex items-center justify-center h-screen">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="border-gray-400 border-[1px] shadow-lg p-5 rounded-md relative"
      >
        {/* X Button */}
        <Link
          to="/"
          className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2"
        >
          ✕
        </Link>

        <h3 className="font-bold text-lg">Login</h3>

        {/* Email */}
        <div className="mt-4 space-y-2">
          <span>Email</span>
          <br />
          <input
            type="email"
            placeholder="Enter Email"
            className="w-80 px-3 py-2 border-gray-400 border rounded-md outline-none"
            {...register("email", { required: true })}
          />
          <br />
          {errors.email && (
            <span className="text-red-500">Email is required</span>
          )}
        </div>

        {/* Password */}
        <div className="mt-4 space-y-2">
          <span>Password</span>
          <br />
          <input
            type="password"
            placeholder="Enter Password"
            className="w-80 px-3 py-2 border-gray-400 border rounded-md outline-none"
            {...register("password", { required: true })}
          />
          <br />
          {errors.password && (
            <span className="text-red-500">Password is required</span>
          )}
        </div>

        <div className="flex justify-around mt-4">
          <button className="bg-pink-500 text-white px-3 py-1 rounded-md hover:bg-pink-700 duration-300">
            Login
          </button>
          <p>
            Not registered?{" "}
            <Link
              to="/signup"
              className="underline text-blue-500 cursor-pointer"
            >
              Signup
            </Link>
          </p>
        </div>
      </form>
    </div>
  );
}

export default Login;
