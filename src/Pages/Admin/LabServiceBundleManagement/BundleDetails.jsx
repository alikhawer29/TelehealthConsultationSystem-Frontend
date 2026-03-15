import { faStar } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { ProgressBar } from "react-bootstrap";
import { useNavigate, useParams } from "react-router-dom";
import BackButton from "../../../Components/BackButton";
import CustomButton from "../../../Components/CustomButton";
import ReviewCard from "../../../Components/ReviewCard";
import withModal from "../../../HOC/withModal";
import { updateStatus, viewBundle } from "../../../Services/Admin/Bundle";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import { showErrorToast } from "../../../Utils/helper";

const ServiceDetails = ({ showModal }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  // Fetch service details
  const {
    data: bundleData,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["bundleDetails", id],
    queryFn: () => viewBundle(id),
    refetchOnWindowFocus: false,
    retry: 1,
  });

  const confirmStatusChange = () => {
    showModal(
      `Are you sure you want to ${
        bundleData?.status == 1 ? "Inactivate" : "Activate"
      } this Bundle?`,
      () => mutation.mutateAsync(id)
    );
  };

  // Status change mutation
  const mutation = useMutation({
    mutationFn: updateStatus,
    onSuccess: (response) => {
      queryClient.invalidateQueries(["bundleDetails", id]);
      showModal(
        `Bundle ${
          response?.detail?.status == 1 ? "activated" : "inactivated"
        } successfully`,
        null,
        true
      );
    },
    onError: (error) => {
      showErrorToast(error);
    },
  });

  if (isError) showErrorToast(error);

  return (
    <>
      <div className="dashCard mb-4">
        <div className="d-flex gap-3 flex-wrap-reverse justify-content-between mb-3">
          <div className="flex-grow-1">
            <h2 className="mainTitle mb-0">
              <BackButton />
              Bundle Details
            </h2>
          </div>
          <div className="flex-shrink-0 user-details-card text-end">
            <div className="d-flex align-items-center justify-content-end gap-2">
              <label className="semi-bold">Status</label>
              <span
                className={`semi-bold ${
                  bundleData?.status === 0 ? "redColor" : "greenColor"
                }`}
              >
                {bundleData?.status == 1 ? "Active" : "Inactive"}
              </span>
            </div>
            <CustomButton
              onClick={confirmStatusChange}
              text={
                bundleData?.status == 1 ? "Mark As In Active" : "Mark As Active"
              }
              className="mt-3"
            />
          </div>
        </div>
        <div className="mt-4">
          {isLoading ? (
            <>
              <Skeleton height={30} width={200} className="mb-2" />
              <Skeleton height={25} width={300} className="mb-2" />
              <Skeleton height={20} width={400} />
            </>
          ) : (
            <>
              <div className="mb-4">
                <img
                  src={bundleData?.file?.file_url}
                  alt="Service"
                  style={{ maxWidth: 400, width: "100%" }}
                />
              </div>
              <div className="mb-4">
                <img
                  src={bundleData?.icon?.file_url}
                  alt="Icon"
                  style={{ maxWidth: 400, width: "100%" }}
                />
              </div>
              {[
                { label: "Total Bookings", value: bundleData?.total_bookings },
                { label: "Bundle Name", value: bundleData?.bundle_name },
                { label: "About", value: bundleData?.about },
                {
                  label: "Parameters Included",
                  value: bundleData?.parameters_included,
                },
                { label: "Precautions", value: bundleData?.precautions },
                {
                  label: "Fasting Requirements",
                  value: bundleData?.fasting_requirments,
                },
                {
                  label: "Turnaround Time",
                  value: bundleData?.turnaround_time,
                },
                {
                  label: "When To Get Tested",
                  value: bundleData?.when_to_get_tested,
                },

                { label: "Price", value: `$${bundleData?.price}` },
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
              <div className="d-flex align-items-center gap-3 flex-wrap">
                <CustomButton
                  onClick={() =>
                    navigate(`/admin/lab-service-bundle-management/edit/${id}`)
                  }
                  text="Edit Bundle"
                  className="mt-3"
                />
              </div>
              <div className="mt-4">
                <h2 className="mainTitle mb-0 text-uppercase">
                  Rating & Reviews
                </h2>
                <div className="row">
                  <div className="col-lg-4">
                    <h2 className="mainTitle mb-0 text-uppercase mt-3">
                      {bundleData?.reviews?.length > 0
                        ? (
                            bundleData.reviews.reduce(
                              (acc, curr) => acc + Number(curr.rating),
                              0
                            ) / bundleData.reviews.length
                          ).toFixed(1)
                        : "0"}
                      /5 ({bundleData?.reviews?.length})
                    </h2>
                  </div>
                  <div className="col-lg-8">
                    {[5, 4, 3, 2, 1].map((starCount) => {
                      const ratingCount =
                        bundleData?.reviews?.filter(
                          (review) => Number(review.rating) === starCount
                        ).length || 0;
                      const percentage =
                        (ratingCount / bundleData?.reviews?.length) * 100 || 0;

                      return (
                        <div
                          key={starCount}
                          className="d-flex gap-3 mb-3 align-items-center"
                        >
                          <div className="flex-shrink-0">
                            <div className="d-flex align-items-center stars-rating justify-content-end">
                              {Array(starCount)
                                .fill()
                                .map((_, index) => (
                                  <FontAwesomeIcon
                                    icon={faStar}
                                    key={index}
                                    className="yellowColor"
                                  />
                                ))}
                            </div>
                          </div>
                          <div className="flex-grow-1">
                            <ProgressBar now={percentage} />
                          </div>
                          <div className="flex-shrink-0">
                            <h4 className="secondaryLabel mb-0">
                              {ratingCount}
                            </h4>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                  {bundleData?.reviews?.map((item, index) => (
                    <ReviewCard key={index} {...item} data={item} />
                  ))}
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </>
  );
};

export default withModal(ServiceDetails);
