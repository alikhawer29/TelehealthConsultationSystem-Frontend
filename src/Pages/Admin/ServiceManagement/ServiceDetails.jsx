import { faStar } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { ProgressBar } from "react-bootstrap";
import {
  useNavigate,
  useParams,
  useSearchParams,
  useLocation,
} from "react-router-dom";
import BackButton from "../../../Components/BackButton";
import CustomButton from "../../../Components/CustomButton";
import CustomModal from "../../../Components/CustomModal";
import ReviewCard from "../../../Components/ReviewCard";
import withModal from "../../../HOC/withModal";
import { updateStatus, viewService } from "../../../Services/Admin/Service";
import { showErrorToast, timeFormat } from "../../../Utils/helper";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

const ServiceDetails = ({ showModal }) => {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const type = searchParams.get("type");
  const [showSlots, setShowSlots] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const fromTab =
    location.state?.fromTab ||
    (type === "home"
      ? "homecare"
      : type === "lab"
      ? "lab"
      : type === "iv_drip"
      ? "iv_drip"
      : type === "nursing_care"
      ? "nursing_care"
      : "");

  const queryClient = useQueryClient();

  const handleViewSlots = () => {
    // Group slots by day_name
    const groupedSlots = service?.slots?.reduce((acc, slot) => {
      const { day_name } = slot;
      if (!acc[day_name]) {
        acc[day_name] = [];
      }
      acc[day_name].push(slot);
      return acc;
    }, {});

    return (
      <div className="slots-modal">
        <h2 style={{ marginTop: "-10%" }}>Slots</h2>

        {groupedSlots && Object.keys(groupedSlots).length > 0 ? (
          Object.entries(groupedSlots).map(([day, slots]) => (
            <div key={day} className="mb-3">
              <h5 className="text-capitalize">{day}</h5>
              <div className="text-secondary">
                {slots.map((slot, idx) => (
                  <div key={idx}>
                    {timeFormat(slot.start_time)} - {timeFormat(slot.end_time)}
                  </div>
                ))}
              </div>
            </div>
          ))
        ) : (
          <div className="text-secondary">No slots available</div>
        )}
      </div>
    );
  };

  // Fetch service details
  const {
    data: service,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["serviceDetails", id],
    queryFn: () => viewService(id),
    refetchOnWindowFocus: false,
    retry: 1,
  });

  // Status change mutation
  const mutation = useMutation({
    mutationFn: updateStatus,
    onSuccess: (response) => {
      queryClient.invalidateQueries(["userDetails", id]);
      showModal(
        `Service ${
          response?.status_detail === "Active" ? "activated" : "inactivated"
        } successfully`,
        null,
        true
      );
    },
    onError: (error) => {
      showErrorToast(error);
    },
  });

  const confirmStatusChange = () => {
    showModal(
      `Are you sure you want to ${
        service?.status_detail === "Active" ? "Inactivate" : "Activate"
      } this Service?`,
      () => mutation.mutateAsync(id)
    );
  };

  if (isError) showErrorToast(error);

  return (
    <>
      <div className="dashCard mb-4">
        {isLoading ? (
          <>
            {[...Array(5)].map((_, index) => (
              <Skeleton
                key={index}
                height={index % 2 === 0 ? 30 : 25} // Alternate heights for variation
                width={index % 2 === 0 ? 200 : 300} // Alternate widths for variation
                className="mb-2"
              />
            ))}
          </>
        ) : (
          <>
            <div className="d-flex gap-3 flex-wrap-reverse justify-content-between mb-3">
              <div className="flex-grow-1">
                <h2 className="mainTitle mb-0">
                  <BackButton
                    onClick={() =>
                      navigate("/admin/service-management", {
                        state: { activeTab: fromTab },
                      })
                    }
                  />
                  Service Details
                </h2>
              </div>
              <div className="flex-shrink-0 user-details-card text-end">
                <div className="d-flex align-items-center justify-content-end gap-2">
                  <label className="semi-bold">Status</label>
                  <span
                    className={`semi-bold ${
                      service?.status === "0" ? "redColor" : "greenColor"
                    }`}
                  >
                    {service?.status_detail}
                  </span>
                </div>
                <CustomButton
                  onClick={confirmStatusChange}
                  text={
                    service?.status_detail === "Active"
                      ? "Mark As In Active"
                      : "Mark As Active"
                  }
                  className="mt-3"
                />
              </div>
            </div>
            <div className="mt-4">
              <div className="mb-4">
                <img
                  src={service?.file?.file_url}
                  alt="Service"
                  style={{ maxWidth: 400, width: "100%" }}
                />
              </div>
              <div className="mb-4">
                <img
                  src={service?.icon?.file_url}
                  alt="Icon"
                  style={{ maxWidth: 400, width: "100%" }}
                />
              </div>
              {[
                { label: "Total Bookings", value: service?.appointments_count },
                { label: "Service Name", value: service?.name },
                { label: "Price", value: `$${service?.price}` },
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

              {type === "home" && (
                <>
                  <div className="row mb-3">
                    <div className="col-12">
                      <h4 className="secondaryLabel">About Service:</h4>
                    </div>
                    <div className="col-12">
                      <p className="secondaryText text-secondary">
                        {service?.about}
                      </p>
                    </div>
                  </div>

                  <div className="row mb-3">
                    <div className="col-12">
                      <h4 className="secondaryLabel">Conditions to treat:</h4>
                    </div>
                    <div className="col-12">
                      <div className="secondaryText text-secondary">
                        {service?.conditions_to_treat?.map((item, index) => (
                          <p
                            key={index}
                            className="secondaryText text-secondary"
                          >
                            {index + 1} - {item}
                          </p>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="row mb-3">
                    <div className="col-12">
                      <h4 className="secondaryLabel">
                        What to expect during the sessions:
                      </h4>
                    </div>
                    <div className="col-12">
                      {service?.what_to_expect_during_the_sessions?.map(
                        (item, index) => (
                          <p
                            key={index}
                            className="secondaryText text-secondary"
                          >
                            {index + 1} - {item}
                          </p>
                        )
                      )}
                    </div>
                  </div>

                  <div className="row mb-3">
                    <div className="col-12">
                      <h4 className="secondaryLabel">
                        Preparations and precautions:
                      </h4>
                    </div>
                    <div className="col-12">
                      {service?.preparations_and_precautions?.map(
                        (item, index) => (
                          <p
                            key={index}
                            className="secondaryText text-secondary"
                          >
                            {index + 1} - {item}
                          </p>
                        )
                      )}
                    </div>
                  </div>

                  <div className="row mb-3">
                    <div className="col-12">
                      <h4 className="secondaryLabel">
                        Who should consider this service:
                      </h4>
                    </div>
                    <div className="col-12">
                      <p className="secondaryText text-secondary">
                        {" "}
                        {service?.who_should_consider_this_service}
                      </p>
                    </div>
                  </div>
                </>
              )}

              {type === "lab" && (
                <>
                  <div className="row mb-3">
                    <div className="col-12">
                      <h4 className="secondaryLabel">Service Details:</h4>
                    </div>
                    <div className="col-12">
                      <p className="secondaryText text-secondary">
                        {service?.about}
                      </p>
                    </div>
                  </div>
                  <div className="row mb-3">
                    <div className="col-12">
                      <h4 className="secondaryLabel">Parameters included:</h4>
                    </div>
                    <div className="col-12">
                      <p className="secondaryText text-secondary">
                        {service?.parameters_included}
                      </p>
                    </div>
                  </div>
                  <div className="row mb-3">
                    <div className="col-12">
                      <h4 className="secondaryLabel">Precautions:</h4>
                    </div>
                    <div className="col-12">
                      <p className="secondaryText text-secondary">
                        {service?.precautions}
                      </p>
                    </div>
                  </div>
                  <div className="row mb-3">
                    <div className="col-12">
                      <h4 className="secondaryLabel">Fasting requirments:</h4>
                    </div>
                    <div className="col-12">
                      <p className="secondaryText text-secondary">
                        {service?.fasting_requirments}
                      </p>
                    </div>
                  </div>
                  <div className="row mb-3">
                    <div className="col-12">
                      <h4 className="secondaryLabel">Turnaround time:</h4>
                    </div>
                    <div className="col-12">
                      <p className="secondaryText text-secondary">
                        {service?.turnaround_time}
                      </p>
                    </div>
                  </div>
                  <div className="row mb-3">
                    <div className="col-12">
                      <h4 className="secondaryLabel">When to get tested:</h4>
                    </div>
                    <div className="col-12">
                      <p className="secondaryText text-secondary">
                        {service?.when_to_get_tested}
                      </p>
                    </div>
                  </div>
                </>
              )}

              {type === "iv_drip" && (
                <>
                  <div className="row mb-3">
                    <div className="col-12">
                      <h4 className="secondaryLabel">General information:</h4>
                    </div>
                    <div className="col-12">
                      <p className="secondaryText text-secondary">
                        {service?.general_information}
                      </p>
                    </div>
                  </div>

                  <div className="row mb-3">
                    <div className="col-12">
                      <h4 className="secondaryLabel">Ingredients:</h4>
                    </div>
                    <div className="col-12">
                      {service?.ingredients?.map((item, index) => (
                        <p key={index} className="secondaryText text-secondary">
                          {index + 1} - {item}
                        </p>
                      ))}
                    </div>
                  </div>
                  <div className="row mb-3">
                    <div className="col-12">
                      <h4 className="secondaryLabel">Preparations:</h4>
                    </div>
                    <div className="col-12">
                      <p className="secondaryText text-secondary">
                        {" "}
                        {service?.preparations}
                      </p>
                    </div>
                  </div>

                  <div className="row mb-3">
                    <div className="col-12">
                      <h4 className="secondaryLabel">Administration time:</h4>
                    </div>
                    <div className="col-12">
                      <p className="secondaryText text-secondary">
                        {" "}
                        {service?.administration_time}
                      </p>
                    </div>
                  </div>

                  <div className="row mb-3">
                    <div className="col-12">
                      <h4 className="secondaryLabel">Restriction:</h4>
                    </div>
                    <div className="col-12">
                      {service?.restriction?.map((item, index) => (
                        <p key={index} className="secondaryText text-secondary">
                          {index + 1} - {item}
                        </p>
                      ))}
                    </div>
                  </div>
                </>
              )}

              {type === "nursing_care" && (
                <>
                  <div className="row mb-3">
                    <div className="col-12">
                      <h4 className="secondaryLabel">About:</h4>
                    </div>
                    <div className="col-12">
                      <p className="secondaryText text-secondary">
                        {service?.about}
                      </p>
                    </div>
                  </div>

                  <div className="row mb-3">
                    <div className="col-12">
                      <h4 className="secondaryLabel">Key servies included:</h4>
                    </div>
                    <div className="col-12">
                      <p className="secondaryText text-secondary">
                        {" "}
                        {service?.key_servies_included}
                      </p>
                    </div>
                  </div>
                  <div className="row mb-3">
                    <div className="col-12">
                      <h4 className="secondaryLabel">What to expect:</h4>
                    </div>
                    <div className="col-12">
                      <p className="secondaryText text-secondary">
                        {" "}
                        {service?.what_to_expect}
                      </p>
                    </div>
                  </div>

                  <div className="row mb-3">
                    <div className="col-12">
                      <h4 className="secondaryLabel">Precautions:</h4>
                    </div>
                    <div className="col-12">
                      <p className="secondaryText text-secondary">
                        {" "}
                        {service?.precautions}
                      </p>
                    </div>
                  </div>
                </>
              )}

              <div className="d-flex align-items-center gap-3 flex-wrap">
                {(service?.type === "homecare" ||
                  service?.type === "nursing_care") && (
                  <CustomButton
                    onClick={() => setShowSlots(true)}
                    text="View Slots"
                    className="mt-3"
                  />
                )}

                <CustomButton
                  onClick={() =>
                    navigate(
                      `/admin/service-management/edit/${id}?type=${type}`,
                      { state: { fromTab } }
                    )
                  }
                  text="Edit Service"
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
                      {service?.reviews?.length > 0
                        ? (
                            service.reviews.reduce(
                              (acc, curr) => acc + Number(curr.rating),
                              0
                            ) / service.reviews.length
                          ).toFixed(1)
                        : "0"}
                      /5 ({service?.reviews?.length})
                    </h2>
                  </div>
                  <div className="col-lg-8">
                    {[5, 4, 3, 2, 1].map((starCount) => {
                      const ratingCount =
                        service?.reviews?.filter(
                          (review) => Number(review.rating) === starCount
                        ).length || 0;
                      const percentage =
                        (ratingCount / service?.reviews?.length) * 100 || 0;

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
                  {service?.reviews?.map((item, index) => (
                    <ReviewCard key={index} {...item} data={item} />
                  ))}
                </div>
              </div>
            </div>
          </>
        )}
      </div>
      <CustomModal show={showSlots} close={() => setShowSlots(false)} noButton>
        <div className="slots-modal">{handleViewSlots()}</div>
      </CustomModal>
    </>
  );
};

export default withModal(ServiceDetails);
