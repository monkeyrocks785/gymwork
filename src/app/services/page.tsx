import type { Metadata } from "next";
import Link from "next/link";
import { whatsappLinks, pricing } from "@/config/site";

export const metadata: Metadata = {
  title: "Services & Pricing | Liftology",
  description:
    "View personal training packages and pricing. Hourly, weekly, and monthly plans available. Certified fitness trainer.",
};

const plans = [
  {
    name: "Hourly Session",
    price: pricing.hourly.price,
    period: pricing.hourly.period,
    description: "Perfect for those who want to try out or need occasional guidance.",
    features: [
      "1-on-1 training session",
      "60 minutes per session",
      "Customized workout plan",
      "Form correction & technique",
      "Post-session summary",
      "WhatsApp support",
    ],
    popular: false,
    whatsappLink: whatsappLinks.hourly,
  },
  {
    name: "Weekly Package",
    price: pricing.weekly.price,
    period: pricing.weekly.period,
    description: "Ideal for building consistency and seeing real progress.",
    features: [
      "5 training sessions / week",
      "60 minutes per session",
      "Personalized weekly plan",
      "Nutrition guidance",
      "Progress tracking",
      "WhatsApp support",
      "Flexible scheduling",
    ],
    popular: true,
    whatsappLink: whatsappLinks.weekly,
  },
  {
    name: "Monthly Package",
    price: pricing.monthly.price,
    period: pricing.monthly.period,
    description: "The ultimate commitment to your transformation journey.",
    features: [
      "20 training sessions / month",
      "60 minutes per session",
      "Full training & nutrition plan",
      "Weekly body measurements",
      "Supplement guidance",
      "Priority WhatsApp support",
      "Flexible scheduling",
      "Progress photos & reports",
    ],
    popular: false,
    whatsappLink: whatsappLinks.monthly,
  },
];

const extras = [
  {
    title: "Diet & Nutrition Plan",
    price: "₹1,500",
    desc: "A complete customized meal plan tailored to your goals, preferences, and lifestyle.",
  },
  {
    title: "Online Training",
    price: "₹2,500",
    desc: "Can't make it to the gym? Get a fully personalized program with video calls and form reviews.",
  },
  {
    title: "Competition Prep",
    price: "Custom",
    desc: "Specialized training for bodybuilding, fitness, or athletic competitions. Pricing depends on timeline and requirements.",
  },
];

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-mesh" />
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="heading-lg text-white mb-6 animate-fade-in-up">
              Services & <span className="text-gradient">Pricing</span>
            </h1>
            <p className="text-gray-400 text-lg leading-relaxed animate-fade-in-up delay-200">
              Choose the plan that fits your goals and schedule. All packages
              include personalized attention and professional guidance.
            </p>
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {plans.map((plan) => (
              <div
                key={plan.name}
                className={`relative rounded-3xl p-[1px] ${
                  plan.popular
                    ? "bg-gradient-to-b from-orange-500 to-orange-600"
                    : "bg-white/10"
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-orange-500 to-orange-600 text-white text-xs font-bold px-4 py-1.5 rounded-full">
                    MOST POPULAR
                  </div>
                )}
                <div className="glass-card rounded-3xl p-8 h-full flex flex-col !transform-none !hover:transform-none">
                  <div className="mb-6">
                    <h3 className="text-white font-semibold text-xl mb-2">
                      {plan.name}
                    </h3>
                    <p className="text-gray-400 text-sm mb-4">
                      {plan.description}
                    </p>
                    <div className="flex items-baseline gap-2">
                      <span className="text-4xl font-bold text-gradient">
                        {plan.price}
                      </span>
                      <span className="text-gray-500 text-sm">
                        {plan.period}
                      </span>
                    </div>
                  </div>

                  <div className="flex-1">
                    <ul className="space-y-3 mb-8">
                      {plan.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-3 text-gray-300 text-sm"
                        >
                          <svg
                            className="w-5 h-5 text-orange-500 flex-shrink-0 mt-0.5"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth={2}
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M4.5 12.75l6 6 9-13.5"
                            />
                          </svg>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <a
                    href={plan.whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={plan.popular ? "btn-primary w-full justify-center" : "btn-outline w-full justify-center"}
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                    </svg>
                    Book on WhatsApp
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Extras */}
      <section className="section-padding border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="heading-lg text-white mb-4">
              Additional <span className="text-gradient">Services</span>
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Supplement your training with these add-on services for a complete
              fitness experience.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {extras.map((extra) => (
              <div key={extra.title} className="glass-card rounded-2xl p-8 group">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-white font-semibold text-lg">
                    {extra.title}
                  </h3>
                  <span className="text-gradient font-bold text-lg">
                    {extra.price}
                  </span>
                </div>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {extra.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding border-t border-white/5">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Not Sure Which Plan to Choose?
          </h2>
          <p className="text-gray-400 text-lg mb-8">
            Send me a message on WhatsApp and I will help you pick the perfect
            package for your goals.
          </p>
          <a
            href={whatsappLinks.helpChoose}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            Chat on WhatsApp
          </a>
        </div>
      </section>
    </>
  );
}