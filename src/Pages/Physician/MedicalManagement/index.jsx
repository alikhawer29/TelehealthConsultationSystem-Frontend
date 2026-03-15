import { useNavigate } from "react-router-dom";
import CustomButton from "../../../Components/CustomButton";
import CustomTable from "../../../Components/CustomTable";
import TableDropdown from "../../../Components/TableDropdown";
import {
  medicalRecordManagementHeaders,
  userMedicalRecordManagementHeaders,
} from "../../../Config/TableHeaders"; // Table Headers
import withFilters from "../../../HOC/withFilters ";
import withModal from "../../../HOC/withModal";
import { useFetchTableData } from "../../../Hooks/useTable";
import { getMedicalRecordListing } from "../../../Services/User/Physician/MedicalRecord";
import { dateFormat, serialNum, showErrorToast } from "../../../Utils/helper";
import "./style.css";
import { useAuth } from "../../../Hooks/useAuth";
import { useEffect, useState } from "react";

const MedicalManagement = ({
  filters,
  setFilters,
  pagination,
  updatePagination,
}) => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [activeSlotsButton, setActiveSlotsButton] = useState(true);

  const {
    data: fetchedData,
    isLoading,
    isError,
    error,
  } = useFetchTableData(
    "slotsListing",
    {
      ...filters,
    },
    updatePagination,
    getMedicalRecordListing
  );

  const slots = fetchedData?.data ?? [];

  // Update the condition to set the active slots button only when data is loaded
  useEffect(() => {
    if (!isLoading && !isError) {
      setActiveSlotsButton(slots.length === 0); // Show button if no slots
    }
  }, [isLoading, isError, slots]); // Re-run the effect when these dependencies change

  if (isError) showErrorToast(error);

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
                    onClick={() => navigate("/medical-management/add")}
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
                    headers={userMedicalRecordManagementHeaders}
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
                          <td className="capitalize">{slot?.file_name}</td>
                          <td className="capitalize">
                            {typeLabels[slot?.type] || slot?.type}
                          </td>{" "}
                          <td className="capitalize">
                            {slot?.role === "admin"
                              ? "Admin"
                              : `${slot?.creator?.first_name ?? ""} ${
                                  slot?.creator?.last_name ?? ""
                                } - ${
                                  slot?.creator?.role === "user"
                                    ? "Patient"
                                    : slot?.creator?.role ?? ""
                                }`}
                          </td>
                          <td className="capitalize">
                            {`${slot?.patient?.first_name || ""} ${
                              slot?.patient?.last_name || ""
                            }`}
                          </td>
                          <td>{dateFormat(slot?.created_at)}</td>
                          <td>
                            <TableDropdown
                              view
                              itemId={slot?.id}
                              linkPath={`/medical-management/details`}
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
