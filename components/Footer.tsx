"use client";

import Link from "next/link";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-sm text-muted-foreground">
          © {year} Salami Jasmin. All rights reserved.
        </p>

        <div className="flex items-center gap-6">
          <Link
            href="/SALAMI%20JASMIN%20CV.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-muted-foreground hover:text-primary transition-colors"
          >
            Résumé (PDF)
          </Link>

          <Link
            href="mailto:salamijasmin@gmail.com"
            className="text-sm text-muted-foreground hover:text-primary transition-colors"
          >
            salamijasmin@gmail.com
          </Link>

          <Link
            href="https://linkedin.com/in/jasmin-salami-872b11263"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-muted-foreground hover:text-primary transition-colors"
          >
            LinkedIn
          </Link>

          <Link
            href="https://github.com/missjasminthetb"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-muted-foreground hover:text-primary transition-colors"
          >
            GitHub
          </Link>
        </div>
      </div>
    </footer>
  );
}
