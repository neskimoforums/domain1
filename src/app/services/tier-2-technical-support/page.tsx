import React from 'react'
import Navbar from "../../components/services2/Navbar"
import Hero from "../../components/services2/Hero"
import WhatWeDo from '@/app/components/services2/WhatWeDo'
import Services from "../../components/services2/Services"
import Tools from "../../components/services2/Tools"
import MarketAnalysis from "../../components/services2/MarketAnalysis"




const page = () => {
    type Industry = {
  name: string;
  variant: "purple" | "blue" | "pink" | "indigo";
};

const industries: Industry[] = [
  { name: "Healthcare", variant: "purple" },
  { name: "Finance & Banking", variant: "blue" },
  { name: "E-commerce", variant: "pink" },
  { name: "Manufacturing", variant: "indigo" },
  { name: "Education", variant: "purple" },
  { name: "Technology", variant: "blue" },
  { name: "Retail", variant: "pink" },
  { name: "Telecommunications", variant: "indigo" },
  { name: "Logistics", variant: "purple" },
  { name: "Government", variant: "blue" },
];

function tileClasses(variant: Industry["variant"]) {
  switch (variant) {
    case "purple":
      return "from-purple-500 to-purple-600";
    case "blue":
      return "from-blue-500 to-blue-600";
    case "pink":
      return "from-pink-500 to-pink-600";
    case "indigo":
      return "from-indigo-500 to-indigo-600";
    default:
      return "from-purple-500 to-purple-600";
  }
}

  return (
    <>
    <Navbar />
    <Hero />
    <WhatWeDo />
    <Services />
    <Tools />
     <section id="industries" className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="mb-12 text-center text-3xl font-bold text-transparent bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text sm:text-4xl">
          Industries We Serve
        </h2>

        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
          {industries.map((item) => (
            <div
              key={item.name}
              className={[
                "rounded-lg p-6 text-center text-white",
                "bg-gradient-to-br",
                tileClasses(item.variant),
                "transition-transform duration-200",
                "hover:scale-105 hover:shadow-2xl",
                "focus-within:scale-105 focus-within:shadow-2xl",
              ].join(" ")}
              role="listitem"
            >
              <p className="font-bold">{item.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
    <MarketAnalysis />
    </>
  )
}

export default page