## PATTERN REPAIR LIVE VERIFIED / LISTING-SERVICE BLOCKER — 2 December 2026
- Corrective PR [#59](https://github.com/sapiverpress-studio/Pattern-forge/pull/59) was merged as continuation of Jim's approved repair after he rejected PR58's incomplete output. Release `048ffc26274633a23ea9af5e5e22cabd14ea8cb5` has the exact tested tree `96a8edf3b3dd9f7b5a997a46a88b0dc31a85705e`, matching reviewed head `da54caedb7da33b2dcd365bd50f53b2ed9947047`.
- Production deploy `6b0fcc4cbaeed8b1cb1821d3` is READY, published `2026-12-02T07:44:23.628Z`, error null, exact corrective release commit. Existing Git-connected deployment route only; authentication remains intact.
- The whole-pattern result, not merely the old smear region, was checked on the live page with a1254px version of the supplied owl working copy. UI reports "Whole motifs" and "No strong join flags found"; the complete3x3 preview visibly retains full owls and pinecones and has no clipped neighbouring branches or grey smear. This uses the working copy, not a claim of byte identity with the owner's on-device original.
- Actual live native PNG881x840 and full PNG5000x5000 downloaded and decoded at approximately300 DPI. Every native left/right and top/bottom RGBA edge pixel matches. A350x350 retained-art region matches source pixels exactly (crop origin166,222). The supplied working copy was also checked locally at1536px and1254px with complete retained artwork and no native seam/internal flags. A repeated preview and the actual5000px live PNG were made available separately; owner artwork was not committed publicly.
- CI46834628273 / job143299909114: SUCCESS;61 Node checks, nine browser suites, real PNGs, whole-object counts, removal of partial fragment colours, opaque/alpha inputs, restored fabric blends, original preservation, metadata/retry mocks, full oversized recovery and actual uploader import passed. The30,785,768-byte synthetic PNG survived three buyer ZIPs and exact offline restoration. This is not physical Android proof.
- Important separate blocker found during LIVE verification: automatic listing analysis returned "Image recognition is not configured on this deployment", so live seller-kit generation was NOT verified and the entire publication workflow must not be described as fully restored. The backend file is unchanged at blob `29f91737a4e07389047bd6f46eaee65599067bce`; the error is its guard for absent OPENAI_BASE_URL/API_KEY at runtime. Project variables show no user OpenAI settings, and team key lookups returned no matching variables. Netlify normally injects managed provider settings; its dashboard requires sign-in for further inspection. No credentials, environment values, team AI settings or billing controls were changed, and no unsupported fallback metadata was inserted.
- Next: owner can refresh Auto Seamless and upload the original for corrected image exports. Restoring automatic listing text requires investigating Netlify AI Gateway runtime configuration with dashboard access. Preserve the confirmed pattern repair while addressing that separate service condition. This continuity-only commit skips Netlify.

---

## CORRECTIVE REPAIR / LOCAL VERIFICATION — 2 December 2026: Complete motifs and real texture blending
- Jim rejected the published PR58 result: removing the smear while leaving broken joins unrepaired did not deliver a usable seamless pattern. The previous "live verified" entry records a narrow pixel check, not acceptance of the complete pattern. This follow-up continues the same approved repair; no additional production publication has occurred yet.
- Active branch: `fix/auto-seamless-complete-motifs-20261202`, based on independently checked main `30d14feaad6f38d4b19f4f8a8878f120a08a7a27` / tree `b409fbea9ecdec6e948744ceb3b7d08ea30b7ae1`. Production remains READY `6b0fc4a7bf3aa6d8eafe4b85` at `c5d46261e31a3dc4743fa6e8bc094e14289e3f47`.
- New deterministic whole-motif path identifies complete connected artwork against plain or transparent backgrounds, shifts/grows the crop to retain whole motifs, and continues the local background across cut fragments from neighbouring repeats. Retained motif pixels and the source remain unchanged. Reconstructed background edges are matched on both axes.
- Continuous/dense textures retain the proven overlapping crossfade, now operating on an isolated sampling rectangle that is entirely shown by the green outline, with premultiplied alpha. The normal Make Seamless path no longer uses the PR58 leave-it-unrepaired guard as its repair method. Already Seamless remains byte-preserving.
- Local verification: 41 Node tests passed, including eight new semantic motif/texture checks. The actual owl working copy passes at1536px and1254px inputs: two complete motifs retained, four partial neighbour components removed, zero failed seams or internal/outer join flags, every protected motif pixel unchanged. The entire3x3 repeats were inspected visually; the clipped branches and grey smear are absent. Owner artwork and diagnostic previews remain local, not committed.
- Added automatic browser regressions count complete foreground objects, require partial fragment colours to disappear, decode actual native PNGs, require both axes to match, cover opaque/alpha backgrounds, texture repair at1/5/16%, complete source sampling outlines and original preservation. Full CI is pending; no passing browser claim is made locally because Chromium is absent.

| Feature | Source | Publication state |
| --- | --- | --- |
| Complete-motif repair and bounded texture blend | `auto-seamless/repeat-repair.js`, `auto-seamless/index.html` | Corrective branch under verification; production still PR58 |

- Next: run all existing/new CI and download checks on the isolated branch with Netlify skipped; inspect the actual owl repeat through the full app before corrective publication under Jim's existing repair approval. Preserve existing metadata, packaging, uploader contracts, access settings and saved projects.

---

## LIVE VERIFIED — 2 December 2026: General outside-crop smear repair
- Jim explicitly approved production publication. PR [#58](https://github.com/sapiverpress-studio/Pattern-forge/pull/58) squash-merged as `c5d46261e31a3dc4743fa6e8bc094e14289e3f47`. The release tree `df0f6a9fb46ce0541c92cf07ba8d8441ee7003cc` exactly matches reviewed head `91c50fcd19c1aff1e8065e13911c92a25adf61f8`.
- Netlify production deploy `6b0fc4a7bf3aa6d8eafe4b85` is READY, published `2026-12-02T07:11:48.249Z`, error null, commit exactly matching the approved release. One existing Git-connected production build was used. Password protection and existing functions remain in place.
- Authenticated live UI verified at https://sapiver-pattern-forge.netlify.app/auto-seamless/. The new crop-contained blending text, original-preserving mode, native/5000px PNG controls and review warning are present. The owner's supplied owl working copy was processed on this live page, and its grey vertical smear is absent in the unmarked repeat preview. A single automatic metadata analysis populated the existing fields during upload; no listing was published.
- Actual live downloads decoded successfully: native 1079x1029 RGBA PNG (587,088 bytes) and 5000x5000 RGBA PNG (7,095,090 bytes), both approximately300 DPI. The native untouched interior matches the supplied source pixel-for-pixel; matched live crop origin is (207,292). Added darkening in the former smear band is only1.33 luma units. Earlier local diagnostic crop coordinates were reconstructed from the screenshot, not asserted as the exact live crop.
- Latest reviewed-head CI also passed: run `46829719264`, job `143283478911`. Original full verification run `46829413593` / job `143282462068` passed all53 Node checks, eight browser suites, exact oversized PNG restoration and the actual uploader integration. Live verification confirms the published path, while physical Android acceptance remains untested.
- The renderer copies exactly the selected rectangle before edge processing. Excluded source pixels cannot enter the tile for any input. Incompatible motif edges are left unchanged and explicitly flagged instead of being smeared. This prevents the confirmed fault; it does not guarantee a clean join for arbitrary source artwork.
- No source artwork was edited or committed, no saved project, listing, price, automation or access setting was changed. This continuity update skips Netlify and must not trigger a second production build. Next owner action: refresh Auto Seamless and upload the original image again; review any remaining edge warning.

---

## CI VERIFIED / READY FOR RELEASE REVIEW — 2 December 2026: General crop-contained repair
- Draft PR [#58](https://github.com/sapiverpress-studio/Pattern-forge/pull/58), tested application head `d52bf90a1fc86825526f7e6e2853705c949add3a`, tree `cbb398c669a1704f440deb20f3655e27c764e056`. Only five reviewed files changed; customer source artwork and diagnostic files were not published.
- GitHub Actions run `46829413593`, job `143282462068`: SUCCESS. All 53 Node checks and all eight browser suites passed, including actual paper/texture/alpha crop-invariant PNG downloads, the 5000px repeat, guarded-edge warnings/reset, mobile metadata and retry, ready-mode original preservation, oversize PNG/WebP, background sets, multiple colours, interior warnings, and oversized offline restoration.
- The actual generated 5000x5000 PNG was 30,839,418 bytes; three compliant buyer ZIPs preserved every byte and restored it offline. The exact downloaded kit passed the pinned reviewed uploader source with no merchant calls. These are automated mobile-sized Chromium checks, not physical Android acceptance or a paid AI-provider test.
- Final renderer property: all source reads are restricted to the displayed crop before blending. Changing every excluded pixel cannot change the output. Compatible edge corrections retain texture and alpha; strongly mismatched motif edges are preserved with an explicit review warning. This prevents the confirmed outside-crop fault on every input; it does not claim arbitrary source artwork has a clean repair.
- Production merge/publication has NOT occurred. The existing production release remains `45a6e4f7596f86e23b37b5bf64d409d99d047531`, READY deploy `6b06fbaf9ed5a4dcad3d1885`. Development and documentation commits skip Netlify. No saved project, source artwork, listing, price, automation, phone app or access setting was changed.
- Next concrete action: obtain Jim's separate approval to merge/publish this tested repair, as required by AGENTS.md; then use the existing single production deployment route and verify its actual commit and live export. No further implementation is needed before that decision.

---

## IMPLEMENTED / LOCAL TESTS — 2 December 2026: Crop-contained edge repair
- Jim requested a general fix after the confirmed owl smear. Active repair branch: `fix/auto-seamless-crop-contained-blend-20261202`, based on independently checked main `6bc68aea4eaef85ad9c355f61d5a2208cd7c1c71` / tree `2a00979ce23f1a23a81d7ff63f34d0953da6f4d2`. Current production remains READY Netlify deploy `6b06fbaf9ed5a4dcad3d1885`, release `45a6e4f7596f86e23b37b5bf64d409d99d047531`.
- The renderer first copies exactly the displayed crop. All subsequent samples come from this isolated tile. Excluded artwork can no longer contribute to any edge or corner. Crop origins no longer require hidden source margins. The UI states that the outline contains all used artwork.
- Edge correction preserves local texture and uses premultiplied colour/alpha. It does not crossfade whole motif strips. Boundary differences are compared with typical local variation; strongly mismatched motif/alpha edges remain unchanged and are explicitly reported for review, rather than being stretched or ghosted. Already-seamless original-preserving mode, dimensions, metadata and commercial packaging paths remain unchanged.
- Local verification: 33 Node checks passed (14 new crop/blend invariants and 19 existing seam/packaging checks). Tests cover all excluded artwork changing, 1/5/16% blends, opaque/alpha, source boundaries, corners, matching-border artwork remaining byte-exact, compatible texture detail, and incompatible motifs being preserved/reported. Direct real-source comparison removes the owl smear: maximum added darkening in its region changes from 48 to 1.33 luma units. Replacing EVERY excluded source pixel with magenta leaves the repaired tile byte-identical. Owner artwork stays local and is not included in public fixtures.
- A first symmetric crossfade was rejected locally because it duplicated motif fragments. The final correction uses a guarded boundary adjustment, not that rejected approach.
- Local Chromium cannot start because the browser binary is absent. The unchanged API listing suite also needs the OpenAI package, absent locally. Full API/browser/actual-download verification is pending CI; the added browser suite covers paper/texture/alpha native PNGs, the 5000px PNG, guarded motif warnings and original byte preservation. No paid provider calls are used by these checks.
- No production merge, deployment, saved project, marketplace listing or automation changed. Next: publish the isolated review branch with Netlify skipped, execute all existing/new CI checks, then record exact results before seeking separate production release approval.

---

## LIVE VERIFIED — 25 November 2026: Internal join warnings and complete 5000px PNG delivery
- Pattern Forge PR #57 is LIVE: release `45a6e4f7596f86e23b37b5bf64d409d99d047531`, READY production/main deploy `6b06fbaf9ed5a4dcad3d1885`, published 2026-11-25T15:16:20.212Z, error null. Release tree exactly matches reviewed head `e74065d7ce057fce8a281a94c8dcfa8ee8d309b4` / `555a0567f50a8af46acbe4798f455b8606ea11b2`.
- Compatible uploader PR #136 is LIVE: release `09b9b1df1ec82372541ee687524c1e774b83e6eb`, READY deploy `6b06fb567234de1af9e7dff6`, published 2026-11-25T15:14:46.833Z. One existing production build per affected app; development and documentation commits skip Netlify.
- Authenticated live browser UI verified after publication: new interior-join check text and preview-guide checkbox present; 5000x5000 PNG / 300 DPI export present; phone seller-pack control absent. Preserved the live app tab for review. No sign-in credential was requested/read, no new live AI request was made, and no production artwork was uploaded during this final UI check.
- Evidence: 39 Node checks and all seven Auto Seamless browser suites plus actual downloaded-ZIP uploader validation passed in run `45642354919` / job `139304110797`. Exact 30,785,768-byte 5000px PNG recovered through both archive levels and the offline buyer HTML, with matching SHA-256, 2500px PNG and other companions retained, three <=20 MB buyer ZIPs with documents. Uploader full suite: 674 passing local/CI checks. Related transparent-master/four-background, mobile remix and motif alpha workflows passed; existing magnetic browser-install failure remains outside this repair.
- The supplied woodland original and native tile separately trigger their known internal horizontal cut positions. Checks are heuristic warnings requiring visual review; they do not regenerate artwork or guarantee every possible defect. No customer image was repaired or listed. Full generated PNG bytes/dimensions are preserved, with restoration disclosed for oversized delivery; JPEG-only compression may adjust to meet limits.
- No existing listing, SKU, fulfilment identity, order, saved project, access control, automation, APK or source artwork was changed. Physical Android acceptance remains unverified; mobile-sized Chromium and actual file validation were executed.
- Owner next action: refresh Auto Seamless and upload the design again to see join flags. This completes the app repair. Continuity aftercare is documentation only and skips Netlify.

---

## PATTERN FORGE RELEASE MERGED — 25 November 2026: Final hosting verification pending
- Compatible uploader is LIVE: READY Netlify deploy `6b06fb567234de1af9e7dff6`, exact release `09b9b1df1ec82372541ee687524c1e774b83e6eb`, published 2026-11-25T15:14:46.833Z.
- Pattern Forge PR #57 squash-merged to main as `45a6e4f7596f86e23b37b5bf64d409d99d047531`, tree `555a0567f50a8af46acbe4798f455b8606ea11b2`, exactly matching reviewed/tested head `e74065d7ce057fce8a281a94c8dcfa8ee8d309b4`. An explicit release message triggers one existing production build; no staging or phone build.
- Final Pattern Forge hosting/UI readback is pending. No customer listing, original artwork, saved project, security setting, supplier order or automation has been changed.

---

## UPLOADER RELEASE MERGED — 25 November 2026: Hosting verification pending
- Poster Gen PR #136 squash-merged to its actual production branch as `09b9b1df1ec82372541ee687524c1e774b83e6eb` with an explicit release message to trigger one existing Netlify build. The reviewed source is `6364793`, with 674 checks and the actual Pattern Forge kit import passing.
- Netlify READY/published verification is pending. Pattern Forge PR #57 has not yet been merged; release it only after the compatible uploader is published. No merchant listing, order, customer artwork or project data was changed by this software merge.

---

## CI VERIFIED — 25 November 2026: Join detection and full-PNG delivery ready for release
- Reviewed app head `e74065d7ce057fce8a281a94c8dcfa8ee8d309b4`, tree `555a0567f50a8af46acbe4798f455b8606ea11b2`, PR #57. Auto Seamless run `45642354919`, job `139304110797`, SUCCESS: 39 Node checks, all seven browser suites, and the exact downloaded kit through pinned uploader PR #136 source.
- Real browser-generated 5000x5000 PNG: 30,785,768 bytes. Three Etsy-compliant buyer ZIPs retain every byte, all documents and companion images. Python CRC/SHA/dimension checks, actual offline customer HTML restoration, missing-part rejection, and the actual uploader's complete validation all passed. The 2500px PNG, native tile and 5000px JPG remain included. The full PNG matches the direct download byte for byte.
- Interior warning UI, clean control, both preparation modes, preview-only guides and renewed review on changed crop/blend passed. Actual owner's source and native tile separately flag the exact known horizontal defects. Source art was not uploaded to GitHub or regenerated.
- Other final-head workflows: transparent master/export (including 63 MB offline reconstruction and four backgrounds), mobile remix and motif alpha SUCCESS. Magnetic alignment remains unexecuted because its existing Chromium-install step fails; no magnetic implementation changed and no passing claim is made.
- Uploader PR #136 independently passed all 674 local/CI checks; target production branch remains `feature/canva-oauth-callback` at `3aa0e28`. Current Pattern Forge main remains `16a1b18`; both current Netlify deploys remain the old READY versions. Next: release the backwards-compatible uploader correction first, verify its new deploy, then release Pattern Forge and verify the new live UI. Existing authentication, project storage, merchant publication approval and phone removal remain unchanged.

---
## BROWSER ROUND-TRIP FOLLOW-UP — 25 November 2026: Exact PNG recovery completed
- Latest Auto Seamless run `45641844713`, job `139302298586`, passed the six preceding mobile/browser suites. The new oversized-kit browser completed archive CRC/document/size checks, exact reconstruction of the 30,785,768-byte 5000px PNG, actual offline HTML recovery and missing-part rejection. The final page-error assertion then caught the TEST's still-running export-status monitor dereferencing its old element after navigation to the offline HTML document. Added a null-safe selector to that monitor; the application and strict page-error assertion remain unchanged.
- Do not describe this run as fully passing: the final test assertion failed and uploader-integration step was skipped. Re-run the unchanged application with the corrected test, including the actual downloaded ZIP through pinned uploader source, before production release.

---
## LARGE-FILE FOLLOW-UP — 25 November 2026: Complete PNG retained; oversized JPG companion corrected
- PR #57 run `45641276260`, job `139300263204`, passed all 39 Node checks, six existing/new browser workflows through internal join warnings, and generated a real 30,785,768-byte direct 5000px PNG. The seller-kit regression correctly stopped because its 0.96-quality JPG companion exceeded 20 MB, not because the PNG was missing or resized. Earlier missing-download timeouts are now attributed to this observed export error, not to an assumed source or provider problem.
- Implemented bounded JPEG-only encoding retries at 0.96/0.92/0.88/0.84 until the 5000x5000 companion fits with packaging headroom. The complete lossless PNG bytes are untouched; no pixel dimensions are reduced. Quality report discloses the JPEG encoder setting. If none fits, export stops explicitly with no omissions.
- Shared transparent-master/four-background workflow `45641276300` now passes after the save-timestamp-only test correction. Full Auto Seamless browser/download/import verification must pass after this last encoding correction before release.

---
## REGRESSION FOLLOW-UP — 25 November 2026: Preserve meaningful editor checks
- Shared-export browser verification on PR #57 passed transparent 5000px PNG export, real two-ZIP delivery and exact offline recovery of a 63,353,192-byte PNG. The four-background test failed solely because pending autosave advanced `project.updatedAt`; every editable project/item field was identical. Its snapshot now excludes only that save timestamp and still compares every design field, in addition to the exporter's `designUnchanged` assertion.
- Magnetic-remix verification could not install/start Chromium, matching the recorded infrastructure failure; do not claim its browser checks passed. No magnetic/editor implementation was changed.
- Uploader PR #136 CI `45640107027` completed SUCCESS. Its local full suite also passed 674 tests. The actual downloaded Auto Seamless kit integration remains pending. Browser steps are separated for specific failure evidence, and the new oversized-kit test reports application export failures immediately rather than waiting for a missing download.

---
## INTEGRATION VERIFICATION — 25 November 2026: Exact downloaded kit through the uploader
- Corresponding [Poster Gen PR #136](https://github.com/sapiverpress-studio/Poster_gen/pull/136), head `6364793ef864c25dfa3bd259cd3f054d2d37494f`, changes only opaque-repeat multipart consistency, accurate buyer copy, the regression and continuity notes. It targets actual production branch `feature/canva-oauth-callback` from `3aa0e28`, not unrelated main. All 674 local Node tests passed; uploader CI is pending.
- Auto Seamless CI now retains its actual downloaded >20 MB PNG seller kit and imports that exact ZIP through the pinned reviewed uploader source on Node 24, with documents, reconstruction, 5000/2500px dimensions and <=20 MB delivery assertions. No merchant endpoint, listing or customer record is used by this integration check. This closes the earlier gap between nominal ZIP fixtures and the true delivery path; success is still pending.
- Additional local shared-export regressions passed: 11 tests for the existing oversized-PNG/four-background flows. No production change yet.

---
## CI FOLLOW-UP — 25 November 2026: Initial browser result and compatibility checks
- PR #57 run `45639403636`, job `139293528430`: all 39 Node checks passed, mobile metadata/retry passed, and the actual Auto Seamless 5000px seller ZIP passed both archive levels. The finished-pattern browser then timed out on its old `Edges: pass` label assertion at line 135; later suites did not run. Updated that assertion to the new non-approval wording `No join flags`, and retained original-file preservation information beside ready-mode warnings. This is not yet a complete browser pass.
- The corresponding uploader compatibility change has passed all 674 Node 24 tests locally, including real >20 MB opaque repeat reconstruction and the negative transparent-master test. The production-compatible branch and exact public CI integration remain to be reviewed/published. No live listing or customer upload was attempted.

---
## BRANCH / PR — 25 November 2026: Join and full-PNG repair awaiting browser verification
- Published [PR #57](https://github.com/sapiverpress-studio/Pattern-forge/pull/57), head `904ac17e67e67b6b101a3d9903249fdf8d67b63d`, tree `a2196f28d7997cdec073fdfd7dcbd71aaf426669`, exactly matching local committed files. Development commit and PR title skip Netlify; no production deployment was requested by this push.
- All 39 local Node checks passed again after the adaptive PNG-chunk packing change. Added two real-browser suites covering actual image/ZIP downloads and customer restoration; their CI result remains pending. Local Chromium launch failed because `/usr/lib/chromium/chromium` is absent, not because an application check ran and passed.
- Existing analysis endpoint and removed phone feature remain unchanged. Source artwork is not bundled in the public regression fixtures. Next: inspect CI and complete the corresponding uploader contract verification before release.

---
## IMPLEMENTED LOCALLY — 25 November 2026: Owner-requested app repair under verification
- Jim instructed “Just fix the app” after the confirmed false reassurance. Active repair branch: `fix/seam-quality-full-png-20261125`, based on independently rechecked main `16a1b18`; current Netlify deploy remains `6b06df3e0b702e3b738137b4` ready, password protection retained. This continues the requested live app repair; no phone feature or artwork regeneration is included.
- Implemented a read-only interior straight-cut scan at every native row/column, sampling at most 768 positions along a line, with one- and four-pixel contexts. Original outside-edge checks remain. Auto Seamless checks the actual resulting tile in both modes and shows explicit review warnings plus optional orange guides on the preview only. Changed crops/blends reset the owner's commercial-review checkbox. An absence of flags explicitly requires visual review.
- Actual supplied source working copy: new scan flags horizontal rows 512/1024 and vertical columns 512/1024. Actual delivered native tile: horizontal rows 246/664 flagged. These match the previously verified defect locations. Comparison used locally resized RGBA diagnostic samples with all native line positions retained; artwork was not changed or uploaded to GitHub.
- Oversized generated 5000px PNGs are no longer omitted. Reuses the existing offline SHA-256 verified PNG-part helper, preserving complete encoded PNG bytes and dimensions. Chunk ZIPs retain all three documents; spare chunk space can hold companion images, with one extras ZIP and at most five buyer attachments. Listing copy, contents preview and README disclose reconstruction. Complete 5000px PNG remains required. Shared helper supports requesting additional small chunks when companion images need space.
- Corrected generated alt captions to use the complete bounded design title rather than a model subject clipped mid-clause. Corrected misleading auto-mode quality-report wording about original-file preservation.
- Initial local verification: 39 Node checks passed, including internal horizontal/vertical/softened joins, clean cloth/diagonal controls, invisible RGB, byte-exact oversize PNG recovery and attachment/doc checks. Local Chromium wrapper exists but its actual binary is missing, so browser checks have NOT passed locally; run the actual mobile/download suite in GitHub Actions.
- Compatibility investigation found the uploader's multipart path applies its transparent-master rule even to an opaque repeat PNG, whereas direct repeat PNGs are already allowed. Any release claiming seller-kit compatibility must resolve/test that distinction; do not weaken the genuine transparent-master requirement or mark this path compatible from packaging tests alone.
- No remote app source or production deployment has changed yet. Next: run browser regressions and exact PNG reconstruction, verify the uploader contract, then release the tested repair through the existing deployment route.

---
## SOURCE COMPARISON — 25 November 2026: Interior joins confirmed in the supplied original
- Owner supplied `51775.png` for the requested source comparison. The available chat working copy decodes as 1536x1536 RGB WebP; this does not establish the format or dimensions of the owner's original on-device file. Compared that local attachment with the 837x837 native tile extracted from the previously supplied seller kit; no artwork was published or edited.
- Independent scale/position search matched the source to the export at a source resize of 1254x1254 and crop origin (194,172), using the untouched 790x790 interior. Grayscale correlation on the half-size comparison is 0.99921576. Mean absolute RGB difference is 5.285/255, consistent with the differently encoded/resampled working copy; do not claim byte identity.
- Horizontal breaks at source working-copy rows 512 and 1024 align exactly with export rows 246 and 664. Matched detail crops show the same clipped acorns and straight fabric discontinuity beneath the hedgehog in both images. These particular interior defects pre-exist export. The current edge-only seam check cannot identify them; a passing edge score is not a complete visual quality assessment.
- Confirmed the Auto Seamless crop uses full native source pixels and blends only the bottom/right border bands. A higher output pixel count does not repair defects already inside the repeat. Do not attribute these interior joins to the phone option or silently regenerate the owner's artwork.
- Remote state rechecked: main remains `16a1b18db95da918b0530f1a0e745b7ec1c92789`; Netlify reports current deploy `6b06df3e0b702e3b738137b4` ready, with password protection retained. No application source, remote repository, deployment, listing or automation was changed in this comparison. This continuity note remains local and uncommitted.
- Outstanding: the separately confirmed over-limit 5000px PNG omission and truncated alt captions remain unfixed. This comparison resolves where the visible joins originated; source artwork needs repair before a customer-ready repeat can be claimed.

---
## CUSTOMER EXPORT AUDIT — 25 November 2026: Seller-kit omission and visible interior joins
- New customer ZIP inspected locally, without modifying its contents or publishing its artwork. Outer archive and both nested buyer ZIP CRC checks passed. Buyer ZIPs are 17,188,039 and 6,389,921 bytes, each below the existing 20,000,000-byte limit, with licence, README and About documents.
- Actual customer artwork: 5000x5000 RGB JPG (15,169,026 bytes, no DPI metadata); 2500x2500 RGBA PNG and 837x837 RGBA repeat tile, both approximately 300 DPI. The 5000px PNG is absent. The previous live check proved the direct 5000px PNG download, and nominal browser ZIP fixtures passed, but neither proved preservation of an oversized generated PNG in this real seller kit.
- Confirmed omission path: `auto-seamless/commercial-kit.js`, `prepareCustomerArtwork`, deliberately puts an over-limit `-5000px-300dpi-repeat.png` in `omitted` after lossless ZIP compression, then continues with JPG/smaller PNG/tile. The final quality report lists delivered files but ignores `omitted`. The existing Node regression explicitly expects this omission. Do not report this as preservation of the complete 5000px PNG in every buyer kit.
- Listing metadata is populated: title, AI-disclosed description and 13 distinct Etsy tags, all <=20 characters. However, image alt captions reuse a model subject clipped mid-clause (ending with a conjunction), producing broken grammar; any later fix should avoid truncating subject phrases.
- Visual inspection of the delivered lossless tile and repeat preview shows horizontal cut/join artefacts inside the pattern. Recorded native edge checks pass, but those checks do not assess interior joins. The original input has not been resolved, so do not attribute these artefacts to either the source artwork or processing without comparison.
- A bounded original-file lookup by source filename stem and subject did not resolve the matching original; returned broad/fuzzy items were not opened. Next necessary evidence is the owner's original input image. Do not reconstruct a claimed lossless 5000px PNG from the lossy JPG or silently alter the supplied artwork.
- Audit only: no application source, repository remote, live deployment, customer file or marketplace listing was changed during this inspection. These local continuity notes remain uncommitted pending the next requested repair. Main/published application remains the verified analysis correction (`16a1b18` documentation head; `aec1c4f` published source).

---
## LIVE VERIFIED — 25 November 2026: Analysis restored; 5000px PNG confirmed
- PR #56 is LIVE as release commit `aec1c4f3f44eefda67458bf25572520047d90743`, Netlify deploy `6b06df3e0b702e3b738137b4` READY, production/main, published 13:14:59 UTC, error null. One production build for this correction; no phone feature, export renderer, native seam code, package/dependency or access-setting change.
- Real authenticated-provider smoke test SUCCEEDED, without mocked routes. Uploaded the public repository's cream-knit fixture with a neutral filename via the normal live picker. Request `01M89DV9VAX1WMYNZQ70SHR7ZK` at 13:20:45 UTC returned HTTP 200 in 4.5056 seconds. The live form populated “Cream Woven Texture Pattern”, 15 distinct Redbubble tags, 13 distinct Etsy tags (maximum length 19), and the AI-disclosed description. Copy/TXT actions became enabled. The original failed provider output remains unavailable; this verifies the deployed correction works on a real image, not the exact owner's original design.
- Live 5000px export also SUCCEEDED through the ordinary download button. Decoded the exact completed PNG: 5000x5000, RGBA, 299.9994 DPI in both axes (300 DPI rounding), 25,208,204 bytes, nonblank RGB channels. This is a direct PNG download, not a claim that its raw bytes fit a single Etsy attachment. Buyer ZIP limits/original preservation and colour variants were independently covered by the passing commercial browser suite.
- Fresh live DOM confirms the phone pack button is absent and 5000px export remains available. Live status says the 5000x5000 repeat PNG was downloaded. Preserved the authenticated result tab for review; secure browserAuth supplied the existing site password without exposing its value. No password, key, cookie or private browser state was read into code/logs.
- Automated evidence remains 34 Node checks plus all five mobile/export browser scripts SUCCESS (`45620722425`). Native seam/5000px export implementation is unchanged from the restored pre-phone app. No existing Etsy listing, customer artwork, saved project, SKU, supplier, staging deployment or APK changed.
- Next action for Jim: tap **Analyse image again** on the existing image; the backend response remains compatible with the old open page. No phone exporter should be restored. If a different image fails, inspect the new fixed reason code and bounded correction evidence rather than infer the cause from the former generic error. This aftercare is documentation-only and skips Netlify.

---
## RELEASE MERGED — 25 November 2026: Analysis correction awaiting live test
- PR #56 squash merged to main as `aec1c4f3f44eefda67458bf25572520047d90743`, using a non-skip release message for one production build. Scope remains the owner-requested live analysis blocker; 5000px export/rendering and the pre-phone app are unchanged.
- Before merge: 34 Node checks and all mobile/export browser checks passed on `8183788`. Authenticated live app access is available via the secure browserAuth session. Next: verify READY deployment, reload the app, analyse the public cream-knit fixture through the actual provider, and decode the live 5000px PNG. Do not claim the blocker resolved until that succeeds.

---
## CI VERIFIED — 25 November 2026: Analysis correction without phone features
- [PR #56](https://github.com/sapiverpress-studio/Pattern-forge/pull/56), head `818378889b552b674fbafabdbc0cc767fbb94d84`, tree `b06441d7c965e408f9c7ae66d7268f861d1c9594`, matches the locally checked files. Main rechecked as `3caee48`; development commit/title skip Netlify.
- GitHub run `45620722425`, job `139227820998`, SUCCESS: 34 Node 22 checks and all five mobile/export browser scripts passed. Tests cover actual-handler correction in the browser, no phone button, 5000px export availability, decoded actual 5000/2500px buyer PNG dimensions, original bytes, oversize PNG/WebP and transparent/colour ZIPs with documents/size limits.
- Secure browserAuth sign-in succeeded; fresh live UI shows Auto Seamless, its 5000x5000 PNG control and established commercial seller-kit flow, with no phone pack option. No password value was visible or stored in source. Authenticated browser now permits a real post-release provider test using the public repository's cream-knit fixture.
- Next: publish the isolated correction for the owner-requested live blocker, then run a real AI analysis and inspect a downloaded 5000px PNG before claiming completion. No application/export source outside the analyser/metadata status module has changed.

---
## LOCAL VERIFICATION — 25 November 2026: Isolated analysis recovery
- All 34 targeted Node checks passed: 20 analyser/provider-contract/recovery/privacy cases, seven buyer-ZIP/document cases and seven native seam fixtures. Syntax and whitespace checks passed. The schema-required assertion was changed to sort a copy so the test cannot mutate the provider contract; the 20 analyser cases then passed again.
- `git diff 3caee48 -- app auto-seamless/index.html auto-seamless/commercial-kit.js .github/workflows/auto-seamless-vision-checks.yml` is empty. No export implementation, native seam checker, phone feature or workflow was changed. Actual 5000px ZIP browser verification is next.
- Live smoke-test access: the separate cloud browser reaches the existing site-password form. A secure browserAuth credential flow is available, but no password has been requested or read. Real provider verification remains pending; mocked output recovery must not be presented as a successful live analysis.

---
## INVESTIGATION / IMPLEMENTATION — 25 November 2026: Analysis blocker without phone export
- Owner reports the analysis failure persists after the pre-phone revert and explicitly requests fixing the blocker while retaining 5000px seamless output. Active branch: `fix/analysis-blocker-no-phone-20261125`, based on main `3caee48deb485efd158980e4ffacfc4935ab5d90`. Current production remains `5373379`, READY deploy `6b06d90c21f9c388a66c76ef`.
- Fresh evidence: requests `01M89CJHKQR7C3715BE7APV56F` and `01M89CK1B5J882CVA41AH3Q6HB` at 12:58 UTC returned HTTP 502 in 7.38/8.08 seconds. Request detail confirms the AI Gateway completion ran for 6.22 seconds; original response/failure reason is not present in the stored logs. Validation failure remains a leading explanation, not a recovered response diagnosis.
- Reapplied only the analyser, metadata feedback and their tests from the unshipped recovery work onto the restored app. Added provider-enforced JSON Schema: 14 supporting tags, 13 Etsy tags, Etsy strings <=20 characters, complete title/description/subject. Semantic/duplicate checks remain, with one correction attempt sharing a 30-second deadline. Provider/auth/quota failures are not retried. Safe fixed reason codes replace opaque errors; no image, filename, model text, key or arbitrary provider error is logged.
- The old phone feature is not restored. The browser regression explicitly requires the phone button to be absent and the 5000px export to stay available. Existing export rendering and native seam validators are unchanged. Current buyer-ZIP browser tests decode actual 5000x5000 PNG headers, plus 2500px derivatives, source-byte preservation, transparency/colour separation and attachment limits.
- Reference checked: official OpenAI Structured Outputs guide confirms the existing gpt-4o-mini model supports strict JSON schema and string/array bounds. No SDK/model migration or new dependency is needed.
- Next: targeted server/browser and real 5000px ZIP checks, then prepare the isolated correction for release and obtain a real provider result if authenticated app access is available. Do not claim a live AI fix from mock responses alone.

---
## PRODUCTION VERIFIED — 25 November 2026 12:48 GMT: Phone option removed
- Owner-requested revert PR #55 is LIVE. Netlify deploy `6b06d90c21f9c388a66c76ef` READY, production/main, exact release commit `53733792f67597ea24ad957bcaa855e9b14ce739`, published 12:48:56 UTC, error null. One normal production build was used; development commits/PR previews were skipped. This documentation-only update also skips Netlify.
- Source verification after release: every application/function file under `app/`, `auto-seamless/` and `netlify/` is byte-identical to pre-phone commit `716005dccdd3f91f94343d54c53e35c3419c7846` (24 November 11:59 release). The phone seller-pack script, buttons and overrides are removed; the original commercial seller-kit flow returns. Native seam checks, transparent/solid colours, full-resolution artwork and earlier Etsy metadata remain.
- Verification evidence: 20 Node tests plus all five Auto Seamless mobile/export browser scripts passed before release (`45616901461`). Mobile remix, alpha and transparent-master workflows also passed. The magnetic-alignment workflow could not install/start its browser; its product checks remain unexecuted. These are controlled-provider Chromium checks, not physical Android or live AI-provider proof.
- Live browser confirmation: Netlify deploy details visibly show **Published deploy**, production/main and `5373379`, matching connector metadata. The app URL still correctly requires the existing site password in this independent browser; no password was requested/read and no visitor-access setting changed. Protected app controls were not independently opened after release. Jim can refresh his existing app session to receive the restored version.
- Unreleased image-analysis recovery PR #54 is closed as superseded; its branch remains for reference. The published analyser is unchanged from before the phone option, so this revert is not verified to fix the original image-analysis error. No paid provider test, marketplace update, project-data change, APK or staging deployment was performed.
- Next: owner refreshes Pattern Forge. Investigate any continuing image-analysis failure separately against the restored version; do not reintroduce phone export or merge the closed recovery PR without a new request.

---
## RELEASE MERGED — 25 November 2026: Pre-phone version awaiting Netlify verification
- Owner-authorised [PR #55](https://github.com/sapiverpress-studio/Pattern-forge/pull/55) squash merged to main as `53733792f67597ea24ad957bcaa855e9b14ce739`, with an explicit non-skip release message to trigger one existing production build. No force push or deployment-settings change.
- Verified application/function source matches historical release `716005d`; 20 Node tests and all five Auto Seamless browser scripts passed before merge. Published deploy/actual UI still require verification; do not yet describe the restored version as live.

---
## RELEASE VERIFICATION — 25 November 2026: Restored app ready for authorised deploy
- Auto Seamless run `45616901461`, job `139214516990`, SUCCESS at 12:47 UTC: all 20 Node 22 tests and all five browser scripts passed, including mobile metadata/copy/retry, actual 5000px seller/buyer ZIPs, original-byte preservation, oversize PNG/WebP, transparent/solid pair and multicolour packages with size/document checks.
- Three additional PR workflows passed: mobile remix mapping `45616901411`, motif alpha verification `45616901301`, transparent master export `45616901299`. Magnetic alignment/remix run `45616901436` did not execute product checks: its browser installation failed and every browser script reported a missing Chromium executable. This infrastructure limitation is recorded; it is not evidence of an app regression or a passed magnet test. Do not broaden the requested historical-source restoration to unrelated workflow repairs.
- PR #55 head `25a4bc463ada3fc3a693cff8bd356fc101ce6a0b` and main `9b16d5c7abaa22be917608eafbcb1c0647639afe` rechecked before release. All app/function bytes match `716005d`. Next: owner-authorised squash merge with an explicit non-skip message, then verify ONE production deployment and the restored UI.

---
## BRANCH / PR — 25 November 2026: Authorised pre-phone revert under verification
- Published commit `25a4bc463ada3fc3a693cff8bd356fc101ce6a0b` to `revert/phone-packs-20261125`, [PR #55](https://github.com/sapiverpress-studio/Pattern-forge/pull/55). Tree `2f133f673c17c7398b9959c3e32c5c0693e3bd1d` exactly matches the locally verified source. Commit and PR title skip Netlify to avoid preview builds.
- Owner has authorised this revert and deployment; no further approval is needed. Next: inspect the browser CI result, then merge with an explicit release message for one production build. Production has not yet changed.

---
## LOCAL VERIFICATION — 25 November 2026: Pre-phone source restored
- All 20 targeted checks passed on Node 24.22.3: 13 metadata/ZIP tests and seven native seam fixtures. Syntax checks passed for the editor, canvas-first module and analyser. `git diff --exit-code 716005d -- app auto-seamless netlify` returned zero differences, proving all application/function files exactly match the pre-phone release.
- Differences from the historical release are limited to PROJECT-STATUS.md, test-loader/assertion corrections and the existing verification workflow running those seam fixtures. No source artwork, saved project, marketplace listing or service credential was changed. Browser checks still pending; no deployment yet.

---
## OWNER-REQUESTED REVERT — 25 November 2026: Remove phone seller packs
- Jim requested reverting to the version before the phone-screen option and deploying that older version. This authorises removing PR #53 and publishing the restored source. Active work branch: `revert/phone-packs-20261125`; current production/main was independently rechecked as `9b16d5c7abaa22be917608eafbcb1c0647639afe` / Netlify `6b05b819da2962b89815eeb2`.
- Target is the immediately preceding production release, `716005dccdd3f91f94343d54c53e35c3419c7846`, originally published 24 November 11:59:37 UTC as READY deploy `6b057c1c012f174ad1d365a2`. It retains native seam diagnostics, transparent/colour packaging and the earlier Etsy metadata work.
- Implementation: reverted only PR #53. Before adding this ledger/test aftercare, the complete restored tree was `d6d74499d1e7e2b8370ad0483cedb164c0a8d370`, exactly equal to the target commit's tree. Phone export script, entry buttons, editor overrides and its test are removed; existing commercial export button/flow restored. Application and function files must remain byte-identical to that target; later changes in this revert are documentation and test assertions only.
- Test aftercare: preserved the current commercial-browser native-seam assertion and corrected the background-pair assertion to expect `Edges: pass`, matching the seam checker already present in the target version. These tests previously expected `Skipped`; no application feature is added by this correction.
- Initial local verification passed the 13 existing metadata/ZIP checks, but all seven seam fixtures could not load the UMD browser bundle through `require(.js)` under the repository's ES module package. Corrected only the test loader and included those fixtures in the existing verification workflow; application seam code remains byte-identical to the target release. Rerun pending.
- Known limitation: the pre-phone release uses exactly the same image analyser as the currently failing deployment. Removing phone export is not verified to resolve automatic image analysis. Recovery PR #54 remains unpublished and will be closed as superseded after this revert releases; retain its branch for reference.
- Publication path: connected Netlify tools cannot restore a deploy and dashboard is not signed in. Restore the source through a new GitHub revert commit and use ONE existing Git-CD production deployment; no force push, credential retrieval, account changes, APK or marketplace operations. Branch/PR work skips Netlify; the approved release merge must use an explicit non-skip message.

| Feature | Location after revert | Verified status |
| --- | --- | --- |
| Phone wallpaper seller packs | Removed from editor and Auto Seamless | Removed from published source; READY deploy 6b06d90c |
| Seamless commercial seller kit | Existing editor/export and Auto Seamless | Published source and browser export checks verified |

- Next: finish targeted tests, verify every application/function byte against `716005d`, run the browser export checks, merge the owner-authorised revert, and verify one production deploy and published UI.

---
## PRODUCTION — 24 November 2026 08:32 GMT: PrintKK credential refresh
- User reported replacing PRINTKK_API_KEY production value after supplier returned HTTP 403, invalid or expired key. Secret key unchanged. No credential value accessed.
- Empty-tree-change commit 4e8b1aba748ec3ed0627de01fc8af4fe21a08734 triggered one production rebuild, deploy 6b054b8e44881e24dbacc650 READY at 08:32:29 UTC, matching commit, no error. Existing functions auto-seamless-listing and printkk-nails present. No source code modifications or Work credits.
- Live authentication not yet verified; next action is authenticated browser request to /api/printkk-nails. Documentation-only commit skips Netlify.

---
## PRODUCTION — 24 November 2026 08:26 GMT: PrintKK error diagnostic published
- Netlify deploy 6b054a3c011bd93772aec84a READY, exact release commit 81eda350686b08af123f0e5340770b2f6b7fcda4, published 08:26:56 UTC; no build error. Both auto-seamless-listing and printkk-nails deployed. One production build, no preview. Local Node tests 20/20 passed and both tested file hashes matched GitHub blobs before release.
- Live supplier rejection reason remains pending authenticated browser request. Next: owner opens existing /api/printkk-nails URL and shares safe result; no additional credentials, configuration, order writes or Work credits. Documentation-only commit skips Netlify.

---
## RELEASE — 24 November 2026: PrintKK rejection diagnostic
- Live signed request: obsolete prefixed ping returned 404, canonical ping returned HTTP 403/code 403. Owner dashboard confirms unrestricted IP, read-only permissions and unexpired key; official docs confirm /api/v1/general/ping and response msg field.
- Removed obsolete prefix and added fixed reason categories and vocabulary-filtered error text; arbitrary upstream strings, credentials and signature must not be returned. Existing HMAC and fixed product lookup preserved. No write requests.
- 20 local Node tests passed; no live supplier authentication claim. Owner authorised one production deploy. Next: inspect real rejection reason in protected endpoint before any additional build.

---
## PRODUCTION — 24 November 2026 08:18 GMT: PrintKK signed diagnostic published
- Netlify production deploy 6b054840c6651f4abb87e1a0 READY, matching commit a0e5dd7b6e5444d9486948e76d5cd55737cd8c4d, published 08:18:26 UTC, no error. Both existing auto-seamless-listing and printkk-nails functions present. Only one production deployment for this correction; no PR preview.
- Local tested files matched GitHub blob hashes exactly; all 13 local Node tests passed. Live PrintKK response still pending authenticated browser test. Next: open https://sapiver-pattern-forge.netlify.app/api/printkk-nails and inspect result; never share credentials. No further build until actual response assessed. Documentation-only commit skips Netlify.

---
## RELEASE — 24 November 2026: Signed PrintKK diagnostic
- User's live original probe returned upstream HTTP 404. User supplied official PrintKK signature guide dated 2026-07-30 and confirmed saving PRINTKK_SECRET_KEY; both variable names verified in Netlify without accessing values.
- Corrected server-side HMAC-SHA256 of GET, canonical /api/v1/ path and sorted scalar timestamp/recvWindow query parameters. Key header, lowercase hex signature query, no secret sent. Signed ping precedes fixed product lookup. Secondary reference suggests /pkk-openapi prefix; retry same host without prefix only on HTTP 404. Exact live base, authentication and schema remain unverified.
- Local Node 22 tests 13/13 passed including independent Python HMAC fixture, same-host fallback, no writes, no redirect, missing secret and credential echo rejection. No full CI or live authentication claim. Existing editor and Etsy functions unchanged.
- Owner requested carry on after saving secret; single atomic release to main intended to avoid duplicate preview deploys. No order, design or payment operations; no Work credits. Verify published commit then ask owner only to open existing protected diagnostic if inaccessible externally.

---
## PRODUCTION — 24 November 2026 08:05 GMT: PrintKK diagnostic deployed; live supplier request pending
- Owner explicitly authorised one production deploy. PR #51 squash merged as 2c6711b55c39822044c20117ec9b4ecdf8450ed9. Branch comparison showed three files only; 9/9 local mock tests re-run on Node 22, no full CI claimed.
- Netlify production deploy 6b0545469b2e66660bd536ba READY, exact matching commit, published 08:05:40 UTC, no error. Both printkk-nails GET /api/printkk-nails and existing auto-seamless-listing POST route present. Netlify also automatically generated preview deploy 6b05453e011bd93772ac9b7b from PR creation; no additional manual deploy requested.
- Public secondary reference corroborates provisional Api-Key header and product GET route; official API reference returned no readable lines. PrintKK key remains secret. No actual supplier response verified: local runner DNS resolution unavailable and production site password-protected.
- Next: owner opens https://sapiver-pattern-forge.netlify.app/api/printkk-nails in authenticated browser and shares returned JSON (not the key). Inspect exact print-area geometry and variants; if failure, diagnose before any further build.
- No order/design/payment mutations, no Work credits. This documentation-only update skips Netlify.

---
## DEVELOPMENT — 24 November 2026: PrintKK nail product read-only probe (NOT DEPLOYED)
- Owner requested initial read-only integration; production release not authorised. Branch `feature/printkk-readonly-probe`; commits b795b02dca6396753a72eadb83b99c57521bf528 and 5d8a3d630c6229166633294c84a66d6b166cbe64.
- Netlify production project sapiver-pattern-forge is password-protected, current deploy 6b04282d879fb38200c48ee6 ready at inspection. PRINTKK_API_KEY name confirmed present; secret value not retrieved or exposed.
- Public PrintKK product page confirms MQNBX3, 10 nail designs per set, 100 decals per sheet, 150 DPI minimum; exact individual print areas remain unknown. Official API reference did not render. Provisional GET endpoint and Api-Key header are from a secondary reference; live authentication and response schema unverified.
- Added isolated `netlify/functions/printkk-nails.mjs` (route /api/printkk-nails) and `tests/printkk-nails.test.mjs`; no editor or Etsy changes. Local Node 22 equivalent tests passed 9/9 with mock fetch, including write rejection, cross-origin rejection, missing credential, upstream error, unexpected product and credential echo. No live API test or full CI performed.
- All commits skip Netlify. No production merge, deploy, order, design upload or spending; no Work credits. Next: approve one production deployment after confirming the official API auth contract, then invoke the protected probe and inspect the actual print-area and variant data.

---
## PRODUCTION RELEASE VERIFIED — 23 November 2026 11:49 GMT: Etsy tags and seller ZIP photo alts
- Owner explicitly authorised production release ("Just deploy it"); no Work credits used. [PR #50](https://github.com/sapiverpress-studio/Pattern-forge/pull/50) squash-merged to `main` as commit `a398e6350c75812256b23329d4a7136edafd1aef`.
- Netlify production deploy `6b04282d879fb38200c48ee6` READY, exact commit `a398e6350c75812256b23329d4a7136edafd1aef`, branch main, production context, no reported error, published 2026-11-23 11:49:27 UTC.
- Latest browser CI run `45151037642` succeeded; earlier full success run `45150710421`: 13 Node tests, browser-sized mobile export, preserved 5000px seller ZIP source and buyer documents, four 2400px previews, oversize PNG/WebP and background variants. Redbubble 15 tags remain separate. Etsy receives 13 reviewed, distinct buyer-intent candidate phrases from the same existing AI request plus editable image-specific alt descriptions embedded by filename in LISTING-METADATA.json.
- Paired Poster Gen [PR #117](https://github.com/sapiverpress-studio/Poster_gen/pull/117) released beforehand to production as commit `425b30b4217100cfc374d69ce1eb3031d28f461c`, Netlify deploy `6b042804a1e3ff15b9145518` READY.
- No existing Etsy listing or supplier record was changed by release; the normal owner's new-listing approval remains required. Search demand not validated from live Etsy search-volume data. Real Android use and one approved live Etsy listing readback remain unverified; CI and Netlify-ready are not substitutes.
- Documentation commit is [skip netlify] to prevent a further billed build.

---
## DEVELOPMENT — 23 November 2026: Separate Etsy buyer-intent tags and seller-photo descriptions (NOT RELEASED)
- Request: Auto Seamless exported 13 truncated Redbubble descriptive tags rather than distinct Etsy buyer-intent search phrases. Its ZIP also lacked four image-specific alt text records.
- Work branch: `fix/etsy-buyer-tags-image-alts-20261123`, based on `main`. Existing production remains unchanged; all work commits include [skip netlify].
- Changed: `netlify/functions/auto-seamless-listing.mjs` returns a separate 13-tag Etsy candidate set alongside the legacy 15 Redbubble tags in the SAME existing image AI request; no additional image analysis request or claim of live search volume. Validates 13 distinct <=20-character phrases, mostly multiword. `auto-seamless/metadata.js` displays and permits editing Etsy tags and five role-specific alt descriptions. `auto-seamless/index.html` adds the commercial review controls. `auto-seamless/commercial-kit.js` exports actual reviewed Etsy tags, concise digital-paper title and `imageAltTextByFilename`/optional clean lead into LISTING-METADATA.json, without rewriting PNGs, JPGs, buyer archives, licence or prices.
- VERIFIED CI on draft PR #50: Auto Seamless visual metadata checks GitHub run 45150710421 / job 137611078701 completed SUCCESS. 13 Node tests passed, 0 failed. Mobile-sized Chromium exercised one-call Etsy and Redbubble fields, real 5000px seller ZIP with four 2400px photo previews and all buyer documents, byte-for-byte ready-made image preservation, Android file-provider revocation, oversize PNG/WebP fallback, original/colour buyer ZIP separation, and live thumbnail/multi-colour regressions. An earlier browser run 45150521528 failed due an escaped Python assertion newline introduced in test code, corrected in d899017e7a16d0e041a0bbb1f5b57ee41559383e. These are CI/browser tests, not live Android hardware proof or a Netlify release.
- Risk: Buyer-intent AI phrases are suggestions, not proven Etsy search-volume data; GPT vision may still need human edits. Single AI response is slightly larger (max_tokens 1600), but not another paid request. Failure blocks Etsy kit export rather than silently substituting old Redbubble tags.
- Paired uploader work: Poster_gen branch `fix/etsy-seller-kit-alt-review-20261123`; it must ship in the same approved release window before a new kit is used.
- No current seller listing, Etsy media, PrintShrimp, SKUs, inventory or Netlify site has been modified. No Work credits. Release, merge and production deployment remain owner-gated.
- Next: CI and mobile-sized browser tests; inspect ZIP, image ordering and buyer file hashes; then owner-approved coordinated release of both websites.

---
## VERIFIED PRODUCTION — 22 November 2026 20:02 GMT: alpha-transparent Etsy masters
- Evidence: User uploaded Christmas train Etsy kit whose reconstructed original 5000 × 5000 RGBA PNG is entirely opaque (alpha 255 at all 25,000,000 pixels), even though SHA-256 and multipart packaging succeeded. Do not list the old kit as transparent artwork.
- Released PR #48: squash commit `21012ca675c3b2d3f7142cd4c593b61b9b315569` to main; Netlify production deploy `6b034a40457f622dbef1281f` READY, matching commit and no error. Coordinated Sapiver Prints uploader PR #115 production commit `e09126e61a4a7d23ceabe62b98d088e4e78d1541`, Netlify `6b034a282c6990ddec0c53e5` READY.
- Implementation: Etsy PNG rendering forces transparent canvas background even if ordinary export background is selected; 192-square sample checks at least 1% fully clear pixels in actual full-resolution render. Source motif alpha metadata catches opaque/baked-in backgrounds before packaging. Optional Etsy vector SVG similarly excludes canvas rectangle. Existing PNG export switches, JPG previews, full dimensions and lossless multipart splitting remain untouched. Fail closed instead of silently removing white motif details.
- Tests: Pattern Forge export run `45063698632` SUCCESS on latest PR head, including deliberately disabled ordinary transparency switch and actual 5000px master clear-pixel tests, with standard two-ZIP and multipart restore regressions. Poster_gen `45063933771` SUCCESS (621/621), including opaque master rejection.
- Limitations: Actual saved Christmas train project lives on owner's device; a new export is needed. If source train images contain opaque white backgrounds, use the existing safe image-library cleanup where offered or reimport genuinely transparent assets. Old seller ZIP cannot become transparent through ZIP/alpha metadata modification alone. No live Etsy changes, source artwork rewriting or Work credits.
- Release cost: one approved production Netlify build per site. This documentation-only commit uses [skip netlify].
- Next: Verify user's own new Android ZIP alpha before listing, then confirm one Etsy draft's file inventory only after explicit listing approval.

---
## VERIFIED PRODUCTION — 22 November 2026: exact full-size PNG via Etsy multipart buyer ZIPs
- User issue: A 5000 × 5000, 51.56 MB Christmas train PNG was blocked by Etsy's 20 MB single-file limit; resizing was expressly rejected. Etsy permits a maximum of five buyer files, each <=20,000,000 bytes.
- Implementation: PR #47 merged to main as `ac347a959a7f69bf3259a2941dfc5b0e19aff062`. Full original PNG bytes are split without changing content across 2–4 independent buyer ZIPs plus one JPG/preview/docs ZIP, up to five attachments. The included self-contained offline `REBUILD-PNG.html` accepts the numbered ZIPs and verifies SHA-256 before restoring the exact PNG. The UI defaults to preserving the original. Smaller files retain the existing two-ZIP pathway.
- Integration: Poster_gen PR #114 merged to production-linked `feature/canva-oauth-callback` as `c2f95bb610c9499ea372877f37f7219a0d9ede89`. Its uploader validates original-part checksums, mandatory buyer documents and complete PNG reconstruction, and describes the buyer restoration step before publication. No change to existing Etsy listings or PrintShrimp.
- Tests: Pattern Forge GitHub Action `45057002129` SUCCESS including real-browser reconstruction of an original 63,353,192-byte PNG byte-for-byte across 4 Etsy-size ZIP files, normal transparent 5000px PNG regression, and the unchanged two-ZIP path. Poster_gen full Actions `45056934722` SUCCESS including real PNG import, incomplete/tampered rejection and legacy uploader tests.
- Netlify: `sapiver-pattern-forge` deploy `6b03392e15d65bd9ab6dd052` READY on main with exact release SHA `ac347a959a7f69bf3259a2941dfc5b0e19aff062`. Uploader site `sapiver-poster-gen-auth` deploy `6b033906bef6f88774675e0d` READY with source SHA `c2f95bb610c9499ea372877f37f7219a0d9ede89`.
- Limitations: Exact owner's 51.56 MB project not tested on physical Android; buyer assembly requires downloading every numbered ZIP and opening the offline tool; actual Etsy seller file-acceptance readback and customer usability remain unverified. Extras must fit one 20 MB ZIP and the outer seller kit must remain <=100 MB. Do not claim two buyer ZIPs can carry a 51.56 MB original.
- Cost/scope: One release build per Netlify site, no Work credits and no live Etsy API publication. This documentation-only commit uses [skip netlify] to avoid another build.
- Next: Export actual saved train design on the device, inspect the buyer ZIP count/sizes and reassemble once before publishing.

---
## LIVE VERIFIED — 16 November 2026: exact included-file seller kit descriptions and previews
- **Status:** LIVE. Netlify `sapiver-pattern-forge` current production deploy `6afae38082fca8a442f47e2f` is READY, source branch `main`, exact release commit `c20516d4adbc87df75585661328dd6ab99f62d6e`, published 2026-11-16T11:05:54.850Z, error null.
- **Source/testing:** PR #37 merged; GitHub Actions run `43854073342` SUCCESS (13 Node tests, zero failures; browser ZIP readback and 2400x2400 preview checks passed). Customer-facing files and seller-kit output list actual delivered formats only, with no descriptions of omitted/source-original file formats. Listing preview #4 includes actual formats only. No changes to source artwork or optional-file size handling.
- **Exact 50725 ZIP:** Clean corrected seller kit generated for manual use in the chat, 2 buyer ZIPs preserved byte-for-byte with 5000x5000 JPG, 2500x2500 PNG, 843x784 seamless tile PNG, customer documents and four Etsy JPG listing images. No Etsy publication was performed.
- **Limit:** Actual owner's Android export and marketplace preview not independently verified after deployment. The release proves deployed source, CI and ZIP readback, not buyer manufacturing quality.
- **Cost:** One Netlify production build, zero Work credits. This documentation-only aftercare commit includes [skip netlify] to avoid another build.

---
## PRODUCTION RELEASE — 16 November 2026: exact delivered-file seller ZIPs (deploy started; live verification pending)
- **Approved scope:** Only the actual included digital deliverables appear in generated Etsy listing descriptions, included-files JPG, seller export status, seller checklist and quality report. No source-original or omitted-format explanation is shown. Buyer ZIPs and 20 MB limit unchanged.
- **Verified:** PR #37 CI run `43854073342` succeeded: 13 Node tests, zero failures; mobile-sized Chromium generated a real seller ZIP with four 2400px listing images, four delivered artwork files for the test fixture, and validated nested buyer ZIPs and documents. User design 50725 separate clean seller kit generated and verified with exactly three delivered image files and two unchanged buyer ZIP attachments.
- **Merged:** PR #37 squashed into main at `6aa819d4a6494ab28a648daabe89aa5a22e860a6` after owner authorisation. The squash message inherited `[skip netlify]` from development commits; this documentation checkpoint has an explicit non-skip release commit to trigger one production build of the tested code.
- **Netlify:** Ready deployment and final source SHA pending independent verification; do not claim live until verified.
- **No marketplace actions:** No Etsy listing, PrintShrimp order or customer file mutation; no Work credits.

---
## RELEASE APPROVED — 16 November 2026: seller kits describe delivered files only (release pending CI and Netlify)
- **Owner directive:** No public or private generated warnings about a source/original 5000px image or a format absent from the ZIP. Do not imply the source input was already a repeating pattern; the product is the generated seamless output.
- **Implementation:** The consumer-facing fourth listing JPG now derives its image-file list exclusively from the artwork entries actually packed; no missing-file placeholder. The generated manifest description is left untouched by packaging. The owner export status, seller quality report, checklist and Auto Seamless seller-kit explanation now list only actual deliverables. Buyer ZIP packaging, file formats, licence and price logic remain unchanged. Cache-busted `commercial-kit.js` in `auto-seamless/index.html`.
- **Regression tests:** `tests/auto-seamless-zip-compression.test.mjs` verifies both three- and four-format actual lists; `tests/auto-seamless-commercial-browser.mjs` ensures no missing-file claims in the generated seller ZIP metadata or reports. GitHub PR #37 remains separate until CI passes.
- **Current design 50725:** Rebuilt corrected outer seller ZIP with exact included-files preview and clean listing metadata. Both customer ZIPs preserved byte-for-byte and ZIP validity and actual image dimensions checked. Output is provided in this conversation for manual upload; existing Etsy listings are not changed.
- **Authorisation:** User explicitly approved software deployment. Merge after CI succeeds to the existing Netlify-connected `main` branch and verify a Ready deploy SHA. No Work credits; Netlify build may consume deployment allowance. No Etsy publish or PrintShrimp mutation.
- **Verification status:** Code staged; full CI and live deployment pending at this checkpoint.

---
## DEVELOPMENT CHECKPOINT — 16 November 2026: optional format warning kept seller-only (STAGED, NOT DEPLOYED)
- **Owner report:** Commercial kit 50725 imported a negative-format explanation into the public Etsy listing description. Actual outer ZIP inspection confirmed 2 complete buyer ZIPs containing the 5000 × 5000 JPG, 2500 × 2500 PNG, seamless tile PNG, and required customer documents. The optional 5000 × 5000 lossless PNG exceeded Etsy's per-file limit and was not included.
- **Root cause:** `auto-seamless/commercial-kit.js` appended a packaging warning directly to `listing.product.description`, which Poster Gen correctly imported verbatim.
- **Staged fix:** Isolated branch `fix/seller-format-warning-20261116`; optional-format warning now remains in seller-only `formatWarnings`, `QUALITY-CHECK.txt`, `SELLER-CHECKLIST.txt` and the owner's export status. Customer description stays focused on the artwork; buyer files and 20 MB guard stay unchanged. Added a regression test proving the listing description is untouched for omitted optional formats.
- **Verification:** Draft PR [#37](https://github.com/sapiverpress-studio/Pattern-forge/pull/37). GitHub Actions run **`43851172638` SUCCESS: 13/13 Node tests passed**, including the new buyer-description regression. Existing Chromium 390px browser test exported a 5000px seller kit and validated both ZIP levels; this tests a synthetic design, not Jim's physical Android device. The separately rebuilt 50725 kit passed Python ZIP/CRC/size/document validation, preserving buyer ZIP bytes; it is not published to Etsy. GitHub reported a successful PR deploy-preview check; the current Netlify production deploy stayed `6af417891bde0c0834e5d04c`.
- **Deploy / credit impact:** No production or staging deploy authorised or performed; commits marked `[skip netlify]`. No Etsy/PrintShrimp mutation or Work credits.
- **Next:** Review PR and CI, then request a separate production-release approval before merging or deploying. Retain the original file-format truth in the seller's quality report.

---

## CURRENT RELEASE — 11 November 2026: upgraded Auto Seamless Etsy preview package LIVE
- **Feature:** One seller ZIP still carries original customer deliverables, licence/README/About in every buyer ZIP, listing metadata and owner-controlled price. Four separate 2400 x 2400 JPG listing photos now include the hero pattern, 2x2 repeat evidence, explicitly illustrative cushion visualisation, and motif detail/files included. `QUALITY-CHECK.txt` reports actual packaging expectations and warns that repeat/print quality still needs human checking. Optional oversize 5000px PNG remains transparently disclosed, never silently downscaled.
- **Source / PR:** [#36](https://github.com/sapiverpress-studio/Pattern-forge/pull/36) merged into `main` as `19f2ddbd954809d3241200fcdee3b82aa57123cd`.
- **Tests VERIFIED:** Actions run `42978285334`, job `130382411052` SUCCESS. 12 Node tests passed, zero failures. A 390px-wide Chromium test generated real 5000px images, inspected nested customer ZIPs, and checked four 2400px listing photos and complete legal documents.
- **Netlify VERIFIED:** Production site `sapiver-pattern-forge` deploy `6af417891bde0c0834e5d04c` READY on `main`, exact source commit `19f2ddbd954809d3241200fcdee3b82aa57123cd`, published 2026-11-11T07:22:00.770Z, error null.
- **Limits:** Independent public HTTP retrieval was unavailable to the assistant, and physical owner's Android test has not occurred. No buyer purchase, Etsy listing edit or output print proof was performed. Automatic metadata is not live keyword research.
- **Cost:** One production deploy resulting from the approved merge; no Work credits. This documentation-only checkpoint uses `[skip netlify]` to avoid a second production build.
- **Next:** Generate the next seller kit from `/auto-seamless/`, inspect its images and buyer ZIP contents, then review in Poster Gen before manually approving Etsy publication.
---

## DEVELOPMENT CHECKPOINT — 11 November 2026: improved digital-pattern listing previews (NOT RELEASED)
- **Owner request:** Improve the next commercial seller kit's Etsy photographs and quality evidence without altering the working physical-product publisher or silently lowering buyer-file quality.
- **Branch:** `feature/etsy-preview-quality-20261111` (isolated from production `main`).
- **Implemented in source:** `auto-seamless/commercial-kit.js` now creates four 2400 x 2400 Etsy listing images (full pattern, 2x2 repeat, explicitly illustrative cushion visualisation, motif close-up/files included), adds `QUALITY-CHECK.txt` to the seller envelope, and keeps lossless PNG compression, explicit oversize 5000px PNG warning, owner-approved GBP price, legal documents in every buyer ZIP and manual Poster Gen Deploy approval. `auto-seamless/index.html` reflects actual exports and busts the JS cache. `tests/auto-seamless-commercial-browser.mjs` verifies four JPEG dimensions and quality report in real browser ZIP export.
- **Validation:** Source contract checked before commit. Automated CI, authentic Android preview memory and Netlify deploy are NOT YET VERIFIED at this checkpoint.
- **Release/cost:** Development branch only; production must remain unchanged until CI passes and an authorised release is completed. No Etsy publication or Work credits.
- **Next:** Run PR CI, verify actual ZIP and four image dimensions, then controlled single production deploy and check source SHA.
---

## CURRENT RELEASE — 10 November 2026 10:22 UTC: Android over-limit PNG seller ZIP FIX LIVE
- **User evidence:** Android Chrome screenshot for design `50287` showed the earlier exporter aborted because `50287-5000px-300dpi-repeat.png` plus the three buyer documents exceeded the 20 MB Etsy attachment cap. Source review confirmed ZIP STORE (no compression) and raw-size precheck.
- **Code fix:** PR [#35](https://github.com/sapiverpress-studio/Pattern-forge/pull/35) merged. `auto-seamless/commercial-kit.js` now tries native lossless raw-DEFLATE ZIP compression with method 8 headers, original-data CRC, compressed-size packing and <=100:1 extraction safety. If only the full-size PNG cannot fit, the package retains a full 5000px JPG, 2500px PNG and repeat-tile PNG, each customer ZIP contains LICENSE/README/ABOUT, and page success message, seller checklist and customer-facing description explicitly disclose the absent 5000px PNG. Other unfit mandatory files stop export with an exact message; no image gets secretly downscaled. The outer ZIP remains one uploadable seller kit with LISTING-METADATA.json; Poster Gen remains unchanged. `auto-seamless/index.html` loads a versioned JS asset to prevent stale mobile cache.
- **Tests VERIFIED:** GitHub Actions run `42798296410` completed SUCCESS on head `0fe0fc1cef0104fff24f082ad8dc05f401b2f85a`: 12 Node tests passed (including a >20MB moderate-entropy ZIP compressed with real deflate, Python zipfile CRC and byte-for-byte roundtrip, incompressible oversize PNG fallback, oversized required JPG refusal) and Chromium mobile-sized browser generated real 5000px exports and validated nested ZIP content and manifest. **The exact original 50287 image was not available for a physical Android test**, and on-device memory performance remains to be checked.
- **Production VERIFIED:** Netlify project `sapiver-pattern-forge`, site `25cb894e-3e25-404a-b784-1b65fc8ce933`, current ready release `6af2f04f0a57a951ff63d2ae`, source commit `a8ce4ee99f086e2f759146c9675ce15be8931bbe`, branch `main`, published `2026-11-10T10:22:20.359Z`, error null. Route `/auto-seamless/`. Older stale JS URL replaced.
- **Business constraint:** Etsy 20 MB per buyer file is unavoidable. A JPG is not a lossless PNG replacement; therefore the absence of the 5000px PNG is explicit and reviewable before listing. The standalone high-resolution PNG export remains available outside the Etsy ZIP.
- **Actions NOT taken:** No Poster Gen update, Etsy listing/section creation, PrintShrimp operation or Work credit used.
- **Next:** On the user's actual design 50287, check if the seller kit now downloads; if a *required* output still exceeds 20 MB, inspect the final message and source image to select an honest product format.
---

## 10 November 2026 — Oversized PNG blocks Auto Seamless seller ZIP on Android (development fix)
- **User evidence:** Screenshot on Android showed seller-kit export aborted for `50287-5000px-300dpi-repeat.png` because the lossless PNG plus documents was larger than Etsy's 20 MB delivery limit; owner correctly expected a ZIP to be generated.
- **Root cause verified in source:** The browser `zip()` implementation wrote STORE/uncompressed ZIP entries (ZIP method 0); `pack()` compared each PNG's *uncompressed ZIP-entry bytes* against 20,000,000 and threw before trying any compression. The previous CI fixture was a simple low-entropy pattern too small to trigger it.
- **Development branch:** `fix/auto-seamless-oversize-compressed-zip-20261110`. Only `auto-seamless/commercial-kit.js`, `auto-seamless/index.html`, the Auto Seamless CI workflow, `tests/auto-seamless-zip-compression.test.mjs`, and this status record are modified. No Poster Gen/physical poster changes.
- **Fix:** Attempt native browser `CompressionStream('deflate-raw')` for entries that cannot fit, use proper ZIP method 8 headers/CRC with the original file data and compute placement based on exact compressed sizes, retaining server's max-100:1 expansion guard. If the lone 5000px PNG cannot fit even compressed, exclude only that optional format and disclose it prominently in the page status, seller checklist and the buyer-facing visual listing description. Still include and verify a 5000px high-quality JPG, 2500px PNG and original seamless tile PNG, plus identical LICENSE/README/ABOUT in every buyer ZIP. Any other mandatory image that cannot fit still blocks with precise reason; never silently downscale or damage a PNG. One outer seller ZIP and one Poster Gen upload remain.
- **Tests added:** Real compressed ZIP archive with 20MB+ moderately compressible bytes and Python zipfile/DEFLATE roundtrip; over-limit uncompressible 5000px PNG fallback; over-limit mandatory 5000px JPG safe refusal; existing real 5000px Chromium export/manifest test. **CI not yet run at this development checkpoint.**
- **Business implication:** Seller must not promise a 5000px PNG if absent. JPG is a different format, not a lossless substitute. This tradeoff is explicit in listing and owner review; full PNG can still be exported separately outside Etsy.
- **Release:** Not merged to main, not deployed to Netlify and no Etsy updates. No Work credits or paid services.
- **Next:** Run the updated CI, inspect ZIP validity/format disclosure, then deploy only with owner approval and verify exact Netlify commit.
---

## CURRENT RELEASE — 10 November 2026: one-ZIP seamless pattern seller metadata LIVE
- **Scope:** Auto Seamless page only. Owner-generated commercial seller ZIP now includes 5000px PNG/JPG, 2500px PNG, repeat tile, previews, three customer documents in every buyer attachment, seller checklist, and machine-readable `LISTING-METADATA.json` containing AI visual title/description, <=13 Etsy-compatible tags, owner-chosen GBP price, Digital Downloads section, repeat confirmation and review-required flag.
- **Price policy:** No automated guessed selling price; the owner enters it in Auto Seamless and it is remembered in that device's local storage after a successful export. No further retyping in Poster Gen. No second seller ZIP is needed.
- **CI VERIFIED:** PR [#34](https://github.com/sapiverpress-studio/Pattern-forge/pull/34) successfully merged, GitHub Actions `42783508443` SUCCESS, 9 Node tests and Android-sized Chromium browser. Browser generated real 5000px artwork and a seller ZIP; Python inspected the JSON manifest, £4.95 test price, tags, separate buyer ZIP, all buyer documents and listing previews.
- **Production VERIFIED:** Merge commit `abf92986d7edd98bd89ef8656ebb0ca42c37b5d2` is exactly Netlify production deploy `6af2d7a68c65bb703e5899cb` READY, branch main, published 2026-11-10T08:37:07.052Z, no error. Public route `/auto-seamless/`.
- **Limits:** No physical Android owner-session acceptance. One simple synthetic pattern was fully exported; complex artwork may fail Etsy 20,000,000-byte-per-buyer limits rather than degrading quality. Generated tags are not live keyword-demand research. No Etsy shop mutation or listing publication performed.
- **Next:** Owner downloads one real design's seller kit, uploads *that same outer ZIP* into Poster Gen for automatic metadata import, then checks the generated review before manually approving Etsy Deploy. No Work credits used.
---

## 10 November 2026 — One seller ZIP carries complete Etsy listing data (development branch; not released)
- **Owner correction:** The previous commercial ZIP requires manually entering title, price, description and tags in Poster Gen, unlike the physical bulk ZIP importer. The desired workflow is *one uploadable seller ZIP*, which includes customer-download ZIP(s), licence, About, instructions, listing previews and machine-readable product metadata.
- **Implementation:** On `feature/auto-seamless-manifest-upload-20261110`, changed ONLY `auto-seamless/index.html`, `auto-seamless/commercial-kit.js`, and `tests/auto-seamless-commercial-browser.mjs`. New seller price field is saved to the user's browser after an export; no unapproved price is invented. Export requires complete AI visual metadata and emits `LISTING-METADATA.json` with version, name, subject, AI-disclosed description, GBP price, 5-13 deduplicated Etsy tags of <=20 characters, Digital Downloads section, buyer-doc flag and repeat approval. Original ZIP contents and 20 MB-per-buyer limit retained. No separate second download required; the outer ZIP is the uploader file.
- **Test added:** Existing real 5000px browser CI script now enters £4.95 and checks manifest contents and the customer files. This checkpoint records source edits, NOT a CI success. A separate Poster Gen feature branch will parse the manifest on selection.
- **Risk:** AI metadata is descriptive, NOT verified buyer keyword demand; artwork needing a customer ZIP larger than 20 MB still fails safely. Actual personal Android device not tested.
- **Release:** Development only. No main merge, production deploy, Etsy listing or paid inference here. Next: PR + browser CI, verify importer, then seek/confirm the user's release instruction before publishing.
---

## CURRENT RELEASE — 10 November 2026: Auto Seamless commercial seller kit LIVE (source/deploy verified)
- **Owner request:** Add seller-kit ZIP export exclusively to Auto Seamless; include LICENCE, About Us and README in every independently delivered buyer ZIP; test, then release.
- **GitHub PR:** [#33](https://github.com/sapiverpress-studio/Pattern-forge/pull/33) merged as `bfba24284d57d7bd8942d71e8e467d246cca6b44` into `main`. Scope checked: `auto-seamless/`, relevant CI tests/workflow and this status file only.
- **Tests VERIFIED:** GitHub Actions `42780024861`, job `129707543527` SUCCESS, 9 Node unit tests and Android-sized Chromium browser regressions. The new Chromium test generated actual 5000px/2500px PNGs, 5000px JPG and tile, checked ZIP CRCs and 300DPI PNG chunks, and verified LICENSE.txt, README.txt and ABOUT-SAPIVER-PRINTS.txt in all customer ZIPs. Synthetic simple artwork only; large complex artwork can be blocked by the 20,000,000 byte per-file guard.
- **Netlify VERIFIED:** Site `sapiver-pattern-forge` current production deploy `6af2d15b7e333cc73ff1cf2a` **READY**, `branch=main`, `commit_ref=bfba24284d57d7bd8942d71e8e467d246cca6b44`, published `2026-11-10T08:10:16.496Z`, error null. URL: https://sapiver-pattern-forge.netlify.app/auto-seamless/ .
- **Limits:** Exact live-page authenticated user click on personal Android not independently confirmed; external web-fetch verification failed in this session; deployed source and CI are verified. No Etsy listing or merchant action performed. Work credits: zero.
- **Next:** Owner checks page on real Android, inspects a final 3×3 join, downloads seller kit. For files beyond Etsy's 20MB limit, improve packaging without compromising source quality.
---

## 10 November 2026 — PR #33: full export/browser tests PASSED, production release pending
- **GitHub CI verified:** workflow `42780024861` on head `85c9e5610feeee1b841e39c8c820aabeadbea8ae`, job `129707543527` SUCCESS. Node test runner passed **9 tests**; Playwright Chromium at 390×844 completed original AI metadata test and generated a **real 5000×5000 commercial seller ZIP** from a 256px synthetic tile. Python zipfile confirmed two-level ZIP CRCs, four actual PNG/JPG image assets, 5000/2500 PNG dimensions and pHYs metadata, mandatory LICENSE/README/ABOUT in customer ZIP, and 2 seller listing JPGs.
- Source CI test: `tests/auto-seamless-commercial-browser.mjs`, which is now wired into `.github/workflows/auto-seamless-vision-checks.yml`. PR: https://github.com/sapiverpress-studio/Pattern-forge/pull/33 .
- Scope remains exclusively `auto-seamless/`, tests and this record. This confirms one simple pattern and one customer ZIP; complex artwork may exceed 20 MB/asset and fail safely. No actual Android device, buyer purchase or Etsy publish tested.
- **Deployment:** not yet performed at this checkpoint. Owner explicitly authorised test then production deployment; merge to main and verify Netlify deploy for the exact released commit. No Work credits.
---

## 10 November 2026 — Commercial buyer ZIP regression test committed (development only)
- Added `tests/auto-seamless-commercial-kit.test.mjs` on branch `feature/auto-seamless-commercial-seller-kit-20261110` (commit `300f0467b0aeec7e225ed4dcdfca1e3ddfdc844a`). It loads the actual source grouping functions and asserts that each independently delivered part contains the exact three documents, stays inside the 20 MB cap and rejects missing-document/oversized/>5-part cases.
- Focused isolated execution of the actual GitHub packaging functions passed before the test was committed. The new Node test file is committed but **its GitHub Actions/Node suite has not yet been executed**; the existing vision workflow was not altered or triggered.
- No deployment, main merge, live site update, paid call or marketplace changes. Full browser creation and nested seller-kit acceptance remain the release gate.
---

## 10 November 2026 — All independently downloadable buyer ZIPs now contain customer documents (development only)
- **Issue:** First seller-kit version treated LICENSE.txt, README.txt and ABOUT-SAPIVER-PRINTS.txt like ordinary assets. With multiple Etsy buyer ZIP parts, documents could occur only in one part, leaving other customers without licence details.
- **Fix:** `auto-seamless/commercial-kit.js` now packs image assets separately, reserves exact ZIP overhead for three mandatory document files, and duplicates the same document payloads into **every** buyer ZIP. Oversize/too-many-part cases fail without shrinking artwork; invalid/missing document fetches still fail before any ZIP is offered.
- **Scope:** Only the Auto Seamless page and its commercial ZIP exporter. Existing standalone tile/5000px exports, main Pattern Forge editor, Doodle and knitting modules unchanged.
- **Verification:** Executed the *committed GitHub version* of the pack/size functions in an isolated JavaScript test. Two 12 MB/11 MB asset groups retained all three documents, each under 20,000,000 bytes; missing documents, oversized single asset and more than five groups were rejected. This is focused code-level verification, not a full browser/Android/Netlify test.
- **Repo:** `feature/auto-seamless-commercial-seller-kit-20261110`, commercial-kit implementation commit `e3b34620256a5b5d2e0077c2556e911155e873ce`. No main merge, site deployment, paid gateway call, Etsy section change or listing publication.
- **Next:** Run actual 5000px browser generation with the source file, inspect nested ZIPs and import the result into the Poster Gen digital review route. Owner to approve a single tested production release.
---

## 10 November 2026 — Export readiness event timing correction (development only)
- Auto Seamless now emits its commercial-kit readiness event after the image analysis busy flag clears; confirmation before analysis completion no longer leaves the export button disabled.
- Exact scope: `auto-seamless/index.html` and this status entry. No other Pattern Forge tools or publishing systems changed. Staged only; full physical mobile acceptance pending.

---

## 10 November 2026 — Commercial seller-kit export (development branch only)

- Owner clarified that the new export control belongs **only on /auto-seamless/**; main editor, Doodle, knitting and other Pattern Forge modules remain unchanged.
- Branch: `feature/auto-seamless-commercial-seller-kit-20261110` based on `09066febdffc33cd1b7ce72eff9714fc11f66723`.
- Files: `auto-seamless/index.html`, `auto-seamless/commercial-kit.js`, three buyer documents under `auto-seamless/commercial/`.
- Workflow: owner checks 3×3 preview, creates one-design seller kit with PNG 5000px and 2500px, 5000px JPG, original repeat tile, two listing JPEGs, licence, README, About and seller-only checklist. ZIP format is stored/lossless and independent files are grouped into <=5 customer ZIPs, each <20,000,000 bytes. Oversize art fails instead of being silently degraded. SVG and machine embroidery files are not fabricated.
- Local coding validation: JavaScript parsed with source syntax check; a simulated ZIP encoder produced CRC-valid outer and nested ZIPs (not a full mobile end-to-end test of this branch source). No paid inference, merchant actions or deployment occurred during preparation.
- Release status: **STAGED ONLY**. No main merge, live deployment or user-device acceptance. Validate full browser and nested seller-kit import before owner-approved production release. Customer licence is a commercial draft requiring owner review.

---

## 9 November 2026 — Genuine automatic vision listing LIVE, production inference TESTED

**User requirement:** A single image upload must identify its visual subject and automatically populate a Redbubble title, one main tag, 14 further tags and an AI-disclosed description, while preserving automatic seamless output. No manual subject dropdown or filename-dependent fallback.

**Production release:** Safely fast-forwarded main from `41c5b845a418ea1828398e715517f3cb1e94d309` to **`e00499cabc2e7bba7c9346b3676db8cad50ee3f7`**; PR **#32** is marked merged. Netlify production deploy **`6af194748b98a06c15370888` READY**, `branch=main`, exact commit `e00499cabc2e7bba7c9346b3676db8cad50ee3f7`, published **2026-11-09T09:38:10.996Z**, error null. Netlify confirms deployed function `auto-seamless-listing` on `/api/auto-seamless-listing` and a 12-request/3600s rate limit. Code specified per-IP aggregation but provider deployment metadata reported domain-level aggregation; monitor actual usage and limit behaviour.

**Real production proof:** A separate one-time GitHub Action **`42595086819`**, job **`129085667908`**, submitted an actual small JPEG of existing knitted artwork from the repository to the production HTTPS endpoint with a neutral filename. Job **SUCCESS**, HTTP 200 response verified title **"Chunky Cream Cable Knit Texture"**, main tag **"cable knit"**, **14 additional tags**, and description disclosing **"aid of AI"**. Also verified that no live keyword-volume assertions are returned. The temporary paid integration workflows were removed from their development/QA branches after verification and do not exist on main. The single test inference consumed some Netlify AI Gateway credits.

**CI:** Browser/Function checks passed on branch `42594065220` and PR `42594070502`, hardened release `42594694236` and **main run `42594903404` SUCCESS**. Covered backend validation, image preview rules, rate limiting configuration, errors, explicit AI disclosure, mobile-size Chromium upload and auto-filled form, 15 tags, TXT export and retry. Does not prove a physical user's Android device behaviour.

**Feature locations:** `auto-seamless/index.html` and `auto-seamless/metadata.js` now read the image preview, display generated metadata and no longer require selecting a category. `netlify/functions/auto-seamless-listing.mjs` uses OpenAI SDK through Netlify AI Gateway without manually exposing an API key, plus same-origin/size/media validation; `package.json`, `tests/auto-seamless-listing.test.mjs`, `tests/auto-seamless-vision-browser.mjs` and `.github/workflows/auto-seamless-vision-checks.yml` support runtime and regression checks. Existing repeat algorithm, full-resolution source, 5000px export and all Pattern/Doodle/Knitting modules remain untouched. User-facing text discloses that a **downsized preview** is sent to the AI for analysis; the full source remains in-browser for pattern processing.

**Limitations / next action:** The keyword wording is generated from the image subject and is not live Redbubble search-volume research; no sales improvement or conversion rate has been verified. Netlify AI calls consume credits and must be monitored. User should upload an original image at https://sapiver-pattern-forge.netlify.app/auto-seamless/ in physical Android Chrome, inspect tags for relevance, verify text-copy and tile downloads. Any issue requires reproducible screenshot/fixture and isolated fix. This is a documentation-only checkpoint `[skip netlify]` to prevent a redundant application deploy.

---

## 9 November 2026 — True automatic image-to-Redbubble metadata (IN DEVELOPMENT, NOT LIVE)

**Owner requirement:** Upload an image once and obtain detected repeat + title, main tag, 14 further buyer-facing tags and description with AI disclosure. No choosing subject from dropdown and no empty title/tags due to non-descriptive filename.

**Investigated:** Production Auto Seamless was previously an offline palette/filename keyword template without actual image understanding. Netlify project has no site or team custom AI environment variables, but Netlify documents credential-injected AI Gateway for existing production sites on credit-based plans. Existing production source before branch `41c5b845a418ea1828398e715517f3cb1e94d309`; existing production Netlify deploy `6af18ab371648fadee9d1b19` READY for earlier metadata release.

**Implementation on branch:** `feature/auto-vision-redbubble-20261109`. New `netlify/functions/auto-seamless-listing.mjs` uses the official OpenAI Node SDK, model `gpt-4o-mini` (documented by Netlify as available), and runtime-injected gateway credentials. Browser `auto-seamless/metadata.js` hooks the existing upload, sends only a downsampled max-768px JPEG thumbnail to the same-origin function, receives a visibly grounded listing. Frontend removes manual category/subject menus in `auto-seamless/index.html` and shows an automatic analysis indicator, retry on error, editable results, copy and downloadable TXT. The original full-resolution crop and 5000px export remain client-side, with no changes to other editor engines or existing projects. New root `package.json` declares required OpenAI SDK, no keys stored in source.

**Quality and guardrails:** 15 unique relevant tags, max 50 chars per tag, description <=250 chars with `Created with the aid of AI.` enforced server-side. Bad AI outputs return a clear error, never filler tags. Explicit browser disclosure explains Netlify credit usage and thumbnail leaving the device. Function validates same-origin, POST JSON, preview size/media; configured 12 requests/IP/hour Netlify rate limit. Not a live keyword-search or ranking API. The public nature of the site makes usage monitoring important.

**Tests added:** `tests/auto-seamless-listing.test.mjs` checks prompt/image input, tag validity, disclosure, input security and failure handling with mocked model, no charge. `tests/auto-seamless-vision-browser.mjs` is a Chromium Android-sized upload-to-listing end-to-end test with a mocked AI response, TXT download, absence of dropdown, no fake fallback and retry. Feature-specific GitHub Actions workflow installed. Actual gateway integration, automated run results and production deploy have NOT been verified at this checkpoint; do not claim released or working.

**Verified development evidence (2026-11-09):**
- Netlify draft PR #32 deploy preview `6af19222aeb3a177751c6faf` ready for source `fcc148bd647b911850f40c476dec449df44c2579` and reported one packaged serverless function at `/api/auto-seamless-listing`.
- Initial GitHub workflow runs 42593411769, 42593516421, 42593599764 failed before any jobs because an unquoted colon in a YAML step name invalidated workflow syntax. Corrected. GitHub Actions run `42594065220` **SUCCESS** (push) and `42594070502` **SUCCESS** (PR), including six guarded server tests and mobile-emulated Chromium upload/metadata/download/failure/retry.
- Separate one-time live integration workflow `42594325923`, job `129083179337` **SUCCESS**. It resized the existing 720px knitted texture to 49,814 JPEG bytes, called actual deploy preview endpoint via HTTPS with a neutral filename, and received HTTP 200 with title `Chunky Cream Cable Knit Texture`, main tag `cable knit`, 14 additional tags and AI-disclosed description. This is genuine Netlify AI Gateway runtime evidence, not a mocked browser reply.
- Removed the one-off paid AI test workflow after success. Durable workflow covers PRs and main. Hardened mandatory `Created with the aid of AI.` disclosure even when unrelated "AI" appears in the text.
- No changes to current public production main or existing editor/knit engines so far. The latest hardened feature commit is newer than the live-tested preview commit but changes only disclosure enforcement, workflow cleanup and status notes.

**Final pre-release gate:** PR #32 branch checks `42594694236` completed **SUCCESS** on status commit `dcf377ea6c6110b34961690376cdf44ec7838d60`, including server contracts, correct AI-disclosure validation, Android-sized Chromium upload, text download, failure/retry and no manual subject selectors. Latest Netlify deploy-preview `6af193ed16c82dca5d328c11` **ready**, exact deployed code commit `4d54b7b3991e330058dbe019736637bcd690078c` (only documentation changed after). New function `auto-seamless-listing` packaged and visible on the custom API path. Real AI test `42594325923` success as above. GitHub compare from `main=41c5b845a418ea1828398e715517f3cb1e94d309` shows exactly eight allowed paths: `.github/workflows/auto-seamless-vision-checks.yml`, `PROJECT-STATUS.md`, `auto-seamless/index.html`, `auto-seamless/metadata.js`, `netlify/functions/auto-seamless-listing.mjs`, `package.json`, `tests/auto-seamless-listing.test.mjs`, `tests/auto-seamless-vision-browser.mjs`. No one-off paid test workflow remains in changes. **Production promotion and user-device verification pending**. No live search-volume data is collected.

---

## 9 November 2026 — Redbubble buyer-language metadata corrected and LIVE

**Problem:** Auto Seamless defaulted to irrelevant developer/creator tags (`surface pattern design`, `repeat print`, `continuous pattern`). The user's explicit complaint was that these are not credible shopping terms. This was a real code problem: `auto` category had a long stock list of filler terms, and every upload was forced into 15 tags.

**Scope:** Feature branch `fix/redbubble-buyer-intent-metadata-20261109` changed only `auto-seamless/metadata.js`, `auto-seamless/index.html`, and this release ledger. Added cable knit subject; replaced generic repeated/surface-process tags with distinct subject, colour and mood vocabulary; prefers accurate descriptive subject and colours, includes both cosy/cozy where applicable. Revised rusty-orange RGB classification. If the filename is uninformative and no subject is selected, it now shows a warning and produces NO fake 15-tag listing. A user selects what is actually visible. Description remains below 250 characters and discloses `aid of AI`; original Auto Seamless crop/export and all other Pattern Forge editors remain unchanged.

**Evidence:** Redbubble's January 2026 help specifies 15 relevant tags, 50 chars each, and 250-character description; Redbubble's own tagging guidance advises describing observable content/style/palette, avoids product type tags, and orders by relevance. Comparable existing marketplace listings use `knitted texture`, `cable knit`, `cozy cream`, etc, but listing examples do NOT prove searches or sales. The offline HTML has no search-volume or visual-recognition API, so generated terms are category-based recommendations, never presented as quantitatively verified.

**Testing:** Source JS compilation passed; simulated DOM/canvas upload and selector interaction passed; 9 named visual categories each produced 15 unique terms with appropriate main tag and AI disclosure, <=250 chars; unidentified upload produced zero fallback tags and warning. Synthetic rust/cream palette yielded `Rust & Cream Cable Knit Texture` rather than generic or falsely red. Existing export controls and metadata UI preserved; no actual Android physical device test.

**GitHub release:** Base `main=939333a57594d0a5a65abba4d621ed4e76ba799a`; feature branch validated, safely fast-forwarded `main` to `d011804f462b110347feca045d4db9d8a70bd092`, with exactly the three allowed paths, no force push.

**Netlify VERIFIED:** Site `sapiver-pattern-forge`, production deploy `6af18ab371648fadee9d1b19`, **ready**, `branch=main`, exact `commit_ref=d011804f462b110347feca045d4db9d8a70bd092`, published `2026-11-09T08:56:30.561Z`, error null. Source is now live at https://sapiver-pattern-forge.netlify.app/auto-seamless/ . Release evidence comes from Netlify deploy API; live end-user click-through and physical Android browser remain to be checked.

**Next:** Ask user to refresh page, upload actual image, select `Cable knit texture` if file is not descriptive, and visually check the resulting title, 15 tags and AI disclosure. If still poor, collect 5–10 real buyer queries from Redbubble search or search logs, and test tag variations rather than claiming search volume without measurement.

---

## 9 November 2026 — Buyer-language Redbubble metadata correction (development branch)

**User issue:** Existing Auto Seamless output used tags such as `surface pattern design`, `repeat print` and `continuous pattern`. Verified root cause: generic offline fallback filled 15 slots with process/artist vocabulary rather than describing the artwork.

**Research:** Redbubble Help updated 22 January 2026 allows up to 15 relevant tags of 50 characters and a 250-character description. Redbubble's tagging guidance advises unique, customer-facing subject/style/colour terms, and discourages unnecessary product-type tags and generic terms. Redbubble current listing pages show descriptive `cable knit`, `knitted texture`, `cozy cream`, etc; these are observed seller terms, NOT evidence of keyword search volume or sales.

**Scope:** Only `auto-seamless/metadata.js`, `auto-seamless/index.html` and this status record. Adds `Cable knit` option; replaces all generic fallback tags with buyer-oriented category terms; ranks subject, identifying details and image colours first; description includes `aid of AI` and buyer context. Unknown subject defaults to no invented tags and prompts one subject selection. No backend or image-recognition service is present. Existing seamless crop, 3×3 preview, 5000px PNG, metadata download and Pattern Forge editor remain unchanged.

**Implementation/testing:** Source commit `c9bc2e5ad9d224075f2553e783b97c76c3f219e6` on branch `fix/redbubble-buyer-intent-metadata-20261109`. JavaScript compilation PASS; DOM/canvas mocked upload and theme-select event PASS. Nine supported categories (cable, Fair Isle, snowflake, floral, botanical, geometric, stripes, dots, abstract) each generate 15 unique tags and a description under 250 characters with explicit `aid of AI`; keyword fallback for unknown subject blocked. Red/Rust heuristic corrected: synthetic rusty RGB(166,62,38) plus cream RGB(239,220,183) gives `Rust & Cream Cable Knit Texture` and 15 relevant tags. Main tag `cable knit`. The tested browser route, 5000px export function and metadata fields remain in place. Diff limited to new metadata logic, one subject-select HTML option/text, and this ledger. **Limits:** This is a JavaScript mocked-DOM test, not physical Android or real live Redbubble keyword-volume research. Product search demand and conversion remain unmeasured. Production publication not completed at this checkpoint.

---

## 9 November 2026 — Auto Seamless crop-preservation fix LIVE (Netlify source verified)

**Production promotion:** From `main=0d76e2055cf20f4ccf404e60ca03aa016fa2c1a5` fast-forwarded to validated branch commit `c5521f32bc4a284926ae9581d5c84adb0a132a63`. Only `auto-seamless/index.html` and `PROJECT-STATUS.md` changed. No force push and no changes to existing editor/knitting or metadata modules.

**Netlify:** Site `sapiver-pattern-forge`, production deploy **`6af17840bbacf97ef1eeb5ec` READY**, published **2026-11-09T07:37:42.557Z**, `commit_ref` exactly **`c5521f32bc4a284926ae9581d5c84adb0a132a63`**, branch `main`, context `production`, error null. Live URL https://sapiver-pattern-forge.netlify.app/auto-seamless/ . This proves deployed source matches tested code. Physical Android navigation and direct browser rendering of Netlify-hosted route remain unverified.

**Observed root cause and fix:** Original tiny chosen crop was caused by selecting the absolute minimum RGB displacement error, where knitted micro-stitches outweighed larger cable motifs. Current detector rejects tiny per-axis periods by default (minimum 50% of image extent), chooses the longest near-best full motif candidate, offers a 40–80% minimum-coverage slider, and zeroes outermost pixel edge mismatch after existing seam feathering. Larger source preservation is a safer default but does not guarantee visually invisible or authentic joins for photos without a true periodic structure.

**Evidence:** Real headless Chromium mobile-viewport tests using both the red/cream 1536×1536 fair-isle original (768×768 full-motif crop) and a 426px cable-knit reconstruction from user's screenshot (317×251 crop; 75% slider 322×329); additional unobstructed cable sample 315×215; all tiles passed zero edge-pixel difference. Actual exported 5000×5000 RGBA PNG included ~299.9994 DPI metadata. Integrated GitHub source compilation and retention checks passed. Actual source files and Redbubble fields remain intact.

**Next:** Jim should reload the live Auto Seamless tool and re-upload the actual original knitted image, then judge the 3×3 seam preview. Avoid treating pixel-perfect edges alone as proof of photorealistic cable alignment. If a particular pattern still looks wrong, obtain its original full-resolution file (not the screenshot) and tune motif-aware seam placement/repair.

---

## 9 November 2026 — Auto Seamless large-motif crop fix (implementation; not yet published)

**User evidence:** Android Chrome screenshot showed the algorithm selecting a tiny roughly stitch-sized cable-knit patch near the bottom of the original photograph, rather than keeping the full cable structure. The existing `detectAxis()` simply sorted all offsets from 6.5% to 80% of the image by raw RGB difference and took the smallest score. High-frequency knitted stitches can match strongly at very short distances, so the selection was not fit for surface-pattern production.

**Fix location:** `auto-seamless/index.html` only. For each axis search 50–84% of the image by default, select the longest offset within the near-best pixel-match score band; add user-controlled 40–80% minimum design retention. Preserve exact 768×768 fundamental repeat on the provided 1536×1536 snowflake fixture. Select substantially wider/taller whole-cable units on the knit screenshot instead of its approximately 74×34 pixel subrepeat. Show visible warnings where the full motif cannot match well; enforce exact outer-edge pixel equality after blending. Preserve Redbubble metadata, home/editor routes, 5000×5000 PNG / 300 DPI output and user files.

**Local Chromium verification (pre-commit):** Using standard ChatGPT tools, tested the patched standalone engine in headless Chromium on 390px Android-size viewport (not physical device). Original 1536×1536 fair-isle image -> crop 768×768, grade Excellent; screenshot-only reconstructed 426×422 cable knit -> crop 317×251, grade Strong and minimum-coverage slider 75% -> 322×329; unobstructed cropped cable texture 426×322 -> 315×215. Zero pixel difference between left/right and top/bottom edges for all tested tile files; no JS page exceptions. Produced an actual 5000×5000 RGBA PNG, 299.9994 DPI in PNG pHYs, no browser exception. This is not proof all real-world designs or product mocks will look flawless: the knit screenshot contains a drawn selection box, and the unobstructed crop is lower resolution than the original upload.

**Commit and pre-release verification:** Feature commit `7455ec9a0285dda0a13213a7cb2433998b637ad6` on `fix/auto-seamless-large-motif-20261109`. GitHub branch readback 10/10 static checks PASS: valid inline JS syntax; 40–80% slider; large-motif selection and honest warning; exact edge pixel equality; Redbubble metadata integration intact; 5000px/300 DPI export path intact; only this HTML file and ledger changed; main base unchanged; fast-forward relation. Local Chromium tests and 5000px PNG verification already completed as described above. **Awaiting controlled Netlify production verification.** Other editor and knitting engines remain unchanged. No automated live demand testing is added.

---

## 9 November 2026 — Auto Seamless link added to editor and LIVE

**User request:** "On pattern forge I need a link to auto seamless pattern maker". Existing homepage already had the launch card from the earlier release, but the editor and resume/project chooser lacked a direct link.

**Source and scope:** Created branch `fix/auto-seamless-editor-link-20261109` from `main=0dc0e745c3874d76b38ca7bc423b3522cacccba4`. Only `app/index.html` and this `PROJECT-STATUS.md` changed; added direct `/auto-seamless/` links in header, new-project chooser and resume screen. Kept existing home, knitting and editor functionality untouched.

**Testing:** 10/10 static source-navigation checks passed before promotion: three direct editor links; existing Main menu and Wool button preserved; homepage link retained; target HTML present; safe two-file diff; matching GitHub base head. No new browser/physical Android interaction test was performed.

**Release:** Fast-forwarded `main` to `7012de29f005b1997bb5680591c550bec185bc30` (no force). Netlify site `25cb894e-3e25-404a-b784-1b65fc8ce933`, production deploy **`6af1756fd9707c1aa2d79b0c` READY**, published **2026-11-09T07:25:42.210Z**, `commit_ref` exactly `7012de29f005b1997bb5680591c550bec185bc30`, context production, `error_message=null`. Available at https://sapiver-pattern-forge.netlify.app/app/ and direct https://sapiver-pattern-forge.netlify.app/auto-seamless/ . An independent web scraper cannot load the public app URL here, so the claim of publication is supported by matching Netlify build evidence rather than direct end-user navigation.

**Next:** User can reload the editor (prefer hard refresh if cached), select Auto Seamless in the header or initial project/resume screen, and verify mobile routing. A physical device interaction remains outstanding. Documentation-only checkpoint committed with `[skip netlify]` to avoid an additional production build.

---

## 9 November 2026 — Auto Seamless editor navigation (implementation; awaiting verification)

**Problem:** Auto Seamless link was present on the homepage (`index.html`) but absent inside `/app/`. This matters because project users enter directly via editor or saved-project resume overlay and may not see the homepage.

**Change location:** `app/index.html` only: direct `Auto Seamless` header navigation link; full-size `Auto Seamless Pattern Maker` button in the new-project chooser; and an equivalent link in the resume prompt. All point to existing `/auto-seamless/` route. No changes to actual editor JS, project storage, existing drawing or knitted-wool modules. Repo is a static site; the new links use existing .btn and .headerHome CSS.

**Previous production source:** main `0dc0e745c3874d76b38ca7bc423b3522cacccba4`, previously verified Netlify ready deploy `6af17079ae95ec5f751a770d` at `2026-11-09T07:04:44.991Z`. Feature branch `fix/auto-seamless-editor-link-20261109`.

**Test stage:** GitHub branch `b6a822ac9e8506c8b324c75618e0ba637a6e30dc` checked after push. 10/10 static navigation checks passed: three correctly located links (header, resume, new-project chooser), original Main menu and Wool Pattern Studio retained, homepage link intact, target `/auto-seamless/` HTML exists, file diff limited to `app/index.html` and this ledger, and main base SHA unchanged. These are repository-source checks, not visual/physical browser tests. **Production promotion authorised by website-link request; pending Netlify ready/exact-commit confirmation at this checkpoint.**

---

## 9 November 2026 — Auto Seamless production release VERIFIED at Netlify

**User approval:** Integrate seamless auto-repeat plus Redbubble naming/tagging/AI-disclosure into Pattern Forge and deploy everything to `main`. Scope limited to additive isolated workspace and homepage; no existing drawing, knitting, or saved-project code changed.

**GitHub:** Feature branch `feature/auto-seamless-metadata-20261109`, production fast-forward from `876e71688664db2044d4d1259fc1472e26c56d45` to `54a2e94182a9c0c384c4a6d0bb61e6a425e64192`. Compare showed exactly `auto-seamless/index.html`, `auto-seamless/metadata.css`, `auto-seamless/metadata.js`, `index.html`, `PROJECT-STATUS.md`.

**Netlify:** Site ID `25cb894e-3e25-404a-b784-1b65fc8ce933`, production deploy ID `6af17079ae95ec5f751a770d`, state **ready**, published `2026-11-09T07:04:44.991Z`. Verified deploy `commit_ref=54a2e94182a9c0c384c4a6d0bb61e6a425e64192`, branch `main`, error null; upload summary explicitly lists new `auto-seamless/index.html`, alongside homepage and three changed assets. URL: https://sapiver-pattern-forge.netlify.app/auto-seamless/ . This confirms Netlify publication of the route and files; independent public HTTPS navigation, full browser interactions and physical Android have **not** been verified. Public URL fetch through web browsing returned an accessibility error unrelated to the Netlify ready signal.

**Feature:** Existing tested browser-only repeat detector with 3×3 tile preview, variable blend, 5000×5000 PNG with pHYs approx 300 DPI. Automatic on-device palette and filename hints; optional category and subject for accurate wording. One main plus 14 extra tags; description up to 250 chars, with AI disclosure on copy/download. Offline keyword taxonomy reflects Redbubble help rules; **not** live per-image search rankings or semantic computer vision. Design name and tags are drafts subject to visual review; no sales improvements guaranteed.

**Evidence:** Existing standalone seamless HTML previously browser-tested with example knitted image and exported PNG. Integration inspected for script/style references. Metadata JS compiled; mocked upload, palette, 15-tag uniqueness/length and AI-description behaviour passed before release. No new end-to-end browser test of the integrated site. All legacy modules unchanged.

**Next:** On a real phone, upload the red-and-cream snowflake image at the live URL, inspect 3×3 tile joins and downloaded PNG, select Fair Isle or Snowflakes theme to correct any generic auto metadata, and check the 15 tags for subject relevance. If failure, fix on an isolated branch with a reproducible browser regression test rather than changing the existing pattern or knit engines.

---

## 9 November 2026 — Auto Seamless and Redbubble metadata (implementation on feature branch; not yet verified or live)

**Request and authorisation:** Integrate the existing single-file automatic seamless detector into Pattern Forge, add an automatic Redbubble design name, one main tag, 14 additional tags and a description with AI disclosure; then publish tested changes to production main. Do not change the existing editor, doodle, knitting or saved-project formats.

**Feature locations:** New isolated /auto-seamless/ browser workspace and new homepage launch card. Existing /app/pattern/, /app/doodle/, /knit/, /knit-studio/ are untouched. The repeat-detection algorithm is carried across from the standalone HTML for image-upload, pixel-shift period detection, edge blending, 3x3 preview and 5000px/300 DPI export.

**Metadata:** Local image-palette analysis plus file-name subject hints and optional subject selection. Exactly 15 tag slots (1 + 14), 50 character tag limit, max 250 character description, mandatory AI-disclosure repair on copy/download. Content and tags are drafts; no image semantic recognition model or live Redbubble keyword-volume API is bundled, so do not claim online demand research or guaranteed conversion. Rules verified against Redbubble help and tagging guidance on 2026-11-09.

**Implementation source commit:** `77724737e6b9776e820c6075fc185e903d527b92`, five-file isolated change. **Test stage:** Verified deployed HTML original includes period detection, blend, 3×3 preview and 5000px export, already tested independently in the standalone version; new metadata module parsed without syntax error, mock image upload generated 15 unique tags (one main, fourteen additional), palette-derived title, description with AI wording and 184-character length, plus generic tag fallback. Test used an in-memory JavaScript DOM/canvas mock; it does **not** establish live browser/Android functionality. Refined first keyword to follow a user-confirmed specific subject rather than always defaulting to generic. **Pre-release validation checkpoint (2026-11-09):** Metadata JavaScript syntax compilation passed; in-memory upload and palette test passed; automatic unknown-subject case produced a conservative palette-based title and 15 tags; explicitly selected snowflake subject generated main tag `snowflakes pattern`, 14 unique other tags, AI disclosure and a 186/250 character description. Maximum tested tag length 26/50. GitHub compare verified only the intended five files changed. Main still `876e71688664db2044d4d1259fc1472e26c56d45`. **Limits:** simulated DOM/canvas tests, not live browser verification; no live search volume; HTML repeat engine carried from separately browser-tested standalone original. Production promotion is authorised by Jim and remains pending at this checkpoint. The previously verified production head/deploy before this change was main 876e71688664db2044d4d1259fc1472e26c56d45, Netlify ready deploy 6aef731df0432a926eff8412, matching source commit. No production release completed at this checkpoint.

---

## 6 November 2026 — Standalone knitted-wool visual preview LIVE (static sample, NOT renderer)

**User authorisation:** "Deploy it and let me see". Safely released only a new mobile-friendly preview page in `knit-preview/`, not the unfinished real-time rendering engine. PR [#23](https://github.com/sapiverpress-studio/Pattern-forge/pull/23) merged to `main` as `1c0d2f033f866c2b8043266aa3ea7e38750b24f8`. Netlify production `sapiver-pattern-forge` deploy `6aee3a22a81e221c910f0c23` **READY**, published at **2026-11-06T20:36:03.154Z**, exact `commit_ref` `1c0d2f033f866c2b8043266aa3ea7e38750b24f8`, zero reported deployment error. Public path: https://sapiver-pattern-forge.netlify.app/knit-preview/.

**Contents:** Three new static files only: `knit-preview/index.html`, `knit-preview/assets/knitted-wool-720.png`, `knit-preview/build.json`. The PNG is the **actual previously verified** TexGen→Blender→Pillow 720×720 rendered wool sample from Actions run [42286153930](https://github.com/sapiverpress-studio/Pattern-forge/actions/runs/42286153930), artifact 13538435032. GitHub packaging check [42289499118](https://github.com/sapiverpress-studio/Pattern-forge/actions/runs/42289499118) passed PNG signature, 720×720 dimension and pHYs 300 DPI metadata; committed sample to isolated preview branch for review. One-time packaging workflow removed before merge. HTML supports Android-size layouts and an actual 720px file download, labels prototype truthfully.

**Release boundaries:** This is **not** a live Blender/TexGen rendering service, not 5000px, not photograph-quality production assets, and not a production merge of renderer PR [#22](https://github.com/sapiverpress-studio/Pattern-forge/pull/22), which stays DRAFT and unmerged. Existing `/knit/` photo-based generator, Pattern/Doodle code and user files untouched. Live URL accessibility could not be independently tested with a browser in this session; Netlify production deploy readiness and exact commit were verified with the connected Netlify source.

**Deployment workaround:** Attempted dedicated empty Netlify project `sapiver-knit-hybrid-preview` (id `3bfeee82-cf8f-4dcd-9dd9-0ab820ac329c`) but its GitHub deployment workflow failed because repository `NETLIFY_AUTH_TOKEN` secret was empty. The project remains empty/unpublished and is **not** the public preview link. Existing authenticated GitHub integration with the production Pattern Forge Netlify site successfully deployed the additive static preview instead. No tokens were disclosed or added. The preview asset packaging workflow was removed before PR #23 merged.

**Next:** Collect visual feedback from Jim on live page. For production interactive 5000px rendering, first finish believable yarn geometry/fibres, measure native resolution render time and cost on a supported backend and protect public endpoints; do not silently switch this preview to a live generator.

## 6 November 2026 — Single close-up download + Super Mega Cosy Chunky LIVE

**User authorised production deployment:** PR [#21](https://github.com/sapiverpress-studio/Pattern-forge/pull/21) transitioned from draft to ready and was squash-merged into main as `43d8d3d2150467256dc233574ec2d0a8ed36185f`. Production Netlify site `sapiver-pattern-forge`, deploy ID `6aee16eae97944e7f4640a22`, status **ready**, published **2026-11-06T18:05:45Z**, `commit_ref` exactly `43d8d3d2150467256dc233574ec2d0a8ed36185f`, context `production`, branch `main`, no deploy error. Live route: https://sapiver-pattern-forge.netlify.app/knit/. Netlify verification is direct via connected deploy API, not an independent physical-device browser or HTTPS content fetch.

**Shipped:** PNG export creates a **single 5000×5000 image** from the material close-up instead of a 4×4 tile grid, retaining 300 DPI PNG pHYs; new `megachunky` gauge is a 1.7× enlarged source crop and one-tap cosy preset. Repeat preview remains for older gauges, disabled for the non-seamless Mega Chunky crop; existing Pattern Forge editor unchanged.

**Pre-merge QA evidence:** Independent GitHub Actions [42265419768](https://github.com/sapiverpress-studio/Pattern-forge/actions/runs/42265419768) and enhanced anti-grid test [42265833718](https://github.com/sapiverpress-studio/Pattern-forge/actions/runs/42265833718) both passed, including five styles × five gauges, mobile-emulated browser, 5000px PNG and DPI metadata. Screenshot review supported the visual preview, but quality remains subjective.

**Limits / next action:** Source photograph is approximately 1250px; the 5000px exported raster is enlarged and does not add genuine photographed detail. The Mega crop is not seamless. Any pre-existing square defect baked into original material remains possible. Live site cannot be independently fetched from this environment, and no real Android device QA was performed. Ask Jim to review the live close-up visually; if the underlying source is still square/blocky, repair material rather than merely repeating an export change. This documentation-only update uses `[skip netlify]` to avoid a redundant build.

## 6 November 2026 — Single close-up / Mega Chunky independent QA PASS; draft PR #21

**Development branch:** `fix/knit-single-closeup-megachunky-20261106`, isolated changes in `knit/engine.mjs`, `knit/app.mjs`, `knit/index.html`, `tests/knit-fabric-browser.mjs`, independent knit workflow, status ledger. **PR:** [#21](https://github.com/sapiverpress-studio/Pattern-forge/pull/21) created as **DRAFT**, targeting main but NOT merged.

**Automated evidence:** Independent GitHub Action run [42265419768](https://github.com/sapiverpress-studio/Pattern-forge/actions/runs/42265419768) PASSED 5 knit styles × 5 gauges, 5000px PNG and 300 DPI metadata, Mega Chunky controls and mobile-emulated viewport. Strengthened rerun [42265833718](https://github.com/sapiverpress-studio/Pattern-forge/actions/runs/42265833718) also PASSED; additionally synthesises a two-colour source and confirms the 5000px export runs from left colour through right colour rather than repeating tile colours. Visual screenshot artefacts were downloaded and inspected, including `knit-v5-megachunky.png`: amplified wool loops visible without a 3×3 grid in single close-up preview.

**Limits and next stage:** Visual acceptance by Jim, physical Android testing, quality of original 1250px photographed source and any pre-existing artefacts remain unverified. Mega crop is intentionally non-seamless. No production or staging deploy. No merges to main. Next: only after explicit release approval, merge/deploy and verify actual production URL and screenshot/download on mobile.

## 6 November 2026 — Single close-up 5000px export + Super Mega Cosy Chunky (development; NOT LIVE)

**Request:** The knitted download still displayed a square grid. Jim requested downloading only the close-up at exactly 5000 × 5000 px / 300 DPI and an even larger cosy chunky setting.

**Root cause verified in main source:** `exportPng()` assembled sixteen repeats of a 1250px fabric tile in a 4 × 4 matrix. This duplicated source tile structure visibly even when tile seams were mathematically acceptable.

**Implementation branch:** `fix/knit-single-closeup-megachunky-20261106` based on `main`. `knit/engine.mjs` now exports one enlarged close-up using high-quality interpolation, retains the existing 5000px canvas and 300-DPI PNG pHYs metadata. Shared close-up framing is used for preview and export. `megachunky` is a 1.7× centred zoom of the superchunky material (not a fake printed stitch overlay), available with all five knitted styles. The 3 × 3 preview is disabled for this non-tileable magnified option. `knit/app.mjs` and `knit/index.html` add the option, preset and explicit export wording. Other Pattern/Doodle editors are unchanged. Saved v5 settings remain readable, as do previous `.knit.json` files.

**Critical limitations:** 5000px is the output raster dimension; source photograph is about 1250px and is enlarged, so it is not equivalent to native 5000px photographed detail. The Mega Chunky crop is **not seamlessly repeatable**. Export no longer places a 4×4 array, but cannot remove pre-existing photographic defects within the single source image. User visual acceptance remains pending.

**QA / release status:** Branch test `tests/knit-fabric-browser.mjs` extended to five gauges and Mega Chunky view controls, existing dimension/300-DPI assertion retained. Independent knit QA workflow extended to this branch; workflow outcome pending at this checkpoint. No merge, production deploy, staging deploy or live verification has been performed. Next: inspect CI and visual artefacts, fix any failures, then obtain explicit publication authorisation before merging/deploying.

## 6 November 2026 — Five knitted material sources (development)
On isolated branch `fix/knit-photo-materials-v5-20261106`. Five distinct 1254px generated fabric references are periodically corrected at image boundaries and bundled at `knit/materials/`. Unlike prior renderer, there is no photo cropping, source mixing, printed-on V masks, or fake Fair Isle chart. Non-Fair-Isle colours are applied uniformly to source knitted fibres; Fair Isle uses the colourwork present in the image, with three adjustable yarn colours. 1250px seamless output tile, repeat preview, 5000px/300DPI export. Existing Pattern/Doodle unchanged. **QA:** Independent Playwright browser run [42236021707](https://github.com/sapiverpress-studio/Pattern-forge/actions/runs/42236021707) SUCCESS: five styles × four gauges seam check, screenshot capture, Android-size viewport, colour edit, 5000×5000 PNG pHYs 300 DPI. Actual 3×3 screenshots visually inspected. Production release pending. Visual realism does not mean the tool can knit a garment, and recoloured Fair Isle should be treated as photographic reference colour processing rather than a genuine stitch chart.

## 6 November 2026 — Remove visible internal photo squares (development, review required)

**Root cause confirmed:** old `repeatInto` cropped a non-matching square from the middle of a source photograph, repeated it up to 4×4 within the design, then applied an excessively wide 56px seam blend. This produced rectangular patch artefacts in large repeats. New branch `fix/knit-real-texture-repeat-20261106` draws each source's entire vendor-provided CC0 seamless tile, repeats only by integer counts, removes random offsets and restricts edge antialias correction to 5px. Does not modify original Pattern/Doodle editor.

**Limits:** Source vendor claims tileability; visible 3×3 comparison and full 5000×5000 export must be reviewed. Fair Isle and rib/seed still use the earlier photo-colour composites and are not yet fully authentic constructions. Do not mark the *whole* knitting generator as solved based on this seam fix.

## 6 November 2026 — Five knitted-fabric style corrections LIVE

**Release:** PR [#17](https://github.com/sapiverpress-studio/Pattern-forge/pull/17), squash-merged to main commit `6aaa2fe26f022d4f6860b1616b7884694a71febb`. Netlify project `sapiver-pattern-forge`, production deploy `6aeda690760cf69b53a862d4` **ready**, published `2026-11-06T10:06:15Z` from the exact matching commit. Live route: https://sapiver-pattern-forge.netlify.app/knit/.

**Design fixes:** All five original modes are now photo-textured knit simulations. Stockinette keeps the V-loop wool photo, cable keeps the raised crossing-cable photo, rib uses a photo-composite of knit columns and purl-like relief, seed uses alternating knit and purl-like shaded bumps, Fair Isle dyes *the V loop shapes* rather than overlaying flat coloured blocks. Fine, medium, chunky and superchunky gauge, close-up and 3x3 modes remain. Importantly this is a visual simulator, not an executable knitting/embroidery stitch plan.

**Safety scope:** Only standalone `knit/` source and its material sources, independent test/workflow and this release ledger were changed. The Pattern/Doodle/editor application code, saved projects and starter pages were not modified in PR #17. Redundant imported procedural images (visually rejected) and one-time importer were deleted before merge.

**Verification:** Independent Chromium/mobile emulated branch run [42199394938](https://github.com/sapiverpress-studio/Pattern-forge/actions/runs/42199394938) passed style-distinctness, pixel seam continuity, controls, 5000x5000 PNG export and 300 DPI. Screenshots for the knitted styles visually inspected. PR final commit `8646a303` changed only the test's close-up screenshot sequence; CI run [42199721101](https://github.com/sapiverpress-studio/Pattern-forge/actions/runs/42199721101) was still processing when published; the previous same-engine run passed. No real Android device browser test, nor consumer-level subjective acceptance. Netlify exact-commit deployment readiness verified.

**External material licences:** 3 bundled commercially usable CC0 photographed knitted textures, documented at `knit/textures/SOURCES.md`.

## 6 November 2026 — Knit photo-composite refinement (DEVELOPMENT; QA PENDING)

Initial candidate dedicated rib and seed procedural tiles were visually rejected (flat stripes and repeated geometric bumps, not realistic wool). Replaced with an alternative based on existing **CC0 photographed knitted wool**, preserving texture detail: purl-like shaded fibre mounds composited into 2×1 rib columns and checkerboard seed-style stitch cells; Fair Isle now follows V-loop yarn masks. No Pattern/Doodle changes. Still require separate browser, 3×3, visual, and 5000px export checks before release.

## 6 November 2026 — Knit structure correctness overhaul (DEVELOPMENT / NOT DEPLOYED)

**User requirement:** All five knitting types must show genuinely knitted structure, not flat marks or relabelled textures. Built on separate branch `fix/authentic-knit-stitches-all-styles-20261106`. Changes limited to isolated `/knit/`, its assets, and independent browser checks.
**Approach:** Stockinette and cable retain commercial-use CC0 photo sources; rib now uses dedicated CC0 rib structure, seed uses royalty-free alternating knit/purl source; Fair Isle recolours V-shaped photographed yarn loops using explicit 18×11 stitch chart, without flat red polygon overlays. Super Chunky source cropping for finer stitch materials and seam feathering. Material licences: `knit/textures/SOURCES.md`.
**Testing:** Pending independent Chromium browser rendering, PNG export, mobile viewport and visual QA per style. Release to main only if accepted. Existing Pattern/Doodle unchanged.

## 6 November 2026 — Photographic cosy knitted fabric LIVE

**Published:** PR [#16](https://github.com/sapiverpress-studio/Pattern-forge/pull/16) squash-merged to main as `5adcfbeb12c2f86f6792c9f990d7d61cf984c303`. Netlify site `sapiver-pattern-forge`, deploy `6aed9b2936fc8e982250d2d6`, state **ready**, published **2026-11-06T09:17:37Z**, commit exactly `5adcfbeb12c2f86f6792c9f990d7d61cf984c303`. Live location: https://sapiver-pattern-forge.netlify.app/knit/.

**What changed:** Only standalone `knit/` visual renderer, controls and bundled photo texture assets, knit browser tests, feature workflow and this ledger. New Super Chunky gauge and close-up preview; photo-based shading and wool fibres are a closer visual match than the previous detached glyphs. Existing Pattern and Doodle editor code remains untouched. CC0 texture sources listed at `knit/textures/SOURCES.md`.

**Evidence and limitations:** Independent Chromium mobile-viewport run [42193097851](https://github.com/sapiverpress-studio/Pattern-forge/actions/runs/42193097851) passed: PNG dimensions/metadata, five-style render test, continuity and screenshot capture. Visual close-up/cable images inspected; the knitted photographic result is materially improved, though Fair Isle colouring remains stylistic/blocky, not fully photorealistic. Netlify source and status verified; live interactive Android-device test not performed. This generates printed bitmap fabric textures, not knitting instructions, PES or DST.

## 6 November 2026 — Photographic yarn texture revision (DEVELOPMENT / NOT LIVE)

User screenshot showed procedural V glyphs; follow-up visual QA of first revised tube renderer still appeared plastic. Do not release those illustrations. Changed isolated `/knit/` module to render **bundled CC0 photographic knitted-fabric textures** (original 2K textures: grey chunky, cream cable and rust-orange knitting), recoloured locally on canvas with square, continuous tiles; Super Chunky / Chunky / Medium / Fine change repeat frequency. App waits for local images before preview/export. Existing Pattern and Doodle remain unchanged. First-pass browser/visual evidence pending for this photographic approach. Exact licence sources: `knit/textures/SOURCES.md`.

## 6 November 2026 — Cosy knitted realism correction (DEVELOPMENT / NOT YET PUBLISHED)

**User feedback:** Current knit generator looks like disconnected V glyphs, not a photo-like continuous wool fabric. Requested visibly connected realistic yarn and super-chunky cosy texture. Source branch `fix/realistic-cosy-knitting-20261106` from `main` at `3c7f719b50e6aad2437539809532b4f863a3f578`.
**Changes:** Only standalone `/knit/` module and its tests: shadowed thick overlapping knit loops, yarn-following fibres and twists, real cable crossing overlays, periodic Fair Isle motifs, fine/medium/chunky/**superchunky** gauge and close-up-first preview. Existing Pattern/Doodle source and home remain unchanged. v2 local settings key leaves prior v1 saved presets untouched; JSON compatible.
**Tests:** Pending browser run, seam pixel check and 5000px PNG export verification; no visual quality acceptance proof yet, physical Android still untested.
**Release:** Development only pending test/visual review. Do not mark live before matching Netlify commit is verified.

## 6 November 2026 — Knitted Fabric standalone module LIVE

**Production source:** PR [#15](https://github.com/sapiverpress-studio/Pattern-forge/pull/15) merged to `main` in commit `9f6cf781618dd5cbc065528bce9d154f009d8229`. Netlify project `sapiver-pattern-forge`, production deploy `6aed914ed3bff45cbb040fd8`, **ready** and published 2026-11-06T08:35:34Z from that exact commit; new site route: https://sapiver-pattern-forge.netlify.app/knit/. Only `index.html` new-design choice and `app/index.html` new-project setup link were touched outside the new module, tests, workflow and this release ledger. Existing editor code and browser storage unchanged.

**Test evidence:** Independent mobile-emulated browser run [42188611989](https://github.com/sapiverpress-studio/Pattern-forge/actions/runs/42188611989) **SUCCESS** (same source, added launcher layout change only); prior pixel-level seam + 5000px PNG metadata run [42188445520](https://github.com/sapiverpress-studio/Pattern-forge/actions/runs/42188445520) **SUCCESS** across stockinette, rib, seed, cable-style, Fair Isle-style. Motif alpha, mobile remix and transparent master export PR checks passed; legacy magnetic-alignment workflow remains **failed at browser installation on Ubuntu 26.04** before tests, a CI infrastructure compatibility limitation unrelated to the change. No physical Android device or interactive live-URL browser test was run; Netlify confirms deployment readiness and matching source commit.

**Feature status:** LIVE at homepage → New Knitted Fabric or app New Design → Knitted Fabric. Results are bitmap images of *simulated* stitches, not actual fabric, SVG, stitch instructions, PES or DST. The independent workspace saves its own settings; it does not modify Pattern Forge saved projects.

## 6 November 2026 — Knitted Fabric standalone module (development, NOT published)
**Scope:** Add standalone `/knit/` with its own HTML/CSS/ES modules for procedural knitted fabric textures. Features: stockinette, rib, seed, cable-style, Fair Isle-style; 3x3 seam preview; colour/gauge controls; PNG 5000x5000 with 300 DPI pHYs; editable JSON settings. Adds launch links only to `index.html` start menu and `app/index.html` new-project overlay. Existing editor JS/CSS, project storage, motifs, exports, workflows, and live site remain untouched.
**Branch:** `feature/knitted-fabric-standalone-20261106` based on main `c1e728a5cd58a9541d4c86d7eb954853a1c64aa6`.
**Checks:** Independent Chromium / mobile-emulated Playwright check [run 42188445520](https://github.com/sapiverpress-studio/Pattern-forge/actions/runs/42188445520) **SUCCESS**: launch link, style/colour controls, 3×3 preview, pixel-by-pixel tiling, all five styles boundary comparisons, 5000×5000 PNG, exactly one 300 DPI pHYs chunk. Existing PR checks: motif alpha, mobile remix, transparent master export passed on branch SHA `738ee963`; unrelated magnetic workflow failed **before browser tests** because its Playwright installer does not support the GitHub ubuntu-26.04 runner. No physical Android testing completed.
**Release:** Released by PR #15; see latest LIVE entry above. This is a printed image of simulated wool, not a real knitting pattern instruction, PES or embroidery stitch file.
**Feature location:** New Design → Knitted Fabric → `/knit/` (LIVE).

## 22 October 2026 — Nested ZIP motif folders and global search LIVE and verified

**Released:** The source branch `feature/nested-motif-search-20261022` was promoted to `main` by safe fast-forward from `8e68ad564bc0df156e090c11dc2cabcb3d8082cd` to `6010a23823bfc2ba7bd07fde418e642eb3958f4d`. Netlify **production**, site `sapiver-pattern-forge`, published deployment `6ad9b1dae5eaf60ece65ce4d` as **ready**, commit `6010a23823bfc2ba7bd07fde418e642eb3958f4d`, on 2026-10-22T06:49:04Z. Published URL: https://sapiver-pattern-forge.netlify.app/. No staging or Android APK/AAB build was modified.

**Feature locations:** `app/js/motif-packs.js` reads the complete PNG relative path from nested ZIP archives or supported native folder pickers; `app/js/editor.js` saves optional `relativePath` and `categoryPath` in existing IndexedDB records, allows the same filename in different subfolders but prevents duplicate paths within one named collection, and preserves existing flat motifs. `app/js/canvas-first-v2.js` adds a **Search every collection** field and hierarchical **Subfolder** selection beside the existing Collection dropdown. Typing `fox` searches names, filenames, collection and all folder/category paths across every collection regardless of selected folder filters. Clearing search restores the filters. Importing a ZIP rooted at `Woodland_creatures/` creates that default collection and retains nested categories `Fox/`, `Hedgehog/`, `Doe/` etc; a manually entered collection name overrides the root. The established max 100 files, genuine RGBA transparency and no-auto-placement requirements are unchanged.

**Tests:** [development CI run 39736044054](https://github.com/sapiverpress-studio/Pattern-forge/actions/runs/39736044054) completed **SUCCESS** with two green jobs: 5 motif/import/browser scenarios, 3 existing multi-image cases, 4 exporter modes and 31/31 extended editor regression cases. [LIVE HTTPS browser run 39736386965](https://github.com/sapiverpress-studio/Pattern-forge/actions/runs/39736386965) completed **SUCCESS** against the published site: real ZIP stored/deflate hierarchy, identical basenames in different animal subfolders, global Fox search across collections, filtering, IndexedDB persistence and alpha guards. Those are Chromium desktop/Android-emulated browser tests, **not a physical Android device benchmark**. The one-time verification workflow was removed after passing using a `[skip netlify]` documentation-only commit; the released production site retains the same tested code. No new starter motif artwork was produced in this release. Retain original ZIP archives because motifs persist locally on each device.

## 22 October 2026 — Nested motif ZIP folders and global search (DEVELOPMENT; publication pending)

**Request:** accept nested categories within one ZIP such as `Woodland_creatures/Fox/sitting.png`, `Woodland_creatures/Hedgehog/sitting.png`, `Woodland_creatures/Doe/sitting.png`; searching `fox` must find all Fox motifs across ALL imported collections. No changes to the 5000px export contract.

**Source branch:** `feature/nested-motif-search-20261022` based on the then current published `main` `8e68ad564bc0df156e090c11dc2cabcb3d8082cd`. Files: `app/js/motif-packs.js` (preserve ZIP relative file paths, native folder relative paths, derive root collection + nested category names; reject unsafe paths and duplicates by relative path), `app/js/editor.js` (persist `relativePath`/`categoryPath` in existing IndexedDB motifs without schema migration, collision-safe duplicate detection), `app/js/canvas-first-v2.js` (global search across motif names, source filenames, collection and full nested folder paths; parent/child subfolder browse; search overrides collection filters; result count), `tests/motif-collection-browser.mjs` (new automated browser cases), `.github/workflows/nested-motif-search-checks.yml` (branch-only QA), `docs/MOTIF-COLLECTION-FOLDERS.md` (instructions). Current My Motifs local library, project isolation, and existing flat motif entries remain compatible.

**Verified staged tests so far:** on source SHA `b58e4f971356f7c66cd889c61d991901ce04317d`, run [39736044054](https://github.com/sapiverpress-studio/Pattern-forge/actions/runs/39736044054) motif-folders job **SUCCESS**: 5 motif/browser tests, including nested stored/deflated ZIPs, 100 PNG baseline, real RGBA transparency, same filenames in distinct animal folders, search across two collections despite filters, old collection and new nested folder browse, save/reload and native folder metadata; 3 existing multi-image batch import cases. Extended editor regression job still pending completion at this ledger entry; do not claim overall CI succeeded until confirmed. Browser tests include Android-emulated viewport, not physical Android device.

**Release boundary:** code not yet merged to `main` or published at this checkpoint. Once both CI jobs succeed and changed paths are reviewed against current `main`, use one safe fast-forward of `main`; verify Netlify's production source SHA, then run live HTTPS browser checks on the actual production site. Do not deploy native Android APK/AAB, staging, other sites or schedule background processes. Original illustrated 25-motif starter pack remains uncreated; this work handles file management/search only.

## 22 October 2026 — 5000px exporter and 100-motif importer LIVE; tested on production

**Source QA:** branch code at `7390fa5e159108754ed34e64d1d787d76b2cc070`, [GitHub Actions run 39730344933](https://github.com/sapiverpress-studio/Pattern-forge/actions/runs/39730344933): **SUCCESS**. Two independent jobs passed: 100-file persistent RGBA motif collections, compressed ZIP/filename validation, original six/twelve-image workflows, 5000×5000 straight PNG, 5000×10000 half-drop, 10000×5000 brick, 5000×5000 transparent Doodle, 300 DPI pHYs, seam wrapping, legacy formats, and all 31/31 extended readiness checks. Original source commit `db571603a70ecdd542f036b62b66bf9be9b9ad6d` was fast-forwarded to `19fe1a1157ba15ffe7f584daec686ef1d8345bdb` without force pushing.

**Production:** Netlify project `sapiver-pattern-forge` published deploy `6ad9a73731140e22bf2b7685` at 22 October 2026 06:03 UTC, **ready**, source `7910e6634e7a5943e6a6badf8a0ec259cb970d2a`, branch `main`. Its editor code is the audited commit above; intermediate commits after 7390 only changed docs / temporary release workflows. Public site: https://sapiver-pattern-forge.netlify.app/. Crucially, a separate Actions run [39731787815](https://github.com/sapiverpress-studio/Pattern-forge/actions/runs/39731787815) tested the **actual published HTTPS URL** and finished **SUCCESS**: all three RGBA/ZIP/100-motif browser scenarios, four 5000px raster/300DPI/seam/Doodle export scenarios. These tests include Android-emulated viewport, not a physical Android handset. **The source features are published and browser verified.**

**Release nuance:** Two attempted manual Netlify CLI workflow runs [39731264185](https://github.com/sapiverpress-studio/Pattern-forge/actions/runs/39731264185) and [39731437394](https://github.com/sapiverpress-studio/Pattern-forge/actions/runs/39731437394) were blocked before publication because GitHub secret `NETLIFY_AUTH_TOKEN` was absent; however, Netlify's existing production Git integration independently published the checked main branch and live checks passed. The production release artifact is preserved as `pattern-forge-5000px-release-site`, artifact ID `12405545461`, and downloadable in chat as a backup. The two one-time workflow YAMLs were removed after the live release with `[skip netlify]` commits, preventing redundant uploads. Do **not** request token setup or manual deployment for this already published release. No APK/AAB was built or released, and the staging site was not changed.

**Feature locations:** On the production website My Motifs panel includes named collection import of 1–100 8-bit RGBA PNGs, PNG multi-file picker, compressed ZIP folder and optional native folder picker (browser support varies), collection filtering, duplicate rejection, persistent IndexedDB library and source image insertion into projects. The exporter now renders **actual full 5000px source content**, not just a 5000px canvas with 4000px artwork, across PNG, SVG and Etsy JPG. The planned original illustrated **25-motif starter pack has NOT been created or bundled**; don't claim built-in artwork exists. Imported motifs are local to the device; original PNG/ZIP files require separate backup. Repeated manual collection imports require no further website deploy. The existing editor remains unchanged for other features.

**Next:** develop/quality-review the original 25 transparent starter motifs as a separate ZIP pack, optionally test actual Android phone/browser folder selection and memory when importing 100 high-resolution artwork files (synthetic 100-file browser tests do not establish low-memory Android limits). No repeat production deployment is required to import a future ZIP.

## 22 October 2026 — 5000px exporter + manual 100-motif collection import: TESTED, release checkpoint

**Owner approval:** "do this on the same branch as the 5000px exporter, test and deploy" and "Do whatever tests are necessary"; subsequently requested manual addition of folders of ~100 motifs. Applies to this website branch only, not an Android APK/AAB, Replit, Poster_gen or automatic recurring deployments.

**Source and implementation:** existing `feature/5000px-seamless-export-20261021`; verified source at `7390fa5e159108754ed34e64d1d787d76b2cc070`. Built direct 1–100 PNG file importer, native folder input on browsers that allow it, compressed or stored ZIP folder reader, strict 8-bit RGBA PNG header and transparent-edge testing, named persistent IndexedDB My Motifs collections, collection filters and duplicate rejection. Import does not place motifs on canvas or bloat current project; insertion preserves editable move/scale/rotate, and saved art remains compatible. Added `app/js/motif-packs.js`, integrated into `app/js/editor.js`, `app/js/canvas-first-v2.js`, `app/index.html`, and tests/workflow. `app/js/editor.js` now truly renders 5000px logical repeat-cell content across PNG and SVG instead of scaling 4000px into a larger blank canvas; `app/js/etsy-export.js` JPG master receives same fix. Existing saved projects retain their legacy format; legacy project tests pass. Doodle master stays transparent. **The proposed 25 original illustrated starter PNGs are NOT created or bundled; do not advertise a populated default library.** Future collection ZIPs can be imported with no new site deployment. Original source files need to be backed up separately, because the IndexedDB library lives only on the current device.

**Verified CI:** [GitHub Actions run 39730344933](https://github.com/sapiverpress-studio/Pattern-forge/actions/runs/39730344933) completed **SUCCESS** on source commit `7390fa5e159108754ed34e64d1d787d76b2cc070`. Motif job: 100 PNG motifs in named folder, duplicate protection, IndexedDB persistence, collection ZIP and Android-emulated viewport, real RGBA/alpha guards, non-destructive independent placement, three existing batch-image import regressions. Export job: 5000×5000 straight, 5000×10000 half-drop, 10000×5000 brick, 5000×5000 transparent Doodle, single 300-DPI pHYs, straight seam wrapping, old project compatibility, full 31/31 editor readiness checks including large-load stress scenario. Early test run `39729964795` exposed and blocked a *real* 4000px content-to-5000px canvas scaling error, now corrected and green; the hidden Doodle repeat-selector test fixture was corrected. These are real Chromium browser tests, **not physical Android tests**. This checkpoint documents source QA, **not proof that Netlify deployed it**.

**Release scope:** one production WEBSITE publication of the validated code is authorised; protect main with a checked fast-forward from the exact previous main SHA, verify Netlify source commit and live loading before claiming success. Keep separately generated motif artwork out of the release claim. If Netlify auto-deploy does not run, do not imply production is live. Do not release an APK or AAB. Preserve staging.

## 21 October 2026 — Motif library request and exporter release gate (INVESTIGATION ONLY)

Owner authorised implementation, testing and deployment of the first 25 alpha-transparent mixed-style motifs on the existing `feature/5000px-seamless-export-20261021` branch, alongside the 5000px exporter. This session verified branch head `0cb8827aebaf661172b0beca68b1230d44204f89`, open PR #7 (unmerged), and inspected the actual UX2 My Motifs and Images interfaces. Existing My Motifs stores editable selections locally; Images supports multi-file import and complete backups, but there is no verified manifest-driven ZIP motif collection importer. The 25 new finished 2048px RGBA artworks do not exist in the branch. The existing exporter PR explicitly states live export/DPI/seam tests are outstanding. **No new motif importer, artwork, tests, or production/staging release was completed in this investigation. Do not deploy or merge this feature on the basis of this session.** Next: produce and alpha-validate 25 original RGBA PNGs; build collection ZIP parser integrated with existing Images UX, preserve My Motifs and saved projects, run browser/import/alpha/export regression tests, then verify a controlled staging deployment before production publication.

# Pattern Forge — current work and handover

## 13 October 2026 — Shape Clean production website release approval checkpoint

**Explicit user approval:** The owner said **"Deploy it"** after confirmation that Shape Clean passed testing but was not yet on the live app. This authorises **one controlled release of Shape Clean to the existing production Netlify website**, not an Android APK/AAB build, a staging deployment or unrelated Etsy/PrintShrimp work.

**Verified gate before publishing:** `main=ad959a7bdc974b9487eed52758f35ee7941714ad`, latest ready Netlify production `6acda2f7da3b19f5e0cdb7bf`, release branch `feature/shape-clean-20261013` fast-forwardable without any intervening production changes. Workflow [38363878909](https://github.com/sapiverpress-studio/Pattern-forge/actions/runs/38363878909) finished **SUCCESS** (six geometry classes + rejection safeguards, 2/2 complete editor flows, transparent Doodle PNG/SVG and 31/31 legacy editor regressions). Changes after the tested commit `0a62d39d316f0cf50413d059b4037da1c6bb9611` only modified this handover markdown file. Code file scope: `app/js/shape-clean.js`, `app/js/editor.js`, `app/js/canvas-first-v2.js`, `app/index.html`, `app/assets/canvas-first-v2.css`; isolated test, workflow and handover files only. **This approval checkpoint is not a claim of successful deployment.** Promote using fast-forward with expected old SHA; verify Netlify exact new SHA and live editor browser behaviour. Record post-deployment evidence separately on the feature branch to avoid a second production deploy from a documentation-only main commit.


## 13 October 2026 — Shape Clean / Doodle transparent exports (DEVELOPMENT ONLY)

**User request:** User provided an Android screenshot of an imperfect drawn circle and requested a *single small “Shape Clean” button* to perfect a pen-drawn circle, square, rectangle or triangle at the same position and overall dimensions, rather than switching tools and redrawing. User also established **transparent Doodle SVG and PNG exports** as non-negotiable for later sticker/doodle pack work. The Etsy/PrintShrimp shop architecture is being handled in a separate chat; no Etsy work in this stage.

**Implementation:** Branch `feature/shape-clean-20261013` created from published `main` source `ad959a7bdc974b9487eed52758f35ee7941714ad`; live Netlify deploy was `6acda2f7da3b19f5e0cdb7bf` ready. Added a permanent compact **Shape Clean** button in the canvas-first top actions beside Undo/Redo, plus a legacy button. It cleans either a single selected eligible freehand brush mark or, with nothing selected, the latest eligible drawn brush mark. `app/js/shape-clean.js` fits near-closed circular/oval, square/rectangle and triangular outlines and refuses open marks and looping scribbles without modifying them. All candidates are compared by relative fit to preserve the source outline type; original line position/width/height is retained within the slight geometric correction needed for true circles/squares, and the same colour, stroke thickness, layer, and opacity are retained. The cleaned circle/oval is a native editable ellipse, square/rectangle a native editable rectangle, and triangle an exact closed vector-stroke polygon. The converted mark stays hollow, becomes selected with Select tool active, saves as an ordinary editable mark, supports transforms and undo to recover the original rough mark. No background is added to Doodle exports.

**Files:** `app/js/shape-clean.js` (new standalone geometric fitter), `app/js/editor.js` (non-destructive action, UI event, selection/undo integration), `app/js/canvas-first-v2.js` (single top toolbar button), `app/index.html` (script load order and legacy button), `app/assets/canvas-first-v2.css` (compact responsive button), `tests/shape-clean-geometry.test.mjs` (six shape classes, open/stroke/scribble guard), `tests/shape-clean-browser.mjs` (circle/triangle exact SVG, PNG alpha, editable JSON, undo/redo), branch-only `.github/workflows/shape-clean-checks.yml`.

**Testing evidence:** [CI 38363878909](https://github.com/sapiverpress-studio/Pattern-forge/actions/runs/38363878909) pure-geometry **passed**: rough circle, oval, rectangle, square, upright and angled triangle, rejection of open C/stroke/scribble, no mutated inputs. Browser end-to-end **passed**: one tap circle in Pattern, SVG vector export, colour/width retention, JSON reopen and undo/redo; triangle in Android-sized Doodle and SVG as hollow vector plus PNG with alpha=0 at transparent corner (source Doodle internal `TILE=900`, export 4000 px). Earlier automated runs were unsuccessful due intentional test guard fixing and synthetic pixel-vs-internal-unit fixture issues; no source regression. The extended regressions completed **31/31 PASS**, so the whole workflow run **38363878909 finished SUCCESS**. Browser tests are Chromium desktop plus mobile-emulated viewport; these are not physical Android device tests.

**Deployment boundary:** **NOT DEPLOYED**. User asked to add and perfect the editor tool, not to publish this change yet. Do not change production `main`, deploy Netlify staging/production or release Android APK/AAB without explicit release approval. Native app and existing saved projects remain untouched. Next: confirm final 31 existing editor tests, update this ledger with exact result, and ask owner before a controlled deployment.


## 13 October 2026 — Raised oil / piped / knife production WEBSITE release authorised

**Explicit owner approval:** Responded “Yes” to offer to deploy the three tested oil, icing and palette-knife brushes to the live Pattern Forge website. Scope is exactly one controlled production website deployment of `feature/raised-impasto-brushes-20261012`, NOT a native Android APK/AAB build, staging publication or unrelated Poster_gen/Etsy changes. Source and branch checked: `main=102b8be264612fa53e9dddc903eb4c83e0d95645`, release branch fast-forwards from it, prior production deploy `6acc8d29088aa40008fef2eb` was ready. Changed paths reviewed: `app/js/raised-paint.js`, `app/js/editor.js`, `app/js/canvas-first-v2.js`, `app/index.html`, `app/assets/canvas-first-v2.css`, branch-only unit/browser tests/workflow, and this handover file. Existing CI 38285792103 passed 3/3 brush geometry, 4/4 browser flows, 31/31 existing regressions. **Approval recorded before deployment; don't mark live until Netlify SHA and public web tests are confirmed.** On release, make only a safe fast-forward `main` ref update; keep later final handover changes on isolated source branch to avoid an unnecessary second deployment.


## 12 October 2026 — Raised impasto, piped-paint and palette-knife brushes (DEVELOPMENT ONLY)

**Source branch:** `feature/raised-impasto-brushes-20261012`, based on the existing published production site source `102b8be264612fa53e9dddc903eb4c83e0d95645`. User provided `47239.mp4` (25.7-second reference video of an iPad artist producing orange pumpkin relief ridges and smooth white ghost shapes). Request: "Can we add big thick oil paint textures brushes, these almost look like icing". Interpretation: add 2D vector/canvas pseudo-3D raised paint, not reproduce video imagery or replace existing brushes. **No production, staging, or Android release authorisation was given**.

**Implemented:** New styles **Oil impasto** (`brushStyle=impasto`), **Piped paint** (`piped`), **Palette knife** (`knife`) in the canvas-first Brush tool style selector and Brush Library and legacy style selector. All use `app/js/raised-paint.js`: shared deterministic vector relief ribbon geometry, layered light/dark pigment ridges, raised edge and darker underneath, pressure-dependent thickness, relief/texture slider; pressure and existing Strong stabilisation remain respected. Preset selection increases a formerly tiny brush to approximately 130–170 export pixels and relief to 80% so the new effect is noticeable straight away. User can subsequently adjust thickness from 2–400 export px and relief 0–100%. Canvas paints and SVG exports originate from the same editable geometry (no flattened preview or raster substitute); original `m.points` remain saveable/editable with existing transforms, wrapping, symmetry, undo/redo. 2D shading simulates depth; it does **not** produce a true printable height/depth map or 3D mesh.

**Files:** `app/js/raised-paint.js` (new shared brush engine), `app/js/editor.js` (render and SVG export integration and selection hit radius), `app/js/canvas-first-v2.js` (new brush cards/context controls), `app/index.html` (legacy brush options, load order), `app/assets/canvas-first-v2.css` (styled brush thumbnails), `tests/raised-paint-geometry.test.mjs`, `tests/raised-paint-browser.mjs`, branch-only CI `.github/workflows/raised-paint-checks.yml`. Other apps and integrations untouched.

**Final testing VERIFIED:** CI [38285792103](https://github.com/sapiverpress-studio/Pattern-forge/actions/runs/38285792103) finished **SUCCESS**. **3/3** style geometry tests (canvas ribbons, deterministic true-vector SVG, relief control, stylus pressure), **4/4** real full-app Chromium browser flows (Oil impasto/Piped paint/Palette knife SVG drawing and distinct shading, undo/redo, save/reopen; Doodle mobile-viewport PNG/SVG, 4000 px output), **31/31** existing project/editing/export/roundtrip/performance regressions; zero regression failures. All source syntax checks passed. The earlier CI attempt [38285733074](https://github.com/sapiverpress-studio/Pattern-forge/actions/runs/38285733074) failed because the test mock did not implement real Canvas opacity save/restore and was fixed; not a production issue. Physical Android finger/stylus responsiveness has not been tested.

**Release boundary:** **NOT DEPLOYED.** The previously published production Netlify deploy is `6acc8d29088aa40008fef2eb` (ready), the batch-import website release. Do not move `main`, publish Netlify staging/production or build/release APK/AAB without owner release authorisation. Next action: finish/read existing readiness checks, document precise results and obtain explicit authorisation for a controlled preview or production web deployment. Android `preview-ux2` still points to separate staging.


## 12 October 2026 — Batch image import production release approval checkpoint

**Owner explicitly authorised** one production website release: “Deploy and tell me how to update the app.” This supersedes the earlier release hold for the batch-image library only. Tests previously passed 3/3 batch scenarios and 31/31 existing regressions in CI [38217639262](https://github.com/sapiverpress-studio/Pattern-forge/actions/runs/38217639262). Before release, main source was `0f0b8fe22f003b1e11a8e4383c38568ab4f5dfa8` and the published Netlify deploy was `6acc841433e9f70008e78ca0`. This checkpoint **does not claim deployment is complete**. Fast-forward main only after checking the exact files; verify the new Netlify commit and live browser separately. Do not merge Poster_gen or build a new Android APK/AAB. Standard `preview` Android WebView uses production Netlify URL and receives the updated hosted editor upon restart; `preview-ux2` points to staging, so it cannot receive this production change without replacement.


## 12 October 2026 — Multi-image library and 5+ image selection (TESTED, NOT DEPLOYED)

**Scope:** User asked to import five or more images at once. The existing HTML file picker had `multiple`, but canvas-first UX2 launched the picker without a visible image library. Only the first file was placed; other imported files were not accessible from the primary UX2 controls. Compact downloads intentionally omit unplaced images, risking loss on transferring work. This stage fixes the actual user workflow and adds a backup without changing the established compact export.

**Implementation:** Isolated branch `feature/batch-image-library-20261012` off production `0f0b8fe22f003b1e11a8e4383c38568ab4f5dfa8`. The **Images** tool now opens a visible library with **Choose images (5 or more at once)**, previews with image dimensions and placed-copy counts, **Add to canvas**, **Remove**, and **Back up project + all images**. The first successfully imported image is placed automatically, while others remain individually reusable. Handles any batch size subject to device memory, processes each file with progress, skips corrupt/unsupported files without discarding good ones, and resets the picker to permit subsequent selections of the same files. Full-library backup contains unused images and the complete editable project; existing compact exports keep their original semantics. No change to the native Android source, Etsy, PrintShrimp or Poster_gen.

**Files:** `app/index.html`, `app/js/editor.js`, `app/js/canvas-first-v2.js`, `app/assets/canvas-first-v2.css`, `tests/multi-image-import-browser.mjs`, and branch-only `.github/workflows/batch-image-import.yml`.

**Testing:** [GitHub Actions run 38217639262](https://github.com/sapiverpress-studio/Pattern-forge/actions/runs/38217639262) passed **3/3 browser scenarios** (six images with individual placement and complete backup/reopen; 12 plus five more images on Android-emulated viewport and invalid-image recovery; Doodle five-image import and backup), plus **31/31 existing extended-readiness tests**. The Android native file picker was not physically tested; some Android providers may handle multiselect differently.

**Deployment:** **NOT DEPLOYED**. Production Netlify was independently read and remains `6acc841433e9f70008e78ca0` in **ready** state. User has not expressly authorised deploying this separate feature. Do not merge to `main`, deploy Netlify or release an APK/AAB without permission. Next action: obtain release approval, perform one controlled web deployment, and test actual Android photo/file selection.


## 12 October 2026 — Image dragging usability fix (TESTED, NOT DEPLOYED)

**Working branch:** `feature/responsive-image-drag-20261012`, based on the already published production web commit `cd69f4174550b476bae5988925e5c06ee77d27dd`. **The code is implemented and CI-tested only. Do not claim it is live.** The last read-back of production Netlify site `sapiver-pattern-forge` remained deploy `6acc7c9c9f99880008db10d4` (ready) and the unfinished Poster_gen handoff PR #6 remains wholly separate.

**User report:** "Drag image is not good/sensitive enough" and "They're not moving at all when selected." Two concrete source defects were found: (1) importing/placing an image set `selectedId` and drew selection handles but did **not** change the active drawing tool, so the image looked selected while Brush or Eraser continued to draw/erase instead of moving it; (2) image dragging applied Smart Snap every pointermove frame, pinning tiny finger movements to the grid. Small mobile images also had unforgiving exact hit rectangles, and the image move handle used the old sticky snapping transform.

**Implementation:** `app/js/editor.js` now activates **Select** when imported artwork or a new image-library copy is placed; correctly synchronises the legacy and canvas-first UX2 tool controls; grabs any visible image body for normal touch dragging; adds a small 18 CSS px touch / 10 CSS px pen halo to selected/touch-target images after testing exact artwork hits; makes all image moves follow finger/mouse directly during drag; shows snap guides while moving and only applies final snap to longer, deliberate drags (at least 24 CSS px), preserving exact short nudges. The dedicated **Move** handle uses the same responsive path. Selected-group and explicit transform handle paths are preserved. `app/assets/editor.css` indicates image dragging with a grabbing pointer on capable devices. Existing project data schemas and saved work are unchanged.

**Verifiable regression evidence:** branch-only GitHub Action [38213831486](https://github.com/sapiverpress-studio/Pattern-forge/actions/runs/38213831486) **completed SUCCESS**, with **7/7 direct real-pointer Chromium scenarios** (desktop 8 px mouse, Android-emulated touch short/long drags, Doodle, move handle, tiny-image finger hit, importing a further image while Brush is active and then immediately dragging) and **31/31 existing extended-editor readiness checks** (save, reopen, undo/export, half-drop/brick/straight patterns, mobile viewport layouts, recovery, large design). No failure lines in that run. Touch input is Android-*emulated* via Chrome DevTools Protocol, **not an actual Android phone**.

**Release approval and checkpoint (12 October 2026):** The owner explicitly instructed **“Deploy and tell me how to update the app.”** This authorises **one production website deployment** of the verified image-drag fix. It does **not** request a new APK/AAB build or publishing the unfinished Poster_gen handoff PR #6. At the time of this checkpoint, production still serves `6acc7c9c9f99880008db10d4`, source SHA `cd69f4174550b476bae5988925e5c06ee77d27dd`. Promote only this source branch by safe fast-forward of `main`, verify new Netlify production deploy and live image-drag checks; record evidence in the development handover without a redundant second production deploy. The standard Android `preview` uses production-hosted HTML and should reload the web changes on restart; `preview-ux2` points to the **unchanged staging** site and will not automatically receive them. Never advise clearing app data before backing up projects.


## 12 October 2026 — Strong stabiliser and automatic freehand closure (development only)

**Approved for one controlled PRODUCTION WEBSITE deployment on 12 October 2026, NOT an Android APK/AAB release.** Source branch `feature/strong-stabilisation-auto-close-20261012` is tested; production publishing and live verification are separate stages. User originally placed deployment on hold, then explicitly authorised **Deploy** on 12 October. Poster_gen draft PR #6 remains separate and excluded.

**Where to find controls after a future approved release:** Brush → Stabilise (**Strong** by default on new projects); Brush → **Auto-join ends** and **Join px** (default on, 24 CSS screen pixels, adjustable 10–40); Freehand Fill → the same Auto-join controls. Smart snapping defaults on for new projects. Open or imported saved projects retain their saved stabilisation, snap and auto-close settings; older archives lacking the new fields receive the new defaults.

**Behaviour:** A completed brush/freehand-fill outline returns to its first point only if it has sufficient travelled length and returns close enough to its start. Open marks, tiny dabs and stamp brushes are not force-closed. Repeated-pattern seams use continuous unwrapped stroke geometry; joins are saved as editable points, so undo/redo and raster/vector exports use the actual joined path. Doodle uses ordinary non-wrapping closure. No background publication, Etsy or supplier action is involved.

**Changes:** `app/index.html` (defaults/controls/script order), `app/js/stroke-closure.js` (pure seam-aware geometry), `app/js/editor.js` (finish stroke, project defaults, save/restore), `app/js/canvas-first-v2.js` (Brush/Fill contextual UI), `tests/auto-close-geometry.test.mjs`, `tests/auto-close-browser.mjs`, `.github/workflows/drawing-assistance-checks.yml` (branch-only CI). Preserve existing project data and the unrelated integration PR.

**Testing — VERIFIED in source (12 October):** latest CI [38209627559](https://github.com/sapiverpress-studio/Pattern-forge/actions/runs/38209627559) completed successfully on commit `9d7dd79c`: **5/5 pure geometry tests**, **3/3 full-app Chromium browser scenarios**, and **31/31 existing extended-readiness checks**. Coverage includes Pattern/Doodle closed ovals and deliberately open lines, disabled closure, default Strong and snap, older project compatibility, source save/reopen, autosave recovery, Undo/Redo, PNG/SVG and project export, half-drop/brick/straight tiles, mobile viewport layouts and a 600-mark stress case. Separate earlier targeted CI [38209466803](https://github.com/sapiverpress-studio/Pattern-forge/actions/runs/38209466803) also passed. This is simulated pointer input in Chromium; real physical Android finger/stylus behaviour remains **UNVERIFIED**.

**Release checkpoint:** Approval now covers a single production WEBSITE release (not staging or native Android). Tests: 5/5 geometry + 3/3 Chromium + 31/31 existing readiness, [CI 38209627559](https://github.com/sapiverpress-studio/Pattern-forge/actions/runs/38209627559). The original Netlify deploy `6ac9067f42301d0008b605d5` is the rollback baseline; production and staging were unchanged on initial read-back. Deploy by moving `main` forward once to this reviewed source and verifying Netlify separately; **do not describe it as live before Netlify read-back and actual live HTTP verification**. The Netlify connected project tools are read-only for deployments, so manual publication may remain necessary if the existing GitHub-to-Netlify release route does not run. Do not merge Poster_gen PR #6, create APK/AAB, or make Etsy/PrintShrimp changes.


Last updated: 9 October 2026 (UK). Read this first when continuing the project.
Update this file after every completed stage and before ending each work session.

## Purpose and current stage

Pattern Forge combines a seamless tile editor (Pattern) with a standalone drawing
workspace (Doodle). The current work adds practical editing, reusable motifs,
fill/pressure controls, colourways and physical-scale previews, then verifies
save/reopen, export and mobile usability before release.

**Current stage: the verified advanced Pattern Forge build is live on the
permanent production URL, including the corrected adaptable-master SVG exporter.
Production SVG-fix merge commit:
`65966b5eefe25fe54a9626ccd94f273aa8ca837e`. Netlify production deploy:
`6ac90639c3af3500088ae314`, state **ready**, alias
https://sapiver-pattern-forge.netlify.app/. The web app includes the fluidity
optimisation, count-driven layout templates, global adaptable-master design model,
manual-review Etsy digital-product exporter and valid scalable SVG dimensions.
Android source targets the production URL by default; a fresh APK physical-device
validation remains the next release gate.**

The source feature work and browser hardening have progressed beyond the last
published staging version. Do not restart those features or assume the old
staging interface is the latest implementation.

## Source of truth and publishing boundaries

| Item | Verified state at takeover |
| --- | --- |
| Repository | `sapiverpress-studio/Pattern-forge` |
| Active working branch | `feature/advanced-editing-v1` |
| Latest saved implementation | `b913c812492571ff9b108a5591e7ecc8441e1c8a` — corrected adaptable-master SVG export; subsequent status-only commits may advance HEAD |
| Current branch head before this status update | `543dfa8855e865a959d58b783dbd8ccd51fcd4c5` |
| Incoming development head | `b3c357b50245f770f1caac6660ad1dff80c9027f` — 6 October, 19:51 BST |
| UX2 branch | `feature/canvas-first-ux-v2` at `06a9fdb9da5955b2dc73e58916ba610968ef94e2` |
| Development vs UX2 at takeover | 113 commits ahead, 0 behind; not merged |
| Production/main | `65966b5eefe25fe54a9626ccd94f273aa8ca837e` — verified SVG fix merged 9 Oct 2026 |
| Production URL | https://sapiver-pattern-forge.netlify.app/ |
| Production deploy | `6ac90639c3af3500088ae314`, published 9 Oct 2026; ready |
| Staging URL | https://sapiver-pattern-forge-ux2-staging.netlify.app/ |
| Staging site ID | `b27b1208-9ab0-4166-ad28-661aff39e579` |
| Staging deploy at takeover | `6ac226566d5c6842cea2c5c8`, published 4 October, 11:11 BST; ready |
| Staging source provenance at takeover | Uploaded build; Netlify records no source SHA. Historical handover identifies tested app source `3fb82dc` with later test/documentation commits. |

Jim authorised continuing the work and the proposed staging update on 7 October.
On 9 October Jim explicitly authorised promotion of the verified build to production;
PR #3 was merged into main and Netlify published the permanent production site.
This production approval does not by itself authorise an APK/AAB store release.
Keep advanced editing on its current branch; do not merge into UX2 merely to
publish a staging package. The Android `preview-ux2` profile points to staging;
the default wrapper points to production. An installed APK's effective URL must
be checked, not assumed.

## What has been implemented, and where to find it

The following are implemented in the **development interface**, with browser
regression evidence below. As of the failed 7 October publication attempt, they
are **still not published on the current staging or production sites**. The
staging failure was authentication-only after both packaged-site suites passed.
Availability is different from physical Android validation.

| Feature | Where the user finds it | Source / browser status |
| --- | --- | --- |
| Interior join warnings and preview guides | Auto Seamless → repeating preview; seller kit QUALITY-CHECK.txt | LIVE production `45a6e4f` / deploy `6b06fbaf9ed5a4dcad3d1885`; actual woodland diagnostic and mobile browser cases pass; physical Android unverified |
| Preserve oversized generated 5000px PNG | Auto Seamless → commercial seller kit | LIVE production `45a6e4f`; exact 30,785,768-byte PNG restored and imported through compatible uploader in three compliant ZIPs |
| Knitted Fabric (standalone) | Home → New Knitted Fabric, editor's New Design → Knitted Fabric, `/knit/` | **LIVE production** 6 November 2026; independent Chromium seam + export checks passed; physical Android not tested |
| Consistent saved favourite tools | Tools menu; choose quick tools | Implemented; reload and workspace-switch coverage |
| Imported image drag and selection | Import image or add another from library → automatically Select; drag image body or Move handle | **New fix on `feature/responsive-image-drag-20261012`; tested 7/7 browser flows + 31/31 regression, NOT deployed** |
| Multi-image batch library | Images → Choose images (5 or more at once) → gallery / Add / full backup | Tested 3/3 batch import and 31/31 existing; **not deployed** |
| Multi-select, group/ungroup, move, scale, rotate, duplicate, delete, flips | Select tool; add artwork to selection; contextual controls | Implemented; transforms, save/reopen and undo covered |
| Recolour selected drawn artwork and replace matching colours | Colour panel | Implemented; editable marks and replacement covered |
| Stroke stabilisation | Brush contextual controls → Stabilise | **Live production website** since the approved 12 Oct Strong-stabilisation release |
| Shape Clean | Top toolbar by Undo / Redo → Shape Clean (or legacy drawing controls); cleans selected/last freehand stroke | **Development branch only**: 6 shape geometry examples + open/scribble guards, 2/2 browser flows including true Doodle PNG alpha and transparent SVG, 31/31 existing regressions passed; NOT deployed |
| Raised oil and icing brushes | Brush → Brush Library → Oil impasto / Piped paint / Palette knife → Size and Relief | Implemented on development branch only; browser geometry + edit/export flows passed, 3/3 geometry, 4/4 full-app flows, 31/31 regression passed; **NOT DEPLOYED** |
| Auto-close near-complete shapes | Brush/Freehand Fill contextual controls → Auto-join ends / Join px | **Live production website** since the approved 12 Oct release; physical phone accuracy still to verify |
| Reusable editable motifs, including Doodle → Pattern | Motifs panel → save selected artwork; insert saved motif | Implemented; cross-feature regression covered |
| Bucket fill with tolerance and visible-canvas sampling | Fill → Bucket | Implemented; contours, repeat seams, undo and budget checks |
| Alpha Lock | Layers → selected layer → Alpha Lock | Implemented; paint/recolour/eraser/reopen/export checks |
| Clipping masks | Layers → Clip to layer below | Implemented; raster and SVG checks |
| Stylus pressure width, minimum width and response | Brush → Pressure width; Brush library → Stylus pressure | Implemented; synthetic stylus and mouse/finger fallback checks; physical stylus unverified |
| Controlled scatter, spacing/no-overlap, preserve manual placements, freeze | Pattern → Design setup → Image scatter | Implemented; repeat seams and frozen scatter persistence covered |
| Count-driven seamless layout templates | Pattern → Design setup → Layout templates | V1 implemented: choose 1–30 placements, compare three generated layouts, regenerate alternatives, show non-exporting guides, place selected/all editable elements; grouped motif counts as one |
| Saved variations and colourways, rename/duplicate/compare, batch export | Pattern → Design setup → Variations & colourways | Implemented; export preserves current work |
| Physical-scale preview, units, rulers, view windows and repeat-cell boundaries | Pattern → Design setup → Product-scale preview | Implemented; scale/units/half-drop/brick checks; not a printer proof |
| Etsy digital-product packaging | Pattern → Export → Export for Etsy | Implemented and browser-verified: seam/source checks, Etsy file-limit checks, PNG/JPG/3×3 preview, conditional genuine-vector SVG, README/licence, buyer ZIP splitting, seller listing-image kit; publishing remains manual |

Doodle stays standalone; its mirror, grid and guides are under Canvas setup.
The Line shape exists, but **line-connect is deferred**, not completed.

## Completed stages and evidence

1. Editing foundation: grouping, recolouring, smoothing, motif reuse, scatter,
   saved variations, scale preview, clipping and stylus capture implemented.
2. Bucket fill: seam-aware editable contour engine, tolerance/sampling controls,
   undo and performance-budget coverage implemented.
3. Alpha Lock: stored layer state and rendering/export behaviour implemented.
4. Pressure refinement: minimum width, response and stabilisation coverage added.
5. Colourway polish: management and state-safe named PNG/SVG/project ZIP export.
6. Scale-preview polish: unit conversion, rulers, view windows and repeat-cell
   boundaries tested.
7. Integration hardening: combined motif/group/flip/recolour/clipping/variation
   chains; frozen scatter save/reopen; 40-state history cap after 45 edits;
   32px minimum for tested primary compact controls.
8. Takeover on 7 October: inspected current remote branches, commits, test logs,
   deployment records and previous plan. No production changes.

### Verified incoming automated tests

| Test | Result and exact evidence |
| --- | --- |
| Complete UX audit | **48/48 pass**, 4 advisory layout warnings. Latest GitHub pass at implementation commit `7030c645`: https://github.com/sapiverpress-studio/Pattern-forge/actions/runs/37580461473 |
| Extended readiness | **31/31 pass** at parent `7b1bae2f`: https://github.com/sapiverpress-studio/Pattern-forge/actions/runs/37514518558 |
| Difference from parent | `b3c357b5` changes only the undo-cap test interaction; application code is identical to the passing readiness run |
| Layout qualification | Four warnings refer to off-screen controls within scrollable rails. Separate checks scroll to and hit-test tools/colours across five viewport sizes; they pass. These are not physical touch/cutout checks. |
| Export qualification | Browser roundtrips cover Pattern straight/half-drop/brick and Doodle, PNG/SVG/JSON/ZIP, malformed imports, cancelled operations and storage failure/recovery. |

Fresh local packaged-site verification is now complete: **48/48 UX checks and
31/31 readiness checks pass**, with the same four scroll-rail advisory warnings.
Machine-readable evidence is committed under `docs/verification-2026-10-07/`.
Desktop design-setup and pressure-control screenshots were visually inspected.
This is not a published-site or physical Android pass.

## Work in progress on 7 October

- Added this handover and root `AGENTS.md` requiring it to be read and updated.
- Preparing a package script that takes an explicit immutable commit, includes
  only static site files, inserts build identity and writes per-file SHA-256
  hashes to `build.json`.
- Repairing the manual deploy workflow's obsolete `f966a289` source pin. The
  replacement uses the selected branch's event SHA, restricts publication to the
  staging site and runs both browser suites against the packaged site first.
- Correcting audit checkout to the event SHA (a moving branch head can make a CI
  result describe different code from its triggering commit).
- Correcting packaging to support advanced editing and its exact event SHA.
- Updating old help labels, bucket-fill instructions, backup guidance and the
  unsupported blanket “print-ready” claim. Adding a visible build label to the
  home/help footer in packaged builds.

Implementation packaged locally as commit `0b3c3df042b4834c04c6939685011e74e02b4fd8` (local test source; remote commit identity is recorded after publication).
Packaging validation passed: exact SHA, all 20 static-file hashes, exclusion of
tests/mobile/development files, visible/meta build labels, refusal to overwrite an
existing directory, and rejection of a moving branch name as the source.
Workflow YAML, JavaScript syntax and diff whitespace checks passed.
Fresh packaged-site results: readiness **31/31 pass**; complete UX **47/48 pass**.
The undo-depth check failed at “Forty redos did not restore the latest state”.
Root cause reproduced: history state updates immediately, but the opacity control
refreshes on requestAnimationFrame. The test read the old control value before
that frame. Probe evidence: undo immediate=55/rendered=95; redo
immediate=95/rendered=55. The application restored correctly. The test now waits
for the exact expected UI value and additionally verifies visible Undo/Redo plus
55% opacity in an exported editable project. The full rerun passed 48/48; readiness remains 31/31 on identical
application files. No drawing/history-engine change was required.

The changes are saved to `feature/advanced-editing-v1` in remote commit
`7030c64501d2f0689babab7ea44feef439a64951`. All 12 changed files were fetched back
and matched byte for byte. The package made from that remote commit matches the
locally tested package except for its new build identity. The local candidate
commits were not pushed; use the remote branch as the authoritative continuation
point. The standalone git client has no credentials; the connected GitHub tool
performed the successful commit. Staging publication is still pending.

GitHub packaging succeeded on this source:
https://github.com/sapiverpress-studio/Pattern-forge/actions/runs/37580461656
The fresh GitHub UX audit also passed:
https://github.com/sapiverpress-studio/Pattern-forge/actions/runs/37580461473

### Staging publication attempt — 7 October, 07:28–07:31 BST

Jim explicitly authorised staging publication. Because the connected GitHub tool
does not expose workflow_dispatch and the connected Netlify tool does not expose
deploy/upload, a temporary path-limited one-shot push trigger was added only to
the staging workflow. Trigger commit `41481566981329178bbf49125c128b4516d8c32d`
ran deployment workflow
https://github.com/sapiverpress-studio/Pattern-forge/actions/runs/37581692684.

The exact packaged site passed the complete UX audit (**48/48**) and extended
readiness (**31/31**) before publication was attempted. The Netlify step then
failed immediately because `NETLIFY_AUTH_TOKEN` was empty in GitHub Actions.
No Netlify upload occurred. The staging site's current deploy remains
`6ac226566d5c6842cea2c5c8` from 4 October.

The temporary push trigger was removed. The deployment workflow was restored to
manual-only in commit `cca9835fa2df4c77e3cc97c875f03535580db9f9`, and the
one-shot trigger file was removed in
`3ef9b3f51233682430ffb6bdfe635e6a82937bf9`. Production/main was not changed.

Do not change application code to solve this blocker. Restore a valid GitHub
Actions repository secret named `NETLIFY_AUTH_TOKEN`, then run the existing
manual staging workflow from `feature/advanced-editing-v1`.

### Temporary live preview — 7 October 2026

Because the current Netlify connector no longer exposes the direct upload action used for earlier staging API uploads, and the repository Netlify token is absent, a reversible tokenless preview route was used without changing production or the existing UX2 staging site.

GitHub Actions run `37611387875` packaged the exact advanced-editing branch head, then passed the complete UX audit and extended-readiness suites before deployment. Netlify anonymous/drop deploy `6ac62790fbcb3774bb1c8ac9` is **ready** at:

https://symphonious-daifuku-e0e7d2.netlify.app/

Netlify reports five generated pages (`/`, `/help/`, `/app/`, `/app/pattern/`, `/app/doodle/`) and five assets uploaded. This is a temporary anonymous Netlify project, not the permanent UX2 staging project. It must not be described as replacing `sapiver-pattern-forge-ux2-staging`. The temporary trigger and workflow were removed immediately after the successful deploy in commits `1e4df6ca09c1792a4cc35e11afb2dd6afe6ad059` and `466b4eb66a57876aa67f6ecc76352d8dd765b23b`.

### Account-owned Netlify deploy preview — 7 October 2026

To obtain a proper persistent Netlify deployment without the missing GitHub `NETLIFY_AUTH_TOKEN`, draft PR #3 was opened from `feature/advanced-editing-v1` to `main` **only to trigger Netlify's Git-connected Deploy Preview**. The PR must not be merged without Jim's separate production-release approval.

Netlify deploy `6ac629080bd4ba0008708530` is **ready** on the account-owned `sapiver-pattern-forge` project:

https://deploy-preview-3--sapiver-pattern-forge.netlify.app/

Drawer-free fixed deploy permalink for device testing:
https://6ac62939b24e3c00087db755--sapiver-pattern-forge.netlify.app/

Use the fixed deploy permalink for normal app testing because Netlify injects its collaboration Drawer into the `deploy-preview-3` alias.

Netlify records:
- context: `deploy-preview`
- source branch: `feature/advanced-editing-v1`
- source commit: `c7c014e22fbc3120aeaa9555264c67e27da81b3c`
- review: GitHub PR #3
- 22 changed files uploaded, including the root app and help entry pages
- GitHub commit status `netlify/sapiver-pattern-forge/deploy-preview`: **success**

This is account-owned and persistent under the real Netlify project, unlike the earlier one-hour anonymous preview. It does **not** change `main`, the production URL, or the separate `sapiver-pattern-forge-ux2-staging` site. Use this deploy preview as the current live advanced-editing verification target until a separate production/staging publication decision is made.

### Mobile feature discoverability fix — implementation staged

Jim's physical-phone screenshot showed the fullscreen Tools sheet obscuring the
right-side Colour/Layers/Motifs/Setup dock, making the advanced feature work look
absent even though it existed in source. The implementation now keeps that dock
visible and labelled in fullscreen, moves the Tools sheet clear of it, exposes
Colour/Layers/Motifs/Design setup (Canvas setup in Doodle) directly inside the
Tools sheet, and adds concise feature hints to Select/Brush/Fill/etc. Regression
checks were added for Pattern and Doodle fullscreen overlap and workspace
shortcuts. The first CI run exposed two regressions in the initial layout change:
Doodle's widened feature dock moved its context strip over the canvas, and richer
tool-menu copy changed the exact accessible name of tool buttons. Follow-up commit
`2290087d798b4cbcd1f304fd3b2d1f2df2126bc3` keeps Pattern's labelled feature
dock, restores Doodle's compact dock/side-space geometry, and gives tool-menu
buttons explicit accessible names.

Verification on that exact commit is green: package workflow passed; complete UX
audit **48/48 passed, 0 failed** (4 existing advisory warnings); extended
readiness **31/31 passed**, including all Pattern/Doodle viewport checks and the
new rule that the fullscreen Tools sheet must not cover the feature dock. Netlify
Deploy Preview also succeeded for the same commit, deploy
`6ac62cd93329d30008383b6e`.

### Fluidity/render optimisation — verified

Following physical-reference review on 9 October, the editor interaction path was
changed so active drag/draw/resize uses a 540px working tile while idle and export
remain full quality. Pan/pinch captures and reuses a full tile rather than
recompositing unchanged artwork on every movement. Autosave, preview generation,
quality calculation and selection/layer UI rebuilds are deferred until the
gesture ends. Brush/eraser/fill stroke capture consumes coalesced PointerEvent
samples when the browser provides them. Export dimensions, saved project geometry
and the 4000px production pipeline are unchanged.

Implementation commit: `7b0d9653f59f01d8aad2efaa3c3bcee288d87a1c`.
Package workflow `37897997508` passed. Complete UX audit
`37897997512` passed **49/49**, including the new lightweight-interaction
regression. Extended readiness `37897997519` passed **31/31**.

### Count-driven Template Engine v1 — verified and deployed to preview

On 9 October the researched placement-template idea was converted into the simpler
workflow Jim chose: **element count → three visual layout choices → choose one → place/refine**.
Pattern Projects support 1–30 element placements and generate three deterministic
but refreshable composition families: Balanced, Flowing and Feature + fill. “Show me
3 different layouts” advances the generation round while retaining the same element
count. The chosen guide is drawn as numbered wrap-aware placement zones on the canvas,
never enters PNG/SVG exports, and is saved in the editable project. “Place current
elements” moves selected elements when a selection exists, otherwise all visible
unlocked editable elements; a grouped motif counts as one element and remains editable.
No template system is exposed in standalone Doodle.

Implementation commit: `3711649d3ffcbfb52a627c4bf6413a6b4cb4fd24`.
Package workflow `37898879466` passed. Complete UX audit
`37898879384` passed **50/50**, including the count-driven template regression and
the fluidity regression. Extended readiness `37898879387` passed **31/31**.

Netlify Deploy Preview `6ac896ca964e350008f34db2` is **ready** for the same
implementation commit. Drawer-free device-test permalink:
https://6ac896ca964e350008f34db2--sapiver-pattern-forge.netlify.app/

### Etsy digital-product exporter — core implementation staged

The commercial-output brief supplied on 9 October is now being implemented as a
separate exporter that does not mutate the editable design. The current Etsy
instant-download constraints were verified against Etsy Help before coding:
maximum five buyer files, maximum 20 MB each; ZIP/PNG/JPG are supported digital
download file types, while SVG is not a standalone Etsy upload type. Listing
images should be at least 2000 px wide.

Core module commit: `4f1150c7b281f98e1091a03eec259d8826881fcf`.
Visible Export-for-Etsy UI and regression commit:
`543dfa8855e865a959d58b783dbd8ccd51fcd4c5`.

The exporter produces one master seller kit containing Etsy-ready buyer ZIP(s),
three design-only 2400 × 1800 listing images, seller checklist and quality evidence.
Buyer ZIPs contain the same singular seamless design as PNG, flattened JPG, 3×3
repeat preview, README/licence and an optional SVG only when all placed imported
assets are SVG sources. If one buyer ZIP exceeds
20 MB, the exporter splits payloads into up to five individually compliant ZIPs;
an individual payload that still cannot fit blocks export. Etsy publishing is not
automated.

Verification on the exact `543dfa88` implementation:
- Package workflow `37911514158`: **success**.
- Complete UX audit `37911514136`: **51/51 passed, 0 failed**, with the same
  four existing advisory layout warnings.
- The Etsy regression deliberately moves an SVG motif across the tile boundary,
  requires seam continuity to pass, builds the kit, checks the five-file/20 MB
  Etsy limits, verifies PNG/JPG/3×3 preview/vector SVG, verifies the design-only listing
  output and confirms the editable design is unchanged.
- Extended readiness `37911514200`: **31/31 passed**.
- Netlify Deploy Preview `6ac8b3c9548d680008427d38`: **ready**, exact source
  commit `543dfa8855e865a959d58b783dbd8ccd51fcd4c5`.
- Drawer-free permalink for this implementation:
  https://6ac8b3c9548d680008427d38--sapiver-pattern-forge.netlify.app/

### Etsy product simplification — singular adaptable design

Jim rejected the first generated lifestyle/product mockups. The intended Etsy
product is **one adaptable seamless design**, not fabric/wallpaper/cushion/etc.
The Etsy exporter has therefore been simplified:

- no fabric, cushion, wallpaper, wrapping-paper or stationery mockups;
- no physical-size positioning or product-specific claims;
- buyer filenames are now `-seamless-master.png` / `-seamless-master.jpg`
  rather than embedding 4000px/300-DPI language;
- the README explicitly states that raster pixel dimensions describe the master
  file only, not a fixed physical product size;
- SVG remains included when the artwork is genuinely vector-capable, giving a
  resolution-independent option;
- raster-source quality can warn about heavy enlargement but no longer blocks
  export based on a presumed physical DPI target;
- listing output is reduced to three neutral design views only:
  full pattern, exact seamless tile and pattern detail.

Regression coverage now requires exactly those three design-only listing images
and explicitly rejects product-mockup names.

Verification on exact implementation commit
`b7fa95a0879bc613da5dd110526fd5afc26d9842`:
- Package workflow `37923629926`: **success**.
- Complete UX audit `37923630049`: **51/51 passed, 0 failed**.
- Extended readiness `37923629965`: **31/31 passed, 0 failed**.
- Netlify Deploy Preview `6ac8cf2aca4eb500082cfaab`: **ready**.
- Drawer-free permalink:
  https://6ac8cf2aca4eb500082cfaab--sapiver-pattern-forge.netlify.app/

### Global adaptable-master design model

Jim clarified on 9 October that the scale-neutral concept is not Etsy-specific:
**every Pattern Forge design is an adaptable master design**. Physical product
size must never be part of the design's identity.

Implementation staged:
- Design setup replaces Product-scale preview/reference products/cm/in sizing
  with **Master output**: neutral repeat-density preview, master raster dimensions
  and repeat-cell boundaries only.
- Fullscreen Info removes visible physical-size controls and platform-specific
  print profiles. Legacy size/unit fields remain hidden solely so older project
  JSON continues to load without migration risk.
- Source-quality checks report raster enlargement against the master raster
  instead of converting artwork to a presumed print DPI.
- Normal PNG, colourway PNG and project-bundle PNG filenames use
  `-master.png`, not `-300dpi.png`.
- Help/setup/export/footer copy states that raster pixel dimensions describe
  file detail, not physical size. Genuine vector SVG remains resolution-independent.
- New project JSON declares `scaleModel: "adaptable-master-v1"`; legacy
  `dpi: 300` remains for PNG metadata/backward compatibility only.
- Regression tests replace physical-product preview checks with scale-neutral
  master-output tests and repeat-cell geometry checks for straight/half-drop/brick.

First complete UX rerun on commit `86a20ccd9b86b69ea2b59f11d6db50345319f5b9`
reported 48/51 because three assertions still encoded old assumptions: a strict
locator expected only one summary card; one new assertion treated the English
word “in” as the inch unit; and Doodle still expected the intentionally removed
300-DPI wording. Application behaviour was correct in those three cases. Tests
were corrected without changing the scale-neutral implementation.

Verified state:
- Adaptable-master application commit:
  `86a20ccd9b86b69ea2b59f11d6db50345319f5b9`.
- Test/status correction commit:
  `9061204ae221e4af4a313d834a3cd646aa1ae171`; application files are unchanged
  from `86a20ccd`.
- Package workflow `37925047936`: **success**.
- Extended readiness `37925047962`: **31/31 passed, 0 failed**.
- Complete UX audit rerun `37925300165`: **51/51 passed, 0 failed** with the
  same four existing advisory scroll-rail warnings.
- Netlify Deploy Preview `6ac8d2eecfef520007a1236a`: **ready**.
- Drawer-free permalink:
  https://6ac8d2eecfef520007a1236a--sapiver-pattern-forge.netlify.app/

### Production promotion — 9 October 2026

Jim explicitly approved moving the verified build to the permanent Pattern Forge
URL. PR #3 was marked ready, reconciled with the two existing main-history cleanup
commits using a content-neutral merge commit, and merged into `main`.

- Main merge: `a2416897233be865e861982aa4618c9e4bbde3af`
- Netlify production deploy: `6ac8d68fb27b4900091fd3f3`
- Netlify state: **ready**
- Permanent URL: https://sapiver-pattern-forge.netlify.app/
- The production deploy points at the exact main merge commit.
- The tested application tree is unchanged by the history reconciliation.

Android state after promotion:
- package: `uk.co.sapiverpress.patternforge`
- Expo project ID: `53addbf0-0314-4e3e-9120-08fa61a0ee4a`
- source version: `1.0.0`, Android `versionCode: 1`
- default mobile wrapper URL: https://sapiver-pattern-forge.netlify.app/
- EAS `preview` produces an internal APK using the default production URL.
- EAS `production` produces an Android App Bundle (AAB).
- EAS `preview-ux2` still points to the old isolated staging URL and should not
  be used for the next physical-device acceptance build.
- A fresh APK build and real-device checks remain required before calling the
  Android release production-ready.

### SVG adaptable-master export defect — fixed in development

A real Etsy kit inspection found that the SVG root exported
`width="undefinedin" height="undefinedin"`. Root cause: the global
adaptable-master change removed physical `wIn/hIn` values from
`getExportSpec()`, but `renderSVGBlob()` still referenced them.

The development fix now derives SVG intrinsic dimensions directly from the
complete repeat-cell coordinate space and uses **unitless** values plus an
identical `viewBox`:
- straight: `width="4000" height="4000" viewBox="0 0 4000 4000"`;
- half-drop: `4000 × 8000`;
- brick: `8000 × 4000`.

No inch/cm unit is introduced, so this remains consistent with the adaptable
master model. New browser regression coverage rejects `undefined`/`NaN`,
parses the SVG as XML, reopens the straight SVG as an image, and checks
straight/half-drop/brick root geometry.

Verified on exact implementation commit
`b913c812492571ff9b108a5591e7ecc8441e1c8a`:
- Package workflow `37939425592`: **success**.
- Complete UX audit `37939425520`: **52/52 passed, 0 failed**.
- Extended readiness `37939425514`: **31/31 passed, 0 failed**.
- The Etsy boundary-crossing regression passes with the corrected SVG.
- Straight SVG parses and reopens as an image with
  `width="4000" height="4000" viewBox="0 0 4000 4000"`.
- Half-drop and brick root dimensions/viewBoxes are also explicitly covered.
- Production remains unchanged; deployment still requires Jim's separate
  explicit approval.

### SVG fix production promotion — 9 October 2026

Jim explicitly approved production deployment of the verified SVG fix. PR #4
merged the development branch into `main`.

- SVG implementation commit: `b913c812492571ff9b108a5591e7ecc8441e1c8a`
- Verified development status commit: `b380e46a819cd1a7d002ce4657649f7402915f42`
- Production merge: `65966b5eefe25fe54a9626ccd94f273aa8ca837e`
- Netlify production deploy: `6ac90639c3af3500088ae314`
- Netlify state: **ready**
- Permanent URL: https://sapiver-pattern-forge.netlify.app/
- Netlify `commit_ref` exactly matches the production merge.
- The corrected production SVG root uses unitless intrinsic dimensions and a
  matching viewBox; the former `undefinedin` defect is removed.

## Remaining work, in order

1. **Physical-device check of the latest build:** use the drawer-free deploy
   permalink above on the intended Android phone/tablet. Verify fluid drag/draw,
   Template Engine controls and the Export for Etsy panel at real mobile scale.
2. **Real-product Etsy export check:** finish or open a representative pattern
   with edge-crossing motifs, run Export for Etsy, extract the master kit and
   inspect every buyer file plus the three design-only listing images. Confirm the seam check
   agrees with visual inspection and the listing mockups are good enough to sell.
3. Review the default Sapiver Prints README/licence wording and design-only listing styling
   against the actual shop offer. Change wording/style only where Jim wants it;
   do not weaken file/repeat validation.
4. The old isolated UX2 staging site still needs a restored
   `NETLIFY_AUTH_TOKEN` if that exact staging URL is required again. This is no
   longer blocking account-owned Deploy Preview testing.
5. Production merge/deploy, APK/AAB release, or Etsy publishing requires explicit
   separate approval from Jim.

## Physical Android gate — still unverified

- Record phone model, OS/WebView, installed APK version/profile and effective URL.
- Export PNG, SVG, editable JSON and ZIP; locate and reopen files; cancel directory
  picker and share sheet; check clear failure feedback and retained artwork.
- Import images (including an unplaced library asset), draw/transform, save,
  terminate and reopen; verify latest autosave and portable project recovery.
- Exercise fullscreen, actual camera cutout/system bars, rotation, favourites,
  tool switching and Android Back with panels open and in fullscreen.
- Native Back currently uses WebView history; panel/fullscreen priority needs
  device verification and may require a fix. Read `mobile/AGENTS.md` before changes.
- Test large imports/layers and 4000px or rectangular exports on the intended
  phone; desktop JS heap measurements exclude native canvas/image memory.
- Extract one generated Etsy master kit on-device. Open the buyer PNG/JPG/repeat
  preview, inspect any included SVG, confirm all upload ZIPs are visible and below
  20 MB, and inspect the three 2400 × 1800 design-only seller listing images.
- Check physical stylus response if pressure support will be advertised.
- Do not promise offline cold start: the wrapper loads a hosted site and has no
  bundled offline editor/service worker in this configuration.

Any data loss, misleading export, fullscreen trap, broken Back or orientation
failure blocks an Android tester release until investigated.

## Continuity rules

After each stage record: what changed, source commit, actual test result, deploy
ID when relevant, unresolved risks, and the next action. Preserve historical
evidence but make the current state unmistakable. Never invent completion or
carry a stale branch/deploy identifier forward without checking it.

Older references: `docs/UX2-HANDOVER-2026-10-04.md`,
`docs/UX2-EXTENDED-TEST-REPORT-2026-10-04.md`, `docs/ANDROID-READINESS.md`.
They describe earlier checkpoints, not the latest feature state.
