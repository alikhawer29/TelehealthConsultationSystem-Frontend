import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import CustomButton from "../../../Components/CustomButton";
import CustomTable from "../../../Components/CustomTable";
import TableDropdown from "../../../Components/TableDropdown";
import { labBundleManagementHeaders } from "../../../Config/TableHeaders"; // Table Headers
import withFilters from "../../../HOC/withFilters ";
import withModal from "../../../HOC/withModal";
import { useFetchTableData } from "../../../Hooks/useTable";
import { getBundleListing, updateStatus } from "../../../Services/Admin/Bundle";
import {
  dateFormat,
  getStatus,
  serialNum,
  showErrorToast,
} from "../../../Utils/helper";
import "./style.css";
import { normalStatus } from "../../../Config/TableStatus";

const LabServiceBundleManagement = ({
  showModal,
  filters,
  setFilters,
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
    "bundleListing",
    filters,
    updatePagination,
    getBundleListing
  );

  const bundles = fetchedData?.data ?? [];

  if (isError) showErrorToast(error);

  const confirmStatusChange = (id, status) => {
    showModal(
      `Are you sure you want to ${
        status === "Active" ? "Inactivate" : "Activate"
      } this Bundle?`,
      () => mutation.mutateAsync(id)
    );
  };

  // Status change mutation
  const mutation = useMutation({
    mutationFn: (id) => updateStatus(id),
    onSuccess: (response, id) => {
      queryClient.invalidateQueries(["bundleListing", id]);
      showModal(
        `Bundle ${
          response?.detail?.status == 1 ? "activated" : "inactivated"
        } successfully`,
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
              <div className="col-12">
                <div className="d-flex align-items-center gap-3 justify-content-between">
                  <h2 className="mainTitle mb-0">Lab Bundle Management</h2>
                  <CustomButton
                    text="Add Service Bundle"
                    onClick={() =>
                      navigate(`/admin/lab-service-bundle-management/add`)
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
                    headers={labBundleManagementHeaders}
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
                      {bundles?.map((item, index) => (
                        <tr key={item?.id}>
                          <td>
                            {serialNum(
                              (filters.page - 1) * filters.per_page + index + 1
                            )}
                          </td>
                          <td>{item?.bundle_name}</td>
                          <td>{dateFormat(item?.created_at)}</td>
                          <td
                            className={
                              getStatus(
                                item?.status == 1 ? "Active" : "Inactive"
                              ).className
                            }
                          >
                            {
                              getStatus(
                                item?.status == 1 ? "Active" : "Inactive"
                              ).text
                            }
                          </td>
                          <td>
                            <TableDropdown
                              view
                              itemId={item?.id}
                              linkPath={`/admin/lab-service-bundle-management/details`}
                              handleStatusChange={confirmStatusChange}
                              statusDetail={
                                item?.status == 1 ? "Active" : "Inactive"
                              }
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

//Additional Filters
const additionalFilters = {
  type: "",
  expiryfrom: "",
  expiryto: "",
};

export default withModal(
  withFilters(LabServiceBundleManagement, additionalFilters)
);
// Bind with HOC
// withModal is for Pop Up
// withFilters is for Pagination and default filters
// withPagination, if you want only pagination not filters
// additionalFilters, if you want extra filters on specific pages
