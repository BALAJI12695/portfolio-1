import React from "react";
import hero from "../assets/hero.png";
import { AiOutlineFacebook, AiOutlineLinkedin, AiOutlineTwitter } from "react-icons/ai";

export default function Hero() {
  const config = {
    designation :'I am a Full Stack Developer',
    social : {
      twitter : ``,
      facebook : ``,
      linkedIn : ``,
    }
  }
  return (
    <section className=" flex flex-col md:flex-row px-5 py-10 md:py-36 bg-primary justify-center">
      <div className="md:w-1/2 flex flex-col">
        <h1 className=" text-white text-6xl font-hero">
          Hi, <br /> I am <span className="text-black uppercase">Balaji </span>
          <p className=" text-2xl">{config.designation} </p>
        </h1>
        <div className="flex gap-3 py-10">
            <a href={config.social.twitter} className=" hover:text-white" ><AiOutlineTwitter size={40} /></a>
            <a href={config.social.facebook} className=" hover:text-white"><AiOutlineFacebook size={40} /></a>
            <a href={config.social.linkedIn} className=" hover:text-white"><AiOutlineLinkedin size={40} /></a>
        </div>
      </div>
      <img className="md:w-1/3" src={hero} alt="hero" />
    </section>
  );
}
