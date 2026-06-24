import { Link } from "react-router";
import { UWA_TERMS_AND_CONDITIONS } from "../content/uwaTermsAndConditions";

const sectionBodyClass =
  "font-inter text-Regular-Body-Medium leading-relaxed text-neutral-40 md:text-Regular-Body-Large";
const bulletClass = `${sectionBodyClass} list-disc pl-6`;

function PrivacyPolicyLink() {
  return (
    <Link
      to="/privacy-policy"
      className="text-primary-40 underline hover:text-primary-30"
    >
      Privacy Policy
    </Link>
  );
}

export default function TermsAndConditionsContent() {
  const { title, subtitle, sections, contactEmail, contactPhone } =
    UWA_TERMS_AND_CONDITIONS;

  return (
    <article className="flex w-full flex-col gap-8">
      <header className="flex flex-col gap-2 border-b border-neutral-80 pb-6">
        <h1 className="text-Semi-bold-Title-Large text-primary-10 md:text-Semi-bold-Headline-Small">
          {title}
        </h1>
        <p className="font-inter text-Regular-Body-Medium text-neutral-60">
          {subtitle}
        </p>
      </header>

      {sections.map((section) => (
        <section key={section.title} className="flex flex-col gap-3">
          <h2 className="text-Semi-bold-Title-Medium text-primary-10 md:text-Semi-bold-Title-Large">
            {section.title}
          </h2>

          {section.opening?.map((paragraph) => (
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

          {section.paragraphs?.map((paragraph) => (
            <p key={paragraph} className={sectionBodyClass}>
              {paragraph}
            </p>
          ))}

          {section.privacyPolicyAcknowledgment ? (
            <p className={sectionBodyClass}>
              By accessing and creating an account on our Platform, you
              acknowledge and accept our <PrivacyPolicyLink />, and consent to
              the collection and use of your data in accordance with the said
              Privacy Policy.
            </p>
          ) : null}

          {section.definitions?.length ? (
            <dl className="flex flex-col gap-3">
              {section.definitions.map(({ term, definition }) => (
                <div key={term}>
                  <dt className={`${sectionBodyClass} font-medium text-neutral-20`}>
                    {term}
                  </dt>
                  <dd className={sectionBodyClass}>{definition}</dd>
                </div>
              ))}
            </dl>
          ) : null}

          {section.secondaryBullets?.length ? (
            <ul className={bulletClass}>
              {section.secondaryBullets.map((item) => (
                <li key={item} className="mb-2">
                  {item}
                </li>
              ))}
            </ul>
          ) : null}

          {section.privacyPolicyReference ? (
            <p className={sectionBodyClass}>
              The collection, processing, storage, disclosure, and protection of
              personal information shall be governed by the{" "}
              <PrivacyPolicyLink />.
            </p>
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
        or call{" "}
        <a
          href={`tel:${contactPhone}`}
          className="text-primary-40 underline hover:text-primary-30"
        >
          {contactPhone}
        </a>
        .
      </p>
    </article>
  );
}
