
import * as React from "react"
import Link from "next/link"


export default function Footer(){
 return (
    <footer className="border-t bg-white dark:bg-black py-6">
      <div className="container mx-auto flex flex-col items-center justify-between gap-4 px-6 text-center md:flex-row md:text-left">
        <p className="text-sm text-gray-500 dark:text-gray-400">
          © {new Date().getFullYear()} Luiz Gonzalez
        </p>

        <div className="flex gap-4 text-sm">
       <Link
            href="https://github.com/Luiz825"
            target="_blank"
            className="text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
          >
            GitHub
          </Link>
          <Link href="https://www.linkedin.com/in/luiz-gonzalez-bautista" className="text-gray-500 hover:text-gray-700 dark:hover:text-gray-300">
            LinkedIn
          </Link>
        </div>
      </div>
    </footer>
  )

}