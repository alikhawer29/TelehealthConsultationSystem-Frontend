import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useNavigate, useParams } from "react-router-dom";
import BackButton from "../../../Components/BackButton";
import CustomButton from "../../../Components/CustomButton";
import withModal from "../../../HOC/withModal";
import { updateStatus, viewReport } from "../../../Services/Admin/Report";
import { getFullName, showErrorToast } from "../../../Utils/helper";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

const ReportDetails = ({ showModal }) => {
  const { id } = useParams();
  let queryClient = useQueryClient();

  // Fetch service details
  const {
    data: reportData,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["reportDetails", id],
    queryFn: () => viewReport(id),
    refetchOnWindowFocus: false,
    retry: 1,
  });

  if (isError) showErrorToast(error);

  const navigate = useNavigate();

  const confirmStatusChange = () => {
    showModal(`Are you sure you want to Mark this Report as Resolved?`, () =>
      mutation.mutateAsync(id)
    );
  };

  // Status change mutation
  const mutation = useMutation({
    mutationFn: updateStatus,
    onSuccess: () => {
      queryClient.invalidateQueries(["reportDetails", id]);
      showModal(
        `Issue resolved successfully!`, //heading
        null,
        true,
        "/admin/report-management"
      );
    },
    onError: (error) => {
      showErrorToast(error);
    },
  });

  return (
    <div className="dashCard mb-4">
      <h2 className="mainTitle text-uppercase">
        <BackButton onClick={() => navigate("/admin/report-management")} />
        Report Details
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
                  <h2 className="mainTitle mb-4 text-uppercase">User Detail</h2>
                  {[
                    {
                      label: "Full Name",
                      value: getFullName(reportData?.user),
                    },
                    { label: "Email", value: reportData?.user?.email },
                    {
                      label: "Phone Number",
                      value: reportData?.user?.phone_number,
                    },
                    { label: "Type", value: reportData?.type },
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
                  <h2 className="mainTitle my-4 text-uppercase">report</h2>
                  <div>
                    <h4 className="secondaryLabel">Reason</h4>
                    <p className="secondaryText text-secondary">
                      {reportData?.reason}
                    </p>
                  </div>
                  <div className="mt-4">
                    {reportData?.service_type == "doctor_profile" ? (
                      <CustomButton
                        onClick={() =>
                          navigate(
                            `/admin/healthcare-professional-management/details/${reportData?.reportable?.id}`,
                            { state: { fromReportManagement: true } }
                          )
                        }
                        text={`View Doctor Profile`}
                        className="mt-3"
                      />
                    ) : reportData?.service_type == "lab_service" ? (
                      <CustomButton
                        onClick={() =>
                          navigate(
                            `/admin/appointment-logs/lab/${reportData?.reportable?.id}`,
                            {
                              state: {
                                fromReportManagement: true,
                                backTo: `/admin/report-management/${id}`,
                              },
                            }
                          )
                        }
                        text={`View Booking Details`}
                        className="mt-3"
                      />
                    ) : reportData?.service_type == "nurse_profile" ? (
                      <CustomButton
                        onClick={() =>
                          navigate(
                            `/admin/healthcare-professional-management/details/${reportData?.reportable?.id}`,
                            { state: { fromReportManagement: true } }
                          )
                        }
                        text={`View Nurse Profile`}
                        className="mt-3"
                      />
                    ) : reportData?.service_type == "physician_profile" ? (
                      <CustomButton
                        onClick={() =>
                          navigate(
                            `/admin/healthcare-professional-management/details/${reportData?.reportable?.id}`,
                            { state: { fromReportManagement: true } }
                          )
                        }
                        text={`View Physician Profile`}
                        className="mt-3"
                      />
                    ) : reportData?.service_type == "homecare_service" ? (
                      <CustomButton
                        onClick={() =>
                          navigate(
                            `/admin/appointment-logs/service/${reportData?.reportable?.id} `,
                            {
                              state: {
                                fromReportManagement: true,
                                backTo: `/admin/report-management/${id}`,
                              },
                            }
                          )
                        }
                        text={`View Booking Details`}
                        className="mt-3"
                      />
                    ) : reportData?.service_type == "doctor_service" ? (
                      <CustomButton
                        onClick={() =>
                          navigate(
                            `/admin/appointment-logs/${reportData?.reportable?.id}`,
                            {
                              state: {
                                fromReportManagement: true,
                                backTo: `/admin/report-management/${id}`,
                              },
                            }
                          )
                        }
                        text={`View Booking Details`}
                        className="mt-3"
                      />
                    ) : (
                      ""
                    )}
                  </div>
                </div>
              </div>
              <div className="flex-shrink-0 user-details-card text-end">
                <div className="d-flex align-items-center justify-content-end gap-2">
                  <label className="semi-bold">Status</label>
                  <span
                    className={`semi-bold ${
                      reportData?.status === "pending"
                        ? "redColor"
                        : "greenColor"
                    }`}
                  >
                    {reportData?.status}
                  </span>
                </div>
                {reportData?.status === "pending" ? (
                  <CustomButton
                    onClick={confirmStatusChange}
                    text={"Mark As Resolved"}
                    className="mt-3"
                  />
                ) : (
                  ""
                )}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default withModal(ReportDetails);
