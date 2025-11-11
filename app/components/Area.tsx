// components/Area.tsx
"use client";
import dynamic from "next/dynamic";
const Chart = dynamic(() => import("react-apexcharts"), { ssr: false });

export default function Area({
  title,
  series,
  annotationX,
}: {
  title: string;
  series: { name: string; data: { x: string; y: number }[] }[];
  annotationX?: string; // дата для вертикальной линии
}) {
  const options: ApexCharts.ApexOptions = {
    chart: { type: "area", toolbar: { show: false }, zoom: { enabled: false } },
    stroke: { curve: "smooth", width: 2 },
    dataLabels: { enabled: false },
    fill: { type: "gradient", gradient: { opacityFrom: 0.4, opacityTo: 0.1 } },
    xaxis: { type: "datetime" },
    yaxis: { tickAmount: 4 },
    grid: { borderColor: "#e5e7eb" },
    colors: ["#EAB308"], // жёлтый; второй график можно зелёный
    annotations: annotationX
      ? {
          xaxis: [
            {
              x: new Date(annotationX).getTime(),
              strokeDashArray: 6,
              borderColor: "#6b7280",
              label: {
                text: "",
              },
            },
          ],
          points: [
            {
              x: new Date(annotationX).getTime(),
              y: series[0].data.find((d) => d.x === annotationX)?.y,
              marker: { size: 6, fillColor: "#fff", strokeColor: "#EAB308" },
              label: {
                text: `${series[0].name.toUpperCase()}: ${
                  series[0].data.find((d) => d.x === annotationX)?.y
                }\n${annotationX}`,
                borderColor: "#EAB308",
                style: { background: "#fff", color: "#111827" },
              },
            },
          ],
        }
      : {},
  };

  return (
    <div className="bg-white rounded-xl p-4">
      <div className="flex justify-between items-center mb-2">
        <h3 className="font-semibold text-gray-800">{title}</h3>
        <div className="text-xs flex gap-4 text-gray-500">
          <button>1 WEEK</button>
          <button>2 WEEK</button>
          <button>1 MONTH</button>
          <button className="font-bold">1 YEAR</button>
        </div>
      </div>
      <Chart options={options} series={series} type="area" height={260} />
    </div>
  );
}
