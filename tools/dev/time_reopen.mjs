// Start each sample from the host, with the gateway connected. Observe the rendered page
// in Chromium so Playwright's actionability checks aren't included in short timings.
async function visit(page) {
  return page.evaluate(async () => {
    const button = (root, label) => [...document.querySelectorAll(root + ' button')].find(b => b.textContent.trim() === label)
    const wait = test => new Promise((resolve, reject) => {
      const observer = new MutationObserver(update)
      const timer = setTimeout(() => {
        observer.disconnect()
        reject(new Error('Expected the timed-setup game and its editable conversation.'))
      }, 15000)
      function update() {
        if (test()) {
          clearTimeout(timer)
          observer.disconnect()
          resolve(Math.round(performance.now()))
        }
      }
      observer.observe(document.body, { subtree: true, childList: true, attributes: true })
      update()
    })
    const find = selector => document.querySelector(selector)
    const nav = () => button('body', 'HermRetro')
    location.hash = '#/'
    await wait(() => !find('.cs-page') && nav())
    const start = Math.round(performance.now())
    nav().click()
    const [shell, chat, attached] = await Promise.all([
      wait(() => button('.cs-page nav', 'Games')),
      wait(() => find('.cs-b-body textarea[aria-label="Message Hermes"]:enabled')),
      wait(() => find('.cs-b-body .cs-b-comp button[aria-label="Mention an asset"]:enabled'))
    ])
    const gamesStart = Math.round(performance.now())
    button('.cs-page nav', 'Games').click()
    const games = await wait(() => find('.cs-page[data-page="games"] .info')?.textContent.includes('Tinker Shop'))
    button('.cs-page nav', 'Build').click()
    await wait(() => find('.cs-b-body textarea:enabled'))
    return { shell: shell - start, chat: chat - start, attached: attached - start, games: games - gamesStart }
  })
}

export async function timeReopen(page) {
  await page.evaluate(() => { location.hash = '#/' })
  await page.locator('.cs-page').waitFor({ state: 'detached' })
  await page.reload()
  await page.getByText('HermRetro', { exact: true }).first().waitFor()
  const fresh = await visit(page)
  const warm = []
  for (let i = 0; i < 4; i++) warm.push(await visit(page))
  return { fresh, warm }
}
