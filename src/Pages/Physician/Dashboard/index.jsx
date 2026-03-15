import { faCalendar } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useQueries } from "@tanstack/react-query";
import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import CustomButton from "../../../Components/CustomButton";
import { Graph } from "../../../Components/Graph";
import StatCard from "../../../Components/StatsCard/index";
import { showErrorToast } from "../../../Utils/helper";
import "./style.css";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import {
  getCharts,
  getDashboardData,
} from "../../../Services/User/Physician/Dashboard";
import { useAuth } from "../../../Hooks/useAuth";
import withModal from "../../../HOC/withModal";

const Dashboard = ({ showModal }) => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const modalShown = useRef(false);

  const chartOptions = [
    { value: "yearly", text: "Yearly" },
    { value: "past6months", text: "Past 6 Months" },
    { value: "monthly", text: "Monthly" },
  ];

  const [selectedChartTypes, setSelectedChartTypes] = useState({
    totalAppointments: "yearly",
    newAppointments: "yearly",
  });

  const handleChartTypeChange = (key, value) => {
    setSelectedChartTypes((prev) => ({ ...prev, [key]: value }));
  };

  const dashboardQueries = useQueries({
    queries: [
      {
        queryKey: ["dashboardSummary"],
        queryFn: getDashboardData,
      },
      {
        queryKey: ["totalAppointments", selectedChartTypes.totalAppointments],
        queryFn: () =>
          getCharts("appointment", {
            type: selectedChartTypes.totalAppointments,
            appointment_status: "completed",
          }),
      },
      {
        queryKey: ["newAppointments", selectedChartTypes.newAppointments],
        queryFn: () =>
          getCharts("appointment", {
            type: selectedChartTypes.newAppointments,
            appointment_status: "upcoming",
          }),
      },
    ],
  });

  const isLoading = dashboardQueries.some((q) => q.isLoading);
  const hasError = dashboardQueries.some((q) => q.isError);

  if (hasError) {
    const errorQuery = dashboardQueries.find((q) => q.isError);
    showErrorToast(errorQuery?.error);
  }

  const [dashboardSummary, totalAppointmentsData, newAppointmentsData] =
    dashboardQueries.map((q) => q.data);

  const chartSections = [
    {
      key: "totalAppointments",
      title: "Total Appointments",
      label: "Appointments",
      data: totalAppointmentsData,
    },
    {
      key: "newAppointments",
      title: "New Appointments",
      label: "Appointments",
      data: newAppointmentsData,
    },
  ];

  useEffect(() => {
    if (user && !user.complete_profile && showModal && !modalShown.current) {
      modalShown.current = true;
      showModal(
        "Your profile is incomplete. Please complete it now.",
        false,
        false,
        "/edit-profile",
        true,
        true
      );
    }
  }, [user, showModal, navigate]);

  return (
    <>
      <div className="container-fluid">
        {/* Page Title */}
        <div className="row mb-3">
          <div className="col-12">
            <h2 className="mainTitle mb-0">Dashboard</h2>
            {user?.first_name && (
              <h5 className=" mb-0">Hello {user.first_name}!</h5>
            )}

            {/* Calendar Card */}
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
                onClick={() => navigate("/appointment-calendar")}
              />
            </div>

            {/* Stat Cards */}
            <div className="row">
              {isLoading
                ? [...Array(3)].map((_, index) => (
                    <div className="col-md-6 col-xl-4 mb-3" key={index}>
                      <Skeleton height={190} />
                    </div>
                  ))
                : dashboardSummary?.map((stat, index) => (
                    <div className="col-md-6 col-xl-4 mb-3" key={index}>
                      <StatCard item={stat} statsChange={true} />
                    </div>
                  ))}
            </div>
          </div>
        </div>

        {/* Charts Section */}
        {chartSections.map(({ key, title, label, data }) => (
          <div className="row mb-3" key={key}>
            <div className="col-12">
              <div className="statsCard">
                <Graph
                  heading={title}
                  label={label}
                  item={data}
                  selectedValue={selectedChartTypes[key]}
                  onSelectChange={(value) => handleChartTypeChange(key, value)}
                  options={chartOptions}
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default withModal(Dashboard);
