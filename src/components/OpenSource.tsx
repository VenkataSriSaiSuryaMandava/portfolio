"use client";

import SectionHeading from "@/components/SectionHeading";
import SectionReveal from "@/components/ui/SectionReveal";
import { FiGithub, FiExternalLink } from "react-icons/fi";

const contributions = [
  {
    name: "PyTorch",
    role: "TorchDynamo — Open Source Contributions",
    description:
      "Upstream contributions focused on Python compiler correctness, exception handling, constant folding and CPython compatibility.",
    skills: [
      "Python",
      "TorchDynamo",
      "Compiler Internals",
      "Pytest",
      "Regression Testing"
    ],
    links: [
      {
        title: "Fix missing attribute exception handling",
        number: "#198330",
        url: "https://github.com/pytorch/pytorch/pull/198330"
      },
      {
        title: "Constant folding and observed exceptions",
        number: "#197499",
        url: "https://github.com/pytorch/pytorch/pull/197499"
      },
      {
        title: "CPython 3.13 test migration",
        number: "#197389",
        url: "https://github.com/pytorch/pytorch/pull/197389"
      },
      {
        title: "Improve torch.compile error reporting",
        number: "#198287",
        url: "https://github.com/pytorch/pytorch/pull/198287"
      }
    ],
    all: "https://github.com/pytorch/pytorch/pulls?q=is%3Apr+author%3AVenkataSriSaiSuryaMandava"
  },
  {
    name: "Kubernetes",
    role: "SIG Node & SIG Testing — Open Source Contribution",
    description:
      "Submitted an upstream improvement consolidating legacy test images into agnhost and simplifying end-to-end test infrastructure.",
    skills: [
      "Go",
      "Kubernetes",
      "Docker",
      "Ginkgo",
      "Linux",
      "E2E Testing"
    ],
    links: [
      {
        title: "Migrate ipc-utils usage to agnhost",
        number: "#143535",
        url: "https://github.com/kubernetes/kubernetes/pull/143535"
      }
    ],
    all: "https://github.com/kubernetes/kubernetes/pulls?q=is%3Apr+author%3AVenkataSriSaiSuryaMandava"
  }
];

export default function OpenSource() {
  return (
    <section
      id="opensource"
      className="py-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto"
    >
      <SectionReveal>
        <SectionHeading
          title="Open Source Contributions"
          subtitle="Engineering contributions to widely used software ecosystems"
        />
      </SectionReveal>

      <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
        {contributions.map((item, idx) => (
          <SectionReveal
            key={item.name}
            className="h-full"
          >
            <article
              data-accent={idx}
              className="card-surface card-hover p-6 h-full flex flex-col"
            >
              <div className="flex items-center gap-3">
                <FiGithub className="text-xl text-primary" />
                <h3 className="text-xl font-semibold">
                  {item.name}
                </h3>
              </div>

              <p className="mt-2 text-sm font-medium text-primary">
                {item.role}
              </p>

              <p className="mt-4 text-sm leading-relaxed text-gray-700 dark:text-gray-300">
                {item.description}
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {item.skills.map(skill => (
                  <span
                    key={skill}
                    className="text-xs px-3 py-1 rounded-full bg-gray-100/70 dark:bg-gray-900/60"
                  >
                    {skill}
                  </span>
                ))}
              </div>

              <div className="mt-5 space-y-3">
                {item.links.map(link => (
                  <a
                    key={link.number}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-3 text-sm border-b border-gray-200/60 dark:border-gray-800/60 pb-3 hover:text-primary transition-colors"
                  >
                    <span>
                      <span className="font-medium">
                        {link.number}
                      </span>
                      {" "}{link.title}
                    </span>
                    <FiExternalLink className="shrink-0" />
                  </a>
                ))}
              </div>

              <div className="mt-auto pt-6">
                <a
                  href={item.all}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-medium text-primary"
                >
                  View contributions
                  <FiExternalLink />
                </a>
              </div>
            </article>
          </SectionReveal>
        ))}
      </div>
    </section>
  );
}
