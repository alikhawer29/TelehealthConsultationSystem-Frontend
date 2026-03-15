import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useNavigate, useParams } from "react-router-dom";
import BackButton from "../../../Components/BackButton";
import CustomButton from "../../../Components/CustomButton";
import withModal from "../../../HOC/withModal";
import {
  updateStatus,
  viewSpeciality,
} from "../../../Services/Admin/Speciality";
import { showErrorToast } from "../../../Utils/helper";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import "./style.css";

const SpecialityDetails = ({ showModal }) => {
  const { id } = useParams();
  const queryClient = useQueryClient();
  const navigate = useNavigate();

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

  const confirmStatusChange = () => {
    showModal(
      `Are you sure you want to ${
        specialityData?.status == 1 ? "Inactivate" : "Activate"
      } this Speciality?`,
      () => mutation.mutateAsync(id)
    );
  };

  // Status change mutation
  const mutation = useMutation({
    mutationFn: updateStatus,
    onSuccess: (response) => {
      queryClient.invalidateQueries(["specialityDetails", id]);
      showModal(
        `Speciality ${
          response?.detail?.status == 1 ? "activated" : "inactivated"
        } successfully`,
        null,
        true
      );
    },
  });

  if (isError) {
    showErrorToast(error);
  }

  return (
    <div className="dashCard mb-4">
      <h2 className="mainTitle text-uppercase">
        <BackButton />
        Speciality Details
      </h2>
      <div className="speciality-details-container d-flex flex-md-nowrap flex-wrap-reverse gap-3 justify-content-between">
        {isLoading ? (
          <>
            <Skeleton height={30} width={200} className="mb-2" />
            <Skeleton height={25} width={300} className="mb-2" />
            <Skeleton height={20} width={400} />
          </>
        ) : (
          <>
            <div className="speciality-details-content flex-grow-1 ">
              <div className="statsCard ">
                {[
                  { label: "Speciality Name", value: specialityData?.title },
                  { label: "Image", value: specialityData?.file?.file_url },
                ].map(({ label, value }) => (
                  <div className="row mb-3" key={label}>
                    {label !== "Image" && (
                      <div className="col-12">
                        <h4 className="secondaryLabel">{label}</h4>
                      </div>
                    )}

                    <div className="col-12">
                      {label === "Image" ? (
                        <img
                          src={value}
                          alt="Speciality"
                          className="speciality-image img-fluid"
                        />
                      ) : (
                        <p className="secondaryText text-secondary">{value}</p>
                      )}
                    </div>
                  </div>
                ))}

                <div className="mt-4 d-flex flex-wrap gap-3">
                  <CustomButton
                    text="Edit Speciality"
                    onClick={() =>
                      navigate(`/admin/speciality-management/edit/${id}`)
                    }
                  />
                </div>
              </div>
            </div>
            <div className="speciality-details-sidebar flex-shrink-0 mb-md-0 mb-3">
              <div className="d-flex align-items-center justify-content-md-end justify-content-start gap-2">
                <label className="semi-bold">Status</label>
                <span
                  className={`semi-bold ${
                    specialityData?.status === 0 ? "redColor" : "greenColor"
                  }`}
                >
                  {specialityData?.status_detail}
                </span>
              </div>
              <CustomButton
                onClick={confirmStatusChange}
                text={
                  specialityData?.status_detail === "Active"
                    ? "Mark As In Active"
                    : "Mark As Active"
                }
                className="mt-3"
              />
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default withModal(SpecialityDetails);
