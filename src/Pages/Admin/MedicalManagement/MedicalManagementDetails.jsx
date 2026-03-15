import { useQuery, useMutation } from "@tanstack/react-query";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import {
  useLocation,
  useNavigate,
  useParams,
  useSearchParams,
} from "react-router-dom";
import BackButton from "../../../Components/BackButton";
import CustomButton from "../../../Components/CustomButton";
import {
  viewMedicalRecord,
  deleteMedicalRecord,
} from "../../../Services/Admin/MedicalRecord";
import {
  dateFormat,
  showErrorToast,
  showSuccessToast,
} from "../../../Utils/helper";
import withModal from "../../../HOC/withModal";

const MedicalManagementDetails = ({ showModal }) => {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const type = searchParams.get("type");
  const navigate = useNavigate();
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

  // Fetch medical record details
  const {
    data: recordData,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["MedicalManagementDetails", id],
    queryFn: () => viewMedicalRecord(id),
    refetchOnWindowFocus: false,
    retry: 1,
  });

  if (isError) showErrorToast(error);

  // Delete mutation
  const { mutate: handleDelete, isLoading: isDeleting } = useMutation({
    mutationFn: () => deleteMedicalRecord(id),
    onSuccess: () => {
      showSuccessToast("Medical record deleted successfully.");
      navigate("/admin/medical-management");
    },
    onError: (err) => {
      showErrorToast(err);
    },
  });

  const confirmDelete = () => {
    showModal(`Are you sure you want to delete this medical record?`, () =>
      handleDelete()
    );
  };

  const handleBack = () => {
    navigate("/admin/medical-management");
  };

  const typeLabels = {
    prescription: "Prescription",
    diagnostic_report: "Diagnostic Report",
    doctor_note: "Doctor’s Note",
  };

  const handleDownload = async (fileUrl, fileName) => {
    try {
      const response = await fetch(fileUrl);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.style.display = "none";
      a.href = url;
      a.download = fileName || fileUrl.split("/").pop();
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
    } catch (error) {
      console.error("Download failed:", error);
    }
  };

  const handleDownloadImage = async (fileUrl) => {
    try {
      const response = await fetch(fileUrl, { mode: "cors" });
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);

      const a = document.createElement("a");
      a.href = url;
      a.download = recordData.file.name || "download.jpg"; // ✅ force filename
      document.body.appendChild(a);
      a.click();
      a.remove();

      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Download failed:", error);
    }
  };

  return (
    <>
      <div className="dashCard mb-4">
        <div className="d-flex gap-3 flex-wrap-reverse justify-content-between mb-3">
          <div className="flex-grow-1">
            <h2 className="mainTitle mb-0">
              <BackButton onClick={handleBack} />
              Medical Management Details
            </h2>
          </div>
          {!isLoading && (
            <div>
              <CustomButton
                text={isDeleting ? "Deleting..." : "Delete Record"}
                className="btn btn-danger"
                onClick={confirmDelete}
                disabled={isDeleting}
              />
            </div>
          )}
        </div>

        <div className="mt-4">
          {isLoading ? (
            <>
              <Skeleton height={30} width={200} className="mb-2" />
              <Skeleton height={25} width={300} className="mb-2" />
              <Skeleton height={20} width={400} />
            </>
          ) : (
            <>
              {recordData && (
                <div className="dashCardMain p-4">
                  <div className="row mb-3 capitalize">
                    <div className="col-md-6">
                      <h5 className="mb-1">File Name:</h5>
                      <p>{recordData?.file_name}</p>
                    </div>

                    <h5 className="mb-1">Uploaded By:</h5>
                    <p>
                      {recordData?.role === "admin"
                        ? "Admin"
                        : `${recordData?.creator?.first_name ?? ""} ${
                            recordData?.creator?.last_name ?? ""
                          }` || ""}
                    </p>

                    {recordData?.role === "admin" && (
                      <>
                        <h5 className="mb-1">Behalf Of:</h5>
                        <p>
                          {recordData?.doctor?.first_name ?? ""}{" "}
                          {recordData?.doctor?.last_name ?? ""} (
                          {recordData?.doctor?.role ?? ""})
                        </p>
                      </>
                    )}

                    <h5 className="mb-1">Patient Name:</h5>
                    <p>
                      {recordData?.patient?.first_name || ""}{" "}
                      {recordData?.patient?.last_name || ""}
                    </p>

                    <h5 className="mb-1">Type:</h5>
                    <p>{typeLabels[recordData?.type]}</p>
                    <h5 className="mb-1">Created Date:</h5>
                    <p>{dateFormat(recordData?.created_at)}</p>
                  </div>

                  {/* File Preview */}
                  {recordData?.file && (
                    <div className="mt-3">
                      <h5 className="mb-2">Attached File:</h5>
                      {recordData.file.name?.endsWith(".mp4") ? (
                        <video
                          src={recordData.file.file_url}
                          controls
                          width="100%"
                          style={{ borderRadius: "8px" }}
                        />
                      ) : recordData.file.name?.match(/\.(jpg|jpeg|png)$/i) ? (
                        <div>
                          <img
                            src={recordData.file.file_url}
                            alt={recordData.file.name}
                            className="img-fluid rounded"
                            style={{ height: "50%", width: "50%" }}
                          />
                          <br></br>

                          <button
                            onClick={handleDownloadImage}
                            className="btn btn-primary mt-2"
                          >
                            Download Image
                          </button>
                        </div>
                      ) : (
                        <button
                          className="btn btn-primary"
                          onClick={() =>
                            handleDownload(
                              recordData.file.file_url,
                              recordData.file.name
                            )
                          }
                        >
                          Download File
                        </button>
                      )}
                    </div>
                  )}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </>
  );
};

export default withModal(MedicalManagementDetails);
