import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { RiCloseLine, RiArrowLeftSLine, RiArrowRightSLine } from "react-icons/ri";

const ModalGallery = ({
  item,
  currentSlide,
  onClose,
  onPrev,
  onNext,
  setSlide,
}) => {
  const gallery = item.gallery ?? [];
  const [direction, setDirection] = useState(0);
  const handleNext = () => {
    setDirection(1);
    onNext();
  };

  const handlePrev = () => {
    setDirection(-1);
    onPrev();
  };

  const slideVariants = {
    enter: (direction) => ({
      x: direction > 0 ? 100 : -100,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (direction) => ({
      x: direction > 0 ? -100 : 100,
      opacity: 0,
    }),
  };

  return (
    <motion.div
      className="modal__backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={(e) => {
        if (e.target.classList.contains("modal__backdrop")) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-label={`Galeri untuk ${item.title}`}
    >
      <motion.div
        className="modal__content"
        initial={{ scale: 0.98, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.98, opacity: 0 }}
        transition={{ duration: 0.2 }}
      >
        <button className="modal__close" onClick={onClose} aria-label="Tutup">
          <RiCloseLine />
        </button>

        <div className="modal__header">
          <h3 className="modal__title">{item.title}</h3>
          {item.category?.length ? (
            <span className="modal__chips">{item.category.join(" • ")}</span>
          ) : null}
        </div>

        {item.description ? (
          <p className="modal__desc">{item.description}</p>
        ) : null}

        {item.contributions?.length > 0 && (
          <div className="modal__contribs">
            <h4>Contributions</h4>
            <ul>
              {item.contributions.map((point, idx) => (
                <li key={idx}>{point}</li>
              ))}
            </ul>
          </div>
        )}

        {item.tech?.length > 0 && (
          <div className="modal__contribs">
            <h4>Tech Stack, Package and Library</h4>
            <ul className="modal__tech-list">
              {item.tech.map((point, idx) => (
                <li key={idx}>{point}</li>
              ))}
            </ul>
          </div>
        )}

        {item.url ? (
          <div className="modal__contribs">
            <h4>Project Url</h4>
            <a
              className="modal__desc text-link"
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              {item.url}
            </a>
          </div>
        ) : null}

        {gallery.length > 0 ? (
          <div className="modal__viewer">
            <button
              className="modal__nav modal__nav--left"
              onClick={handlePrev}
              aria-label="Sebelumnya"
            >
              <RiArrowLeftSLine />
            </button>

            <AnimatePresence custom={direction} mode="wait">
              <motion.img
                key={currentSlide}
                className="modal__image"
                src={gallery[currentSlide]}
                alt={`${item.title} - Gambar ${currentSlide + 1}`}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.25, ease: "easeOut" }}
              />
            </AnimatePresence>

            <button
              className="modal__nav modal__nav--right"
              onClick={handleNext}
              aria-label="Berikutnya"
            >
              <RiArrowRightSLine />
            </button>
          </div>
        ) : (
          <div className="modal__empty">No additional photos yet.</div>
        )}

        {gallery.length > 1 && (
          <div className="modal__thumbs" role="list">
            {gallery.map((src, idx) => (
              <button
                key={idx}
                role="listitem"
                className={`modal__thumb ${
                  idx === currentSlide ? "modal__thumb--active" : ""
                }`}
                onClick={() => setSlide(idx)}
                aria-label={`Lihat gambar ${idx + 1}`}
              >
                <img src={src} alt={`Thumbnail ${idx + 1}`} />
              </button>
            ))}
          </div>
        )}
      </motion.div>
    </motion.div>
  );
};


// Loaded on demand so framer-motion stays out of the first page load.
const GalleryModal = (props) => (
  <AnimatePresence>
    {props.open && <ModalGallery {...props} />}
  </AnimatePresence>
);

export default GalleryModal;
