import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import CustomButton from "../../../Components/CustomButton";
import CustomTable from "../../../Components/CustomTable";
import TableDropdown from "../../../Components/TableDropdown";
import { aboutUsManagementHeaders } from "../../../Config/TableHeaders"; // You'll need to create this
import { useFetchTableData } from "../../../Hooks/useTable";
import { updateStatus } from "../../../Services/Admin/Page"; // Assuming similar service structure
import {
  dateFormat,
  getStatus,
  serialNum,
  showErrorToast,
} from "../../../Utils/helper";
import "./style.css";
import { normalStatus } from "../../../Config/TableStatus";
import { getAboutUsListing } from "../../../Services/Admin/Page"; // API endpoint for pages
import withModal from "../../../HOC/withModal";
import withFilters from "../../../HOC/withFilters ";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEye } from "@fortawesome/free-solid-svg-icons";

const AboutUsManagement = ({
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
    "aboutUsListing",
    filters,
    updatePagination,
    getAboutUsListing
  );

  const aboutUsPages = fetchedData?.data ?? [];

  if (isError) showErrorToast(error);

  const confirmStatusChange = (id, status) => {
    showModal(
      `Are you sure you want to ${
        status === "Active" ? "Inactivate" : "Activate"
      } this About Us page?`,
      () => mutation.mutateAsync(id)
    );
  };

  // Status change mutation
  const mutation = useMutation({
    mutationFn: (id) => updateStatus(id),
    onSuccess: (response, id) => {
      queryClient.invalidateQueries(["aboutUsListing", id]);
      showModal(
        `About Us page ${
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
                  <h2 className="mainTitle mb-0">About Us Management</h2>
                  {aboutUsPages.length === 0 && (
                    <CustomButton
                      text="Add About Us"
                      onClick={() => navigate(`/admin/about-us-management/add`)}
                    />
                  )}
                  
                </div>
              </div>
            </div>

            <div className="statsCard">
              <div className="row mb-3">
                <div className="col-12">
                  <CustomTable
                    loading={isLoading}
                    headers={aboutUsManagementHeaders}
                    pagination={pagination}
                  >
                    <tbody>
                      {aboutUsPages?.map((item, index) => (
                        <tr key={item?.id}>
                          <td>
                            {serialNum(
                              (filters.page - 1) * filters.per_page + index + 1
                            )}
                          </td>
                          <td>{item?.title}</td>
                          <td>{item?.slug}</td>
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
                            <button
                              className="primaryColor notButton"
                              onClick={() =>
                                navigate(`/admin/about-us-management/${item?.id}`)
                              }
                            >
                              <FontAwesomeIcon icon={faEye} />
                            </button>                            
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

export default withModal(withFilters(AboutUsManagement));