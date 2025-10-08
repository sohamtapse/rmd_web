"use client";

import { ArrowRight } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative bg-white overflow-hidden">
      {/* 🎥 Video Section */}
      <div className="relative h-[300px] sm:h-[400px] md:h-[600px] px-3 sm:px-6 md:px-12 py-6">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover rounded-2xl"
        >
          <source
            src="http://uat.skncoe.sinhgad.edu/wp-content/uploads/2022/05/video-short-sinhgad-institutes.mp4"
            type="video/mp4"
          />
          Your browser does not support the video tag.
        </video>
      </div>

      {/* 🧩 Overlay Content */}
      <div className="relative z-10 -mt-24 sm:-mt-32 md:-mt-60 px-4 sm:px-8">
        <div className="bg-white  rounded-2xl shadow-lg md:shadow-2xl shadow-gray-400 p-4 sm:p-10 md:p-16 text-center max-w-5xl mx-auto flex flex-col justify-center items-center gap-4 md:gap-6">
          <h2 className="text-xl sm:text-3xl text-gray-600 mb-2">Welcome to</h2>
          <div className="flex flex-col justify-center items-center">
            <h2 className="text-lg sm:text-3xl text-gray-600 mb-2">
              Sinhgad Technical Education Society
            </h2>
            <h1 className="text-xl sm:text-3xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
              Rasiklal M. Dhariwal Sinhgad Technical Institutes Campus
            </h1>
          </div>
          <p className="hidden md:flex text-gray-700 text-sm sm:text-base md:text-lg  max-w-3xl mx-auto">
            We, at RMDSTIC offer supportive and inspirational environments for
            young enquiring minds to learn and grow with us. Our passion for
            learning means we achieve more than outstanding results. We strive
            to build confident and creative thinkers and aim at delivering an
            education that is truly relevant to their future.
          </p>

          <div className=" flex justify-center items-center">
            <button className="flex items-center gap-2 bg-gray-900 text-white px-6 py-3 rounded-full hover:bg-gray-800 transition cursor-pointer">
              About us <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
      <div>hi</div>
    </section>
  );
}
