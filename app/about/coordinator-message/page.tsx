
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  GraduationCap,
  Heart,
  Users,
} from "lucide-react";

import "./coordinator-message.css";

export default function CoordinatorMessagePage() {
  return (
    <main className="coordinator-page">

      {/* HERO SECTION */}
      <section className="coordinator-hero">
        <div className="coordinator-hero-image">
          <Image
            src="/images/dc.png"
            alt="D.D. Public School campus"
            fill
            priority
            sizes="100vw"
            className="coordinator-campus-image"
          />
        </div>

        <div className="coordinator-hero-overlay" />

        <div className="coordinator-hero-content">
          <div className="coordinator-breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <Link href="/about">About Us</Link>
            <span>/</span>
            <span>Coordinator's Message</span>
          </div>

          <span className="coordinator-hero-tag">
            LEADERSHIP & GUIDANCE
          </span>

          <h1>Coordinator's Message</h1>

          <p>
            Building a foundation of knowledge, confidence,
            discipline and lifelong learning.
          </p>

          <div className="coordinator-hero-line" />
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="coordinator-intro">
        <div className="coordinator-container">
          <div className="coordinator-intro-grid">

            <div className="coordinator-photo-column">
              <div className="coordinator-photo-frame">
                <Image
                  src="/teachers/HIMANSHU.webp"
                  alt="School Coordinator of D.D. Public School"
                  fill
                  sizes="(max-width: 768px) 90vw, 380px"
                  className="coordinator-person-image"
                />
              </div>

              <div className="coordinator-photo-caption">
                <span className="coordinator-caption-icon">
                  <GraduationCap size={22} />
                </span>

                <div>
                  <strong>School Coordinator</strong>
                  <span>D.D. Public School, Pithuwala</span>
                </div>
              </div>
            </div>

            <article className="coordinator-message-content">
              <span className="coordinator-section-tag">
                A MESSAGE FROM OUR COORDINATOR
              </span>
               <h1>MR. HIMANSHU UNIYAL</h1>
              <h2>
                Every child has the potential to learn,
                grow and achieve.
              </h2>

              <div className="coordinator-heading-line" />

              <p className="coordinator-greeting">
                Dear Parents, Students and Well-wishers,
              </p>

              <p>
              Education is the most powerful tool we can offer our children — not merely to earn a livelihood, but to build character, confidence, and compassion. At our institution, we believe that true education is holistic. It must nurture the mind, strengthen moral values, and prepare students to become responsible,
              </p>

              <p>
               thoughtful, and capable citizens of the world. Our vision goes beyond academic achievement. While scholastic excellence is important, we also focus on developing life skills, creativity, leadership, emotional intelligence, and social responsibility in every learner. In a rapidly changing world,
              </p>

              <p>
            students need not only knowledge, but also adaptability, critical thinking, empathy, and ethical grounding. It is our constant effort to create an environment where students feel safe to ask questions, explore ideas, express themselves, and discover their true potential.
              </p>

              <div className="coordinator-signature">
                <span className="coordinator-signature-stroke" />
                <strong>School Coordinator</strong>
                <span>D.D. Public School, Pithuwala</span>
              </div>
            </article>

          </div>
        </div>
      </section>

      {/* SCHOOL VALUES */}
      <section className="coordinator-values">
        <div className="coordinator-container">

          <div className="coordinator-values-heading">
            <span>OUR COMMITMENT</span>
            <h2>Learning Beyond the Classroom</h2>
            <p>
              We encourage every student to develop knowledge,
              character and confidence through meaningful
              learning experiences.
            </p>
          </div>

          <div className="coordinator-values-grid">

            <div className="coordinator-value-card">
              <div className="coordinator-value-icon">
                <BookOpen size={27} />
              </div>
              <h3>Academic Growth</h3>
              <p>
                Encouraging curiosity, independent thinking
                and a strong foundation of knowledge.
              </p>
            </div>

            <div className="coordinator-value-card">
              <div className="coordinator-value-icon">
                <Heart size={27} />
              </div>
              <h3>Strong Values</h3>
              <p>
                Developing honesty, kindness, discipline
                and respect for others.
              </p>
            </div>

            <div className="coordinator-value-card">
              <div className="coordinator-value-icon">
                <Users size={27} />
              </div>
              <h3>Overall Development</h3>
              <p>
                Supporting creativity, teamwork, confidence
                and participation in activities.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className="coordinator-bottom">
        <div className="coordinator-container">
          <span>DISCOVER THE DDPS EXPERIENCE</span>

          <h2>Learning Today, Leading Tomorrow.</h2>

          <p>
            Together, let us nurture young minds and build
            a brighter future through education.
          </p>

          <Link href="/admissions" className="coordinator-cta">
            Explore Admissions
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>

    </main>
  );
}
