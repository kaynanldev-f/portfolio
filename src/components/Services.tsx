"use client";

import { Code, Paintbrush, Smartphone } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

const services = [
  {
    icon: Code,
    title: "Criação de sites",
    desc: "Desenvolvimento de sites modernos com as melhores tecnologias do mercado.",
  },
  {
    icon: Paintbrush,
    title: "UI / UX Design",
    desc: "Interfaces intuitivas e visualmente atraentes focadas na experiência do usuário.",
  },
  {
    icon: Smartphone,
    title: "Sites responsivos",
    desc: "Layouts que se adaptam perfeitamente a qualquer tamanho de tela.",
  },
];

export default function Services() {
  return (
    <section id="servicos" className="py-24 px-4">
      <div className="container mx-auto max-w-5xl">
        <ScrollReveal>
          <h2 className="section-title text-2xl md:text-4xl font-bold text-gradient bg-clip-text text-transparent text-center mb-14">
            Serviços
          </h2>
        </ScrollReveal>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <ScrollReveal key={i} delay={i * 0.1}>
              <div className="bg-card rounded-xl p-8 glow-border hover-glow flex flex-col items-start gap-4 h-full group transition-all">
                <div className="w-14 h-14 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <service.icon size={26} className="text-primary" />
                </div>
                <h3 className="font-bold text-foreground text-lg">
                  {service.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {service.desc}
                </p>
                <div className="w-full h-px bg-gradient-to-r from-primary/40 to-transparent mt-auto" />
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
