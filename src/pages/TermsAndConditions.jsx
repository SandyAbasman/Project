import { Link } from "react-router";
import Layout from "./landingpage/Layout";
import TermsAndConditionsContent from "../components/TermsAndConditionsContent";

export default function TermsAndConditions() {
  return (
    <div className="min-h-dvh bg-primary-100">
      <Layout className="py-8 md:py-12">
        <Link
          to="/"
          className="mb-6 inline-flex font-inter text-Medium-Body-Medium text-primary-40 hover:underline"
        >
          ← Back to home
        </Link>

        <div className="rounded-2xl border border-neutral-80 bg-white p-6 shadow-sm md:p-10">
          <TermsAndConditionsContent />
        </div>
      </Layout>
    </div>
  );
}
