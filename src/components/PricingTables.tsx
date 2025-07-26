import React from "react";
import { motion } from "framer-motion";
import { Check, X } from "lucide-react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";

interface PricingFeature {
  name: string;
  included: boolean;
}

interface PricingPlan {
  name: string;
  price: string;
  originalPrice?: string;
  description: string;
  features: PricingFeature[];
  buttonText: string;
  isPopular?: boolean;
  highlightText?: string;
}

interface PricingTablesProps {
  title?: string;
  subtitle?: string;
  plans?: PricingPlan[];
}

const defaultPlans: PricingPlan[] = [
  {
    name: "Starter",
    price: "$49",
    originalPrice: "$99",
    description: "Perfect for individuals and small projects",
    features: [
      { name: "5 projects", included: true },
      { name: "Up to 10 users", included: true },
      { name: "10GB storage", included: true },
      { name: "Basic analytics", included: true },
      { name: "24/7 support", included: false },
      { name: "Custom domain", included: false },
    ],
    buttonText: "Get Started",
    highlightText: "SAVE 50%",
  },
  {
    name: "Pro",
    price: "$99",
    originalPrice: "$199",
    description: "Best for growing teams and businesses",
    features: [
      { name: "Unlimited projects", included: true },
      { name: "Up to 50 users", included: true },
      { name: "100GB storage", included: true },
      { name: "Advanced analytics", included: true },
      { name: "24/7 priority support", included: true },
      { name: "Custom domain", included: true },
    ],
    buttonText: "Get Started",
    isPopular: true,
    highlightText: "MOST POPULAR",
  },
  {
    name: "Enterprise",
    price: "$199",
    originalPrice: "$399",
    description: "For large organizations with advanced needs",
    features: [
      { name: "Unlimited projects", included: true },
      { name: "Unlimited users", included: true },
      { name: "Unlimited storage", included: true },
      { name: "Custom analytics", included: true },
      { name: "24/7 dedicated support", included: true },
      { name: "Multiple custom domains", included: true },
    ],
    buttonText: "Contact Sales",
    highlightText: "SAVE 50%",
  },
];

const PricingTables: React.FC<PricingTablesProps> = ({
  title = "Simple, transparent pricing",
  subtitle = "Choose the perfect plan for your needs. All plans include a 14-day money-back guarantee.",
  plans = defaultPlans,
}) => {
  return (
    <div className="w-full bg-gradient-to-b from-slate-50 to-slate-100 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-teal-400">
            {title}
          </h2>
          <p className="text-slate-600 max-w-2xl mx-auto">{subtitle}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`relative rounded-2xl overflow-hidden border ${plan.isPopular ? "border-purple-400 shadow-lg shadow-purple-200/50" : "border-slate-200"} bg-white`}
            >
              {plan.isPopular && (
                <motion.div
                  className="absolute top-0 right-0 bg-gradient-to-r from-purple-600 to-teal-400 text-white text-xs font-bold px-3 py-1 rounded-bl-lg"
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                >
                  {plan.highlightText}
                </motion.div>
              )}

              {!plan.isPopular && plan.highlightText && (
                <div className="absolute top-0 right-0 bg-slate-800 text-white text-xs font-bold px-3 py-1 rounded-bl-lg">
                  {plan.highlightText}
                </div>
              )}

              <div className="p-6 md:p-8">
                <h3 className="text-xl font-bold text-slate-900 mb-2">
                  {plan.name}
                </h3>
                <p className="text-slate-500 text-sm mb-4">
                  {plan.description}
                </p>

                <div className="flex items-end mb-6">
                  <span className="text-4xl font-bold text-slate-900">
                    {plan.price}
                  </span>
                  {plan.originalPrice && (
                    <span className="text-slate-400 line-through ml-2 mb-1">
                      {plan.originalPrice}
                    </span>
                  )}
                  <span className="text-slate-500 ml-2 mb-1">/lifetime</span>
                </div>

                <Button
                  className={`w-full mb-6 ${plan.isPopular ? "bg-gradient-to-r from-purple-600 to-teal-400 hover:from-purple-700 hover:to-teal-500 text-white" : ""}`}
                  variant={plan.isPopular ? "default" : "outline"}
                >
                  {plan.buttonText}
                </Button>

                <div className="space-y-3">
                  {plan.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center">
                      {feature.included ? (
                        <Check className="h-5 w-5 text-teal-500 mr-2 flex-shrink-0" />
                      ) : (
                        <X className="h-5 w-5 text-slate-300 mr-2 flex-shrink-0" />
                      )}
                      <span
                        className={`text-sm ${feature.included ? "text-slate-700" : "text-slate-400"}`}
                      >
                        {feature.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-slate-500 text-sm">
            All prices are in USD. Need a custom plan?{" "}
            <a
              href="#"
              className="text-purple-600 font-medium hover:text-purple-700"
            >
              Contact us
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default PricingTables;
