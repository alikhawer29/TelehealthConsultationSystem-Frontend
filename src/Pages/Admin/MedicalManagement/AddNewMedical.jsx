import { useMutation, useQuery } from "@tanstack/react-query";
import { Form, Formik } from "formik";
import PhoneInput, { parsePhoneNumber } from "react-phone-number-input";
import "react-phone-number-input/style.css";
import BackButton from "../../../Components/BackButton";
import CustomButton from "../../../Components/CustomButton";
import FormikField from "../../../Components/FormikField";
import { Select } from "../../../Components/Select";
import { addMedicalSchema, professionalSchema } from "../../../Config/Validations";
import withModal from "../../../HOC/withModal";
import { addHealthCare } from "../../../Services/Admin/Healthcare";
import { showErrorToast } from "../../../Utils/helper";
import ImageUpload from "../../../Components/ImageUpload";
import {
  addMedical,
  patients,
  users,
} from "../../../Services/Admin/MedicalRecord";
import CustomInput from "../../../Components/CustomInput";

const AddNewMedical = ({ showModal }) => {
  const create = async (values, { resetForm }) => {
    let finalData = {
      ...values,
      file: values.file || null, // handle file
      // file_name: values.file.name || null, // handle file
    };
    mutation.mutate(finalData);
  };

  const mutation = useMutation({
    mutationFn: (data) => addMedical(data),
    onSuccess: (response) => {
      showModal("Added Successfully", null, true, "/admin/medical-management");
    },
    onError: (error) => {
      // Handle error
      showErrorToast(error);
    },
  });

  const {
    data: patientsData,
    isLoading: isLoadingPatients,
    isError: isErrorPatients,
    error: errorPatients,
  } = useQuery({
    queryKey: ["patients"],
    queryFn: () => patients(), // ✅ call inside a function
    select: (data) =>
      data?.map((patient) => ({
        value: patient.id,
        text: patient.first_name + " " + patient.last_name,
      })) || [],
    refetchOnWindowFocus: false,
    retry: 1,
  });

  const {
    data: usersData,
    isLoading: isLoadingUsers,
    isError: isErrorUsers,
    error: errorUsers,
  } = useQuery({
    queryKey: ["users"],
    queryFn: () => users(), // ✅ call inside a function
    select: (data) =>
      data?.map((user) => ({
        value: user.id,
        text: user.first_name + " " + user.last_name,
      })) || [],
    refetchOnWindowFocus: false,
    retry: 1,
  });

  return (
    <div className="dashCard mb-4">
      <h2 className="mainTitle text-uppercase">
        <BackButton />
        Add New Medical
      </h2>
      <div className="statsCard mt-4">
        <Formik
          initialValues={{
            role: "admin",
            status: 1,
            type: "",
            file_name: "",
            file: "",
            patient_id: "",
            doctor_id: "",
          }}
          validationSchema={addMedicalSchema}
          onSubmit={create}
        >
          {({
            values,
            handleChange,
            handleBlur,
            touched,
            errors,
            setFieldValue,
            setFieldTouched,
          }) => (
            <Form>
              <div className="details-wrapper">
                <div className="row">
                  <div className="col-12 mt-4">
                    <ImageUpload
                      name="file"
                      customLabel="Upload File"
                      labelClass="mainLabel"
                      placeholder="Upload File"
                      className="mainInput"
                      setFieldValue={setFieldValue}
                      error={errors.file}
                    />
                  </div>

                  <div className="col-6 mt-4">
                    <Select
                      label="Select Patient"
                      labelclass="mainLabel"
                      className="mainInput"
                      name="patient_id"
                      value={values.patient_id}
                      onChange={(e) =>
                        handleChange({
                          target: { name: "patient_id", value: e },
                        })
                      }
                    >
                      {patientsData}
                    </Select>
                  </div>

                  <div className="col-6 mt-4">
                    <Select
                      label="Select Doctor/Nurse/Physician"
                      labelclass="mainLabel"
                      className="mainInput"
                      name="doctor_id"
                      value={values.doctor_id}
                      onChange={(e) =>
                        handleChange({
                          target: { name: "doctor_id", value: e },
                        })
                      }
                    >
                      {usersData}
                    </Select>
                  </div>

                  <div className="col-6 mt-4">
                    <FormikField
                      name="file_name"
                      label="File Name*"
                      labelClass="mainLabel"
                      placeholder="Enter File Name"
                      className="mainInput"
                    />
                  </div>

                  <div className="col-6 mt-4">
                    <Select
                      label="Type*"
                      labelclass="mainLabel"
                      className="mainInput"
                      required
                      name="type"
                      id="type"
                      value={values.type}
                      onChange={(e) =>
                        handleChange({
                          target: {
                            name: "type",
                            value: e,
                          },
                        })
                      }
                      onBlur={handleBlur}
                      error={touched.type && errors.type ? errors.type : null}
                      children={[
                        {
                          value: "",
                          text: "Select Type",
                        },
                        {
                          value: "prescription",
                          text: "Prescription",
                        },
                        {
                          value: "diagnostic_report",
                          text: "Diagnostic Report",
                        },
                        {
                          value: "doctor_note",
                          text: "Doctor Note",
                        },
                      ]}
                    />
                    {touched.type && errors.type ? (
                      <div className="text-danger">{errors.type}</div>
                    ) : null}
                  </div>

                  <div className="col-12 mt-4">
                    <CustomButton
                      variant="btnBlueBG"
                      className="px-5"
                      text="Add"
                      pendingText="Submitting..."
                      isPending={mutation.isPending}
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

export default withModal(AddNewMedical);
