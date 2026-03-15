import { useMutation, useQuery } from "@tanstack/react-query";
import { Form, Formik } from "formik";
import BackButton from "../../../Components/BackButton";
import CustomButton from "../../../Components/CustomButton";
import FormikField from "../../../Components/FormikField";
import ImageUpload from "../../../Components/ImageUpload";
import { Select as SelectComponent } from "../../../Components/Select";
import { bundleValidationSchema } from "../../../Config/Validations";
import withModal from "../../../HOC/withModal";
import { addBundle } from "../../../Services/Admin/Bundle";

const AddBundle = ({ showModal }) => {
  const create = async (values, { resetForm }) => {
    // let transformedServices = {};

    // values.services.forEach((service, index) => {
    //   transformedServices[`services[${index}]`] = service.value;
    // });

    let finalData = {
      file: values.image,
      icon: values.icon,
      ...values,
      // ...transformedServices, // Merging transformed services
    };

    mutation.mutate(finalData);
  };

  const mutation = useMutation({
    mutationFn: (data) => addBundle(data),
    onSuccess: (response) => {
      showModal(
        "Bundle Added Successfully",
        null,
        true,
        "/admin/lab-service-bundle-management"
      );
    },
    onError: (error) => {
      // Handle error
      showModal("Error adding bundle", error.message, false);
    },
  });

  //All Lab Services
  // const {
  //   data: service,
  //   isLoading,
  //   isError,
  //   error,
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

  return (
    <div className="dashCard mb-4">
      <h2 className="mainTitle text-uppercase">
        <BackButton />
        Add Service Bundle
      </h2>
      <div className="statsCard mt-4">
        <Formik
          initialValues={{
            bundle_name: "",
            about: "",
            parameters_included: "",
            precautions: "",
            fasting_requirments: "",
            turnaround_time: "",
            when_to_get_tested: "",
            price: "",
            status: 1,
            image: null,
            icon: null,
            // services: [],
          }}
          onSubmit={create}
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
                      error={errors.icon}
                    />
                  </div>

                  <div className="col-12 mt-4">
                    <CustomButton
                      variant="btnBlueBG"
                      className="px-5"
                      text="Add"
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

export default withModal(AddBundle);
