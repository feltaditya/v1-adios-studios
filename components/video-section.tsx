"use client"

import { memo } from "react"
import Head from "next/head"

const VideoSection = memo(function VideoSection() {
  

  return (
    <div className="max-w-4xl mx-auto mb-16 -mt-8 relative">
      <Head>
        <link rel="preconnect" href="https://www.youtube.com" />
        <link rel="preconnect" href="https://i.ytimg.com" />
        <link rel="preconnect" href="https://www.google.com" />
      </Head>
      <div className="relative aspect-video bg-gradient-to-br from-gray-900/60 via-slate-900/70 to-gray-800/60 rounded-md overflow-hidden border border-white/10 shadow-2xl">
        <div style={{ position: "relative", paddingBottom: "56.25%", height: 0, background: "#000" }}>
          <iframe
            id="vsl-player"
            src={"https://www.youtube-nocookie.com/embed/R297c9dftVo?rel=0&modestbranding=1&iv_load_policy=3&playsinline=1&controls=1"}
            frameBorder={0}
            allow="autoplay; encrypted-media; picture-in-picture"
            allowFullScreen
            style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%" }}
          />
        </div>
      </div>

      {/* CTA Buttons below VSL */}
      <div className="mt-10 mb-20 md:mt-16 md:mb-32 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 w-full px-4">
        {/* Book A Call (rectangular-rounded) */}
        <div className="relative inline-block w-full sm:w-auto">
          {/* Subtle background glow */}
          <div className="absolute -inset-2 md:-inset-4 bg-gradient-to-r from-blue-500/10 via-cyan-500/15 to-blue-500/10 rounded-2xl blur-xl opacity-60"></div>
          <div className="absolute -inset-1 md:-inset-2 bg-gradient-to-r from-white/5 via-white/10 to-white/5 rounded-xl blur-lg opacity-40"></div>

          <a
            href="https://calendly.com/feltaditya/discovery-meeting"
            target="_blank"
            rel="noopener noreferrer"
            className="relative flex items-center justify-center bg-black hover:bg-gray-900 text-white px-6 py-3.5 md:px-10 md:py-5 text-base md:text-xl font-bold rounded-xl md:rounded-2xl transition-all duration-500 hover:scale-105 hover:-translate-y-1 shadow-lg hover:shadow-blue-500/30 border border-white/20 hover:border-blue-400/50 overflow-hidden group w-full cursor-pointer"
            style={{ cursor: 'pointer' }}
          >
            <span className="relative z-10 w-full text-center whitespace-nowrap group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-blue-400 group-hover:to-cyan-300 transition-all duration-300">Book A Call</span>
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500/0 via-cyan-400/20 to-blue-500/0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 rounded-xl md:rounded-2xl"></div>
          </a>
        </div>

        {/* See Our Work (scroll to portfolio) */}
        <div className="relative inline-block w-full sm:w-auto mt-2 sm:mt-0">
          {/* Subtle background glow */}
          <div className="absolute -inset-2 md:-inset-4 bg-gradient-to-r from-blue-500/10 via-cyan-500/15 to-blue-500/10 rounded-2xl blur-xl opacity-60"></div>
          <div className="absolute -inset-1 md:-inset-2 bg-gradient-to-r from-white/5 via-white/10 to-white/5 rounded-xl blur-lg opacity-40"></div>

          <a
            href="#portfolio"
            onClick={(e) => {
              e.preventDefault();
              const el = document.getElementById('portfolio');
              if (el) {
                el.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }
            }}
            className="relative flex items-center justify-center bg-black hover:bg-gray-900 text-white px-6 py-3.5 md:px-10 md:py-5 text-base md:text-xl font-bold rounded-xl md:rounded-2xl transition-all duration-500 hover:scale-105 hover:-translate-y-1 shadow-lg hover:shadow-cyan-500/30 border border-white/20 hover:border-cyan-400/50 overflow-hidden group w-full cursor-pointer"
            style={{ cursor: 'pointer' }}
          >
            <span className="relative z-10 w-full text-center whitespace-nowrap group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-cyan-300 group-hover:to-blue-400 transition-all duration-300">See Our Work</span>
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/0 via-blue-400/20 to-cyan-500/0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 rounded-xl md:rounded-2xl"></div>
          </a>
        </div>
      </div>

    </div>
  )
})

export default VideoSection
