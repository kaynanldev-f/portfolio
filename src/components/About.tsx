"use client";

import { User, Mail, MessageCircle, Phone } from "lucide-react";
import ScrollReveal from "@/src/components/ScrollReveal";

const contactItems = [
  { icon: User, label: "Nome", value: "Kaynan Teixeira" },
  { icon: Mail, label: "E-mail", value: "kaynanldev@gmail.com" },
  { icon: MessageCircle, label: "message", value: "@kaynan_t" },
  { icon: Phone, label: "Telefone", value: "(84) 99692-6834" },
];

export default function About() {
  return (
    <section id="sobre" className="py-24 px-4">
      <div className="container mx-auto max-w-3xl">
        <ScrollReveal>
          <h2 className="section-title text-2xl md:text-4xl font-bold text-gradient bg-clip-text text-transparent text-center mb-14">
            Sobre mim
          </h2>
        </ScrollReveal>
        <ScrollReveal delay={0.1}>
          <p className="text-center text-muted-foreground leading-relaxed mb-14 text-base md:text-lg">
            Meu nome é Kaynan Teixeira, sou estudante de Análise e
            Desenvolvimento de Sistemas. Atualmente sou freelancer como Frontend
            Developer e UI Designer. Desenvolvo interfaces modernas e de alta
            qualidade, concentrado em performance, animações, responsividade e
            SEO.
          </p>
        </ScrollReveal>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {contactItems.map((item, i) => (
            <ScrollReveal key={item.label} delay={0.1 + i * 0.08}>
              <div className="flex flex-col items-center text-center gap-3 p-5 rounded-xl bg-card/50 glow-border hover-glow transition-all">
                <div className="w-12 h-12 rounded-full border border-primary/30 bg-primary/5 flex items-center justify-center">
                  <item.icon size={20} className="text-primary" />
                </div>
                <span className="text-sm font-semibold text-foreground">
                  {item.label}
                </span>
                <span className="text-xs text-muted-foreground whitespace-pre-line">
                  {item.value}
                </span>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
