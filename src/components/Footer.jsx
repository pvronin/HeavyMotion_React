export default function Footer() {
    return (
        <footer className="border-t border-white/10 bg-[#05070d] px-5 py-8 text-center text-sm text-slate-500 sm:px-8">
            <p>
                © {new Date().getFullYear()} MotionLab. Built with React and GSAP.
            </p>
            <p className="mt-2 text-xs text-slate-600">
                An independent motion-design showcase.
            </p>
        </footer>
    );
}
