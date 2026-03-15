import { faCalendar } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useQueries } from "@tanstack/react-query";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import CustomButton from "../../../Components/CustomButton";
import { Graph } from "../../../Components/Graph";
import StatCard from "../../../Components/StatsCard/index";
import { getCharts, getDashboardData } from "../../../Services/Admin/Dashboard";
import { showErrorToast } from "../../../Utils/helper";
import "./style.css";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

const Dashboard = () => {
  const navigate = useNavigate();

  const selectOptions = [
    { value: "yearly", text: "Yearly" },
    { value: "past6months", text: "Past 6 Months" },
    { value: "monthly", text: "Monthly" },
  ];

  const [selectedValues, setSelectedValues] = useState({
    appointments: "yearly",
    users: "yearly",
    consultants: "yearly",
    physicians: "yearly",
    nurses: "yearly",
  });

  const handleSelectChange = (key, value) => {
    setSelectedValues((prev) => ({ ...prev, [key]: value }));
  };

  const queries = useQueries({
    queries: [
      { queryKey: ["dashboardCardDetails"], queryFn: getDashboardData },
      {
        queryKey: ["userChartDetails", selectedValues.users],
        queryFn: () =>
          getCharts("user", { role: "user", type: selectedValues.users }),
      },
      {
        queryKey: ["nurseChartDetails", selectedValues.nurses],
        queryFn: () =>
          getCharts("user", { role: "nurse", type: selectedValues.nurses }),
      },
      {
        queryKey: ["physicianChartDetails", selectedValues.physicians],
        queryFn: () =>
          getCharts("user", {
            role: "physician",
            type: selectedValues.physicians,
          }),
      },
      {
        queryKey: ["doctorChartDetails", selectedValues.consultants],
        queryFn: () =>
          getCharts("user", {
            role: "doctor",
            type: selectedValues.consultants,
          }),
      },
      {
        queryKey: ["appointmentChartDetails", selectedValues.appointments],
        queryFn: () =>
          getCharts("appointment", { type: selectedValues.appointments }),
      },
    ],
  });

  if (queries?.some((q) => q?.isLoading)) {
  }
  const isLoading = queries?.some((q) => q?.isLoading);

  if (queries.some((q) => q.isError))
    showErrorToast(queries.find((q) => q.isError)?.error);

  const [
    dashboardData,
    userChartData,
    nurseChartData,
    physicianChartData,
    doctorChartData,
    appointmentChartData,
  ] = queries.map((q) => q.data);

  return (
    <>
      <div className="container-fluid">
        <div className="row mb-3">
          <div className="col-12">
            <h2 className="mainTitle mb-0">Dashboard</h2>
            <div
              className="dashCard text-center mt-3 mb-4"
              style={{ maxWidth: 680, margin: "0 auto" }}
            >
              <h5 className="mb-3">View Upcoming Appointments</h5>
              <FontAwesomeIcon
                icon={faCalendar}
                className="primaryColor"
                style={{ fontSize: 100, display: "block", margin: "0 auto" }}
              />
              <CustomButton
                text="View Calendar"
                className="site-btn px-5 mt-3"
                onClick={() => navigate("/admin/appointment-calendar")}
              />
            </div>
            <div className="row">
              {isLoading
                ? [...Array(3)].map((_, index) => (
                    <div className="col-md-6 col-xl-4 mb-3" key={index}>
                      <Skeleton height={190} />
                    </div>
                  ))
                : dashboardData?.map((stats, index) => (
                    <div className="col-md-6 col-xl-4 mb-3" key={index}>
                      <StatCard item={stats} statsChange={true} />
                    </div>
                  ))}
            </div>
          </div>
        </div>
        {[
          {
            key: "appointments",
            heading: "Total Appointments",
            label: "Appointments",
            item: appointmentChartData,
          },
          {
            key: "users",
            heading: "Total Users",
            label: "Users",
            item: userChartData,
          },
          {
            key: "consultants",
            heading: "Total Consultants",
            label: "Consultants",
            item: doctorChartData,
          },
          {
            key: "physicians",
            heading: "Total Physicians",
            label: "Physicians",
            item: physicianChartData,
          },
          {
            key: "nurses",
            heading: "Total Nurses",
            label: "Nurses",
            item: nurseChartData,
          },
        ].map(({ key, heading, label, item }) => (
          <div className="row mb-3" key={key}>
            <div className="col-12">
              <div className="statsCard">
                <Graph
                  heading={heading}
                  label={label}
                  item={item}
                  selectedValue={selectedValues[key]}
                  onSelectChange={(value) => handleSelectChange(key, value)}
                  options={selectOptions}
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default Dashboard;
