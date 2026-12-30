
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  BookOpen,
  Heart,
  Lightbulb,
  GraduationCap,
  Quote,
  Users,
} from "lucide-react";

import "./principal-message.css";

export default function PrincipalMessagePage() {
  return (
    <main className="principal-page">

      {/* HERO SECTION */}
      <section className="principal-hero">
        <div className="principal-hero-image">
          <Image
            src="/images/dc.png"
            alt="D.D. Public School campus"
            fill
            priority
            sizes="100vw"
            className="principal-campus-image"
          />
        </div>

        <div className="principal-hero-overlay" />

        <div className="principal-hero-content">
          <nav className="principal-breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <Link href="/about">About Us</Link>
            <span>/</span>
            <span>Principal's Message</span>
          </nav>

          <span className="principal-hero-eyebrow">
            LEADERSHIP & EDUCATION
          </span>

          <h1>Principal's Message</h1>

          <p>
            Inspiring young minds through knowledge, values
            and meaningful learning.
          </p>

          <div className="principal-hero-line" />
        </div>
      </section>

      {/* PRINCIPAL MESSAGE */}
      <section className="principal-message-section">
        <div className="container principal-message-layout">

          {/* PRINCIPAL PROFILE */}
          <aside className="principal-profile">

            <div className="principal-photo">
              <Image
                src="/teachers/prin.webp"
                alt="Principal of D.D. Public School, Pithuwala"
                fill
                sizes="(max-width: 768px) 90vw, 380px"
                className="principal-person-image"
              />
            </div>

            <div className="principal-profile-info">
              <span className="principal-profile-tag">
                ACADEMIC LEADERSHIP
              </span>

              <div className="principal-profile-icon">
                <GraduationCap size={22} />
              </div>

              <h2>Principal</h2>

              <p>D.D. Public School, Pithuwala</p>

              <div className="principal-profile-divider" />

              <span className="principal-profile-motto">
                Learning Today,
                <br />
                Leading Tomorrow.
              </span>
            </div>

          </aside>

          {/* MESSAGE CONTENT */}
          <article className="principal-content">

            <span className="principal-eyebrow">
              A MESSAGE FROM OUR PRINCIPAL
            </span>
              <h1>MS. VINEETA TOMAR</h1>
            <h2>
              Every child has the potential to achieve greatness.
            </h2>

            <div className="principal-heading-line" />

            <div className="principal-quote-icon">
              <Quote size={25} />
            </div>

            <p className="principal-greeting">
           Education, in its truest sense, is not merely about academic achievement; it is about nurturing happy, confident, and compassionate individuals. My vision for education is to ensure that every child realizes that happiness is their right and that learning should be a joyful journey rather than a source of stress.
            </p>

            <p>
          While academic excellence remains important, it is the development of core values, character, and essential life skills that truly empowers a learner to navigate the challenges and opportunities that life presents. Resilience, empathy, critical thinking, adaptability, and integrity are qualities that prepare children not only for examinations but for life itself.
            </p>

            <p>
           In today's rapidly changing world, particularly for Generation Alpha, children face unprecedented levels of stress, distractions, and competition. It is therefore imperative that we, as educators, parents, and all stakeholders, work together with a shared sense of purpose to create a supportive environment where children can thrive emotionally, socially, and intellectually.

            </p>

            <p>
          Building responsible and productive global citizens requires far more than formal education alone. It demands a collective commitment to safeguarding childhood, fostering well-being, and encouraging every child to discover their unique potential without fear or undue pressure.

            </p>

            <p>
          As we continue this journey together, let us strive to create a learning community where every child feels valued, inspired, and empowered to become the very best version of themselves.
            </p>

         

            {/* SIGNATURE */}
            <div className="principal-signature">
              <span className="principal-signature-line" />

              <strong>Principal</strong>

              <span>D.D. Public School, Pithuwala</span>
            </div>

          </article>
        </div>
      </section>

      {/* EDUCATIONAL VALUES */}
      <section className="principal-values-section">
        <div className="container">

          <div className="principal-section-heading">
            <span>OUR EDUCATIONAL APPROACH</span>

            <h2>
              Learning that prepares students for life.
            </h2>

            <p>
              We believe in nurturing capable, confident and
              responsible individuals through education,
              values and meaningful experiences.
            </p>
          </div>

          <div className="principal-values-grid">

            <article className="principal-value-card">
              <div className="principal-value-icon">
                <BookOpen size={28} />
              </div>

              <h3>Meaningful Learning</h3>

              <p>
                Developing knowledge, understanding and curiosity
                through engaging educational experiences.
              </p>
            </article>

            <article className="principal-value-card">
              <div className="principal-value-icon">
                <Heart size={28} />
              </div>

              <h3>Character Building</h3>

              <p>
                Encouraging kindness, honesty, discipline,
                empathy and respect for others.
              </p>
            </article>

            <article className="principal-value-card">
              <div className="principal-value-icon">
                <Lightbulb size={28} />
              </div>

              <h3>Creative Thinking</h3>

              <p>
                Inspiring students to ask questions, explore ideas
                and find thoughtful solutions.
              </p>
            </article>

            <article className="principal-value-card">
              <div className="principal-value-icon">
                <Users size={28} />
              </div>

              <h3>Collaborative Growth</h3>

              <p>
                Building teamwork, communication and positive
                relationships among students and teachers.
              </p>
            </article>

          </div>
        </div>
      </section>

      {/* ADMISSIONS CTA */}
      <section className="principal-cta-section">
        <div className="container principal-cta-inner">

          <div className="principal-cta-content">
            <span>JOIN THE DDPS COMMUNITY</span>

            <h2>
              Let's shape a brighter future together.
            </h2>

            <p>
              Discover our learning environment and explore
              opportunities for your child's growth.
            </p>
          </div>

          <Link
            href="/admissions"
            className="principal-cta-button"
          >
            Explore Admissions
            <ArrowUpRight size={19} />
          </Link>

        </div>
      </section>

      {/* BACK LINK */}
      <div className="container principal-back">
        <Link href="/about">
          <ArrowLeft size={17} />
          Back to About Us
        </Link>
      </div>

    </main>
  );
}
