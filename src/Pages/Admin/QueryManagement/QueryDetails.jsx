import { useQuery } from "@tanstack/react-query";
import { useParams } from "react-router-dom";
import BackButton from "../../../Components/BackButton";
import { viewFeedback } from "../../../Services/Admin/Feedback";
import { dateFormat, showErrorToast } from "../../../Utils/helper";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

const QueryDetails = () => {
  const { id } = useParams();
  const {
    data: queryData,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["queryDetails", id],
    queryFn: () => viewFeedback(id),
    refetchOnWindowFocus: false,
    retry: 1,
  });
  if (isError) showErrorToast(error);
  return (
    <div className="dashCard mb-4">
      <h2 className="mainTitle text-uppercase">
        <BackButton />
        Query Details
      </h2>
      <div className="statsCard mt-4">
        {isLoading ? (
          <>
            <Skeleton height={30} width={200} className="mb-2" />
            <Skeleton height={25} width={300} className="mb-2" />
            <Skeleton height={20} width={400} />
          </>
        ) : (
          <>
            <div className="details-wrapper">
              {[
                { label: "Full Name", value: queryData?.name },
                { label: "Email", value: queryData?.email },
                // { label: "Subject", value: queryData?.subject },
                { label: "Date", value: dateFormat(queryData?.created_at) },
                { label: "Message", value: queryData?.message },
              ].map(({ label, value }) => (
                <div className="row mb-3" key={label}>
                  <div className="col-12">
                    <h4 className="secondaryLabel">{label}</h4>
                  </div>
                  <div className="col-12">
                    <p className="secondaryText text-secondary">{value}</p>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default QueryDetails;
