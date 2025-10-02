import React from 'react';

function PageTitle({ iconClass, children }) {
  return (
    <h1 className="page-title fade-in" aria-level="1">
      <i
        className={iconClass}
        style={{ marginRight: '10px', fontSize: '38px' }}
        aria-hidden="true"
      ></i>
      {children}
    </h1>
  );
}

export default PageTitle;
