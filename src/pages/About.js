
import { Helmet } from "react-helmet-async";

function About() {
  return (
    <>
      <Helmet>
        <title>About Homiscare | 50+ Years of Homeopathy Experience</title>

        <meta
          name="description"
          content="Learn about Homiscare and our 50+ years of experience in homeopathy through Mohan Homeopathic Store. Discover our commitment to trusted homeopathic medicines and wellness."
        />

        <link
          rel="canonical"
          href="https://homiscare.in/about"
        />
      </Helmet>

      <div>
        <h1>About Us</h1>

        <p>
          <b>HomisCare</b>
          <br />
          <i>Health & Home</i>
        </p>

        <p>
          HomisCare has been serving in the field of
          homeopathy and wellness for over 50 years
          in the name of MOHAN HOMEOPATHIC STORE.

          We provide trusted natural remedies and
          holistic healthcare solutions for various
          health conditions.

          Our mission is to promote safe, effective,
          and affordable healing while improving the
          well-being of our community.
        </p>
      </div>
    </>
  );
}

export default About;
