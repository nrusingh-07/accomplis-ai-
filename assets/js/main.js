(function () {
  const year = document.querySelector('[data-year]')
  if (year) year.textContent = new Date().getFullYear()

  const copyButtons = document.querySelectorAll('[data-copy]')
  for (const button of copyButtons) {
    button.addEventListener('click', async () => {
      const value = button.getAttribute('data-copy')
      if (!value) return

      try {
        await navigator.clipboard.writeText(value)
        const prev = button.textContent
        button.textContent = 'Copied'
        button.setAttribute('aria-label', 'Copied to clipboard')
        setTimeout(() => {
          button.textContent = prev
          button.removeAttribute('aria-label')
        }, 1200)
      } catch {
        // Clipboard might be blocked on some file:// contexts.
        alert('Copy failed — you can manually copy: ' + value)
      }
    })
  }
})()
