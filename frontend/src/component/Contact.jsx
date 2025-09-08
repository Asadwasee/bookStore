import { useForm } from "react-hook-form";

function Contact() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    console.log("Form Data:", data);
  };
  return (
    <>
      <div className="flex items-center justify-center h-screen bg-gray-100">
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="w-[400px] bg-white p-6 shadow-lg rounded-lg"
        >
          <h1 className="text-2xl font-bold ">Contact Us</h1>
          <div className="mt-4">
            <label htmlFor="">Name</label>
            <br />
            <input
              className="w-full px-3 py-2 border border-gray-400 rounded-md outline-none"
              type="text"
              placeholder="Enter your name"
              {...register("name", { required: true })}
            />
            <br />
            {errors.name && (
              <span className="text-red-500">Name is required</span>
            )}
          </div>
          <div className="mt-4">
            <label htmlFor="">Email</label>
            <br />
            <input
              className="w-full px-3 py-2 border border-gray-400 rounded-md outline-none"
              type="email"
              placeholder="Email Address"
              {...register("email", { required: true })}
            />
            <br />
            {errors.email && (
              <span className="text-red-500">Email is required</span>
            )}
          </div>
          <div className="mb-4 mt-4">
            <label className="">Message</label>
            <br />
            <textarea
              rows="4"
              placeholder="Enter your message"
              className="w-full px-3 py-2 border border-gray-400 rounded-md outline-none"
              {...register("message", { required: true })}
            ></textarea>
            <br />
            {errors.message && (
              <span className="text-red-500">Message is required</span>
            )}
          </div>
          <button className="bg-blue-400 text-white px-4 py-2 cursor-pointer rounded-md hover:bg-blue-700">
            Submit
          </button>
        </form>
      </div>
    </>
  );
}

export default Contact;
