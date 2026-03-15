import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import CustomButton from "../../../Components/CustomButton";
import CustomTable from "../../../Components/CustomTable";
import TableDropdown from "../../../Components/TableDropdown";
import { bannerManagementHeaders } from "../../../Config/TableHeaders"; // Table Headers
import withFilters from "../../../HOC/withFilters ";
import withModal from "../../../HOC/withModal";
import { useFetchTableData } from "../../../Hooks/useTable";
import { updateStatus } from "../../../Services/Admin/Bundle";
import {
  dateFormat,
  getStatus,
  serialNum,
  showErrorToast,
} from "../../../Utils/helper";
import "./style.css";
import { normalStatus } from "../../../Config/TableStatus";
import { getBannerListing } from "../../../Services/Admin/Banner";

const BannerManagement = ({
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
    "bannerListing",
    filters,
    updatePagination,
    getBannerListing
  );

  const bundles = fetchedData?.data ?? [];

  if (isError) showErrorToast(error);

  const confirmStatusChange = (id, status) => {
    showModal(
      `Are you sure you want to ${
        status === "Active" ? "Inactivate" : "Activate"
      } this Banner?`,
      () => mutation.mutateAsync(id)
    );
  };

  // Status change mutation
  const mutation = useMutation({
    mutationFn: (id) => updateStatus(id),
    onSuccess: (response, id) => {
      queryClient.invalidateQueries(["bannerListing", id]);
      showModal(
        `Banner ${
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

  return (
    <div className="container-fluid">
      <div className="row">
        <div className="col-12">
          <div className="dashCard">
            <div className="row mb-5">
              <div className="col-12">
                <div className="d-flex align-items-center gap-3 justify-content-between">
                  <h2 className="mainTitle mb-0">Banner Management</h2>
                  <CustomButton
                    text="Add Banner"
                    onClick={() => navigate(`/admin/banner-management/add`)}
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
                    headers={bannerManagementHeaders}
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
                              linkPath={`/admin/banner-management/details`}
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

export default withModal(withFilters(BannerManagement));
