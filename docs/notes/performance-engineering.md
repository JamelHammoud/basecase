# Engineering calculations performance

## Supplier quantity tier selection

The app-wide source search found one applicable-tier selector, `orderTotal` in `src/utils/supplierOffers.ts`. Build's offer rows call it through `compareOffer`. Purchasing totals, CSV exports and Study purchasing grades use it through `comparePurchasing`.

Previously each nonzero, known order quantity filtered every break into a temporary array, sorted the retained tiers and read the first entry. The replacement scans the original breaks once and retains one winning reference. For an offer with 32 eligible tiers, the validator's current maximum, this removes one 32-reference result array and the sort. Both versions inspect all 32 thresholds. The new version makes at most 31 winning-threshold comparisons. Strict replacement preserves the first entry for equal thresholds, though stored evidence rejects duplicate thresholds. Source evidence remains untouched.

These are source-derived operation counts, not latency or heap measurements. No UI speedup or platform timing is claimed. The seven additional `supplierOffers.test.ts` cases exercise the real BOM, remaining-pack conversion, comparison and CSV export with ascending, descending and mixed thresholds, exact and intermediate quantities, free prices, missing tiers and overflow. Existing purchasing tests retain zero-demand and corrected-packaging coverage. There is no UI or workflow change.

Before merging current main, the November 27 changed-file check passed formatting, lint, docs, all 393 site pages and types. Related tests reported 315 passing files, one skipped file and one failing file, with 2,735 passing assertions. The failure was `studySourcingRun.test.ts`, which expected purchasing completion after generating observations from the current clock. Its shared `sourcingFixtures.ts` sets arrival latest to November 25, so the comparator correctly reported stale arrival on November 27. The selector does not change arrival checks. Merged repair [#2160](https://github.com/JamelHammoud/basecase/pull/2160) now pins the capture test's clock to `SOURCING_TIME` and restores real timers after the test. No test exclusion or fixture edit was made in this refinement.

Review verification on the merged head passed the same four-file `check:changed` selection, including formatting, lint, docs, all 393 site pages and types. Related tests passed 316 files and 2,736 tests, with one existing skipped file and test, in 59.71 seconds. This includes the seven new pricing cases and the repaired Study capture test. The log is `scratch/review-2161-check.log`.

## Whole-price formatters are prepared on first use

The app-wide search found `createMoney` in the currency store and the Settings currency-option builder. Settings builds labels for all 30 supported currencies using only the symbol and name. Previously those labels constructed 60 `Intl.NumberFormat` objects, including 30 discarded whole-price formatters. They now construct 30 exact formatters. Each money object prepares at most one additional formatter if a whole-price consumer uses it. There is no shared cache or change to rate ownership.

`src/utils/currency.test.ts` instruments the native formatter constructor. It checks 30 constructions after creating all currency labels and using exact, raw and plain formatting. Repeated whole-price calls across every currency raise the total to 60, without further constructions. Output matches native whole-price formatting for zero, negative, fractional, large, NaN and infinite values, including entered prices. Existing tests cover converted prices, rate refreshes and BOM CSV, Markdown and agent text.

These are deterministic construction counts, not latency or heap measurements. The change does not remove the exact formatters needed for currency symbols. There is no screen or workflow change.

Local verification on November 17 passed the isolated currency file's five tests, formatting, lint, TypeScript, site copy and documentation checks. The source-related selection ran 470 files, with 463 passing, one skipped and six failing. It passed 3,198 tests and failed 15. Fourteen failures hit the existing five-second timeout in `cases/slots.test.ts`, `cases/terrain.test.ts`, `cases/handoffGoal.test.ts`, `skills/kitTransitions.test.ts`, `sim/fixtures/passiveParity.test.ts` and `classroom/grading.test.ts`. The remaining classroom assertion received 15 completed runs instead of 20 after the seed-batch timeouts. Other work was running on the host. These observations do not establish a baseline cause. No timeout, retry or quarantine changed.

## Board placement preparation

A production-bundle probe used Chrome 157.0.8103.79 on arm64 macOS, with two and 32 repeated XL330 modules and a 100 × 80 × 1.6 mm carrier. Each module had an explicit three-pad JST placement. The probe called the shipped electrical worker through its normal request/reply protocol, using the catalog servo and header GLBs. Each row is one observation with a fresh worker. They are samples, not latency or memory bounds. Other work was running on the host.

| Modules | Placement | Candidates | Geometry preparation | Prepared triangle bytes | Preview preparation | Preview transfer bytes |
| --- | --- | --- | --- | --- | --- | --- |
| 2 | 13.4 ms | 829 | 128.5 ms | 1,830,240 | 3.1 ms | 38,592 |
| 32 | 127.6 ms | 38,560 | 316.5 ms | 29,283,840 | 24.0 ms | 608,832 |

Both searches placed every connector without a clearance or preparation blocker. Prepared triangle buffers stayed inside the worker. Scene JSON was 1,616 and 18,490 UTF-8 bytes. The shared input GLBs totaled 130,396 bytes. These describe cloned input contents, not the browser's internal wire encoding. Preview position and index buffer sizes are actual transferred byte lengths. Placement replies retain ordinary projection data, while inspection returns findings and scalar metrics.

Measured synchronous `postMessage` dispatch was 0 to 0.4 ms. Placement round trips, including worker startup and imports, were 239.2 and 310.3 ms. Inspection round trips were 142.3 and 366.3 ms. Preview round trips were 4.8 and 25.7 ms. The interaction-thread conversion into the existing renderer's number-array mesh contract took 0.3 and 7.1 ms. Heavy bores, placement and clearance work remained in the worker.

Chrome's `Runtime.getHeapUsage` was sampled after explicit collection before work, while holding the converted preview and after releasing it. Active-preview heap deltas were 193,796 and 1,265,964 bytes. After release, deltas were 115,004 and 2,360 bytes. Backing-storage deltas after release were 9 and 0 bytes. No workers remained after either job. These renderer samples include initialization and instrumentation costs. They exclude full-app rendering, GPU memory and whole-process RSS. They do not establish a leak bound across repeated edits. The currently displayed mesh intentionally remains live until replaced.

An earlier Node-only probe measured 4.72/74.74 ms placement and 78.51/209.42 ms preparation before derived header meshes and final assembly evidence were included. It did not measure browser dispatch or transferable previews, so it is not the current feature baseline. Raw browser observations and the throwaway probe are retained in the task handoff. There is no earlier shipped board-placement baseline.

Implementation: [Engineering calculations](../guide/build.md#performance-engineering-calculations). Shared requirements: [Performance](../guide/performance.md).

## Axis rotations allocate only their result

The whole-app search found two callers of the shared Rodrigues calculation: direct `rotateAbout` in swing-torque sweeps and prepared `rotationAbout` in payload poses. The calculation now holds its three perpendicular components as scalars instead of constructing a cross-product array. Each rotation still returns a fresh vector and keeps the previous multiplication and addition order. No caller or sampling policy changes.

A scratch Vitest probe counted calls through both entry points while running complete payload maps and a default torque sweep. An all-revolute six-link arm with 300 samples made 17,100 rotations. A twelve-link arm with 600 samples made 133,200 rotations. The default −90° to 90° sweep made 37 rotations. The previous helper constructed one temporary cross-product vector per rotation, so these fixtures remove 17,100, 133,200 and 37 temporary arrays respectively. Counts were measured on macOS arm64 with Node v26.13.0. They are source allocation counts supported by measured call counts, not heap measurements, timings or complete Checks latency measurements.

`payloadRotation.test.ts` compares both rotation entry points exactly with the previous formula across zero and nonunit axes, signed zeros, tiny and overflowing coordinates, nonfinite values and multiple turns. Its existing comparisons retain complete mixed-joint pose and payload-map coverage, later source edits and floor rejection. Existing `swingTorque.test.ts` checks complete sampled torque maxima. No UI, user action or screenshot state changes, so the existing torque and Payload help articles remain unchanged.

## Axis distances use scalar products

A whole-app search found one tuple-based point-to-axis cross-product distance helper, `utils/engineeringMath.ts`. Servo alignment, wheel contacts, agent interface checks and planned-joint matching share it. The separate `three/analysis/lineDistance.ts` prepares a line projection with retained Three.js workspaces and already avoids per-query vectors. Its degenerate-line behavior differs and stays unchanged.

The tuple helper previously allocated one offset vector and one cross-product vector per query. It now calculates those six scalar components directly and passes the same three products to `Math.hypot` in the same order. For 300 and 600 queries, temporary three-coordinate arrays fall from 600 and 1,200 to zero. These are source-derived allocation counts, not measured timings or complete Checks latency measurements. Axis normalization remains the caller's responsibility.

`engineeringLineDistance.test.ts` compares exact outputs with the former calculation for 1,800 generated point, origin and axis combinations, 300 later edits and 448 exceptional combinations. It checks source preservation, nonunit and zero axes, signed zero, subnormal values, overflow, infinities and NaN. Existing engineering output, wheel-contact and agent interface tests retain consumer coverage. No timeout, retry or quarantine changes apply.

No labels, controls, verdicts, user actions or screenshot states change. The existing Servo torque and sizing and Checks in the Build tab help articles remain accurate.

Validation on macOS arm64 with Node v26.13.0 passed the corrected test's changed-file check, including formatting, lint, site copy, types and both tests. The initial four-file check passed documentation, site copy and types, but caught a test nesting limit that was then fixed. Its broad related selection completed in 202.61 seconds with 2,446 passing tests, 22 failures across ten files and one skipped file and test. The failures were 20 timeouts and two classroom count assertions reporting 15 rather than 20 after seed groups timed out. The timeout files were `classroom/grading.test.ts`, `cases/caseBuilder.test.ts`, `cases/contactProbes.test.ts`, `cases/slots.test.ts`, `cases/terrain.test.ts`, `cases/worldImportRuns.test.ts`, `reality/bodyFit.test.ts`, `strength/lightenPipeline.test.ts`, `skills/kitTransitions.test.ts` and `utils/armSizing.test.ts`, all under `src/`. Lighten reached 30 seconds and the others reached five seconds. This shared-host run is not evidence of clean broad-suite validation or a proven cause for those failures. No retries, timeout changes or quarantine entries were added. Logs remain in `scratch/check-axis-distance.log` and `scratch/check-axis-distance-correction.log`.

## Robot attachment bounds compare directly

`engineeringReadings.test.ts` covers nearby unassigned parts, distant scenery, dynamic objects and independent robot loads through complete engineering reports. A scratch comparison matched complete body results against the previous implementation across 60 cases. Fixtures used all three axes, both directions, gaps of 0, 49.999, 50, 50.001 and 100 mm, reversed part order, dynamic exclusions and later bounds edits. It also checked that grouping preserved its inputs.

Two growing-chain fixtures used 300 and 600 unassigned solids in reverse order, each 10 mm wide with a 50 mm gap. Instrumenting axis-array `every` calls measured 45,150 and 180,300 before, and zero after. Complete body results matched. Each comparison now avoids its three-element axis array and callback. The number and order of bounds comparisons remain unchanged, including the quadratic worst case in nearby-part growth.

Measurements used scratch Vitest on macOS arm64 with Node v26.13.0. These are operation counts, not timings or complete Checks latency measurements. No timing assertion or permanent test was added. The Weight and center of mass help article was checked against the unchanged grouping rule and controls. No screen state or help step changed.

## Box corners allocate only their results

The whole-app search found one box-corner constructor using nested temporary axis arrays, `utils/engineeringMath.ts`. Its consumers are Payload hand-point selection and joint-support span measurement. Other eight-corner loops already select coordinates directly. The motion-hardware mesh loop constructs a four-corner mounting pattern, rather than a box.

Each box previously constructed one X array, two Y arrays and four Z arrays, alongside the eight returned tuples and their outer array. Direct construction removes those seven temporary arrays and eight pushes per box. The nine returned arrays remain independently owned on every call. These are code-derived allocation counts, without a timing measurement or a claim about complete Checks latency. Input coordinates are copied without arithmetic, retaining signed zero, nonfinite values, coincident bounds and reversed bounds.

Existing `payload.test.ts` covers complete Payload rows, stronger actuators, the injected payload sampler and non-arm exclusion. `engineering.test.ts` covers sound and unsupported joints through the complete report. No new browser behavior, control, label or screenshot state changes. No quarantine or test-policy change applies.

Local verification on macOS arm64 with Node 26.13.0 passed formatting, lint, docs, site copy and types. Related selection ran 363 files in 102.84 seconds, with 361 passing, one skipped and one failing. It passed 2,277 tests. The two-arm Hand Off case in `cases/slots.test.ts:113` exceeded its existing 5,000 ms deadline. Isolated checks of that file passed all six tests with the original helper in 884 ms and the refined helper in 741 ms. These file durations include import and setup. This isolates the observed timeout from a repeatable result failure, without establishing its cause or complete Checks latency. The baseline log stays in `scratch/box-corners-baseline-check.log`. No deadline, retry or quarantine was changed.

## BOM categories group rows once

`bomCategories.test.ts` compares complete ordered groups and purchase summaries against the previous per-category filters across 100 generated lists and their edits. Coverage includes empty categories, reversed rows, changed categories, repeated references, unpriced lines, zero prices, estimates, warnings, stale prices, source preservation and independent result arrays. Existing `bom.test.ts` and `buyLine.test.ts` retain BOM export and purchase integration coverage.

A scratch Vitest comparison matched complete Markdown and agent text exports against the previous implementation for 100 generated lists with zero to 297 rows distributed across all nine categories. Getter-count fixtures with 300 and 600 rows reduced category reads from 2,700 and 5,400 to 300 and 600 per grouping call. The Build purchase list and both grouped export formats share this pass. CSV retains its existing ungrouped row traversal. Category order and subtotal arithmetic are unchanged.

Measurements ran on macOS arm64 with Node v26.13.0. These are operation counts, not timings or complete Build latency measurements. An initial scratch fixture supplied estimated totals without their required estimate records and failed in the existing Markdown formatter. The corrected fixture used explicit line totals and passed. No timing assertion was added. The buying and on-hand help articles were checked against the unchanged controls and screenshots, and their coverage now includes the shared grouper.

## Time bottlenecks scan contributors once

`engineeringTimeBottlenecks.test.ts` compares selection against the previous sort formula across 100 generated plate and assembly-step lists and reversed inputs. It covers first ties, fastener ties resolved by minutes, empty lists, signed zero, infinities, NaN and matching sliced durations. Inputs stay unchanged. Existing `engineeringTime.test.ts` and `engineeringTimeGuide.test.ts` retain complete budget and saved-guide integration coverage.

A scratch comparison ran the previous and current `buildTime` with 300 and 600 plates and steps. Plate `i` has `(i * 37) % count` hours. Each step repeats its own unique screw id `(i * 37) % 19 + 1` times, exercising the retained within-step repeat rule. Complete results matched. Instrumenting `Array.prototype.sort` found two sorts and 4,080 comparator calls before for 300 contributors, and two sorts and 8,870 calls for 600. Both new runs made zero sort calls. The two copied candidate arrays are also removed. Selection now makes one traversal per list, keeping one candidate per traversal. NaN plate estimates keep the old sort because their comparator does not define a total order.

Measurements used Vitest on macOS arm64 with Node v26.13.0. These are sorting operation counts, not timings or total comparison counts. No claim is made about complete Checks latency and no timing assertion was added.

## Assembly time tallies accepted parts directly

`assemblyTimes.test.ts` compares complete per-step results against the previous calculation across 160 generated step lists and their later visibility edits. It checks source preservation, screws, inserts, ordinary parts, hidden and reference parts, pivot axes, missing ids, empty steps and repeats within and across steps. Existing `engineeringTime.test.ts` retains full budget, slicing, printer-count and servo-setup coverage.

A scratch comparison passed explicit steps to the old and new `assemblyTimes` functions and counted calls to `Array.prototype.map` and `filter`. With 300 built parts in 30 ten-part steps, calls fell from 153 to one. With 600 built parts in 60 steps, calls fell from 303 to one. Complete results matched. Each step still owns its output id array. The removed temporary arrays are the two built-part staging lists and four per step, or 122 and 242 in these fixtures. The part index also no longer constructs a two-element entry array per built part.

Counts were measured with Vitest on macOS arm64. These are operation and allocation counts, without timing assertions or a claim about complete Checks time. Guide planning, membership rules, allowances and within-step duplicate treatment are unchanged.

## Motion boundaries scan without sorting

`engineeringSweep.test.ts` compares complete motion finding items against the previous filter-and-sort calculation across 100 generated clash lists and their later edits. Coverage includes reversed and one-sided ranges, first-pair ties, published-joint depth and floor exclusions, no collisions, signed zeros, infinities and NaN angles. The existing engineering pipeline tests retain range sampling and slide verdict coverage.

Getter-count fixtures assign clash `i` the angle `((i * 37) % count) - count / 2 + 0.5`, with a designed range of −90° to 90°. Across 300 and 600 clashes, source-angle reads fall from 4,180 and 9,440 to 604 and 1,204. Each direction retains one clash and one clear sample without filtered candidate arrays or sorting. Counts were measured with Node on macOS arm64. These are operation counts, without timing assertions or a claim about complete collision-sweep or Checks time. Geometry work and sampling density are unchanged.

## Torque summaries select the worst joint in one scan

`worstJointLoad.test.ts` compares selection against the previous filter-and-sort implementation across 160 generated load lists. It checks both Build summaries and Study metrics, missing ratings, first ties, source preservation, later edits, signed zeros, infinities and NaN ordering. NaN inputs retain the old sorting path rather than imposing a new ordering.

Getter-count fixtures assign joint `i` the share `(i * 37) % length`, then compare the selected object with the previous implementation. On 300 and 600 loads, share reads fall from 4,334 and 9,600 to 300 and 600. Study also drops its extra copy of the filtered candidates. Counts were measured with Node v26.13.0 on macOS arm64. These are operation counts, without timing assertions or a claim about complete Checks or Study time.

## Payload maps prepare gravity loads once

`payloadRotation.test.ts` compares complete maps through mixed joints, zero and nonfinite loads, source edits and floor changes. Its six-link, 300-sample fixture reduces mass reads from 6,300 to six and limit reads from 1,800 to six. Its twelve-link, 600-sample fixture reduces mass reads from 46,800 to twelve and limit reads from 7,200 to twelve. Rejected and zero-sample maps read neither value. These are operation counts, without timing assertions or a claim about complete Checks time.

## Subset searches retain indices instead of recursive copies

`combinations.test.ts` checks every subset through ten items against an independent bitmask oracle, plus lazy reads, retained results, interleaved traversals and edited inputs. A scratch comparison matched all three previous enumerators across 231 size and count cases. On complete 300- and 600-item selections, each previous enumerator starts 300 and 600 array iterators for recursive copies. The shared traversal starts none. These are operation counts, without timing assertions or a claim about complete fitting or planning time.

## Torque-speed diagnostics retain only emitted samples

`torqueSamples.test.ts` compares complete outputs across 120 generated channel pairs and 13 settling offsets, plus nonfinite inputs, source edits and independent results. Its 300- and 600-window fixtures reduce source-value reads from 600 and 1,200 to 300 and 600. These are operation counts without timing assertions or a claim about complete simulation time.

## Holding loads project without temporary vectors

`holdingTorque.test.ts` checks physical load directions, 1,200 generated loads and subsequent edits, source preservation, signed zeros and nonfinite coordinates. Its 300- and 600-load fixtures reduce temporary lever and moment vectors from 600 and 1,200 to zero. These are operation counts, without timing assertions or a claim about complete check time.

## Power-source searches share actuator and regulator preparation

`servoPowerSelection.test.ts` compares complete source, rail and voltage results across 300 catalog mixtures, reversed inputs, later edits and voltage boundaries. Its 300- and 600-source fixtures with 20 servos reduce actuator-model lookups from 6,000 and 12,000 to 20, and regulator scene scans from 300 and 600 to one. Directly compatible sources prepare no regulator list. These are operation counts without timing assertions or a claim about complete check time.

## Arm sizing retains shoulder distance bounds

`armSearch.test.ts` checks candidate order after rejected confirmations, translated and turned bases, edited inputs, empty targets and unreachable-target blame. Its three-target fixture reduces distance calculations from 32,448 to 2,355, and its 600 mm target fixture from 86,672 to 2,946. A scratch comparison matched 52 complete results and candidate sequences against the previous calculation. These are operation counts and result comparisons, without timing assertions or a claim about complete sizing time.

## Payload poses share each hinge rotation

`payloadRotation.test.ts` compares complete poses and payload maps against the previous calculation across mixed joints, zero axes, changed inputs and floor rejection. Its six-link, 300-sample fixture reduces sine and cosine calls from 17,100 each to 1,800 each. The twelve-link, 600-sample fixture reduces each from 133,200 to 7,200. Prismatic chains call neither function. These are operation counts, without timing assertions or a claim about complete check time.

## Analytic arm reach shares elbow-branch calculations

`armReach.test.ts` checks branch order, generated tool targets, joint margins, full extension, refusals, source preservation and calculation counts. A seeded scratch comparison matched 12,169 planar results and 300 target-pose results exactly against the previous solver. On its 300- and 600-query fixtures, inverse-cosine calls fell from 13,420 and 22,610 to 6,720 and 11,326. Two-argument arctangent calls fell from 27,140 and 45,820 to 3,088 and 4,938. These are operation counts, without timing assertions or a claim about complete arm-sizing time.

## Planar hulls share one traversal

`convexHull.test.ts` checks outline order, enclosure, source preservation and degenerate inputs. `supportMargin.test.ts` checks signed distances and the single-contact refusal.

## Torque percentiles select one rank

`torquePercentile.test.ts` compares the previous sorting formula with 160 sample lengths in generated, ascending, descending and constant order. It covers eleven quantiles, later edits, input preservation, signed zeros, infinities, NaN and sparse samples. Walk and fall callers retain their settling, heating and contact windows. Partition work is capped before a sorting fallback, so unfavorable pivots cannot cause unbounded quadratic partitioning. Exceptional samples keep stable sorting because comparator equality can preserve their source order.

A scratch Vitest benchmark on macOS arm64, Node v26.13.0, generated sample `i` as `((i * 73) % 127) / 10`. After 20 warm-up calls per implementation, 100 calls at the 99th percentile took 0.606 ms before and 0.445 ms after for 60 samples, 57.164 ms and 7.135 ms for 560 samples, and 672.421 ms and 15.753 ms for 10,000 samples. These are single local aggregate timings with concurrent related tests, not CI budgets or complete simulation measurements. Two larger scratch batches exceeded Vitest's five-second timeout, so the measurement batch was shortened without changing any timeout. The final scratch run passed. No timing assertion was added.

## Standing contacts index wheel hinges once

`engineeringWheelContacts.test.ts` covers the first qualifying axle, nonrevolute and unrelated joints, tilted and zero axes, normalization, duplicate children, one hinge with several children, separate bodies, source preservation and edits. The shared-hinge fixture checks each body separately because the lowest-margin body can conceal a missing index entry for another child. Centerline tolerance remains inclusive at 10% of wheel height. Rejected wheel candidates retain the exact mesh base or bounds fallback. Existing `engineeringContacts.test.ts` and `engineeringPowerReadings.test.ts` cover stability rows for wheels, casters, feet and shifted mass.

A scratch Vitest comparison matched complete stability results against the previous implementation for 120 generated scenes with 0 to 39 contact parts. Two larger fixtures had 300 and 600 contact parts, the same number of joints, two children per joint and every seventh joint prismatic. Instrumented child getters reduced joint ownership reads from 77,400 to 258 and from 309,000 to 515. The previous implementation scanned all revolute joints for every contact part. The new index reads each revolute joint's children once, then scans only that part's candidates and stops at the first matching axle. These are operation counts, not timings or measurements of complete engineering reports. No timing assertion was added.

## Walk summaries tally unmeasured servo current directly

`engineeringIdleCurrent.test.ts` checks battery runtime against the current formula across 1, 2, 12 and 30 mixed catalog servos. Every third joint has recorded power. Actuator assignments include repeated ids, and removing an assignment makes that servo contribute idle current on the next call. The test checks source preservation and the walking report. Existing `engineeringPowerReadings.test.ts` covers standing estimates, failed walks, rail conversion and measured joint reporting.

A scratch comparison matched complete power rows and battery runtimes against the previous implementation for 100 scenes with 1 through 100 servos. Reversing joints and servos and removing an actuator assignment also retained identical power rows. Instrumenting `Array.prototype.filter`, `map` and `flatMap` around battery runtime for 300 and 600 servos reduced calls from 21 to 18 in both fixtures. The removed arrays are the flattened driven-actuator ids, the unmeasured part list and its mapped idle currents. The sum retains servo order and the existing zero initial value.

Measurements used Vitest on macOS arm64 with Node v26.13.0. These are array-operation counts, not timings or complete Checks latency measurements. Measured-joint filtering and hungriest-joint sorting remain unchanged. No controls or help steps changed.

## Battery cost advice selects one compatible pack

A whole-app search for `premiumPick` and `sameBattery` found one battery premium selector. Agent add and update results reach it through `agentCostRequests.ts`. Actuator advice already takes the first match from a shared price-ordered catalog, whose other callers need that ordering. Battery supply planning ranks different electrical criteria and remains separate.

For N catalog entries and K electrically compatible alternatives, the previous selector allocated a K-entry filtered component list, K price records and a further price-filtered list before sorting. The replacement visits N entries once and retains only successive cheapest qualifying records. It removes three temporary arrays and candidate sorting. Compatibility checks and price reads retain source order. These are code-derived traversal and allocation counts, not timings or complete agent-response measurements.

`premiumBattery.test.ts` checks voltage, capacity, continuous current, bare cells, absent prices, NaN prices, the strict half-price boundary, first equal-price ties, reordered catalogs, edited prices and unchanged source records. Existing `premiumPick.test.ts` retains real-catalog actuator advice and formatted text coverage. No quarantine or timing assertion applies. User actions, output text and screen states are unchanged, so help instructions and screenshots remain accurate.

## Standing stability retains one result

The whole-app search found one lowest-margin stability selector, `utils/engineeringStability.ts`. Build and agent engineering reports both consume it through `runEngineering`. Ordinary calculations no longer build a result list, allocate a temporary empty array per excluded body through `flatMap`, or sort the body results. Geometry measurement still runs for each eligible body. Equal margins keep the first body. A NaN margin falls back to the previous calculation and stable sort, including remeasurement, to preserve exceptional ordering.

`engineeringStability.test.ts` compares complete selection results with individually measured, sorted bodies for sizes zero through 79, reversed source order and later center-of-mass edits. It covers massless and contactless exclusions, negative and tied margins, source preservation and nonfinite coordinates. Existing `engineeringContacts.test.ts` and `engineeringWheelContacts.test.ts` cover full report rows and support geometry.

A scratch comparison loaded the previous implementation from git and matched complete results for 300 and 600 bodies. Every body used a 200 mm square foot, 100 g mass and center of mass `[(i * 37) % count, i + 1, 0]`. Instrumenting only the body-result sort measured one sort with 2,017 comparisons before for 300 bodies and one with 4,500 comparisons for 600. Both new runs made zero body-result sort calls. The replacement makes 299 and 599 margin comparisons respectively. Support-hull sorting is unchanged.

Measurements used scratch Vitest on macOS arm64 with Node v26.13.0. These are operation counts, not timings or complete Checks latency measurements. The logs are in `scratch/stability-counts.jsonl`. No timing assertion, quarantine or browser test was added. No controls, help steps or screenshot states changed. The existing Weight and center of mass and Build checks articles remain accurate.

## Walking power retains the highest-current joint

The whole-app search found one highest-average-current joint selector in `utils/engineeringPower.ts`. Both engineering report rows and battery runtime use it. The measured-joint filter remains because the exceptional NaN path needs its original order. Ordinary selection now runs alongside driven-actuator collection, retaining the first equal reading. A NaN reading sorts that local filtered list with the previous comparator, preserving its exceptional ordering without copying it first. Infinite and negative readings retain the comparator's winner.

For N measured joints, the ordinary path removes one N-reference copy and the sort. It adds N current comparisons to the existing actuator collection traversal. These are source-derived operation counts, not timings or a claim about complete Checks latency. `engineeringIdleCurrent.test.ts` bounds average-current reads to 2N + 1 for 300 and 600 measured joints, and checks the reported actuator. It also compares the winner with the previous stable-sort calculation across source reversals, ties, empty measurements, negative values, infinities, NaNs and later reading edits. Existing idle-current and power-reading tests retain totals, idle fallback, runtime and report coverage. No timeout, retry or quarantine changes apply.

The existing [Checks in the Build tab](../../site/content/help/build-checks.md) article still describes the same current, runtime and supply checks. The [Get a robot ready to build](../../site/content/help/get-a-robot-ready-to-build.md) article still describes the same highest-current joint, measured average and peak amps, runtime and estimate fallback. Its Build, Payload and Settings captures remain accurate. No action, output text or visible state changes, so both articles remain unchanged.

Targeted validation passed formatting, lint, types, documentation, site copy for 291 pages and 2,264 related tests across 361 passing files, with one existing skipped file and test. The test run took 72.76 seconds. Logs remain in `scratch/check-walk-current-final.log`. The first validation was stopped after an unused test parameter was reported, and the corrected inputs passed the final run. Copy accounting is net zero. Preflight's two help notices were resolved by the article checks above.

## Gait crouch scans knee angles directly

The whole-app search found one gait crouch extractor in `utils/engineeringCrouch.ts`. `runEngineering` shares it across Build and agent reports. Pose playback and motion-reference extrema serve different sampling rules and do not compute this verdict.

For each eligible gait and knee, the previous code built a frame-value array, a numeric-value array and, when numeric samples existed, an absolute-value array. With G gaits, K knees and F dense frames, it created 3GK temporary arrays and wrote 3GKF entries. The replacement creates none of those arrays and reads each channel once in frame order. Two gaits, two knees and 300 or 600 frames remove 12 arrays and 3,600 or 7,200 temporary entries respectively. These are source-derived operation counts, not timings or complete Checks latency measurements. Gait filtering and pitch grouping remain unchanged.

`crouchGait.test.ts` compares complete biped models with the previous array-based calculation over 169 pairs of knee values. It includes absent channels, positive and negative angles, signed zero, the 30° floor, infinities, NaN, excluded poses, name-selected gaits, source-selected gaits and empty keyframes. It also checks unchanged inputs, later edits and independent prior results. Existing `engineeringCrouch.test.ts` covers crouch torque, voltage, load sharing and report rows. No timing assertion, retry or quarantine applies.

The existing [Servo torque and sizing](../../site/content/help/servo-torque-and-sizing.md) article was checked against the changed extractor. Its parallel-axis selection, knee tie rule, 30° minimum crouch and two-leg load sharing remain unchanged. The refactor changes no report labels, thresholds or actions described by the article. The [Checks in the Build tab](../../site/content/help/build-checks.md) article also describes the same verdict. Both articles remain accurate, with no changed instructions or screenshot states.


## Budget retains only displayed contributors

The whole-app search found one Budget contributor selector in `utils/engineeringBudget.ts`. Build and agent reports share it through `runEngineering`. Other BOM views display their complete lists and retain their ordering. Passing Budget rows display no contributor items, so they now skip selection entirely.

For N ordinary BOM lines, warnings and failures read each candidate cost once and compare it with at most three retained costs. The selector retains three leaders, with a transient fourth reference during insertion. It removes the N-reference copy, full sort and final slice. Equal costs keep source order. NaN costs fall back to the previous stable sort because its comparator does not define a total order.

A scratch Vitest comparison on macOS arm64 with Node v26.13.0 used checked line costs `(index * 73) % 127`. For 300 lines, price getter reads fell from 4,194 to 1,177. For 600 lines, they fell from 9,582 to 2,377. Both selected the same three source objects. These are operation counts, not timings or complete Checks latency measurements. Logs remain in `scratch/budget-counts.jsonl`.

`engineeringBudget.test.ts` compares the previous selection across lengths zero through 99, reversed source order, checked prices, unchecked estimates, missing prices, ties, negative costs, signed zero, infinities, NaN and later replacements. It checks source preservation and bounds price reads to 4N for 300 and 600 lines. Existing `budget.test.ts` retains complete report coverage for passing, warning and failing budgets, with an explicit empty-items assertion for passing rows. No timing assertion, retry or quarantine applies.

The existing [Price the parts and set a budget](../../site/content/help/price-the-parts-and-set-a-budget.md), [Checks in the Build tab](../../site/content/help/build-checks.md) and [A check blocks Ready to build](../../site/content/help/troubleshoot-build-check-blocks-ready-to-build.md) articles describe the same totals, thresholds, blocker behavior and actions. No labels, instructions or screenshot states change, so the articles remain accurate.

Focused Budget validation passed five tests across two files. The targeted changed-file run passed formatting, lint, types, documentation and site copy for 295 pages. Its related-test selection passed 1,737 tests across 268 files, skipped one existing test file and failed the unchanged two-slot MuJoCo handoff test in `src/cases/slots.test.ts:113` at its existing 5,000 ms timeout. That run took 97.51 seconds. The failure is outside Budget selection and was not retried or given a larger timeout. Logs remain in `scratch/check-budget.log` and `scratch/budget-focused.log`. Copy accounting is net zero. Preflight flagged two unchanged help articles, both checked above with no changed instructions or states.

## Crouch materializes only the winning pitch group

A whole-app search for pitch grouping found one implementation in `utils/engineeringCrouch.ts`. Build and agent engineering reports share it through `runEngineering`. Skeleton sizing selects a fixed scene axis and does not use this candidate-group scoring rule.

Each candidate previously filtered normalized axis records and mapped them into a joint list before calculating its score. Scoring now counts matching directions and detects the first knee directly. The winning axis alone constructs its member list. Candidate scoring, source order, stable sorting, nonfinite comparator behavior and final height ordering remain unchanged. The preparation remains local to each chain.

For N parallel horizontal joints, the previous grouping created 2N member arrays containing 2N² references. The replacement creates one N-reference output list and performs N additional direction comparisons after scoring. At 30 and 60 joints, member arrays fall from 60 and 120 to one, and member references written fall from 1,800 and 7,200 to 30 and 60. Normalized-axis preparation, candidate ranking records and sorting remain. These are source-derived operation counts, not timings or complete Checks latency measurements.

Existing `crouchAxes.test.ts` compares the full lever and knee results against the previous member-list calculation for 529 empty, mixed and reversed chains. It includes knee ties, level and parallel thresholds, zero and nonfinite axes, edited inputs and independent results. Its 30- and 60-joint cases retain source-axis read bounds. `engineeringCrouch.test.ts` retains complete report and crouch-torque coverage. No timeout, retry or quarantine changes apply.

The existing [Servo torque and sizing](../../site/content/help/servo-torque-and-sizing.md) and [Checks in the Build tab](../../site/content/help/build-checks.md) articles still describe the same selected group, tie rule, crouch floor, verdicts and controls. No user action, label or screenshot state changes.

## Swing torque streams angle samples

The whole-app search found one swing-torque sampler, `utils/engineeringTorque.ts`. Engineering joint loads and skeleton sizing call it. Payload maps and motion sweeps use different sampling rules and do not call its angle-list builder.

For S angle samples, the previous implementation allocated one S-entry angle list and S identical three-coordinate gravity vectors. The replacement retains no angle list and prepares one force vector per call. The default range from -90° to 90° has 37 samples, removing one 37-entry list and 36 gravity vectors. The maximum range endpoint is also calculated once instead of once per loop condition. Rotation and moment vectors remain per sample. These are source-derived operation counts, not measured timings or claims about complete Checks latency.

`swingTorque.test.ts` compares exact maxima with the former buffered calculation for 270 combinations of ranges, axes and masses, then repeats after lever edits. Cases include default and reversed ranges, fractional endpoints around the tolerance, single samples, NaN ranges, zero axes, signed zero, negative masses, infinities and NaN. Inputs remain unchanged. Existing engineering and skeleton-sizing tests cover the consumers. No timeout, retry or quarantine changes apply.

The existing Servo torque and sizing and Checks in the Build tab help articles describe the same load estimates, verdicts and actions. No controls, labels, help steps or screenshot states change.

Changed-file verification on macOS arm64 with Node v26.13.0 passed formatting, lint, types, documentation, site copy and 1,794 related tests across 280 passing files. One existing file and test were skipped. The related run took 92.87 seconds. Logs remain in `scratch/check-swing.log`. Copy accounting is net zero. Preflight flagged the unchanged Servo torque and sizing article, which was checked against the preserved sampling and verdict behavior above.

## Arm facing retains only target bearings

A whole-app search for `facingYaw`, bearing lists and widest circular gaps found one arm-facing calculation. Size Arm to Targets and the agent's `size_arm` both call it through `sizeArm`. Other widest-gap calculations operate on different inputs.

For n targets and k eligible bearings, the previous calculation allocated n coordinate pairs, an n-entry coordinate list, a k-entry filtered list, a k-entry bearing list and a k-entry gap list. It also scanned gaps for their maximum and then its first index. The new calculation retains only the k-entry bearing list and scans circular gaps once with scalar state. Sorting remains necessary and unchanged. At the supported eight-target limit with every target eligible, this removes eight coordinate pairs and four staging lists. These are code-derived allocation counts, not timings or complete arm-sizing latency measurements.

`armFacing.test.ts` compares the previous arithmetic across generated layouts of one through eight targets, reversed order, duplicate targets, translated bases, wraparound, nonfinite coordinates and edits. Explicit expectations cover the inclusive 1 mm exclusion and first-gap ties. Existing `armSizing.test.ts` retains full reach, payload and servo-selection coverage. No quarantine or browser behavior changes. Help coverage was rechecked against both flagged articles. [Size an arm from the points it must reach](../../site/content/help/size-an-arm-to-its-targets.md) still correctly describes the selected guides, payload, origin placement, target-facing direction, servo choices and refusal state. [Joints and kinematics](../../site/content/help/joints-and-kinematics.md) describes joint declarations, ownership, poses and IK, none of which this storage change alters. Both articles and the existing arm-sizing screenshots remain accurate and unchanged.

## Engineering body joints group in one scene pass

The whole-app search found one engineering body builder, `utils/engineeringBody.ts`, called through `robotWeight` by Build and agent reports. Its former robot loop filtered the complete scene joint list for each robot. Other ownership filters query one selected robot or preserve rig traversal order instead of scene order. They do not repeat this body-builder scan.

For R robots and J scene joints, ownership lookups fall from R × J to J. Preparation adds one R-entry map pointing at the existing groups, then appends into their output joint lists. With 20 six-joint bipeds, lookups fall from 2,400 to 120. With one robot, the ownership lookup count remains J and the map adds one entry. These are source-derived operation counts, not timings or complete Checks latency measurements. Rig construction, attachment growth, body mass and foot selection remain unchanged.

A scratch comparison on macOS arm64 with Node v26.13.0 compared complete body results against the pre-change module for zero through twenty separated bipeds. It interleaved joints across robots, then reversed the source list and compared again. All 42 comparisons passed. The script and log remain in `scratch/body-parity.test.ts` and `scratch/body-parity.log`. An initial scratch fixture accidentally supplied nested joint arrays and was corrected before this comparison.

`engineeringBody.test.ts` drives real `robotWeight` preparation on two bipeds with interleaved reversed joints. It checks robot order, scene joint order and identity, actuator membership, independent mass and feet, unchanged inputs and fresh output after a later joint-order edit. Existing `engineeringReadings.test.ts` covers separate robot loads, scenery exclusion, dynamic objects and transitive attachments. No timeout, retry or quarantine changes apply.

The existing [Checks in the Build tab](../../site/content/help/build-checks.md) and [Servo torque and sizing](../../site/content/help/servo-torque-and-sizing.md) articles still describe the same mass, load and stability behavior. No user action, label or screenshot state changes, so both articles remain unchanged.

Preflight also flagged [Weight and center of mass](../../site/content/help/weight-and-center-of-mass.md). Its own-parts rule, passive joints, 50 mm attachment limit, scenery and dynamic-object exclusions, per-robot mass and lowest stability margin remain unchanged. The article and its instructions remain accurate.


## Stance loads accumulate supporting contacts once

The whole-app search found one floor-contact centroid calculation for stance torque, in `utils/engineeringTorque.ts`. Build and agent reports share it through `jointLoad`. Skeleton sizing uses one modeled foot position rather than a measured floor-contact list, so it has no equivalent repeated centroid scan.

For F floor contacts and K downstream contacts, the previous calculation filtered F entries, then traversed the K-entry list twice. It looked up each accepted measurement four times. The replacement scans F contacts once and reads each accepted measurement once, accumulating count, X and Z in source order. One K-entry temporary list and 2K extra list visits disappear per joint. For 18 joints each supported by one of six contacts, this removes 18 temporary lists and reduces measurement lookups from 72 to 18. These are source-derived operation counts, not timings or complete Checks latency measurements. Downstream ownership, body mass, load sharing and moment calculations remain unchanged.

`engineeringStance.test.ts` compares exact stance loads with the previous filtered calculation for both biped pitch axes, no contacts, one contact, multiple contacts, unrelated contacts, reversed order, repeated references and later bounds replacements. It also checks unchanged scene inputs. Existing `engineeringReadings.test.ts` retains full report coverage for separate robots, scenery exclusion, floating feet and four-leg load sharing. No timing assertion, timeout, retry or quarantine changes apply.

The existing [Servo torque and sizing](../../site/content/help/servo-torque-and-sizing.md) and [Checks in the Build tab](../../site/content/help/build-checks.md) articles still describe the same stance estimates, verdicts and actions. No user action, label or screenshot state changes, so both articles remain unchanged.

Validation on macOS arm64 passed 1,841 related tests across 291 files, with one existing file and test skipped. That run took 64.82 seconds. Its initial formatting and type findings were confined to the new test fixture. After correction, changed-file checks passed formatting, lint, documentation, site copy for 297 pages, types and the focused comparison test. Logs remain in `scratch/check-stance.log` and `scratch/check-stance-correction.log`. Copy accounting is net zero. Preflight flagged the unchanged torque help article, checked above.

## Electrical package preparation

Preparation runs in a dedicated worker. The interaction thread snapshots electrical inputs and dispatches the job, then delivers the ZIP. Mesh, sculpt, CAD and torque-sample payloads are omitted from the snapshot. Export does not await geometric cable routing, which belongs to the existing wiring measurement pipeline. The first production walkthrough exposed that unnecessary dependency by exceeding the existing download deadline on 180 modules. Removing the routing wait allowed both sizes to complete without changing any deadline or retry.

The pure package producer was measured on a shared macOS arm64 host with Node 26.13.0. Scenes contained one Waveshare adapter, C001 servos, ordinary joints and a declared 6 V, 20 A tether. One warmup preceded five preparations per size. Timing includes projection, canonical source hashing, schematic and library serialization and ZIP compression.

| Servos | Connector and requirement endpoints | ZIP bytes | Median preparation | Range |
| --- | --- | --- | --- | --- |
| 1 | 7 | 11,672 | 1.81 ms | 1.39–2.77 ms |
| 180 | 365 | 157,458 | 45.30 ms | 40.01–49.12 ms |

These are Node producer measurements, not renderer or CI latency. The repeated-module preparation exceeds a frame budget, so worker ownership is required rather than a scheduling delay. Browser measurements below use the production desktop harness and separate interaction-thread snapshot, synchronous dispatch and delivery work from total asynchronous preparation. They are local observations, not timing assertions.

| Production fixture | Snapshot | Synchronous dispatch | Delivery | Total async preparation |
| --- | --- | --- | --- | --- |
| one-servo | 0.38 ms | 0.15 ms | 1.32 ms | 124.94 ms |
| 180-servos | 0.09 ms | 0.29 ms | 1.17 ms | 144.06 ms |

The production walkthrough delivered both ZIPs without download failures or app errors. The small scene includes selected source, fuse-holder and switch metadata. The repeated scene uses 180 servo modules without joints to isolate export work. Total preparation includes worker startup and asynchronous waiting, not continuous interaction-thread execution. These single browser samples do not establish a latency distribution or a whole-page frame profile.

The measurement source and logs remain in `scratch/electrical/measure.ts`, `final-measure.jsonl`, `interaction-measurements.json` and `final-capture.log`. [Build](../guide/build.md#electrical-projection) describes worker ownership and [test evidence](testing-electrical.md#electrical-projection) records validation limits.

## Routed-board reconciliation

A macOS host probe on Node v26.13.0 compared the ten generated boards with their KiCad 9.0.6 native-save derivatives. Each fixture received ten warmups and 100 measured comparisons. The compiled production comparison code ran in Node, without a renderer or worker transport. Inputs ranged from 7,034 to 11,898 UTF-8 bytes. Median times ranged from 0.223 to 0.496 ms, and per-fixture p95 ranged from 0.290 to 0.682 ms.

The comparison probe sampled JavaScript heap use after each comparison and forced GC before and after each fixture's measured group. Peak sampled heap increases ranged from 4,125,208 to 8,523,880 bytes. Post-GC heap differences ranged from -4,288 to 233,200 bytes. These include allocator and runtime effects and aren't an app retained-memory bound. Sources and results remain in `scratch/board-format-probe.ts` and `scratch/board-reconcile-measurements.jsonl`.

The completed dual-bus production fixture contains 5,444 imported UTF-8 bytes. A separate macOS Node probe warmed the production import and export preparation once, then measured ten iterations with real prepared geometry. Import includes decoding, geometry preparation, current electrical projection, source comparison and hashing. Export preparation repeats current geometry and projection and constructs the native request. These producers run in the electrical worker in the app.

| Phase | Median | Range |
| --- | --- | --- |
| Import preparation | 261.23 ms | 249.09–306.74 ms |
| Export preparation | 258.84 ms | 246.40–298.08 ms |

After ten iterations and forced GC, JavaScript heap use rose 319,824 bytes and RSS rose 4,636,672 bytes. These are process-level retained differences, not a maximum-input memory bound. Two subsequent native service jobs completed with zero retained active jobs. Their post-GC heap difference was -38,784 bytes and RSS difference was -1,294,336 bytes. Worker disposal releases its parsed trees and native reply. The scene intentionally retains the exact routed source and validation report.

The warm macOS native DRC, parity and fabrication run took 1,909.20 ms and produced 8,346 bytes across ten fabrication files. The full ZIP was 37,988 bytes. An earlier macOS acceptance run took 8,370.88 ms, while the Linux container acceptance run took 3,652.91 ms. These are individual observations on a shared host, not comparative platform benchmarks or timing assertions. Native version startup, file IO and process launches are included. A real CLI cancellation scheduled after 100 ms completed with an empty isolated directory in 107.15 ms total. Abort-to-cleanup took 2.30 ms. The probe awaited actual process close before inspecting the directory.

The reader bounds bytes, depth, nodes and atoms before reconciliation. Canonicalization sorts bounded trees without recursively escaping nested JSON strings. Parsing, geometry, hashing, ZIP creation and native processing stay off the interaction thread. The board preview key excludes routed text, rules and evidence, preserving prepared geometry when those records change. The native service bounds two concurrent jobs, worker heaps, process deadlines and output bytes. Source and logs remain in `scratch/measure-routed.ts`, `scratch/routed-measurements.jsonl` and `scratch/routed-measurements-errors.log`. The 37.29-second browser documentation capture exercises native import, export and stale findings, but does not establish a renderer frame profile or an 8 MiB latency bound.

## Local board routing

A macOS native matrix observation used KiCad 9.0.6, SHA-256-pinned Freerouting 2.1.0 and Temurin 21.0.13+9 on Node v26.13.0. Original circuits were retained. Two of the ten original designs routed and exported, and eight refused unsupported carrier connectivity. The additional denser fixture also routed and exported. All eleven declared outcomes passed once in the final matrix. This is an acceptance observation, not a measured routing reliability rate.

| Fixture | Routing and conversions | Sampled peak RSS | Candidate plus SES | Native checks and fabrication | Fabrication bytes | Complete ZIP |
| --- | --- | --- | --- | --- | --- | --- |
| battery-rover | 6746.50 ms | 289,406,976 bytes | 14,707 bytes | 1518.16 ms | 9,972 | 41,076 bytes |
| dual-bus-arm | 6426.92 ms | 299,827,200 bytes | 16,747 bytes | 1121.17 ms | 9,129 | 43,757 bytes |
| dense-dual-domain | 6734.98 ms | 303,759,360 bytes | 71,993 bytes | 1555.04 ms | 25,552 | 76,700 bytes |

The dense carrier has 16 repeated supported headers, 48 numbered pads, six shared nets across two power domains, quarter-turn placements and four mounting exclusions. Its observed copper contained 121 straight segments and 16 through vias. Declared via dimensions were 0.8002 mm outside diameter and 0.4001 mm drill. Both component sides are exercised across the matrix. Exact identities, independent expected pin nets, native DRC, schematic parity, ten fabrication files and save/reopen assertions passed. Source, complete outputs and JSON measurements remain in `scratch/electrical/routing/`, with the command log at `scratch/routing/native-normalized-matrix.log`.

The router’s effective legacy stop field is eight passes. The documented maximum-pass flag alone allowed 999 passes on an unconnected dense probe, so it did not establish the requested work bound. Native acceptance checks actual pass numbers. A via search cost of one changes the search heuristic, not the declared electrical dimensions.

Early in-memory geometry cleanup could disconnect a native-connected board. The final pipeline uses the existing native validator in inspection-only mode, then removes only native-identified dangling tracks and their exact geometry copies. At most 4,096 UUIDs can be selected. The normal parser and final native validation remain authoritative afterward. This additional inspection is measured within routing time. It is a bounded conversion stage, not an engine retry, and does not generate fabrication outputs. The retained counterexample passed the current native checks after that normalization.

RSS is sampled every 250 ms across owned native processes. The stop threshold is 768 MiB, with separate JVM allocation limits and a 192 MiB electrical-worker heap limit. These are sampled process observations, not exact high-water marks or a hard operating-system RSS reservation. Tool installation, first download and renderer work are excluded from the native table. The host was shared, so elapsed differences between probes do not establish an improvement.

A production desktop-bundle capture measured the hook’s interaction-thread snapshot, synchronous worker dispatch and accepted project commit separately. Source preparation, conversion, routing, reconciliation, hashing and ZIP production remained asynchronous. Each row is one local observation in software-rendered Chrome.

| Production capture | Snapshot | Dispatch | Commit | Recorded long tasks during routing |
| --- | --- | --- | --- | --- |
| Rover | 0.080 ms | 0.170 ms | 0.105 ms | 0 |
| Loaded dense carrier | 0.260 ms | 0.145 ms | 0.135 ms | 0 |

The loaded dense measurement first waits for part geometry and captures a rendered frame, then starts profiling and invokes the same routing action. A cold production capture instead recorded 117 ms and 345 ms long tasks. Its CPU profile included 1,026.49 ms of sampled self time in `getProgramInfoLog`, plus shader-info calls and existing passive-joint and MJCF producers. That overlapping startup work did not isolate routing cost. Both cold and loaded captures are retained, rather than treating the loaded measurement as a cold-start result.

An earlier development capture recorded 632 ms and 90 ms long tasks and could not establish production routing cost. Current production profiles and User Timing entries are `scratch/routing/rover.cpuprofile`, `dense.cpuprofile`, `dense-cold.cpuprofile`, `rover-production-interaction.json`, `dense-production-interaction.json` and `dense-cold-interaction.json`. Command logs are `current-production-capture.log` and `dense-loaded-capture.log` there. Both production walkthroughs passed with no app errors. The rover capture also exercised the actual fabrication download and complete route undo/redo. Local mixed bundle and development servers reported an exit warning after the functional tests closed. These samples are not an interaction-latency distribution or a maximum-input frame budget. Linux and Windows routing measurements belong to their configured CI runs and were not observed locally.

A separate real electrical worker-service probe completed routing and validation with no active jobs remaining. Its cancellation case scheduled a stop after 300 ms and returned refusal in 305.45 ms total, again with zero active jobs. The input request remained unchanged. This is total probe time, not an exact abort-to-cleanup measurement. `scratch/routing/service-result.json` retains the values.

The review found that the viewport preview key still serialized routing and fabrication declarations, although geometry analysis already excluded them. The preview, geometry analysis and mounting-edit comparison now share the placement-only definition. Declaration edits no longer invalidate that preview key. The scene persistence test checks metadata exclusion and continued invalidation for an edge-clearance edit. This is a key-invalidation regression check, not a new timing measurement. The native measurements above were not rerun during review.

## Common electrical rails join pins directly

A whole-app search found one common-rail constructor in `wiring/electricalGraph.ts`, called by `electrical.ts` for each mapped part. Schematic exports, board inputs and electrical Checks share that projection. Cable connections retain their existing explicit joins.

For each common function across E endpoints, the previous constructor allocated E filtered pin lists, E mapped node lists, one flattened matching list and one suffix copy. Direct joining removes all 2E+2 lists while preserving matching-node objects, pin scans and union operations. Three common functions over 48 endpoints therefore avoid 294 temporary lists per call. These are code-derived allocation counts, without timing measurements or a claim about total export latency.

`electricalGraph.test.ts` compares complete net records with the previous constructor at zero, one, two, three, four, twelve and 48 endpoints. Batches include missing maps, singleton functions, reversed endpoint order, repeated common functions, overlapping calls and a preexisting cable connection. It checks unchanged inputs and independent graph instances. Existing electrical projection tests retain source propagation, domain and export coverage. No action, label or visible state changes, so existing help steps and captures remain accurate.

## Payload hand centers accumulate during selection

Whole-app search found one Payload hand-point estimator in `utils/engineeringPayload.ts`. Build and agent engineering reports share it. It formerly filtered nearby corners, then traversed that list separately for X, Y and Z averages. The proximity scan now accumulates all three sums and the count directly. The far-corner selection and original corner list remain unchanged. The selected far corner's half-reach radius is calculated once before the proximity scan.

On November 17, 2026, `scratch/payload-center-parity.cjs` transpiled the preceding and changed helper bodies using the installed TypeScript compiler. Exact comparisons passed 1,024 cases with zero to sixteen downstream entries, missing measurements, reversed source order, degenerate boxes, negative coordinates, signed zero, NaN and infinity. The comparison preserves NaN results when no corner qualifies. The ordinary eight-corner forearm fixture retained the hand point `[400, 80, 0]`. Instrumented length calls fell from 30 to 23 because the radius no longer repeats for every corner. For C corners with K accepted corners, the final stage removes one K-entry temporary list and 3K reduction visits. These are operation counts, not timings or a complete Checks latency claim.

Existing `payload.test.ts` covers complete Payload rows, stronger actuators, injected arm models and non-arm exclusion. This internal accumulation change adds no control, text, visible state or user action. Help instructions and screenshots remain current. No test timeout, retry or quarantine changes apply.

Preflight identified [Get a robot ready to build](../../site/content/help/get-a-robot-ready-to-build.md) through its `covers` entry. Its Payload step, full-reach and close-in readings, dot-cloud state and screenshots remain accurate because the selected hand point is unchanged. The article is intentionally unchanged.

Changed-file validation passed formatting, lint, documentation, site copy for 329 pages and TypeScript. Related selection passed 294 files and 1,971 tests, with one existing file and test skipped, in 119.97 seconds. The follow-up documentation-only check passed after recording the help-article finding. Complete output remains in `scratch/payload-center-check.log`. Copy accounting is net zero.

## Electronics in manufacturing kits

Electrical preparation uses the existing electrical worker and native acceptance path. Kit obtains the design fingerprint from the already prepared drawing manifest instead of hashing the scene on the interaction thread. Source preparation no longer compresses a throwaway standalone electrical ZIP before native export preparation. Kit transfers electrical file buffers into its compression worker and checks all expanded file sizes before hashing or compression. UTF-8 source bytes are counted before encoding. Archive composition reuses the electrical artifact manifest rather than preparing electrical geometry again.

The ten-design Kit integration matrix reports preparation milliseconds, final archive bytes, the compressed bytes added by electrical artifact entries, retained electrical buffer bytes, and sampled RSS and heap. Preparation includes real source, mechanical drawing, guide planning, plate, archive and assertion work. The archive-byte comparison removes electrical entries while retaining the same `kit.json`, so it isolates artifact contribution and excludes the Kit electrical-reference metadata. Memory is sampled before preparation, after electrical preparation and after archive parsing. It is a process-level sample including test fixtures and shared geometry caches, not an isolated worker peak or a production UI benchmark.

Cancellation tests discard interrupted preparation and compression, dispose owned workers and refuse delivery after scene, inventory, placement or routing-evidence replacement. Native validation receives the existing abort signal. Browser illustration remains controlled by the existing fixture. Neither that fixture nor these timings measure full illustrated-guide latency.

Local Node integration samples on macOS, 17 November 2026, produced the following observations in the final broad related-test run. They are development/test-process measurements with shared catalog caches and fixture box geometry for the mechanical pieces, not production full-guide timings. RSS and heap are sampled retained-process values, not continuously measured peaks.

| Design | Preparation ms | Archive bytes | Added artifact bytes | Electrical buffers bytes | Sampled RSS bytes | Sampled heap bytes |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| tethered-so101 | 2787.97 | 45302 | 24461 | 203182 | 438976512 | 134804832 |
| battery-rover | 1629.98 | 46397 | 25988 | 169184 | 426967040 | 133719096 |
| quadruped | 1951.39 | 54027 | 30677 | 317100 | 427147264 | 134229368 |
| hexapod | 1990.79 | 62832 | 37007 | 453156 | 414777344 | 75604560 |
| pan-tilt-camera | 2624.75 | 40122 | 20667 | 132990 | 438878208 | 126768504 |
| gripper | 1712.70 | 39675 | 20399 | 114847 | 438960128 | 127218400 |
| mixed-voltage | 2240.07 | 43957 | 22852 | 171859 | 452853760 | 137248984 |
| dual-bus-arm | 2953.67 | 50402 | 28345 | 217268 | 452853760 | 137698792 |
| sensor-rich-inspection | 3619.83 | 46618 | 24434 | 186117 | 473088000 | 112775272 |
| fixed-appliance | 1670.91 | 36761 | 18790 | 107247 | 473120768 | 113268560 |

The local documentation capture downloaded the edited-carrier diagnostic archive with matching design and board bindings. Electrical preparation took 851.97 ms and archive composition took 161.77 ms in that captured development-server run. Illustrated guide output used the existing controlled fixture. These observations do not establish native fabrication latency or cross-platform delivery results. The capture retained `scratch/captured-electrical-kit.zip` and `scratch/capture-summary.json`. The detailed matrix samples are retained in `scratch/kit-electrical-measurements.json`.

## Passing Falls summaries reuse ranked impacts

A whole-app search found one redundant impact ranking in `utils/engineeringFalls.ts`. `fallsRow` sorts impacts before passing them to `rowDetail`, which previously copied and sorted the same list again for passing results. Build and agent reports share this helper. Peak torque prepares unsorted lines and still needs its separate ranking, so it is outside this refinement.

On November 17, 2026, `scratch/falls-order-parity.mjs` compared the old and new selectors across all 137,256 ordered lists of one through six entries drawn from negative infinity, -1, signed zeros, 1, infinity and NaN. Every selected object matched. The second stable sort changed the first entry in 1,228 NaN-containing cases, so those inputs retain the original fallback. The probe checks selection arithmetic independently of the simulation. A second probe, `scratch/falls-detail-parity.cjs`, transpiled the old and changed `rowDetail` bodies from git and the worktree. All 411,768 comparisons matched across passing, warning and failing summaries, with deterministic formatting dependencies.

For a passing report with J ranked impacts and no NaN multiple, this removes one J-entry copied list and one redundant sort. A linear NaN scan remains. These are code-derived operation and allocation counts, not measured timings or a claim about complete Checks latency. Failing and warning reports return before this selection, as before.

Existing `engineeringFalls.test.ts` exercises the real simulation and engineering pipeline, including full verdicts, worst joints, directions and replay targets. No control, text, visible state or user action changes. Existing help instructions and screenshots remain accurate.

Preflight flagged the unchanged help articles `build-checks.md`, `check-what-a-fall-does-to-the-servos.md`, `servo-torque-and-sizing.md` and `troubleshoot-build-check-blocks-ready-to-build.md`. Their labels, steps, thresholds, replay actions and screenshots still match the code. They remain unchanged because selection results and visible states are preserved.


## Screw depth checks prepare each hole once

A whole-app search found one screw-depth port ranking in `readiness/buildChecks.ts`. `workspace/runReadiness.ts` and `study/grade.ts` share it. Previously each sort comparison transformed both hole ports again, and the selected hole was transformed once more. Candidate preparation now retains each qualifying hole's axial reach alongside its offset. The stable sort and selected finding reuse that number. No cache survives the check.

On November 17, 2026, a scratch parity probe transpiled the previous and changed helper bodies with the installed TypeScript compiler. It compared complete finding records across 640 synthetic cases using the real world-port transform. Fixtures covered zero through twenty holes, translated and rotated parts, pitch-circle offsets, missing depths, depth ties and forty cases with nonfinite or signed-zero screw-tip coordinates. All results matched. The probe's port provider and finding formatter were controlled, so it supplements rather than replaces the existing real-catalog tests.

Two twenty-hole fixtures reduced world-port transformations from 111 and 83 to twenty each. An off-axis twelve-hole fixture retained twelve transforms. With H candidate holes and C sort comparisons, a matching query previously performed H + 2C + 1 transforms. It now performs H. Axial reach is computed once per matching hole instead of twice per comparator plus once for the winner. The existing candidate lists and stable sort remain. These are operation counts, not timings or complete Checks latency measurements. Source and results remain in `scratch/thread-preparation.test.ts`, `scratch/thread-preparation-results.json` and `scratch/thread-preparation.log`.

Existing `readiness/buildChecks.test.ts` checks real-catalog finding keys for safe depth, excessive depth and a missed pattern. No control, label, user action or visible state changes. No timeout, retry or quarantine changes apply.

The seven help articles covering this file remain unchanged after checking their claims against the final code:

| Article | Why its instructions and illustrated states remain accurate |
| --- | --- |
| [The path from design to build](../../site/content/help/from-design-to-build.md) | Blocker classification, readiness decisions, background scheduling and purchasing behavior are unchanged. This refinement does not establish a new end-to-end verdict timing. |
| [Import an Onshape assembly as a robot](../../site/content/help/import-an-onshape-assembly.md) | `fixedMateFindings` and `goneMateFindings` are unchanged. Import, update, Pose and mate-note controls have no changes. |
| [Find, hide and lock parts in Layers](../../site/content/help/organize-parts-in-layers.md) | `hiddenFindings` and scene visibility filtering are unchanged. The hidden-part count, row actions and rename controls retain their behavior. |
| [Parts, assemblies and mounting ports](../../site/content/help/parts-assemblies-and-mounting-ports.md) | Hole offsets retain the 1 mm tolerance and pitch-circle adjustment. The selected hole retains its depth and 0.25 mm margin. The same screw positions produce the same blockers. |
| [Parts the agent sources](../../site/content/help/parts-the-agent-sources.md) | `sourcingFindings` and referenceability requirements are unchanged. Sourcing, catalog placement and purchase controls are unaffected. |
| [A part is too big to print or has thin walls](../../site/content/help/troubleshoot-build-part-wont-print.md) | `unprintableFindings` and clear-material detection are unchanged. Printability, plate arrangement and printed-label controls are unaffected. |
| [Real parts check lists placeholders or unchecked parts](../../site/content/help/troubleshoot-build-real-parts-check.md) | Sourcing findings, stand-in handling and saved-price confirmation are unchanged. Fix, Add Price and Save retain their labels and actions. |

No illustrated state changes, so the existing screenshots remain current. The preflight coverage notices are resolved by these article checks rather than unrelated edits to published instructions.

## Cable editor interaction work

Measured on November 18 on macOS arm64, Apple M5 Pro, Node 26.13.0 and Chrome 157.0.8103.79. These are local observations on a shared host, not CI timing thresholds or worst-case limits.

### Pointer requests and renderer retention

The documentation capture used the ordinary Cable reach finding, a generated two-servo arm, selected 900 mm stock and an adapter-owned point. A temporary probe wrapped native Worker postMessage, message and terminate boundaries. A canvas drag generated 100 pointer movements. The saved wiring stayed unchanged during movement, and the probe observed **zero routing requests during the drag and one after release**. The release request transferred **zero geometry bytes**, reusing the worker's immutable geometry cache. No readiness worker request was added after that result entered the existing shared cache.

After the measured drag, the capture performed 20 more canvas drags. Of 25 wiring requests over initial editing and those drags, 24 completed and one was terminated when a newer edit replaced it. No browser errors were captured. Native cancellation latency was measured separately below. Both app bundles were absent, so this interaction capture used the development server. Its operation counts establish request behavior, not production frame latency.

Chrome Runtime.getHeapUsage was sampled after explicit garbage collection before the first drag and after the 21 committed drags. Renderer used heap rose from **76,644,976 to 84,124,012 bytes**, a **7,479,036-byte** delta. Embedder heap rose by 627,992 bytes and backing storage by 533,527 bytes. The scene deliberately retained those edits on its ordinary undo timeline. These renderer values include development and initialization costs, exclude worker and GPU memory, and do not establish a leak bound. Raw observations are retained in `scratch/cable-interaction-measurements.json`.

### Compiled production worker

A separate probe bundled the unchanged production analysis worker, cableAnalysisClient and geometry preparation with Rolldown. A small Node worker_threads adapter supplied the same request/reply transport and browser-style Worker callbacks. The adapter did not replace routing, geometry caches or cancellation. Warm request preparation includes the actual rest-shape snapshot, geometry-key lookup and payload preparation before postMessage. It excludes component-file loading. The manifold asset URL import was resolved as an asset URL during bundling, and its unrelated boolean path was not invoked.

The fixture had **six parts, four joints, 32 static obstacle meshes and one shared subdivided box geometry**. Each edit changed the authored point by one millimeter. The worker ran the existing full-motion routing path. One warmup was followed by 100 completed edits, then five cancellation observations with a warmed replacement worker between them.

| Measurement | Median | 95th percentile | Range |
| --- | --- | --- | --- |
| Rest-shape snapshot | 0.024 ms | 0.131 ms | 0.018–0.199 ms |
| Warm request preparation before postMessage, including snapshot | 0.034 ms | 0.162 ms | 0.024–0.218 ms |
| Warm routing round trip | 14.98 ms | 17.33 ms | 14.63–34.84 ms |
| Abort to caller rejection, five observations | 0.056 ms | Not measured | 0.048–0.193 ms |
| Abort to native worker exit, five observations | 1.96 ms | Not measured | 0.99–2.00 ms |

Cold preparation took 1.086 ms, and the cold routing round trip including worker startup took 79.60 ms. The first request transferred 15,048 geometry bytes. The next 100 requests transferred none. Cancellation terminated the native worker, and each replacement received that geometry again. Cancellation was triggered immediately after dispatch, so these samples cover a superseded queued or running request, not an upper bound on every workload. The final ordinary disposal is excluded from the five cancellation samples.

Explicit worker garbage collection before and after the 100 edits measured heap use of **12,775,712 and 13,352,000 bytes**, a **576,288-byte** delta. Worker array buffers stayed at **381,131 bytes** and external memory changed by 40 bytes. These values include worker initialization and JIT retention. They are not whole-process RSS measurements or proof of leak freedom. Raw timings and memory snapshots are retained in `scratch/cable-worker-measurements.json`, with the transport and bundling probe under `scratch/cableBench*`.

The editor keeps pointer previews outside the saved project, and ordinary BOM/readiness effects only see committed edits. Completed cancellable results prime the existing shared result cache. Superseded requests terminate their worker and reject stale publication. No throttle, delayed analysis queue, retry or new timing gate was added.

## Authored dimensional tolerances

The `toleranceWork.integration.test.ts` workload uses the production analysis handler with one spacer module and 64 independent repeated modules. Each module has two bound dimensions and one authored clearance requirement. The repeated case uses all 128 numeric declarations. Serialized payload sizes are 1,108 and 68,905 bytes respectively. CAD vertex and index arrays are omitted by `tolerancePayload`, and unrelated unbound parts are omitted.

A local macOS sample on 18 November 2026 measured 20 handler calls per workload. The one-module median was 0.0145 ms and the largest sample was 0.0738 ms. The 64-module median was 4.539 ms and the largest sample was 7.7765 ms. These are Node execution measurements of the production worker handler, not production browser interaction or worker scheduling times. The sample ran with the focused changed-file tests. There is no wall-clock assertion or new performance gate.

Tolerance-only transaction checks require unchanged part objects and zero geometry compilation or regeneration. The same checks run against actual native CAD targets in the ten-mechanism matrix. Analysis and exported evidence change through their ordinary source fingerprints, while nominal mesh and plate geometry remain reusable. The test retains current workload measurements under ignored `scratch/tolerance-measurements.json`. Linux and Windows CI verify assertions without making cross-platform latency claims.

After sharing declaration resolution and the part index across requirements, the same workload's next local sample measured medians of 0.0171 ms and 0.8577 ms. The largest samples were 0.0725 ms and 6.2473 ms. Tolerance-only transaction preparation took 0.3100 ms and 0.9331 ms, with zero compilation or regeneration and all 2 or 128 part objects retained. These calls ran among the affected-file checks, so scheduling differs between samples and the observations do not establish a production speedup ratio.




Issue #1843 extends the existing Parameters transaction, Checks analysis pool, Drawings and Kit producers. The fast affine matrix independently enumerates the four corners of ten asymmetric two-dimension cases. Separate native OpenSCAD sources represent bearing seats, shaft bores, screw holes, spacer frames, servo pockets, enclosure lips, sliding rails, keyed hubs, paired mounting holes and gripper jaws. Each native source retains its exact numeric target identity through the production analysis handler. Tolerance-only native edits compile and regenerate zero parts.

The focused persistence test writes an actual `.basecase` file to an isolated temporary directory, reopens its bytes through the production decoder and compares declarations and requirements. History checks restore both fields through undo and redo. Production Drawings and Kit archives reconcile the exact manifest, source fingerprint, declarations and results. Corrupted stack evidence is refused. These checks do not depend on the quarantined manufacturing browser download stories.

Local macOS observations on 18 November 2026: the initial native, persistence, archive and repeated-module matrix passed 16 tests across three test files in 1.21 seconds of Vitest execution. Screenshot capture exercised an existing spacer requirement, the failing Checks result, Edit Parameters, a corrected nominal dimension and the passing result. It produced the help article's three states and changelog cover. The capture test passed in 25.14 seconds, using the harness's development fallback. Harness teardown reported that its two Vite servers had not exited within its existing ten-second cleanup interval. No timeout or retry was changed.

The separate committed browser declaration authors the deviations and requirement through the existing editor and verifies failure, correction and Undo. Linux and Windows CI own that walkthrough. Local capture does not establish those platforms' results or the complete browser authoring path. The production scene-file persistence assertion is separate from browser delivery. Native CAD and fast matrices establish software behavior only, not physical manufacturing accuracy or fit.

Pull request #1844's Linux changed-browser job reached the passing corrected stack, then retained that result after searching the command palette for Undo. Document Undo is a title-bar button, not a palette command. The palette matches Reopen Closed Scene through its `undo` keyword, so that search does not invoke document history. The browser declaration now clicks the exact Undo button and retains its original failing-stack assertion. The subsequent retry timed out finding the lower-deviation editor after the failed attempt left editor state behind. No assertion, deadline or retry setting changes. This revision runs only changed-file checks locally, leaving browser verification to CI. The aggregate Check failed solely because the changed-browser job failed.

The final broad affected-file selection covered 532 files. Static checks, types, documentation and all 344 site pages passed. It reported 14 test failures and one setup failure across existing `classroom/grading`, `cases/handoffGoal`, `skills/kitTransitions`, `strength/lightenPipeline` and `kit/electrical` tests. Most failures reached their existing 5-second, 10-second or 30-second budgets. The classroom aggregate also received 15 completed seeds instead of 20 after those seed timeouts. The same five files then passed all 170 tests in a single focused changed-file observation, taking 33.35 seconds without code, timeout, retry or quarantine changes. The broad run took 131.80 seconds. The earlier affected-file selection passed 3,843 tests before the last drawing artifact assertion and evaluator indexing refinement. Tolerance-focused checks and the updated help-page checks pass. These observations do not establish the cause of the broad-run deadline failures.

Review found that converting requirement bounds on every keystroke replaced partial negative and decimal input before it could be completed. The editor now retains those drafts until saving, and the existing browser declaration types `-0.01` and `1.25` one character at a time. Browser execution remains with CI. Review also found that Kit compared JSON stack results but omitted serialized dimension annotations. The evidence integration now corrupts an annotation in `drawings.json` and requires Kit to refuse it.

Requirements on the same parts previously inherited one finding key from the generic engineering adapter. That made an individual Ignore decision suppress both requirements. Each tolerance item now supplies its authored name as the finding subject. The readiness regression gives two failing requirements the same contributing parts, ignores one and requires the other to remain blocked. Kit's ordinary drawing test also rejects injected JSON tolerance evidence when the frozen source has no declarations.

A native CAD regression reproduced a false unresolved result for a bound `0.3` dimension driven by `0.2 + 0.1 mm`. Parameter regeneration already formats the expected source value to four decimal places, but tolerance analysis compared the unformatted binary value. The pre-fix observation passed the original ten native cases and failed the new case with `unresolved` instead of `pass`, recorded in `scratch/review-cad-before.log`. Analysis now uses the same CAD source formatting and retains the affine manufacturing interval. The regression also changes the source to `0.31` and requires the stale-dimension refusal.

The final review changed-file check passed formatting, lint, types, documentation, all 344 site pages and 1,335 tests across 167 related files. Vitest took 46.87 seconds locally on macOS. The complete output is in `scratch/review-check-complete.log`. No local browser run, retry, quarantine or timeout change was made. The signed-bound browser declaration still requires CI execution.

## Power-supply suggestions accumulate voltage bounds once

On 20 November 2026, `suggestedTether` replaced the actuator-range list and two mapped voltage lists with two scalar bounds. One scene traversal now updates both bounds. For a dense scene containing 24 actuator parts, the former calculation created three staging lists and 24 single-item arrays in `flatMap`. It then traversed the 24 retained ranges twice. The new calculation creates none of those 27 arrays and performs no later range traversals. These are source-level operation counts, not heap measurements or elapsed-time claims.

A temporary parity probe compared the production helper against the previous calculation over 422 cases using all 209 catalog entries and variants. Cases included each entry alone, mixed scenes with noncomponents and unknown ids, repeated parts, the complete catalog, reversed order and empty input. Every result matched and source parts stayed unchanged. The probe and output remain in ignored `scratch/tether-scan.test.ts` and `scratch/tether-scan-results.json`. Existing `engineeringTether.test.ts` retains supply selection, battery precedence, voltage/current findings, motor handling and BOM integration coverage. No browser or production interaction timing was measured. No quarantine, timeout, retry or test-selection policy changed.

## Supplier offer import

On 20 November 2026, a macOS arm64 process running Node v26.13.0 imported 500 generated supplier rows totaling 1,048,238 bytes, below the 1 MiB limit. The production parser and validator were transpiled without semantic changes by TypeScript for the Node probe. One cold parser call took 145.33 ms. Heap-used delta was 35,353,384 bytes and RSS delta was 57,245,696 bytes. These are before/after process deltas, not peak memory or retained memory measurements. The workload used a near-limit source-reference field on every row. No supplier network or file I/O was included in that timing.

This measurement exceeded one interaction frame, so browser imports run in a disposable worker. File text and the bounded source filename cross once, followed by validated offers or an error. The worker terminates after success, refusal, error or cancellation. Manual quotes validate one field record on the interaction thread. The original parser is retained in the worker, so this change claims isolation of its CPU and temporary allocation, not faster parsing. Browser worker startup, transport, renderer reconciliation and Linux or Windows timing are not measured by this Node probe. The probe and raw observation remain in `scratch/measure-offers.mjs` and `scratch/offer-import-measurement.json` for the task handoff.

A second cold process on the final parser inputs imported the same 500 rows and 1,048,238 bytes in 43.69 ms. Heap-used delta was 35,347,904 bytes and RSS delta was 57,524,224 bytes. No parser optimization occurred between these observations, so their difference is not evidence of an improvement. Both exceeded 16 ms and support the worker boundary. The retained JSON contains this final observation.

## Study purchasing preparation

Measured November 20 on macOS arm64, Apple M5 Pro and Node 26.13.0. A scratch Rolldown entry bundled the production Study handlers, BOM builder, candidate composer, purchasing comparator and wire codec for a native Node worker. A browser-style Worker adapter exercised `createStudySession` and its ordinary disposal. Raw observations are in `scratch/study-sourcing-performance.json`, with the measurement entry points in `scratch/study-perf-worker.ts` and `scratch/study-perf-parent.ts`.

Each sourcing morphology ran 64 candidates, Study's existing combination cap, at purchasing quantity twenty. Each run combined two exact actuator versions with 32 voltage choices. Fixtures ranged from three conveyor parts to 37 hexapod parts. Ordinary Study has no separate part-count cap. Camera visibility's part and triangle limits do not define ordinary sourcing limits. An additional hexapod run filled every BOM line's book to the existing 500-offer limit.

| Measurement across the ten ordinary fixtures | Observed range |
| --- | --- |
| Added purchasing preparation, per-candidate median | 0.0158 to 0.0301 ms |
| Added purchasing preparation, per-candidate 95th percentile | 0.0269 to 0.0644 ms |
| Largest individual purchasing sample | 21.056 ms |
| Existing composition and BOM preparation, median | 0.0586 to 0.1857 ms |
| One immutable evidence snapshot | 9,345 to 11,894 bytes |
| One retained purchasing result | 12,445 to 16,468 bytes |
| Serialized purchasing results for 64 candidates | 796,481 to 1,086,817 bytes |
| Sampled worker heap before each 64-candidate loop | 20,917,376 to 45,098,800 bytes |
| Sampled worker heap after each loop | 22,450,648 to 44,569,280 bytes |

The 500-offer run retained a 3,020,928-byte snapshot once and 1,034,113 bytes for all 64 results. Its worker heap samples were 53,114,120 bytes before and 71,258,616 bytes after the loop. Added preparation had a 0.0167 ms median, 0.0619 ms 95th percentile and 0.4974 ms maximum. Candidate BOM price records retain price fields only, so unused offer books do not multiply into every row.

The added preparation timer surrounds `studyPurchasing` after the actual candidate BOM exists. The existing preparation timer includes composition and `buildBom`. These measurements exclude catalog downloads, named-dimension compilation, geometry grading, Case execution, UI rendering and persistence validation. Heap samples have no forced garbage collection and include wire-codec and transient allocations. They establish neither a retained-memory delta nor a leak bound. The samples share one warmed worker, so later fixtures inherit its module and allocator state. The largest observed sample includes worker scheduling or collection effects, which were not separately instrumented.

Every later candidate packet transferred zero binary geometry bytes, including the 500-offer fixture. Snapshot and mesh identity remain registered once per worker session. Sourcing grades omit the redundant per-call purchases payload and read the immutable evidence through the scene handle. Evidence and result bytes above are UTF-8 JSON sizes, not transport heap estimates.

Disposing the production session immediately after dispatching another grade rejected the caller in 0.226 ms. Native worker termination completed in 71.324 ms. This is one queued-or-running cancellation observation, not an upper bound. The browser fallback guard remained active in the caller, and no fallback grading ran on its main thread. Linux and Windows measurements were not collected locally.

## Requested blocker repairs

`src/workspace/agentTurnCompletion.test.ts` runs the production send loop with controlled readiness results and bridge replies. Its readiness fixture starts clean and offers a new blocker on any later check. The legacy enabled preference remains in the fixture so the former completion gate would send synthetic repairs and fail the single-send assertion. The tests also retain queued-request delivery, explicit `/fix` delivery and lane cleanup assertions.

`src/readiness/readiness.test.ts` covers manual Fix quotes, their technical context and readiness deltas. The existing `e2e/buildCheck.e2e.test.ts` walkthrough clicks Fix from Checks. Its Windows startup quarantine and remaining platform coverage are recorded in [Build](../guide/build.md#testing-coverage). No browser walkthrough asserts the absence of automatic repair messages. Review verification uses fast changed-file checks and does not run browser tests locally.

## Falls

The Falls browser test in `e2e/buildCheck.e2e.test.ts` was narrowed under [#1094](https://github.com/JamelHammoud/basecase/issues/1094). In run 43715791435 it took 50.166 s on Windows and 32.196 s on Linux, while the matching `src/utils/engineeringFalls.test.ts` Node test passed in 690 ms and all nine Falls tests passed in 3.961 s on Linux.

## Windows Build browser startup on 19 November

[Check 44509387028](https://github.com/JamelHammoud/basecase/actions/runs/44509387028) at `340379e8155ab67a8359d542b6647452a4f82dfe` failed Windows shard 4 in `e2e/buildCheck.e2e.test.ts:28`. Its shared `beforeAll` awaited `openApp()` until the existing 120,000 ms hook deadline expired. The file took 126,039 ms and none of its twelve declarations ran. No studio-ready message was emitted for this file. The other 21 files passed, with 28 assertions passing in the shard. The aggregate `check` failed only because `WINDOWS_E2E` was `failure`, so it has no independent assertion failure to repair.

Classification is intermittent Windows setup with the stalled stage unresolved. The immediately preceding [Check 44504735978](https://github.com/JamelHammoud/basecase/actions/runs/44504735978) at `dcddaf89723dc58efe1ef326302c39ee710d198d` started this file in 7,879 ms and passed its ten active declarations in 55,560 ms. The only intervening merge, #1859, changed a Linux Fleet quarantine and its documentation. Browser harness, application, fixture, dependency and configuration sources were unchanged. No causative merge or clean corrective revert is established. The preceding Windows shard used image `20261103.298.1` and the failed shard used `20261116.315.1`. This does not identify an environment component to pin. Linux at the failed revision started in 3,013 ms and passed all twelve declarations in 48,889 ms.

The last observed boundary is entry to shared setup. Chrome launch, page creation, fixture routing, navigation and studio-hook readiness are all awaited inside `openApp()`. The missing ready message does not distinguish them. The later ten-second Vite server-close warning concerns teardown and does not prove a startup cause. Late browser ownership, temporary Library cleanup and preview-server shutdown also need tracing. Logs are retained locally at `scratch/repair-windows-shard4.log`, `scratch/repair-previous.log` and `scratch/repair-full.log`, with durable source in the linked Actions runs.

A focused Windows diagnostic at the exact failed revision selects `Checks > run on their own and lead the Build tab with a live verdict`, using one independent process, one worker, zero retries and quarantine off. [Run 44511835373](https://github.com/JamelHammoud/basecase/actions/runs/44511835373) has durable ticket `1d3ed0d4-d7c4-4942-b525-d8196808db85`. Its selection and collected evidence live under `scratch/build-startup-selection.json` and `scratch/diagnostics/1d3ed0d4-d7c4-4942-b525-d8196808db85/`. Collection verified one passing observation: studio readiness completed in 8,723 ms, the selected assertion passed in 3,909.0344 ms and the process took 25,771 ms. Its Windows image was `20261103.298.1`, matching the preceding passing shard rather than the failed image. The process retained the ten-second Vite close warning despite its successful assertion. This establishes a pass and failure at the exact workload revision, without identifying an image component, measuring a failure rate, reproducing the complete shard history or demonstrating a correction.

The file is quarantined only on Windows through 28 November under [priority setup owner #1860](https://github.com/JamelHammoud/basecase/issues/1860). Whole-file exclusion is necessary because declaration filtering happens after shared setup. The existing individual Windows exclusions for Case-row delivery under #988 and direct Strength Fix under #1855 remain intact. Startup restoration must keep those independent quarantines, whose failure stages and owners are unchanged.

Linux and macOS retain the complete file. Windows temporarily loses its ten previously active combined browser interactions: automatic Checks and verdict, ignore/restore and agent Fix, quote delivery, torque-estimate selection, tether voltage, stored current, torque-speed plots, stored-fall Replay in Sim, BOM budget and Case fit refusal/New Case. `readiness/readiness.test.ts`, `readiness/buildChecks.test.ts`, `readiness/caseChecks.test.ts`, `cases/fitCheck.test.ts`, `utils/engineeringPowerReadings.test.ts`, `utils/engineeringTether.test.ts`, `utils/engineeringFalls.test.ts`, `utils/engineeringStrength.test.ts` and `utils/bom.test.ts` retain fast pipeline coverage. They do not replace those browser interactions.

Restoration requires tracing each setup boundary and cleanup, demonstrating the cause and correction and retaining at least ten baseline and ten candidate observations at equal Windows load with retries disabled. Preserve all current assertions and deadlines. Run the ten previously active declarations while keeping #988 and #1855 excluded until their owners establish their own restoration evidence. This repair performs one diagnostic observation and makes no flake-rate or speedup claim.


## Windows Time budget on Check 46081294385

[Check 46081294385](https://github.com/JamelHammoud/basecase/actions/runs/46081294385) ran `467eac629c95cb420be136e2e4a3f8367a447ea9`. Both existing Windows attempts of the rover Time budget story retained the comparison value 9.710109126984127 instead of observing a smaller value after Backspace. The separate label geometry declaration passed. Last full green 45076902944 at `04c830ec7de8eabf859ad011c6e143466529daab` passed the budget story. No causative merge or changed environment component is established.

Focused [Windows diagnostic 46083181599](https://github.com/JamelHammoud/basecase/actions/runs/46083181599), ticket `bfa7b31e-a063-4f9a-84d0-fb9506207dcd`, failed its only selected attempt in 30,315.6058 ms, with a 52,812 ms process. It ran the exact failed revision on Windows x64, Node 26.13.1, four CPUs and image `20261123.321.1`, with one worker, zero retries, quarantine off and action tracing. This is a reproduced Windows failure, not evidence of intermittency. The initial Time failure verdict arrived at 23:39:08.226 UTC. The canvas click completed at 23:39:14.680 UTC. The second selection evaluation returned at 23:39:14.692 UTC, when Backspace began, and the key action completed at 23:39:14.756 UTC. The final snapshot shows Checks still checking and the guide drawing steps, with no browser errors. Some guide and thumbnail worker snapshots were unavailable. Process output also retains the ten-second Vite-server close warning.

The old fixture did not observe committed selected ids or remaining scene parts. Its hours callback substitutes the old value while current readiness is absent, so the comparison failure cannot distinguish missed deletion from pending fresh Checks. The fixture now clicks the canvas before selecting once, waits for the exact selection and confirms one removed part after the ordinary Backspace action. The original lower-hours assertion and both budget verdicts remain intact under their existing deadlines. This closes the fixture's action synchronization gap and makes a later failure identify selection, removal or fresh measurement separately. It does not establish which boundary caused the published failure or prove a candidate Windows pass. Browser execution remains with CI. Fast `engineeringTime.test.ts` and `engineeringTimeGuide.test.ts` retain budget, changed printed contribution, slicing, printer-count, servo setup and saved-guide coverage.

Verified manifests and traces are under `scratch/diagnostics/bfa7b31e-a063-4f9a-84d0-fb9506207dcd/` in the repair worktree. No estimate, assertion, timeout, retry or quarantine is relaxed.


## Payload maps prepare rest joint axes once

The source search found `payloadMap` as the repeated caller of `poseArm`. Build's Payload row and the analysis worker's `payloadMaps` operation use that same map implementation. Standalone pose calls remain independently prepared.

Each map now retains normalized rest axes and joint records for its own lifetime. Each candidate copies only their references before replacing downstream posed records. Rotations never mutate the prepared records or source vectors. No cache survives the map, so later axis and anchor edits are read again. A zero-sample map still does no axis preparation.

For 6 links and 300 candidates, source-axis reads and normalization calls fall from 1,800 to 6. For 12 links and 600 candidates, they fall from 7,200 to 12. At the default 4,096 candidates, a six-link map removes 24,570 normalizations and their returned vector arrays. Each pose still owns its joint list and transformed descendant records. These are operation counts, not latency, heap or complete Checks measurements.

The existing generated pose and map comparisons retain mixed revolute and prismatic joints, zero axes, floor rejection, input preservation and gravity-limit edits. Two added cases compare complete maps with the former implementation while counting source-axis reads, then change axes and anchors and compare again. No UI or workflow changes.

Changed-file validation passed formatting, lint, documentation, site copy for 393 pages and TypeScript. Related tests passed 483 files and 3,629 tests, with one existing skipped file and test, in 59.64 seconds. The final sampler edit also passed a separate formatting and lint check. Output remains in `scratch/refine-check.log`. Copy accounting is net zero.


## Joint ratings accumulate in one pass

The source search found one shared `jointRating` implementation, called by `jointLoad` and `engineeringPayload`. It serves Servo torque and Payload checks through the engineering pipeline. No UI, workflow, thresholds or catalog selection change.

For a joint with N catalog actuators, accumulation removes two temporary arrays with N entries each. It also removes the later speed-presence scan, minimum-speed traversal and peak-flag scan. The existing actuator-specification list and each `ratingAt` result still exist. A two-actuator joint removes four temporary list entries, and a four-actuator joint removes eight. These are source-derived allocation and traversal counts, not timing, heap or complete Checks measurements.

`utils/jointRating.test.ts` compares complete results against the previous calculation for each catalog actuator paired with its next catalog neighbor. It includes empty, single and paired lists, unrelated and missing parts, duplicate references, actuator-list edits, default supply, zero supply, 3.7, 7.4, 12 and 48 V, Infinity and NaN. This retains torque sums, estimated-rating flags, peak omission, missing speed and the last actuator's effective voltage. Existing engineering tests retain end-to-end row coverage. Browser execution and Linux or Windows measurements were not performed for this internal refinement.


## Torque percentiles reuse private window buffers

Whole-app search found two production percentile callers: walking peaks in `utils/peakTorque.ts` and fall peaks in `utils/engineeringFalls.ts`. Both already create private sample windows with `slice`. They now give those buffers to the shared in-place selector instead of copying them again. Walking overload duration is calculated before partitioning, preserving consecutive-run order. The public percentile helper retains its copying contract. Sparse windows use the stable sorting fallback, as do NaN and negative zero.

The existing 560-window walk fixture retains 480 demand samples after settling. Its percentile calculation removes one 480-element copy. The 10 ms fall fixture retains 60 samples around contact and removes one 60-element copy per joint and direction. These are source-derived allocation and element-copy counts, not timings or heap measurements. The original window slices, heat window and percentile partitioning remain.

`torquePercentile.test.ts` compares both selector entry points with stable sorting across generated orders, duplicates, percentile boundaries and exceptional samples. Its walk regression separates overload runs so selecting a percentile first would produce the wrong duration. Existing walk and fall tests retain window boundaries and report coverage. No workflow, label or visible state changes, so help instructions and screenshots remain accurate. Browser tests, timeouts and quarantine conditions are unchanged.

Targeted validation passed formatting, ESLint, documentation, site copy for 393 pages, TypeScript and 3,512 tests across 473 passing related files. One file and test were skipped by existing configuration. Related tests reported 57.94 seconds. The complete output is `scratch/check-private-percentile.log`. Copy accounting is net zero. Preflight requested a review of four covering help articles. Their steps, limits and screenshots remain accurate and were left unchanged.

## Tolerance attempt ownership on Check 46186079490

Windows e2e shard 12 of [Check 46186079490](https://github.com/JamelHammoud/basecase/actions/runs/46186079490), exact workload `83c5d8cea841225b42cb76f99b2b88b8ef1b7a8d`, reports two different boundaries in `manufacturingTolerances.e2e.test.ts`. One attempt authors deviations and a failing requirement, opens Edit Parameters and enters the nominal correction, then misses the passing verdict at line 68. The next attempt reaches the initial failing verdict but finds no Edit Parameters button after clicking the check heading at line 61.

The file owned one app through `beforeAll` and `afterAll`. Loading a new source through the studio hook does not replace the workspace's disclosure state. An already expanded finding is collapsed by the next attempt's heading click. Editor drafts and document history also belong to that same app. This is a fixture-ownership defect, separate from the initial verdict-delivery failure. The declaration now uses the existing `appAttempt` owner in `beforeEach` and closes it in `afterEach`, including late acquisition. It adds no retry, wait, exclusion or deadline. Existing harness lifetime assertions cover independent attempts and partial or late setup cleanup.

The first attempt's missing passing verdict remains unresolved. The log does not establish whether parameter regeneration, readiness computation or verdict publication consumed the deadline. No same-revision Windows pass, source cause for that first failure, changed environment component or single causal revert is established. All original authoring, failing-stack, corrected-stack and title-bar Undo assertions remain active on Linux and Windows. CI owns candidate browser execution.
