/* eslint-disable react/prop-types */
import {
  ChevronDown,
  CircleAlert,
  Clock,
  Dot,
  MessageSquare,
  Plus,
  SendHorizonal,
} from "lucide-react";
import Button from "../../components/Button";
// import Upperlayout from "../../components/Upperlayout";
import { useState, useEffect, useCallback } from "react";
import * as Yup from "yup";
import { TextArea, TextInput } from "../../components/InputField";
import { Form, Formik } from "formik";
import {
  useCreateSupportMutation,
  useGetSupportMutation,
} from "../../redux/profileSlice";
import { formatDate } from "../../utils/date-formatter";

import Loading from "../../components/Loading";
import Upperlayout from "../../components/Upperlayout";
import { EmptyState } from "./EmptyState";

const SUPPORT_PAGE_SIZE = 10;

const Support = () => {
  const [isOverlay, setIsOverlay] = useState(false);
  const [supports, setSupports] = useState([]);
  const [page, setPage] = useState(0);
  // const [searchText, setSearchText] = useState("");
  // const [statusFilter, setStatusFilter] = useState("All Statuses");

  const [getSupports, { isLoading }] = useGetSupportMutation();

  const fetchSupports = useCallback(async () => {
    try {
      const params = {
        // text: searchText,
        // status: statusFilter !== "All Statuses" ? statusFilter : undefined,
        priority: null,
        category: null,
      };

      const response = await getSupports(params).unwrap();
      const list = Array.isArray(response) ? response : response?.results ?? response?.data ?? [];
      setSupports(list);
    } catch (error) {
      console.error("Error fetching supports:", error);
    }
  }, [getSupports]);
  // }, [searchText, statusFilter, getSupports]);

  useEffect(() => {
    fetchSupports();
  }, [fetchSupports]);

  const supportsList = Array.isArray(supports) ? supports : [];
  const totalPages = Math.max(1, Math.ceil(supportsList.length / SUPPORT_PAGE_SIZE));
  const paginatedSupports = supportsList.slice(
    page * SUPPORT_PAGE_SIZE,
    (page + 1) * SUPPORT_PAGE_SIZE,
  );
  const showPagination = supportsList.length > 0;
  if (isLoading)
    return (
      <div className="grid min-h-screen w-full place-items-center">
        <Loading />
      </div>
    );

  // if (supports?.length === 0) {
  //   return (
  //     <div className="h-auto w-full">
  //       <EmptyState
  //         title="Support"
  //         img="/images/emptyJob.svg"
  //         description="You have no support ticket"
  //         subDescription={
  //           <p>
  //             Looks like you have not created any support yet. <br /> When you
  //             do it will appear hear.
  //           </p>
  //         }
  //       />
  //     </div>
  //   );
  // }

  return (
    <div className="mb-8 flex h-auto min-h-screen w-full flex-col items-start gap-[1.5rem] bg-[#FAFAFA] md:px-[2rem]">
      <Upperlayout />

      <div className="flex w-full flex-col items-start justify-start gap-[1.4rem]">
        <div className="flex w-full flex-row items-center justify-between gap-4">
          <h2 className="text-Semi-bold-Title-Medium text-primary-10 md:text-Semi-bold-Headline-Large">
            Contact Support
          </h2>
          <Button
            onClick={() => setIsOverlay(true)}
            className="flex w-auto text-Medium-Body-Small md:px-8"
          >
            New Support Ticket
            <Plus />
          </Button>
        </div>

        {supportsList.length === 0 && (
          <div className="h-auto w-full">
            <EmptyState
              img="/images/emptyJob.svg"
              description="You have no support ticket"
              // subDescription={
              //   <p>
              //     Looks like you have not created any support yet. <br /> When
              //     you do it will appear hear.
              //   </p>
              // }
            />
          </div>
        )}

        {/* Support Tickets List */}
        <div className="flex w-full flex-col items-start justify-start gap-[1rem]">
          {paginatedSupports.map((ticket) => (
            <SupportCard key={ticket.id} ticket={ticket} />
          ))}
        </div>
        {showPagination && (
          <div className="mt-6 flex w-full items-center justify-end gap-2 border-t border-neutral-90 pt-4">
            <button
              type="button"
              disabled={page === 0}
              onClick={() => setPage((p) => Math.max(0, p - 1))}
              className="rounded-lg border border-neutral-90 bg-white px-4 py-2 text-Medium-Body-Small text-neutral-40 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Previous
            </button>
            <span className="text-Regular-Body-Small text-neutral-40">
              Page {page + 1} of {totalPages}
            </span>
            <button
              type="button"
              disabled={page >= totalPages - 1}
              onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
              className="rounded-lg border border-neutral-90 bg-white px-4 py-2 text-Medium-Body-Small text-neutral-40 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Next
            </button>
          </div>
        )}
      </div>

      {isOverlay && (
        <CreateNewSupport setIsOverlay={setIsOverlay} refetch={fetchSupports} />
      )}
    </div>
  );
};

