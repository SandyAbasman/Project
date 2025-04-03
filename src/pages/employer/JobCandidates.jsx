import { Link } from "react-router";
// useParams
import Upperlayout from "../../components/Upperlayout";
import PageTitle from "../../components/PageTitle";
import {
  ArrowLeft,
  Calendar,
  ChevronDown,
  EllipsisVertical,
  Mail,
  Phone,
} from "lucide-react";
import { useState } from "react";
import EmptyState from "../../components/EmptyState";
// import { useGetJobApplicationQuery } from "../../redux/employerSlice";

export default function JobCandidates() {
  // const { id } = useParams();
  // const { data } = useGetJobApplicationQuery({ job_id: id });

  // console.log(data);

  const data = [
    {
      status: "string",
      cover_letter: "string",
      can_relocate: true,
      location: "string",
      id: "3fa85f64-5717-4562-b3fc-2c963f66afa6",
      reference: "string",
      created_at: "2025-04-02T22:50:35.661Z",
      updated_at: "2025-04-02T22:50:35.661Z",
      interview_date: "2025-04-02T22:50:35.661Z",
      interview_link: "string",
      message: "string",
      job: {
        title: "game",
        location: "string",
        type: "full_time",
        status: "string",
        salary_range_min: 0,
        salary_range_max: 0,
        description: "string",
        responsibilities: "string",
        requirements: "string",
        qualifications: "string",
        compensation: "string",
        skills: "string",
        id: "3fa85f64-5717-4562-b3fc-2c963f66afa6",
        reference: "string",
        created_at: "2025-04-02T22:50:35.661Z",
        updated_at: "2025-04-02T22:50:35.661Z",
        user: {
          id: "3fa85f64-5717-4562-b3fc-2c963f66afa6",
          reference: "string",
          created_at: "2025-04-02T22:50:35.661Z",
          updated_at: "2025-04-02T22:50:35.661Z",
          photo: "/images/candidatephoto.svg",
          name: "string",
          company_name: "string",
        },
        applicants_count: 0,
        shortlisted_count: 0,
        saved: false,
      },
      logs: [
        {
          id: "3fa85f64-5717-4562-b3fc-2c963f66afa6",
          reference: "string",
          created_at: "2025-04-02T22:50:35.661Z",
          updated_at: "2025-04-02T22:50:35.661Z",
          text: "string",
        },
      ],
    },
    {
      status: "string",
      cover_letter: "string",
      can_relocate: true,
      location: "string",
      id: "3fa85f64-5717-4562-b3fc-2c963f66afa6",
      reference: "string",
      created_at: "2025-04-02T22:50:35.661Z",
      updated_at: "2025-04-02T22:50:35.661Z",
      interview_date: "2025-04-02T22:50:35.661Z",
      interview_link: "string",
      message: "string",
      job: {
        title: "string",
        location: "string",
        type: "full_time",
        status: "string",
        salary_range_min: 0,
        salary_range_max: 0,
        description: "string",
        responsibilities: "string",
        requirements: "string",
        qualifications: "string",
        compensation: "string",
        skills: "string",
        id: "3fa85f64-5717-4562-b3fc-2c963f66afa6",
        reference: "string",
        created_at: "2025-04-02T22:50:35.661Z",
        updated_at: "2025-04-02T22:50:35.661Z",
        user: {
          id: "3fa85f64-5717-4562-b3fc-2c963f66afa6",
          reference: "string",
          created_at: "2025-04-02T22:50:35.661Z",
          updated_at: "2025-04-02T22:50:35.661Z",
          photo: "/images/candidatephoto.svg",
          name: "string",
          company_name: "string",
        },
        applicants_count: 0,
        shortlisted_count: 0,
        saved: false,
      },
      logs: [
        {
          id: "3fa85f64-5717-4562-b3fc-2c963f66afa6",
          reference: "string",
          created_at: "2025-04-02T22:50:35.661Z",
          updated_at: "2025-04-02T22:50:35.661Z",
          text: "string",
        },
      ],
    },
  ];

  return (
    <>
      {data?.length > 0 ? (
        <div className="flex h-full w-full flex-col items-start gap-4 bg-inherit md:gap-[1.69rem]">
          <Upperlayout />

          <PageTitle
            titleClassName="text-[1rem]"
            tittle={`Candidates for ${data[0].job?.title} Job`}
          >
            <Link
              className="flex items-center gap-2 text-primary-40"
              to={"/employer/jobs"}
            >
              <ArrowLeft className="h-5 w-5" />
              <p className="text-Medium-Body-Medium md:text-Medium-Body-Large">
                Back to Jobs
              </p>
            </Link>
          </PageTitle>

          <Filter />
          <CandidatesList data={data} />
        </div>
      ) : (
        <div className="h-screen w-full">
          <EmptyState
            img={"/images/emptyJob.svg"}
            title="Candidates for job"
            subTitle="You have no candidates yet for this jobs"
            subDescription="Looks like you have no candidate yet
      Your  candidate will appear here when you do "
          />
        </div>
      )}
    </>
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
    <div className="w-full bg-white p-4 md:px-6 md:py-6">
      <div className="flex flex-col gap-3 text-primary-40 md:flex-row md:gap-6">
        <div className="relative w-fit">
          <button
            onClick={() => setOpen(!open)}
            className="flex w-full items-center justify-between rounded-full border border-green-800 bg-white px-4 py-2 text-Medium-Body-Medium md:px-6 md:py-3 md:text-Medium-Body-Large"
          >
            {selected}
            <ChevronDown className="h-5 w-5" />
          </button>
          {open && (
            <ul className="absolute left-0 mt-2 w-full rounded-lg border border-green-800 bg-white shadow-lg md:w-[200px]">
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

        <div className="relative hidden w-full md:block md:w-fit">
          <button
            onClick={() => setOpen2(!open2)}
            className="flex w-full items-center justify-between rounded-full border border-green-800 bg-white px-4 py-2 text-Medium-Body-Medium md:px-6 md:py-3 md:text-Medium-Body-Large"
          >
            {selected2}
            <ChevronDown className="h-5 w-5" />
          </button>
          {open2 && (
            <ul className="absolute left-0 mt-2 w-full rounded-lg border border-green-800 bg-white shadow-lg md:w-[200px]">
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
    </div>
  );
};

const CandidatesList = ({ data }) => {
  return (
    <div className="md:bg-neutral- flex w-full flex-col gap-[0.5rem] rounded-[1rem] bg-white p-[0.5rem] md:p-6">
      {data.map((job) => {
        return (
          <CandidateCard key={job.id} statusColor={"bg-[#008C3C]"} job={job} />
        );
      })}
    </div>
  );
};

const CandidateCard = ({ statusColor, job }) => {
  return (
    <div className="flex flex-row items-center justify-between gap-4 bg-white px-[0.5rem] py-[1.5rem] md:p-6">
      <div className="flex flex-row gap-4 md:items-start md:gap-4">
        <img
          src={job?.job?.user?.photo || "/images/candidatephoto.svg"}
          className="hidden h-12 w-12 rounded-full md:block md:h-14 md:w-14"
          alt="Candidate"
        />

        <div className="flex flex-col gap-2">
          <div className="flex flex-row items-center gap-2">
            <p className="text-Medium-Title-Medium text-primary-10 md:text-Semi-bold-Title-Medium">
              {job?.job?.user?.name || "John Smith"}
            </p>
          </div>

          <div className="flex flex-col gap-2 md:flex-row md:gap-4">
            <div className="flex items-center gap-2">
              <Mail className="h-5 w-5 text-neutral-40" />
              <p className="text-Regular-Title-Small text-neutral-40">
                {job?.job?.user?.email}
              </p>
            </div>

            <div className="hidden items-center gap-2 md:flex">
              <Phone className="h-5 w-5 text-neutral-40" />
              <p className="text-Regular-Title-Small text-neutral-40">
                {job?.job?.user?.name || "John Smith"}
              </p>
            </div>

            <div className="hidden items-center gap-2 md:flex">
              <Calendar className="h-5 w-5 text-neutral-40" />
              <p className="text-Regular-Title-Small text-neutral-40">
                {job?.job?.created_at
                  ? `Applied ${job.job.created_at}`
                  : "Date Applied"}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between gap-2 md:gap-4">
        <button
          className={`flex items-center justify-center rounded-full px-[1.5rem] py-[0.375rem] text-Medium-Body-Small text-white md:px-4 md:py-2 md:text-Medium-Body-Medium ${statusColor} md:w-[140px] md:px-6`}
        >
          Hire
        </button>
        <EllipsisVertical className="h-6 w-6 text-neutral-40" />
      </div>
    </div>
  );
};
