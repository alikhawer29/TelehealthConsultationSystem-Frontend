import CustomTable from "../../../Components/CustomTable";
import TableDropdown from "../../../Components/TableDropdown";
import { orderMedicationRequestHeaders } from "../../../Config/TableHeaders";
import { orderMedicationRequestStatus } from "../../../Config/TableStatus";
import withFilters from "../../../HOC/withFilters ";
import { useFetchTableData } from "../../../Hooks/useTable";
import { getOrderMedicationRequestListing } from "../../../Services/Admin/OrderMedication";
import {
  dateFormat,
  getStatus,
  serialNum,
  showErrorToast,
} from "../../../Utils/helper";

const OrderMedicationRequestManagemet = ({
  filters,
  setFilters,
  pagination,
  updatePagination,
}) => {
  const {
    data: fetchedData,
    isLoading,
    isError,
    error,
  } = useFetchTableData(
    "orderMedicationRequestListing",
    filters,
    updatePagination,
    getOrderMedicationRequestListing
  );

  const orderMedicationRequestList = fetchedData?.data ?? [];

  if (isError) showErrorToast(error);

  return (
    <div className="container-fluid">
      <div className="row">
        <div className="col-12">
          <div className="dashCard">
            <div className="row mb-5">
              <div className="col-md-12">
                <>
                  <h2 className="mainTitle mb-0">
                    Order Medication Request Management
                  </h2>
                </>
              </div>
            </div>
            <div className="statsCard">
              <div className="row mb-3">
                <div className="col-12">
                  <CustomTable
                    filters={filters}
                    setFilters={setFilters}
                    loading={isLoading}
                    headers={orderMedicationRequestHeaders}
                    pagination={pagination}
                    dateFilters={[{ title: "Date", from: "from", to: "to" }]}
                    selectOptions={[
                      {
                        title: "status",
                        options: orderMedicationRequestStatus,
                      },
                    ]}
                  >
                    <tbody>
                      {orderMedicationRequestList.map(
                        (orderMedicationRequest, index) => (
                          <tr key={orderMedicationRequest?.id}>
                            <td>
                              {serialNum(
                                (filters.page - 1) * filters.per_page +
                                  index +
                                  1
                              )}
                            </td>
                            <td>{orderMedicationRequest?.name}</td>
                            <td>{orderMedicationRequest?.medicine_name}</td>
                            <td>{orderMedicationRequest?.quantity}</td>
                            <td>
                              {dateFormat(orderMedicationRequest?.created_at)}
                            </td>
                            <td
                              className={`text-capitalize ${
                                getStatus(orderMedicationRequest?.status)
                                  .className
                              }`}
                            >
                              {orderMedicationRequest?.status}
                            </td>
                            <td>
                              <TableDropdown
                                view
                                itemId={orderMedicationRequest?.id}
                                statusDetail={orderMedicationRequest?.status}
                                linkPath={`/admin/order-medication-request`}
                              />
                            </td>
                          </tr>
                        )
                      )}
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

export default withFilters(OrderMedicationRequestManagemet);
