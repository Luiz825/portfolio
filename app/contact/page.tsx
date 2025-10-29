import Image from "next/image";

export default function ContactPage() {
  return (
    <div className="flex items-start justify-center gap-25 py-18">
      <div>
            <Image
                src="/Luiz_Grad_photo.jpeg"
                alt="Luiz Gonzalez"
                width={300}
                height={300}
                className="rounded-full shadow-lg object-cover"
              />
        </div>

        <div className="flex flex-col  items-center gap-6 mt-10 max-w-md">
            <h1 className="text-6xl font-bold">Contact</h1>
            <a
                href="https://www.linkedin.com/in/luiz-gonzalez-bautista/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-24 h-24 flex items-center rounded-xl justify-center shadow-lg hover:scale-105 transition-transform"
            >
    <img src="/linkedin_logo.png" alt="LinkedIn" className="w-24 h-24" />
  </a>

  <a
    href="https://github.com/Luiz825"
    target="_blank"
    rel="noopener noreferrer"
    className="w-24 h-24 flex items-center rounded-xl justify-center shadow-lg hover:scale-105 transition-transform"
  >
    <img src="/github.webp" alt="GitHub" className="w-24 h-24" />
  </a>

  <a
    href="mailto:luiz.gonzalez6194@gmail.com"
    className="w-24 h-24 flex rounded-xl items-center justify-center shadow-lg hover:scale-105 transition-transform"
  >
    <img src="/email_logo.jpg" alt="Email" className="w-24 h-24" />
  </a>
            

        </div>
    </div>
  )
}