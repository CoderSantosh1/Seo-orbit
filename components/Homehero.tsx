"use client";

import Image from "next/image";
import {
  FaArrowRight,
  FaFileAlt,
  FaPlay,
  FaTrophy,
  FaUsers,
} from "react-icons/fa";
import { motion } from "framer-motion";
import { siteData } from "@/data/site-data";

const hero = siteData.hero;

const iconMap = {
  users: FaUsers,
  file: FaFileAlt,
  trophy: FaTrophy,
} as const;

const ease = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  return (
    <section
      id="home"
      className="grid overflow-hidden bg-white lg:min-h-[560px] lg:grid-cols-2"
    >
      <motion.div
        initial={{ opacity: 0, x: -120 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1, ease }}
        className="flex min-w-0 items-center px-5 py-10 min-[380px]:px-6 sm:px-10 sm:py-16 lg:px-10 lg:py-12 xl:pl-[max(4rem,calc((100vw-1240px)/2))] xl:pr-14"
      >
        <div className="mx-auto w-full max-w-[620px] text-center sm:text-left lg:mr-0">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease }}
            className="mb-5 inline-flex items-center gap-2 rounded-full bg-red-50 px-4 py-2 text-[11px] sm:gap-3 font-semibold uppercase tracking-wide text-[#101722] sm:mb-6 sm:text-xs"
          >
            <span className="size-2.5 rounded-full bg-[#f21f27]" aria-hidden="true" />
            {hero.badge}
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, x: -70 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.85, delay: 0.25, ease }}
            className="mx-auto max-w-[640px] text-[28px] font-extrabold leading-[1.1] text-[#101722] break-words min-[380px]:text-[32px] sm:mx-0 sm:text-[42px] sm:leading-[1.05] lg:text-[36px] xl:text-[46px]"
          >
            <span className="block">{hero.title[0]}</span>
            <span className="block">{hero.title[1]}</span>

            <motion.span
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.55, ease }}
              className="block text-[#f21f27]"
            >
              {hero.title[2]}
            </motion.span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, x: -45 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.7, ease }}
            className="mx-auto mt-4 max-w-[570px] text-[15px] sm:mx-0 leading-6 text-slate-600 sm:mt-5 sm:text-base sm:leading-7"
          >
            {hero.description}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, x: -45 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.85, ease }}
            className="mt-6 flex flex-col items-stretch gap-3 min-[420px]:flex-row min-[420px]:flex-wrap min-[420px]:items-center min-[420px]:justify-center sm:mt-7 sm:justify-start sm:gap-4"
          >
            <motion.a
              href={hero.quoteHref}
              whileHover={{ y: -3, scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-[#f21f27] px-6 text-sm font-bold text-white shadow-[0_8px_18px_rgba(242,31,39,0.18)] transition-colors hover:bg-[#d9151c]"
            >
              {hero.quoteLabel}
              <FaArrowRight aria-hidden="true" />
            </motion.a>

            <motion.a
              href={hero.videoHref}
              target="_blank"
              rel="noreferrer"
              whileHover={{ y: -3, scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-red-50 px-5 text-sm font-semibold text-[#101722] transition-colors hover:bg-red-100"
            >
              <span className="flex size-7 items-center justify-center rounded-full bg-white text-[#f21f27] shadow-sm">
                <FaPlay className="ml-0.5 size-3" aria-hidden="true" />
              </span>
              {hero.videoLabel}
            </motion.a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 1, ease }}
            className="mt-8 grid grid-cols-3 gap-2 rounded-2xl bg-slate-50 p-3 sm:mt-10 sm:gap-0 sm:bg-transparent sm:p-0"
          >
            {hero.stats.map(({ amount, label, key }, index) => {
              const Icon = iconMap[key];

              return (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 1.05 + index * 0.12, ease }}
                  whileHover={{ y: -4 }}
                  className={`flex min-w-0 flex-col items-center gap-2 text-center sm:flex-row sm:gap-3 sm:px-4 sm:text-left sm:first:pl-0 sm:last:pr-0 lg:flex-col lg:items-start lg:px-3 xl:flex-row xl:items-center xl:px-4 ${
                    index < hero.stats.length - 1 ? "border-r border-slate-200 sm:border-slate-300" : ""
                  }`}
                >
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-red-50 text-base text-[#f21f27] sm:size-12 sm:text-lg">
                    <Icon aria-hidden="true" />
                  </span>

                  <span className="flex min-w-0 flex-col">
                    <strong className="text-[15px] font-extrabold leading-5 text-[#101722] sm:text-base">{amount}</strong>
                    <span className="text-[11px] leading-4 text-slate-700 sm:text-xs sm:leading-5">{label}</span>
                  </span>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 120 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1.1, delay: 0.1, ease }}
        className="relative aspect-[4/3] overflow-hidden bg-slate-100 sm:aspect-[16/10] lg:aspect-auto lg:min-h-[560px]"
      >
        <motion.div
          initial={{ scale: 1.12 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5, delay: 0.1, ease }}
          className="absolute inset-0"
        >
          <Image
            src={hero.image}
            alt={hero.imageAlt}
            priority
            fill
            className="object-cover object-center"
            sizes="(max-width: 1023px) 100vw, 50vw"
          />
        </motion.div>

        {/* White reveal */}
        <motion.div
          initial={{ opacity: 0.35 }}
          animate={{ opacity: 0 }}
          transition={{
            duration: 1.1,
            delay: 0.15,
            ease,
          }}
          className="pointer-events-none absolute inset-0 bg-white"
        />
      </motion.div>
    </section>
  );
}