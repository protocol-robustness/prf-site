#!/usr/bin/env node
import { createHash } from 'node:crypto'
import { readFileSync, readdirSync, statSync } from 'node:fs'
import { join, relative, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const siteRoot = resolve(fileURLToPath(new URL('..', import.meta.url)))
const evidenceRelative = 'public/evidence/composed-pro-rata-v2-settlement'
const siteEvidence = join(siteRoot, evidenceRelative)
const pinPath = join(siteRoot, 'public/evidence/manifests/composed-pro-rata-v2-settlement.publication.json')
const pin = JSON.parse(readFileSync(pinPath, 'utf8'))
const errors = []

function sha256(data) {
  return createHash('sha256').update(data).digest('hex')
}

function walkFiles(root, current = root) {
  return readdirSync(current).flatMap((name) => {
    const path = join(current, name)
    return statSync(path).isDirectory() ? walkFiles(root, path) : [relative(root, path)]
  }).sort()
}

function requireCheck(condition, message) {
  if (!condition) errors.push(message)
}

const manifestBytes = readFileSync(join(siteEvidence, 'manifest.json'))
const manifest = JSON.parse(manifestBytes)
requireCheck(pin.sourceAvailability === 'historical-revision-unavailable'
  && pin.verificationMode === 'retained-artifact-integrity-only',
'publication pin must disclose the unavailable historical source and archive-only verification mode')
requireCheck(sha256(manifestBytes) === pin.manifestSha256, 'retained fixture manifest digest differs from publication pin')
requireCheck(pin.sourceRevision === '10f592994975bb6f51e12b6f94bd190c06bbbd27',
  'publication pin historical source revision changed')
requireCheck(manifest.source?.repository === pin.sourceRepository, 'manifest source repository differs from publication pin')
requireCheck(pin.qualification.publicChainExecution === false
  && pin.qualification.minedPublicReceipts === false
  && pin.qualification.externalRequestAuthentication === false
  && pin.qualification.externalAuthorityAuthentication === false,
'publication pin overstates external or public-chain qualification')

const sidecar = readFileSync(join(siteEvidence, 'manifest.sha256'), 'utf8').trim().split(/\s+/)[0]
requireCheck(sidecar === pin.manifestSha256, 'fixture manifest sidecar does not match the publication pin')

const publishedProjection = readFileSync(join(siteEvidence, 'validation-result.json'))
let projection
try { projection = JSON.parse(publishedProjection) } catch { errors.push('published validator projection is not valid JSON') }
requireCheck(projection?.status === 'PASS', `published validator projection status is ${projection?.status || 'missing'}, expected PASS`)
requireCheck(sha256(publishedProjection) === pin.validatedProjectionSha256,
  'published validation projection digest differs from publication pin')

const retainedEntries = manifest.files.filter(({ path }) =>
  path.startsWith('evidence/composed-pro-rata-v2-settlement/')
  || path === 'test/PartialFillV3Controlled.t.sol')
const expectedRetainedPaths = retainedEntries.map(({ path }) => path.startsWith('test/')
  ? `source/${path}`
  : path.slice('evidence/composed-pro-rata-v2-settlement/'.length)).sort()
const publishedFiles = walkFiles(siteEvidence).filter((path) => path !== 'manifest.json' && path !== 'manifest.sha256').sort()
requireCheck(JSON.stringify(expectedRetainedPaths) === JSON.stringify(publishedFiles),
  'retained evidence file set differs from the publication manifest')
for (const entry of retainedEntries) {
  const publishedPath = entry.path.startsWith('test/')
    ? join(siteEvidence, 'source', entry.path)
    : join(siteEvidence, entry.path.slice('evidence/composed-pro-rata-v2-settlement/'.length))
  requireCheck(sha256(readFileSync(publishedPath)) === entry.sha256,
    `retained evidence digest differs from manifest: ${entry.path}`)
}

const pagePath = join(siteRoot, 'app/demos/composed-pro-rata-settlement/page.tsx')
const page = readFileSync(pagePath, 'utf8')
requireCheck(page.includes('No public-chain transaction or mined receipt is claimed.'), 'demo must disclose the local-only execution boundary')
requireCheck(page.includes('external truth or completeness of requests'), 'demo must disclose the request-authentication boundary')
requireCheck(page.includes("result.calculatedAllocations") && page.includes("result.stateProjections")
  && page.includes("result.negativeTestsPassed"), 'demo must display the validated projection fields')
requireCheck(!/(?:public[- ]chain|Base Sepolia).{0,70}\b(?:settled|executed|finalized|qualified|passed)\b/i.test(page),
  'demo contains an unsupported public-chain success claim')
requireCheck(!/\b(?:requests?|fixture authorities)\s+(?:are|were)\s+(?:externally\s+)?authenticated\b/i.test(page),
  'demo contains an unsupported external-authentication claim')

const notebookPath = join(siteRoot, 'public/notebooks/composed-pro-rata-v2-settlement/index.html')
requireCheck(sha256(readFileSync(notebookPath)) === pin.publishedNotebookHtmlSha256,
  'published Clerk notebook differs from the pinned static build')

if (errors.length) {
  console.error('composed pro-rata publication gate FAILED:')
  for (const error of errors) console.error(`- ${error}`)
  process.exit(1)
}

console.log(`composed pro-rata retained publication integrity PASS: historical source ${pin.sourceRevision} unavailable; manifest ${pin.manifestSha256}; projection ${pin.validatedProjectionSha256}; no fresh source replay performed`)
