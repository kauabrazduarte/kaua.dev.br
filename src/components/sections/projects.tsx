import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { Section } from "@/components/section";
import type { Locale } from "@/i18n/routing";

interface Project {
  name: string;
  logo: string;
  url: string;
  description: Record<Locale, string>;
}

const PROJECTS: Project[] = [
  {
    name: "Kodarte",
    logo: "/projects/kodarte-logo.svg",
    url: "https://kodarte.dev",
    description: {
      pt: "Minha empresa de criação de software e sistemas sob medida para transformar ideias em soluções digitais.",
      en: "My software company, building custom software and systems that turn ideas into digital solutions.",
      es: "Mi empresa de desarrollo de software y sistemas a medida para convertir ideas en soluciones digitales.",
      zh: "我的软件公司，开发定制软件与系统，将想法转化为数字解决方案。",
    },
  },
  {
    name: "Riggr",
    logo: "/projects/riggr-bimi.svg",
    url: "https://getriggr.app",
    description: {
      pt: "Canvas de IA com diferentes tipos de nós e integrações, que conecta vários agentes por meio do ACP.",
      en: "An AI canvas with different node types and integrations, connecting multiple agents through ACP.",
      es: "Un canvas de IA con distintos tipos de nodos e integraciones que conecta varios agentes mediante ACP.",
      zh: "一个支持多种节点和集成的 AI 画布，通过 ACP 连接多个智能体。",
    },
  },
];

export function ProjectsSection() {
  const t = useTranslations("projects");
  const locale = useLocale() as Locale;

  return (
    <Section
      id="projects"
      kicker={t("kicker")}
      title={t("title")}
      subtitle={t("subtitle")}
    >
      <ul className="space-y-7">
        {PROJECTS.map((project) => (
          <li key={project.name}>
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-start gap-4 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
            >
              <div className="flex size-12 shrink-0 items-center justify-center rounded-xl border border-border bg-white p-1.5 dark:bg-black">
                <Image
                  src={project.logo}
                  alt=""
                  width={36}
                  height={36}
                  className="size-full object-contain"
                />
              </div>
              <div>
                <h3 className="font-mono text-sm font-medium text-foreground group-hover:underline">
                  {project.name} <span aria-hidden="true">↗</span>
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  {project.description[locale]}
                </p>
              </div>
            </a>
          </li>
        ))}
      </ul>
    </Section>
  );
}
