import { useState, type FormEvent } from "react";
import { ArrowUpRightIcon } from "lucide-react";
import Asset from "../elements/Asset";
import Letter from "../../components/elements/Letter";
import { links, type AssetName } from "../../assets";

const socials: { name: AssetName; label: string; href: string }[] = [
  { name: "linkedin", label: "LinkedIn", href: links.linkedin },
  { name: "github", label: "GitHub", href: links.github },
];

export default function Contact() {
  const [email, setEmail] = useState("");

  // Press Enter or the arrow button to open the visitor's email app
  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    const body = encodeURIComponent(`Hi! You can reach me at ${email}`);
    window.location.href = `mailto:${links.email}?subject=Let's%20make%20it%20real&body=${body}`;
  }

  return (
    <footer id="contact" className="@container relative bg-[#0D0F14]">
      <div
        className="relative isolate overflow-hidden rounded-t-[64px] lg:block lg:aspect-[1920/918] lg:rounded-t-[1.667cqw]
      flex w-full flex-col items-center justify-center gap-8 md:gap-24 lg:gap-24 min-h-svh 
        bg-cover bg-center bg-no-repeat
        bg-[#0D0F14]
        md:bg-[url('/assets/illustrations/footer-bg/768x642.svg')]
        lg:bg-[url('/assets/illustrations/footer-bg/1024x655.svg')]
        xl:bg-[url('/assets/illustrations/footer-bg/default.svg')]
       text-[#F4F2EC]"
      >
        <div className="order-3 flex items-center justify-center gap-6 pt-12 lg:contents">
          <a
            href="#home"
            aria-label="Back to top"
            className="rounded-md transition hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sun lg:absolute lg:left-[10.1%] lg:top-[20.5%]"
          >
            <Asset
              name="logo"
              alt="Pixeleir logo"
              className="h-8 w-8 lg:h-[4cqw] lg:w-[3.23cqw]"
            />
          </a>
          {socials.map((social, index) => (
            <a
              key={social.name}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${social.label} (opens in a new tab)`}
              title={social.label}
              className={`rounded-md transition hover:-translate-y-1 hover:opacity-75 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sun lg:absolute lg:top-[21%] ${index === 0 ? "lg:left-[15%]" : "lg:left-[20.5%]"}`}
            >
              <Asset
                name={social.name}
                alt=""
                className="size-8 lg:size-[3.5cqw]"
              />
            </a>
          ))}
        </div>

        <div className="order-2 px-6 lg:absolute lg:z-10 lg:left-[55.9%] lg:top-[13.5%] lg:w-[40%] lg:p-0">
          <p className="text-xs leading-normal sm:text-xs md:text-sm lg:text-base">
            <strong className="block">Got an idea? Let's make it real.</strong>
            <span className="text-sky">
              Open to collaborations, internships, and good conversations about
              design and code.
            </span>
          </p>
          <form
            onSubmit={handleSubmit}
            className="relative mt-8 lg:mt-[1.8cqw] lg:w-[90.7%]"
          >
            <input
              type="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="Email Address"
              aria-label="Email Address"
              className="w-full border-b border-sky bg-transparent pb-3 pr-10 text-lg text-white outline-none transition-colors placeholder:italic placeholder:text-sky focus:border-white lg:pb-[0.6cqw] text-xs leading-normal sm:text-xs md:text-sm lg:text-base"
            />
            <button
              type="submit"
              aria-label="Send email"
              className="absolute bottom-1 right-0 flex size-7 cursor-pointer items-center justify-center rounded-full text-sky transition hover:bg-sun hover:text-brand focus-visible:outline-2 focus-visible:outline-sun"
            >
              <ArrowUpRightIcon aria-hidden="true" className="size-4" />
            </button>
          </form>
          <a
            href={`mailto:${links.email}`}
            className="mt-3 inline-block min-h-6 break-all text-xs underline-offset-4 transition-colors hover:text-[#0D0F14] hover:underline focus-visible:outline-2 focus-visible:outline-sun md:text-sm"
          >
            {links.email}
          </a>
        </div>

        <h2 className="order-1 px-4 pb-10 pt-20 text-center text-[17cqw] font-bold italic leading-[0.958] tracking-[-0.06em] lg:absolute lg:inset-x-0 lg:top-[39%] lg:whitespace-nowrap lg:p-0 lg:text-[13.2cqw]">
          <span className="block whitespace-nowrap lg:inline">
            Let’s g
            <Letter
              name="contactLetterE"
              char="e"
              slot={0.4}
              width={0.9}
              height={0.9}
              drop={0.2}
            />
            t{" "}
          </span>
          <span className="block whitespace-nowrap lg:inline">
            in to
            <Letter
              name="contactLetterU"
              char="u"
              slot={0.5}
              width={0.9}
              height={0.9}
              drop={0.2}
            />
            ch
          </span>
        </h2>

        <p className="relative order-4 py-24 text-center lg:absolute lg:inset-x-0 lg:top-[73.5%] lg:p-0 text-sm leading-normal sm:text-xs md:text-sm lg:text-base">
          All Rights Reserved© 2026 Pixeleir · Made with curiosity.
        </p>
      </div>
    </footer>
  );
}
