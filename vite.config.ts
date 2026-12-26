import { defineConfig, createServer, type Plugin, type ViteDevServer } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'
import fs from 'fs'
import vm from 'vm'
import ts from 'typescript'
import { createRequire } from 'module'

const require = createRequire(import.meta.url)
const vitePrerender = require('vite-plugin-prerender')

interface TeamMemberData {
  id: string
  approved: boolean
  tier: string
  name: string
  title: string
  socialLinks: Record<string, string | undefined>
}

interface TeamOriginBeatData {
  id: string
  requiresMembers: string[]
}

function evaluateApprovedTeamSource(source: string) {
  const sanitized = source
    .replace(/import\.meta\.env\.DEV/g, 'false')
    .replace(/import\.meta\.env\.PROD/g, 'true')

  const transpiled = ts.transpileModule(sanitized, {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2020,
    },
  }).outputText

  const mod: { exports: Record<string, unknown> } = { exports: {} }
  const context = vm.createContext({
    exports: mod.exports,
    module: mod,
    require: (specifier: string) => {
      if (specifier === './config') {
        return { CONFIG: { siteUrl: 'https://memecapsule.wtf' } }
      }
      throw new Error(`Unexpected import in team.ts: ${specifier}`)
    },
  })

  vm.runInContext(transpiled, context)

  const allMembers = (mod.exports.TEAM_MEMBERS as TeamMemberData[]) || []
  const approvedMembers = allMembers.filter((m) => m.approved === true)
  const approvedIds = new Set(approvedMembers.map((m) => m.id))
  const allBeats = (mod.exports.TEAM_ORIGIN_BEATS as TeamOriginBeatData[]) || []
  const approvedBeats = allBeats.filter((beat) =>
    beat.requiresMembers.every((id) => approvedIds.has(id))
  )

  return { approvedMembers, approvedBeats }
}

function replaceVariableInitializer(
  source: string,
  sourceFile: ts.SourceFile,
  varName: string,
  replacementJson: string
): string {
  let targetRange: { start: number; end: number } | null = null

  for (const stmt of sourceFile.statements) {
    if (ts.isVariableStatement(stmt)) {
      for (const decl of stmt.declarationList.declarations) {
        if (ts.isIdentifier(decl.name) && decl.name.text === varName && decl.initializer) {
          targetRange = {
            start: decl.initializer.getStart(sourceFile),
            end: decl.initializer.getEnd(),
          }
        }
      }
    }
  }

  if (!targetRange) return source
  return source.slice(0, targetRange.start) + replacementJson + source.slice(targetRange.end)
}

/**
 * Strips unapproved team members (`approved !== true`) from `src/constants/team.ts`
 * during production builds and SSR prerendering so neither dist HTML nor JS bundles
 * contain unapproved member data.
 */
function teamApprovalGatePlugin(forceProd = false): Plugin {
  let isBuild = forceProd

  return {
    name: 'team-approval-gate',
    enforce: 'pre',
    configResolved(resolved) {
      if (resolved.command === 'build') {
        isBuild = true
      }
    },
    transform(code, id) {
      if (!isBuild) return null
      const normalizedId = id.replace(/\\/g, '/')
      if (!normalizedId.endsWith('/src/constants/team.ts')) return null

      const { approvedMembers, approvedBeats } = evaluateApprovedTeamSource(code)
      let nextCode = code
      let sf = ts.createSourceFile(id, nextCode, ts.ScriptTarget.Latest, true)
      nextCode = replaceVariableInitializer(nextCode, sf, 'TEAM_MEMBERS', JSON.stringify(approvedMembers))
      sf = ts.createSourceFile(id, nextCode, ts.ScriptTarget.Latest, true)
      nextCode = replaceVariableInitializer(nextCode, sf, 'TEAM_ORIGIN_BEATS', JSON.stringify(approvedBeats))

      return { code: nextCode, map: null }
    },
  }
}

