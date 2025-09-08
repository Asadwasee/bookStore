import banner from "../../public/banner.jpg";

function Banner() {
  return (
    <div className="max-w-screen-2xl container mx-auto md:px-20 px-4 flex flex-col md:flex-row my-8">
      <div className="order-2 md:order-1 md:w-1/2 w-full mt-12 md:mt-32">
        <div className="space-y-12">
          <h1 className="text-4xl font-bold">
            Hello, welcome here to learn something{" "}
            <span className="text-pink-500">new everyday!</span>
          </h1>
          <p className="text-xl text-gray-600">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam
            ab, dolorum cupiditate itaque deleniti natus fuga unde aspernatur
            totam saepe!consectetur adipisicing elit. Quisquam ab, dolorum
          </p>
        </div>

        <label className="input validator w-full mt-10  outline-none border-1 border-gray-300 px-4 py-2">
          <svg
            className="h-[1.4em] opacity-50"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24 "
          >
            <g
              strokeLinejoin="round"
              strokeLinecap="round"
              strokeWidth="2.5"
              fill="none"
              stroke="currentColor"
            >
              <rect width="20" height="16" x="2" y="4" rx="2"></rect>
              <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
            </g>
          </svg>
          <input
            type="email"
            placeholder="Enter your email address"
            required
            className="text-lg "
          />
        </label>
        <div className="validator-hint hidden">Enter valid email address</div>
        <button className="btn btn-secondary mt-6">Secondary</button>
      </div>

      <div className="order-1 md:w-1/2 w-full">
        <img src={banner} className="w-full h-125 md:h-full " alt="" />
      </div>
    </div>
  );
}

export default Banner;
