import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="border-t bg-card">
      <div className="mx-auto flex max-w-5xl flex-col gap-4 px-4 py-8 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-lg font-bold">TuniTech</p>
        <nav aria-label="Footer" className="flex gap-6 text-sm text-muted-foreground">
          <Link to="/home" className="py-1 hover:text-foreground">Home</Link>
          <Link to="/jobs" className="py-1 hover:text-foreground">Jobs</Link>
          <a href="https://github.com/mohsen-bernaoui/TuniTech" className="py-1 hover:text-foreground">Source code</a>
        </nav>
      </div>
    </footer>
  );
}
