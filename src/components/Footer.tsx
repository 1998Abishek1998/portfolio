import { socialLinks } from "../content/site";

const Footer = () => {
  return (
    <footer className="mx-auto flex max-w-5xl flex-col gap-7 px-8 pb-6 sm:px-16">
      <hr className="border-slate-200" />

      <div className="flex flex-wrap items-center justify-between gap-7">
        <p>
          © {new Date().getFullYear()} <strong>Abishek Timsina</strong>. All rights reserved.
        </p>

        <a
          href="https://pagespeed.web.dev/analysis?url=https%3A%2F%2Fabishek-timsina.vercel.app&form_factor=desktop"
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full border border-green-400 px-4 py-1 text-sm text-green-300"
        >
          Lighthouse 100 on desktop · 0 layout shift · Test it live
        </a>

        <div className="flex gap-3 justify-center items-center">
          {socialLinks.map((link) => (
            <a
              key={link.name}
              href={link.link}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={link.name}
            >
              <img
                src={link.iconUrl}
                alt=""
                loading="lazy"
                decoding="async"
                width="24"
                height="24"
                className="w-6 h-6 object-contain"
              />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
