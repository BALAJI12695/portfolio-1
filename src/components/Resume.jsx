import resume from "../assets/resume.jpg";

export default function Resume() {
  const config = {
    resLink : `https://www.aeee.in/wp-content/uploads/2020/08/Sample-pdf.pdf`
  }
  return (
    <section className="flex flex-col md:flex-row bg-secondary py-5 px-5" id="resume">
      <div className=" md:w-1/2 flex justify-center">
        <img className=" w-[300px]" src={resume}  alt="resume" />
      </div>
      <div className=" md:w-1/2 flex justify-center md:justify-start ">
        <div className="flex flex-col justify-center text-white">
          <h1 className="text-4xl border-b-4 border-b-primary mb-5 font-bold w-[200px]">
            My Resume 
          </h1>
          <p className="pb-5">
            You can view my resume <a className="btn" href={config.resLink}> Download</a>
          </p>
        </div>
      </div>
    </section>
  );
}
