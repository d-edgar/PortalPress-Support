const descriptions = {
  channel: document.querySelector('#ad-preview').alt,
  main: 'The expanded Nighthaven panel shows 15 submissions today. Services is gold. LFG has 1 minute 11 seconds left.',
  compact: document.querySelector('#preview').alt,
  alert: document.querySelector('#alerts-preview').alt,
  opportunity: 'The Everlook alert shows three active rider wishes and no visible driver. Its tooltip points to Insights and Gaps.',
  notifications: 'Settings with Competition and Market opportunities enabled for this example, alongside Update notifications.',
  drivers: document.querySelector('#fare-preview').alt,
  fare: 'The Nighthaven ad now says 2g. The booking order timer estimates ten minutes and all four channels show a changed offer.',
  help: 'In-game Help explains the price countdown, with tabs for Insights, Ads, Crew and Replies.',
  settings: 'Captain settings include channels, ad text, reply options, window size matching and Notifications.',
  report: 'A sample bug report lists Portal Press 1.3.0, WUBER 3.0.3, crew role and the Forever build.',
  market: document.querySelector('#market-preview').alt,
  demand: 'Winterspring has 14 requests in about an hour, four queued and three rivals.',
  gaps: 'Four unmet wishes across two stops. Three riders want Everlook and one wants Marshal’s Refuge.',
  value: 'Everlook leads the estimate with seven requests, three wishes, a 3g offer and no visible rivals.',
  rivals: 'Rivals compares drivers at stops with demand. Everlook has seven requests and no visible competition.',
  earnings: 'Winterspring leads seven-day trade earnings with 95 paid rides and 238g 10s 23c received.',
  readiness: document.querySelector('#crew-preview').alt,
  crews: 'The Evening shift crew has all three members in a raid. Use current crew and Promote Crew are available.',
  'beside-WUBER': document.querySelector('#dock-preview').alt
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
      preview.src = 'assets/' + view + '.webp' + new URL(preview.src).search
      preview.alt = descriptions[view]
      link.href = preview.src
    })
  }
}

function openSection() {
  const target = document.getElementById(location.hash.slice(1))
  if (target?.tagName === 'DETAILS') target.open = true
  const view = {compact:'compact', fares:'drivers', help:'help'}[target?.id]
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
