import { Mail, MapPin, ArrowUpRight } from "lucide-react";
import MetallicPaint from "@/components/MetallicPaint";
import { services, site, whatsappUrl } from "@/lib/site";

export default function Footer() {
  const wa = whatsappUrl("Hola JAX, me gustaría consultar por un proyecto.");

  return (
    <footer className="bg-lead-surface border-t border-line">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-10">
          <div className="col-span-2 lg:col-span-1">
            <div className="mb-4 w-44 h-14">
              <MetallicPaint
                imageSrc="/logo.png"
                color="#ffffff"
                density={2}
                softness={0.14}
                dispersion={0.06}
                distortion={0.05}
                edgeBend={0.6}
                scale={0.92}
                speed={0.7}
                mouseTilt={0.5}
                intro={false}
              />
            </div>
            <p className="text-ink-mute text-sm leading-relaxed mb-5 max-w-xs">
              {site.tagline} Software a medida, automatizaciones mediante APIs e integraciones con IA.
            </p>
            <div className="flex items-center gap-2.5">
              <a
                href={site.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="px-3 py-1.5 rounded-full bg-scene-950/75 border border-line text-xs font-medium text-ink-soft hover:text-ink hover:border-line-strong transition-colors duration-150"
              >
                LinkedIn
              </a>
              <a
                href={site.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="px-3 py-1.5 rounded-full bg-scene-950/75 border border-line text-xs font-medium text-ink-soft hover:text-ink hover:border-line-strong transition-colors duration-150"
              >
                GitHub
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-ink font-semibold text-sm mb-4">Soluciones</h4>
            <ul className="space-y-2.5">
              {services.map((service) => (
                <li key={service.code}>
                  <a
                    href="#soluciones"
                    className="text-ink-mute text-sm hover:text-ink transition-colors duration-150"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#faq"
                  className="text-accent hover:text-accent-hover text-sm font-medium hover:underline transition-colors duration-150"
                >
                  Preguntas frecuentes
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-ink font-semibold text-sm mb-4">Contacto</h4>
            <ul className="space-y-3 text-sm text-ink-mute">
              <li className="flex items-start gap-2">
                <Mail className="w-4 h-4 mt-0.5 shrink-0 text-accent" />
                <a
                  href={`mailto:${site.email}`}
                  className="hover:text-ink transition-colors duration-150 break-all"
                >
                  {site.email}
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-accent" />
                <span>{site.location}</span>
              </li>
              {wa && (
                <li className="pt-1">
                  <a
                    href={wa}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-accent font-medium hover:text-accent-hover transition-colors duration-150"
                  >
                    <span>WhatsApp Business</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-line flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-ink-mute text-xs">
            &copy; {new Date().getFullYear()} {site.name} — {site.legalSubtitle}. Todos los derechos reservados.
          </p>
          <div className="flex gap-5 text-xs text-ink-mute">
            <a href="#nosotros" className="hover:text-ink transition-colors duration-150">
              Nosotros
            </a>
            <a href="#soluciones" className="hover:text-ink transition-colors duration-150">
              Soluciones
            </a>
            <a href="#faq" className="hover:text-ink transition-colors duration-150">
              FAQ
            </a>
            <a href="#contacto" className="hover:text-ink transition-colors duration-150">
              Contacto
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
