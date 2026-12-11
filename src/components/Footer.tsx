import Image from "next/image";
import { Mail, MapPin, ArrowUpRight } from "lucide-react";
import { caseStudies, services, site, whatsappUrl } from "@/lib/site";

export default function Footer() {
  const wa = whatsappUrl("Hola JAX, me gustaría consultar por un proyecto.");

  return (
    <footer className="bg-scene-900 border-t border-line">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-16">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10">
          <div className="col-span-2 lg:col-span-1">
            <div className="mb-4">
              <Image
                src="/logo.png"
                alt="JAX Technology Solutions"
                width={220}
                height={72}
                className="w-40 h-auto object-contain"
              />
            </div>
            <p className="text-ink-mute text-sm leading-relaxed mb-5 max-w-xs">
              {site.tagline} Software a medida, automatizaciones con n8n e integraciones con IA.
            </p>
            <div className="flex items-center gap-2.5">
              <a
                href={site.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="px-3 py-1.5 rounded-full bg-scene-800 border border-line text-xs font-medium text-ink-soft hover:text-ink hover:border-line-strong transition-colors duration-150"
              >
                LinkedIn
              </a>
              <a
                href={site.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="px-3 py-1.5 rounded-full bg-scene-800 border border-line text-xs font-medium text-ink-soft hover:text-ink hover:border-line-strong transition-colors duration-150"
              >
                GitHub
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-ink font-semibold text-sm mb-4">Servicios</h4>
            <ul className="space-y-2.5">
              {services.map((service) => (
                <li key={service.code}>
                  <a
                    href="#servicios"
                    className="text-ink-mute text-sm hover:text-ink transition-colors duration-150"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#cotizacion"
                  className="text-accent text-sm font-medium hover:underline transition-colors duration-150"
                >
                  Estimador de inversión
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-ink font-semibold text-sm mb-4">Portafolio</h4>
            <ul className="space-y-2.5">
              {caseStudies.map((item) => (
                <li key={item.code}>
                  <a
                    href="#portafolio"
                    className="text-ink-mute text-sm hover:text-ink transition-colors duration-150"
                  >
                    {item.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-ink font-semibold text-sm mb-4">Contacto</h4>
            <ul className="space-y-3 text-sm text-ink-mute">
              <li className="flex items-start gap-2">
                <Mail className="w-4 h-4 mt-0.5 shrink-0 text-ink-soft" />
                <a
                  href={`mailto:${site.email}`}
                  className="hover:text-ink transition-colors duration-150 break-all"
                >
                  {site.email}
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-ink-soft" />
                <span>{site.location}</span>
              </li>
              {wa && (
                <li className="pt-1">
                  <a
                    href={wa}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-ink font-medium hover:text-accent transition-colors duration-150"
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
            <a href="#servicios" className="hover:text-ink transition-colors duration-150">
              Servicios
            </a>
            <a href="#portafolio" className="hover:text-ink transition-colors duration-150">
              Portafolio
            </a>
            <a href="#cotizacion" className="hover:text-ink transition-colors duration-150">
              Inversión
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
