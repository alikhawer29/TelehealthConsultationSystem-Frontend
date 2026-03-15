import { useQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import CustomButton from "../../../Components/CustomButton";
import CustomTable from "../../../Components/CustomTable";
import TableDropdown from "../../../Components/TableDropdown";
import {
  labSlotsManagementHeaders,
  slotsManagementHeaders,
} from "../../../Config/TableHeaders"; // Table Headers
import withFilters from "../../../HOC/withFilters ";
import withModal from "../../../HOC/withModal";
import { useFetchTableData } from "../../../Hooks/useTable";
import { getSlotListing, slotsAvailablity } from "../../../Services/Admin/Slot";
import {
  dateFormat,
  getDay,
  serialNum,
  showErrorToast,
  usePageTitle,
} from "../../../Utils/helper";
import "./style.css";

const SlotsManagement = ({
  filters,
  setFilters,
  pagination,
  updatePagination,
}) => {
  const [activeTab, setActiveTab] = useState("homecare");
  const [activeSlotsButton, setActiveSlotsButton] = useState(true);
  usePageTitle('Wellxa at Home Slots Management')

  const navigate = useNavigate();
  const location = useLocation();

  // Set the activeTab from location.state if it's available
  useEffect(() => {
    const tabFromLocation = location.state?.activeTab;
    if (tabFromLocation) {
      setActiveTab(tabFromLocation);
    }
  }, [location.state]);

  const {
    data: fetchedData,
    isLoading,
    isError,
    error,
  } = useFetchTableData(
    "slotsListing",
    { ...filters, slot_type: activeTab },
    updatePagination,
    getSlotListing
  );

  const slots = fetchedData?.data ?? [];

  const {
    data: slotAvailableData,
    isLoadingSlotAvailable,
    isErrorSlotAvailable,
    errorSlotAvailable,
    // refetch: refetchSlotAvailable, // You likely don't need this anymore
  } = useQuery({
    queryKey: ["slotsAvailability", activeTab], // 👈 activeTab in key triggers refetch
    queryFn: () => slotsAvailablity(activeTab),
    enabled: !!activeTab, // 👈 only run if activeTab has a value
    refetchOnWindowFocus: false,
    retry: 1,
  });

  // Update the condition to set the active slots button only when data is loaded
  useEffect(() => {
    if (
      !isLoading &&
      !isError &&
      (activeTab === "lab" || activeTab === "iv_drip")
    ) {
      setActiveSlotsButton(slots.length === 0); // Show button if no slots
    }
  }, [isLoading, isError, slots, activeTab]); // Re-run the effect when these dependencies change

  if (isError) showErrorToast(error);

  const typeMap = {
    homecare: "home",
    lab: "lab",
    iv_drip: "iv_drip",
    nursing_care: "nursing_care",
  };

  return (
    <div className="container-fluid">
      <div className="row">
        <div className="col-12">
          <div className="dashCard">
            <div className="row mb-5">
              <div className="col-12">
                <div className="d-flex align-items-center gap-3 justify-content-between">
                  <h2 className="mainTitle mb-0">Wellxa at Home Slots Management</h2>

                  {/* Conditionally render the button based on the state */}
                  {(activeTab === "homecare" || activeTab === "nursing_care") &&
                    slotAvailableData && (
                      <CustomButton
                        text="Add Slot"
                        onClick={() =>
                          navigate(
                            `/admin/slots-management/add?type=${activeTab === "homecare"
                              ? "home"
                              : activeTab === "lab"
                                ? "lab"
                                : activeTab === "nursing_care"
                                  ? "nursing_care"
                                  : activeTab === "iv_drip"
                                    ? "iv_drip"
                                    : ""
                            }`,
                            { state: { fromTab: activeTab } }
                          )
                        }
                      />
                    )}
                </div>
              </div>
            </div>
            <div className="text-center">
              <ul className="nav site-tabs nav-tabs mb-4">
                <li className="nav-item">
                  <button
                    className={`nav-link ${activeTab === "homecare" ? "active" : ""
                      }`}
                    onClick={() => setActiveTab("homecare")}
                  >
                    Physiotherapy
                  </button>
                </li>
                <li className="nav-item">
                  <button
                    className={`nav-link ${activeTab === "iv_drip" ? "active" : ""
                      }`}
                    onClick={() => setActiveTab("iv_drip")}
                  >
                    IV Drip Services
                  </button>
                </li>
                <li className="nav-item">
                  <button
                    className={`nav-link ${activeTab === "lab" ? "active" : ""
                      }`}
                    onClick={() => setActiveTab("lab")}
                  >
                    Lab Services
                  </button>
                </li>
                <li className="nav-item">
                  <button
                    className={`nav-link ${activeTab === "nursing_care" ? "active" : ""
                      }`}
                    onClick={() => setActiveTab("nursing_care")}
                  >
                    Nursing Care
                  </button>
                </li>
              </ul>
            </div>

            <div className="statsCard">
              <div className="row mb-3">
                <div className="col-12">
                  <CustomTable
                    filters={filters}
                    setFilters={setFilters}
                    loading={isLoading}
                    headers={
                      activeTab === "homecare" || activeTab === "nursing_care"
                        ? slotsManagementHeaders
                        : labSlotsManagementHeaders
                    }
                    pagination={pagination}
                    dateFilters={[
                      {
                        from: "from",
                        to: "to",
                      },
                    ]}
                  >
                    <tbody>
                      {slots?.map((slot, index) => (
                        <tr key={slot?.id}>
                          <td>
                            {serialNum(
                              (filters.page - 1) * filters.per_page + index + 1
                            )}
                          </td>
                          {activeTab === "homecare" ||
                            activeTab === "nursing_care" ? (
                            <td>{slot?.reference?.name}</td>
                          ) : (
                            ""
                          )}

                          <td>
                            {getDay(slot?.created_at)} -{" "}
                            {dateFormat(slot?.created_at)}
                          </td>
                          <td className="px-4">
                            {/* <Link
                              to={
                                (`${
                                  activeTab === "homecare" ||
                                  activeTab === "nursing_care"
                                    ? `/admin/slots-management/history`
                                    : `/admin/slots-management/details`
                                }/${
                                  activeTab === "homecare" ||
                                  activeTab === "nursing_care"
                                    ? slot?.reference_id
                                    : slot?.id
                                }`,
                                typeMap[activeTab]
                                  ? `?type=${typeMap[activeTab]}`
                                  : "")
                              }
                              
                            >
                              <FontAwesomeIcon icon={faEye} />
                            </Link> */}
                            <TableDropdown
                              onlyEye
                              view
                              showEye={true}
                              itemId={
                                activeTab === "homecare" ||
                                  activeTab === "nursing_care"
                                  ? slot?.reference_id
                                  : slot?.id
                              }
                              linkPath={
                                activeTab === "homecare" ||
                                  activeTab === "nursing_care"
                                  ? `/admin/slots-management/history`
                                  : `/admin/slots-management/details`
                              }
                              itemType={typeMap[activeTab] || ""}
                              refName={slot?.reference?.name}
                            />
                          </td>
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

export default withModal(withFilters(SlotsManagement));
