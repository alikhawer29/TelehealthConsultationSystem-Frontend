import { useMutation, useQuery } from "@tanstack/react-query";
import { Form, Formik } from "formik";
import BackButton from "../../../Components/BackButton";
import CustomButton from "../../../Components/CustomButton";
import ImageUpload from "../../../Components/ImageUpload";
import { aboutUsValidationSchema } from "../../../Config/Validations";
import withModal from "../../../HOC/withModal";
import {
  addAboutUs,
  updateAboutUs,
  viewAboutUs,
} from "../../../Services/Admin/Page";
import { useParams } from "react-router-dom";
import TextEditor from "../../../Components/TextEditor";
import { showErrorToast } from "../../../Utils/helper";
import { useEffect } from "react";

const AddEditAboutUs = ({ showModal }) => {
  const { id } = useParams();
  const isEdit = Boolean(id);

  // Fetch about us details for edit mode
  const { data: aboutUsData } = useQuery({
    queryKey: ["aboutUsDetails", id],
    queryFn: () => viewAboutUs(id),
    refetchOnWindowFocus: false,
    retry: 1,
    enabled: isEdit,
  });

  const create = async (values) => {
    try {
      if (values.banner_image && values.banner_image instanceof File) {
        values.file = values.banner_image;
      }

      mutation.mutate(values);
    } catch (error) {
      showErrorToast(error);
    }
  };

  const update = async (values) => {
    try {
      // Append banner image if exists
      if (values.banner_image && values.banner_image instanceof File) {
        values.file = values.banner_image;
      }
      mutation.mutate(values);
    } catch (error) {
      showErrorToast(error);
    }
  };

  const mutation = useMutation({
    mutationFn: (data) => (isEdit ? updateAboutUs(id, data) : addAboutUs(data)),
    onSuccess: () => {
      showModal(
        `About Us page ${isEdit ? "updated" : "added"} successfully`,
        null,
        true,
        "/admin/about-us-management"
      );
    },
    onError: (error) => {
      showModal(
        `Error ${isEdit ? "updating" : "adding"} about us page`,
        error.message,
        false
      );
    },
  });

  // Set initial values when data is loaded in edit mode
  useEffect(() => {
    if (isEdit && aboutUsData) {
      // You might want to use Formik's setValues here if using a form library
    }
  }, [isEdit, aboutUsData]);

  return (
    <div className="dashCard mb-4">
      <h2 className="mainTitle text-uppercase">
        <BackButton />
        {isEdit ? "Edit" : "Add"} About Us
      </h2>
      <div className="statsCard mt-4">
        <Formik
          initialValues={{
            name: "About Us",
            title: "About Us",
            slug: "about-us",
            description: aboutUsData?.description || "",
            status: 1,
            banner_image: aboutUsData?.file?.file_url || null,
          }}
          onSubmit={isEdit ? update : create}
          validationSchema={aboutUsValidationSchema}
          enableReinitialize={true}
        >
          {({ values, setFieldValue, errors, touched }) => (
            <Form>
              <div className="details-wrapper">
                <div className="row">
                  <div className="col-12 mb-4 mt-4">
                    <ImageUpload
                      name="banner_image"
                      customLabel="Upload Banner Image"
                      setFieldValue={setFieldValue}
                      error={errors.banner_image}
                      initialImage={
                        values.banner_image &&
                        typeof values.banner_image === "string"
                          ? values.banner_image
                          : null
                      }
                    />
                  </div>

                  <div className="col-12 mb-5 mt-4">
                    <label className="mainLabel">Description*</label>
                    <TextEditor
                      value={values.description}
                      onChange={(content) =>
                        setFieldValue("description", content)
                      }
                      error={errors.description}
                    />
                    {errors.description && touched.description && (
                      <div className="errorText">{errors.description}</div>
                    )}
                  </div>

                  <div className="col-12 mt-4">
                    <CustomButton
                      variant="btnBlueBG"
                      className="px-5"
                      text={isEdit ? "Update" : "Add"}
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

export default withModal(AddEditAboutUs);
