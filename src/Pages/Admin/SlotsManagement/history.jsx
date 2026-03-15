import {
  useLocation,
  useNavigate,
  useParams,
  useSearchParams,
} from "react-router-dom";
import BackButton from "../../../Components/BackButton";
import CustomTable from "../../../Components/CustomTable";
import TableDropdown from "../../../Components/TableDropdown";
import { labSlotsManagementHeaders } from "../../../Config/TableHeaders"; // Table Headers
import withFilters from "../../../HOC/withFilters ";
import withModal from "../../../HOC/withModal";
import { useFetchTableData } from "../../../Hooks/useTable";
import { getSlotHistoryListing } from "../../../Services/Admin/Slot";
import {
  dateFormat,
  getDay,
  serialNum,
  showErrorToast,
  usePageTitle,
} from "../../../Utils/helper";
import "./style.css";

const SlotsHistoryManagement = ({
  filters,
  setFilters,
  pagination,
  updatePagination,
}) => {
  usePageTitle("Slots History");
  const { id } = useParams();

  const navigate = useNavigate();

  const {
    data: fetchedData,
    isLoading,
    isError,
    error,
  } = useFetchTableData(
    "slotsListing",
    { ...filters, reference_id: id },
    updatePagination,
    getSlotHistoryListing
  );

  const slots = fetchedData?.data ?? [];

  if (isError) showErrorToast(error);

  const location = useLocation();
  const serviceName = location.state?.referenceName;
  const [searchParams] = useSearchParams();

  const typeFromParams = searchParams.get("type");

  const fromTab =
    location.state?.fromTab ||
    (typeFromParams === "home"
      ? "homecare"
      : typeFromParams === "lab"
      ? "lab"
      : typeFromParams === "iv_drip"
      ? "iv_drip"
      : typeFromParams === "nursing_care"
      ? "nursing_care"
      : "");

  // Always set fromTab to "homecare" since this is the history page for home services

  return (
    <div className="container-fluid">
      <div className="row">
        <div className="col-12">
          <div className="dashCard">
            <div className="row mb-5">
              <div className="col-12">
                <div className="d-flex align-items-center gap-3 justify-content-between">
                  <div className="flex-grow-1">
                    <h2 className="mainTitle mb-0">
                      <BackButton
                        onClick={() =>
                          navigate("/admin/slots-management", {
                            state: { activeTab: fromTab },
                          })
                        }
                      />
                      Slot History
                    </h2>
                  </div>
                </div>
              </div>
            </div>

            <div className="statsCard">
              <div className="row mb-3">
                <h5>Service Name: {serviceName}</h5>
                <div className="col-12">
                  <CustomTable
                    noSearch
                    filters={filters}
                    setFilters={setFilters}
                    loading={isLoading}
                    headers={labSlotsManagementHeaders}
                    pagination={pagination}
                    dateFilters={[
                      {
                        from: "from",
                        to: "to",
                      },
                    ]}
                  >
                    <tbody>
                      {slots?.map((slot, index) => (
                        <tr key={slot?.id}>
                          <td>
                            {serialNum(
                              (filters.page - 1) * filters.per_page + index + 1
                            )}
                          </td>
                          <td>
                            {getDay(slot?.created_at)} -{" "}
                            {dateFormat(slot?.created_at)}
                          </td>
                          <td>
                            <TableDropdown
                              view
                              itemId={slot?.id}
                              linkPath={`/admin/slots-management/details`}
                              itemType={
                                fromTab === "homecare" ? "home" : "nursing_care"
                              }
                              refName={serviceName}
                              state={{ activeTab: fromTab }}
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

export default withModal(withFilters(SlotsHistoryManagement));
