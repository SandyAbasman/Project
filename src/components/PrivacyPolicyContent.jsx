import { Link } from "react-router";
import { UWA_PRIVACY_POLICY } from "../content/uwaPrivacyPolicy";

const sectionBodyClass =
  "font-inter text-Regular-Body-Medium leading-relaxed text-neutral-40 md:text-Regular-Body-Large";
const bulletClass = `${sectionBodyClass} list-disc pl-6`;

export default function PrivacyPolicyContent() {
  const {
    title,
    effectiveDate,
    introduction,
    purposeBullets,
    sections,
    contactEmail,
  } = UWA_PRIVACY_POLICY;

  return (
    <article className="flex w-full flex-col gap-8">
      <header className="flex flex-col gap-2 border-b border-neutral-80 pb-6">
        <h1 className="text-Semi-bold-Title-Large text-primary-10 md:text-Semi-bold-Headline-Small">
          {title}
        </h1>
        <p className="font-inter text-Regular-Body-Medium text-neutral-60">
          Effective date: {effectiveDate}
        </p>
      </header>

      <div className="flex flex-col gap-4">
        {introduction.map((paragraph) => (
          <p key={paragraph} className={sectionBodyClass}>
            {paragraph}
          </p>
        ))}
        <ul className={bulletClass}>
          {purposeBullets.map((item) => (
            <li key={item} className="mb-2">
              {item}
            </li>
          ))}
        </ul>
      </div>

      {sections.map((section) => (
        <section key={section.title} className="flex flex-col gap-3">
          <h2 className="text-Semi-bold-Title-Medium text-primary-10 md:text-Semi-bold-Title-Large">
            {section.title}
          </h2>

          {section.paragraphs?.map((paragraph) => (
            <p key={paragraph} className={sectionBodyClass}>
              {paragraph}
            </p>
          ))}

          {section.introBeforeBullets ? (
            <p className={sectionBodyClass}>{section.introBeforeBullets}</p>
          ) : null}

          {section.bullets?.length ? (
            <ul className={bulletClass}>
              {section.bullets.map((item) => (
                <li key={item} className="mb-2">
                  {item}
                </li>
              ))}
            </ul>
          ) : null}

          {section.closing?.map((paragraph) => (
            <p key={paragraph} className={sectionBodyClass}>
              {paragraph}
            </p>
          ))}
        </section>
      ))}

      <p className={sectionBodyClass}>
        Questions? Email us at{" "}
        <a
          href={`mailto:${contactEmail}`}
          className="text-primary-40 underline hover:text-primary-30"
        >
          {contactEmail}
        </a>{" "}
        or visit our{" "}
        <Link to="/#contact" className="text-primary-40 underline hover:text-primary-30">
          Contact Us
        </Link>{" "}
        page.
      </p>
    </article>
  );
}
