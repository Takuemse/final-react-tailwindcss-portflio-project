import { HiOutlineAcademicCap, HiArrowUpRight } from "react-icons/hi2";
import { certificates } from "../data/certificates";
import Section from "../components/ui/Section";
import SectionTitle from "../components/SectionTitle/SectionTitle";

const Certificates = () => {
  return (
    <Section id="certificates">
      <SectionTitle eyebrow="Credentials" title="Certificates" />

      <div className="mt-12 flex flex-col gap-4">
        {certificates.map((cert) => (
          
           <a key={cert.id}
            href={cert.credentialUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 transition-all duration-300 hover:border-[var(--color-accent)]/50"
          >
            <div className="flex items-center gap-4">
              <HiOutlineAcademicCap className="h-6 w-6 text-[var(--color-accent-text)]" />
              <div>
                <h3 className="font-[Space_Grotesk] text-base font-semibold text-[var(--color-text)]">
                  {cert.title}
                </h3>
                <p className="font-[Manrope] text-sm text-[var(--color-text-muted)]">
                  {cert.issuer} · {cert.date}
                </p>
              </div>
            </div>
            <HiArrowUpRight className="h-5 w-5 text-[var(--color-text-muted)] transition-all duration-300 group-hover:text-[var(--color-accent-text)] group-hover:translate-x-1 group-hover:-translate-y-1" />
          </a>
        ))}
      </div>
    </Section>
  );
};

export default Certificates;
