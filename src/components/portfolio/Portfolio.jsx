import { useState, useCallback, useEffect, useMemo, lazy, Suspense } from "react";

import "./Portfolio.css";
import { useContent } from "../../content/ContentContext";

const GalleryModal = lazy(() => import("./ModalGallery"));

const sortByIdDesc = (arr) => [...arr].sort((a, b) => b.id - a.id);

// "SSPM - Intern Project" -> title "SSPM", note "Intern project": the context label is metadata, not the headline.
const splitTitle = (full) => {
  const m = full.match(/^(.*?)\s+[-–]\s+((?:Intern|Academic|Dummy|Personal)\s+Project)$/i);
  return m ? { name: m[1], note: m[2].replace(/\s+Project$/i, "").toLowerCase() } : { name: full, note: "" };
};

const Portfolio = () => {
  const { projects } = useContent();
  const [activeCategory, setActiveCategory] = useState("All");
  const allCategories = useMemo(
    () => ["All", ...new Set(projects.flatMap((p) => p.category))].sort(),
    [projects],
  );
  const items = useMemo(
    () =>
      sortByIdDesc(
        activeCategory === "All"
          ? projects
          : projects.filter((p) => p.category.includes(activeCategory)),
      ),
    [projects, activeCategory],
  );
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [showAll, setShowAll] = useState(false);

  const MAX_ITEMS = 9;
  const itemsToShow = showAll ? items : items.slice(0, MAX_ITEMS);

  const openModal = useCallback((item) => {
    setSelectedItem(item);
    setCurrentSlide(0);
    setIsModalOpen(true);
    document.body.style.overflow = "hidden";
  }, []);

  const closeModal = useCallback(() => {
    setIsModalOpen(false);
    setSelectedItem(null);
    setCurrentSlide(0);
    document.body.style.overflow = "";
  }, []);

  const galleryLen = selectedItem?.gallery?.length ?? 0;

  const nextSlide = useCallback(() => {
    if (galleryLen === 0) return;
    setCurrentSlide((s) => (s + 1) % galleryLen);
  }, [galleryLen]);

  const prevSlide = useCallback(() => {
    if (galleryLen === 0) return;
    setCurrentSlide((s) => (s - 1 + galleryLen) % galleryLen);
  }, [galleryLen]);

  useEffect(() => {
    if (!isModalOpen) return;

    const onKeyDown = (e) => {
      if (e.key === "Escape") closeModal();
      if (e.key === "ArrowRight") nextSlide();
      if (e.key === "ArrowLeft") prevSlide();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isModalOpen, nextSlide, prevSlide, closeModal]);

  return (
    <section className="portfolio container section" id="projects">
      <span className="section__eyebrow">05 / More projects</span>
      <h2 className="section__title">Other systems I&apos;ve built.</h2>
      <p className="section__intro">
        Web, mobile and backend work for campuses, government and companies.
        Open any project for the stack and screenshots.
      </p>

      <div className="portfolio__main">
        <div className="portfolio__filters mono">
          {allCategories.map((cat) => (
            <button
              key={cat}
              type="button"
              className={
                activeCategory === cat
                  ? "portfolio__item portfolio__item-active"
                  : "portfolio__item"
              }
              aria-pressed={activeCategory === cat}
              onClick={() => {
                setShowAll(false);
                setActiveCategory(cat);
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        <ul className="portfolio__list">
          {itemsToShow.map((elem) => {
            const { id, title, category, url, repositoryUrl, image } = elem;
            const { name, note } = splitTitle(title);
            return (
              <li className="project" key={id}>
                <button
                  className="project__open"
                  onClick={() => openModal(elem)}
                >
                  <span className="project__frame">
                    {image && <img className="project__thumb" src={image} alt="" width="640" height="400" loading="lazy" decoding="async" />}
                  </span>
                  <span className="project__title">{name}</span>
                  {note && <span className="project__note mono">{note}</span>}
                </button>
                <div className="project__foot">
                  <span className="project__tags">
                    {category.map((c) => (
                      <span className="tag" key={c}>{c}</span>
                    ))}
                  </span>
                  <span className="project__links mono">
                    {url && (
                      <a className="text-link" href={url} target="_blank" rel="noreferrer">live</a>
                    )}
                    {repositoryUrl && (
                      <a className="text-link" href={repositoryUrl} target="_blank" rel="noreferrer">code</a>
                    )}
                  </span>
                </div>
              </li>
            );
          })}
        </ul>

        {items.length > MAX_ITEMS && !showAll && (
          <button className="btn portfolio__more" onClick={() => setShowAll(true)}>
            Show all {items.length} projects
          </button>
        )}
      </div>

      <Suspense fallback={null}>
        {selectedItem && (
          <GalleryModal
            open={isModalOpen}
            item={selectedItem}
            currentSlide={currentSlide}
            onClose={closeModal}
            onPrev={prevSlide}
            onNext={nextSlide}
            setSlide={setCurrentSlide}
          />
        )}
      </Suspense>
    </section>
  );
};

export default Portfolio;
