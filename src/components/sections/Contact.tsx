import { useState, type FormEvent } from "react";
import Asset from "../elements/Asset";
import Letter from "../../components/elements/Letter";
import { links, type AssetName } from "../../assets";

const socials: { name: AssetName; label: string; href: string }[] = [
  { name: "linkedin", label: "LinkedIn", href: links.linkedin },
  { name: "github", label: "GitHub", href: links.github },
];

export default function Contact() {
  const [email, setEmail] = useState("");

  // Press Enter to open the visitor's email app
  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    const body = encodeURIComponent(`Hi! You can reach me at ${email}`);
    window.location.href = `mailto:${links.email}?subject=Let's%20make%20it%20real&body=${body}`;
  }

  return (
    <footer id="contact" className="@container relative">
      <div className="relative isolate overflow-hidden rounded-t-[64px] bg-brand text-white lg:block lg:aspect-[1920/918] lg:rounded-t-[1.667cqw]">
        <Asset
          name="contactBg"
          fit="object-contain"
          className="pointer-events-none absolute left-0 h-full w-full"
          fallback="bg-white/5 text-white/60 items-end!"
        />

        <div className="order-3 flex items-center justify-center gap-6 pt-12 lg:contents">
          <a
            href="#home"
            aria-label="Back to top"
            className="transition hover:-translate-y-1 lg:absolute lg:left-[10.1%] lg:top-[20.5%]"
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
              rel="noreferrer"
              aria-label={social.label}
              className={`transition hover:-translate-y-1 lg:absolute lg:top-[21%] ${index === 0 ? "lg:left-[15%]" : "lg:left-[20.5%]"}`}
            >
              <Asset
                name={social.name}
                alt={social.label}
                className="size-8 lg:size-[3.5cqw]"
              />
            </a>
          ))}
        </div>

        <div className="order-2 px-6 lg:absolute lg:left-[55.9%] lg:top-[13.5%] lg:w-[40%] lg:p-0">
          <p className="text-xs leading-normal sm:text-xs md:text-sm lg:text-base">
            <strong className="block">Got an idea? Let's make it real.</strong>
            <span className="text-sky">
              Open to collaborations, internships, and good conversations about
              design and code.
            </span>
          </p>
          <form
            onSubmit={handleSubmit}
            className="mt-8 lg:mt-[1.8cqw] lg:w-[90.7%]"
          >
            <input
              type="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="Email Address"
              aria-label="Email Address"
              className="w-full border-b border-sky bg-transparent pb-3 text-lg text-white outline-none transition-colors placeholder:italic placeholder:text-sky focus:border-white lg:pb-[0.6cqw] text-xs leading-normal sm:text-xs md:text-sm lg:text-base"
            />
          </form>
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

        <p className="relative order-4 py-24 text-center font-bold lg:absolute lg:inset-x-0 lg:top-[73.5%] lg:p-0 text-sm leading-normal sm:text-xs md:text-sm lg:text-base">
          @2026 Pixeleir
        </p>
      </div>
    </footer>
  );
}
