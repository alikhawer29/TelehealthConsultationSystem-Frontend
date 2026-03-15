import { useMutation, useQuery } from "@tanstack/react-query";
import { Form, Formik } from "formik";
import { useNavigate, useParams } from "react-router-dom";
import BackButton from "../../../Components/BackButton";
import CustomButton from "../../../Components/CustomButton";
import FormikField from "../../../Components/FormikField";
import ImageUpload from "../../../Components/ImageUpload";
import { specialitySchema } from "../../../Config/Validations";
import withModal from "../../../HOC/withModal";
import { updateSpeciality, viewSpeciality } from "../../../Services/Admin/Speciality";
import { showErrorToast } from "../../../Utils/helper";

const EditSpeciality = ({ showModal }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const update = async (values, { resetForm }) => {

    if (values.image instanceof File) {
      values.file = values.image;
    }
    mutation.mutate({ id, data: values });
  };

  const mutation = useMutation({
    mutationFn: ({ id, data }) => updateSpeciality(id, data),
    onSuccess: (response) => {
      showModal("Speciality Updated Successfully", null, true, '/admin/speciality-management');
    },
    onError: (error) => {
      // Handle error
      if (error) showErrorToast(error);

    },
  });

  // Fetch service details
  const {
    data: specialityData,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["specialityDetails", id],
    queryFn: () => viewSpeciality(id),
    refetchOnWindowFocus: false,
    retry: 1,
  });

  if (isLoading) return 'Loading...';
  if (isError) return `Error: ${error.message}`;

  return (
    <div className="dashCard mb-4">
      <h2 className="mainTitle text-uppercase">
        <BackButton />
        Edit Speciality
      </h2>
      <div className="statsCard mt-4">
        {Object.keys(specialityData).length > 0 && (
          <Formik
            initialValues={{
              title: specialityData.title, image: specialityData?.file?.file_url || null,
            }}
            validationSchema={specialitySchema}
            onSubmit={update}
          >
            {({ isSubmitting, setFieldValue, errors, values }) => (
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
                    initialImage={values.image}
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
                      text="Update"
                      pendingText="Submitting..."
                      isPending={isSubmitting}
                      type="submit"
                    />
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

export default withModal(EditSpeciality);
