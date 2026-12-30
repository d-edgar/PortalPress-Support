const descriptions = {
  main: document.querySelector('#preview').alt,
  compact: 'Compact captain panel with two rivals, a lowest open fare of 2g and Crew, Settings and Insights below the channel timers.',
  fare: document.querySelector('#fare-preview').alt,
  help: 'In-game Help opens to Fares with additional tabs for Insights, Ads, Crew and Replies.',
  settings: 'Captain settings with window size matching and update notifications enabled',
  report: 'Bug report template with add-on versions, crew role and game build',
  market: document.querySelector('#market-preview').alt,
  demand: 'Winterspring leads with 14 requests in about an hour and three rival drivers.',
  gaps: 'Nighthaven and Marshal’s Refuge have active wishes and no visible drivers.',
  value: 'Nighthaven ranks first for potential revenue with a median rider offer of 3g.',
  rivals: 'Destinations with rider interest ranked by fewest competing drivers.',
  earnings: 'Winterspring leads seven-day trade earnings with 95 rides and 238g 10s 23c received.'
}
for (const picker of document.querySelectorAll('.switch')) {
  const preview = document.getElementById(picker.getAttribute('aria-controls'))
  const link = preview.closest('a')
  picker.hidden = false
  for (const button of picker.querySelectorAll('button')) {
    button.addEventListener('click', () => {
      picker.querySelector('[aria-pressed=true]').setAttribute('aria-pressed', 'false')
      button.setAttribute('aria-pressed', 'true')
      const view = button.dataset.view
      preview.dataset.view = view
      preview.src = 'assets/' + view + '.png' + new URL(preview.src).search
      preview.alt = descriptions[view]
      if (link) link.href = preview.src
    })
  }
}

function openSection() {
  const target = document.getElementById(location.hash.slice(1))
  if (target?.tagName === 'DETAILS') target.open = true
  const view = {compact:'compact', fares:'fare', help:'help'}[target?.id]
  if (view) target.querySelector('[data-view='+view+']').click()
}
window.addEventListener('hashchange', openSection)
for (const link of document.querySelectorAll('a[href="#compact"], a[href="#fares"], a[href="#help"]')) {
  link.addEventListener('click', () => {
    if (location.hash === link.hash) openSection()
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