const ROUTE_SEO: Record<string, { title: string; description: string }> = {
  '/': {
    title: 'Meme Capsule — Random Meme App for Android',
    description: 'Download Meme Capsule — the randomest meme app on Android. One tap, one meme, zero algorithm. Get it free on Google Play.',
  },
  '/about': {
    title: 'About Meme Capsule — Hand-Curated Random Meme App',
    description: 'Learn about Meme Capsule: the story, the team, and the zero-algorithm philosophy behind the random meme delivery app on Android.',
  },
  '/team': {
    title: 'Meet the Team — Meme Capsule',
    description: 'Meet the founders and team behind Meme Capsule, the hand-curated random meme discovery app on Android.',
  },
  '/faq': {
    title: 'FAQ — Meme Capsule Random Meme App',
    description: 'Frequently asked questions about Meme Capsule: features, rolling prefetch engine, offline vault, and data erasure.',
  },
  '/how-it-works': {
    title: 'How It Works — Meme Capsule Random Meme Delivery',
    description: 'Discover how Meme Capsule delivers unfiltered, algorithm-free random memes with zero loading pauses and instant social sharing.',
  },
  '/privacy': {
    title: 'Privacy Policy — Meme Capsule',
    description: 'Privacy Policy for Meme Capsule (memecapsule.wtf): GA4 analytics, Google AdSense disclosures, DPDP Act compliance, and in-app local data erasure.',
  },
  '/terms': {
    title: 'Terms of Service — Meme Capsule',
    description: 'Terms of Service for Meme Capsule web platform. User guidelines, fair use of digital folklore, and DMCA copyright policies.',
  },
  '/editorial': {
    title: 'Meme Culture & Editorial Hub — Meme Capsule',
    description: 'In-depth essays, cultural history of internet memes, serendipity in digital design, and human curation ethics.',
  },
  '/guidelines': {
    title: 'Content Guidelines & Curation Standards — Meme Capsule',
    description: 'Public curation standards, anti-toxicity policies, humor taxonomy, and safety protocols for Meme Capsule.',
  },
  '/live-drop': {
    title: 'Live Meme Drop Interactive App Demo — Meme Capsule',
    description:
      'Try Meme Capsule live in your browser: Hit Me drops, 12 reactions, Meme Vault saves, Mood Boards, Downloads, and App Settings with demo limits.',
  },
}

function injectOrganizationFounders(
  html: string,
  founders: Array<{ '@type': string; '@id': string; name: string; url: string }>
): string {
  const scriptRegex = /(<script type="application\/ld\+json">)([\s\S]*?)(<\/script>)/g
  return html.replace(scriptRegex, (full, openTag: string, body: string, closeTag: string) => {
    try {
      const obj = JSON.parse(body) as Record<string, unknown>
      if (obj['@type'] !== 'Organization' || obj['@id'] !== 'https://memecapsule.wtf/#organization') {
        return full
      }
      if (founders.length > 0) {
        obj.founder = founders
      } else {
        delete obj.founder
      }
      const formatted = `\n  ${JSON.stringify(obj, null, 2).replace(/\n/g, '\n  ')}\n  `
      return `${openTag}${formatted}${closeTag}`
    } catch {
      return full
    }
  })
}

function buildLlmsTeamLines(members: TeamMemberData[]): string[] {
  if (members.length === 0) {
    return [
      '## Team',
      '- Team profiles are published at https://memecapsule.wtf/team once approved by each member.',
      '- Contact: support@memecapsule.wtf',
    ]
  }

  const lines = ['## Team']
  for (const member of members) {
    const publicLinks = Object.values(member.socialLinks).filter(
      (url): url is string => Boolean(url && !url.startsWith('mailto:'))
    )
    const linksSuffix = publicLinks.length > 0 ? ` (${publicLinks.join(' | ')})` : ''
    lines.push(`- **${member.name}** — ${member.title}${linksSuffix}`)
  }
  return lines
}

function syncDistLlmsTeamSection(distDir: string, members: TeamMemberData[]) {
  const sectionText = buildLlmsTeamLines(members).join('\n')
  for (const filename of ['llms.txt', 'llms-full.txt']) {
    const filePath = path.join(distDir, filename)
    if (!fs.existsSync(filePath)) continue
    const content = fs.readFileSync(filePath, 'utf-8')
    const teamHeadingIdx = content.indexOf('## Team')
    if (teamHeadingIdx === -1) continue
    const afterTeamIdx = content.indexOf('\n## ', teamHeadingIdx + 7)
    const updated =
      afterTeamIdx === -1
        ? content.slice(0, teamHeadingIdx) + sectionText + '\n'
        : content.slice(0, teamHeadingIdx) + sectionText + '\n\n' + content.slice(afterTeamIdx + 1)
    fs.writeFileSync(filePath, updated, 'utf-8')
  }
}

class ReactSSRRenderer {
  private vite: ViteDevServer | null = null

  async initialize() {
    this.vite = await createServer({
      mode: 'production',
      server: { middlewareMode: true, hmr: false },
      appType: 'custom',
      define: {
        'import.meta.env.DEV': false,
        'import.meta.env.PROD': true,
      },
      plugins: [react(), teamApprovalGatePlugin(true)],
    })
  }

