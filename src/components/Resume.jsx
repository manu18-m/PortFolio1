export default function Resume() {
  return (
    <div className="min-h-screen bg-darkbg flex items-center justify-center">

      <a
        href="/resume.pdf"
        download
        className="px-10 py-4 border border-cyan-400 rounded-xl glow text-cyan-300 text-xl"
      >
        Download Resume
      </a>

    </div>
  );
}