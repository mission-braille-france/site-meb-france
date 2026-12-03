function focusConfirmation() {
  // Give assistive technology time to build its reading buffer.
  window.setTimeout(() => {
    if (document.activeElement !== document.body || window.location.hash) return;
    document.getElementById('confirmation-message')?.focus();
  }, 200);
}

if (document.readyState === 'complete') {
  focusConfirmation();
} else {
  window.addEventListener('load', focusConfirmation, { once: true });
}
