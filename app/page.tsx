import Area from "./components/Area";

const orders = [
  { x: "2025-02-01", y: 6 },
  { x: "2025-02-07", y: 25 },
  { x: "2025-02-14", y: 32 },
  { x: "2025-02-21", y: 55 },
  { x: "2025-02-25", y: 68 },
  { x: "2025-02-27", y: 78 },
];

const profits = [
  { x: "2025-02-01", y: 85 },
  { x: "2025-02-07", y: 240 },
  { x: "2025-02-14", y: 520 },
  { x: "2025-02-21", y: 820 },
  { x: "2025-02-25", y: 1150 },
  { x: "2025-02-27", y: 1400 },
];
export default function Home() {
  return (
    <div className="bg-white text-gray-950 rounded-lg py-4 px-14 h-full flex flex-col min-h-0">
      <div className="">
        <ul className="flex justify-between">
          <li className="text-[#828282] text-xl">
            1264 orders
            <span className="text-orange-500 block font-semibold">Create</span>
          </li>
          <li className="text-[#828282] text-xl">
            721 orders
            <span className="text-orange-500 block font-semibold">
              Shipping
            </span>
          </li>
          <li className="text-[#828282] text-xl">
            42 orders
            <span className="text-red-500 block font-semibold">delivered</span>
          </li>
          <li className="text-[#828282] text-xl">
            480 orders
            <span className="text-green-500 block font-semibold">canceled</span>
          </li>
          <li className="text-[#828282] text-xl">
            12 orders
            <span className="text-red-500 block font-semibold">
              partial delivered
            </span>
          </li>
          <li className="text-[#828282] text-xl">
            9 orders
            <span className="text-red-500 block font-semibold">
              not accepted
            </span>
          </li>
        </ul>
      </div>
      <div className="w-full h-px bg-gray-300 rounded-lg mt-5"></div>
      <div className="space-y-8">
        <Area
          title="ORDERS OVER TIME"
          series={[{ name: "Orders", data: orders }]}
          annotationX="2023-02-25"
        />
        <Area
          title="PROFIT OVER TIME"
          series={[{ name: "Profits", data: profits }]}
          annotationX="2023-02-25"
        />
      </div>
    </div>
  );
}
