import { CChart } from "@coreui/react-chartjs";
import React, { useRef } from "react";
import { Select } from "../GraphSelect";

export const Graph = (props) => {
  const chartRef = useRef(null);

  const handleSelectChange = (e) => {
    const value = e;
    const heading = props.item?.heading; // Ensure item is defined before accessing heading
    props.onSelectChange(value, heading);
  };

  const createGradient = (ctx, chartArea) => {
    const gradient = ctx.createLinearGradient(0, chartArea.top, 0, chartArea.bottom);
    gradient.addColorStop(0, "#084C4D"); // Top color
    gradient.addColorStop(1, "rgba(255, 255, 255, 0.0001)"); // Transparent
    return gradient;
  };

  const chartOptions = {
    scales: {
      x: {
        grid: {
          display: false, // Hides the vertical grid lines
        },
      },
      y: {
        suggestedMin: 0,
        suggestedMax: 10,
      },
    },
    plugins: {
      beforeDraw: (chart) => {
        if (!chartRef.current) return;
        const { ctx, chartArea } = chart;
        if (!chartArea) return; // Skip if the chart is not ready
        const gradient = createGradient(ctx, chartArea);
        chart.data.datasets[0].backgroundColor = gradient; // Apply gradient
        chart.data.datasets[0].fill = true; // Enable area fill
      },
    },
  };

  // Ensure props.item is an array and has the expected structure
  const labels = Array.isArray(props?.item) ? props?.item.map((item) => item[0]) : [];
  const chartData = Array.isArray(props?.item) ? props?.item.map((item) => item[1]) : [];

  return (
    <div className="dashCard">
      <div className="d-sm-flex justify-content-between">
        <h3 className="mainTitle">{props?.heading}</h3>
        <Select
          className="dropdown-graph mainInput w-auto"
          style={props?.style}
          value={props?.selectedValue} // Pass selected value here
          onChange={handleSelectChange}
        >
          {props?.options}
        </Select>
      </div>

      <div className="graph-wrapper">
        <CChart
          ref={chartRef}
          type="line"
          height={90}
          options={chartOptions}
          data={{
            labels,
            datasets: [
              {
                label: props?.label,
                fill: true, // Will be overridden
                backgroundColor: "#E5F4F3", // Placeholder color
                borderColor: "#084C4D",
                pointBackgroundColor: "#fff",
                borderWidth: 4,
                pointBorderColor: "#084C4D",
                data: chartData, // Dynamic data from API response
                tension: 0.5,
              },
            ],
          }}
        />
      </div>
    </div>
  );
};
