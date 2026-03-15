import { faEye } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Link, useNavigate } from "react-router-dom";
import CustomTable from "../../../Components/CustomTable";
import { sessionRecordingHeaders } from "../../../Config/TableHeaders"; // Table Headers
import { sessionType } from "../../../Config/TableStatus";
import withFilters from "../../../HOC/withFilters ";
import withModal from "../../../HOC/withModal";
import { useFetchTableData } from "../../../Hooks/useTable";
import { getSessionsListing } from "../../../Services/User/Doctor/Sessions";
import {
  dateFormat,
  formatSessionType,
  getFullName,
  serialNum,
  showErrorToast,
} from "../../../Utils/helper";
import "./style.css";

const SessionManagement = ({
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
    "sessionListing",
    filters,
    updatePagination,
    getSessionsListing
  );

  const sessions = fetchedData?.data ?? [];

  if (isError) showErrorToast(error);

  const handleRecordingClick = (type, id) => {
    const base = "/sessions-recording/";
    if (type === "call") navigate(`${base}/call/${id}`);
    if (type === "video_call") navigate(`${base}/video/${id}`);
    if (type === "chat") navigate(`${base}/chat/${id}`);
  };


  return (
    <div className="container-fluid">
      <div className="row">
        <div className="col-12">
          <div className="dashCard">
            <div className="row mb-5">
              <div className="col-12">
                <div className="d-flex align-items-center gap-3 justify-content-between">
                  <h2 className="mainTitle mb-0">Sessions Recording</h2>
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
                    headers={sessionRecordingHeaders}
                    pagination={pagination}
                    dateFilters={[
                      {
                        from: "from",
                        to: "to",
                      },
                    ]}
                    selectOptions={[
                      {
                        heading: "Session Type",
                        title: "session_type",
                        options: sessionType,
                      },
                    ]}
                  >
                    <tbody>
                      {sessions?.map((session, index) => (
                        <tr key={session?.id}>
                          <td>
                            {serialNum(
                              (filters.page - 1) * filters.per_page + index + 1
                            )}
                          </td>
                          <td>
                            <Link
                              to={`/appointment-logs/${session?.id}`}
                              className="text-black"
                            >
                              #{session?.booking_id}
                            </Link>
                          </td>
                          <td>{getFullName(session?.user)}</td>
                          <td>{dateFormat(session?.appointment_date)}</td>
                          <td>{formatSessionType(session?.session_type)}</td>
                          <td>{session?.duration || 0}</td>
                          <td>
                            <button
                              className="primaryColor notButton"
                              onClick={() =>
                                handleRecordingClick(
                                  session?.session_type,
                                  session?.id
                                )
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

export default withModal(withFilters(SessionManagement));
