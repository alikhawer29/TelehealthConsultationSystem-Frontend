import { useMutation, useQuery } from "@tanstack/react-query";
import { Form, Formik } from "formik";
import { useParams } from "react-router-dom";
import BackButton from "../../../Components/BackButton";
import CustomButton from "../../../Components/CustomButton";
import ImageUpload from "../../../Components/ImageUpload";
import { Select as SelectComponent } from "../../../Components/Select";
import {
  bannerValidationSchema,
} from "../../../Config/Validations";
import withModal from "../../../HOC/withModal";

import { updateBanner, viewBanner } from "../../../Services/Admin/Banner";

const EditBanner = ({ showModal }) => {
  const { id } = useParams();

  const update = async (values, { resetForm }) => {
    let finalData = {
      ...values,
    };

    // Check if image is a File object
    if (values.image instanceof File) {
      finalData.file = values.image;
    }

    mutation.mutate({ id, data: finalData });
  };

  const mutation = useMutation({
    mutationFn: ({ id, data }) => updateBanner(id, data),
    onSuccess: (response) => {
      showModal(
        "Banner Updated Successfully",
        null,
        true,
        "/admin/banner-management"
      );
    },
    onError: (error) => {
      // Handle error
      showModal("Error updating banner", error.message, false);
    },
  });

  // Fetch service details
  const {
    data: bannerData,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["bannerDetails", id],
    queryFn: () => viewBanner(id),
    refetchOnWindowFocus: false,
    retry: 1,
  });

  if (isLoading) return "Loading...";
  if (isError) return `Error: ${error.message}`;

  return (
    <div className="dashCard mb-4">
      <h2 className="mainTitle text-uppercase">
        <BackButton />
        Edit Banner
      </h2>
      <div className="statsCard mt-4">
        {Object.keys(bannerData).length > 0 && (
          <Formik
            initialValues={{
              status: bannerData.status,
              image: bannerData?.file?.file_url || null,
            }}
            onSubmit={update}
            validationSchema={bannerValidationSchema}
          >
            {({ values, setFieldValue, handleChange, errors }) => (
              <Form>
                <div className="details-wrapper">
                  <div className="row">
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

export default withModal(EditBanner);
