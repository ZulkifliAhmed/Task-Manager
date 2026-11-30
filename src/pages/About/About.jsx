import {
  FaArrowRight,
  FaCheck,
  FaCheckDouble,
  FaPlus,
  FaBullseye,
  FaChartPie,
} from "react-icons/fa";
import {
  FaListCheck,
  FaRegLightbulb,
  FaRegStar,
  FaRegCalendarDays,
} from "react-icons/fa6";
import "./About.css";

const features = [
  {
    title: "Manage Tasks",
    description: "Add, edit, and organize your tasks in one clear workspace.",
    icon: <FaListCheck />,
    color: "feature-blue",
  },
  {
    title: "Set Priorities",
    description:
      "Mark important tasks and keep your focus on what matters most.",
    icon: <FaRegStar />,
    color: "feature-purple",
  },
  {
    title: "Plan Your Day",
    description: "Keep track of today's tasks and what is coming up next.",
    icon: <FaRegCalendarDays />,
    color: "feature-green",
  },
  {
    title: "Track Progress",
    description:
      "See your completed tasks and get a better view of your progress.",
    icon: <FaChartPie />,
    color: "feature-orange",
  },
];

const steps = [
  {
    number: "01",
    title: "Add a task",
    description: "Write down what you need to get done.",
    icon: <FaPlus />,
  },
  {
    number: "02",
    title: "Stay focused",
    description: "Choose your priorities and take things one step at a time.",
    icon: <FaBullseye />,
  },
  {
    number: "03",
    title: "Celebrate progress",
    description: "Complete your tasks and watch your progress grow.",
    icon: <FaCheckDouble />,
  },
];

function About() {
  return (
    <main className="about-page">
      <section className="about-hero">
        <div className="about-hero-copy">
          <p className="eyebrow">GET TO KNOW YOUR WORKSPACE</p>
          <h1>
            About <span>To-Do</span> <span className="hero-wave">✦</span>
          </h1>
          <p className="about-hero-description">
            A simple space to organize your thoughts, manage your tasks, and
            make every day count.
          </p>
          <a href="#features" className="about-primary-link">
            Explore Features <FaArrowRight />
          </a>
        </div>

        <div className="about-hero-art" aria-hidden="true">
          <div className="hero-art-circle"></div>
          <div className="hero-art-card">
            <div className="art-card-top">
              <span></span>
              <span></span>
              <span></span>
            </div>
            <div className="art-task checked">
              <i>
                <FaCheck />
              </i>
              <span></span>
            </div>
            <div className="art-task checked">
              <i>
                <FaCheck />
              </i>
              <span></span>
            </div>
            <div className="art-task">
              <i></i>
              <span></span>
            </div>
            <div className="art-task">
              <i></i>
              <span></span>
            </div>
          </div>
          <span className="art-star star-one">✦</span>
          <span className="art-star star-two">✧</span>
          <span className="art-dot"></span>
        </div>
      </section>

      <section className="about-story-card">
        <div className="story-icon">
          <FaRegLightbulb />
        </div>
        <div className="story-content">
          <p className="eyebrow">OUR PURPOSE</p>
          <h2>Make room for what matters.</h2>
          <p>
            To-Do is designed to make task management feel clear and simple.
            Keep your daily priorities in one place, see what needs your
            attention, and celebrate the progress you make along the way.
          </p>
        </div>
        <div className="story-decoration" aria-hidden="true">
          <FaListCheck />
        </div>
      </section>

      <section className="about-section" id="features">
        <div className="about-section-heading">
          <div>
            <p className="eyebrow">WHAT YOU CAN DO</p>
            <h2>Everything you need to stay organized</h2>
            <p>
              Simple tools to help you stay focused and in control of your day.
            </p>
          </div>
        </div>

        <div className="feature-grid">
          {features.map((feature) => (
            <article
              className={`feature-card ${feature.color}`}
              key={feature.title}
            >
              <span className="feature-icon">{feature.icon}</span>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="about-how">
        <div className="how-heading">
          <p className="eyebrow">A SIMPLE ROUTINE</p>
          <h2>How it works</h2>
          <p>Turn your plans into progress with three simple steps.</p>
        </div>
        <div className="steps-grid">
          {steps.map((step) => (
            <article className="step-item" key={step.number}>
              <span className="step-number">{step.number}</span>
              <span className="step-icon">{step.icon}</span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="about-bottom">
        <div className="bottom-mark">
          <FaCheck />
        </div>
        <div>
          <h2>One task at a time.</h2>
          <p>
            You don't have to do everything today. Just start with one thing.
          </p>
        </div>
        <span className="bottom-spark">✦</span>
      </section>
    </main>
  );
}

export default About;
