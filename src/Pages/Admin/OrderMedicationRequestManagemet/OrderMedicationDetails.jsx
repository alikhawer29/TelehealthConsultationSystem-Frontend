import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import Skeleton from "react-loading-skeleton";
import { useNavigate, useParams } from "react-router-dom";
import BackButton from "../../../Components/BackButton";
import CustomButton from "../../../Components/CustomButton";
import withModal from "../../../HOC/withModal";
import {
  getOrderMedicationRequestDetails,
  updateOrderMedicationRequestStatus,
} from "../../../Services/Admin/OrderMedication";
import { usePageTitle } from "../../../Utils/helper";

const OrderMedicationDetails = ({ showModal, reasonModal }) => {
  const { id } = useParams();
  usePageTitle("Order Medication Details");
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const goBack = () => {
    navigate("/admin/order-medication-request");
  };

  // Fetch user details
  const { data: orderMedication, isLoading: isOrderMedicationLoading } =
    useQuery({
      queryKey: ["orderMedicationDetails", id],
      queryFn: () => getOrderMedicationRequestDetails(id),
      refetchOnWindowFocus: false,
      retry: 1,
    });

  // Approve order medication
  const approveOrderMedication = () => {
    showModal(
      "Are you sure you want to approve the Order medication request?",
      () => orderMedicationStatusMutation.mutate({ id, status: "approved" })
    );
  };

  // Reject order medication
  const rejectOrderMedication = () => {
    reasonModal(
      "Are you sure you want to reject the Order medication request?", // heading
      (reason) =>
        orderMedicationStatusMutation.mutateAsync({
          id,
          status: "rejected",
          reason,
        }), // action
      false, // success
      true // showReason
    );
  };

  const orderMedicationStatusMutation = useMutation({
    mutationFn: ({ id, status, reason }) =>
      updateOrderMedicationRequestStatus(id, { status, reason }),
    onSuccess: (response) => {
      queryClient.invalidateQueries(["orderMedicationDetails", id]);
      const action = response?.status === "approved" ? "accepted" : "rejected";
      showModal(
        `Order medication request has been ${action} successfully.`,
        null,
        true
      );
    },
  });

  return (
    <>
      {/* User Details Card */}
      <div className="dashCard mb-4">
        {isOrderMedicationLoading ? (
          <>
            <Skeleton height={30} width={200} className="mb-2" />
            <Skeleton height={25} width={300} className="mb-2" />
            <Skeleton height={20} width={400} />
          </>
        ) : (
          <>
            <div className="d-flex gap-3 flex-wrap-reverse justify-content-between mb-3">
              <div className="flex-grow-1">
                <h2 className="mainTitle mb-0">
                  <BackButton onClick={goBack} />
                  Order Medication Details
                </h2>
              </div>
              <div className="flex-shrink-0 order-medication-details-card text-end">
                <div className="d-flex align-items-center justify-content-end gap-2">
                  <label className="semi-bold">Status</label>
                  <span
                    className={`text-capitalize semi-bold ${
                      orderMedication?.status === "pending" ||
                      orderMedication?.status === "rejected"
                        ? "redColor"
                        : "greenColor"
                    }`}
                  >
                    {orderMedication?.status}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-5">
              <div className="row mb-3">
                <div className="col-12">
                  <h4 className="secondaryLabel">Name:</h4>
                </div>
                <div className="col-12">
                  <p className="secondaryText text-secondary">
                    {orderMedication?.name}
                  </p>
                </div>
              </div>
              <div className="row mb-3">
                <div className="col-12">
                  <h4 className="secondaryLabel">Medicine Name:</h4>
                </div>
                <div className="col-12">
                  <p className="secondaryText text-secondary">
                    {orderMedication?.medicine_name}
                  </p>
                </div>
              </div>
              <div className="row mb-3">
                <div className="col-12">
                  <h4 className="secondaryLabel">Quantity:</h4>
                </div>
                <div className="col-12">
                  <p className="secondaryText text-secondary">
                    {orderMedication?.quantity}
                  </p>
                </div>
              </div>
              {orderMedication?.status === "rejected" && (
                <div className="row mb-3">
                  <div className="col-12 col-md-6">
                    <h4 className="secondaryLabel">Rejection Reason:</h4>
                    <p className="secondaryText text-secondary">
                      {orderMedication?.reason}
                    </p>
                  </div>
                </div>
              )}
              {orderMedication?.status === "pending" && (
                <div className="d-flex gap-3 align-items-center mb-3">
                  <CustomButton
                    text="Approve"
                    onClick={approveOrderMedication}
                  />
                  <CustomButton
                    text="Reject"
                    className="redColor"
                    onClick={rejectOrderMedication}
                  />
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </>
  );
};

export default withModal(OrderMedicationDetails);
