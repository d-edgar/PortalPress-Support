const preview = document.querySelector('#preview')
const descriptions = {
  main: preview.alt,
  compact: 'Compact captain panel with Crew and Settings below the four channel timers',
  settings: 'Captain settings with the thank-you delay and Match WUBER’s window size enabled',
  report: 'Bug report template with add-on versions, crew role and game build'
}
const picker = document.querySelector('.switch')
picker.hidden = false
for (const button of picker.querySelectorAll('button')) {
  button.addEventListener('click', () => {
    picker.querySelector('[aria-pressed=true]').setAttribute('aria-pressed', 'false')
    button.setAttribute('aria-pressed', 'true')
    preview.dataset.view = button.dataset.view
    preview.src = 'assets/' + button.dataset.view + '.png' + new URL(preview.src).search
    preview.alt = descriptions[button.dataset.view]
  })
}

function openSection() {
  const target = document.getElementById(location.hash.slice(1))
  if (target?.tagName === 'DETAILS') target.open = true
  if (target?.id === 'compact') picker.querySelector('[data-view=compact]').click()
}
window.addEventListener('hashchange', openSection)
for (const link of document.querySelectorAll('a[href="#compact"]')) {
  link.addEventListener('click', () => {
    if (location.hash === '#compact') openSection()
  })
}
openSection()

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
