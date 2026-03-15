import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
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
import SlotCard from "../../../Components/SlotCard";
import { deleteSlot, viewSlot } from "../../../Services/Admin/Slot";
import { dateFormat, showErrorToast } from "../../../Utils/helper";
import withModal from "../../../HOC/withModal";

const SlotDetails = ({ showModal }) => {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const type = searchParams.get("type");
  const navigate = useNavigate();
  const location = useLocation();
  const queryClient = useQueryClient();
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

  // Define natural weekday order
  const weekdayOrder = [
    "monday",
    "tuesday",
    "wednesday",
    "thursday",
    "friday",
    "saturday",
    "sunday",
  ];

  // Fetch service details
  const {
    data: slotData,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["slotDetails", id],
    queryFn: () => viewSlot(id),
    refetchOnWindowFocus: false,
    retry: 1,
  });

  if (isError) showErrorToast(error);

  // Group slots by day
  const groupedSlots = slotData?.reduce((acc, slot) => {
    const key = slot.day_name;
    if (!acc[key]) {
      acc[key] = {
        day: slot.day_name,
        date: new Date(slot.created_at).toLocaleDateString(), // Example formatting
        slots: [],
      };
    }
    acc[key].slots.push({
      start_time: slot.start_time,
      end_time: slot.end_time,
      isBooked: slot.isBooked,
      status: slot.status,
    });
    return acc;
  }, {});

  // Ensure groupedSlots is defined before using Object.values
  const daySlots = groupedSlots ? Object.values(groupedSlots) : [];

  // ✅ Sort by weekday order
  const sortedDaySlots = daySlots.sort(
    (a, b) =>
      weekdayOrder.indexOf(a.day.toLowerCase()) -
      weekdayOrder.indexOf(b.day.toLowerCase())
  );

  // Extract the service name from location state
  const serviceName = location.state?.referenceName;

  const handleBack = () => {
    if (fromTab === "homecare") {
      navigate(-1, { state: { activeTab: fromTab } });
    } else {
      navigate("/admin/slots-management", { state: { activeTab: fromTab } });
    }
  };

  const confirmDelete = () => {
    showModal(`Are you sure you want to delete this Slot?`, () =>
      deleteMutation.mutateAsync(id)
    );
  };

  // Status change mutation
  const deleteMutation = useMutation({
    mutationFn: deleteSlot,
    onSuccess: (response) => {
      queryClient.invalidateQueries(["slotDetails", id]);
      showModal(
        `Slot deleted successfully`,
        null,
        true,
        "/admin/slots-management"
      );
    },
    onError: (error) => {
      showErrorToast(error);
    },
  });

  return (
    <>
      <div className="dashCard mb-4">
        <div className="d-flex gap-3 flex-wrap-reverse justify-content-between mb-3">
          <div className="flex-grow-1">
            <h2 className="mainTitle mb-0">
              <BackButton onClick={() => handleBack()} />
              Slot Details
            </h2>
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
              {/* Main Card Section */}
              <div className="dashCardMain dashCardMain p-4">
                <div className="row mb-3 align-items-center">
                  <div className="col-md-6 text-md-end">
                    {serviceName && <h5>Service Name: {serviceName}</h5>}

                    <h5 className="subTitle mb-0">
                      Updated Date: {dateFormat(slotData?.[0]?.created_at)}
                    </h5>
                  </div>
                </div>

                {/* Calendar Grid */}
                <div className="row justify-content-center">
                  {sortedDaySlots?.map((daySlot, index) => (
                    <div
                      className="col-xl-4 col-lg-6 col-md-6 mb-4"
                      key={index}
                    >
                      <SlotCard
                        day={daySlot.day}
                        date={daySlot.date}
                        slots={daySlot.slots}
                        status={daySlot.status}
                      />
                    </div>
                  ))}
                </div>
              </div>
              <div className="mt-4">
                {slotData?.length > 0 &&
                  slotData[slotData.length - 1]?.modification_status ==
                  "active" ? (
                  <div className="d-flex align-items-center gap-3 flex-wrap mt-4">
                    <CustomButton
                      text="Edit Slot"
                      onClick={() =>
                        navigate(
                          `/admin/slots-management/details/edit/${id}?type=${type}`,
                          { state: { fromTab } }
                        )
                      }
                    />
                    <CustomButton text="Delete" onClick={confirmDelete} />
                  </div>
                ) : (
                  ""
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </>
  );
};

export default withModal(SlotDetails);