  async renderRoutes(routes: string[]) {
    if (!this.vite) throw new Error('Vite SSR server not initialized')
    const distDir = path.join(process.cwd(), 'dist')
    const template = fs.readFileSync(path.join(distDir, 'index.html'), 'utf-8')
    const React = await import('react')
    const { renderToString } = await import('react-dom/server')
    const { StaticRouter } = await import('react-router-dom')
    const { default: App } = await this.vite.ssrLoadModule('/src/App.tsx')
    const teamMod = await this.vite.ssrLoadModule('/src/constants/team.ts')
    const faqMod = await this.vite.ssrLoadModule('/src/constants/faq.ts')

    const approvedMembers = (teamMod.getVisibleTeamMembers() as TeamMemberData[]) || []
    const orgFounders = teamMod.buildOrganizationFoundersJsonLd(approvedMembers)
    const teamJsonLd = teamMod.buildTeamJsonLd(approvedMembers)
    const faqItems = (faqMod.FAQ as Array<{ q: string; a: string }>) || []
    const faqJsonLd = {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqItems.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.a,
        },
      })),
    }

    const BREADCRUMB_LABELS: Record<string, string> = {
      '/live-drop': 'Live Meme Drop',
      '/how-it-works': 'How It Works',
      '/faq': 'FAQ',
      '/about': 'About',
      '/team': 'Team',
      '/guidelines': 'Content Guidelines',
      '/terms': 'Terms of Service',
      '/privacy': 'Privacy Policy',
      '/editorial': 'Editorial',
    }

    syncDistLlmsTeamSection(distDir, approvedMembers)

    return routes.map((route) => {
      const appHtml = renderToString(
        React.default.createElement(
          StaticRouter,
          { location: route },
          React.default.createElement(App)
        )
      )

      let html = template.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`)
      html = injectOrganizationFounders(html, orgFounders)

      // Trailing slashes match GitHub Pages' HTTP 200 directory serving (avoids 301 canonical mismatch)
      const canonicalUrl = `https://memecapsule.wtf${route === '/' ? '/' : `${route}/`}`

      const seo = ROUTE_SEO[route]
      if (seo) {
        html = html
          .replace(/<title>.*?<\/title>/, `<title>${seo.title}</title>`)
          .replace(/<meta name="description" content=".*?" \/>/, `<meta name="description" content="${seo.description}" />`)
          .replace(/<link rel="canonical" href=".*?" \/>/, `<link rel="canonical" href="${canonicalUrl}" />`)
          .replace(/<meta property="og:url" content=".*?" \/>/, `<meta property="og:url" content="${canonicalUrl}" />`)
          .replace(/<meta property="og:title" content=".*?" \/>/, `<meta property="og:title" content="${seo.title}" />`)
          .replace(/<meta property="og:description" content=".*?" \/>/, `<meta property="og:description" content="${seo.description}" />`)
          .replace(/<meta name="twitter:title" content=".*?" \/>/, `<meta name="twitter:title" content="${seo.title}" />`)
          .replace(/<meta name="twitter:description" content=".*?" \/>/, `<meta name="twitter:description" content="${seo.description}" />`)
      }

      if (route !== '/') {
        html = html.replace(
          /<link rel="preload" as="image" type="image\/avif" href="\/logo-288\.avif"[^>]*>/,
          '<link rel="preload" as="image" type="image/avif" href="/logo-128.avif">'
        )

        const label = BREADCRUMB_LABELS[route]
        if (label) {
          const breadcrumbJsonLd = {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              {
                '@type': 'ListItem',
                position: 1,
                name: 'Home',
                item: 'https://memecapsule.wtf/',
              },
              {
                '@type': 'ListItem',
                position: 2,
                name: label,
                item: canonicalUrl,
              },
            ],
          }
          html = html.replace(
            '</head>',
            `  <script id="breadcrumb-jsonld" type="application/ld+json">${JSON.stringify(breadcrumbJsonLd)}</script>\n</head>`
          )
        }
      }

      if (route === '/faq' && faqItems.length > 0) {
        html = html.replace(
          '</head>',
          `  <script id="faq-jsonld" type="application/ld+json">${JSON.stringify(faqJsonLd)}</script>\n</head>`
        )
      }

      if (route === '/team' && teamJsonLd && teamJsonLd.length > 0) {
        const jsonLdTag = `  <script id="team-jsonld" type="application/ld+json">${JSON.stringify(teamJsonLd)}</script>\n</head>`
        html = html.replace('</head>', jsonLdTag)
      }

      return {
        route,
        html,
      }
    })
  }

  destroy() {
    if (this.vite) {
      this.vite.close()
      this.vite = null
    }
  }
}

export default defineConfig({
  build: {
    target: 'es2019',
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes('node_modules')) return undefined
          if (id.includes('react-router-dom') || id.includes('react-dom') || id.includes('/react/')) {
            return 'vendor-react'
          }
          if (id.includes('@react-spring') || id.includes('@use-gesture') || id.includes('motion')) {
            return 'vendor-motion'
          }
          if (id.includes('lucide-react')) {
            return 'vendor-icons'
          }
          return undefined
        },
      },
    },
  },
  plugins: [
    teamApprovalGatePlugin(),
    react(),
    vitePrerender({
      staticDir: path.join(process.cwd(), 'dist'),
      // [DRAFT FEATURE] '/editorial' is drafted; to reactivate prerendering, add '/editorial' back to routes:
      routes: ['/', '/live-drop', '/privacy', '/terms', '/about', '/guidelines', '/faq', '/how-it-works', '/team'],
      renderer: new ReactSSRRenderer(),
    }),
  ],
  base: '/',
})
