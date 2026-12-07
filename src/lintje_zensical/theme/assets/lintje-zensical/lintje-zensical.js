// The host of the Lintje theme: it composes Lintje's frame from what Zensical knows about the
// page. The elements draw; this file only hands them data and answers their events.
// Only the tags of the frame, one file each, not the whole bundle (`lintje.js`): a quarter of it.
import { setIconSource } from '../lintje/core.js'
import '../lintje/tag/shell.js'
import '../lintje/tag/page-header.js'
import '../lintje/tag/hero.js'
import '../lintje/tag/icon-button.js'
import '../lintje/tag/breadcrumbs.js'
import '../lintje/tag/sub-nav.js'
import '../lintje/tag/footer.js'
import '../lintje/tag/app-search.js'
import '../lintje/tag/tabs.js'
import '../lintje/tag/copy-button.js'

setIconSource({ base: new URL('../lintje/icons/', import.meta.url).href })

// A Lintje element written in the Markdown loads only on a page that has one.
const used = new Set(
  [...document.querySelectorAll('.lintje-zensical-page__content *')]
    .map((node) => node.localName)
    .filter((name) => name.startsWith('lintje-') && !customElements.get(name)),
)
for (const name of used) {
  import(`../lintje/tag/${name.slice('lintje-'.length)}.js`).catch(() =>
    console.warn(`lintje-zensical: no tag ${name} in Lintje`),
  )
}

const { site, nav, page, alternate = [], language = 'nl' } = JSON.parse(
  document.getElementById('lintje-zensical-context').textContent,
)
const { lintje } = site
const root = document.documentElement
const content = document.querySelector('.lintje-zensical-page__content')

// The theme's own words, in the site's language: Dutch, or English when `language` says so.
const WORDS = {
  nl: {
    toc: 'Op deze pagina', edit: 'Bewerk deze pagina', changed: 'Laatst gewijzigd op ', source: 'Broncode op',
    made: 'Gemaakt met Zensical en Lintje', pages: 'Pagina’s', results: 'Resultaten', code: 'Codeblok',
    table: 'Tabel', variants: 'Varianten', previous: 'Vorige', next: 'Volgende', search: 'Zoeken in', language: 'Taal',
  },
  en: {
    toc: 'On this page', edit: 'Edit this page', changed: 'Last changed on ', source: 'Source on',
    made: 'Made with Zensical and Lintje', pages: 'Pages', results: 'Results', code: 'Code block',
    table: 'Table', variants: 'Variants', previous: 'Previous', next: 'Next', search: 'Search', language: 'Language',
  },
}
const words = WORDS[language.slice(0, 2)] ?? WORDS.nl

