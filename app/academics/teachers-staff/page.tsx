
import Image from "next/image";
import {
  GraduationCap,
  BookOpen,
  Users,
  Award,
  BriefcaseBusiness,
  Mail,
  Phone,
  Search,
  CheckCircle2,
} from "lucide-react";

import PageHero from "@/components/PageHero";
import SectionTitle from "@/components/SectionTitle";

import "./teacher-staff.css";

type StaffMember = {
  name: string;
  designation: string;
  qualification: string;
  subject?: string;
  classes?: string;
  experience?: string;
  image: string;
};

const teachers: StaffMember[] = [
  {
    name: "Ms. Anjali Rautela",
    designation: " PRT",
    qualification: "B.Sc.",
    subject: "English",
    classes: "Kindergarten",
    experience: "1 year",
    image: "/teachers/Anjali.webp",
  },
  {
    name: "Ms. Mamta Uniyal",
    designation: " Teacher",
    qualification: "M.A. in History, Yoga",
    subject: "Hindi",
    classes: "Class 1 ",
    experience: "1 year",
    image: "/teachers/Mamta.webp",
  },
  {
    name: "Mr. Kamal Kishor Dhasmana",
    designation: "PTI",
    qualification: " B.P.Ed",
    // subject: "Science",
    // classes: "Classes XI – XII",
    experience: "16 years",
    image: "/teachers/Kishor.webp",
  },
  {
    name: "Mr. Pankaj Joshi",
    designation: "TGT",
    qualification: "D.El.Ed.",
    subject: "Hindi",
    // classes: "Classes I – V",
    experience: "1 year",
    image: "/teachers/Pankaj.webp",
  },
  {
    name: "Mr. Praveen Kumar",
    designation: "TGT",
    qualification: "B.Ed., M.A.",
    subject: "English",
    // classes: "Classes I – XII",
    experience: "1 year",
    image: "/teachers/Praveen.webp",
  },
  {
    name: "Ms. Prerna Yadav",
    designation: "School Coordinator",
    qualification: " M.Tech / Early Child Education",
    // subject: "Early Childhood Education",
    // classes: "Nursery – UKG",
    experience: "12 years",
    image: "/teachers/prerna.webp",
  },
  {
    name: "Mrs. Rekha Banushali",
    designation: "Mother Teacher",
    qualification: "M.Com",
    // subject: "Early Childhood Education",
    classes: "LKG",
    experience: "1 years",
    image: "/teachers/Rekha.webp",
  },
  {
    name: "Ms. Prerna Yadav",
    designation: "School Coordinator",
    qualification: " M.Tech / Early Child Education",
    // subject: "Early Childhood Education",
    // classes: "Nursery – UKG",
    experience: "12 years",
    image: "/teachers/Renu.webp",
  },
  {
    name: "Ms. Prerna Yadav",
    designation: "School Coordinator",
    qualification: " M.Tech / Early Child Education",
    // subject: "Early Childhood Education",
    // classes: "Nursery – UKG",
    experience: "12 years",
    image: "/teachers/Rumeet.webp",
  },
  {
    name: "Ms. Prerna Yadav",
    designation: "School Coordinator",
    qualification: " M.Tech / Early Child Education",
    // subject: "Early Childhood Education",
    // classes: "Nursery – UKG",
    experience: "12 years",
    image: "/teachers/Sikha.webp",
  },
   {
    name: "Ms. Prerna Yadav",
    designation: "School Coordinator",
    qualification: " M.Tech / Early Child Education",
    // subject: "Early Childhood Education",
    // classes: "Nursery – UKG",
    experience: "12 years",
    image: "/teachers/Vibha.webp",
  },
   {
    name: "Ms. Prerna Yadav",
    designation: "School Coordinator",
    qualification: " M.Tech / Early Child Education",
    // subject: "Early Childhood Education",
    // classes: "Nursery – UKG",
    experience: "12 years",
    image: "/teachers/Yadvesh.webp",
  },

];



