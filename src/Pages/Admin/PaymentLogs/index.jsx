import { useEffect, useState } from "react";
import CustomTable from "../../../Components/CustomTable";
import {
  paymentLogsHeaders,
  paymentLogsHomeServicesHeaders,
  paymentLogsLabServicesHeaders,
} from "../../../Config/TableHeaders"; // Table Headers
import { bookingStatus } from "../../../Config/TableStatus";
import withFilters from "../../../HOC/withFilters ";
import { useFetchTableData } from "../../../Hooks/useTable";
import {
  getEarnings,
  getPaymentListing,
} from "../../../Services/Admin/Payment";
import {
  dateFormat,
  getFullName,
  serialNum,
  showErrorToast,
} from "../../../Utils/helper";
import "./style.css";
import { useQuery } from "@tanstack/react-query";

const PaymentLogs = ({ filters, setFilters, pagination, updatePagination }) => {
  const [totalAmount, setTotalAmount] = useState(0);
  const [activeTab, setActiveTab] = useState("doctor");
  const [tableHeaders, setTableHeaders] = useState(paymentLogsHeaders);
  const [activeChildTab, setActiveChildTab] = useState("homecare");

  useEffect(() => {
    if (activeTab === "doctor") {
      setTableHeaders(paymentLogsHeaders);
    } else if (["homecare", "nursing_care"].includes(activeChildTab)) {
      setTableHeaders(paymentLogsHomeServicesHeaders);
    } else if (["iv_drip", "lab"].includes(activeChildTab)) {
      setTableHeaders(paymentLogsLabServicesHeaders);
    }
  }, [activeTab, activeChildTab]);

  const {
    data: fetchedData,
    isLoading,
    isError,
    error,
  } = useFetchTableData(
    "paymentListing",
    { ...filters, type: activeTab === "doctor" ? "doctor" : activeChildTab },
    updatePagination,
    getPaymentListing
  );
  const {
    data: earnings,
    isLoadingEarnings,
    isErrorEarnings,
    errorEarnings,
  } = useQuery({
    queryKey: ["earnings", activeTab, activeChildTab],
    queryFn: () =>
      getEarnings(activeTab === "doctor" ? "doctor" : activeChildTab),
    refetchOnWindowFocus: false,
    retry: 1,
  });

  const paymentManagement = fetchedData?.data ?? [];

  if (isError || isErrorEarnings) showErrorToast(error || errorEarnings);

  const serviceChildTabs = [
    { key: "homecare", label: "Physiotherapy" },
    { key: "iv_drip", label: "IV Drip Services" },
    { key: "lab", label: "Labs Sevices" },
    { key: "nursing_care", label: "Nursing Care" },
  ];

  return (
    <div className="container-fluid">
      <div className="row">
        <div className="col-12">
          <div className="dashCard">
            <div className="row mb-5">
              <div className="col-md-6">
                <h2 className="mainTitle mb-0">Payment Logs</h2>
              </div>
            </div>
            <div className="text-center">
              <ul className="nav site-tabs nav-tabs mb-4">
                {["doctor", "homecare"].map((tab) => (
                  <li className="nav-item" key={tab}>
                    <button
                      className={`nav-link ${
                        activeTab === tab ? "active" : ""
                      }`}
                      onClick={() => {
                        setActiveTab(tab);
                        if (tab === "homecare") {
                          setActiveChildTab("homecare"); // default child
                        }
                      }}
                    >
                      {tab === "doctor" ? "Doctors" : "Wellxa at Home"}
                    </button>
                  </li>
                ))}
              </ul>

              {/* Child Tabs under homecare */}
              <div className="text-center">
                {activeTab === "homecare" && (
                  <ul className="nav nav-pills site-tabs mb-4">
                    {serviceChildTabs.map(({ key, label }) => (
                      <li className="nav-item me-2" key={key}>
                        <button
                          className={`nav-link ${
                            activeChildTab === key ? "active" : ""
                          }`}
                          onClick={() => setActiveChildTab(key)}
                        >
                          {label}
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>

            <div className="statsCard">
              <div className="row mb-3">
                <div className="col-12">
                  <div className="text-end">
                    <h5 className="">
                      Total Earnings: ${earnings?.total.toFixed(2)}
                    </h5>
                  </div>
                  <CustomTable
                    filters={filters}
                    setFilters={setFilters}
                    loading={isLoading}
                    headers={tableHeaders}
                    pagination={pagination}
                    dateFilters={[
                      {
                        title: "Booking Date",
                        from: "booking_from",
                        to: "booking_to",
                      },
                      {
                        title: "Payment Date",
                        from: "from",
                        to: "to",
                      },
                    ]}
                    selectOptions={
                      activeTab === "lab"
                        ? [
                            {
                              title: "booking_type",
                              heading: "Booking Type",
                              options: bookingStatus,
                            },
                          ]
                        : []
                    }
                  >
                    <tbody>
                      {paymentManagement?.map((item, index) => (
                        <tr key={item?.id}>
                          <td>
                            {serialNum(
                              (filters.page - 1) * filters.per_page + index + 1
                            )}
                          </td>
                          <td>#{item?.payable?.booking_id}</td>
                          <td>{getFullName(item?.payer)}</td>
                          <td>
                            {activeTab === "doctor"
                              ? item?.payable?.bookable_name
                              : getFullName(item?.payable?.service_provider)}
                          </td>
                          {activeChildTab === "lab" ||
                          activeChildTab === "iv_drip" ? (
                            <td>
                              {item?.payable?.service_type === "lab_custom"
                                ? "Customized Service"
                                : item?.payable?.service_type === "lab_bundle"
                                ? "Bundle Service"
                                : "Single Service"}
                            </td>
                          ) : (
                            ""
                          )}
                          <td>{item?.payer?.email}</td>
                          <td>{dateFormat(item?.payable?.created_at)}</td>
                          <td>{dateFormat(item?.created_at)}</td>
                          <td>AED{item?.payable?.amount}</td>
                        </tr>
                      ))}
                    </tbody>
                  </CustomTable>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default withFilters(PaymentLogs);
