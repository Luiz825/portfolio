import Image from "next/image";

export default function Home() {
  return (
     <div className="flex flex-col md:flex-row items-center justify-between px-25 py-16 max-w-6xl mx-auto gap-10">
      <div>
     <h1 className="text-5xl font-bold mb-4">Luiz Gonzalez</h1>
      <p className="text-lg text-gray-600 mb-6">AWS Solutions Architect | Computer Engineer</p>
      <a
        href="/about"
        className="rounded-lg bg-black px-6 py-3 text-white font-semibold hover:bg-gray-800 transition"
      >
        About me
      </a>
      </div>
      <div>
      <Image
          src="/Luiz_Grad_photo.jpeg"
          alt="Luiz Gonzalez"
          width={300}
          height={300}
          className="rounded-2xl shadow-lg object-cover"
        />
      </div>
      </div>
  );
}
