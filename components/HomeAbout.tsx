
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  GraduationCap,
  HeartHandshake,
  Sparkles,
} from "lucide-react";

import "./HomeAbout.css";


export default function HomeAbout() {
  return (
    <section className="home-about-section" aria-labelledby="home-about-title">
      <div className="home-about-container">

        {/* IMAGE SIDE */}
        <div className="home-about-image-side">
          <div className="home-about-image">
            <Image
              src="/images/dm.png"
              alt="D.D. Public School, Pithuwala, Dehradun"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>

          <div className="home-about-image-label">
            <div className="home-about-label-icon">
              <Sparkles size={20} />
            </div>

            <div>
              <strong>Learning with Purpose</strong>
              <span>Growing with Confidence</span>
            </div>
          </div>

          <div className="home-about-image-decoration" />
        </div>

        {/* CONTENT SIDE */}
        <div className="home-about-content">
          <div className="home-about-eyebrow">
            <span />
            ABOUT OUR SCHOOL
          </div>

          <h2 id="home-about-title">
            Shaping Young Minds,
            <br />
            <em>Building Bright Futures.</em>
          </h2>

          <p className="home-about-intro">
            Welcome to D.D. Public School, Pithuwala, Dehradun — a place
            where learning goes beyond textbooks and every student is
            encouraged to discover their potential.
          </p>

          <p className="home-about-description">
            We believe education is about developing knowledge, character,
            creativity and confidence. Our aim is to provide a positive
            learning environment that inspires curiosity, responsibility
            and a lifelong love of learning.
          </p>

        

          {/* BUTTON */}
          <Link href="/about" className="home-about-button">
            <span>Discover Our School</span>
            <span className="home-about-button-icon">
              <ArrowRight size={18} />
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
