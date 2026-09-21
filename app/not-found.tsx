import Link from "next/link";
import TopBar from "@/components/TopBar";

export default function NotFound() {
  return (
    <>
      <TopBar back />
      <main className="lost" data-fg="#151515" data-bg="#f6f6f2">
        <div className="script">
          <p>INT. A PAGE THAT ISN&apos;T IN THE SCRIPT - NIGHT</p>
          <p>Nobody is here. The lights are off.</p>
          <p className="script__character">PARI (V.O.)</p>
          <p className="script__line">
            Wrong door. The series is{" "}
            <Link className="u" href="/">
              this way
            </Link>
            .
          </p>
          <p className="script__cut">SMASH CUT TO:</p>
        </div>
      </main>
    </>
  );
}
