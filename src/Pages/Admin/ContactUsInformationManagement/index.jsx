import { useNavigate } from "react-router-dom";
import CustomButton from "../../../Components/CustomButton";
import CustomTable from "../../../Components/CustomTable";
import TableDropdown from "../../../Components/TableDropdown";
import { contactUsInformationHeaders } from "../../../Config/TableHeaders"; // Table Headers
import withFilters from "../../../HOC/withFilters ";
import { useFetchTableData } from "../../../Hooks/useTable";
import { getContentListing } from "../../../Services/Admin/Content";
import { dateFormat, serialNum, showErrorToast } from "../../../Utils/helper";
import "./style.css";

const ContactUsInformationManagement = ({
  filters,
  setFilters,
  pagination,
  updatePagination,
}) => {
  const navigate = useNavigate();

  const {
    data: fetchedData,
    isLoading,
    isError,
    error,
  } = useFetchTableData(
    "contentListing",
    filters,
    updatePagination,
    getContentListing
  );

  const contentManagement = fetchedData?.data ?? [];

  if (isError) showErrorToast(error);

  return (
    <div className="container-fluid">
      <div className="row">
        <div className="col-12">
          <div className="dashCard">
            <div className="row mb-5">
              <div className="col-12 d-flex align-items-center gap-3 flex-wrap justify-content-between">
                <h2 className="mainTitle mb-0">
                  Contact Us Information Management
                </h2>
                <CustomButton
                  onClick={() =>
                    navigate("/admin/contact-us-information-management/add")
                  }
                  text="Add Information"
                />
              </div>
            </div>
            <div className="statsCard">
              <div className="row mb-3">
                <div className="col-12">
                  <CustomTable
                    noSearch={true}
                    filters={filters}
                    setFilters={setFilters}
                    loading={isLoading}
                    headers={contactUsInformationHeaders}
                    pagination={pagination}
                    dateFilters={[
                      {
                        title: "Update Date",
                        from: "from",
                        to: "to",
                      },
                    ]}
                  >
                    <tbody>
                      {contentManagement?.map((item, index) => (
                        <tr key={item?.id}>
                          <td>
                            {serialNum(
                              (filters.page - 1) * filters.per_page + index + 1
                            )}
                          </td>
                          <td>{dateFormat(item?.updated_at)}</td>
                          <td>
                            <TableDropdown
                              view
                              itemId={item?.id}
                              linkPath="/admin/contact-us-information-management"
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

export default withFilters(ContactUsInformationManagement);
