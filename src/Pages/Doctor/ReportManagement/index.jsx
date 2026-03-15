import CustomTable from "../../../Components/CustomTable";
import TableDropdown from "../../../Components/TableDropdown";
import { reportHeaders } from "../../../Config/TableHeaders"; // Table Headers
import { reportStatus, reportType } from "../../../Config/TableStatus"; // Filter Status
import withFilters from "../../../HOC/withFilters ";
import { useFetchTableData } from "../../../Hooks/useTable";
import { getReportListing } from "../../../Services/User/Doctor/Report";
import {
  dateFormat,
  getFullName,
  getReportStatus,
  serialNum,
  showErrorToast,
} from "../../../Utils/helper";
import "./style.css";

const ReportManagement = ({
  filters,
  setFilters,
  pagination,
  updatePagination,
}) => {
  const { data, isLoading, isError, error } = useFetchTableData(
    "reportListing",
    filters,
    updatePagination,
    getReportListing
  );

  const reports = data?.data ?? [];

  if (isError) showErrorToast(error);

  return (
    <div className="container-fluid">
      <div className="row">
        <div className="col-12">
          <div className="dashCard">
            <div className="row mb-5">
              <div className="col-md-6">
                <h2 className="mainTitle mb-0">Report Management</h2>
              </div>
            </div>
            <div className="statsCard">
              <div className="row mb-3">
                <div className="col-12">
                  <CustomTable
                    filters={filters}
                    setFilters={setFilters}
                    loading={isLoading}
                    headers={reportHeaders}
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
                        options: reportStatus,
                      },
                      {
                        title: "report_type",
                        heading: "Report Type",
                        options: reportType,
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
                          <td>{getFullName(item?.user)}</td>
                          <td>{item?.user?.email}</td>
                          <td
                            className={`text-capitalize ${getReportStatus(
                              item?.status
                            )}`}
                          >
                            {item?.status}
                          </td>{" "}
                          <td>{dateFormat(item?.created_at)}</td>
                          <td className="text-capitalize">
                            {item?.type === "Doctor Profile"
                              ? "Profile"
                              : item?.type}
                          </td>
                          <td>
                            <TableDropdown
                              view
                              itemId={item?.id}
                              linkPath="/report-management"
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

export default withFilters(ReportManagement);
