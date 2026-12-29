const preview = document.querySelector('#preview')
const descriptions = {
  main: preview.alt,
  compact: 'Compact panel with a Nighthaven offer and four posting timers',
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
    preview.src = 'assets/' + button.dataset.view + '.png?v=1.2.5'
    preview.alt = descriptions[button.dataset.view]
  })
}

function openQuestion() {
  const target = document.getElementById(location.hash.slice(1))
  if (target?.tagName === 'DETAILS') target.open = true
}
window.addEventListener('hashchange', openQuestion)
openQuestion()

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
