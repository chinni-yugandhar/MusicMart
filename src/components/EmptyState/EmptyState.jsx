import React from 'react';
import { Link } from 'react-router-dom';
import { FiInbox } from 'react-icons/fi';
import Button from '../Button/Button';

const EmptyState = ({
  icon: Icon = FiInbox,
  title = "No Items Found",
  description = "We couldn't find what you were looking for. Try browsing other sections.",
  actionText,
  actionLink,
  onActionClick
}) => {
  return (
    <div className="text-center py-5 px-4 my-4 fade-in">
      <div className="d-inline-flex align-items-center justify-content-center bg-dark bg-opacity-25 text-warning rounded-circle mb-4 p-4 border" style={{ width: '80px', height: '80px', borderColor: 'rgba(255, 255, 255, 0.08)' }}>
        <Icon size={40} />
      </div>
      <h3 className="h4 fw-bold text-white mb-2">{title}</h3>
      <p className="text-muted mx-auto mb-4" style={{ maxWidth: '400px' }}>{description}</p>
      
      {actionText && (
        <>
          {actionLink ? (
            <Link to={actionLink}>
              <Button variant="primary">{actionText}</Button>
            </Link>
          ) : (
            <Button variant="primary" onClick={onActionClick}>{actionText}</Button>
          )}
        </>
      )}
    </div>
  );
};

export default EmptyState;
