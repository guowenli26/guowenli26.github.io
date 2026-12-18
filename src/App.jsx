import { useLayoutEffect } from "react";
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Publications from './components/Publications';
import Footer from './components/Footer';
import "./css/Typography.css";
import News from "./components/News.jsx";
import Projects from "./components/Projects.jsx";
import AcademicBackground from "./components/AcademicBackground.jsx";

function App() {
    // The section IDs only exist after React commits the page.
    useLayoutEffect(() => {
        const id = window.location.hash.slice(1);
        if (!id) return;
        document.getElementById(id)?.scrollIntoView({behavior: "instant"});
    }, []);

    return (
        <div className="App">
            <Header />
            <div className="main-layout">
                <div className="left-hero">
                    <Hero />
                </div>
                <div className="right-content" role="main">
                    <div className="content-shell">
                        <About />
                        <News />
                        <Publications />
                        <AcademicBackground />
                        <Projects />
                        <Footer />
                    </div>
                </div>
            </div>

        </div>
    );
}

export default App;
