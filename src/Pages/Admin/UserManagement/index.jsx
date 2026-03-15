import { useMutation, useQueryClient } from "@tanstack/react-query";
import CustomTable from "../../../Components/CustomTable";
import TableDropdown from "../../../Components/TableDropdown";
import { userHeaders } from "../../../Config/TableHeaders"; // Table Headers
import { generalStatus } from "../../../Config/TableStatus"; // Filter Status
import withFilters from "../../../HOC/withFilters ";
import withModal from "../../../HOC/withModal";
import { useFetchTableData } from "../../../Hooks/useTable";
import { getUserListing, updateStatus } from "../../../Services/Admin/User";
import {
  dateFormat,
  getStatus,
  serialNum,
  showErrorToast,
} from "../../../Utils/helper";
import "./style.css";
import CustomButton from "../../../Components/CustomButton";
import { useNavigate } from "react-router-dom";

const UserManagement = ({
  showModal,
  filters,
  setFilters,
  pagination,
  updatePagination,
}) => {
  let queryClient = useQueryClient();

  const {
    data: fetchedData,
    isLoading,
    isError,
    error,
  } = useFetchTableData(
    "userListing",
    filters,
    updatePagination,
    getUserListing
  );

  const users = fetchedData?.data ?? [];

  const mutation = useMutation({
    mutationFn: (id) => updateStatus(id),
    onSuccess: (response, id) => {
      queryClient.invalidateQueries(["userListing", id]);
      showModal(
        `User ${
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

  const confirmStatusChange = (id, status) => {
    showModal(
      `Are you sure you want to ${
        status === "Active" ? "Inactivate" : "Activate"
      } this User?`,
      () => mutation.mutateAsync(id) // ✅ async for proper loading tracking
    );
  };

  if (isError) showErrorToast(error);

  const navigate = useNavigate();

  return (
    <div className="container-fluid">
      <div className="row">
        <div className="col-12">
          <div className="dashCard">
            <div className="row mb-5">
              <div className="col-md-12">
                <div className="d-flex align-items-center gap-3 justify-content-between flex-wrap">
                  <h2 className="mainTitle mb-0">Users Management</h2>
                  {/* <CustomButton
                    text="Insurance Card Request"
                    onClick={() => navigate("/admin/insurance-logs")}
                  /> */}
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
                    headers={userHeaders}
                    pagination={pagination}
                    dateFilters={[
                      { title: "Registered Date", from: "from", to: "to" },
                    ]}
                    selectOptions={[
                      { title: "status", options: generalStatus },
                    ]}
                  >
                    <tbody>
                      {users.map((user, index) => (
                        <tr key={user?.id}>
                          <td>
                            {serialNum(
                              (filters.page - 1) * filters.per_page + index + 1
                            )}
                          </td>
                          <td>{user?.first_name}</td>
                          <td>{user?.last_name}</td>
                          <td>{user?.email}</td>
                          <td>{dateFormat(user?.created_at)}</td>
                          <td
                            className={getStatus(user?.status_detail).className}
                          >
                            {getStatus(user?.status_detail).text}
                          </td>
                          <td>
                            <TableDropdown
                              view
                              itemId={user?.id}
                              statusDetail={user?.status_detail}
                              linkPath="/admin/user-management"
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

export default withModal(withFilters(UserManagement));
