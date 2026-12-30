
import {
  ArrowDownToLine,
  FileText,
  GraduationCap,
  School,
  ShieldCheck,
} from "lucide-react";

import PageHero from "@/components/PageHero";
import SectionTitle from "@/components/SectionTitle";
import "./downloads.css";

const documents = [
  {
    number: "01",
    title: "Fee Structure – Class 1 Onwards",
    category: "FEE INFORMATION",
    description:
      "View the fee structure for students from Class 1 onwards. Download the PDF to understand the applicable school fee details.",
    file: "/pdf/fee.pdf",
    icon: GraduationCap,
  },
  {
    number: "02",
    title: "Kindergarten Fee Structure",
    category: "KINDERGARTEN",
    description:
      "Find the fee details for our Kindergarten section. Download the document for information about the applicable fees.",
    file: "/pdf/kind.pdf",
    icon: School,
  },
  {
    number: "03",
    title: "School Affiliation Certificate",
    category: "SCHOOL DOCUMENT",
    description:
      "Access the school's affiliation document for reference and verification. Download the PDF to view the certificate.",
    file: "/downloads/affiliation.pdf",
    icon: ShieldCheck,
  },
];

export default function DownloadsPage() {
  return (
    <main className="downloads-page">
      <PageHero
        eyebrow="DOCUMENTS & RESOURCES"
        title="Downloads"
        description="Access important school documents, fee structures and affiliation information in one convenient place."
      />

      <section className="downloads-section section-pad">
        <div className="container">
          <SectionTitle
            eyebrow="DOWNLOAD CENTRE"
            title="Important Documents"
            description="Find and download essential school documents. All available documents are provided in PDF format for easy access."
            center
          />

          <div className="downloads-grid">
            {documents.map((document) => {
              const Icon = document.icon;

              return (
                <article
                  className="download-card"
                  key={document.number}
                >
                  <div className="download-card-top">
                    <div className="download-icon">
                      <Icon size={27} strokeWidth={1.8} />
                    </div>

                    <span className="download-number">
                      {document.number}
                    </span>
                  </div>

                  <span className="download-category">
                    {document.category}
                  </span>

                  <h3>{document.title}</h3>

                  <p>{document.description}</p>

                  <div className="download-card-footer">
                    <span className="pdf-label">
                      <FileText size={16} />
                      PDF DOCUMENT
                    </span>

                    <a
                      href={document.file}
                      className="download-button"
                      download
                    >
                      Download PDF
                      <ArrowDownToLine size={17} />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="downloads-note">
        <div className="container downloads-note-inner">
          <div className="downloads-note-icon">
            <FileText size={28} />
          </div>

          <div>
            <h3>Need assistance with school documents?</h3>
            <p>
              For further information or assistance regarding fee
              structures and school documentation, please contact
              the school office.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
