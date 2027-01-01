import { Link } from "react-router-dom";
import { FiShield, FiTruck, FiAward, FiArrowRight } from "react-icons/fi";
import "../App.css";

const highlights = [
  {
    icon: FiAward,
    title: "Curated Selection",
    description:
      "Every item is chosen for build quality, everyday utility, and clear specifications without filler.",
  },
  {
    icon: FiShield,
    title: "Transparent Standards",
    description:
      "Straightforward pricing, honest product details, and consistent support before and after checkout.",
  },
  {
    icon: FiTruck,
    title: "Reliable Fulfillment",
    description:
      "Protective packaging and predictable dispatch so orders arrive intact and on schedule.",
  },
];

const milestones = [
  {
    year: "Step 1",
    text: "Started with a focused catalog built around dependable essentials.",
  },
  {
    year: "Step 2",
    text: "Refined product pages and navigation for faster comparison.",
  },
  {
    year: "Today",
    text: "Expanding categories while keeping checkout and support simple.",
  },
];

function About() {
  return (
    <section
      className="about-page"
      aria-labelledby="about-heading"
    >
      <div className="about-hero">
        <p className="about-eyebrow">About Us</p>
        <h1 id="about-heading">Crafted for everyday reliability.</h1>
        <p className="about-lead">
          We build a focused storefront around well-made products, clear
          information, and a calm shopping experience from first click to
          delivery.
        </p>
        <div className="about-actions">
          <Link
            to="/"
            className="about-btn-primary"
          >
            Browse Products <FiArrowRight aria-hidden="true" />
          </Link>
        </div>
      </div>

      <div
        className="about-grid"
        aria-label="Core values"
      >
        {highlights.map(({ icon: Icon, title, description }) => (
          <article
            className="about-card"
            key={title}
          >
            <div
              className="about-icon-wrap"
              aria-hidden="true"
            >
              <Icon />
            </div>
            <h2>{title}</h2>
            <p>{description}</p>
          </article>
        ))}
      </div>

      <div className="about-story">
        <div className="about-story-copy">
          <h2>How We Work</h2>
          <p>
            Good storefronts do not need noise to convert. We prioritize fast
            load times, scannable specs, and predictable policies so you can
            decide with confidence.
          </p>
        </div>
        <ol className="about-timeline">
          {milestones.map((item) => (
            <li key={item.year}>
              <span className="about-year">{item.year}</span>
              <span>{item.text}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export default About;
