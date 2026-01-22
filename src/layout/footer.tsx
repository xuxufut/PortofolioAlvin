import ContactButton from "@/components/contact-form/contact-button";
import { GithubIcon, LinkedinIcon, TwitterIcon } from "@/components/icons";
import { siteMetadata } from "@/data/siteMetaData.mjs";

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-zinc-200 px-6 py-10 dark:border-zinc-800">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 sm:flex-row">
        {/* Left */}
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          © {new Date().getFullYear()} {siteMetadata.author}. All rights
          reserved.
        </p>

        {/* Center */}
        <ContactButton />

        {/* Right */}
        <div className="flex items-center gap-4">
          <a
            href={siteMetadata.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Github"
          >
            <GithubIcon className="h-5 w-5 hover:text-accent" />
          </a>

          <a
            href={siteMetadata.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
          >
            <LinkedinIcon className="h-5 w-5 hover:text-accent" />
          </a>

          <a
            href={siteMetadata.twitter}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Twitter"
          >
            <TwitterIcon className="h-5 w-5 hover:text-accent" />
          </a>
        </div>
      </div>
    </footer>
  );
}
