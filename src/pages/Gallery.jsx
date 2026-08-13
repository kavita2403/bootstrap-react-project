import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import GalleryCard from "../components/GalleryCard.jsx";
import { images } from "../assets/images.js";
import "../css/gallery.css";
import useDocumentTitle from "../hooks/useDocumentTitle.js";
import useModalA11y from "../hooks/useModalA11y.js";

const galleryImages = images.gallery.map((item, index) => ({ ...item, id: `gallery-${index + 1}` }));

const PAGE_SIZE = 6;

const Gallery = () => {
  useDocumentTitle("Gallery");

  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState(null);

  useModalA11y(Boolean(selected), () => setSelected(null));

  const totalPages = Math.ceil(galleryImages.length / PAGE_SIZE);

  const visibleImages = useMemo(() => {
    const start = (page - 1) * PAGE_SIZE;
    return galleryImages.slice(start, start + PAGE_SIZE);
  }, [page]);

  return (
    <>
      <section className="page-header">
        <div className="container">
          <nav aria-label="breadcrumb">
            <ol className="breadcrumb page-header__breadcrumb">
              <li className="breadcrumb-item"><Link to="/">Home</Link></li>
              <li className="breadcrumb-item active" aria-current="page">Gallery</li>
            </ol>
          </nav>
          <span className="eyebrow">Photo Album</span>
          <h1 className="page-header__title">The whole house, in pictures</h1>
          <p className="section-lede">
            Every room and corner of My Dream Home, gathered in one album. Click any photo to see
            it full-size.
          </p>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container">
          <div className="gallery-grid">
            {visibleImages.map((item) => (
              <GalleryCard
                key={item.src}
                id={item.id}
                image={item.src}
                caption={item.caption}
                onSelect={() => setSelected(item)}
              />
            ))}
          </div>

          {/* Bootstrap Pagination */}
          {totalPages > 1 && (
            <nav aria-label="Gallery pages" className="mt-5">
              <ul className="pagination justify-content-center gallery-pagination">
                <li className={`page-item ${page === 1 ? "disabled" : ""}`}>
                  <button className="page-link" onClick={() => setPage((p) => Math.max(1, p - 1))}>
                    Previous
                  </button>
                </li>
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => (
                  <li key={num} className={`page-item ${page === num ? "active" : ""}`}>
                    <button className="page-link" onClick={() => setPage(num)}>
                      {num}
                    </button>
                  </li>
                ))}
                <li className={`page-item ${page === totalPages ? "disabled" : ""}`}>
                  <button className="page-link" onClick={() => setPage((p) => Math.min(totalPages, p + 1))}>
                    Next
                  </button>
                </li>
              </ul>
            </nav>
          )}
        </div>
      </section>

      {/* Lightbox — Bootstrap Modal */}
      <div
        className={`modal fade gallery-modal ${selected ? "show d-block" : ""}`}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-hidden={!selected}
      >
        {selected && (
          <div className="modal-dialog modal-dialog-centered modal-lg">
            <div className="modal-content">
              <div className="modal-header border-0">
                <h3 className="modal-title">{selected.caption}</h3>
                <button type="button" className="btn-close" onClick={() => setSelected(null)} aria-label="Close" />
              </div>
              <img src={selected.src} alt={selected.caption} />
            </div>
          </div>
        )}
      </div>
      {selected && <div className="modal-backdrop fade show" onClick={() => setSelected(null)} />}
    </>
  );
};

export default Gallery;
