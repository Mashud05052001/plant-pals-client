import banner from "@/src/assets/about/plant_about.jpg";
import AboutCarousel from "@/src/components/modules/about/AboutCarousel";
import AboutTimeLine from "@/src/components/modules/about/AboutTimeLine";
import { aboutTeamMembers } from "@/src/constant/about.constant";
import Image from "next/image";
import Link from "next/link";
import { LuHeartHandshake, LuSprout } from "react-icons/lu";

export default function Page() {
  return (
    <div className="mx-auto w-full space-y-24">
      {/* Hero banner */}
      <section className="relative overflow-hidden rounded-4xl shadow-leaf-lg">
        <div className="relative min-h-[22rem] sm:min-h-[26rem] lg:min-h-[30rem]">
          <Image
            src={banner}
            alt="Hands caring for young plants"
            fill
            priority
            placeholder="blur"
            sizes="(max-width: 1280px) 100vw, 1280px"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-common-950/90 via-common-900/60 to-common-800/20" />
          <div className="absolute inset-x-0 bottom-0 p-6 sm:p-10 lg:p-14">
            <span className="eyebrow bg-white/15 text-white backdrop-blur dark:bg-white/15 dark:text-white">
              <LuSprout className="size-3.5" /> Our story
            </span>
            <h1 className="mt-4 max-w-3xl text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">
              About <span className="italic text-leaf-300">Plant Pals</span>
            </h1>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-common-50/90 sm:text-lg">
              Your go-to place for gardening tips, advice and community. Whether you&apos;re a
              seasoned gardener or just starting out, we bring you expert insight, practical
              techniques and a space to share your passion for greenery.
            </p>
          </div>
        </div>
      </section>

      {/* Roadmap */}
      <section>
        <div className="mb-12 text-center">
          <span className="eyebrow">How we grew</span>
          <h2 className="section-title mt-4">Project &amp; development roadmap</h2>
        </div>
        <AboutTimeLine />
      </section>

      {/* Team */}
      <section>
        <div className="mb-12 text-center">
          <span className="eyebrow">The gardeners behind it</span>
          <h2 className="section-title mt-4">Meet our team</h2>
          <p className="section-subtitle mx-auto max-w-2xl">
            A small crew of designers, developers and plant nerds.
          </p>
        </div>
        <ul className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-6">
          {aboutTeamMembers.map((member) => (
            <li
              key={member.id}
              className="leaf-card leaf-card-hover group flex flex-col items-center p-4 text-center"
            >
              <div className="relative size-24 overflow-hidden rounded-full ring-4 ring-common-100 transition-transform duration-300 group-hover:scale-105 sm:size-28 dark:ring-common-900">
                <Image
                  src={member?.image}
                  alt={member?.name}
                  fill
                  sizes="112px"
                  className="object-cover"
                />
              </div>
              <h3 className="mt-4 text-sm font-semibold text-common-900 dark:text-common-100">
                {member?.name}
              </h3>
              <p className="mt-0.5 text-xs text-gray-500 dark:text-gray-400">{member?.role}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Mission & vision */}
      <section>
        <AboutCarousel />
      </section>

      {/* Community & future */}
      <section className="grid gap-6 md:grid-cols-2">
        <div className="leaf-card p-8">
          <span className="grid size-12 place-items-center rounded-2xl bg-common-100 text-common-700 dark:bg-common-900/60 dark:text-common-300">
            <LuHeartHandshake className="size-6" />
          </span>
          <h3 className="mt-5 font-display text-2xl font-semibold text-common-900 dark:text-common-50">
            Our community
          </h3>
          <p className="mt-3 leading-relaxed text-gray-600 dark:text-gray-400">
            At the heart of Plant Pals are gardeners of every level who share knowledge,
            swap experiences and support each other. Whether you&apos;re seeking advice or
            offering tips, every interaction helps us grow together.
          </p>
        </div>
        <div className="leaf-card p-8">
          <span className="grid size-12 place-items-center rounded-2xl bg-blue-100 text-blue-700 dark:bg-blue-900/50 dark:text-blue-300">
            <LuSprout className="size-6" />
          </span>
          <h3 className="mt-5 font-display text-2xl font-semibold text-common-900 dark:text-common-50">
            Our future goal
          </h3>
          <p className="mt-3 leading-relaxed text-gray-600 dark:text-gray-400">
            We&apos;re working on advanced gardening tools, personalised plant-care schedules
            and partnerships with local nurseries — building a complete gardening ecosystem
            for our members.
          </p>
        </div>
      </section>

      {/* Call to action */}
      <section className="relative overflow-hidden rounded-4xl bg-gradient-to-br from-common-700 to-common-900 px-6 py-14 text-center text-white shadow-leaf-lg sm:px-12">
        <div aria-hidden="true" className="absolute -left-10 -top-10 h-48 w-48 rounded-full bg-leaf-400/20 blur-3xl" />
        <div aria-hidden="true" className="absolute -bottom-16 right-0 h-56 w-56 rounded-full bg-common-400/20 blur-3xl" />
        <h2 className="relative text-3xl font-semibold sm:text-4xl">Thanks for visiting us 🌿</h2>
        <p className="relative mx-auto mt-3 max-w-xl text-common-100/90">
          Come plant something with us — your first post could help another gardener today.
        </p>
        <Link
          href="/register"
          className="relative mt-8 inline-flex rounded-full bg-white px-7 py-3 text-sm font-semibold text-common-800 shadow-lg transition hover:-translate-y-0.5 hover:bg-common-50"
        >
          Join Plant Pals
        </Link>
      </section>
    </div>
  );
}
