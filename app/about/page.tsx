import { Button } from "@/components/ui/button";
import Image from "next/image";


export default function AboutPage() {
  return (
    <div className="flex items-start justify-center gap-25 py-18">
      <div className="flex flex-col">
      <div className="flex">
            <Image
                src="/Luiz_Grad_photo.jpeg"
                alt="Luiz Gonzalez"
                width={300}
                height={300}
                className="rounded-full shadow-lg object-cover"
              />
        </div>
      <div className="flex justify-center py-10">
      <Button className="">Download Resume</Button>
        </div>
        </div>

        <div className="flex flex-col max-w-md">
        <h1 className="text-6xl font-bold">Hi</h1>
        <p className="mt-4 text-lg text-gray-600 dark:text-gray-300">
        My name is Luiz Gonzalez and I am currently a Solutions Architect at AWS in Austin. I have a bachelors 
        degree in Computer Engineering and have a strong background with cloud computing in particular with AWS. I love to learn new things and always give 110%.  
        </p>


        
        <h2 className="text-4xl font-bold mt-10">Experience</h2>
        
        <div>
        <div className="flex justify-between items-center">
        <h3 className="text-2xl font-bold mt-4">Amazon Web Services </h3>
        <span className="text-gray-500 dark:text-gray-400 italic mt-6">2025 - Present</span>
        </div>
        <p className=" text-lg text-gray-600 font-bold">
        Solutions Architect   
        </p>
        <ul className="list-disc list-inside mt-2 text-gray-700 dark:text-gray-300">
        <li>Completed TechU program</li>
        <li>Worked on a NextJS/Typescript project allowing Solution architects to more easily address sales opportunites</li>
        <li>Implemented frontend features and backend features such as idle timeout and database retreival and updates</li>
        </ul>
        </div>

        <div>
        <div className="flex justify-between items-center">
        <h3 className="text-2xl font-bold mt-4">Amazon Web Services </h3>
        <span className="text-gray-500 dark:text-gray-400 italic mt-6">Summer 2024</span>
        </div>
        <p className=" text-lg text-gray-600 font-bold">
        Solutions Architect Intern   
        </p>
        <ul className="list-disc list-inside mt-2 text-gray-700 dark:text-gray-300">
        <li>Developed and deployed a fully serverless GenAI Chatbot using React on Amplify</li>
        <li>Implemented RAG Architecture with Bedrock Knowledge Base, improving document retrieval accuracy by 40%</li>
        <li>Designed and implemented a secure backend using API Gateway(REST API) Lambda, and Cognito</li>
        </ul>
        </div>
        
        <div>
        <div className="flex justify-between items-center">
        <h3 className="text-2xl font-bold mt-4">Amazon Web Services </h3>
        <span className="text-gray-500 dark:text-gray-400 italic mt-6">Summer 2023</span>
        </div>        
        <p className=" text-lg text-gray-600 font-bold">
        Enterprise Account Engineer Intern   
        </p>
        <ul className="list-disc list-inside mt-2 text-gray-700 dark:text-gray-300">
        <li>Built 3 tier fitness website that was hosted on ec2</li>
        <li>Used S3 and cloudfront for delivering content</li>
        <li>Architected for high availability and low latency achieving 20% increase in load speed</li>
        <li>Implemented Cognito authentication and secrets manager for database credential management</li>
        </ul>
        </div>

        <div>
        <div className="flex justify-between items-center">
        <h3 className="text-2xl font-bold mt-4">SDSU SMILE Laboratory</h3>
        <span className="text-gray-500 dark:text-gray-400 italic mt-6">June 2022 - June 2023</span>
        </div>        
        <p className=" text-lg text-gray-600 font-bold">
        Undergraduate Robotics Research Assitant 
        </p>
        <ul className="list-disc list-inside mt-2 text-gray-700 dark:text-gray-300">
        <li>Designed and implemented a distributed computing testbed using raspberry Pi clusters, enabling for efficient task offloading management</li>
        <li>Used Python, ROS, and OpenCV to develop computer vision systems to enable object recognition</li>

        <a className="font-bold" href="https://arc.aiaa.org/doi/full/10.2514/6.2023-3858" rel="noopener noreferrer" target="_blank"> Paper Published Click on me</a>
        </ul>
        </div>

      <h2 className="text-4xl font-bold mt-10">Education</h2>
      <div className="mt-4">
        <h3 className="text-2xl font-bold">San Diego State University</h3>
    <p className="text-lg text-gray-600 font-bold">
    Bachelors in Computer Engineering
    </p>
    </div>

      <h2 className="text-4xl font-bold mt-10">Technical Skills</h2>
      <div className="mt-4">
        <h3 className="text-2xl font-bold">Languages</h3>
        <ul className="list-none mt-2 text-gray-700 dark:text-gray-300">
        <li>Python</li>
        <li>Javascript</li>
        <li>Typescript</li>
        <li>C</li>
        <li>Verilog</li>
        </ul>
        <h3 className="text-2xl font-bold">Frameworks</h3>
        <ul className="list-none mt-2 text-gray-700 dark:text-gray-300">
        <li>ReactJS, NextJS</li>        
        </ul>
        <h3 className="text-2xl font-bold">Developer Tools</h3>
        <ul className="list-none mt-2 text-gray-700 dark:text-gray-300">
        <li>AWS Cloud</li>
        <li>Git</li>
        <li>Vivado</li>
        <li>VSCode</li>
        </ul>
        <h3 className="text-2xl font-bold">Certifications</h3>
        <ul className="list-none mt-2 text-gray-700 dark:text-gray-300">
        <li>AWS Cloud Practioner</li>
        <li>AWS AI Practioner</li>
        <li>AWS Solutions Architect Associate</li>
        <li>AWS Developer Associate</li>
        <li>AWS Sys Ops Administrator Associate</li>
        <li>AWS Data Engineer Associate</li>
        <li>AWS Machine Learning Engineer Associate</li>
        </ul>
        </div>

      </div>
    </div>
  )
}