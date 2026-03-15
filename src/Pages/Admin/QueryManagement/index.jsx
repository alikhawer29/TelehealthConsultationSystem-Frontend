import CustomTable from "../../../Components/CustomTable";
import TableDropdown from "../../../Components/TableDropdown";
import { queryHeaders } from "../../../Config/TableHeaders"; // Table Headers
import withFilters from "../../../HOC/withFilters ";
import { useFetchTableData } from "../../../Hooks/useTable";
import { getFeedbackListing } from "../../../Services/Admin/Feedback";
import { dateFormat, serialNum, showErrorToast } from "../../../Utils/helper";
import "./style.css";

const QueryManagement = ({
  filters,
  setFilters,
  pagination,
  updatePagination,
}) => {
  const { data, isLoading, isError, error } = useFetchTableData(
    "bundleListing",
    filters,
    updatePagination,
    getFeedbackListing
  );

  const queries = data?.data ?? [];

  if (isError) showErrorToast(error);

  return (
    <div className="container-fluid">
      <div className="row">
        <div className="col-12">
          <div className="dashCard">
            <div className="row mb-5">
              <div className="col-md-6">
                <h2 className="mainTitle mb-0">Query Management</h2>
              </div>
            </div>
            <div className="statsCard">
              <div className="row mb-3">
                <div className="col-12">
                  <CustomTable
                    filters={filters}
                    setFilters={setFilters}
                    loading={isLoading}
                    headers={queryHeaders}
                    pagination={pagination}
                    dateFilters={[
                      {
                        from: "from",
                        to: "to",
                      },
                    ]}
                  >
                    <tbody>

                      {queries?.map((item, index) => (
                        <tr key={item?.id}>
                          <td>
                            {serialNum(
                              (filters.page - 1) * filters.per_page + index + 1
                            )}
                          </td>
                          <td>{item?.name}</td>
                          <td>{item?.email}</td>
                          <td>{dateFormat(item?.created_at)}</td>
                          <td>
                            <TableDropdown
                              view
                              itemId={item?.id}
                              linkPath="/admin/query-management"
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

export default withFilters(QueryManagement);
