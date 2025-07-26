import React from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

interface FAQItem {
  question: string;
  answer: string;
}

interface FAQAccordionProps {
  title?: string;
  subtitle?: string;
  faqs?: FAQItem[];
}

const FAQAccordion = ({
  title = "Frequently Asked Questions",
  subtitle = "Everything you need to know about our product and services.",
  faqs = [
    {
      question: "What is the difference between the pricing plans?",
      answer:
        "Our pricing plans differ in features, usage limits, and support levels. The Basic plan is perfect for individuals, while Pro and Enterprise plans offer more advanced features for teams and organizations.",
    },
    {
      question: "Can I upgrade or downgrade my plan later?",
      answer:
        "Yes, you can easily upgrade or downgrade your plan at any time. When you upgrade, you'll be charged the prorated difference. When you downgrade, the new pricing will take effect at the start of your next billing cycle.",
    },
    {
      question: "Do you offer a free trial?",
      answer:
        "Yes, we offer a 14-day free trial on all our plans. No credit card is required to start your trial, and you can cancel anytime during the trial period without being charged.",
    },
    {
      question: "How does billing work?",
      answer:
        "We offer both monthly and annual billing options. With annual billing, you get a 20% discount compared to monthly billing. You'll receive invoices via email, and you can also access them in your account dashboard.",
    },
    {
      question: "What payment methods do you accept?",
      answer:
        "We accept all major credit cards (Visa, MasterCard, American Express), PayPal, and bank transfers for annual plans. All payments are processed securely through our payment providers.",
    },
  ],
}: FAQAccordionProps) => {
  return (
    <div className="w-full bg-background py-16 px-4 md:px-8 lg:px-12">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-purple-600 to-teal-400 bg-clip-text text-transparent">
            {title}
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            {subtitle}
          </p>
        </div>

        <Accordion type="single" collapsible className="w-full">
          {faqs.map((faq, index) => (
            <AccordionItem
              key={index}
              value={`item-${index}`}
              className="border-b border-muted"
            >
              <AccordionTrigger className="text-lg font-medium py-6 hover:text-purple-600 transition-colors">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground pb-6 pt-2">
                <p>{faq.answer}</p>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

        <div className="mt-12 text-center">
          <p className="text-muted-foreground mb-4">Still have questions?</p>
          <a
            href="#contact"
            className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-gradient-to-r from-purple-600 to-teal-400 text-white font-medium hover:opacity-90 transition-opacity"
          >
            Contact Support
          </a>
        </div>
      </div>
    </div>
  );
};

export default FAQAccordion;
