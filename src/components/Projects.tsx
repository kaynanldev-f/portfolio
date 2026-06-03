"use client";

import Image from "next/image";
import { ExternalLink, EarIcon } from "lucide-react";

import ScrollReveal from "./ScrollReveal";

import MaisAlunos from "@/src/assets/MaisAlunos.png";
import ninhoinfantil from "@/src/assets/ninhoinfantil.png";
import PaulaNaves from "@/src/assets/PaulaNaves.png";
import portfolio from "@/src/assets/portfolio.png";

const projects = [
  {
    name: "Instituto Ninho Infantil",
    tech: "React, Tailwind CSS",
    image: ninhoinfantil,
    href: "https://ninhoinfantil.com.br/",
  },
  {
    name: "Mais Alunos",
    tech: "Next.js, TypeScript, Tailwind CSS",
    image: MaisAlunos,
    href: "https://mais-alunos.vercel.app/",
  },
  {
    name: "Portfólio Paula Naves",
    tech: "Next.js, TypeScript, Tailwind CSS",
    image: PaulaNaves,
    href: "https://paula-naves-port.vercel.app/",
  },
  {
    name: "Portfolio Pessoal",
    tech: "Next.js, TypeScript, Tailwind CSS",
    image: portfolio,
    href: "#",
  },
];

export default function Projects() {
  return (
    <section id="projetos" className="py-24 px-4 bg-card/30">
      <div className="container mx-auto max-w-5xl">
        <ScrollReveal>
          <h2 className="section-title text-2xl md:text-4xl font-bold text-gradient bg-clip-text text-transparent text-center mb-14">
            Projetos
          </h2>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, i) => (
            <ScrollReveal key={i} delay={i * 0.1}>
              <div className="group rounded-xl overflow-hidden bg-card glow-border hover-glow transition-all">
                <div className="relative aspect-video overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.name}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-card/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>

                <div className="p-6">
                  <h3 className="font-bold text-foreground text-lg mb-1">
                    {project.name}
                  </h3>

                  <p className="text-primary/80 text-sm font-display mb-5">
                    {project.tech}
                  </p>

                  <div className="flex gap-3">
                    <a
                      href={project.href}
                      className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary text-primary-foreground text-xs font-semibold rounded-lg hover:opacity-90 transition-opacity"
                    >
                      <ExternalLink size={14} />
                      Ver projeto
                    </a>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
