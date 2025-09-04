import websiteImg1 from "../assets/ecommerce-websites.jpg";
import websiteImg2 from "../assets/food-ecommerce.jpg";
import websiteImg3 from "../assets/website-blog.jpg";

export default function Projects() {
  const config = {
    projects: [
      {
        img: websiteImg1,
        description: `Project description Ecommerce website built with Mernstack`,
        link: "http//www.google.com",
      },
      {
        img: websiteImg2,
        description: `Project description Ecommerce website built with Mernstack`,
        link: "http//www.google.com",
      },
      {
        img: websiteImg3,
        description: `Project description Ecommerce website built with Mernstack`,
        link: "http//www.google.com",
      },
    ],
  };

  return (
    <section
      className="flex flex-col py-20 px-5 justify-center bg-b-primary text-white"
      id="projects"
    >
      <div className=" w-full">
        <div className=" flex flex-col px-10 py-5">
          <h1 className="text-4xl border-b-4 border-b-secondary mb-5 font-bold w-[140px]">
            Projects
          </h1>
          <p>These are my projects check them out</p>
        </div>
      </div>
      <div className="w-full">
        <div className="flex flex-col md:flex-row px-10 gap-5">
          {config.projects?.map((item, index) => (
            <div key={index} className="relative">
              <img
                className=" h-[400px] w-[500px]"
                src={item.img}
                alt="website"
              />
              <div className=" project-desc">
                <p className="text-center px-5 pt-40 pb-10"> {item.description} </p>
                <div className="flex justify-center">
                  <a className="btn" target="_blank" href={item.link}>View Project</a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
