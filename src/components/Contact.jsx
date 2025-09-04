export default function Contact() {

  const config = {
    email : `balaji12695@gmail.com`,
    mobile : `8778938137`
  }
  return (
    <section className="flex flex-col bg-primary py-32 px-5" id="contact">
      <div className=" flex flex-col items-center text-white ">
        <h1 className="text-4xl  border-b-4 border-b-secondary mb-5 font-bold w-[140px]">
          Contact
        </h1>
        <p className="pb-5">If you want to discuss more in detail contact me</p>
        <p className="py-2" > <span className="font-bold">Email :</span> {config.email}</p>
        <p className="py-2" > <span className="font-bold">Mobile :</span> {config.mobile} </p>
      </div>
    </section>
  );
}
