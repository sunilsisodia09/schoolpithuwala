
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import "./HomeLeadership.css";

const leaders = [
  {
    role: "LEADERSHIP & VISION",
    title: "Chairman's Message",
    name: "Chairman",
    designation: "D.D. Public School",
    image: "/teachers/chairman.jpeg",
    description:
      "We believe education is much more than academic achievement. It is about building character, nurturing confidence and preparing young minds to become responsible citizens. Our vision is to provide every student with an encouraging environment where they can learn, grow and achieve their fullest potential.",
    href: "/about/chairman-message",
  },
  {
    role: "ACADEMIC EXCELLENCE",
    title: "Principal's Message",
    name: "Principal",
    designation: "D.D. Public School",
    image: "/teachers/prin.webp",
    description:
      "Every child deserves the opportunity to shine. We are committed to creating a positive and inspiring learning environment that encourages curiosity, creativity, discipline and independent thinking. Together, we strive to make every student's school journey meaningful and successful.",
    href: "/about/principal-message",
  },
];

export default function HomeLeadership() {
  return (
    <section className="home-leadership">
      <div className="leadership-container">

        {/* SECTION HEADING */}
        <div className="leadership-heading">
          <span className="leadership-eyebrow">
            OUR LEADERSHIP
          </span>

          <h2>
            Inspiring Minds,
            <em> Shaping Futures.</em>
          </h2>

          <p>
            Meet the leaders whose vision, dedication and guidance
            help shape our educational journey and inspire every
            student to achieve more.
          </p>
        </div>

        {/* LEADERSHIP CARDS */}
        <div className="leadership-grid">
          {leaders.map((leader) => (
            <article
              className="leadership-card"
              key={leader.title}
            >
              {/* PORTRAIT */}
              <div className="leadership-image">
                <Image
                  src={leader.image}
                  alt={leader.title}
                  fill
                  sizes="(max-width: 600px) 100vw, (max-width: 1000px) 50vw, 570px"
                  className="leadership-photo"
                />
              </div>

              {/* CONTENT */}
              <div className="leadership-content">
                <span className="leadership-role">
                  {leader.role}
                </span>

                <h3>{leader.title}</h3>

                <p className="leadership-description">
                  {leader.description}
                </p>

                <div className="leadership-person">
                  <div className="leadership-person-info">
                    <strong>{leader.name}</strong>
                    <span>{leader.designation}</span>
                  </div>

                  <Link
                    href={leader.href}
                    className="leadership-read-more"
                    aria-label={`Read ${leader.title}`}
                  >
                    Read More
                    <ArrowUpRight size={19} />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}
