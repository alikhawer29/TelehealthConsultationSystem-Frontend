import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import CustomButton from "../../../Components/CustomButton";
import CustomTable from "../../../Components/CustomTable";
import TableDropdown from "../../../Components/TableDropdown";
import { specialityHeaders } from "../../../Config/TableHeaders"; // Table Headers
import { normalStatus } from "../../../Config/TableStatus";
import withFilters from "../../../HOC/withFilters ";
import withModal from "../../../HOC/withModal";
import { useFetchTableData } from "../../../Hooks/useTable";
import {
  getSpecialityListing,
  updateStatus,
} from "../../../Services/Admin/Speciality";
import {
  dateFormat,
  getStatus,
  serialNum,
  showErrorToast,
} from "../../../Utils/helper";
import "./style.css";

const SpecialityManagement = ({
  filters,
  setFilters,
  showModal,
  pagination,
  updatePagination,
}) => {
  let queryClient = useQueryClient();
  const navigate = useNavigate();

  const {
    data: fetchedData,
    isLoading,
    isError,
    error,
  } = useFetchTableData(
    "specialityListing",
    filters,
    updatePagination,
    getSpecialityListing
  );

  const specialityManagement = fetchedData?.data ?? [];

  if (isError) showErrorToast(error);

  const confirmStatusChange = (id, status) => {
    showModal(
      `Are you sure you want to ${status === "Active" ? "Inactivate" : "Activate"
      } this Speciality?`,
      () => mutation.mutateAsync(id)
    );
  };

  // Status change mutation
  const mutation = useMutation({
    mutationFn: (id) => updateStatus(id),
    onSuccess: (response, id) => {
      queryClient.invalidateQueries(["specialityListing", id]);
      showModal(
        `Speciality ${response?.detail?.status_detail} successfully`,
        null,
        true
      );
    },
    onError: (error) => {
      showErrorToast(error);
    },
  });
  return (
    <div className="container-fluid">
      <div className="row">
        <div className="col-12">
          <div className="dashCard">
            <div className="row mb-5">
              <div className="col-12 d-flex align-items-center gap-3 flex-wrap justify-content-between">
                <h2 className="mainTitle mb-0">Speciality Management</h2>
                <CustomButton
                  onClick={() => navigate("/admin/speciality-management/add")}
                  text="Add Speciality"
                />
              </div>
            </div>
            <div className="statsCard">
              <div className="row mb-3">
                <div className="col-12">
                  <CustomTable
                    filters={filters}
                    setFilters={setFilters}
                    loading={isLoading}
                    headers={specialityHeaders}
                    pagination={pagination}
                    dateFilters={[
                      {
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
                      {specialityManagement?.map((item, index) => (
                        <tr key={item?.id}>
                          <td>
                            {serialNum(
                              (filters.page - 1) * filters.per_page + index + 1
                            )}
                          </td>
                          <td>{item?.title}</td>
                          <td>{dateFormat(item?.created_at)}</td>
                          <td
                            className={getStatus(item?.status_detail).className}
                          >
                            {getStatus(item?.status_detail).text}
                          </td>
                          <td>
                            <TableDropdown
                              view
                              itemId={item?.id}
                              linkPath="/admin/speciality-management"
                              statusDetail={item?.status_detail}
                              handleStatusChange={confirmStatusChange}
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

export default withFilters(withModal(SpecialityManagement));
