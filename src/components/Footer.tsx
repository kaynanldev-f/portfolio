import { CircleUser, Phone, Mail } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

export default function Footer() {
  return (
    <footer className="border-t border-border py-10 px-4">
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <span className="font-display text-primary text-sm font-bold">
            {"<Kaynan Dev/>"}
          </span>
          <div className="flex items-center gap-5">
            <a
              href="https://www.linkedin.com/in/kaynan-teixeira-b6288a2a7"
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              <CircleUser size={18} />
            </a>
            <a
              href="https://wa.me/+5584996926834?text=Ol%C3%A1%2C%20em%20que%20posso%20ajudar%3F"
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              <Phone size={18} />
            </a>
            <a
              href="https://mailto:kaynanldev@gmail.com"
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              <Mail size={18} />
            </a>
          </div>
          <span className="text-xs text-muted-foreground">
            © 2026 Kaynan Teixeira. Todos os direitos reservados.
          </span>
        </div>
      </div>
    </footer>
  );
}
