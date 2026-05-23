import React from "react";

function Signup() {
  return (
    <section className="flex justify-center items-center h-screen " >
      <div className="w-auto h-auto ">
        <div className="flex flex-col items-center ">
          <h2 className="text-2xl">
            <i className="fas fa-user-plus"></i>Signup
          </h2>
          <p className="p-2 text-s">
            Create you account to start tracking your expense
          </p>
        </div>

        <form action="" className="flex flex-col  rounded border border-amber-300/25 hover:scale-99 shadow-[0_0_15px_rgba(245,158,11,0.4)] p-5">
          <label htmlFor="" className="font-bold">
            FullName
          </label>

          <div className="border border-gray-100 rounded flex  justify-items-center mb-2">
            <div className="bg-gray-400 p-2 rounded-l">
              <i className="fas fa-envelope text-gray-600"></i>
            </div>

            <input
              type="text"
              className="w-full outline-none flex items-center p-2"
              placeholder="Enter your full name"
            />
          </div>
          <label htmlFor="" className="font-bold">
            Email
          </label>

          <div className="border border-gray-100 rounded flex  justify-items-center mb-2">
            <div className="bg-gray-400 p-2 rounded-l">
              <i className="fas fa-user text-gray-600"></i>
            </div>

            <input
              type="text"
              className="w-full outline-none flex items-center p-2"
              placeholder="Enter your Email"
            />
          </div>
          <label htmlFor="" className="font-bold">
            Password
          </label>

          <div className="border border-gray-100 rounded flex  justify-items-center mb-2">
            <div className="bg-gray-400 p-2 rounded-l">
              <i className="fas fa-key text-gray-600"></i>
            </div>

            <input
              type="text"
              className="w-full outline-none flex items-center p-2"
              placeholder="Enter your Password"
            />
          </div>

 
          <button className="bg-blue-500 rounded p-2 text-white mt-5 hover:scale-95 hover:bg-blue-600, hover:text-shadow-indigo-100">
            <i className="fas fa-user-plus pr-7"></i>Signup
          </button>
        </form>
      </div>
    </section>
  );
}

export default Signup;
