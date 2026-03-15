import { useMutation } from "@tanstack/react-query";
import { Form, Formik } from "formik";
import BackButton from "../../../Components/BackButton";
import CustomButton from "../../../Components/CustomButton";
import FormikField from "../../../Components/FormikField";
import ImageUpload from "../../../Components/ImageUpload";
import { specialitySchema } from "../../../Config/Validations";
import withModal from "../../../HOC/withModal";
import { addSpeciality } from "../../../Services/Admin/Speciality";
import { showErrorToast } from "../../../Utils/helper";

const AddSpeciality = ({ showModal }) => {
  const create = async (values, { resetForm }) => {
    let finalData = {
      file: values.image,
      ...values,
    };
    mutation.mutate(finalData);

  };

  const mutation = useMutation({
    mutationFn: (data) => addSpeciality(data),
    onSuccess: (response) => {
      showModal("Speciality Added Successfully", null, true, '/admin/speciality-management');
    },
    onError: (error) => {
      // Handle error
      if (error) showErrorToast(error);
    },
  });

  return (
    <div className="dashCard mb-4">
      <h2 className="mainTitle text-uppercase">
        <BackButton />
        Add New Speciality
      </h2>
      <div className="statsCard mt-4">
        <Formik
          initialValues={{ title: "" }}
          validationSchema={specialitySchema}
          onSubmit={create}
        >
          {({ isSubmitting, fieldValues, setFieldValue, errors }) => (
            <Form>
              <div className="details-wrapper">
                <div className="row">
                  <FormikField
                    span
                    name="title"
                    label="Title"
                    labelClass="mainLabel"
                    placeholder="Enter Title"
                    className="mainInput"
                  />
                </div>
              </div>
              <div className="details-wrapper">
                <ImageUpload
                  name="image"
                  label="Image"
                  labelClass="mainLabel"
                  placeholder="Upload Image"
                  className="mainInput"
                  setFieldValue={setFieldValue}
                  error={errors.image}
                />
              </div>
              <div className="row mt-4">
                <div className="col-md-12">
                  <CustomButton
                    variant="btnBlueBG"
                    className="px-5"
                    text="Add"
                    isPending={mutation.isPending}
                    type="submit"
                  />
                </div>
              </div>
            </Form>
          )}
        </Formik>

      </div>
    </div>
  );
};

export default withModal(AddSpeciality);
