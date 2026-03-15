import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import { useNavigate, useParams } from "react-router-dom";
import BackButton from "../../../Components/BackButton";
import CustomButton from "../../../Components/CustomButton";
import withModal from "../../../HOC/withModal";
import { showErrorToast } from "../../../Utils/helper";
import {
  deleteBanner,
  viewBanner,
  updateStatus,
} from "../../../Services/Admin/Banner";

const BannerDetails = ({ showModal }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  // Fetch service details
  const {
    data: bundleData,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["bannerDetails", id],
    queryFn: () => viewBanner(id),
    refetchOnWindowFocus: false,
    retry: 1,
  });

  const confirmStatusChange = () => {
    showModal(
      `Are you sure you want to ${
        bundleData?.status == 1 ? "Inactivate" : "Activate"
      } this Banner?`,
      () => mutation.mutateAsync(id)
    );
  };

  // Status change mutation
  const mutation = useMutation({
    mutationFn: updateStatus,
    onSuccess: (response) => {
      queryClient.invalidateQueries(["bannerDetails", id]);
      showModal(
        `Banner ${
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
    showModal(`Are you sure you want to delete this Banner?`, () =>
      deleteMutation.mutateAsync(id)
    );
  };

  // Status change mutation
  const deleteMutation = useMutation({
    mutationFn: deleteBanner,
    onSuccess: (response) => {
      queryClient.invalidateQueries(["bannerDetails", id]);
      showModal(
        `Banner deleted successfully`,
        null,
        true,
        "/admin/banner-management"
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
              Banner Details
            </h2>
          </div>
          <div className="flex-shrink-0 user-details-card text-end">
            <div className="d-flex align-items-center justify-content-end gap-2">
              <label className="semi-bold">Status</label>
              <span
                className={`semi-bold ${
                  bundleData?.status === 0 ? "redColor" : "greenColor"
                }`}
              >
                {bundleData?.status == 1 ? "Active" : "Inactive"}
              </span>
            </div>
            <CustomButton
              onClick={confirmStatusChange}
              text={
                bundleData?.status == 1 ? "Mark As In Active" : "Mark As Active"
              }
              className="mt-3"
            />
          </div>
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
              <div className="mb-4">
                <img
                  src={bundleData?.file?.file_url}
                  alt="Service"
                  style={{ maxWidth: 400, width: "100%" }}
                />
                <div className="d-flex align-items-center gap-3 flex-wrap mt-4">
                  <CustomButton
                    text="Edit"
                    onClick={() =>
                      navigate(`/admin/banner-management/edit/${id}`)
                    }
                  />
                  <CustomButton text="Delete" onClick={confirmDelete} />
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </>
  );
};

export default withModal(BannerDetails);