function StaffCard({
  member,
  type,
}: {
  member: StaffMember;
  type: "teacher" | "staff";
}) {
  return (
    <article className="staff-card">
      <div className="staff-card-image">
        <Image
          src={member.image}
          alt={`${member.name} - ${member.designation}`}
          fill
          sizes="(max-width: 600px) 90vw, (max-width: 1000px) 45vw, 30vw"
          className="staff-real-image"
        />

        <span className="staff-card-type">
          {type === "teacher" ? "Teaching Faculty" : "School Staff"}
        </span>
      </div>

      <div className="staff-card-content">
        <span className="staff-designation">{member.designation}</span>

        <h3>{member.name}</h3>

        <div className="staff-info-list">
          <div>
            <GraduationCap size={17} />
            <span>
              <strong>Qualification</strong>
              {member.qualification}
            </span>
          </div>

          {member.subject && (
            <div>
              <BookOpen size={17} />
              <span>
                <strong>Subject</strong>
                {member.subject}
              </span>
            </div>
          )}

          {member.classes && (
            <div>
              <Users size={17} />
              <span>
                <strong>Classes</strong>
                {member.classes}
              </span>
            </div>
          )}

          {member.experience && (
            <div>
              <Award size={17} />
              <span>
                <strong>Experience</strong>
                {member.experience}
              </span>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}

export default function TeacherStaffPage() {
  return (
    <main className="teacher-staff-page">
      <PageHero
        title="Our Teachers & Staff"
        eyebrow="THE PEOPLE BEHIND DDPS"
        description="Meet the dedicated educators and support team who work together to create a positive, inspiring and supportive learning environment."
      />

      {/* INTRO */}
      <section className="staff-intro section-pad">
        <div className="container staff-intro-grid">
          <div>
            <span className="staff-eyebrow">
              <span />
              OUR SCHOOL COMMUNITY
            </span>

            <h2>
              Great teachers inspire
              <em> great futures.</em>
            </h2>

            <p>
              At D.D. Public School, our teachers and staff play
              an important role in every student's educational
              journey. Our team works to create a caring,
              disciplined and engaging environment where
              students are encouraged to learn and grow.
            </p>

            <p>
              From classroom teaching to student support and
              school administration, every member contributes
              to the smooth functioning and development of
              our school community.
            </p>
          </div>

          <div className="staff-intro-highlight">
            <div className="staff-highlight-icon">
              <GraduationCap size={38} />
            </div>

            <h3>Dedicated to Every Learner</h3>

            <p>
              Supporting academic progress, personal growth
              and positive values through guidance and care.
            </p>

            <div className="staff-highlight-bottom">
              <CheckCircle2 size={18} />
              <span>Learning Today, Leading Tomorrow</span>
            </div>
          </div>
        </div>
      </section>

      {/* TEACHING FACULTY */}
      <section className="staff-faculty section-pad">
        <div className="container">
          <SectionTitle
            eyebrow="OUR EDUCATORS"
            title="Meet our teaching faculty."
            description="Our teachers guide students through every stage of learning with subject knowledge, encouragement and dedication."
          />

          <div className="staff-grid">
            {teachers.map((teacher, index) => (
              <StaffCard
                key={`${teacher.image}-${index}`}
                member={teacher}
                type="teacher"
              />
            ))}
          </div>
        </div>
      </section>

 

      {/* OUR VALUES */}
      <section className="staff-values section-pad">
        <div className="container">
          <div className="staff-values-heading">
            <span className="staff-eyebrow">
              <span />
              OUR SHARED COMMITMENT
            </span>

            <h2>
              One team.
              <em> One purpose.</em>
            </h2>

            <p>
              We work together to make every school day
              meaningful and every student's experience
              positive.
            </p>
          </div>

          <div className="staff-values-grid">
            <article>
              <div><BookOpen size={25} /></div>
              <h3>Quality Teaching</h3>
              <p>
                Making learning meaningful through knowledge,
                guidance and encouragement.
              </p>
            </article>

            <article>
              <div><HeartIcon /></div>
              <h3>Care & Respect</h3>
              <p>
                Treating every student with kindness, dignity
                and understanding.
              </p>
            </article>

            <article>
              <div><Users size={25} /></div>
              <h3>Teamwork</h3>
              <p>
                Working together with parents and students
                for a stronger school community.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* CONTACT CTA */}
      <section className="staff-contact-section">
        <div className="container">
          <div className="staff-contact-box">
            <div>
              <span>CONNECT WITH DDPS</span>
              <h2>
                Want to know more about
                <em> our school?</em>
              </h2>
              <p>
                Get in touch with our school office for
                admissions and other enquiries.
              </p>
            </div>

            <div className="staff-contact-actions">
              <a href="tel:01352559361">
                <Phone size={17} />
                Call School
              </a>

              <a href="mailto:ddps.dun@gmail.com">
                <Mail size={17} />
                Email Us
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

function HeartIcon() {
  return <span className="staff-heart-icon">♥</span>;
}
