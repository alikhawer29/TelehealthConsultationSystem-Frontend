import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import { useNavigate, useParams } from "react-router-dom";
import BackButton from "../../../Components/BackButton";
import CustomButton from "../../../Components/CustomButton";
import withModal from "../../../HOC/withModal";
import { dateFormat, showErrorToast } from "../../../Utils/helper";
import {
  deleteAboutUs,
  viewAboutUs,
  updateStatus,
} from "../../../Services/Admin/Page";
import ImageUpload from "../../../Components/ImageUpload";

const AboutUsDetails = ({ showModal }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  // Fetch about us details
  const {
    data: aboutUsData,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["aboutUsDetails", id],
    queryFn: () => viewAboutUs(id),
    refetchOnWindowFocus: false,
    retry: 1,
  });

  const confirmStatusChange = () => {
    showModal(
      `Are you sure you want to ${
        aboutUsData?.status == 1 ? "Inactivate" : "Activate"
      } this About Us page?`,
      () => mutation.mutateAsync(id)
    );
  };

  // Status change mutation
  const mutation = useMutation({
    mutationFn: updateStatus,
    onSuccess: (response) => {
      queryClient.invalidateQueries(["aboutUsDetails", id]);
      showModal(
        `About Us page ${
          response?.detail?.status == 1 ? "activated" : "inactivated"
        } successfully`,
        null,
        true
      );
    },
    onError: (error) => {
      showErrorToast(error);
    },
  });

  const confirmDelete = () => {
    showModal(`Are you sure you want to delete this About Us page?`, () =>
      deleteMutation.mutateAsync(id)
    );
  };

  // Delete mutation
  const deleteMutation = useMutation({
    mutationFn: deleteAboutUs,
    onSuccess: (response) => {
      queryClient.invalidateQueries(["aboutUsDetails", id]);
      showModal(
        `About Us page deleted successfully`,
        null,
        true,
        "/admin/about-us-management"
      );
    },
    onError: (error) => {
      showErrorToast(error);
    },
  });

  if (isError) showErrorToast(error);

  return (
    <>
      <div className="dashCard mb-4">
        <div className="d-flex gap-3 flex-wrap-reverse justify-content-between mb-3">
          <div className="flex-grow-1">
            <h2 className="mainTitle mb-0">
              <BackButton />
              About Us Details
            </h2>
          </div>
        </div>
        <div className="mt-4">
          {isLoading ? (
            <>
              <Skeleton height={30} width={200} className="mb-2" />
              <Skeleton height={25} width={300} className="mb-2" />
              <Skeleton height={20} width={400} className="mb-2" />
              <Skeleton height={100} count={3} className="mb-2" />
            </>
          ) : (
            <>
              <div className="row">
                <div className="col-12">
                  <div className="detail-item mb-3">
                    <img
                      src={aboutUsData?.file?.file_url}
                      alt="About Us"
                      style={{ maxWidth: "50%", height: "auto" }}
                    />
                  </div>
                </div>

                <div className="col-12">
                  <div className="detail-item mb-3">
                    <label className="semi-bold text-muted">Description</label>
                    <div
                      className="mb-0"
                      dangerouslySetInnerHTML={{
                        __html:
                          aboutUsData?.description ||
                          "No description available",
                      }}
                    />
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="detail-item mb-3">
                    <label className="semi-bold text-muted">Created At</label>
                    <p className="mb-0">
                      {dateFormat(aboutUsData?.created_at) || "N/A"}
                    </p>
                  </div>
                </div>
              </div>

              <div className="d-flex align-items-center gap-3 flex-wrap mt-4">
                <CustomButton
                  text="Edit"
                  onClick={() =>
                    navigate(`/admin/about-us-management/edit/${id}`)
                  }
                />
              </div>
            </>
          )}
        </div>
      </div>
    </>
  );
};

export default withModal(AboutUsDetails);
