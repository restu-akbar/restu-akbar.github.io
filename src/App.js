import './App.css';

import Sidebar from './components/sidebar/Sidebar';
import Home from './components/home/Home';
import About from './components/about/About';
import Services from './components/services/Services';
import Pillars from './components/pillars/Pillars';
import CaseStudies from './components/casestudies/CaseStudies';
import Stack from './components/stack/Stack';
import Cursor from './components/cursor/Cursor';
import Resume from './components/resume/Resume';
import Portfolio from './components/portfolio/Portfolio';
import Contact from './components/contact/Contact';
import { useEffect } from 'react';
import { ContentProvider } from './content/ContentContext';
import useLocalStorage from 'use-local-storage'


function App() {
    const defaultDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const [theme, setTheme] = useLocalStorage('theme', defaultDark ? 'dark' : 'light');

    useEffect(() => {
        document.documentElement.setAttribute('data-theme', theme);
    }, [theme]);

    const switchTheme = () => {
        const newTheme = theme === 'light' ? 'dark' : 'light';
        setTheme(newTheme);
    }

    return (
        <ContentProvider>
        <div className="app" data-theme={theme}>
            <Cursor />
            <a className="skip-link" href="#main">Skip to content</a>
            <Sidebar theme={theme} switchTheme={switchTheme} />
            <main id="main">
                <Home />
                <Pillars />
                <CaseStudies />
                <Services />
                <Portfolio />
                <Resume />
                <Stack />
                <About />
                <Contact theme={theme} />
            </main>
        </div>
        </ContentProvider>
    );
}

export default App;
