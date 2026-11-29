import {
  ArrowUpRight,
  BookOpen,
  BriefcaseBusiness,
  Check,
  Compass,
  GraduationCap,
  HandHeart,
  Mail,
  MapPin,
  Monitor,
  Presentation,
  School,
  Sparkles,
  UsersRound,
} from "lucide-react";
import Reveal from "./Reveal";

function SectionHeading({
  number,
  label,
  title,
  italic,
}: {
  number: string;
  label: string;
  title: string;
  italic?: string;
}) {
  return (
    <div className="section-heading">
      <div className="heading-kicker">
        <span className="section-number">{number}</span>
        <span className="kicker-rule" />
        <span>{label}</span>
      </div>
      <h2>
        {title} {italic && <em>{italic}</em>}
      </h2>
    </div>
  );
}

export function About() {
  return (
    <Reveal className="about-section section-pad" id="about">
      <div className="page-width">
        <div className="about-grid">
          <div className="about-heading-column">
            <SectionHeading number="01" label="A little about me" title="Learning about" italic="the world." />
            <p className="about-subtitle">
              And about how to help others see it differently.
            </p>
            <div className="about-photo-stack">
              <img
                src="/assets/mili-das-academic-portrait.jpg"
                alt="Mili Das, pictured in traditional attire"
                width="768"
                height="1024"
                loading="lazy"
                decoding="async"
              />
              <span className="about-photo-caption">A student, a teacher in the making.</span>
              <span className="about-photo-mark" aria-hidden="true">
                M.
              </span>
            </div>
          </div>
          <div className="about-body">
            <p className="about-lead">
              I&apos;m Mili, a Geography honours student and a future educator, finding inspiration
              in the connections between people, places, and possibility.
            </p>
            <p>
              I am in the final year of my B.A. B.Ed. at the Regional Institute of Education,
              Bhubaneswar. Growing up in Kharagpur, West Bengal, I have always been drawn to how our
              surroundings shape our stories—and to the power of education to open new ways of seeing.
            </p>
            <p>
              Teaching internships and practical coursework are helping me bring that curiosity into
              the classroom. Through thoughtful lesson planning, teaching-learning materials, and
              classroom assessments, I am learning to make Geography approachable, relevant, and
              meaningful for every learner.
            </p>
            <div className="personal-details">
              <div>
                <span className="detail-label">Born</span>
                <span>28 July 2005</span>
              </div>
              <div>
                <span className="detail-label">From</span>
                <span>Kharagpur, West Bengal</span>
              </div>
              <div>
                <span className="detail-label">Currently</span>
                <span>Final year, B.A. B.Ed.</span>
              </div>
            </div>
            <div className="teaching-manifesto">
              <span className="manifesto-mark">&ldquo;</span>
              <p>
                I believe every student has a world waiting to be discovered; a great teacher helps
                them find it.
              </p>
              <span className="manifesto-credit">What I hope to bring to every classroom</span>
            </div>
            <div className="about-hobbies">
              <span className="detail-label">When I&apos;m not studying</span>
              <div className="hobby-chips">
                <span>Dancing</span>
                <span>Reading books</span>
                <span>Cultural activities</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Reveal>
  );
}

const education = [
  {
    period: "Completed",
    level: "Class X",
    score: "89%",
    description: "A strong foundation for the learning journey ahead.",
    icon: <BookOpen size={19} aria-hidden="true" />,
  },
  {
    period: "Completed",
    level: "Class XII",
    score: "92%",
    description: "The achievement that strengthened my academic ambitions.",
    icon: <GraduationCap size={19} aria-hidden="true" />,
  },
  {
    period: "Final year",
    level: "B.A. B.Ed.",
    score: "Geography honours",
    description: "Regional Institute of Education, Bhubaneswar.",
    icon: <Compass size={19} aria-hidden="true" />,
  },
];

