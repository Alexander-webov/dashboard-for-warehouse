import React from "react";

function AllOrders() {
  return (
    <div className="bg-gray-200 text-gray-950 rounded-lg p-4 h-full flex flex-col min-h-0">
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-3">
          <h3 className="font-bold">All orders</h3>
          <input
            className="py-1 px-5 w-72 bg-white rounded-lg"
            type="text"
            placeholder="Search"
          />
        </div>
        <button className="bg-[#2A2A26] text-white rounded-lg px-8 py-2 cursor-pointer">
          Export
        </button>
      </div>

      <div className="bg-white rounded-lg mt-5 flex-1 min-h-0 overflow-auto p-5">
        List
      </div>
    </div>
  );
}

export default AllOrders;
