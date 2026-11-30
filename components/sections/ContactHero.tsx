"use client";

import { motion } from "framer-motion";

export default function ContactHero() {
  return (
    <section className="section-padding bg-gradient-to-br from-gray-950 via-gray-900 to-primary-950">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto text-center"
        >
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-100 mb-6">
            Book a GTM Audit
          </h1>
          <p className="text-xl sm:text-2xl text-gray-400 max-w-2xl mx-auto">
            Let&apos;s identify what&apos;s broken in your Go-To-Market systems and how to fix it.
          </p>
          <p className="mt-6 text-base sm:text-lg text-gray-400">
            Prefer email? Write to us at{" "}
            <a
              href="mailto:contact@siyasphere.in"
              className="font-semibold text-[#7FC6C4] hover:text-primary-300 underline-offset-4 hover:underline transition-colors"
            >
              contact@siyasphere.in
            </a>
          </p>
        </motion.div>
      </div>
    </section>
  );
}

