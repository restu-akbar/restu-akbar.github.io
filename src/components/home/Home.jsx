import './Home.css';
import { useContent } from '../../content/ContentContext';
import { real } from '../../content';

// Years since a YYYY-MM date, rounded down to the nearest half year, e.g. "1.5+".
const yearsSince = (ym) => {
    const [y, m] = String(ym).split('-').map(Number);
    if (!y) return '';
    const months = (new Date().getFullYear() - y) * 12 + (new Date().getMonth() + 1 - (m || 1));
    const halves = Math.max(1, Math.floor(months / 6));
    return `${halves / 2}+`;
};

const Home = () => {
    const { hero, name, role, photo, proof } = useContent().settings;
    const facts = (proof?.items || [])
        .map((p) => ({ label: p.label, value: p.since ? yearsSince(p.since) : p.value }))
        .filter((p) => p.value && real([p.value]).length);

    return (
        <section className="home container" id="home" aria-labelledby="home-title">
            <div className="home__copy">
                <p className="home__role mono">{role}</p>
                {hero.status && (
                    <p className="home__status">
                        <span className="home__dot" aria-hidden="true" /> {hero.status}
                    </p>
                )}
                <h1 className="home__title" id="home-title">{hero.headline}</h1>
                <p className="home__lead">{hero.lead}</p>
                <div className="home__actions">
                    <a href="#contact" className="btn">Start a conversation</a>
                    <a href="#work" className="btn btn--ghost">See what I&apos;ve shipped</a>
                </div>
            </div>

            {photo && (
                <figure className="home__photo">
                    <img src={photo} alt={`Portrait of ${name}`} width="1157" height="1157" fetchpriority="high" />
                </figure>
            )}

            {facts.length > 0 && (
                <dl className="proof" aria-label="At a glance">
                    {facts.map(({ label, value }) => (
                        <div className="proof__item" key={label}>
                            <dt className="mono">{label}</dt>
                            <dd>{value}</dd>
                        </div>
                    ))}
                </dl>
            )}
        </section>
    );
};

export default Home;
