import { useParams } from "react-router";

export default function JobCandidates() {
  const { Id } = useParams();
  console.log(Id);
  return <div>JobCandidates</div>;
}
