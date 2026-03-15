import { faPlus, faTrash } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useMutation, useQuery } from "@tanstack/react-query";
import { Form, Formik } from "formik";
import { Form as BootstrapForm } from "react-bootstrap";
import {
  useNavigate,
  useParams,
  useSearchParams,
  useLocation,
} from "react-router-dom";
import BackButton from "../../../Components/BackButton";
import CustomButton from "../../../Components/CustomButton";
import { slotValidationSchema } from "../../../Config/Validations";
import withModal from "../../../HOC/withModal";
import { updateSlot, viewSlot } from "../../../Services/Admin/Slot";
import { useEffect, useRef, useState } from "react";
import { showErrorToast } from "../../../Utils/helper";

const EditSlot = ({ showModal }) => {
  const navigate = useNavigate();
  const formikRef = useRef();

  const [searchParams] = useSearchParams();
  const typeFromParams = searchParams.get("type");
  const { id } = useParams();
  const location = useLocation();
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

  const initialSlot = { start_time: "", end_time: "" };
  const daysOfWeek = [
    "monday",
    "tuesday",
    "wednesday",
    "thursday",
    "friday",
    "saturday",
    "sunday",
  ];

  // Fetch service details
  const {
    data: slotData = [],
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["slotDetails", id],
    queryFn: () => viewSlot(id),
    refetchOnWindowFocus: false,
    retry: 1,
  });

  const [serviceName, setServiceName] = useState("");

  useEffect(() => {
    if (slotData.length > 0) {
      setServiceName(slotData[0]?.service_name || "");
    }
  }, [slotData]);

  // Transform slot data for Formik's initial values
  const transformSlotsForFormik = (slots) => {
    let formattedSlots = {};

    slots.forEach((slot) => {
      const day = slot.day_name.toLowerCase();
      if (!formattedSlots[day]) {
        formattedSlots[day] = { status: false, times: [] };
      }
      formattedSlots[day].status = slot.status === 1;
      formattedSlots[day].times.push({
        start_time: slot.start_time,
        end_time: slot.end_time,
        isBooked: slot.isBooked,
      });
    });

    return formattedSlots;
  };

  const update = async (values) => {
    let transformedSlots = {};
    const serviceId = slotData[0]?.reference_id || "N/A";
    Object.entries(values.slots).forEach(([day, slotData]) => {
      transformedSlots[`slots[${day}][status]`] = slotData.status ? 1 : 0;
      slotData.times.forEach((time, index) => {
        const formatTime = (timeStr) => (timeStr ? timeStr.slice(0, 5) : ""); // Removes seconds
        transformedSlots[`slots[${day}][times][${index}][start_time]`] =
          formatTime(time.start_time);
        transformedSlots[`slots[${day}][times][${index}][end_time]`] =
          formatTime(time.end_time);
      });
    });

    const finalType =
      typeFromParams === "home"
        ? "homecare"
        : typeFromParams === "lab"
          ? "lab"
          : typeFromParams === "iv_drip"
            ? "iv_drip"
            : typeFromParams === "nursing_care"
              ? "nursing_care"
              : "";
    let finalData = {
      type: finalType,
      ...(typeFromParams === "home" || typeFromParams === "nursing_care"
        ? { service: serviceId }
        : {}),
      ...transformedSlots,
    };
    mutation.mutate({ id, data: finalData });
  };

  // const mutation = useMutation({
  //   mutationFn: ({ id, data }) => updateSlot(id, data),
  //   onSuccess: () => {
  //     // Use both approaches for maximum compatibility
  //     showModal(
  //       "Slot Updated Successfully",
  //       () =>
  //         navigate("/admin/slots-management", {
  //           state: { activeTab: fromTab },
  //         }),
  //       true,
  //       "/admin/slots-management",
  //       { activeTab: fromTab }
  //     );
  //   },
  //   onError: (error) => {
  //     showModal("Error updating slots", error.message, false);
  //   },
  // });

  const mutation = useMutation({
    mutationFn: ({ id, data }) => updateSlot(id, data),
    onSuccess: () => {
      showModal(
        "Slot Updated Successfully",
        () =>
          navigate("/admin/slots-management", {
            state: { activeTab: fromTab },
          }),
        true,
        "/admin/slots-management",
        { activeTab: fromTab }
      );
    },
    onError: (error, variables, context) => {
      showErrorToast(error);

    },
  });


  if (isLoading) return "Loading...";
  if (isError) return `Error: ${error.message}`;

  return (
    <div className="dashCard mb-4">
      <h2 className="mainTitle text-uppercase">
        <BackButton onClick={() => navigate(-1)} />
        Edit Slot
      </h2>
      <div className="statsCard mt-4">
        {typeFromParams === "home" || typeFromParams === "nursing_care" ? (
          <h4 className="mb-3">Service Name: {serviceName}</h4>
        ) : (
          ""
        )}
        {Object.keys(slotData).length > 0 && (
          <Formik
            innerRef={formikRef}
            initialValues={{
              slots: slotData
                ? transformSlotsForFormik(slotData)
                : daysOfWeek.reduce(
                  (acc, day) => ({
                    ...acc,
                    [day.toLowerCase()]: {
                      status: false,
                      times: [initialSlot],
                    },
                  }),
                  {}
                ),
            }}
            onSubmit={update}
            validationSchema={slotValidationSchema}
          >
            {({ values, errors, touched, setFieldValue }) => (
              <Form>
                <div className="details-wrapper">
                  <div className="row">
                    <div className="col-6 mb-4">
                      <h3 className="mainTitle">Edit Slot*</h3>
                      {daysOfWeek.map((day) => (
                        <div key={day} className="mt-3">
                          <div className="d-flex align-items-center justify-content-between gap-3">
                            <h4 className="mainLabel mb-0 text-capitalize">{day}</h4>
                            <BootstrapForm.Check
                              type="switch"
                              checked={
                                values.slots[day.toLowerCase()]?.status || false
                              }
                              onChange={(e) => {
                                setFieldValue(
                                  `slots.${day.toLowerCase()}.status`,
                                  e.target.checked
                                );
                                if (
                                  e.target.checked &&
                                  (!values.slots[day.toLowerCase()]?.times ||
                                    values.slots[day.toLowerCase()].times
                                      .length === 0)
                                ) {
                                  setFieldValue(
                                    `slots.${day.toLowerCase()}.times`,
                                    [initialSlot]
                                  );
                                }
                              }}
                            />
                          </div>

                          {values.slots[day.toLowerCase()]?.status && (
                            <div className="mt-2">
                              {values.slots[day.toLowerCase()].times.map(
                                (_, index) => (
                                  <div
                                    key={index}
                                    className="d-flex justify-content-between align-items-center mt-2 gap-3 flex-wrap flex-md-nowrap"
                                  >
                                    <div className="d-flex gap-3 align-items-center flex-grow-1 flex-wrap flex-md-nowrap">
                                      <input
                                        disabled={
                                          values.slots[day.toLowerCase()].times[
                                            index
                                          ].isBooked
                                        }
                                        type="time"
                                        className="form-control"
                                        style={{ flex: "1", minWidth: "140px" }}
                                        value={
                                          values.slots[day.toLowerCase()].times[
                                            index
                                          ].start_time
                                        }
                                        onChange={(e) =>
                                          setFieldValue(
                                            `slots.${day.toLowerCase()}.times.${index}.start_time`,
                                            e.target.value
                                          )
                                        }
                                      />
                                      <input
                                        disabled={
                                          values.slots[day.toLowerCase()].times[
                                            index
                                          ].isBooked
                                        }
                                        type="time"
                                        className="form-control"
                                        style={{ flex: "1", minWidth: "140px" }}
                                        value={
                                          values.slots[day.toLowerCase()].times[
                                            index
                                          ].end_time
                                        }
                                        onChange={(e) =>
                                          setFieldValue(
                                            `slots.${day.toLowerCase()}.times.${index}.end_time`,
                                            e.target.value
                                          )
                                        }
                                      />
                                    </div>

                                    {/* Button wrapper to keep spacing consistent */}
                                    <div
                                      className="d-flex flex-shrink-0 gap-2"
                                      style={{ width: "90px" }}
                                    >
                                      {index > 0 ? (
                                        <button
                                          type="button"
                                          className="remove-btn btn btn-danger"
                                          onClick={() => {
                                            const newTimes = values.slots[
                                              day.toLowerCase()
                                            ].times.filter(
                                              (_, i) => i !== index
                                            );
                                            setFieldValue(
                                              `slots.${day.toLowerCase()}.times`,
                                              newTimes
                                            );
                                          }}
                                        >
                                          <FontAwesomeIcon icon={faTrash} />
                                        </button>
                                      ) : (
                                        <div style={{ width: "40px" }}></div> // keeps space
                                      )}

                                      {index ===
                                        values.slots[day.toLowerCase()].times
                                          .length -
                                        1 ? (
                                        <button
                                          type="button"
                                          className="add-btn btn btn-dark"
                                          onClick={() => {
                                            setFieldValue(
                                              `slots.${day.toLowerCase()}.times`,
                                              [
                                                ...values.slots[
                                                  day.toLowerCase()
                                                ].times,
                                                initialSlot,
                                              ]
                                            );
                                          }}
                                        >
                                          <FontAwesomeIcon icon={faPlus} />
                                        </button>
                                      ) : (
                                        <div style={{ width: "40px" }}></div> // keeps space
                                      )}
                                    </div>
                                  </div>
                                )
                              )}
                            </div>
                          )}
                        </div>
                      ))}
                      {errors.slots ? (
                        <div className="errorText red-text mt-3">
                          {errors.slots}
                        </div>
                      ) : null}
                    </div>

                    <div className="col-12 mt-4">
                      <CustomButton
                        variant="btnBlueBG"
                        className="px-5"
                        text="Update"
                        type="submit"
                        isPending={mutation?.isPending}
                      />
                    </div>
                  </div>
                </div>
              </Form>
            )}
          </Formik>
        )}
      </div>
    </div>
  );
};

export default withModal(EditSlot);
