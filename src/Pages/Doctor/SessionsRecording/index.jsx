import { Link, useNavigate } from "react-router-dom";
import CustomTable from "../../../Components/CustomTable";
import { sesRecordingHeaders, sessionType } from "../../../Config/TableHeaders"; // Table Headers
import withFilters from "../../../HOC/withFilters ";
import withModal from "../../../HOC/withModal";
import { useFetchTableData } from "../../../Hooks/useTable";
import { getRecordingListing } from "../../../Services/User/Doctor/SessionsRecording";
import { dateFormat, serialNum, showErrorToast } from "../../../Utils/helper";
import "./style.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEye } from "@fortawesome/free-solid-svg-icons";

const SessionsRecording = ({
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
    "slotsListing",
    {
      ...filters,
      // , slot_type: activeTab
    },
    updatePagination,
    getRecordingListing
  );
  const recording = fetchedData?.data ?? [];
  if (isError) showErrorToast(error);

  const handleRecordingClick = (type, id) => {
    const base = "/sessions-recording/";
    if (type === "Call") navigate(`${base}/call/${id}`);
    if (type === "Video") navigate(`${base}/video/${id}`);
    if (type === "Chat") navigate(`${base}/chat/${id}`);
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
                  {/* <CustomButton
                    text="Add Slot"
                    onClick={() =>
                      navigate(
                        `/slots-management/add-slot`
                      )
                    }
                  /> */}
                </div>
              </div>
            </div>
            <div className="statsCard">
              <div className="row mb-3">
                <div className="col-12">
                  <CustomTable
                    // noFilters
                    filters={filters}
                    setFilters={setFilters}
                    loading={isLoading}
                    headers={sesRecordingHeaders}
                    pagination={pagination}
                    dateFilters={[
                      {
                        from: "from",
                        to: "to",
                      },
                    ]}
                    selectOptions={[
                      {
                        title: "Session Type",
                        options: sessionType,
                      },
                    ]}
                  >
                    <tbody>
                      {isError && (
                        <tr>
                          <td colSpan={recording?.length}>
                            <p className="text-danger mb-0">
                              Unable to fetch data at this time.
                            </p>
                          </td>
                        </tr>
                      )}
                      {recording?.map((item, index) => (
                        <tr key={item?.id}>
                          <td>
                            {serialNum(
                              (filters.page - 1) * filters.per_page + index + 1
                            )}
                          </td>
                          <td>
                            <Link to="#" className="text-black">
                              {item?.bookingID}
                            </Link>
                          </td>
                          <td>{item?.userName}</td>
                          <td>{dateFormat(item?.appointmentDate)}</td>
                          <td>{item?.sessionType}</td>
                          <td>{item?.duration}</td>
                          <td>
                            <button
                              className="primaryColor notButton"
                              onClick={() =>
                                handleRecordingClick(
                                  item?.sessionType,
                                  item?.id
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

export default withModal(withFilters(SessionsRecording));
