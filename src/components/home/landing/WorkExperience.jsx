import React from "react";
import WorkExperienceItem from "./WorkExperienceItem";

// Inline SVG Icons for Badges
const BriefcaseIcon = () => (
  <svg
    className="w-4 h-4 text-violet-500 inline-block"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
    />
  </svg>
);

const BankIcon = () => (
  <svg
    className="w-4 h-4 text-indigo-500 inline-block"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
    />
  </svg>
);

const CartIcon = () => (
  <svg
    className="w-4 h-4 inline-block"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
    />
  </svg>
);

const ShieldIcon = () => (
  <svg
    className="w-4 h-4 text-sky-500 inline-block"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
    />
  </svg>
);

const SignalIcon = () => (
  <svg
    className="w-4 h-4 text-amber-500 inline-block"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01m-7.08-7.071a10.5 10.5 0 0114.14 0M1.34 8.344a16.5 16.5 0 0121.32 0"
    />
  </svg>
);

const CapIcon = () => (
  <svg
    className="w-4 h-4 text-indigo-500 inline-block"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222"
    />
  </svg>
);

const WORK_EXPERIENCES = [
  {
    id: "latest-role",
    period: "Aug 2025 - Present",
    company: "Lowes Commerce Solutions",
    role: "Software Engineer",
    color: "violet",
    icon: <CartIcon />,
    badge: (
      <>
        Retail Checkout | <b>POS Solutions</b> (full-time)
      </>
    ),
    highlights: [
      <>
        Building <b>AI-powered self-checkout solutions</b> and platforms to manage and monitor devices, enabling seamless integration with customer ecosystems and enhancing the overall checkout experience
      </>,
      // <>
      //   Placeholder bullet highlighting a <b>measurable impact</b>, feature
      //   delivery, or performance improvement.
      // </>,
      // <>
      //   Placeholder bullet covering <b>cross-functional collaboration</b>,
      //   mentoring, or technical leadership contributions.
      // </>,
    ],
  },
  {
    id: "ey-amex",
    period: "Aug 2024 - Jul 2025",
    company: "EY",
    role: "Technical Lead",
    color: "indigo",
    icon: <BankIcon />,
    badge: (
      <>
        Fintech | <b>American Express</b> (contract)
      </>
    ),
    highlights: [
      <>
        Developed and maintained a{" "}
        <b>Core Java and React-based fintech application</b> enhancing feature
        customization and enabling seamless export of shareable plugins,
        resulting in a 20% reduction in development time across business units.
      </>,
      <>
        Acquired hands-on experience in <b>React</b>, developing{" "}
        <b>UI components</b> for feature registration, and request handling.
      </>,
      <>
        Contributed to <b>backend schema design</b> with <b>PostgreSQL</b>,
        ensuring efficient data structuring and integration.
      </>,
      <>
        Successfully{" "}
        <b>led a team to develop and deliver the approval module</b>, ensuring
        smooth workflow and collaboration.
      </>,
      <>
        Collaborated with <b>leaderships and business teams</b>, driving{" "}
        <b>requirement analysis and sprint planning</b> which resulted in a 15%
        improvement in <b>sprint goal alignment</b> and{" "}
        <b>faster feature deployment</b>.
      </>,
    ],
  },
  {
    id: "aspire-mystore",
    period: "Dec 2020 - Aug 2024",
    company: "Aspire Systems",
    role: "Senior Software Engineer",
    color: "emerald",
    icon: <CartIcon />,
    badge: (
      <>
        e-Commerce | <b>myStore</b> [Oct 2022 - Aug 2024]
      </>
    ),
    highlights: [
      <>
        Worked on a{" "}
        <b>Java Spring Boot microservices-based e-commerce application</b> for a
        Middle East-based client (<b>STC channels - myStore</b>), utilizing{" "}
        <b>PostgreSQL and MongoDB</b> for efficient data management.
      </>,
      <>
        Ensured <b>high code quality and reliability</b> by integrating{" "}
        <b>SonarQube</b>, reducing code vulnerabilities by 40% and improving
        maintainability.
      </>,
      <>
        Managed the <b>notification service</b> efficiently using{" "}
        <b>Apache Kafka</b> for real-time messaging.
      </>,
      <>
        Implemented and enhanced backend features such as{" "}
        <b>Wishlist, Notify Me (back-in-stock notifications), and Preorder-Cancellation</b>
        , leading to a <b>10% increase in order conversions</b> by improving
        customer flexibility.
      </>,
      <>
        Developed expertise in <b>AI-driven development methodologies</b>,
        effectively utilizing AI tools to complete tasks within estimated
        timelines.
      </>,
      <>
        Implemented cron APIs across all microservices, optimizing{" "}
        <b>data management</b> and ensuring compliance with the{" "}
        <b>government’s data retention policy</b>.
      </>,
    ],
  },
  {
    id: "aspire-hdfc",
    period: "Feb 2022 - Oct 2022",
    company: "Aspire Systems",
    role: "Senior Software Engineer",
    color: "sky",
    icon: <ShieldIcon />,
    badge: (
      <>
        Insurance | <b>HDFC Life</b>
      </>
    ),
    highlights: [
      <>
        Worked on the backend of a <b>Core Java-based application</b> with a{" "}
        <b>Maven build system</b> for a leading Indian insurance provider{" "}
        <b>HDFC Life</b>.
      </>,
      <>
        Focused primarily on <b>critical production issue fixes</b>, ensuring
        system stability and reliability.
      </>,
      <>
        Contributed to key modules, including <b>Bulk Policy Creation</b> and{" "}
        <b>KYC (Know Your Customer)</b>, streamlining policy issuance and
        improving verification efficiency by 20%.
      </>,
      <>
        Deepened understanding of{" "}
        <b>CI/CD processes, environment classifications</b>, and worked with{" "}
        <b>Docker, Kubernetes, Jenkins, and Git</b> for deployment and version
        control.
      </>,
      <>
        Completed <b>insurance domain-specific training</b>, enabling better
        alignment with business requirements.
      </>,
    ],
  },
  {
    id: "aspire-stc",
    period: "Jun 2021 - Feb 2022",
    company: "Aspire Systems",
    role: "Junior Software Engineer",
    color: "amber",
    icon: <SignalIcon />,
    badge: (
      <>
        Telecom | <b>STC e-Dealer</b>
      </>
    ),
    highlights: [
      <>
        My first project in a{" "}
        <b>
          Java-Spring Boot microservices architecture - SIM registration
          application
        </b>{" "}
        for <b>Middle East based Telecom Company (STC Channels)</b>, improving
        customer and dealer onboarding efficiency.
      </>,
      <>
        Developed <b>SIM dealer registration</b> backend features in a{" "}
        <b>microservices architecture</b>, enhancing performance by 30%.
      </>,
      <>
        Implemented foundational security measures using{" "}
        <b>Spring Security</b>, strengthening authentication and authorization.
      </>,
      <>
        Optimized database interactions and ORM mapping with{" "}
        <b>Spring Data JPA</b>.
      </>,
      <>
        Developed basic <b>REST APIs</b> and understood their role in real-time
        applications.
      </>,
    ],
  },
  {
    id: "aspire-trainee",
    period: "Dec 2020 - May 2021",
    company: "Aspire Systems",
    role: "Trainee",
    color: "indigo",
    icon: <CapIcon />,
    badge: <>Java Developer Trainee</>,
    highlights: [
      <>
        Trained in <b>soft skills, campus-to-corporate transition</b>.
      </>,
      <>
        Gained expertise in{" "}
        <b>
          Web Development basics, Core Java, Spring Framework, Hibernate, and
          Spring Boot
        </b>
        .
      </>,
      <>
        Worked on <b>real-time live projects</b> during the pre-final year of
        college.
      </>,
      <>
        Learned <b>industry best practices</b> and{" "}
        <b>agile methodologies for software development</b>.
      </>,
    ],
  },
];

const WorkExperience = () => {
  return (
    <div className="bg-white dark:bg-gray-900 transition-colors duration-300 py-16 sm:py-18 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h4 className="text-center text-3xl font-semibold text-gray-900 dark:text-white sm:text-4xl mb-4">
          Work Experience 💼
        </h4>
        <p className="mt-2 text-center text-lg font-medium text-gray-600 dark:text-gray-400 max-w-2xl mx-auto mb-16">
          A timeline of my professional journey, detailing roles, key
          contributions, and domain expertise.
        </p>

        <ul className="timeline timeline-snap-icon max-md:timeline-compact timeline-vertical">
          {WORK_EXPERIENCES.map((experience, index) => (
            <WorkExperienceItem
              key={experience.id}
              {...experience}
              position={index % 2 === 0 ? "start" : "end"}
              isCurrent={index === 0}
              prevColor={index > 0 ? WORK_EXPERIENCES[index - 1].color : null}
              hasNext={index < WORK_EXPERIENCES.length - 1}
            />
          ))}
        </ul>
      </div>
    </div>
  );
};

export default WorkExperience;
