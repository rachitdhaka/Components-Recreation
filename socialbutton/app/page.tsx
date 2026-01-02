import Image from "next/image";
import Twitter from "@/svg/twitter";
import Github from "@/svg/Github"
import OnlyFans from "@/svg/OF"
export default function Home() {
  return (
    <section className="flex justify-center items-center h-screen">
      <div className="flex gap-2">
        <button className="group flex items-center gap-2 border-2 border-neutral-200 px-4 py-2 rounded-full cursor-pointer bg-neutral-50 hover:bg-neutral-100 transition-colors duration-300">
          <Twitter />
          
          <div className="flex items-center font-medium">
            {/* Initial Text: Shrinks on hover */}
            <span className="whitespace-nowrap overflow-hidden transition-all duration-300 ease-in-out max-w-[50px] opacity-100 group-hover:max-w-0 group-hover:opacity-0">
              Twitter
            </span>

            {/* Hover Text: Expands on hover */}
            <span className="whitespace-nowrap overflow-hidden transition-all duration-300 ease-in-out max-w-0 opacity-0 group-hover:max-w-[100px] group-hover:opacity-100">
              Open Twitter
            </span>
          </div>
        </button>






        <button className="group flex items-center gap-2 border-2 border-neutral-200 px-4 py-2 rounded-full cursor-pointer bg-neutral-50 hover:bg-neutral-100 transition-colors duration-300">
          <Github/>
          
          <div className="flex items-center font-medium">
            {/* Initial Text: Shrinks on hover */}
            <span className="whitespace-nowrap overflow-hidden transition-all duration-300 ease-in-out max-w-[50px] opacity-100 group-hover:max-w-0 group-hover:opacity-0">
              Github
            </span>

            {/* Hover Text: Expands on hover */}
            <span className="whitespace-nowrap overflow-hidden transition-all duration-300 ease-in-out max-w-0 opacity-0 group-hover:max-w-[100px] group-hover:opacity-100">
              Open Github
            </span>
          </div>
        </button>
        <button className="group flex items-center gap-2 border-2 border-neutral-200 px-4 py-2 rounded-full cursor-pointer bg-neutral-50 hover:bg-neutral-100 transition-colors duration-300">
          <OnlyFans />
          
          <div className="flex items-center font-medium">
            {/* Initial Text: Shrinks on hover */}
            <span className="whitespace-nowrap overflow-hidden transition-all duration-300 ease-in-out max-w-[50px] opacity-100 group-hover:max-w-0 group-hover:opacity-0">
              OnlyFans
            </span>

            {/* Hover Text: Expands on hover */}
            <span className="whitespace-nowrap overflow-hidden transition-all duration-300 ease-in-out max-w-0 opacity-0 group-hover:max-w-[100px] group-hover:opacity-100">
              Open OnlyFans
            </span>
          </div>
        </button>
      </div>
    </section>
  );
}