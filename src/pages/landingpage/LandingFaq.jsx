import { useState } from "react";
import { Building2, ChevronDown, UserRound } from "lucide-react";
import Layout from "./Layout";
import Title from "./Title";

const JOB_SEEKER_FAQ = [
  {
    title: "How can I find jobs?",
    answer: `Open "Find Jobs" in the sidebar to browse roles and apply.`,
  },
  {
    title: "How do I track my applications?",
    answer: `Use "Manage Your Applications" in the sidebar to see statuses and updates on jobs you've applied for.`,
  },
  {
    title: "What if I forget my password?",
    answer: `On the login page, choose "Forgot Password", enter your email, and use the link we send to reset it.`,
  },
];

const EMPLOYER_FAQ = [
  {
    title: "How do I post a new job?",
    answer: `Click the "Post a Job" button in the header to create a new job listing. Fill out the required information and submit the form.`,
  },
  {
    title: "How can I manage applicants?",
    answer: `Navigate to the Candidates section in the sidebar to view and manage all applicants for your job postings.`,
  },
  {
    title: "What happens if I forget my password?",
    answer: `If you forget your password, click "Forgot Password" on the login page. Enter your registered email address, and we'll send you a link to reset your password.`,
  },
];

function FaqItem({ title, answer }) {
  const [open, setOpen] = useState(false);

  return (
    <div
      className={`rounded-xl border transition-[border-color,box-shadow,background-color] duration-300 ${
        open
          ? "border-primary-40/45 bg-gradient-to-br from-primary-100/80 to-white shadow-md shadow-primary-40/[0.08]"
          : "border-neutral-20/70 bg-white/70 hover:border-primary-40/35 hover:bg-white hover:shadow-sm"
      }`}
    >
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between gap-4 px-4 py-3.5 text-left sm:px-5 sm:py-4"
      >
        <span className="min-w-0 flex-1 font-inter text-Medium-Title-Medium text-primary-10 md:text-Medium-Title-Large">
          {title}
        </span>
        <ChevronDown
          className={`size-5 shrink-0 text-primary-40 transition-transform duration-300 ${
            open ? "rotate-180" : ""
          }`}
          aria-hidden
        />
      </button>
      <div
        className={`grid overflow-hidden transition-[grid-template-rows,opacity] duration-300 ease-out ${
          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="min-h-0">
          <p className="border-t border-primary-40/10 px-4 pb-4 pt-1 font-inter text-Regular-Body-Medium leading-relaxed text-neutral-40 sm:px-5 sm:pb-5 sm:pt-2 md:text-Regular-Body-Large">
            {answer}
          </p>
        </div>
      </div>
    </div>
  );
}

function FaqColumn({ icon: Icon, headingId, eyebrow, heading, eyebrowClass, iconWrapClass, items }) {
  return (
    <section
      className="flex flex-col gap-5 rounded-[1.5rem] border border-primary-30/20 bg-white/85 p-6 shadow-[0_24px_64px_-28px_rgba(15,23,42,0.18)] backdrop-blur-md sm:p-7 md:gap-6 md:p-8"
      aria-labelledby={headingId}
    >
      <div className="flex items-start gap-4">
        <span
          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-white shadow-lg ${iconWrapClass}`}
        >
          <Icon className="h-6 w-6" strokeWidth={1.75} aria-hidden />
        </span>
        <div className="min-w-0 pt-0.5">
          <p
            className={`text-[0.6875rem] font-semibold uppercase tracking-[0.12em] sm:text-xs ${eyebrowClass}`}
          >
            {eyebrow}
          </p>
          <h3
            id={headingId}
            className="mt-1 text-Semi-bold-Title-Large text-neutral-10 md:text-Semi-bold-Headline-Small"
          >
            {heading}
          </h3>
        </div>
      </div>
      <div className="flex flex-col gap-3 md:gap-3.5">
        {items.map((item) => (
          <FaqItem key={item.title} title={item.title} answer={item.answer} />
        ))}
      </div>
    </section>
  );
}

function LandingFaq() {
  return (
    <Layout
      id="faq"
      shellClassName="relative overflow-hidden bg-gradient-to-b from-[#f0f4fb] via-white to-primary-100/30"
      className="relative py-12 sm:py-14 md:py-16 lg:py-20"
    >
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden
      >
        <div className="absolute -left-32 top-0 h-[22rem] w-[22rem] rounded-full bg-primary-40/[0.14] blur-3xl" />
        <div className="absolute -right-24 top-1/3 h-[18rem] w-[18rem] rounded-full bg-accent-60/[0.12] blur-3xl" />
        <div className="absolute bottom-0 left-1/3 h-[14rem] w-[14rem] -translate-x-1/2 rounded-full bg-primary-50/40 blur-3xl" />
      </div>

      <div className="relative z-[1] flex flex-col gap-10 lg:gap-14">
        <Title
          title1="Frequently"
          title2="asked questions"
          subTitle="Everything job seekers and employers need to know—clear answers in one place."
        />

        <div className="mx-auto flex w-full max-w-5xl flex-col gap-8 lg:gap-10 xl:max-w-6xl">
          <FaqColumn
            icon={UserRound}
            headingId="landing-faq-job-seekers-heading"
            eyebrow="Job seekers"
            heading="Finding work and applications"
            eyebrowClass="text-primary-40"
            iconWrapClass="bg-gradient-to-br from-primary-40 to-primary-30 shadow-primary-40/30"
            items={JOB_SEEKER_FAQ}
          />
          <FaqColumn
            icon={Building2}
            headingId="landing-faq-employers-heading"
            eyebrow="Employers"
            heading="Hiring and your account"
            eyebrowClass="text-accent-60"
            iconWrapClass="bg-gradient-to-br from-accent-60 to-primary-40 shadow-accent-60/25"
            items={EMPLOYER_FAQ}
          />
        </div>
      </div>
    </Layout>
  );
}

export default LandingFaq;
