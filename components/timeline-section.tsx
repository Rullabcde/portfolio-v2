"use client";

import BlurFade from "@/components/ui/blur-fade";
import { ExternalLink } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

interface Role {
  title: string;
  date: string;
  description?: string;
}

interface Experience {
  org: string;
  type?: string;
  logo: string;
  roles: Role[];
}

const experiences: Experience[] = [
  {
    org: "PT eBdesk Teknologi",
    type: "Contract",
    logo: "/ebdesk.png",
    roles: [
      {
        title: "Site Reliability Engineer",
        date: "Dec 2026 - Present",
        description: "Running Kubernetes and CI/CD, operating Kafka, RabbitMQ, and PostgreSQL, and building data pipelines and a lakehouse on Lakekeeper. Also deploying models with vLLM on Kubernetes.",
      },
      {
        title: "Data Center System Operator",
        date: "Jul 2026 - Nov 2026",
        description: "Maintained servers and hardware, managed Elasticsearch, and built one monitoring dashboard that covers the whole setup.",
      },
      {
        title: "Site Reliability Engineer",
        date: "May 2026 - Jul 2026",
      },
    ],
  },
  {
    org: "PT Jetorbit Teknologi Indonesia",
    type: "Internship",
    logo: "/jetorbit.jpg",
    roles: [
      {
        title: "Junior System Administrator",
        date: "May 2025 - Feb 2026",
        description: "Managed server infrastructure and uptime, and set up automated backups and monitoring.",
      },
    ],
  },
  {
    org: "SMK Negeri 2 Yogyakarta",
    logo: "/smk2yk.jpeg",
    roles: [
      {
        title: "Sistem Informasi Jaringan dan Aplikasi",
        date: "2022 - 2026",
        description: "Studied Linux administration, cloud networking, and infrastructure automation.",
      },
    ],
  },
];

const certifications = [
  {
    title: "Belajar Dasar Google Cloud",
    issuer: "Dicoding Indonesia",
    link: "https://www.dicoding.com/certificates/4EXG3DO4DZRL",
    logo: "/dicoding.png",
  },
  {
    title: "Belajar Dasar AI",
    issuer: "Dicoding Indonesia",
    link: "https://www.dicoding.com/certificates/JMZVVRLJ3ZN9",
    logo: "/dicoding.png",
  },
  {
    title: "Belajar Jaringan Komputer untuk Pemula",
    issuer: "Dicoding Indonesia",
    link: "https://www.dicoding.com/certificates/1OP82K86LPQK",
    logo: "/dicoding.png",
  },
  {
    title: "Belajar Dasar-Dasar DevOps",
    issuer: "Dicoding Indonesia",
    link: "https://www.dicoding.com/certificates/1RXYE87VKZVM",
    logo: "/dicoding.png",
  },
  {
    title: "AI Praktis untuk Produktivitas",
    issuer: "Dicoding Indonesia",
    link: "https://www.dicoding.com/certificates/6RPNRMD78X2M",
    logo: "/dicoding.png",
  },
];

export function TimelineSection() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="container mx-auto max-w-5xl px-4 py-24 md:py-32"
    >
      <div className="mb-14 flex flex-col items-center justify-center gap-4 text-center">
        <BlurFade delay={0.2} inView>
          <div className="inline-block rounded-lg bg-neutral-100 px-3 py-1 text-sm dark:bg-neutral-800">
            Career &amp; Education
          </div>
        </BlurFade>
        <BlurFade delay={0.3} inView>
          <h2 id="experience-heading" className="text-3xl font-bold tracking-tighter sm:text-5xl">
            My Journey
          </h2>
        </BlurFade>
      </div>

      <div className="grid gap-16 md:grid-cols-2 lg:gap-20">
        {/* Experience Column */}
        <div>
          <BlurFade delay={0.4} inView>
            <h3 className="mb-8 text-sm font-semibold uppercase tracking-widest text-neutral-500 dark:text-neutral-400">
              Experience
            </h3>
          </BlurFade>

          <ol className="relative ml-3 space-y-10 border-l border-neutral-200 dark:border-neutral-800">
            {experiences.map((item, index) => (
              <li key={item.org}>
                <BlurFade delay={0.4 + index * 0.1} inView>
                  <div className="relative pl-8">
                    <span
                      aria-hidden="true"
                      className="absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full border border-neutral-200 bg-white ring-4 ring-white transition-colors dark:border-neutral-800 dark:bg-neutral-950 dark:ring-background"
                    />

                    <div className="flex gap-4">
                      <Image
                        src={item.logo}
                        alt=""
                        width={80}
                        height={48}
                        sizes="80px"
                        className="h-12 w-auto shrink-0 rounded-lg bg-white object-contain"
                      />
                      <div className="flex flex-col gap-3">
                        <div>
                          <h4 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">
                            {item.org}
                          </h4>
                          {item.type && (
                            <p className="text-sm text-neutral-500 dark:text-neutral-400">
                              {item.type}
                            </p>
                          )}
                        </div>
                        <ul className="space-y-5">
                          {item.roles.map((role) => (
                            <li key={role.date}>
                              <h5 className="text-sm font-medium text-neutral-800 dark:text-neutral-200">
                                {role.title}
                              </h5>
                              <p className="mt-0.5 text-xs text-neutral-500 dark:text-neutral-400">
                                {role.date}
                              </p>
                              {role.description && (
                                <p className="mt-2 text-sm leading-relaxed text-neutral-500 dark:text-neutral-400">
                                  {role.description}
                                </p>
                              )}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </BlurFade>
              </li>
            ))}
          </ol>
        </div>

        {/* Certifications Column */}
        <div>
          <BlurFade delay={0.5} inView>
            <h3 className="mb-8 text-sm font-semibold uppercase tracking-widest text-neutral-500 dark:text-neutral-400">
              Certifications
            </h3>
          </BlurFade>

          <ul className="space-y-3">
            {certifications.map((cert, index) => (
              <li key={cert.link}>
                <BlurFade delay={0.5 + index * 0.1} inView>
                  <Link
                    href={cert.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-4 rounded-xl border border-neutral-200 bg-white p-4 transition-all hover:border-neutral-300 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary dark:border-neutral-800 dark:bg-transparent dark:hover:border-neutral-700 dark:hover:bg-neutral-900"
                  >
                    <Image
                      src={cert.logo}
                      alt=""
                      width={40}
                      height={40}
                      sizes="40px"
                      className="shrink-0 rounded-lg object-cover"
                    />
                    <div className="flex flex-1 flex-col gap-0.5">
                      <div className="flex items-center justify-between gap-4">
                        <h4 className="font-medium text-neutral-900 transition-colors dark:text-neutral-100">
                          {cert.title}
                        </h4>
                        <ExternalLink
                          aria-hidden="true"
                          className="h-4 w-4 shrink-0 -translate-x-1 text-neutral-400 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100"
                        />
                      </div>
                      <p className="text-sm text-neutral-500 dark:text-neutral-400">
                        {cert.issuer}
                      </p>
                    </div>
                  </Link>
                </BlurFade>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
