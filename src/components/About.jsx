import profile from "../assets/profile.jpg";

function About() {
  return (
    <section id="about">
      <h2>Home / About Me</h2>

      <img src={profile} alt="My Photo" />

      <p>
        Hello! I am <strong>Joshua M. Macatol</strong>, a BSIT student currently living in Sitio Idsuso,
        Brgy. Tubili, Paluan, Occidental Mindoro. I am passionate about learning technology and continuously
        improving my programming skills.
      </p>

      <h3>Interests & Goals</h3>

      <p>
        <strong>Biggest Accomplishment:</strong> Successfully completing academic projects and building simple web apps.
      </p>

      <p>
        <strong>Area of Interest:</strong> Web development, frontend design, backend, and AI.
      </p>
    </section>
  );
}

export default About;