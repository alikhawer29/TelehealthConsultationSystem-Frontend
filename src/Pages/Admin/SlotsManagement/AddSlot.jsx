import { faPlus, faTrash } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useMutation, useQuery } from "@tanstack/react-query";
import { Form, Formik } from "formik";
import { Form as BootstrapForm } from "react-bootstrap";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";
import BackButton from "../../../Components/BackButton";
import CustomButton from "../../../Components/CustomButton";
import { Select } from "../../../Components/Select";
import { slotValidationSchema } from "../../../Config/Validations";
import withModal from "../../../HOC/withModal";
import { addSlot, services } from "../../../Services/Admin/Slot";
import { showErrorToast } from "../../../Utils/helper";

const AddSlot = ({ showModal }) => {
  const navigate = useNavigate();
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
  const [searchParams] = useSearchParams();
  const location = useLocation();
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

  const create = async (values, { resetForm }) => {
    let transformedSlots = {}; // Initialize

    if (values.slots) {
      // Filter slots where status is true
      const filteredSlots = Object.fromEntries(
        Object.entries(values.slots).filter(
          ([_, slotData]) => slotData.status === true
        )
      );

      // Flatten slots structure
      Object.entries(filteredSlots).forEach(([day, slotData]) => {
        transformedSlots[`slots[${day}][status]`] = slotData.status ? 1 : 0;
        slotData.times.forEach((time, index) => {
          transformedSlots[`slots[${day}][times][${index}][start_time]`] =
            time.start_time;
          transformedSlots[`slots[${day}][times][${index}][end_time]`] =
            time.end_time;
        });
      });
    }
    // Assign type correctly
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

    // Create final data object
    let finalData = {
      type: finalType, // Ensuring correct type assignment
      ...(typeFromParams === "home" || typeFromParams === "nursing_care"
        ? { service: values.service }
        : {}), // Include service only if home
      ...transformedSlots,
    };

    // Now log finalData after it is assigned
    mutation.mutate(finalData);
  };

  const mutation = useMutation({
    mutationFn: (data) => addSlot(data),
    onSuccess: (response) => {
      // Use both approaches for maximum compatibility
      showModal(
        "Slot Added Successfully",
        () =>
          navigate("/admin/slots-management", {
            state: { activeTab: fromTab },
          }),
        true,
        "/admin/slots-management",
        { activeTab: fromTab }
      );
    },
    onError: (error) => {
      // Handle error
      showModal("Error adding slots", error.message, false);
    },
  });

  const {
    data: service,
    isLoading: isLoadingService,
    isError: isErrorService,
    error: errorService,
  } = useQuery({
    queryKey: ["services", fromTab],
    queryFn: () => services(fromTab),
    select: (data) => [
      ...(data?.map((service) => ({
        value: service.id,
        text: service.name,
      })) || []),
    ],
    refetchOnWindowFocus: false,
    retry: 1,
  });

  if (isErrorService) showErrorToast(errorService);

  return (
    <div className="dashCard mb-4">
      <h2 className="mainTitle text-uppercase">
        <BackButton onClick={() => navigate(-1)} />
        Add Slot
      </h2>
      <div className="statsCard mt-4">
        <Formik
          initialValues={{
            service: "",
            slots: daysOfWeek.reduce(
              (acc, day) => ({
                ...acc,
                [day]: {
                  status: false,
                  times: [initialSlot],
                },
              }),
              {}
            ),
          }}
          onSubmit={create}
          validationSchema={slotValidationSchema}
        >
          {({ values, setFieldValue, handleChange, errors, touched }) => (
            <Form>
              <div className="details-wrapper">
                <div className="row">
                  {typeFromParams === "home" ||
                    typeFromParams === "nursing_care" ? (
                    <div className="col-12 mt-4">
                      <h3 className="mainTitle">Service Details</h3>
                      <div className="row">
                        <div className="col-md-6 mt-3">
                          <Select
                            label="Select Service*"
                            labelclass="mainLabel"
                            className="mainInput"
                            name="service"
                            value={values.service}
                            onChange={(e) =>
                              handleChange({
                                target: { name: "service", value: e },
                              })
                            }
                          >
                            {service}
                          </Select>
                        </div>
                      </div>
                    </div>
                  ) : (
                    ""
                  )}

                  <div className="col-12 mt-4">
                    <h3 className="mainTitle">Add Slot*</h3>
                    {daysOfWeek.map((day) => (
                      <div key={day} className="mt-3">
                        <div className="d-flex align-items-center justify-content-between gap-3">
                          <h4 className="mainLabel mb-0">{day}</h4>
                          <BootstrapForm.Check
                            type="switch"
                            checked={values.slots[day].status}
                            onChange={(e) => {
                              setFieldValue(
                                `slots.${day}.status`,
                                e.target.checked
                              );
                            }}
                          />
                        </div>

                        {values.slots[day].status && (
                          <div className="mt-2">
                            {values.slots[day].times.map((_, index) => (
                              <div
                                key={index}
                                className="d-flex justify-content-between align-items-center mt-2 gap-3 flex-wrap flex-md-nowrap"
                              >
                                <div className="d-flex gap-3 align-items-center flex-grow-1 flex-wrap flex-md-nowrap">
                                  <input
                                    type="time"
                                    className="form-control"
                                    style={{ flex: "1", minWidth: "140px" }}
                                    value={
                                      values.slots[day].times[index].start_time
                                    }
                                    onChange={(e) =>
                                      setFieldValue(
                                        `slots.${day}.times.${index}.start_time`,
                                        e.target.value
                                      )
                                    }
                                  />
                                  <input
                                    type="time"
                                    className="form-control"
                                    style={{ flex: "1", minWidth: "140px" }}
                                    value={
                                      values.slots[day].times[index].end_time
                                    }
                                    onChange={(e) =>
                                      setFieldValue(
                                        `slots.${day}.times.${index}.end_time`,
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
                                          day
                                        ].times.filter((_, i) => i !== index);
                                        setFieldValue(
                                          `slots.${day}.times`,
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
                                    values.slots[day].times.length - 1 ? (
                                    <button
                                      type="button"
                                      className="add-btn btn btn-dark"
                                      onClick={() => {
                                        setFieldValue(`slots.${day}.times`, [
                                          ...values.slots[day].times,
                                          initialSlot,
                                        ]);
                                      }}
                                    >
                                      <FontAwesomeIcon icon={faPlus} />
                                    </button>
                                  ) : (
                                    <div style={{ width: "40px" }}></div> // keeps space
                                  )}
                                </div>
                              </div>
                            ))}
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
                      text="Add"
                      type="submit"
                    />
                  </div>
                </div>
              </div>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
};

export default withModal(AddSlot);
