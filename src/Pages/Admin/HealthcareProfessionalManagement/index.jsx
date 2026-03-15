import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import CustomButton from "../../../Components/CustomButton";
import CustomTable from "../../../Components/CustomTable";
import TableDropdown from "../../../Components/TableDropdown";
import { healthcareProfessionalHeaders } from "../../../Config/TableHeaders"; // Table Headers
import {
  healthcareProfessions,
  normalStatus,
} from "../../../Config/TableStatus"; // Filter Status
import withFilters from "../../../HOC/withFilters ";
import withModal from "../../../HOC/withModal";
import { useFetchTableData } from "../../../Hooks/useTable";
import {
  getHealthcareListing,
  updateStatus,
} from "../../../Services/Admin/Healthcare";
import {
  dateFormat,
  getFullName,
  getStatus,
  serialNum,
  showErrorToast,
} from "../../../Utils/helper";
import "./style.css";

const HealthcareProfessionalManagement = ({
  showModal,
  filters,
  setFilters,
  pagination,
  updatePagination,
}) => {
  const navigate = useNavigate();
  let queryClient = useQueryClient();

  const {
    data: fetchedData,
    isLoading,
    isError,
    error,
  } = useFetchTableData(
    "healthcareListing",
    filters,
    updatePagination,
    getHealthcareListing
  );
  const healthcares = fetchedData?.data ?? [];

  const confirmStatusChange = (id, status) => {
    showModal(
      `Are you sure you want to ${
        status === "Active" ? "Inactivate" : "Activate"
      } this Healthcare Professional?`,
      () => mutation.mutateAsync(id)
    );
  };

  // Status change mutation
  const mutation = useMutation({
    mutationFn: (id) => updateStatus(id),
    onSuccess: (response, id) => {
      queryClient.invalidateQueries(["healthcareListing", id]);
      showModal(
        `Healthcare Professional ${
          response?.status_detail === "Active" ? "activated" : "inactivated"
        } successfully`,
        null,
        true
      );
    },
    onError: (error) => {
      showErrorToast(error);
    },
  });

  if (isError) showErrorToast(error);

  return (
    <div className="container-fluid">
      <div className="row">
        <div className="col-12">
          <div className="dashCard">
            <div className="row mb-5">
              <div className="col-12">
                <div className="d-flex align-items-center gap-3 justify-content-between flex-wrap">
                  <h2 className="mainTitle mb-0">
                    Healthcare Professional Management
                  </h2>
                  <CustomButton
                    text="Add New Professional"
                    onClick={() =>
                      navigate("/admin/healthcare-professional-management/add")
                    }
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
                    headers={healthcareProfessionalHeaders}
                    pagination={pagination}
                    dateFilters={[
                      {
                        title: "Registered Date",
                        from: "from",
                        to: "to",
                      },
                    ]}
                    selectOptions={[
                      {
                        title: "profession",
                        options: healthcareProfessions,
                      },
                      {
                        title: "status",
                        options: normalStatus,
                      },
                    ]}
                  >
                    <tbody>
                      {healthcares?.map((healthcare, index) => (
                        <tr key={healthcare?.id}>
                          <td>
                            {serialNum(
                              (filters.page - 1) * filters.per_page + index + 1
                            )}
                          </td>
                          <td>{getFullName(healthcare)}</td>
                          <td>{healthcare?.professional}</td>
                          <td>{healthcare?.email}</td>
                          <td>{dateFormat(healthcare?.created_at)}</td>
                          <td
                            className={
                              getStatus(healthcare?.status_detail).className
                            }
                          >
                            {getStatus(healthcare?.status_detail).text}
                          </td>
                          <td>
                            <TableDropdown
                              view
                              itemId={healthcare?.id}
                              linkPath="/admin/healthcare-professional-management/details"
                              handleStatusChange={confirmStatusChange}
                              statusDetail={healthcare?.status_detail}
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

export default withModal(withFilters(HealthcareProfessionalManagement));
