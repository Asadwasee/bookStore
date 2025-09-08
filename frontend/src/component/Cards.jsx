import React from "react";

function Cards({ item }) {
  console.log(item);

  return (
    <>
      <div className="mt-4 my-3 p-6">
        <div className="card bg-base-100 w-80 shadow-xl hover:scale-105 duration-300">
          <figure>
            <img src={item.image} alt="Book" />
          </figure>
          <div className="card-body">
            <h2 className="card-title">
              {item.name}
              <div className="badge badge-secondary">{item.category}</div>
            </h2>
            <p className="text-gray-600 font-sans">{item.title}</p>
            <div className="card-actions flex justify-between">
              <div className="px-3 py-1 rounded-full border-[2px]">
                RS {item.price}
              </div>
              <div className="cursor-pointer px-3 py-1 rounded-full border-[2px] hover:bg-pink-500 hover:text-white duration-200">
                Buy Now
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Cards;
