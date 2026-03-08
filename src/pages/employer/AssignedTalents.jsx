import { useState } from "react";
import { Link, useParams } from "react-router";
import { ArrowLeft } from "lucide-react";
import Upperlayout from "../../components/Upperlayout";
import Button from "../../components/Button";
import CandidateProfileModal from "../../components/employer/CandidateProfileModal";

const DUMMY_TALENTS = [
  { id: 1, name: "John Adebayo", role: "Plumber", experience: "8 Years", location: "Lagos, NG" },
  { id: 2, name: "Sarah Okafor", role: "Plumber", experience: "6 years", location: "Lagos, NG" },
  { id: 3, name: "Michael Eze", role: "Plumber", experience: "5 Years", location: "Lagos, NG" },
  { id: 4, name: "Peace Okon", role: "Plumber", experience: "4 Years", location: "Lagos, NG" },
];

/** Build dummy profile for modal from talent row (no API). */
function getDummyProfileForTalent(talent) {
  const parts = talent.name.trim().split(/\s+/);
  const firstName = parts[0] || talent.name;
  const lastName = parts.slice(1).join(" ") || "—";
  return {
    name: firstName,
    last_name: lastName,
    photo: null,
    email: `${parts[0]?.toLowerCase() || "talent"}@example.com`,
    phone: "+234 809 000 0000",
    current_role: talent.role || "N/A",
    years_of_experience: talent.experience || "N/A",
    can_start_immediately: true,
    skills: [
      { id: 1, name: "Structural Design" },
      { id: 2, name: "AutoCAD" },
    ],
    certifications: [
      { id: 1, name: "PE License" },
      { id: 2, name: "Leed AP" },
    ],
    bio: "Experienced professional with a strong track record.",
    experience: [],
    education: [],
    website: null,
    cv: null,
  };
}

const AssignedTalents = () => {
  const { requestId } = useParams();
  const displayId = requestId ?? "0001";
  const talents = DUMMY_TALENTS; // Replace with API data when available
  const [selectedTalent, setSelectedTalent] = useState(null);

  return (
    <div className="mb-4 flex h-auto w-full flex-col items-start gap-4 bg-inherit md:px-[1rem]">
      <Upperlayout />

      <div className="flex w-full flex-col gap-4 px-2 md:flex-row md:flex-wrap md:items-center md:justify-between md:px-4 2xl:px-[1.5rem]">
        <div className="flex flex-1 flex-col gap-1">
          <h1 className="font-inter text-Semi-bold-Headline-Large leading-[2.5rem] text-primary-10">
            Assigned Talents
          </h1>
          <p className="font-inter text-Regular-Body-Large leading-6 tracking-[0.03125rem] text-neutral-40">
            View and manage talents assigned to request{" "}
            <span className="text-neutral-40 sm:font-medium sm:text-primary-40">{displayId}</span>
          </p>
        </div>
        <Link
          to="/employer/bulk-labor-requests"
          className="flex w-[12.6875rem] shrink-0 items-center justify-center gap-[0.625rem] self-start whitespace-nowrap rounded-[6.25rem] border border-primary-40 bg-primary-100 px-6 py-[0.375rem] font-inter text-Medium-Body-Medium text-primary-40 hover:bg-primary-98 md:w-auto md:self-auto md:py-3"
        >
          <ArrowLeft size={20} className="shrink-0" />
          Back to Dashboard
        </Link>
      </div>

      <div className="w-full md:bg-neutral-95 rounded-2xl md:p-[24px] p-2">
        <div className="w-full rounded-2xl bg-white p-6 md:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-neutral-90 pb-4 pt-2">
<h2 className="font-inter text-Medium-Title-Medium leading-6 tracking-[0.00938rem] text-neutral-20">
            Your Assigned Talents
          </h2>
            <Button className="inline-flex items-center justify-center gap-[0.625rem] rounded-[6.25rem] bg-primary-40 px-6 py-[0.75rem] text-Medium-Body-Large font-medium text-white hover:bg-primary-50 sm:px-8 sm:py-3">
              Export
            </Button>
          </div>

          <div className="overflow-x-auto pt-2">
            <table className="w-full min-w-0 table-fixed border-collapse sm:min-w-[600px]">
              <thead>
                <tr className="bg-primary-98">
                  <th className="w-[67%] px-3 py-3 text-left font-inter text-Semi-bold-Title-Small tracking-[0.15px] text-neutral-40 sm:w-[20%] sm:px-4 sm:py-4 sm:text-Semi-bold-Title-Medium">
                    Name
                  </th>
                  <th className="hidden px-4 py-4 text-left font-inter text-Semi-bold-Title-Medium tracking-[0.15px] text-neutral-40 sm:table-cell sm:w-[20%]">
                    Role
                  </th>
                  <th className="hidden px-4 py-4 text-left font-inter text-Semi-bold-Title-Medium tracking-[0.15px] text-neutral-40 sm:table-cell sm:w-[20%]">
                    Experience
                  </th>
                  <th className="hidden px-4 py-4 text-left font-inter text-Semi-bold-Title-Medium tracking-[0.15px] text-neutral-40 sm:table-cell sm:w-[20%]">
                    Location
                  </th>
                  <th className="w-[33%] px-3 py-3 text-right font-inter text-Semi-bold-Title-Small tracking-[0.15px] text-neutral-40 sm:w-[20%] sm:text-left sm:px-4 sm:py-4 sm:text-Semi-bold-Title-Medium">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody>
                {talents.map((talent, index) => (
                  <tr key={talent.id} className="border-b border-neutral-90 align-middle">
                    <td className="min-w-0 px-3 py-3 font-inter text-Regular-Body-Large tracking-[0.03125rem] text-neutral-40 sm:px-4 sm:py-4">
                      <span className="block break-words">{talent.name}</span>
                    </td>
                    <td className="hidden px-4 py-4 font-inter text-Regular-Body-Large tracking-[0.5px] text-neutral-40 sm:table-cell">
                      {talent.role}
                    </td>
                    <td className="hidden px-4 py-4 font-inter text-Regular-Body-Large tracking-[0.5px] text-neutral-40 sm:table-cell">
                      {talent.experience}
                    </td>
                    <td className="hidden px-4 py-4 font-inter text-Regular-Body-Large tracking-[0.5px] text-neutral-40 sm:table-cell">
                      {talent.location}
                    </td>
                    <td className="min-w-0  py-3 text-right sm:px-4 sm:py-4 sm:text-left">
                      <Button
                        type="button"
                        onClick={() => setSelectedTalent(talent)}
                        className="inline-flex w-full min-w-0 max-w-full items-center justify-center gap-[0.625rem] rounded-lg border border-neutral-95 bg-primary-40 px-4 py-[0.625rem] font-inter text-Medium-Body-Large tracking-[0.03125rem] font-medium text-white hover:bg-primary-50 sm:w-[8.875rem] sm:max-w-none sm:p-[0.625rem]"
                      >
                        View Profile
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {selectedTalent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#93939380]/80 p-2">
          <CandidateProfileModal
            application={{ user: { id: selectedTalent.id } }}
            user={getDummyProfileForTalent(selectedTalent)}
            onClose={() => setSelectedTalent(null)}
          />
        </div>
      )}
    </div>
  );
};

export default AssignedTalents;