/** A URL from Zensical (relative to the site's root) as a link from this page. */
const link = (url) => `${site.base}/${url ?? ''}`.replace(/\/\.\//g, '/')

// Zensical escapes a title it takes from a heading and leaves one from the front matter as
// written: only the entities are undone, so both read the same.
const ENTITIES = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: '\u00a0' }
const text = (title) =>
  String(title ?? '').replace(/&(?:#(\d+)|#x([\da-f]+)|(amp|lt|gt|quot|apos|nbsp));/gi, (_, dec, hex, name) =>
    name ? ENTITIES[name.toLowerCase()] : String.fromCodePoint(dec ? Number(dec) : parseInt(hex, 16)),
  )
/** The words of a piece of HTML, read in a document of its own: nothing in it loads or runs. */
const plain = (html) => new DOMParser().parseFromString(html ?? '', 'text/html').body.textContent ?? ''

/* Mode: the reader's setting, kept in the browser ------------------------------------------ */

const MODE_KEY = 'lintje-zensical-mode'
const MENU_KEY = 'lintje-zensical-menu'
const modeSetting = () => localStorage.getItem(MODE_KEY) ?? 'system'
const applyMode = () => {
  const setting = modeSetting()
  const dark = setting === 'dark' || (setting === 'system' && matchMedia('(prefers-color-scheme: dark)').matches)
  root.dataset.mode = dark ? 'dark' : 'light'
}
matchMedia('(prefers-color-scheme: dark)').addEventListener('change', applyMode)

// Lintje does not test an own colour. A link in it that is too light on the page is said where
// the site's maker looks: the console.
if (lintje.primary_color) {
  const channels = (colour) => {
    const canvas = document.createElement('canvas')
    canvas.width = canvas.height = 1
    const pen = canvas.getContext('2d')
    pen.fillStyle = colour
    pen.fillRect(0, 0, 1, 1)
    return [...pen.getImageData(0, 0, 1, 1).data].slice(0, 3)
  }
  const luminance = (colour) =>
    channels(colour)
      .map((channel) => channel / 255)
      .map((channel) => (channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4))
      .reduce((sum, channel, n) => sum + channel * [0.2126, 0.7152, 0.0722][n], 0)
  const probe = document.createElement('span')
  probe.style.color = 'var(--color-link)'
  document.body.append(probe)
  const [light, dark] = [luminance(getComputedStyle(probe).color), luminance(getComputedStyle(document.body).backgroundColor)].sort((a, b) => b - a)
  probe.remove()
  const ratio = (light + 0.05) / (dark + 0.05)
  if (ratio < 4.5) {
    console.warn(`lintje-zensical: primary_color ${lintje.primary_color} gives a link ${ratio.toFixed(2)}:1 on the page; text needs 4.5:1`)
  }
}

/* The shell: the site's pages as its menu -------------------------------------------------- */

/** A page and every page below it, flat: the shell's groups hold one level. */
const isSection = (item) => Boolean(item.children?.length)
const pagesOf = (item) => (isSection(item) ? item.children.flatMap(pagesOf) : [item])
/** Where a section leads: its index page, else its first page. */
const firstPage = (item) => (isSection(item) ? pagesOf(item)[0] : item)
// The narrow menu shows only icons: a page names its own with `icon` in its front matter.
const iconOf = (item) =>
  firstPage(item).icon ?? (firstPage(item).url === site.home ? 'functioneel-home' : 'op-kantoor-document-met-lijnen')
// The bar holds the top level; a section opens its first page and lights up for every page in it.
const side = (lintje.layout ?? 'top') === 'side'
const toLink = (item) => ({
  label: text(item.title),
  href: link(firstPage(item).url),
  active: isSection(item) ? false : item.active,
  icon: iconOf(item),
})
// Beside the page the menu has room for every page: a section is a group with its pages under
// it, so the text needs no second list.
const navigation = side
  ? nav.map((item) => (isSection(item) ? { label: text(item.title), links: pagesOf(item).map(toLink) } : toLink(item)))
  : nav.map((item) => ({ ...toLink(item), active: item.active }))

/** The sections from the top down to the page: Zensical marks each one on the path `active`. */
const path = []
for (let level = nav; level; ) {
  const section = level.find((item) => item.active && isSection(item))
  if (!section) break
  path.push(section)
  level = section.children
}

// The emblem is the theme's, named after it; a site may name another.
const ORGANISATIONS = {
  rijksoverheid: 'Rijksoverheid',
  marechaussee: 'Koninklijke Marechaussee',
  landmacht: 'Koninklijke Landmacht',
  marine: 'Koninklijke Marine',
  luchtmacht: 'Koninklijke Luchtmacht',
  defensie: 'Ministerie van Defensie',
}
const emblem = {
  name: lintje.emblem ?? `embleem-${site.lintjeTheme}`,
  label: lintje.organisation ?? ORGANISATIONS[site.lintjeTheme] ?? '',
  byline: lintje.byline,
}

const shell = document.getElementById('shell')
const drawShell = () => {
  shell.data = {
    name: site.siteName,
    emblem,
    home: link(site.home),
    layout: lintje.layout ?? 'top',
    menu: localStorage.getItem(MENU_KEY) ?? 'pinned',
    navigation,
    pageName: text(page.title),
    logo: lintje.logo ? link(lintje.logo) : undefined,
    environment: lintje.environment,
    version: lintje.version,
    feedback: lintje.feedback,
    share: lintje.share,
    search: true,
    view: { mode: modeSetting() },
  }
}
drawShell()
shell.addEventListener('lintje-view-change', (event) => {
  const change = event.detail
  if (change.mode) localStorage.setItem(MODE_KEY, change.mode)
  if (change.menu) localStorage.setItem(MENU_KEY, change.menu)
  applyMode()
  drawShell()
})

/* The page's head: its title, its description and the trail above it ---------------------- */

// The page's h1 is its title; the menu may give it a shorter name. Of several h1's the first is
// the title only when the page is named after it; the others stay headings in the text.
const tops = page.toc.filter((entry) => entry.level === 1)
const h1 = tops.length === 1 || (tops.length > 1 && text(tops[0].title) === text(page.title)) ? tops[0] : null
const title = text(h1?.title ?? page.title)
// The header draws the title, so the text's own h1 leaves; any other h1 stays where it is.
const written = h1 && document.getElementById(h1.id)
if (written?.localName === 'h1' && content?.contains(written)) written.classList.add('lintje-zensical-page__title')

// The start page opens with Lintje's hero; `hero` in its front matter may add one link onward.
const hero = document.getElementById('hero')
if (hero) {
  const { action, href } = page.meta?.hero ?? {}
  Object.assign(hero, { heading: title, description: page.meta?.description ?? site.siteDescription })
  if (action && href) Object.assign(hero, { action, href: /^([a-z]+:|[/#?])/i.test(href) ? href : link(href) })
}

const pageHeader = document.getElementById('page-header')
if (pageHeader) pageHeader.data = { title, description: page.meta?.description }

// Own links at the end of the bar, and the choice of language (`extra.alternate`).
for (const entry of lintje.header_links ?? []) {
  const button = document.createElement('lintje-button')
  button.slot = 'end'
  button.variant = 'flat'
  button.href = entry.href
  button.textContent = entry.label
  import('../lintje/tag/button.js')
  shell.append(button)
}
if (alternate.length) {
  import('../lintje/tag/language-nav.js')
  const choice = document.createElement('lintje-language-nav')
  choice.slot = 'end'
  choice.label = words.language
  choice.languages = alternate.map((entry) => ({ code: entry.lang, label: entry.name, href: entry.link }))
  choice.current = language
  shell.append(choice)
}

// Where to change the page (`edit_uri`): a pencil at the end of the bar, so the head stays short.
if (page.editUrl) {
  const edit = document.createElement('lintje-icon-button')
  edit.slot = 'end'
  edit.icon = 'functioneel-bewerken'
  edit.label = words.edit
  edit.variant = 'flat'
  edit.href = page.editUrl
  shell.append(edit)
}

// Under the text: when the page last changed (Zensical's git-revision-date-localized plugin), and
// the edit link once more, for the narrow screen where the bar has no room for the pencil (the
// stylesheet shows it only there). Each fact carries its own separator, so it hides along.
const facts = []
const changed = page.meta?.git_revision_date_localized_raw_date
if (changed) {
  const time = document.createElement('time')
  time.dateTime = page.meta.git_revision_date_localized_raw_iso_date ?? ''
  time.textContent = changed
  const fact = document.createElement('span')
  fact.append(words.changed, time)
  facts.push(fact)
}
if (page.editUrl) {
  const edit = document.createElement('a')
  edit.href = page.editUrl
  edit.textContent = words.edit
  const fact = document.createElement('span')
  fact.className = 'lintje-zensical-page__edit'
  fact.append(edit)
  facts.push(fact)
}
if (facts.length) {
  const line = document.createElement('p')
  line.className = 'lintje-zensical-page__changed'
  facts.forEach((fact, index) => {
    if (index) fact.prepend(' · ')
    line.append(fact)
  })
  content?.append(line)
}

// Under the text: the page before and the page after, in the order of the menu.
if (content && (page.previous || page.next) && !page.isHomepage) {
  import('../lintje/tag/button.js')
  const row = document.createElement('nav')
  row.className = 'lintje-zensical-page__onward'
  row.setAttribute('aria-label', `${words.previous} / ${words.next}`)
  for (const [key, icon, side] of [['previous', 'functioneel-delta-naar-links', 'icon'], ['next', 'functioneel-delta-naar-rechts', 'iconRight']]) {
    const target = page[key]
    if (!target) continue
    const button = document.createElement('lintje-button')
    button.variant = 'secondary'
    button.href = link(target.url)
    button[side] = icon
    button.className = `lintje-zensical-page__${key}`
    button.textContent = `${words[key]}: ${text(target.title)}`
    row.append(button)
  }
  content.append(row)
}

const crumbs = document.getElementById('crumbs')
const here = link(page.url)
const start = nav.flatMap(pagesOf).find((item) => item.url === site.home)
if (crumbs && here !== link(site.home)) {
  crumbs.items = [
    { label: text(start?.title ?? site.siteName), href: link(site.home) },
    // A section has no page of its own: its link opens its first page, as in the bar. On that
    // page itself the section is only a name: a link to the page the reader is on leads nowhere.
    ...path.map((section) => {
      const href = link(firstPage(section).url)
      return href === here ? { label: text(section.title) } : { label: text(section.title), href }
    }),
    { label: text(page.title) },
  ]
} else if (crumbs) {
  crumbs.hidden = true
}

/* The section's pages, beside the text ----------------------------------------------------- */

// Loose pages stand in a group without a heading, a subsection in a group under its name; a
// section deeper than that is a level that opens on the reader's path.
// `hide` in the front matter leaves a list out, as in Zensical's own theme.
const hidden = [page.meta?.hide ?? []].flat()
const toSectionItem = (item) => ({
  label: text(item.title),
  href: link(firstPage(item).url),
  active: !isSection(item) && item.active,
  items: isSection(item) ? item.children.map(toSectionItem) : undefined,
})
const sectionNav = document.getElementById('section-nav')
const currentSection = path[0]
if (currentSection && !hidden.includes('navigation') && !side) {
  const groups = []
  for (const item of currentSection.children) {
    if (isSection(item)) groups.push({ label: text(item.title), items: item.children.map(toSectionItem) })
    else if (groups.length && groups.at(-1).label === undefined) groups.at(-1).items.push(toSectionItem(item))
    else groups.push({ items: [toSectionItem(item)] })
  }
  sectionNav.label = text(currentSection.title)
  sectionNav.groups = groups
} else {
  sectionNav.hidden = true
}

/* "Op deze pagina": the page's headings under its title ------------------------------------ */

const toc = document.getElementById('toc')
toc.label = words.toc
document.getElementById('search').label = `${words.search} ${site.siteName}`
const toItem = (entry) => ({
  label: text(entry.title),
  href: entry.url,
  items: entry.children?.length ? entry.children.map(toItem) : undefined,
})
// The h1 is the page header's title; the list starts at the sections under it.
const headings = h1 ? [...h1.children, ...page.toc.filter((entry) => entry !== h1)] : page.toc
if (headings.length && !hidden.includes('toc')) {
  toc.groups = [{ label: words.toc, items: headings.map(toItem) }]
  followHeadings(headings)
} else {
  toc.hidden = true
}

/** Marks the section being read: the last heading that has passed the top of the window. */
function followHeadings(entries) {
  const flat = (list) => list.flatMap((entry) => [entry, ...flat(entry.children ?? [])])
  const ids = flat(entries).map((entry) => entry.id)
  let marked
  const mark = () => {
    const passed = ids.filter((id) => document.getElementById(id)?.getBoundingClientRect().top < innerHeight / 3)
    const current = passed.at(-1) ?? ids[0]
    // Only when the reader reaches another heading: the list is not redrawn on every scroll.
    if (current === marked) return
    marked = current
    const withActive = (entry) => ({
      ...toItem(entry),
      active: entry.id === current,
      items: entry.children?.length ? entry.children.map(withActive) : undefined,
    })
    toc.groups = [{ label: words.toc, items: entries.map(withActive) }]
  }
  addEventListener('scroll', mark, { passive: true, capture: true })
  addEventListener('resize', mark)
  // The headings have their place once the frame has drawn and the font has loaded.
  Promise.all([shell.updateComplete, document.fonts.ready]).then(() => requestAnimationFrame(mark))
}

// Between the phone and the wide screen a list has no column of its own: above the text it is
// a title that opens, not a list the reader scrolls past on every page.
import('../lintje/tag/expander.js')
for (const [list, range] of [[sectionNav, 'nav'], [toc, 'toc']]) {
  if (list.hidden) continue
  const fold = document.createElement('lintje-expander')
  fold.className = `lintje-zensical-page__fold lintje-zensical-page__fold--${range}`
  fold.heading = list.label || words.toc
  const copy = document.createElement('lintje-sub-nav')
  copy.label = list.label
  copy.expanded = list === toc
  const mirror = () => (copy.groups = list === toc ? list.groups.map((group) => ({ items: group.items })) : list.groups)
  mirror()
  if (list === toc) new MutationObserver(mirror).observe(list, { attributes: true }), addEventListener('scroll', mirror, { passive: true })
  fold.append(copy)
  list.after(fold)
}

/* The foot --------------------------------------------------------------------------------- */

// The repository stands with the links every page carries; the copyright is the foot's note.
const repository = site.repoUrl ? [{ label: `${words.source} ${site.repoName ?? 'git'}`, href: site.repoUrl }] : []
document.getElementById('footer').data = {
  tagline: site.siteDescription,
  columns: lintje.footer_columns,
  links: [...(lintje.footer_links ?? []), ...repository],
  // The foot's note is text: of a copyright written as HTML its words stay.
  note: site.copyright ? plain(site.copyright).trim() : words.made,
}

/* Search: Zensical's index, answered here ------------------------------------------------- */

const search = document.getElementById('search')
const pages = nav.flatMap(pagesOf)

// Letters without their accents and in lower case, one for one: a place found in the folded
// text is the same place in the text itself.
const fold = (value) =>
  [...value.normalize('NFC')]
    .map((letter) => {
      const bare = letter.normalize('NFD').replace(/\p{M}/gu, '').toLocaleLowerCase('nl')
      return bare.length === letter.length ? bare : letter
    })
    .join('')

let index = null
const loadIndex = async () => {
  if (index) return index
  let items
  try {
    const response = await fetch(link('search.json'))
    if (!response.ok) throw new Error(`${response.status}`)
    items = (await response.json()).items
  } catch (error) {
    // Without the index the search still finds a page by its name.
    console.warn(`lintje-zensical: no search index (${error.message}); searching page titles only`)
    items = pages.map((item) => ({ location: item.url, title: item.title, text: '', path: [] }))
  }
  index = items.map((item) => {
    const title = text(item.title)
    const body = plain(item.text).replace(/\s+/g, ' ').trim().normalize('NFC')
    return {
      location: item.location,
      title,
      body,
      trail: (item.path ?? []).map(text).join(' › '),
      foldedTitle: fold(title),
      foldedBody: fold(body),
    }
  })
  return index
}

/** The words around the first place a term stands in the text, cut at whole words. */
const snippet = (item, words) => {
  const { body, foldedBody } = item
  const places = words.map((word) => foldedBody.indexOf(word)).filter((at) => at >= 0)
  if (!places.length) return body.length > 160 ? `${body.slice(0, body.lastIndexOf(' ', 160))} …` : body || undefined
  const at = Math.min(...places)
  const start = at > 60 ? body.indexOf(' ', at - 60) + 1 : 0
  const end = body.length > at + 120 ? body.lastIndexOf(' ', at + 120) : body.length
  return `${start ? '… ' : ''}${body.slice(start, end)}${end < body.length ? ' …' : ''}`
}

/** Without a term the site's pages; with one the pages and sections that hold every word of it,
    with or without accents, titles first. */
const answer = async (term) => {
  const words = fold(term).split(/\s+/).filter(Boolean)
  if (!words.length) {
    return [{ label: words.pages, items: pages.map((item) => ({ id: item.url, label: text(item.title), href: link(item.url) })) }]
  }
  const found = (await loadIndex()).filter((item) =>
    words.every((word) => item.foldedTitle.includes(word) || item.foldedBody.includes(word)),
  )
  const inTitle = found.filter((item) => words.every((word) => item.foldedTitle.includes(word)))
  const rest = found.filter((item) => !inTitle.includes(item))
  return [
    {
      label: words.results,
      items: [...inTitle, ...rest].slice(0, 20).map((item) => ({
        id: item.location,
        label: item.title,
        description: snippet(item, words),
        meta: item.trail,
        href: link(item.location),
      })),
    },
  ]
}

const openSearch = async () => {
  if (search.open) return
  search.query = ''
  search.groups = await answer('')
  search.open = true
}
shell.addEventListener('lintje-search-open', openSearch)
document.addEventListener('lintje-open', (event) => {
  if (event.target === search) openSearch()
})
let asked = 0
search.addEventListener('lintje-search', async (event) => {
  const mine = ++asked
  search.loading = true
  try {
    const groups = await answer(event.detail.query)
    // An answer that comes after a later question is left out.
    if (mine === asked) search.groups = groups
  } finally {
    if (mine === asked) search.loading = false
  }
})
search.addEventListener('lintje-close', () => (search.open = false))

/* The content: Lintje's own controls where Markdown writes its own -------------------------- */

// A block that scrolls sideways gets a Tab stop (WCAG 2.1.1), and only while it scrolls: one
// that fits is no stop and no region. A table can't scroll and still fill the column, so it
// scrolls in prose.css's wrapper, as in lintje-prose. Each block has a name of its own: a screen
// reader lists them as regions.
const scrollers = { [words.code]: [], [words.table]: [] }
const scroller = (element, kind, name) => scrollers[kind].push([element, name])
// A diagram written as a `mermaid` fence is drawn by the site's own script, not read as code.
for (const block of content.querySelectorAll('pre:not(.mermaid)')) {
  if (block.closest('.highlighttable')) continue
  scroller(block, words.code, block.closest('.highlight')?.querySelector('.filename')?.textContent.trim())
}
for (const table of content.querySelectorAll('table')) {
  const wrapper = document.createElement('div')
  wrapper.className = 'lintje-prose__table'
  table.replaceWith(wrapper)
  wrapper.append(table)
  // Code with line numbers is a table of its own (`highlighttable`): its wrapper is the one stop.
  if (table.classList.contains('highlighttable')) scroller(wrapper, words.code, table.querySelector('.filename')?.textContent.trim())
  else scroller(wrapper, words.table, table.caption?.textContent.trim())
}
const names = new Map()
const fit = (element) => {
  if (element.scrollWidth > element.clientWidth) {
    element.tabIndex = 0
    element.setAttribute('role', 'region')
    element.setAttribute('aria-label', names.get(element))
  } else {
    for (const attribute of ['tabindex', 'role', 'aria-label']) element.removeAttribute(attribute)
  }
}
// The window, the font or a tab that opens changes what fits.
const fitting = new ResizeObserver((entries) => entries.forEach((entry) => fit(entry.target)))
for (const [kind, list] of Object.entries(scrollers)) {
  list.sort(([a], [b]) => (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1))
  for (const [n, [element, name]] of list.entries()) {
    names.set(element, name ? `${kind} ${name}` : list.length > 1 ? `${kind} ${n + 1}` : kind)
    fitting.observe(element)
  }
}

// The line numbers beside a block are no links: a block of three lines is not three Tab stops,
// and a screen reader reads the code, not the numbers before it.
for (const numbers of content.querySelectorAll('.highlighttable .linenos')) {
  numbers.setAttribute('aria-hidden', 'true')
  for (const anchor of numbers.querySelectorAll('a')) anchor.replaceWith(anchor.textContent)
}

// A task's box sits in a label without words: the task's own text names it.
for (const box of content.querySelectorAll('.task-list-item input[type="checkbox"]')) {
  const item = box.closest('.task-list-item')
  const words = [...item.childNodes]
    .filter((node) => !['UL', 'OL'].includes(node.nodeName))
    .map((node) => node.textContent)
    .join('')
  box.setAttribute('aria-label', words.replace(/\s+/g, ' ').trim())
}

// A code block has a bar above it: the file's name or the language, and Lintje's copy button.
// The button never lies over the first line.
for (const [n, block] of content.querySelectorAll('.highlight').entries()) {
  const code = block.querySelector('pre > code')
  if (!code || block.localName !== 'div') continue
  code.id ||= `lintje-zensical-code-${n}`
  const named = block.querySelector('.filename')
  const language = [...block.classList].find((name) => name.startsWith('language-'))?.slice('language-'.length)
  const bar = document.createElement('div')
  bar.className = 'lintje-zensical-code__bar'
  const name = document.createElement('span')
  name.className = named ? 'lintje-zensical-code__name lintje-zensical-code__name--file' : 'lintje-zensical-code__name'
  name.textContent = named?.textContent.trim() ?? (language && language !== 'text' ? language : '')
  const button = document.createElement('lintje-copy-button')
  button.target = code.id
  button.iconOnly = true
  button.variant = 'flat'
  button.size = 'compact'
  button.description = 'code'
  bar.append(name, button)
  block.prepend(bar)
  block.classList.add('lintje-zensical-code')
}

// Tabs written with `===` become lintje-tabs, with each block slotted under its tab.
const tabAddresses = new Map()
for (const set of content.querySelectorAll('.tabbed-set')) {
  const inputs = [...set.querySelectorAll(':scope > input')]
  const labels = [...set.querySelectorAll(':scope > .tabbed-labels > label')]
  const blocks = [...set.querySelectorAll(':scope > .tabbed-content > .tabbed-block')]
  const checked = inputs.findIndex((input) => input.checked)
  const tabs = document.createElement('lintje-tabs')
  tabs.label = words.variants
  tabs.tabs = labels.map((label, index) => ({ value: `tab-${index}`, label: label.textContent.trim() }))
  tabs.value = `tab-${Math.max(checked, 0)}`
  for (const [index, block] of blocks.entries()) {
    block.slot = `tab-${index}`
    tabs.append(block)
  }
  // The address of a tab (`#__tabbed_1_2`) keeps opening it.
  for (const [index, input] of inputs.entries()) {
    if (input.id) tabAddresses.set(input.id, { tabs, value: `tab-${index}` })
  }
  tabs.addEventListener('lintje-tab-change', (event) => (tabs.value = event.detail.value))
  set.replaceWith(tabs)
}
const openAddressedTab = () => {
  const addressed = tabAddresses.get(decodeURIComponent(location.hash.slice(1)))
  if (!addressed) return
  addressed.tabs.value = addressed.value
  addressed.tabs.scrollIntoView({ block: 'start' })
}
addEventListener('hashchange', openAddressedTab)
openAddressedTab()
