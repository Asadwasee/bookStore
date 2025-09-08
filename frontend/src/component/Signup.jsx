import { useForm } from "react-hook-form";
import { Link } from "react-router-dom";
import Login from "./Login";

function Signup() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    console.log("Form Data:", data);
  };
  return (
    <div className="flex items-center justify-center h-screen bor">
      <div
        id="my_modal_3"
        className="border-gray-400 border-[1px] shadow-lg p-5 rounded-md relative"
      >
        <form onSubmit={handleSubmit(onSubmit)}>
          {/* X Button */}
          <Link
            to="/"
            className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2 hover:bg-red-500"
          >
            ✕
          </Link>

          <h3 className="font-bold text-lg">Signup</h3>

          {/* name */}
          <div className=" mt-4 space-y-2">
            <span>Name</span>
            <br />
            <input
              type="text"
              placeholder="Enter Name"
              className="w-80 px-3 py-2 border-gray-400 border rounded-md outline-none"
              {...register("name", { required: true })}
            />
            <br />
            {errors.name && (
              <span className="text-red-500">Name is required</span>
            )}
          </div>

          {/* email */}
          <div className=" mt-4 space-y-2">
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

          {/* password */}
          <div className=" mt-4 space-y-2">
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
              Signup
            </button>
            <p>
              Already registered?{" "}
              <Link
                to="/login"
                className="underline text-blue-500 cursor-pointer"
              >
                Login
              </Link>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Signup;
