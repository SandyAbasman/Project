import { Link, useParams } from "react-router";  
import { useGetJobApplicationQuery } from "../../redux/employerSlice";
import Upperlayout from "../../components/Upperlayout";
import PageTitle from "../../components/PageTitle";
import {
  ArrowLeft,
  Calendar,
  ChevronDown,
  EllipsisVertical,
  Mail,
  Phone,
  Star,
} from "lucide-react";
import { useState } from "react";
export default function JobCandidates() {
  const { id } = useParams();

  const { data } = useGetJobApplicationQuery({ job_id: id });

  console.log(data);

  return (
    <div className="flex h-full w-full flex-col items-start gap-[1.69rem] bg-inherit">
      <Upperlayout />

      <PageTitle
        subTitle=" Manage candidates and track their application status"
        tittle={`Candidates for ${data?.job?.title || " "} Job`}
      >
        <Link
          className="flex items-center justify-start gap-[0.62rem] text-primary-40"
          to={"/employer/jobs"}
        >
          <span>
            <ArrowLeft className="h-[1.25rem] w-[1.25rem]" />
          </span>
          <p className="text-Medium-Body-Large"> Back to Jobs</p>
        </Link>
      </PageTitle>

      <Filter />
      <CandidatesList data={data} />
    </div>
  );
}

const Filter = () => {
  const [selected, setSelected] = useState("All Status");
  const [open, setOpen] = useState(false);
  const [selected2, setSelected2] = useState("Sort By Date");
  const [open2, setOpen2] = useState(false);

  const options = ["All Status", "Pending", "Shortlisted", "Hired", "Rejected"];
  const options2 = ["Sort By Date", "Sort By Name"];
  return (
    <div className="h-auto w-full items-center justify-between self-stretch bg-white px-[1.5rem] py-[1.5rem]">
      <div className="flex items-center gap-[1.44rem] text-primary-40">
        <div className="relative w-fit">
          <button
            onClick={() => setOpen(!open)}
            className="flex w-full items-center justify-between rounded-full border border-green-800 bg-white px-[1.5rem] py-[0.75rem] text-Medium-Body-Large text-primary-40"
          >
            {selected}
            <ChevronDown className="h-[1.25rem] w-[1.25rem]" />
          </button>
          {open && (
            <ul className="absolute left-0 mt-2 w-full rounded-lg border border-green-800 bg-white shadow-lg">
              {options.map((option) => (
                <li
                  key={option}
                  className="cursor-pointer px-4 py-2 hover:bg-green-100"
                  onClick={() => {
                    setSelected(option);
                    setOpen(false);
                  }}
                >
                  {option}
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className="relative w-fit">
          <button
            onClick={() => setOpen2(!open2)}
            className="flex w-full items-center justify-between rounded-full border border-green-800 bg-white px-[1.5rem] py-[0.75rem] text-Medium-Body-Large text-primary-40"
          >
            {selected2}
            <ChevronDown className="h-[1.25rem] w-[1.25rem]" />
          </button>
          {open2 && (
            <ul className="absolute left-0 mt-2 w-full rounded-lg border border-green-800 bg-white shadow-lg">
              {options2.map((option2) => (
                <li
                  key={option2}
                  className="cursor-pointer px-4 py-2 hover:bg-green-100"
                  onClick={() => {
                    setSelected2(option2);
                    setOpen2(false);
                  }}
                >
                  {option2}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {/* showing 5 of 5 */}
    </div>
  );
};

const CandidatesList = ({ data }) => {
  return (
    <div className="h-auto w-full flex-col items-start gap-[0.25rem] self-stretch bg-neutral-95 p-[1.5rem]">
      {/* candidateCard */}
      <CandidateCard statusColor={"bg-[#008C3C]"} data={data} />
    </div>
  );
};

const CandidateCard = ({ statusColor, data }) => {
  return (
    <div className="flex items-center justify-between self-stretch bg-white p-[1.5rem]">
      <div className="flex items-start gap-[1rem]">
        <img
          src={
            data?.job?.user?.photo
              ? data?.job?.user?.photo
              : "/images/candidatephoto.svg"
          }
        />
        <div className="flex flex-shrink-0 flex-col items-start gap-[0.5rem]">
          <div className="flex items-center justify-start gap-[1rem]">
            <p className="text-Semi-bold-Title-Medium text-primary-10">
              {data?.job?.user?.name ? data?.job?.user?.name : "John Smith"}
            </p>

            <div className="flex items-center justify-center gap-[0.5rem]">
              <Star className="h-[1rem] w-[1rem] text-[#F2CA00]" />
              <span className="text-neutral-40s text-Regular-Title-Small">
                4.8
              </span>
            </div>
          </div>
          {/* email and phone */}
          <div className="flex gap-[1rem]">
            <div className="flex gap-[0.5rem]">
              <Mail className="h-[1.25rem] w-[1.25rem] text-neutral-40" />
              <p className="text-Regular-Title-Small text-neutral-40">
                {data?.job?.user?.email
                  ? data?.job?.user?.email
                  : "email@gmail.com"}
              </p>
            </div>
            <div className="flex gap-[0.5rem]">
              <Phone className="h-[1.25rem] w-[1.25rem] text-neutral-40" />
              <p className="text-Regular-Title-Small text-neutral-40">{`(+234) 708 000 0000`}</p>
            </div>
            <div className="flex gap-[0.5rem]">
              <Calendar className="h-[1.25rem] w-[1.25rem] text-neutral-40" />
              <p className="text-Regular-Title-Small text-neutral-40">
                date Applied
                {data?.job?.created_at ? data?.job?.created_at : " "}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* hire */}
      <div className="flex items-center gap-[1rem]">
        <button
          className={`flex w-[8.875rem] justify-center gap-[0.625rem] rounded-[6.25rem] ${statusColor} px-[1.5rem] py-[0.375rem] text-center text-white`}
        >
          Hire
        </button>
        <EllipsisVertical className="h-[1.25rem] w-[1.25rem] text-neutral-40" />
      </div>
    </div>
  );
};
