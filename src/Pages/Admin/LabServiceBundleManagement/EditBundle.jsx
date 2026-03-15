import { useMutation, useQuery } from "@tanstack/react-query";
import { Form, Formik } from "formik";
import { useParams } from "react-router-dom";
import BackButton from "../../../Components/BackButton";
import CustomButton from "../../../Components/CustomButton";
import FormikField from "../../../Components/FormikField";
import ImageUpload from "../../../Components/ImageUpload";
import { Select as SelectComponent } from "../../../Components/Select";
import { bundleValidationSchema } from "../../../Config/Validations";
import withModal from "../../../HOC/withModal";
import { updateBundle, viewBundle } from "../../../Services/Admin/Bundle";

const EditBundle = ({ showModal }) => {
  const { id } = useParams();

  const update = async (values, { resetForm }) => {
    // let transformedServices = {};

    // values.services.forEach((service, index) => {
    //   transformedServices[`services[${index}]`] = service.value;
    // });

    let finalData = {
      ...values,
      file: values.image instanceof File ? values.image : null,
      icon: values.icon instanceof File ? values.icon : null,
    };

    // Check if image is a File object
    // if (values.image instanceof File) {
    //   finalData.file = values.image;
    // }
    // if (values.icon instanceof File) {
    //   finalData.icon = values.icon;
    // }

    mutation.mutate({ id, data: finalData });
  };

  const mutation = useMutation({
    mutationFn: ({ id, data }) => updateBundle(id, data),
    onSuccess: (response) => {
      showModal(
        "Bundle Updated Successfully",
        null,
        true,
        "/admin/lab-service-bundle-management"
      );
    },
    onError: (error) => {
      // Handle error
      showModal("Error updating bundle", error.message, false);
    },
  });

  // const {
  //   data: service,
  //   isLoading: isServiceLoading,
  //   isError: isServiceError,
  //   error: serviceError,
  // } = useQuery({
  //   queryKey: ["services"],
  //   queryFn: labServices,
  //   select: (data) => [
  //     ...(data?.map((service) => ({
  //       value: service.id,
  //       label: service.name,
  //     })) || []),
  //   ],
  //   refetchOnWindowFocus: false,
  //   retry: 1,
  // });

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

  if (isLoading) return "Loading...";
  if (isError) return `Error: ${error.message}`;

  return (
    <div className="dashCard mb-4">
      <h2 className="mainTitle text-uppercase">
        <BackButton />
        Edit Bundle
      </h2>
      <div className="statsCard mt-4">
        {Object.keys(bundleData).length > 0 && (
          <Formik
            initialValues={{
              bundle_name: bundleData.bundle_name || "",
              about: bundleData.about || "",
              parameters_included: bundleData.parameters_included || "",
              precautions: bundleData.precautions || "",
              fasting_requirments: bundleData.fasting_requirments || "",
              turnaround_time: bundleData.turnaround_time || "",
              when_to_get_tested: bundleData.when_to_get_tested || "",
              price: bundleData.price || "",
              status: bundleData.status,
              image: bundleData?.file?.file_url || null,
              icon: bundleData?.icon?.file_url || null,

              // services: bundleData.services
              //   ? bundleData.services.map((service) => ({
              //       label: service.name,
              //       value: service.id,
              //     }))
              //   : [],
            }}
            onSubmit={update}
            validationSchema={bundleValidationSchema}
          >
            {({ values, setFieldValue, handleChange, errors }) => (
              <Form>
                <div className="details-wrapper">
                  <div className="row">
                    <div className="col-12">
                      <FormikField
                        name="bundle_name"
                        label="Bundle Name*"
                        labelClass="mainLabel"
                        placeholder="Enter Bundle name"
                        className="mainInput"
                      />
                    </div>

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
                      <SelectComponent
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
                    </div>
                    {/* <div className="col-12 mt-3">
                      <label className="mainLabel">Select Services*</label>
                      <Select
                        isMulti
                        name="services"
                        options={service}
                        className="basic-multi-select"
                        classNamePrefix="select"
                        value={values.services}
                        onChange={(selectedOptions) => {
                          setFieldValue("services", selectedOptions);
                        }}
                        placeholder="Select services for this bundle"
                      />
                      {errors.services && (
                        <div className="errorText red-text">
                          {errors.services}
                        </div>
                      )}
                    </div> */}

                    <div className="col-12 mt-4">
                      <ImageUpload
                        name="image"
                        customLabel="Upload Cover Image"
                        labelClass="mainLabel"
                        placeholder="Upload Cover Image"
                        className="mainInput"
                        setFieldValue={setFieldValue}
                        initialImage={values.image}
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
                        initialImage={values?.icon}
                        error={errors.icon}
                      />
                    </div>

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
        )}
      </div>
    </div>
  );
};

export default withModal(EditBundle);
