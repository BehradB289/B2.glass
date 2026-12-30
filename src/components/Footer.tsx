import { Download } from 'lucide-react';

interface FooterProps {
  onDownloadCss: () => void;
}

const GITHUB_URL = 'https://github.com/BehradB289';
const LINKEDIN_URL = 'https://www.linkedin.com/in/behrad-besharati-9172513a1';

export function Footer({ onDownloadCss }: FooterProps) {
  return (
    <footer className="border-t border-white/10 px-4 py-12 sm:px-6">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-8">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <a
              href="#top"
              className="font-display text-base font-semibold tracking-tight text-white"
            >
              b2glass
            </a>
            <p className="mt-1.5 text-xs text-[#8D9CB5]">
              Obsidian Liquid Glass UI Framework &amp; Optical Animation Engine · Built by Behrad
              Besharati · MIT License
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-xs text-[#98A6BE]">
            <a href="#architecture" className="transition-colors hover:text-white">
              Architecture
            </a>
            <a href="#animations" className="transition-colors hover:text-white">
              Animations
            </a>
            <a href="#components" className="transition-colors hover:text-white">
              Component Lab
            </a>
            <a href="#tuner" className="transition-colors hover:text-white">
              Physics Tuner
            </a>
            <a href="#quickstart" className="transition-colors hover:text-white">
              Quick Start
            </a>
            <button
              type="button"
              onClick={onDownloadCss}
              className="inline-flex items-center gap-1.5 font-medium text-[#6CE8FF] transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-[#6CE8FF]"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>b2glass.css</span>
            </button>
          </div>
        </div>

        {/* Creator Social Links */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/8 pt-6">
          <span className="text-xs text-[#8D9CB5]">Connect with the creator</span>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Behrad Besharati on GitHub (BehradB289)"
              className="b2-btn b2-reactive b2-press !min-h-[38px] !px-3.5 text-xs whitespace-nowrap"
            >
              <svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
                className="text-[#E2EEFF]"
              >
                <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
              </svg>
              <span>GitHub · @BehradB289</span>
            </a>

            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Behrad Besharati on LinkedIn"
              className="b2-btn b2-reactive b2-press !min-h-[38px] !px-3.5 text-xs whitespace-nowrap"
            >
              <svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
                className="text-[#6CE8FF]"
              >
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
              </svg>
              <span>LinkedIn · Behrad Besharati</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
