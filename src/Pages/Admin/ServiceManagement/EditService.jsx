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
import FormikField from "../../../Components/FormikField";
import ImageUpload from "../../../Components/ImageUpload";
import { Select } from "../../../Components/Select";
import {
  ivpDripsServiceValidationSchema,
  labServiceValidationSchema,
  nursingCareServiceValidationSchema,
  serviceValidationSchema,
} from "../../../Config/Validations";
import withModal from "../../../HOC/withModal";
import { updateService, viewService } from "../../../Services/Admin/Service";

const EditService = ({ showModal }) => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { id } = useParams();
  const type = searchParams.get("type");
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

  const update = async (values, { resetForm }) => {
    let transformedSlots = {};

    if (type === "home" || (type === "nursing_care" && values.slots)) {
      const filteredSlots = Object.fromEntries(
        Object.entries(values.slots).filter(
          ([_, slotData]) => slotData.status === true
        )
      );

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

    const transformArrayToIndexedObject = (array, fieldName) => {
      return array.reduce((acc, item, index) => {
        acc[`${fieldName}[${index}]`] = item;
        return acc;
      }, {});
    };

    const typeDataMap = {
      home: {
        about: values.about,
        who_should_consider_this_service:
          values.who_should_consider_this_service,
        ...transformArrayToIndexedObject(
          Array.isArray(values.what_to_expect_during_the_sessions)
            ? values.what_to_expect_during_the_sessions
            : [values.what_to_expect_during_the_sessions],
          "what_to_expect_during_the_sessions"
        ),
        ...transformArrayToIndexedObject(
          Array.isArray(values.preparations_and_precautions)
            ? values.preparations_and_precautions
            : [values.preparations_and_precautions],
          "preparations_and_precautions"
        ),
        ...transformArrayToIndexedObject(
          Array.isArray(values.conditions_to_treat)
            ? values.conditions_to_treat
            : [values.conditions_to_treat],
          "conditions_to_treat"
        ),
      },
      iv_drip: {
        general_information: values.general_information,
        ...transformArrayToIndexedObject(
          Array.isArray(values.ingredients)
            ? values.ingredients
            : [values.ingredients],
          "ingredients"
        ),
        ...transformArrayToIndexedObject(
          Array.isArray(values.restriction)
            ? values.restriction
            : [values.restriction],
          "restriction"
        ),
        preparations: values.preparations,
        administration_time: values.administration_time,
      },
      lab: {
        about: values.about,
        parameters_included: values.parameters_included,
        precautions: values.precautions,
        fasting_requirments: values.fasting_requirments,
        turnaround_time: values.turnaround_time,
        when_to_get_tested: values.when_to_get_tested,
      },
      nursing_care: {
        about: values.about,
        ...transformArrayToIndexedObject(
          Array.isArray(values.what_to_expect_during_the_sessions)
            ? values.what_to_expect_during_the_sessions
            : [values.what_to_expect_during_the_sessions],
          "what_to_expect_during_the_sessions"
        ),
        who_should_consider_this_service:
          values.who_should_consider_this_service,
        ...transformArrayToIndexedObject(
          Array.isArray(values.conditions_to_treat)
            ? values.conditions_to_treat
            : [values.conditions_to_treat],
          "conditions_to_treat"
        ),
        ...transformArrayToIndexedObject(
          Array.isArray(values.preparations_and_precautions)
            ? values.preparations_and_precautions
            : [values.preparations_and_precautions],
          "preparations_and_precautions"
        ),
      },
    };

    const finalData = {
      name: values.name,
      price: Number(values.price),
      status: Number(values.status),
      file: values.image instanceof File ? values.image : null,
      icon: values.icon instanceof File ? values.icon : null,
      type: type === "home" ? "homecare" : type,
      ...(type === "home" || type === "nursing_care" ? transformedSlots : {}),
      ...(typeDataMap[type] || {}),
    };

    mutation.mutate({ id, data: finalData });
  };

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

  const {
    data: service,
    isLoading: isServiceLoading,
    isError: isServiceError,
    error: errorService,
  } = useQuery({
    queryKey: ["serviceDetails", id],
    queryFn: () => viewService(id),
    refetchOnWindowFocus: false,
    retry: 1,
  });

  const mutation = useMutation({
    mutationFn: ({ id, data }) => updateService(id, data),
    onSuccess: () => {
      showModal(
        "Service Updated Successfully",
        null,
        true,
        "/admin/service-management",
        { state: { activeTab: fromTab } }
      );
    },
    onError: (error) => {
      showModal("Error updating service", error.message, false);
    },
  });

  if (isServiceError) {
    return (
      <div className="dashCard mb-4">
        <div className="alert alert-danger" role="alert">
          <h4>Error Loading Service</h4>
          <p>{errorService?.message || "An unexpected error occurred"}</p>
          <button className="btn btn-secondary" onClick={() => navigate(-1)}>
            Back
          </button>
        </div>
      </div>
    );
  }

  if (isServiceLoading) {
    return (
      <div className="dashCard mb-4">
        <div className="text-center py-5">
          <div className="spinner-border" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="mt-2">Loading service details...</p>
        </div>
      </div>
    );
  }

  if (!service) {
    return (
      <div className="dashCard mb-4">
        <div className="alert alert-warning" role="alert">
          No service details found
        </div>
      </div>
    );
  }

  return (
    <div className="dashCard mb-4">
      <h2 className="mainTitle text-uppercase">
        <BackButton onClick={() => navigate(-1)} />
        Edit Service
      </h2>
      <div className="statsCard mt-4">
        <Formik
          enableReinitialize={true}
          initialValues={{
            name: service?.name || "",
            price: service?.price || "",
            status: service?.status,
            image: service?.file?.file_url || null,
            icon: service?.file?.file_url || null,
            ...(type === "home" && {
              about: service?.about || "",
              what_to_expect_during_the_sessions:
                service?.what_to_expect_during_the_sessions
                  ? Array.isArray(service.what_to_expect_during_the_sessions)
                    ? service.what_to_expect_during_the_sessions
                    : [service.what_to_expect_during_the_sessions]
                  : [""],
              preparations_and_precautions:
                service?.preparations_and_precautions
                  ? Array.isArray(service.preparations_and_precautions)
                    ? service.preparations_and_precautions
                    : [service.preparations_and_precautions]
                  : [""],
              who_should_consider_this_service:
                service?.who_should_consider_this_service || "",
              conditions_to_treat: service?.conditions_to_treat
                ? Array.isArray(service.conditions_to_treat)
                  ? service.conditions_to_treat
                  : [service.conditions_to_treat]
                : [""],
              slots: daysOfWeek.reduce((acc, day) => {
                const daySlots = service?.slots.filter(
                  (slot) => slot.day_name.toLowerCase() === day.toLowerCase()
                );

                return {
                  ...acc,
                  [day.toLowerCase()]: {
                    status: daySlots.length > 0,
                    times:
                      daySlots.length > 0
                        ? daySlots.map((slot) => ({
                            start_time: slot.start_time.slice(0, 5),
                            end_time: slot.end_time.slice(0, 5),
                          }))
                        : [initialSlot],
                  },
                };
              }, {}),
            }),
            ...(type === "nursing_care" && {
              what_to_expect_during_the_sessions:
                service?.what_to_expect_during_the_sessions
                  ? Array.isArray(service.what_to_expect_during_the_sessions)
                    ? service.what_to_expect_during_the_sessions
                    : [service.what_to_expect_during_the_sessions]
                  : [""],
              conditions_to_treat: service?.conditions_to_treat
                ? Array.isArray(service.conditions_to_treat)
                  ? service.conditions_to_treat
                  : [service.conditions_to_treat]
                : [""],
              who_should_consider_this_service:
                service?.who_should_consider_this_service || "",
              preparations_and_precautions:
                service?.preparations_and_precautions
                  ? Array.isArray(service.preparations_and_precautions)
                    ? service.preparations_and_precautions
                    : [service.preparations_and_precautions]
                  : [""],

              about: service?.about || "",
              slots: daysOfWeek.reduce((acc, day) => {
                const daySlots = service?.slots.filter(
                  (slot) => slot.day_name.toLowerCase() === day.toLowerCase()
                );

                return {
                  ...acc,
                  [day.toLowerCase()]: {
                    status: daySlots.length > 0,
                    times:
                      daySlots.length > 0
                        ? daySlots.map((slot) => ({
                            start_time: slot.start_time.slice(0, 5),
                            end_time: slot.end_time.slice(0, 5),
                          }))
                        : [initialSlot],
                  },
                };
              }, {}),
            }),
            ...(type === "iv_drip" && {
              general_information: service?.general_information || "",
              ingredients: service?.ingredients
                ? Array.isArray(service.ingredients)
                  ? service.ingredients
                  : [service.ingredients]
                : [""],
              preparations: service?.preparations || "",
              administration_time: service?.administration_time || "",
              restriction: service?.restriction
                ? Array.isArray(service.restriction)
                  ? service.restriction
                  : [service.restriction]
                : [""],
            }),
            ...(type === "lab" && {
              about: service?.about || "",
              parameters_included: service?.parameters_included || "",
              precautions: service?.precautions || "",
              fasting_requirments: service?.fasting_requirments || "",
              turnaround_time: service?.turnaround_time || "",
              when_to_get_tested: service?.when_to_get_tested || "",
            }),
          }}
          onSubmit={update}
          validationSchema={
            type === "home"
              ? serviceValidationSchema
              : type === "lab"
              ? labServiceValidationSchema
              : type === "iv_drip"
              ? ivpDripsServiceValidationSchema
              : type === "nursing_care"
              ? nursingCareServiceValidationSchema
              : null // or a default schema if needed
          }
        >
          {({ values, setFieldValue, handleChange, errors, touched }) => (
            <Form>
              <div className="details-wrapper">
                <div className="row">
                  <div className="col-12">
                    <FormikField
                      name="name"
                      label="Service Name*"
                      labelClass="mainLabel"
                      placeholder="Enter Service name"
                      className="mainInput"
                    />
                  </div>

                  {type === "home" && (
                    <>
                      <div className="col-12 mt-3">
                        <FormikField
                          name="about"
                          label="About Service*"
                          labelClass="mainLabel"
                          placeholder="Write about"
                          className="mainInput"
                          as="textarea"
                          rows={4}
                        />
                      </div>

                      <div className="col-12 mt-3">
                        <label className="mainLabel">
                          Conditions to treat*
                        </label>
                        {values.conditions_to_treat.map((condition, index) => (
                          <div
                            key={index}
                            className="d-flex align-items-center gap-2"
                          >
                            <FormikField
                              name={`conditions_to_treat.${index}`}
                              placeholder="Enter condition"
                              className="mainInput"
                            />
                            {values.conditions_to_treat.length > 1 && (
                              <button
                                type="button"
                                className="btn btn-danger"
                                onClick={() => {
                                  const newConditions = [
                                    ...values.conditions_to_treat,
                                  ];
                                  newConditions.splice(index, 1);
                                  setFieldValue(
                                    "conditions_to_treat",
                                    newConditions
                                  );
                                }}
                              >
                                <FontAwesomeIcon icon={faTrash} />
                              </button>
                            )}
                          </div>
                        ))}
                        <button
                          type="button"
                          className="transparent-btn primaryColor"
                          onClick={() => {
                            setFieldValue("conditions_to_treat", [
                              ...values.conditions_to_treat,
                              "",
                            ]);
                          }}
                        >
                          <FontAwesomeIcon icon={faPlus} /> Add Condition
                        </button>
                      </div>

                      <div className="col-12 mt-3">
                        <label className="mainLabel">
                          What to expect during the sessions*
                        </label>
                        {values.what_to_expect_during_the_sessions.map(
                          (expectation, index) => (
                            <div
                              key={index}
                              className="d-flex align-items-center gap-2"
                            >
                              <FormikField
                                name={`what_to_expect_during_the_sessions.${index}`}
                                placeholder="Enter expectation"
                                className="mainInput"
                              />
                              {values.what_to_expect_during_the_sessions
                                .length > 1 && (
                                <button
                                  type="button"
                                  className="btn btn-danger"
                                  onClick={() => {
                                    const newExpectations = [
                                      ...values.what_to_expect_during_the_sessions,
                                    ];
                                    newExpectations.splice(index, 1);
                                    setFieldValue(
                                      "what_to_expect_during_the_sessions",
                                      newExpectations
                                    );
                                  }}
                                >
                                  <FontAwesomeIcon icon={faTrash} />
                                </button>
                              )}
                            </div>
                          )
                        )}
                        <button
                          type="button"
                          className="transparent-btn primaryColor"
                          onClick={() => {
                            setFieldValue(
                              "what_to_expect_during_the_sessions",
                              [...values.what_to_expect_during_the_sessions, ""]
                            );
                          }}
                        >
                          <FontAwesomeIcon icon={faPlus} /> Add Expectation
                        </button>
                      </div>

                      <div className="col-12 mt-3">
                        <label className="mainLabel">
                          Preparations and precautions*
                        </label>
                        {values.preparations_and_precautions.map(
                          (preparation, index) => (
                            <div
                              key={index}
                              className="d-flex align-items-center gap-2"
                            >
                              <FormikField
                                name={`preparations_and_precautions.${index}`}
                                placeholder="Enter preparation/precaution"
                                className="mainInput"
                              />
                              {values.preparations_and_precautions.length >
                                1 && (
                                <button
                                  type="button"
                                  className="btn btn-danger"
                                  onClick={() => {
                                    const newPreparations = [
                                      ...values.preparations_and_precautions,
                                    ];
                                    newPreparations.splice(index, 1);
                                    setFieldValue(
                                      "preparations_and_precautions",
                                      newPreparations
                                    );
                                  }}
                                >
                                  <FontAwesomeIcon icon={faTrash} />
                                </button>
                              )}
                            </div>
                          )
                        )}
                        <button
                          type="button"
                          className="transparent-btn primaryColor"
                          onClick={() => {
                            setFieldValue("preparations_and_precautions", [
                              ...values.preparations_and_precautions,
                              "",
                            ]);
                          }}
                        >
                          <FontAwesomeIcon icon={faPlus} /> Add
                          Preparation/Precaution
                        </button>
                      </div>

                      <div className="col-12 mt-3">
                        <FormikField
                          name="who_should_consider_this_service"
                          label="Who should consider this service*"
                          labelClass="mainLabel"
                          placeholder="List should consider this service"
                          className="mainInput"
                          as="textarea"
                          rows={4}
                        />
                      </div>
                    </>
                  )}

                  {type === "iv_drip" && (
                    <>
                      <div className="col-12 mt-3">
                        <FormikField
                          name="general_information"
                          label="General information*"
                          labelClass="mainLabel"
                          placeholder="Write general information"
                          className="mainInput"
                          as="textarea"
                          rows={4}
                        />
                      </div>

                      <div className="col-12 mt-3">
                        <label className="mainLabel">Ingredients*</label>
                        {values.ingredients.map((ingredient, index) => (
                          <div
                            key={index}
                            className="d-flex align-items-center gap-2"
                          >
                            <FormikField
                              name={`ingredients.${index}`}
                              placeholder="Enter ingredient"
                              className="mainInput"
                            />
                            {values.ingredients.length > 1 && (
                              <button
                                type="button"
                                className="btn btn-danger"
                                onClick={() => {
                                  const newIngredients = [
                                    ...values.ingredients,
                                  ];
                                  newIngredients.splice(index, 1);
                                  setFieldValue("ingredients", newIngredients);
                                }}
                              >
                                <FontAwesomeIcon icon={faTrash} />
                              </button>
                            )}
                          </div>
                        ))}
                        <button
                          type="button"
                          className="transparent-btn primaryColor"
                          onClick={() => {
                            setFieldValue("ingredients", [
                              ...values.ingredients,
                              "",
                            ]);
                          }}
                        >
                          <FontAwesomeIcon icon={faPlus} /> Add Ingredient
                        </button>
                      </div>

                      <div className="col-12 mt-3">
                        <FormikField
                          name="preparations"
                          label="Preparations*"
                          labelClass="mainLabel"
                          placeholder="List preparations"
                          className="mainInput"
                          as="textarea"
                          rows={4}
                        />
                      </div>

                      <div className="col-12 mt-3">
                        <FormikField
                          name="administration_time"
                          label="Administration time*"
                          labelClass="mainLabel"
                          placeholder="List administration time"
                          className="mainInput"
                          as="textarea"
                          rows={4}
                        />
                      </div>

                      <div className="col-12 mt-3">
                        <label className="mainLabel">Restrictions*</label>
                        {values.restriction.map((restriction, index) => (
                          <div
                            key={index}
                            className="d-flex align-items-center gap-2"
                          >
                            <FormikField
                              name={`restriction.${index}`}
                              placeholder="Enter restriction"
                              className="mainInput"
                            />
                            {values.restriction.length > 1 && (
                              <button
                                type="button"
                                className="btn btn-danger"
                                onClick={() => {
                                  const newRestrictions = [
                                    ...values.restriction,
                                  ];
                                  newRestrictions.splice(index, 1);
                                  setFieldValue("restriction", newRestrictions);
                                }}
                              >
                                <FontAwesomeIcon icon={faTrash} />
                              </button>
                            )}
                          </div>
                        ))}
                        <button
                          type="button"
                          className="transparent-btn primaryColor"
                          onClick={() => {
                            setFieldValue("restriction", [
                              ...values.restriction,
                              "",
                            ]);
                          }}
                        >
                          <FontAwesomeIcon icon={faPlus} /> Add Restriction
                        </button>
                      </div>
                    </>
                  )}

                  {type === "nursing_care" && (
                    <>
                      <div className="col-12 mt-3">
                        <FormikField
                          name="about"
                          label="About*"
                          labelClass="mainLabel"
                          placeholder="Write About"
                          className="mainInput"
                          as="textarea"
                          rows={4}
                        />
                      </div>

                      <div className="col-12 mt-3">
                        <label className="mainLabel">
                          Conditions to treat*
                        </label>
                        {values.conditions_to_treat.map((condition, index) => (
                          <div
                            key={index}
                            className="d-flex align-items-center gap-2"
                          >
                            <FormikField
                              name={`conditions_to_treat.${index}`}
                              placeholder="Enter condition"
                              className="mainInput"
                            />
                            {values.conditions_to_treat.length > 1 && (
                              <button
                                type="button"
                                className="btn btn-danger"
                                onClick={() => {
                                  const newConditions = [
                                    ...values.conditions_to_treat,
                                  ];
                                  newConditions.splice(index, 1);
                                  setFieldValue(
                                    "conditions_to_treat",
                                    newConditions
                                  );
                                }}
                              >
                                <FontAwesomeIcon icon={faTrash} />
                              </button>
                            )}
                          </div>
                        ))}
                        <button
                          type="button"
                          className="transparent-btn primaryColor"
                          onClick={() => {
                            setFieldValue("conditions_to_treat", [
                              ...values.conditions_to_treat,
                              "",
                            ]);
                          }}
                        >
                          <FontAwesomeIcon icon={faPlus} /> Add Condition
                        </button>
                      </div>

                      <div className="col-12 mt-3">
                        <label className="mainLabel">
                          What to expect during the sessions*
                        </label>
                        {values?.what_to_expect_during_the_sessions?.map(
                          (expectation, index) => (
                            <div
                              key={index}
                              className="d-flex align-items-center gap-2"
                            >
                              <FormikField
                                name={`what_to_expect_during_the_sessions.${index}`}
                                placeholder="Enter expectation"
                                className="mainInput"
                              />
                              {values.what_to_expect_during_the_sessions
                                .length > 1 && (
                                <button
                                  type="button"
                                  className="btn btn-danger"
                                  onClick={() => {
                                    const newExpectations = [
                                      ...values.what_to_expect_during_the_sessions,
                                    ];
                                    newExpectations.splice(index, 1);
                                    setFieldValue(
                                      "what_to_expect_during_the_sessions",
                                      newExpectations
                                    );
                                  }}
                                >
                                  <FontAwesomeIcon icon={faTrash} />
                                </button>
                              )}
                            </div>
                          )
                        )}
                        <button
                          type="button"
                          className="transparent-btn primaryColor"
                          onClick={() => {
                            setFieldValue(
                              "what_to_expect_during_the_sessions",
                              [...values.what_to_expect_during_the_sessions, ""]
                            );
                          }}
                        >
                          <FontAwesomeIcon icon={faPlus} /> Add Expectation
                        </button>
                      </div>

                      <div className="col-12 mt-3">
                        <label className="mainLabel">
                          Preparations and precautions*
                        </label>
                        {values.preparations_and_precautions.map(
                          (preparation, index) => (
                            <div
                              key={index}
                              className="d-flex align-items-center gap-2"
                            >
                              <FormikField
                                name={`preparations_and_precautions.${index}`}
                                placeholder="Enter preparation/precaution"
                                className="mainInput"
                              />
                              {values.preparations_and_precautions.length >
                                1 && (
                                <button
                                  type="button"
                                  className="btn btn-danger"
                                  onClick={() => {
                                    const newPreparations = [
                                      ...values.preparations_and_precautions,
                                    ];
                                    newPreparations.splice(index, 1);
                                    setFieldValue(
                                      "preparations_and_precautions",
                                      newPreparations
                                    );
                                  }}
                                >
                                  <FontAwesomeIcon icon={faTrash} />
                                </button>
                              )}
                            </div>
                          )
                        )}
                        <button
                          type="button"
                          className="transparent-btn primaryColor"
                          onClick={() => {
                            setFieldValue("preparations_and_precautions", [
                              ...values.preparations_and_precautions,
                              "",
                            ]);
                          }}
                        >
                          <FontAwesomeIcon icon={faPlus} /> Add
                          Preparation/Precaution
                        </button>
                      </div>

                      <div className="col-12 mt-3">
                        <FormikField
                          name="who_should_consider_this_service"
                          label="Who should consider this service*"
                          labelClass="mainLabel"
                          placeholder="List should consider this service"
                          className="mainInput"
                          as="textarea"
                          rows={4}
                        />
                      </div>
                    </>
                  )}

                  {type === "lab" && (
                    <>
                      <div className="col-12 mt-3">
                        <FormikField
                          name="about"
                          label="Service Details*"
                          labelClass="mainLabel"
                          placeholder="Write Service Details"
                          className="mainInput"
                          as="textarea"
                          rows={4}
                        />
                      </div>
                      <div className="col-12 mt-3">
                        <FormikField
                          name="parameters_included"
                          label="Parameters included*"
                          labelClass="mainLabel"
                          placeholder="List Parameters included"
                          className="mainInput"
                          as="textarea"
                          rows={4}
                        />
                      </div>
                      <div className="col-12 mt-3">
                        <FormikField
                          name="precautions"
                          label="Precautions*"
                          labelClass="mainLabel"
                          placeholder="List Precautions"
                          className="mainInput"
                          as="textarea"
                          rows={4}
                        />
                      </div>
                      <div className="col-12 mt-3">
                        <FormikField
                          name="fasting_requirments"
                          label="Fasting requirments*"
                          labelClass="mainLabel"
                          placeholder="List Fasting requirments"
                          className="mainInput"
                          as="textarea"
                          rows={4}
                        />
                      </div>
                      <div className="col-12 mt-3">
                        <FormikField
                          name="turnaround_time"
                          label="Turnaround time*"
                          labelClass="mainLabel"
                          placeholder="List Turnaround time"
                          className="mainInput"
                          as="textarea"
                          rows={4}
                        />
                      </div>
                      <div className="col-12 mt-3">
                        <FormikField
                          name="when_to_get_tested"
                          label="When to get tested*"
                          labelClass="mainLabel"
                          placeholder="List When to get tested"
                          className="mainInput"
                          as="textarea"
                          rows={4}
                        />
                      </div>
                    </>
                  )}

                  <div className="col-12 mt-3">
                    <FormikField
                      name="price"
                      label="Price*"
                      labelClass="mainLabel"
                      placeholder="Enter Price"
                      className="mainInput"
                      type="number"
                    />
                  </div>

                  <div className="col-12 mt-3">
                    <Select
                      label="Status*"
                      labelclass="mainLabel"
                      className="mainInput"
                      name="status"
                      value={values.status}
                      onChange={(e) =>
                        handleChange({
                          target: { name: "status", value: e },
                        })
                      }
                      children={[
                        { value: 1, text: "Active" },
                        { value: 0, text: "Inactive" },
                      ]}
                    />
                    {errors.status && touched.status ? (
                      <div className="errorText red-text">{errors.status}</div>
                    ) : null}
                  </div>

                  <div className="col-12 mt-4">
                    <ImageUpload
                      name="image"
                      customLabel="Upload Cover Image"
                      labelClass="mainLabel"
                      placeholder="Upload Cover Image"
                      className="mainInput"
                      setFieldValue={setFieldValue}
                      initialImage={service?.file?.file_url}
                      error={errors.image}
                    />
                  </div>

                  <div className="col-12 mt-4">
                    <ImageUpload
                      name="icon"
                      customLabel="Upload Icon"
                      labelClass="mainLabel"
                      placeholder="Upload Icon"
                      className="mainInput"
                      setFieldValue={setFieldValue}
                      initialImage={service?.icon?.file_url}
                      error={errors.icon}
                    />
                  </div>

                  {type === "home" && (
                    <div className="col-12 mt-4">
                      <h3 className="mainTitle">Edit Slot*</h3>
                      {daysOfWeek.map((day) => (
                        <div key={day} className="mt-3">
                          <div className="d-flex align-items-center justify-content-between gap-3">
                            <h4 className="mainLabel mb-0">{day}</h4>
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
                                (_, index) => {
                                  const slotErrors =
                                    errors.slots?.[day.toLowerCase()]?.times?.[
                                      index
                                    ] || {};
                                  return (
                                    <div
                                      key={index}
                                      className="d-flex justify-content-between align-items-center mt-2 gap-3 flex-wrap flex-md-nowrap"
                                    >
                                      <div className="d-flex gap-3 align-items-center flex-grow-1 flex-wrap flex-md-nowrap">
                                        <div className="flex-grow-1">
                                          <input
                                            type="time"
                                            className={`form-control ${
                                              slotErrors.start_time
                                                ? "is-invalid"
                                                : ""
                                            }`}
                                            style={{
                                              flex: "1",
                                              minWidth: "140px",
                                            }}
                                            value={
                                              values.slots[day.toLowerCase()]
                                                .times[index].start_time
                                            }
                                            onChange={(e) =>
                                              setFieldValue(
                                                `slots.${day.toLowerCase()}.times.${index}.start_time`,
                                                e.target.value
                                              )
                                            }
                                          />
                                          {slotErrors.start_time && (
                                            <div className="invalid-feedback">
                                              {slotErrors.start_time}
                                            </div>
                                          )}
                                        </div>

                                        <div className="flex-grow-1">
                                          <input
                                            type="time"
                                            className={`form-control ${
                                              slotErrors.end_time
                                                ? "is-invalid"
                                                : ""
                                            }`}
                                            style={{
                                              flex: "1",
                                              minWidth: "140px",
                                            }}
                                            value={
                                              values.slots[day.toLowerCase()]
                                                .times[index].end_time
                                            }
                                            onChange={(e) =>
                                              setFieldValue(
                                                `slots.${day.toLowerCase()}.times.${index}.end_time`,
                                                e.target.value
                                              )
                                            }
                                          />
                                          {slotErrors.end_time && (
                                            <div className="invalid-feedback">
                                              {slotErrors.end_time}
                                            </div>
                                          )}
                                        </div>
                                      </div>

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
                                          <div style={{ width: "40px" }}></div>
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
                                          <div style={{ width: "40px" }}></div>
                                        )}
                                      </div>
                                    </div>
                                  );
                                }
                              )}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="col-12 mt-4">
                    <CustomButton
                      variant="btnBlueBG"
                      className="px-5"
                      text="Update"
                      type="submit"
                      isPending={mutation.isPending}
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

export default withModal(EditService);
