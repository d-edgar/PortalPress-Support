const preview = document.querySelector('#preview')
const descriptions = {
  main: preview.alt,
  compact: 'Compact panel with a Nighthaven offer and four posting timers',
  settings: 'Captain settings with Channels, Ad & driver, Timer & offer, Frequent flyer and Theme',
  report: 'Bug report template with add-on versions, crew role and game build'
}
const picker = document.querySelector('.switch')
picker.hidden = false
for (const button of picker.querySelectorAll('button')) {
  button.addEventListener('click', () => {
    picker.querySelector('[aria-pressed=true]').setAttribute('aria-pressed', 'false')
    button.setAttribute('aria-pressed', 'true')
    preview.src = 'assets/' + button.dataset.view + '.png'
    preview.alt = descriptions[button.dataset.view]
  })
}

const copy = document.querySelector('#copy-command')
const feedback = copy.querySelector('span')
let reset
copy.hidden = false
copy.addEventListener('click', async () => {
  const command = document.querySelector('.command code')
  try {
    await navigator.clipboard.writeText(command.textContent)
    feedback.textContent = 'Copied'
  } catch {
    window.getSelection().selectAllChildren(command)
    feedback.textContent = 'Selected'
  }
  clearTimeout(reset)
  reset = setTimeout(() => { feedback.textContent = 'Copy' }, 2400)
})