export function Education() {
  return (
    <Reveal className="education-section section-pad" id="education">
      <div className="page-width">
        <SectionHeading
          number="02"
          label="The academic journey"
          title="Learning with"
          italic="purpose."
        />
        <p className="section-intro">
          Each chapter has brought me closer to the educator I hope to become.
        </p>
        <div className="education-cards">
          {education.map((item, index) => (
            <article className={`education-card education-card-${index + 1}`} key={item.level}>
              <div className="education-card-top">
                <span className="education-icon">{item.icon}</span>
                <span className="education-period">{item.period}</span>
              </div>
              <span className="education-score">{item.score}</span>
              <h3>{item.level}</h3>
              <p>{item.description}</p>
              <span className="education-card-index">
                0{index + 1} <span>—</span> A foundation
              </span>
            </article>
          ))}
        </div>
        <div className="institution-ribbon">
          <School size={19} aria-hidden="true" />
          <span>
            <strong>My institution</strong> Regional Institute of Education, Bhubaneswar
          </span>
          <span className="ribbon-accent">B.A. B.Ed. &nbsp;·&nbsp; Final year</span>
        </div>
      </div>
    </Reveal>
  );
}

const experiences = [
  {
    number: "01",
    icon: <Presentation size={20} aria-hidden="true" />,
    title: "Teaching internships",
    text: "Taking part in school-based teaching internships and practical activities as part of my teacher education.",
  },
  {
    number: "02",
    icon: <UsersRound size={20} aria-hidden="true" />,
    title: "Classroom practice",
    text: "Building confidence in classroom interaction, learner engagement, and creating a supportive learning environment.",
  },
  {
    number: "03",
    icon: <BookOpen size={20} aria-hidden="true" />,
    title: "Lessons & learning materials",
    text: "Preparing Geography lesson plans and teaching-learning materials (TLMs) to make topics clearer and more engaging.",
  },
  {
    number: "04",
    icon: <Check size={20} aria-hidden="true" />,
    title: "Thoughtful assessment",
    text: "Developing classroom assessments to check understanding and support meaningful learning.",
  },
];

