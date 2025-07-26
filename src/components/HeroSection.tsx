import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Play } from "lucide-react";

interface ContentSlice {
  headline: string;
  subheadline: string;
  primaryCTA: string;
  secondaryCTA: string;
}

const HeroSection = () => {
  const [currentSliceIndex, setCurrentSliceIndex] = useState(0);

  const contentSlices: ContentSlice[] = [
    {
      headline: "Build beautiful websites faster than ever",
      subheadline:
        "Our platform helps designers and developers create stunning websites with a powerful drag-and-drop interface and pre-built components.",
      primaryCTA: "Get Started",
      secondaryCTA: "Watch Demo",
    },
    {
      headline: "Design with confidence and precision",
      subheadline:
        "Create pixel-perfect designs with our intuitive tools that help you maintain consistency across your entire project.",
      primaryCTA: "Try It Free",
      secondaryCTA: "See Examples",
    },
    {
      headline: "Collaborate seamlessly with your team",
      subheadline:
        "Work together in real-time with powerful collaboration features that keep everyone on the same page.",
      primaryCTA: "Start Collaborating",
      secondaryCTA: "Learn More",
    },
    {
      headline: "Launch and scale with ease",
      subheadline:
        "Deploy your projects instantly with our integrated hosting solutions and scale as your audience grows.",
      primaryCTA: "Deploy Now",
      secondaryCTA: "View Plans",
    },
    {
      headline: "Analyze and optimize performance",
      subheadline:
        "Get detailed insights into your website's performance and make data-driven decisions to improve user experience.",
      primaryCTA: "See Analytics",
      secondaryCTA: "Book a Demo",
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSliceIndex(
        (prevIndex) => (prevIndex + 1) % contentSlices.length,
      );
    }, 5000);

    return () => clearInterval(interval);
  }, [contentSlices.length]);

  const currentSlice = contentSlices[currentSliceIndex];

  return (
    <section className="relative w-full min-h-[700px] bg-background overflow-hidden">
      {/* Animated gradient background */}
      <div className="absolute inset-0 z-0">
        <motion.div
          className="absolute inset-0 bg-gradient-to-br from-purple-600 to-teal-400"
          animate={{
            opacity: [0.7, 0.9, 0.7],
            scale: [1, 1.05, 1],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            repeatType: "reverse",
          }}
        />
        <div className="absolute inset-0 bg-black/30" />
      </div>

      {/* Content container */}
      <div className="relative z-10 container mx-auto px-4 py-20 flex flex-col items-center justify-center min-h-[700px]">
        <div className="max-w-3xl mx-auto text-center">
          {/* Indicators */}
          <div className="flex justify-center space-x-2 mb-8">
            {contentSlices.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSliceIndex(index)}
                className={`h-2 rounded-full transition-all duration-300 ${index === currentSliceIndex ? "w-8 bg-white" : "w-2 bg-white/50"}`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>

          {/* Content slice with animation */}
          <motion.div
            key={currentSliceIndex}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight">
              {currentSlice.headline}
            </h1>
            <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto">
              {currentSlice.subheadline}
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8">
              <Button
                size="lg"
                className="bg-white text-purple-700 hover:bg-white/90 font-medium px-8 py-6 text-base"
              >
                {currentSlice.primaryCTA}
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="border-white text-white hover:bg-white/10 font-medium px-8 py-6 text-base"
              >
                <Play className="mr-2 h-5 w-5" />
                {currentSlice.secondaryCTA}
              </Button>
            </div>
          </motion.div>
        </div>

        {/* Visual element/mockup */}
        <motion.div
          className="mt-16 w-full max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.7 }}
        >
          <div className="relative w-full aspect-video bg-white/10 rounded-lg backdrop-blur-sm border border-white/20 shadow-2xl overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-8 bg-black/20 flex items-center px-4">
              <div className="flex space-x-2">
                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                <div className="w-3 h-3 rounded-full bg-green-500"></div>
              </div>
            </div>
            <div className="p-10 pt-12 flex items-center justify-center h-full">
              <img
                src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1200&q=80"
                alt="Dashboard preview"
                className="w-full h-auto rounded shadow-lg"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
