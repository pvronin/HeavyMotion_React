import Header from "./components/Header";
import { GsapBox } from "./components/GsapBox";

export default function App() {
    return (
        <>
            <a
                href="#main-content"
                className="skip-link fixed left-4 top-4 z-[200] -translate-y-24 rounded-lg bg-cyan-300 px-4 py-3 font-semibold text-slate-950 shadow-xl focus:translate-y-0"
            >
                Skip to content
            </a>
            <Header />
            <main id="main-content">
                <GsapBox />
            </main>
        </>
    );
}
