import { faPlus, faTrashAlt } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useMutation, useQuery } from "@tanstack/react-query";
import { Form, Formik } from "formik";
import { useNavigate, useParams } from "react-router-dom";
import BackButton from "../../../Components/BackButton";
import CustomButton from "../../../Components/CustomButton";
import FormikField from "../../../Components/FormikField";
import { contactInformationSchema } from "../../../Config/Validations";
import withModal from "../../../HOC/withModal";
import { updateContent, viewContent } from "../../../Services/Admin/Content";
import { showErrorToast } from "../../../Utils/helper";
import PhoneInput from "react-phone-number-input";
import "react-phone-number-input/style.css";

const EditInformation = ({ showModal }) => {
  const navigate = useNavigate();
  const { id } = useParams();

  const update = async (values) => {
    mutation.mutate({ id, data: values });
  };

  // Fetch service details
  const {
    data: contentData,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["contentDetails", id],
    queryFn: () => viewContent(id),
    refetchOnWindowFocus: false,
    retry: 1,
  });

  const mutation = useMutation({
    mutationFn: ({ id, data }) => updateContent(id, data),
    onSuccess: (response) => {
      showModal(
        "Contact Information Updated Successfully",
        null,
        true,
        "/admin/contact-us-information-management"
      );
    },
    onError: (error) => {
      // Handle error
      if (error) showErrorToast(error);
    },
  });

  if (isError) showErrorToast(error);

  if (isLoading) return "Loading...";

  const handleAddField = (fieldName, values, setFieldValue) => {
    const currentValues = values[fieldName] || [];
    setFieldValue(fieldName, [...currentValues, ""]);
  };

  const handleRemoveField = (fieldName, index, values, setFieldValue) => {
    const currentValues = values[fieldName] || [];
    setFieldValue(
      fieldName,
      currentValues.filter((_, i) => i !== index)
    );
  };

  const handleAddSocialMedia = (values, setFieldValue) => {
    const currentLinks = values.social_media || [];
    setFieldValue("social_media", [...currentLinks, { name: "", url: "" }]);
  };

  const handleRemoveSocialMedia = (index, values, setFieldValue) => {
    const currentLinks = values.social_media || [];
    setFieldValue(
      "social_media",
      currentLinks.filter((_, i) => i !== index)
    );
  };

  return (
    <div className="dashCard mb-4">
      <h2 className="mainTitle text-uppercase">
        <BackButton />
        Edit Contact Information
      </h2>
      <div className="statsCard mt-4">
        {Object.keys(contentData).length > 0 && (
          <Formik
            initialValues={{
              whatsapp_numbers: Array.isArray(contentData?.whatsapp_numbers)
                ? contentData.whatsapp_numbers
                : [""],
              landline_numbers: Array.isArray(contentData?.landline_numbers)
                ? contentData.landline_numbers
                : [""],
              email: contentData?.email || "",
              website_link: contentData?.website_link || "",
              social_media: Array.isArray(contentData?.social_media)
                ? contentData.social_media.map((link) => ({
                    name: link?.name || "",
                    url: link?.url || "",
                  }))
                : [{ name: "", url: "" }],
            }}
            validationSchema={contactInformationSchema}
            onSubmit={update}
          >
            {({ isSubmitting, values, setFieldValue, touched, errors }) => (
              <Form>
                <div className="details-wrapper">
                  <div className="row">
                    <div className="col-12">
                      <label className="mainLabel">
                        Whatsapp Contact Numbers*
                      </label>
                      <div className="d-flex gap-2 mt-2">
                        <div className="flex-grow-1">
                          {values.whatsapp_numbers.map((number, index) => (
                            <div
                              className="d-flex mb-3 align-items-center gap-2"
                              key={index}
                            >
                              <div className="flex-grow-1">
                                <PhoneInput
                                  defaultCountry="AE"
                                  placeholder="Enter WhatsApp number"
                                  value={values.whatsapp_numbers[index]}
                                  onChange={(phone) => {
                                    if (typeof phone !== "undefined") {
                                      setFieldValue(
                                        `whatsapp_numbers.${index}`,
                                        phone
                                      );
                                    }
                                  }}
                                  onBlur={() =>
                                    setFieldTouched(
                                      `whatsapp_numbers.${index}`,
                                      true
                                    )
                                  }
                                  className="mainInput"
                                />
                                {touched.whatsapp_numbers &&
                                  touched.whatsapp_numbers[index] &&
                                  errors.whatsapp_numbers &&
                                  errors.whatsapp_numbers[index] && (
                                    <div className="error-text text-danger mt-1">
                                      {errors.whatsapp_numbers[index]}
                                    </div>
                                  )}
                              </div>
                              <div className="flex-shrink-0">
                                {values.whatsapp_numbers.length > 1 && (
                                  <button
                                    type="button"
                                    className="remove-btn"
                                    onClick={() =>
                                      handleRemoveField(
                                        "whatsapp_numbers",
                                        index,
                                        values,
                                        setFieldValue
                                      )
                                    }
                                  >
                                    <FontAwesomeIcon icon={faTrashAlt} />
                                  </button>
                                )}
                              </div>
                            </div>
                          ))}
                        </div>
                        <div className="flex-shrink-0 mb-3">
                          <button
                            type="button"
                            className="add-btn"
                            onClick={() =>
                              handleAddField(
                                "whatsapp_numbers",
                                values,
                                setFieldValue
                              )
                            }
                          >
                            <FontAwesomeIcon icon={faPlus} />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="row mt-4">
                    <div className="col-12">
                      <label className="mainLabel">Landline Numbers*</label>
                      <div className="d-flex gap-2 mt-2">
                        <div className="flex-grow-1">
                          {values.landline_numbers.map((number, index) => (
                            <div
                              key={index}
                              className="d-flex mb-3 align-items-center gap-2"
                            >
                              <div className="flex-grow-1">
                                <PhoneInput
                                  defaultCountry="AE"
                                  placeholder="Enter Landline number"
                                  value={values.landline_numbers[index]}
                                  onChange={(phone) => {
                                    if (typeof phone !== "undefined") {
                                      setFieldValue(
                                        `landline_numbers.${index}`,
                                        phone
                                      );
                                    }
                                  }}
                                  onBlur={() =>
                                    setFieldTouched(
                                      `landline_numbers.${index}`,
                                      true
                                    )
                                  }
                                  className="mainInput"
                                />

                                {touched.landline_numbers &&
                                  touched.landline_numbers[index] &&
                                  errors.landline_numbers &&
                                  errors.landline_numbers[index] && (
                                    <div className="error-text text-danger mt-1">
                                      {errors.landline_numbers[index]}
                                    </div>
                                  )}
                              </div>
                              <div className="flex-shrink-0">
                                {values.landline_numbers.length > 1 && (
                                  <button
                                    type="button"
                                    className="remove-btn"
                                    onClick={() =>
                                      handleRemoveField(
                                        "landline_numbers",
                                        index,
                                        values,
                                        setFieldValue
                                      )
                                    }
                                  >
                                    <FontAwesomeIcon icon={faTrashAlt} />
                                  </button>
                                )}
                              </div>
                            </div>
                          ))}
                        </div>
                        <div className="flex-shrink-0 mb-3">
                          <button
                            type="button"
                            className="add-btn"
                            onClick={() =>
                              handleAddField(
                                "landline_numbers",
                                values,
                                setFieldValue
                              )
                            }
                          >
                            <FontAwesomeIcon icon={faPlus} />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="row mt-3">
                    <div className="col-md-6">
                      <FormikField
                        name="email"
                        label="Email Address*"
                        labelClass="mainLabel"
                        placeholder="Enter Email Address"
                        className="mainInput"
                        type="email"
                      />
                    </div>
                    <div className="col-md-6">
                      <FormikField
                        name="website_link"
                        label="Website Link*"
                        labelClass="mainLabel"
                        placeholder="Enter Website Link"
                        className="mainInput"
                      />
                    </div>
                  </div>

                  <div className="row mt-4">
                    <div className="col-12">
                      <label className="mainLabel">Social Media Accounts</label>
                      <div className="d-flex gap-2 mt-2">
                        <div className="flex-grow-1">
                          {values.social_media.map((link, index) => (
                            <div
                              key={index}
                              className="d-flex flex-md-nowrap flex-wrap mb-3 align-items-center gap-2"
                            >
                              <div className="flex-grow-1">
                                <FormikField
                                  name={`social_media.${index}.name`}
                                  placeholder="Enter Social Site Name"
                                  className="mainInput"
                                  noMargin
                                />
                              </div>
                              <div className="flex-grow-1">
                                <FormikField
                                  name={`social_media.${index}.url`}
                                  placeholder="Enter Account Link"
                                  className="mainInput"
                                  noMargin
                                />
                              </div>
                              <div className="flex-shrink-0">
                                {values.social_media.length > 1 && (
                                  <button
                                    type="button"
                                    className="remove-btn"
                                    onClick={() =>
                                      handleRemoveSocialMedia(
                                        index,
                                        values,
                                        setFieldValue
                                      )
                                    }
                                  >
                                    <FontAwesomeIcon icon={faTrashAlt} />
                                  </button>
                                )}
                              </div>
                            </div>
                          ))}
                        </div>
                        <div className="flex-shrink-0 mb-3">
                          <button
                            type="button"
                            className="add-btn"
                            onClick={() =>
                              handleAddSocialMedia(values, setFieldValue)
                            }
                          >
                            <FontAwesomeIcon icon={faPlus} />
                          </button>
                        </div>
                      </div>
                    </div>

                    <div className="row mt-4">
                      <div className="col-md-12">
                        <CustomButton
                          variant="btnBlueBG"
                          className="px-5"
                          text="Update"
                          isPending={mutation.isPending}
                          type="submit"
                        />
                      </div>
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

export default withModal(EditInformation);
