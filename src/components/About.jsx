import about from "../assets/about.png";

export default function About() {
  const config = {
    about : ` Passionate Front-End Developer with a strong foundation in HTML,
            CSS, JavaScript, and React. Dedicated to building responsive,
            user-friendly, and accessible web interfaces. Eager to apply design
            principles and modern frameworks to deliver high-quality UI/UX.
            Continuously learning and adapting to emerging technologies to
            enhance web experiences.`}
  return (
    <section className="flex flex-col md:flex-row bg-secondary py-5 px-5" id="about">
      <div className=" pb-5 md:w-1/2">
        <img src={about} alt="about" />
      </div>
      <div className=" md:w-1/2 flex justify-center ">
        <div className="flex flex-col justify-center text-white">
          <h1 className="text-4xl border-b-4 border-b-primary mb-5 font-bold w-[180px]">
            About Me
          </h1>
          <p>
            {config.about}
          </p>
        </div>
      </div>
    </section>
  );
}