const SupportCard = ({ ticket }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const messageCount = ticket.messages?.length || 0;

  // Helper function to return background color class based on ticket.status
  const getStatusBgColor = (status) => {
    switch (status.toLowerCase()) {
      case "pending":
        return "bg-yellow-200";
      case "in_progress":
        return "bg-blue-200";
      case "closed":
        return "bg-gray-300";
      case "open":
        return "bg-green-200";
      case "resolved":
        return "bg-indigo-200";
      default:
        return "bg-[#FFEE97]";
    }
  };

  return (
    <div className="flex w-full flex-col items-center justify-center self-stretch rounded-[0.5rem] bg-white p-4 shadow-md md:p-[1.5rem]">
      <div className="flex w-full flex-col gap-4">
        <button
          className="flex w-full flex-row items-start justify-between gap-4"
          onClick={() => setIsExpanded(!isExpanded)}
        >
          <div className="flex w-[100%] flex-col items-start justify-center gap-2 md:gap-[1rem]">
            <div className="flex w-full items-center justify-between">
              <h3 className="text-left text-Semi-bold-Title-Small text-primary-10 md:text-Semi-bold-Title-Large">
                {ticket.subject}
              </h3>
              <div className="flex flex-row items-center gap-2 md:w-fit">
                <div
                  className={`flex w-fit items-center justify-center rounded-[6.25rem] px-3 py-1 md:p-[0.625rem] ${getStatusBgColor(
                    ticket.status,
                  )}`}
                >
                  <p className="text-xs capitalize text-secondary-10 md:text-Medium-Body-Small">
                    {ticket.status === "in_progress"
                      ? "In-Progress"
                      : ticket.status}
                  </p>
                </div>
                <ChevronDown
                  className={`h-[2rem] w-[2rem] text-neutral-30 transition-transform ${
                    isExpanded ? "rotate-180" : ""
                  }`}
                />
              </div>
            </div>

            <div className="flex w-full items-start justify-between">
              <p className="w-full flex-wrap text-left text-Regular-Body-Medium text-neutral-40 md:text-Regular-Body-Large">
                {ticket.description}
              </p>
            </div>

            <div className="flex flex-row items-center justify-start gap-[0.1px] md:w-full md:items-center md:gap-0">
              <div className="hidden flex-row items-center md:flex">
                <p className="flex items-center gap-1 text-sm capitalize text-neutral-60 md:text-Regular-Body-Medium">
                  <MessageSquare size={16} />
                  <span>
                    {messageCount} {messageCount === 1 ? "message" : "messages"}
                  </span>
                </p>
                <Dot className="text-[#B3B3B3]" />
              </div>
              <div className="flex flex-row items-center">
                <p className="flex items-center gap-1 text-Regular-Body-Small capitalize text-neutral-60 md:text-Regular-Body-Medium">
                  <CircleAlert size={16} />
                  <span>{ticket.category}</span>
                </p>
                <Dot className="text-[#B3B3B3]" />
              </div>
              <div className="flex flex-row items-center">
                <p className="flex items-center gap-1 whitespace-nowrap text-Regular-Body-Small text-neutral-60 md:text-Regular-Body-Medium">
                  <Clock size={16} />
                  <span>{formatDate(ticket.created_at)}</span>
                </p>
              </div>
            </div>
          </div>
        </button>

        {isExpanded && (
          <div className="mt-4 border-t border-neutral-90 pt-4">
            <div className="flex max-h-[400px] flex-col gap-4 overflow-y-auto">
              {ticket.messages?.map((message) => (
                <div
                  key={message.id}
                  className="flex flex-col gap-2 rounded-lg bg-neutral-95 p-4"
                >
                  <div className="flex items-center gap-2">
                    <img
                      src={message.user?.photo || "/no_photo.jpg"}
                      alt={message.user?.name}
                      className="h-8 w-8 rounded-full"
                    />
                    <div>
                      <p className="text-Medium-Body-Medium">
                        {message.user?.name} {message.user?.last_name}
                      </p>
                      <p className="text-Regular-Body-Medium text-neutral-60">
                        {formatDate(message.created_at)}
                      </p>
                    </div>
                  </div>
                  <p className="w-full flex-wrap text-left text-Regular-Body-Medium text-neutral-40 md:text-Regular-Body-Large">
                    <span className="font-bold">Admin Response:</span>
                    {message.message}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const CreateNewSupport = ({ setIsOverlay, refetch }) => {
  const [createSupport] = useCreateSupportMutation();

  const validationSchema = Yup.object().shape({
    subject: Yup.string().required("Subject is required"),
    category: Yup.string().required("Category is required"),
    description: Yup.string().required("Description is required"),
  });

  const handleSubmit = async (values, { resetForm }) => {
    try {
      await createSupport({
        subject: values.subject,
        description: values.description,
        category: values.category,
      }).unwrap();

      setIsOverlay(false);
      resetForm();
      refetch();
    } catch (error) {
      console.error("Submission error:", error);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#93939380]/40 p-4 md:p-[1rem]">
      <div className="flex w-full max-w-3xl flex-col items-start gap-4 rounded-xl bg-white p-4 md:gap-[2rem] md:rounded-[1.5rem] md:p-[1.5rem]">
        <div className="flex w-full items-center gap-2 md:gap-[0.8125rem]">
          <MessageSquare className="h-6 w-6 md:h-[2rem] md:w-[2rem]" />
          <p className="text-lg text-primary-10 md:text-Medium-Title-Large">
            Create New Support
          </p>
        </div>

        <Formik
          initialValues={{
            subject: "",
            category: "",
            description: "",
          }}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
        >
          {({ errors, touched }) => (
            <Form className="flex w-full flex-col gap-3 md:gap-[1rem]">
              <TextInput
                label="Subject"
                name="subject"
                error={touched.subject && errors.subject}
              />

              <TextInput
                label="Category"
                name="category"
                as="select"
                error={touched.category && errors.category}
              >
                <option value="">Select a category</option>
                <option value="technical">Technical</option>
                <option value="billing">Billing</option>
                <option value="account">Account</option>
                <option value="job">Job Related</option>
                <option value="other">Other</option>
              </TextInput>

              <TextArea
                label="Description"
                name="description"
                error={touched.description && errors.description}
              />

              <div className="flex flex-col-reverse items-center justify-end gap-3 md:flex-row md:gap-[1.5rem]">
                <Button
                  type="button"
                  onClick={() => setIsOverlay(false)}
                  className="w-full border border-primary-40 bg-white px-4 py-2 text-primary-40 md:w-auto md:px-[4rem] md:py-[0.75rem]"
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  className="flex w-full px-8 text-center md:w-auto"
                >
                  Submit Ticket
                  <SendHorizonal className="h-5 w-5 md:h-[1.25rem] md:w-[1.25rem]" />
                </Button>
              </div>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
};

// const DropDown = ({ options, selected, setSelected }) => {
//   const [open, setOpen] = useState(false);

//   return (
//     <div className="relative w-full">
//       <button
//         onClick={() => setOpen(!open)}
//         className="flex w-full items-center justify-between rounded border border-neutral-90 bg-white p-2 text-Medium-Body-Medium text-neutral-60"
//       >
//         {selected}
//         <ChevronDown className="h-5 w-5" />
//       </button>
//       {open && (
//         <ul className="absolute left-0 z-10 mt-1 w-full border border-neutral-90 bg-white shadow-lg">
//           {options.map((option) => (
//             <li
//               key={option}
//               className="cursor-pointer p-2 text-Regular-Body-Medium hover:bg-neutral-50"
//               onClick={() => {
//                 setSelected(option);
//                 setOpen(false);
//               }}
//             >
//               {option}
//             </li>
//           ))}
//         </ul>
//       )}
//     </div>
//   );
// };

export default Support;
