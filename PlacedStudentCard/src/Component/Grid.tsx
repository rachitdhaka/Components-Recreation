import React, { useState } from "react";

import amazon from "../assets/amazon.png";
import google from "../assets/google.jpg";
import microsoft from "../assets/microsoft.png";
import dp from "../assets/dp.png";
import { motion } from "framer-motion";

export default function Grid() {
  const [active, setActive] = useState<String | null>(null);

  const studentDetails = [
    {
      name: "John Doe",
      company: "Google",
      companyLogo: google,
      lpa: "25 Lpa",
      year: "3rd year",
      department: "Computer Science",
      description:
        "Passionate about creating scalable web applications and innovative solutions",
      tags: ["Developer", "Problem Solver"],
    },
    {
      name: "Jane Smith",
      company: "Microsoft",
      companyLogo: microsoft,
      lpa: "30 Lpa",
      year: "3rd year",
      department: "Computer Science",
      description:
        "Focused on building user-centric products with clean design principles",
      tags: ["Developer", "Designer"],
    },
    {
      name: "Alex Johnson",
      company: "Amazon",
      companyLogo: amazon,
      lpa: "28 Lpa",
      year: "3rd year",
      department: "Computer Science",
      description:
        "Experienced in full-stack development and solving complex technical challenges",
      tags: ["Developer", "Problem Solver", "Designer"],
    },
  ];
  return (
    <div className=" grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {studentDetails.map((student, index) => (
        <motion.button
          initial={{ opacity: 0, y: 20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ 
            duration: 0.5, 
            delay: index * 0.1,
            ease: [0.25, 0.4, 0.25, 1]
          }}
          whileHover={{ 
            scale: 1.03, 
            y: -5,
            boxShadow: "0 20px 40px rgba(0, 0, 0, 0.15)"
          }}
          whileTap={{ scale: 0.98 }}
          onClick={() => setActive(student.name)}
          key={index}
          className=" flex flex-col justify-center items-center h-full w-full bg-white border border-neutral-200 rounded-2xl p-4 gap-6 group shadow-xl cursor-pointer "
        >
          <div className="flex justify-evenly items-center gap-4">
            <div className="rounded-3xl  size-30 overflow-hidden">
              <img src={dp} alt="" />
            </div>

            <div className="flex flex-col  gap-4">
              <div >
                <p className="text-lg font-bold text-start ">{student.name}</p>
                <p className="text-neutral-600 text-sm ">
                  {student.year}-{student.department}
                </p>
              </div>

              <div className="flex  justify-start gap-8 items-center">
                <div>
                  <p className="text-xl font-bold ">{student.company}</p>
                  <p className="text-md text-start text-neutral-600">{student.lpa}</p>
                </div>
                <div className="size-10 p-1 rounded-full overflow-hidden border border-neutral-200">
                  <img src={student.companyLogo} alt="" />
                </div>
              </div>
            </div>
          </div>

          <div className="flex  gap-2">
            
            <button className="px-4 py-2 text-black text-sm rounded-2xl flex justify-center items-center cursor-pointer hover:bg-neutral-200">
              View More
            </button>
          </div>
        </motion.button>
      ))}

      {/* active items div */}

      {active && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
     
          onClick={() => setActive(null)}
          className="fixed inset-0 w-full h-full bg-black/10 backdrop-blur-lg flex justify-center items-center"
        >
          {studentDetails.map((student) =>
            active === student.name ? (
              <motion.div
                key={student.name}
                initial={{ opacity: 0, scale: 0.8, y: 50 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.8, y: 50 }}
                transition={{ 
                  duration: 0.4, 
                  ease: [0.25, 0.4, 0.25, 1],
                  type: "spring",
                  stiffness: 300,
                  damping: 25
                }}
                onClick={(e) => e.stopPropagation()}
                className="h-fit w-100 bg-white p-4 rounded-2xl "
              >
                <div className=" gap-4">
                  <div className="mx-auto rounded-xl overflow-hidden w-80 ">
                    <img src={dp} alt="" height={360} width={360}/>
                  </div>
                  <div className=" flex flex-col item-center justify-start px-4 mt-4  ">
                    <p className="text-xl font-bold ">{student.name}</p>
                    <p className="text-neutral-600 text-sm">
                      {student.year} {student.department}
                    </p>
                  </div>
                </div>

                <div className="px-4 mt-4">
                  <div className="flex justify-start gap-10 items-center mb-4">
                    <div>
                      <p className="text-xl font-bold">{student.company}</p>
                      <p className="text-md text-neutral-600">{student.lpa}</p>
                    </div>
                    <div className="size-12 p-1 rounded-full overflow-hidden border border-neutral-200">
                      <img src={student.companyLogo} alt="" />
                    </div>
                  </div>
                  <p className="mb-4 text-neutral-500">{student.description}</p>
                  <div className="flex gap-2 flex-wrap">
                    {student.tags.map((tag, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-neutral-100 text-sm rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="px-4 mt-4 ">
                  <button className="bg-black text-white text-sm px-2 py-1 rounded-full cursor-pointer">
                    Get in Touch
                  </button>
                </div>
              </motion.div>
            ) : null
          )}
        </motion.div>
      )}
    </div>
  );
}
