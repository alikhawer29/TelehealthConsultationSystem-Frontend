import { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import CustomButton from "../../../Components/CustomButton";
import CustomTable from "../../../Components/CustomTable";
import TableDropdown from "../../../Components/TableDropdown";
import { medicalRecordManagementHeaders } from "../../../Config/TableHeaders"; // Table Headers
import withFilters from "../../../HOC/withFilters ";
import withModal from "../../../HOC/withModal";
import { useFetchTableData } from "../../../Hooks/useTable";
import { getMedicalRecordListing } from "../../../Services/Admin/MedicalRecord";
import { dateFormat, serialNum, showErrorToast } from "../../../Utils/helper";
import "./style.css";

const MedicalManagement = ({
  filters,
  setFilters,
  pagination,
  updatePagination,
}) => {
  const [activeTab, setActiveTab] = useState("homecare");
  const [activeSlotsButton, setActiveSlotsButton] = useState(true);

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
    { ...filters },
    updatePagination,
    getMedicalRecordListing
  );

  const slots = fetchedData?.data ?? [];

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

  const typeLabels = {
    prescription: "Prescription",
    diagnostic_report: "Diagnostic Report",
    doctor_note: "Doctor’s Note",
  };

  return (
    <div className="container-fluid">
      <div className="row">
        <div className="col-12">
          <div className="dashCard">
            <div className="row mb-5">
              <div className="col-12">
                <div className="d-flex align-items-center gap-3 justify-content-between">
                  <h2 className="mainTitle mb-0">Medical Management</h2>
                  <CustomButton
                    text="Add New"
                    onClick={() => navigate("/admin/medical-management/add")}
                  />
                </div>
              </div>
            </div>
            <div className="statsCard">
              <div className="row mb-3">
                <div className="col-12">
                  <CustomTable
                    filters={filters}
                    setFilters={setFilters}
                    loading={isLoading}
                    headers={medicalRecordManagementHeaders}
                    pagination={pagination}
                    dateFilters={[
                      {
                        from: "from",
                        to: "to",
                      },
                    ]}
                  >
                    <tbody>
                      {isError && (
                        <tr>
                          <td colSpan={slots?.length}>
                            <p className="text-danger mb-0">
                              Unable to fetch data at this time.
                            </p>
                          </td>
                        </tr>
                      )}
                      {slots?.map((slot, index) => (
                        <tr key={slot?.id}>
                          <td>
                            {serialNum(
                              (filters.page - 1) * filters.per_page + index + 1
                            )}
                          </td>

                          <td>{typeLabels[slot?.type] || slot?.type}</td>
                          <td className="capitalize">{slot?.file_name}</td>
                          <td className="capitalize">
                            {slot?.role === "admin"
                              ? "Admin"
                              : `${slot?.creator?.first_name ?? ""} ${
                                  slot?.creator?.last_name ?? ""
                                } ${
                                  slot?.role === "user"
                                    ? "- Patient"
                                    : `- ${slot?.role}`
                                }`}{" "}
                          </td>

                          <td>
                            {slot?.role === "admin"
                              ? `${slot?.doctor?.first_name ?? ""} ${
                                  slot?.doctor?.last_name ?? ""
                                } (${slot?.doctor?.role ?? ""})`
                              : "-"}
                          </td>

                          <td>
                            {`${slot?.patient?.first_name ?? ""} ${
                              slot?.patient?.last_name ?? ""
                            }`}
                          </td>

                          <td>{dateFormat(slot?.created_at)}</td>
                          <td>
                            <TableDropdown
                              view
                              itemId={slot?.id}
                              linkPath={`/admin/medical-management/details`}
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

export default withModal(withFilters(MedicalManagement));
