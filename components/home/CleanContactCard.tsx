"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

const EMAIL = "jeremiahmadronio2003@gmail.com";

export default function CleanContactCard() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      name.trim()
        ? `Project inquiry from ${name.trim()}`
        : "Project inquiry from portfolio",
    );
    const body = encodeURIComponent(
      message.trim() || "Hi Jeremiah, I'd like to talk about a project.",
    );
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
  };

  return (
    <section className="relative w-full overflow-hidden bg-white pt-4 pb-16 sm:pt-6 sm:pb-22">
      <div className="mx-auto max-w-[1060px] px-6 sm:px-10">
        <div className="grid grid-cols-1 items-center gap-10 rounded-[2.25rem] bg-[#062035] p-8 sm:p-12 lg:grid-cols-12 lg:gap-12 shadow-[0_24px_60px_rgba(6,32,53,0.16)]">
          {/* Left Intro */}
          <div className="text-white lg:col-span-6">
            <div className="relative h-14 w-14 overflow-hidden rounded-full ring-2 ring-[#89c2e6]/70">
              <Image
                src="/asset/profile-ocean.jpg"
                alt="Jeremiah portrait"
                fill
                sizes="56px"
                className="object-cover object-top"
              />
            </div>

            <h2 className="mt-6 text-[2.1rem] sm:text-[2.6rem] font-extrabold leading-[1.08] tracking-[-0.035em] text-white">
              Have something
              <br />
              to build?
            </h2>
            <p className="mt-4 max-w-md text-[15px] leading-[1.65] text-white/75">
              Tell me what you need and roughly when you need it. I&apos;ll
              reply with an honest take and a clear plan.
            </p>
            <a
              href={`mailto:${EMAIL}`}
              className="mt-5 inline-block border-b border-[#89c2e6]/55 pb-0.5 text-[14.5px] font-bold text-[#89c2e6] transition-colors hover:border-white hover:text-white"
            >
              {EMAIL}
            </a>
          </div>

          {/* Right Clean White Form */}
          <form
            onSubmit={handleSubmit}
            className="rounded-[1.75rem] bg-white p-6 sm:p-7 text-[#062035] lg:col-span-6"
          >
            <div>
              <label
                htmlFor="home-contact-name"
                className="block text-[12.5px] font-extrabold text-[#062035]"
              >
                Your name
              </label>
              <input
                id="home-contact-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Alex Cruz"
                className="mt-2 w-full rounded-xl bg-[#f3f7fa] px-4 py-3 text-[14px] text-[#062035] placeholder:text-[#062035]/40 focus:outline-none focus:ring-2 focus:ring-[#89c2e6]"
              />
            </div>

            <div className="mt-4">
              <label
                htmlFor="home-contact-message"
                className="block text-[12.5px] font-extrabold text-[#062035]"
              >
                What do you need?
              </label>
              <textarea
                id="home-contact-message"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="A web system for our team, or an API review"
                className="mt-2 w-full resize-none rounded-xl bg-[#f3f7fa] px-4 py-3 text-[14px] text-[#062035] placeholder:text-[#062035]/40 focus:outline-none focus:ring-2 focus:ring-[#89c2e6]"
              />
            </div>

            <button
              type="submit"
              className="group mt-5 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#89c2e6] px-6 py-3 text-[13.5px] font-extrabold text-[#062035] transition-colors hover:bg-[#75b6e0]"
            >
              <span>Write the email</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
