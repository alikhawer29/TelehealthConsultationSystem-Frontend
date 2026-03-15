import { useMutation, useQuery } from "@tanstack/react-query";
import { useNavigate, useParams } from "react-router-dom";
import BackButton from "../../../Components/BackButton";
import CustomButton from "../../../Components/CustomButton";
import withModal from "../../../HOC/withModal";
import { deleteContent, viewContent } from "../../../Services/Admin/Content";
import { showErrorToast } from "../../../Utils/helper";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

const InformationDetails = ({ showModal }) => {
  const { id } = useParams();
  const navigate = useNavigate();

  // Fetch service details
  const {
    data: contentData,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["contentDetails", id],
    queryFn: () => viewContent(id),
    refetchOnWindowFocus: false,
    retry: 1,
  });

  const confirmStatusChange = () => {
    showModal(
      `Are you sure you want to delete this information?`,
      () => mutation.mutateAsync(id)
    );
  };

  // Status change mutation
  const mutation = useMutation({
    mutationFn: deleteContent,
    onSuccess: () => {
      showModal(
        `Information deleted successfully`, //heading
        null,
        true,
        '/admin/contact-us-information-management'
      );
    },
    onError: (error) => {
      showErrorToast(error);
    },
  });

  if (isError) {
    showErrorToast(error);
  }
  return (
    <div className="dashCard mb-4">
      <h2 className="mainTitle">
        <BackButton />
        Contact Us Information Details
      </h2>
      <div className="d-flex flex-lg-no-wrap flex-wrap-reverse gap-3">
        <div className="flex-grow-1">
          {isLoading ? (
            <>
              <Skeleton height={30} width={200} className="mb-2" />
              <Skeleton height={25} width={300} className="mb-2" />
              <Skeleton height={20} width={400} />
            </>
          ) : (
            <>

              <div className="statsCard mt-4">
                <div className="row mb-3">
                  <div className="col-12">
                    <label htmlFor="" className="secondaryLabel">Whatsapp Contact Number</label>
                    {contentData?.whatsapp_numbers?.map((item, index) => (
                      <p key={index}>{item}</p>
                    ))}
                  </div>
                </div>
                <div className="row mb-3">
                  <div className="col-12">
                    <label htmlFor="" className="secondaryLabel">Landline Contact Number</label>
                    {contentData?.landline_numbers?.map((item, index) => (
                      <p key={index}>{item}</p>
                    ))}
                  </div>
                </div>
                <div className="row mb-3">
                  <div className="col-12">
                    <label htmlFor="" className="secondaryLabel">Email</label>
                    <p>{contentData?.email}</p>
                  </div>
                </div>
                <div className="row mb-3">
                  <div className="col-12">
                    <label htmlFor="" className="secondaryLabel d-block mb-0">Website Link</label>
                    <a href={contentData?.website_link} target="_blank" className="primaryColor" rel="noopener noreferrer">{contentData?.website_link}</a>
                  </div>
                </div>
                <div className="row mb-3">
                  <div className="col-12">
                    <label htmlFor="" className="secondaryLabel">Social Media Links</label>
                    {contentData?.social_media?.map((item, index) => (
                      <div className="d-flex align-items-center gap-2" key={index}>
                        <p className="mb-0 text-capitalize semi-bold">{item?.name}:</p>
                        <a href={item?.url} target="_blank" className="primaryColor" rel="noopener noreferrer">{item?.url}</a>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="mt-4 d-flex align-items-center gap-3">
                  {contentData?.is_editable && (
                    <CustomButton text="Edit Information" onClick={() => navigate(`/admin/contact-us-information-management/edit/${id}`)} />
                  )}
                  <CustomButton text="Delete Information" onClick={confirmStatusChange} />
                </div>
              </div>
            </>)}
        </div>
      </div>
    </div>
  );
};

export default withModal(InformationDetails);
