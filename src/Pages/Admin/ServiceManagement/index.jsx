import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import CustomButton from "../../../Components/CustomButton";
import CustomTable from "../../../Components/CustomTable";
import TableDropdown from "../../../Components/TableDropdown";
import { serviceManagementHeaders } from "../../../Config/TableHeaders"; // Table Headers
import withFilters from "../../../HOC/withFilters ";
import withModal from "../../../HOC/withModal";
import { useFetchTableData } from "../../../Hooks/useTable";
import {
  getServiceListing,
  updateStatus,
} from "../../../Services/Admin/Service";
import {
  dateFormat,
  getStatus,
  serialNum,
  showErrorToast,
  usePageTitle,
} from "../../../Utils/helper";
import "./style.css";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { normalStatus } from "../../../Config/TableStatus";

const ServiceManagement = ({
  showModal,
  filters,
  setFilters,
  pagination,
  updatePagination,
}) => {
  const [activeTab, setActiveTab] = useState("homecare");
  let queryClient = useQueryClient();
  const navigate = useNavigate();
  const location = useLocation();
  usePageTitle('Wellxa at Home Services Management');

  // Set the activeTab from location.state if it's available
  useEffect(() => {
    const tabFromLocation = location.state?.activeTab;
    if (tabFromLocation) {
      setActiveTab(tabFromLocation);
    }
  }, [location.state]);

  const confirmStatusChange = (id, status) => {
    showModal(
      `Are you sure you want to ${status === "Active" ? "Inactivate" : "Activate"
      } this Service?`,
      () => mutation.mutateAsync(id)
    );
  };

  // Status change mutation
  const mutation = useMutation({
    mutationFn: (id) => updateStatus(id),
    onSuccess: (response, id) => {
      queryClient.invalidateQueries(["serviceListing", id]);
      showModal(
        `Service ${response?.status_detail === "Active" ? "activated" : "inactivated"
        } successfully`,
        null,
        true
      );
    },
    onError: (error) => {
      showErrorToast(error);
    },
  });

  const {
    data: fetchedData,
    isLoading,
    isError,
    error,
  } = useFetchTableData(
    "serviceListing",
    { ...filters, type: activeTab },
    updatePagination,
    getServiceListing
  );

  const services = fetchedData?.data ?? [];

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
                  <h2 className="mainTitle mb-0">Wellxa at Home Services Management</h2>
                  <CustomButton
                    text="Add Service"
                    onClick={() =>
                      navigate(
                        `/admin/service-management/add?type=${activeTab === "homecare"
                          ? "home"
                          : activeTab === "lab"
                            ? "lab"
                            : activeTab === "iv_drip"
                              ? "iv_drip"
                              : activeTab === "nursing_care"
                                ? "nursing_care"
                                : ""
                        }`
                      )
                    }
                  />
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
                    headers={serviceManagementHeaders}
                    pagination={pagination}
                    dateFilters={[
                      {
                        title: "Created Date",
                        from: "from",
                        to: "to",
                      },
                    ]}
                    selectOptions={[
                      {
                        title: "status",
                        heading: "Status",
                        options: normalStatus,
                      },
                    ]}
                  >
                    <tbody>
                      {services?.map((service, index) => (
                        <tr key={service?.id}>
                          <td>
                            {serialNum(
                              (filters.page - 1) * filters.per_page + index + 1
                            )}
                          </td>
                          <td>{service?.name}</td>
                          <td>{dateFormat(service?.created_at)}</td>
                          <td
                            className={
                              getStatus(service?.status_detail).className
                            }
                          >
                            {getStatus(service?.status_detail).text}
                          </td>
                          <td>
                            <TableDropdown
                              view
                              itemId={service?.id}
                              linkPath={`/admin/service-management/details`}
                              handleStatusChange={confirmStatusChange}
                              statusDetail={service?.status_detail}
                              itemType={typeMap[activeTab] || ""}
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

export default withModal(withFilters(ServiceManagement));
