import { useParams } from "react-router";
import { useGetJobApplicationQuery } from "../../redux/employerSlice";

export default function JobCandidates() {
  const { id } = useParams();

  const { data } = useGetJobApplicationQuery({ job_id: id });

  console.log(data);

  return <div>JobCandidates</div>;
}