export function Experience() {
  return (
    <Reveal className="experience-section section-pad" id="experience">
      <div className="page-width">
        <div className="experience-grid">
          <div className="experience-heading-column">
            <SectionHeading
              number="04"
              label="Learning by doing"
              title="The classroom is"
              italic="my next teacher."
            />
            <p className="section-intro">
              Teacher education is most meaningful when the learning meets real classrooms. My
              internships and practical work give me the chance to listen, observe, prepare, and grow.
            </p>
            <div className="experience-environments">
              <div className="environment-item">
                <span className="environment-icon">
                  <School size={17} aria-hidden="true" />
                </span>
                <span>
                  <strong>Diverse school environments</strong>
                  <span>Learning alongside different school communities and cultural backgrounds.</span>
                </span>
              </div>
              <div className="environment-item">
                <span className="environment-icon">
                  <HandHeart size={17} aria-hidden="true" />
                </span>
                <span>
                  <strong>Multicultural programmes</strong>
                  <span>Participating in cultural programmes and shared learning activities.</span>
                </span>
              </div>
            </div>
          </div>
          <div className="experience-visual">
            <div className="experience-map" aria-hidden="true">
              <span>FIELD NOTES</span>
              <span>LEARNING IN PROGRESS</span>
              <span>BHUBANESWAR&nbsp; · &nbsp;ODISHA</span>
            </div>
            <div className="experience-note">
              <span className="detail-label">In the making</span>
              <strong>Every classroom brings a new perspective.</strong>
              <span>
                This space is ready for internship photographs, teaching materials, and classroom
                projects.
              </span>
            </div>
          </div>
        </div>
        <div className="experience-cards">
          {experiences.map((item) => (
            <article className="experience-card" key={item.number}>
              <span className="experience-card-number">{item.number}</span>
              <span className="experience-icon">{item.icon}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </div>
    </Reveal>
  );
}

const skillGroups = [
  {
    title: "In the classroom",
    icon: <Presentation size={18} aria-hidden="true" />,
    items: ["Classroom management", "Lesson planning", "Teaching strategies", "Classroom interaction"],
  },
  {
    title: "With people",
    icon: <UsersRound size={18} aria-hidden="true" />,
    items: ["Communication", "Interpersonal skills", "Leadership", "Teamwork"],
  },
  {
    title: "In every project",
    icon: <Sparkles size={18} aria-hidden="true" />,
    items: ["Creativity & problem-solving", "Time management", "Presentation", "Organisation"],
  },
  {
    title: "Digital foundations",
    icon: <Monitor size={18} aria-hidden="true" />,
    items: ["Basic computer skills", "Digital presentations", "Learning material development"],
  },
];

export function Skills() {
  return (
    <Reveal className="skills-section section-pad" id="skills">
      <div className="page-width">
        <SectionHeading
          number="05"
          label="What I bring"
          title="Grounded skills,"
          italic="growing every day."
        />
        <p className="section-intro">
          A mix of thoughtful planning, an openness to learning, and care for the people in the room.
        </p>
        <div className="skill-groups">
          {skillGroups.map((group) => (
            <article className="skill-group" key={group.title}>
              <span className="skill-group-icon">{group.icon}</span>
              <h3>{group.title}</h3>
              <ul>
                {group.items.map((skill) => (
                  <li key={skill}>
                    <span className="skill-bullet" aria-hidden="true" />
                    {skill}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </Reveal>
  );
}

const interests = [
  {
    label: "A little rhythm",
    title: "Dancing",
    description: "A way to express, connect with culture, and make room for joy.",
    className: "interest-dance",
    symbol: "01",
  },
  {
    label: "Always another page",
    title: "Reading",
    description: "Discovering new perspectives, one book and one idea at a time.",
    className: "interest-reading",
    symbol: "02",
  },
  {
    label: "A shared celebration",
    title: "Cultural activities",
    description: "Taking part in the traditions and programmes that bring people together.",
    className: "interest-culture",
    symbol: "03",
  },
];

export function Interests() {
  return (
    <Reveal className="interests-section section-pad" id="interests">
      <div className="page-width">
        <SectionHeading
          number="06"
          label="Beyond the classroom"
          title="What keeps"
          italic="me curious."
        />
        <p className="section-intro">
          The people, stories, and creative moments that keep shaping how I see the world.
        </p>
        <div className="interests-grid">
          {interests.map((interest) => (
            <article className={`interest-card ${interest.className}`} key={interest.title}>
              <div className="interest-illustration" aria-hidden="true">
                <span className="interest-illustration-number">{interest.symbol}</span>
                <span className="interest-illustration-circle" />
                <span className="interest-illustration-letter">
                  {interest.title.charAt(0)}
                </span>
                <span className="interest-illustration-note">{interest.label}</span>
              </div>
              <div className="interest-copy">
                <span className="detail-label">{interest.label}</span>
                <h3>{interest.title}</h3>
                <p>{interest.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </Reveal>
  );
}

const goals = [
  "Pursue an M.A. in Geography.",
  "Aim for admission to JNU's M.A. Geography programme in 2027.",
  "Prepare for competitive examinations.",
  "Grow into a career as a Geography teacher.",
  "Continue developing my teaching, research, and professional skills.",
  "Contribute positively to education.",
];

export function Vision() {
  return (
    <Reveal className="vision-section section-pad" id="vision">
      <div className="vision-contour" aria-hidden="true" />
      <div className="page-width vision-layout">
        <div className="vision-intro">
          <SectionHeading
            number="07"
            label="Looking ahead"
            title="The work begins"
            italic="with a vision."
          />
          <p>
            My next steps start with learning. Here&apos;s where I hope the journey will take me.
          </p>
          <span className="vision-compass" aria-hidden="true">
            <Compass size={56} strokeWidth={0.85} />
          </span>
        </div>
        <div className="vision-goals">
          {goals.map((goal, index) => (
            <div className="vision-goal" key={goal}>
              <span className="goal-index">0{index + 1}</span>
              <p>{goal}</p>
              <ArrowUpRight size={16} aria-hidden="true" />
            </div>
          ))}
          <blockquote className="vision-statement">
            <span>My vision</span>
            <p>
              My vision is to become an educator who inspires curiosity, encourages critical thinking,
              and makes learning meaningful for every student.
            </p>
          </blockquote>
        </div>
      </div>
    </Reveal>
  );
}

export function Achievements() {
  return (
    <Reveal className="achievement-section section-pad" id="achievements">
      <div className="page-width">
        <SectionHeading
          number="03"
          label="Milestones & experience"
          title="Small steps,"
          italic="meaningful progress."
        />
        <article className="ctet-card">
          <div className="ctet-seal">
            <GraduationCap size={31} strokeWidth={1.3} aria-hidden="true" />
          </div>
          <div className="ctet-copy">
            <span className="ctet-label">A teaching milestone</span>
            <h3>CTET Paper II</h3>
            <p>
              Qualified — an important step in my journey toward a future in Geography education.
            </p>
          </div>
          <span className="ctet-qualified">
            <Check size={15} aria-hidden="true" /> Qualified
          </span>
          <div className="ctet-side-note">A foundation for the journey ahead</div>
        </article>
        <div className="achievement-grid">
          <article className="achievement-item">
            <span className="achievement-index">01</span>
            <strong>Consistent academics</strong>
            <p>Maintaining a good academic record throughout my studies.</p>
          </article>
          <article className="achievement-item">
            <span className="achievement-index">02</span>
            <strong>Teaching in practice</strong>
            <p>Participating in teaching internships and practical activities.</p>
          </article>
          <article className="achievement-item">
            <span className="achievement-index">03</span>
            <strong>Learning across cultures</strong>
            <p>Taking part in multicultural programmes and experiencing diverse school environments.</p>
          </article>
          <article className="achievement-item">
            <span className="achievement-index">04</span>
            <strong>Prepared to teach</strong>
            <p>Creating lesson plans, teaching-learning materials, and classroom assessments.</p>
          </article>
        </div>
      </div>
    </Reveal>
  );
}

export function Contact() {
  return (
    <Reveal className="contact-section section-pad" id="contact">
      <div className="page-width">
        <div className="contact-topline">
          <span className="contact-kicker">
            <span className="eyebrow-dot" />
            A good conversation starts here
          </span>
          <span className="section-number">08 &nbsp; / &nbsp; GET IN TOUCH</span>
        </div>
        <div className="contact-layout">
          <div>
            <h2>
              Let&apos;s make
              <em>learning</em>
              matter.
            </h2>
            <p className="contact-intro">
              I&apos;m at the beginning of a journey I care deeply about. I welcome the opportunity to
              connect with educators, fellow learners, and the academic community.
            </p>
          </div>
          <div className="contact-cards">
            <div className="contact-card">
              <span className="contact-card-icon">
                <MapPin size={18} aria-hidden="true" />
              </span>
              <div>
                <span className="detail-label">Home</span>
                <strong>Kharagpur, West Bengal, India</strong>
              </div>
            </div>
            <div className="contact-card">
              <span className="contact-card-icon">
                <GraduationCap size={18} aria-hidden="true" />
              </span>
              <div>
                <span className="detail-label">Study</span>
                <strong>Regional Institute of Education, Bhubaneswar</strong>
              </div>
            </div>
            <div className="contact-card">
              <span className="contact-card-icon">
                <Mail size={18} aria-hidden="true" />
              </span>
              <div>
                <span className="detail-label">Email</span>
                <strong className="contact-placeholder">Email address to be added</strong>
              </div>
            </div>
            <div className="contact-card">
              <span className="contact-card-icon">
                <BriefcaseBusiness size={18} aria-hidden="true" />
              </span>
              <div>
                <span className="detail-label">LinkedIn</span>
                <strong className="contact-placeholder">Profile link to be added</strong>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Reveal>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="page-width footer-content">
        <a className="footer-wordmark" href="#home">
          M<span>.</span>
        </a>
        <p>Curious about the world. Committed to helping others discover it.</p>
        <a className="back-to-top" href="#home">
          Back to the beginning <ArrowUpRight size={14} aria-hidden="true" />
        </a>
        <span className="footer-note">© {new Date().getFullYear()} Mili Das &nbsp;·&nbsp; Built with purpose.</span>
      </div>
    </footer>
  );
}
