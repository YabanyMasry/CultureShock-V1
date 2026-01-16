// Minimal no-op fallback so app builds without installing `web-vitals`.
const reportWebVitals = (onPerfEntry) => {
  if (onPerfEntry && typeof onPerfEntry === 'function') {
    // no-op: no metrics collected
  }
};

export default reportWebVitals;
