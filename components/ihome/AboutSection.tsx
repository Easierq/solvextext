"use client";
import { CheckCircle, Users, Hammer, Clock, Ruler } from "lucide-react";
import { motion } from "framer-motion";

export default function AboutSection() {
  const features = [
    {
      icon: Ruler,
      title: "Expert Carpenters",
      description: "Certified craftsmen with years of carpentry experience",
    },
    {
      icon: Clock,
      title: "On-Time Completion",
      description: "We respect your schedule and deliver projects on time",
    },
    {
      icon: Hammer,
      title: "25+ Years Experience",
      description: "Trusted carpentry solutions since 1998",
    },
    {
      icon: Users,
      title: "Licensed Team",
      description: "Fully licensed and insured carpentry professionals",
    },
  ];

  const stats = [
    { number: "25+", label: "Years in Business" },
    { number: "1,500+", label: "Projects Completed" },
    { number: "12", label: "Expert Carpenters" },
    { number: "4.9", label: "Average Rating" },
  ];

  return (
    <section className="py-16">
      <div className="px-[4%] lg:px-[7%] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="mb-6">
              <span className="text-primary-600 font-semibold text-lg">
                About Our Company
              </span>
              <h2 className="text-4xl font-bold text-gray-800 mt-2 mb-4">
                Your Trusted
                <span className="text-primary-600"> Carpentry Partner</span>
              </h2>
              <div className="w-20 h-1 bg-primary-600"></div>
            </div>

            <p className="text-gray-600 text-lg leading-relaxed mb-6">
              Since 1998, CraftMaster Carpentry has been providing exceptional
              carpentry services to homes and businesses. We specialize in
              custom woodwork, renovations, and construction with a commitment
              to quality craftsmanship, honest pricing, and customer
              satisfaction.
            </p>

            <p className="text-gray-600 text-lg leading-relaxed mb-8">
              Our team of licensed carpenters combines traditional woodworking
              skills with modern techniques to deliver beautiful, durable
              results for every project, from custom furniture to full-scale
              renovations.
            </p>

            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <CheckCircle className="w-6 h-6 text-primary-600 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-gray-800 mb-1">
                    Custom Solutions
                  </h4>
                  <p className="text-gray-600">
                    Every project is tailored to your specific needs and vision.
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <CheckCircle className="w-6 h-6 text-primary-600 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-gray-800 mb-1">
                    Transparent Pricing
                  </h4>
                  <p className="text-gray-600">
                    No hidden costs - we provide detailed quotes upfront.
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <CheckCircle className="w-6 h-6 text-primary-600 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-gray-800 mb-1">
                    Quality Materials & Warranty
                  </h4>
                  <p className="text-gray-600">
                    Premium lumber and materials backed by our workmanship
                    warranty.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Image */}
          <motion.div
            initial={{ opacity: 0, x: 0 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1504148455328-c376907d081c?w=600&h=700&fit=crop"
                alt="Carpentry Work"
                className="rounded-2xl shadow-2xl"
              />
              <div className="absolute -bottom-6 -left-6 bg-primary-600 text-white p-6 rounded-xl shadow-xl">
                <div className="text-4xl font-bold mb-1">25+</div>
                <div className="text-primary-100">
                  Years of Professional Craftsmanship
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Features Grid */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16"
        >
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="text-center p-6 bg-gray-50 rounded-xl hover:bg-primary-50 transition-colors duration-300 group"
              >
                <div className="bg-white group-hover:bg-primary-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg transition-colors duration-300">
                  <Icon className="w-8 h-8 text-primary-600 group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="text-lg font-bold text-gray-800 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600 text-sm">{feature.description}</p>
              </div>
            );
          })}
        </motion.div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-primary-600 to-primary-700 rounded-2xl p-12 text-white"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl md:text-5xl font-bold mb-2">
                  {stat.number}
                </div>
                <div className="text-primary-100 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
