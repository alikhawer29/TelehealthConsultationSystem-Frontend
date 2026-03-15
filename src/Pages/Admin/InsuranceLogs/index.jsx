import CustomTable from "../../../Components/CustomTable";
import TableDropdown from "../../../Components/TableDropdown";
import { insuranceHeader } from "../../../Config/TableHeaders"; // Table Headers
import { insuranceStatus } from "../../../Config/TableStatus"; // Filter Status
import withFilters from "../../../HOC/withFilters ";
import { useFetchTableData } from "../../../Hooks/useTable";
import { getInsuranceListing } from "../../../Services/Admin/Insurance";
import {
  dateFormat,
  getFullName,
  getReportStatus,
  serialNum,
  showErrorToast,
} from "../../../Utils/helper";
import "./style.css";

const InsuranceLogs = ({
  filters,
  setFilters,
  pagination,
  updatePagination,
}) => {
  const { data, isLoading, isError, error } = useFetchTableData(
    "insuranceListing",
    filters,
    updatePagination,
    getInsuranceListing
  );

  const reports = data?.data ?? [];

  if (isError) showErrorToast(error);

  const getStatus = (status) => {
    return status === "Pending" || status === "Rejected"
      ? "redColor"
      : "greenColor";
  };

  return (
    <div className="container-fluid">
      <div className="row">
        <div className="col-12">
          <div className="dashCard">
            <div className="row mb-5">
              <div className="col-md-6">
                <h2 className="mainTitle mb-0">Insurance card Details</h2>
              </div>
            </div>
            <div className="statsCard">
              <div className="row mb-3">
                <div className="col-12">
                  <CustomTable
                    filters={filters}
                    setFilters={setFilters}
                    loading={isLoading}
                    headers={insuranceHeader}
                    pagination={pagination}
                    dateFilters={[
                      {
                        title: "Date",
                        from: "from",
                        to: "to",
                      },
                    ]}
                    selectOptions={[
                      {
                        title: "status",
                        heading: "Status",
                        options: insuranceStatus,
                      },
                    ]}
                  >
                    <tbody>
                      {reports?.map((item, index) => (
                        <tr key={item?.id}>
                          <td>
                            {serialNum(
                              (filters.page - 1) * filters.per_page + index + 1
                            )}
                          </td>
                          <td>{item?.user?.first_name}</td>
                          <td>{item?.user?.last_name}</td>
                          <td>{item?.user?.email}</td>
                          <td>{dateFormat(item?.created_at)}</td>
                          <td>-</td>
                          <td
                            className={`text-capitalize ${getStatus(
                              item?.status_detail
                            )}`}
                          >
                            {item?.status_detail}
                          </td>{" "}
                          <td>
                            <TableDropdown
                              view
                              itemId={item?.id}
                              linkPath="/admin/insurance-details"
                              statusDetail={item?.status_detail}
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

export default withFilters(InsuranceLogs);
