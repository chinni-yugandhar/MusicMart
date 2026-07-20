import React from 'react';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';

const Pagination = ({ currentPage, totalPages, onPageChange }) => {
  if (totalPages <= 1) return null;

  const pages = [];
  for (let i = 1; i <= totalPages; i++) {
    pages.push(i);
  }

  return (
    <nav aria-label="Page navigation" className="d-flex justify-content-center mt-5">
      <ul className="pagination pagination-md gap-1">
        <li className={`page-item ${currentPage === 1 ? 'disabled' : ''}`}>
          <button
            className="page-link border-0 rounded card-premium text-white shadow-sm d-flex align-items-center justify-content-center p-2"
            onClick={() => onPageChange(currentPage - 1)}
            disabled={currentPage === 1}
            aria-label="Previous"
            style={{ width: '40px', height: '40px' }}
          >
            <FiChevronLeft size={20} />
          </button>
        </li>

        {pages.map((page) => (
          <li key={page} className={`page-item ${currentPage === page ? 'active' : ''}`}>
            <button
              className={`page-link border-0 rounded shadow-sm d-flex align-items-center justify-content-center fw-bold p-0 ${
                currentPage === page 
                  ? 'btn-primary-custom text-white' 
                  : 'card-premium text-white hover-warning'
              }`}
              onClick={() => onPageChange(page)}
              style={{ width: '40px', height: '40px' }}
            >
              {page}
            </button>
          </li>
        ))}

        <li className={`page-item ${currentPage === totalPages ? 'disabled' : ''}`}>
          <button
            className="page-link border-0 rounded card-premium text-white shadow-sm d-flex align-items-center justify-content-center p-2"
            onClick={() => onPageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
            aria-label="Next"
            style={{ width: '40px', height: '40px' }}
          >
            <FiChevronRight size={20} />
          </button>
        </li>
      </ul>
    </nav>
  );
};

export default Pagination;
