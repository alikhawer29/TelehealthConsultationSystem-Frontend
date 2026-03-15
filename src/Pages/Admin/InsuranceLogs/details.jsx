import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useNavigate, useParams } from "react-router-dom";
import BackButton from "../../../Components/BackButton";
import CustomButton from "../../../Components/CustomButton";
import withModal from "../../../HOC/withModal";
import {
  dateFormat,
  formatDate,
  getFullName,
  showErrorToast,
} from "../../../Utils/helper";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import { viewInsurance, updateStatus } from "../../../Services/Admin/Insurance";

const InsuranceDetails = ({ showModal }) => {
  const { id } = useParams();
  let queryClient = useQueryClient();

  // Fetch service details
  const {
    data: reportData,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["viewInsurance", id],
    queryFn: () => viewInsurance(id),
    refetchOnWindowFocus: false,
    retry: 1,
  });

  if (isError) showErrorToast(error);

  const navigate = useNavigate();

  const confirmStatusChange = (id, status) => {
    const actionText = status === 1 ? "Approved" : "Rejected";
    showModal(`Are you sure you want to mark this ${actionText}?`, () =>
      mutation.mutateAsync({ id, status })
    );
  };

  // Status change mutation
  const mutation = useMutation({
    mutationFn: ({ id, status }) => updateStatus(id, status),
    onSuccess: () => {
      queryClient.invalidateQueries(["viewInsurance", id]);
      showModal(
        "Status updated successfully!", // heading
        null,
        true,
        "/admin/insurance-logs"
      );
    },
    onError: (error) => {
      showErrorToast(error);
    },
  });

  return (
    <div className="dashCard mb-4">
      <h2 className="mainTitle text-uppercase">
        <BackButton onClick={() => navigate("/admin/insurance-logs")} />
        View Insurance Request
      </h2>
      <div className="statsCard mt-4">
        {isLoading ? (
          <>
            <Skeleton height={30} width={200} className="mb-2" />
            <Skeleton height={25} width={300} className="mb-2" />
            <Skeleton height={20} width={400} />
          </>
        ) : (
          <>
            <div className="d-flex flex-lg-nowrap gap-3 flex-wrap-reverse">
              <div className="flex-grow-1">
                <div className="details-wrapper">
                  <h2 className="mainTitle mb-4 text-uppercase">
                    User Details
                  </h2>
                  {[
                    {
                      label: "First Name",
                      value: reportData?.user?.first_name,
                    },
                    {
                      label: "Last Name",
                      value: reportData?.user?.last_name,
                    },
                    { label: "Email", value: reportData?.user?.email },
                    {
                      label: "Phone Number",
                      value: reportData?.user?.phone_number,
                    },
                  ].map(({ label, value }) => (
                    <div className="row mb-3" key={label}>
                      <div className="col-12">
                        <h4 className="secondaryLabel">{label}</h4>
                      </div>
                      <div className="col-12">
                        <p className="secondaryText text-secondary">{value}</p>
                      </div>
                    </div>
                  ))}
                  <h2 className="mainTitle my-4 text-uppercase">
                    Insurance Card
                  </h2>
                  <div>
                    {[
                      {
                        label: "Insurance company name",
                        value: reportData?.name,
                      },
                      {
                        label: "Card Holder Name",
                        value: reportData?.card_holder_name,
                      },
                      {
                        label: "Card Number",
                        value: reportData?.card_number,
                      },
                    ].map(({ label, value }) => (
                      <div className="row mb-3" key={label}>
                        <div className="col-12">
                          <h4 className="secondaryLabel">{label}</h4>
                        </div>
                        <div className="col-12">
                          <p className="secondaryText text-secondary">
                            {value}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="mt-4">
                    <h2 className="mainTitle my-4 text-uppercase">Card</h2>
                    <img src={reportData?.file?.file_url} alt="User" />
                  </div>

                  {reportData?.status_detail === "Pending" && (
                    <>
                      <CustomButton
                        onClick={() => confirmStatusChange(reportData?.id, 1)}
                        text="Approve"
                        className="mt-3"
                        style={{ marginRight: "5px" }}
                      />
                      <CustomButton
                        onClick={() => confirmStatusChange(reportData?.id, 2)}
                        text="Reject"
                        className="mt-3"
                      />
                    </>
                  )}
                </div>
              </div>
              <div className="flex-shrink-0 user-details-card text-end">
                <div className="d-flex align-items-center justify-content-end gap-2">
                  <label className="semi-bold">Status</label>
                  <span
                    className={`semi-bold ${
                      reportData?.status_detail === "Pending" ||
                      reportData?.status_detail === "Rejected"
                        ? "redColor"
                        : "greenColor"
                    }`}
                  >
                    {reportData?.status_detail}
                  </span>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default withModal(InsuranceDetails);
