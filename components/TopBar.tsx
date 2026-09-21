import Link from "next/link";
import { person } from "@/lib/content";

export default function TopBar({ back = false }: { back?: boolean }) {
  return (
    <header className="top">
      <Link href="/" className="top__name">
        {back ? "Back to the series" : person.name}
      </Link>
      <nav className="top__links" aria-label="Contact">
        <a className="u" href={person.resume} target="_blank" rel="noopener">
          Resume
        </a>
        <a className="u" href={`mailto:${person.email}`}>
          Email
        </a>
      </nav>
    </header>
  );
}
