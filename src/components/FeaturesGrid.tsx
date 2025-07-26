import React from "react";
import { motion } from "framer-motion";
import { Check, Zap, Shield, BarChart3, Layers, Settings } from "lucide-react";

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const FeatureCard = ({ icon, title, description = "" }: FeatureCardProps) => {
  return (
    <motion.div
      className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-100 dark:border-gray-700 h-full flex flex-col"
      whileHover={{ y: -5, boxShadow: "0 10px 30px rgba(0, 0, 0, 0.1)" }}
      transition={{ duration: 0.3 }}
    >
      <div className="mb-4 p-3 rounded-full bg-gradient-to-r from-purple-500 to-teal-400 w-12 h-12 flex items-center justify-center text-white">
        {icon}
      </div>
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-gray-600 dark:text-gray-300 text-sm flex-grow">
        {description}
      </p>
      <div className="mt-4 pt-2 border-t border-gray-100 dark:border-gray-700">
        <div className="flex items-center text-sm text-purple-600 dark:text-purple-400 font-medium">
          <Check className="w-4 h-4 mr-2" />
          <span>Included in all plans</span>
        </div>
      </div>
    </motion.div>
  );
};

const FeaturesGrid = () => {
  const features = [
    {
      icon: <Zap className="w-6 h-6" />,
      title: "Lightning Fast Performance",
      description:
        "Optimized for speed with instant loading times and smooth interactions across all devices.",
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: "Enterprise-Grade Security",
      description:
        "Bank-level encryption and security protocols to keep your data safe and protected.",
    },
    {
      icon: <BarChart3 className="w-6 h-6" />,
      title: "Advanced Analytics",
      description:
        "Comprehensive insights and reporting tools to track performance and make data-driven decisions.",
    },
    {
      icon: <Layers className="w-6 h-6" />,
      title: "Seamless Integration",
      description:
        "Connect with your favorite tools and platforms with our extensive API and integration options.",
    },
    {
      icon: <Settings className="w-6 h-6" />,
      title: "Customizable Workflows",
      description:
        "Tailor the platform to your specific needs with flexible configuration options.",
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: "Automated Processes",
      description:
        "Save time and reduce errors with intelligent automation for repetitive tasks.",
    },
  ];

  return (
    <section className="py-16 px-4 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-teal-400">
            Powerful Features for Modern Teams
          </h2>
          <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Everything you need to streamline your workflow, boost productivity,
            and scale your business.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <FeatureCard
              key={index}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesGrid;
