import { useMutation } from "@tanstack/react-query";
import { Form, Formik } from "formik";
import BackButton from "../../../Components/BackButton";
import CustomButton from "../../../Components/CustomButton";
import ImageUpload from "../../../Components/ImageUpload";
import { Select as SelectComponent } from "../../../Components/Select";
import { bannerValidationSchema } from "../../../Config/Validations";
import withModal from "../../../HOC/withModal";
import { addBanner } from "../../../Services/Admin/Banner";

const AddBanners = ({ showModal }) => {
  const create = async (values, { resetForm }) => {
    let finalData = {
      file: values.image,
      ...values,
    };

    mutation.mutate(finalData);
  };

  const mutation = useMutation({
    mutationFn: (data) => addBanner(data),
    onSuccess: (response) => {
      showModal(
        "Banner Added Successfully",
        null,
        true,
        "/admin/banner-management"
      );
    },
    onError: (error) => {
      // Handle error
      showModal("Error adding banner", error.message, false);
    },
  });

  return (
    <div className="dashCard mb-4">
      <h2 className="mainTitle text-uppercase">
        <BackButton />
        Add Banner
      </h2>
      <div className="statsCard mt-4">
        <Formik
          initialValues={{
            status: 1,
            image: null,
          }}
          onSubmit={create}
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
                      error={errors.image}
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
export default withModal(AddBanners);
