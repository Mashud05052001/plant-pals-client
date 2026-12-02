import ContactForm from "@/src/components/modules/contact/ContactForm";
import { contactUsArray } from "@/src/constant/contact.constant";
import { LuMessageCircle } from "react-icons/lu";

export default function Page() {
  return (
    <div className="grid gap-10 py-4 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14 lg:py-8">
      {/* Intro + contact details */}
      <section>
        <span className="eyebrow">
          <LuMessageCircle className="size-3.5" /> Get in touch
        </span>
        <h1 className="section-title mt-4 sm:text-5xl">
          We&apos;d love to{" "}
          <span className="text-gradient-leaf whitespace-nowrap italic">hear from you</span>
        </h1>
        <p className="section-subtitle max-w-lg">
          Questions, feedback or a plant emergency? Send us a message and our team will
          get back to you as soon as possible.
        </p>

        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
          {contactUsArray?.map((item) => (
            <li key={item.id} className="leaf-card leaf-card-hover flex items-center gap-4 p-5">
              <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-common-100 text-xl text-common-700 dark:bg-common-900/60 dark:text-common-300">
                <item.icon />
              </span>
              <div className="min-w-0">
                <h2 className="font-sans text-sm font-semibold tracking-normal text-common-900 dark:text-common-100">
                  {item.title}
                </h2>
                <p className="mt-0.5 break-words text-sm text-gray-600 dark:text-gray-400">
                  {item.value}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* Form */}
      <section className="leaf-card relative overflow-hidden p-6 sm:p-10">
        <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-common-100/70 blur-2xl dark:bg-common-900/40" />
        <h2 className="relative font-display text-2xl font-semibold text-common-900 sm:text-3xl dark:text-common-50">
          Facing any issue?
        </h2>
        <p className="relative mt-2 text-sm text-gray-500 dark:text-gray-400">
          Fill in the form and we&apos;ll reply to your email.
        </p>
        <div className="relative mt-8">
          <ContactForm />
        </div>
      </section>
    </div>
  );
}
