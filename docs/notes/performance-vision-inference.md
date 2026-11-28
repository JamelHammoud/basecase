# Vision inference performance

Implementation: [Vision inference](../guide/cameras.md#performance-vision-inference). Shared requirements: [Performance](../guide/performance.md).

## Track eviction selects one lost entry

The shared `ObjectTracker` removes its filtered missed-track array, sort and final identity search when capacity requires an eviction. A single scan retains the oldest eligible entry's index. Equal timestamps keep insertion priority. Matching, aging, capacity limits and output order remain unchanged. The app search found one eviction implementation, shared by every inference source through `TrackingSession`.

`trackerCapacity.test.ts` exercises equal timestamps, refreshed first and last entries, multiple new detections in one frame, retained IDs and coasting state, and refusal to displace matched tracks. Its refreshed-then-missed case retains the first inserted track while two arrivals displace older missed entries, proving that eviction follows last-seen time rather than insertion order alone. Existing `tracker.test.ts` retains scripted tracking, region counting, camera isolation and reset coverage. A scratch comparison against the previous implementation matched complete outputs across 2,000 generated frames with zero to eleven detections from 100 distinct labels.

On macOS with an Apple M5 Pro and Node 26.13.0, nine alternating rounds after one warmup per implementation measured 20,000 updates each. Each round starts with 64 confirmed tracks and introduces one new class per update, forcing capacity eviction. Both implementations use the same prebuilt inputs, a 1,000-miss limit and a long age window to isolate capacity. Median total update time fell from 39.56 ms to 30.37 ms. Local scripts and raw observations are in ignored `scratch/tracker-eviction/`. These are controlled tracker timings, not camera inference, browser or CI measurements. No timing threshold is added to tests.

## Vision decoders build only retained masks and landmarks

`decodeExtras.test.ts` and `decodeFace.test.ts` compare complete results across 80 generated fixtures each, plus cap boundaries, malformed discarded rows, edits and frozen inputs. With 300 and 600 overlapping generic candidates, mask-value reads fall from 7,200 and 14,400 to 3,612 and 7,212, and landmark reads from 6,000 and 12,000 to 3,010 and 6,010. On equivalent YuNet fixtures, landmark reads fall from 24,000 and 27,000 to 21,010 each. Counts include full validation. These are operation counts without timing assertions or a claim about complete inference time.

## COCO decoding visits only foreground pixels

`imageMasks.test.ts` checks every binary image across twelve rectangular shapes through twelve pixels, 160 generated masks, column crossings, frozen and edited inputs, sparse run arrays and independent results. On 300- and 600-pixel squares, coordinate rounding falls from 90,000 and 360,000 calls to zero for empty masks and one for a single foreground run, including full masks. These are operation counts without timing assertions or a claim about complete import or evaluation time.

## Vision resizers share spatial work across color channels

`preprocess.test.ts` compares 480 complete tensors with channel-by-channel sampling, including every resize and color mode, fractional scales, typed-array views, edits and malformed frames. `depthResize.test.ts` retains Pillow hashes and checks an aggregate baseline hash over 160 generated RGBA images, single-axis resizes and independent buffers. A scratch comparison matched 1,920 complete tensors and 160 depth images against the previous implementations. On 600- and 1,200-pixel stretch fixtures, `Math.floor` calls fall from 7,202 and 14,402 to 1,802 and 3,602. On depth fixtures targeting 30- and 60-pixel squares, `Math.floor` calls fall from 14,114 and 45,866 to 7,058 and 22,934. These are operation counts without timing assertions or a claim about complete inference time.

## Mask resizing prepares sampling columns

`maskSampling.test.ts` compares 100 complete suggestion and overlap fixtures and 160 encoded SAM masks with the previous calculations, plus edits, typed-array views, ties and wide and tall outputs. On 300- and 600-pixel squares, nearest column rounding falls from 90,000 and 360,000 calls to 300 and 600. Both versions also round one coordinate per row. Bilinear rounding falls from 270,000 and 1,080,000 calls to 600 and 1,200. These are operation counts without timing assertions or a claim about complete inference or training time.

## Image-label rasterization skips rows outside each ring

`polygonRaster.test.ts` compares 600 generated mask results with full-height rasterization and checks boundary, edit and rejection cases. Its four-row polygon in 300- and 600-row images reduces row scans and crossing arrays from 300 and 600 to four scans and one array. Wholly offscreen rings scan no rows. These are operation counts, without timing assertions or a claim about complete import or editing time.

## Annotation mask tracing appends boundaries directly

`maskPolygons.test.ts` checks pixel coverage, oriented area, edited inputs and independent outputs. Its 300- and 600-pixel checkerboards reduce filter calls from 1,500 and 3,000, sort calls from 1,200 and 2,400, and flatMap calls from 300 and 600 to zero. A scratch comparison matched 67,936 complete polygon results against the previous tracer, including every 4 × 4 mask. These are operation counts and output comparisons, without timing assertions or a claim about complete labeling time.

## Vision worker assets match the ONNX Runtime backend

`src/vision/inferenceWorker.test.ts` builds the production worker, runs a pixel-sensitive ONNX model in headless Chrome, checks opposing black and white frame detections, and requires WebGPU when the browser has an adapter. It uses the normal WASM fallback when the browser has no adapter.

## Prompt segmentation runs in its own worker

`node tools/vision/segmentation.mjs --models <folder> --image <truck.jpg>` runs the pinned model through real WebGPU inference in headless Chrome. The folder contains the five `.onnx` files named by `src/vision/segmentationModels.ts`. Download them from its pinned revision, and use Meta's [SAM 2 truck example](https://github.com/facebookresearch/sam2/blob/main/notebooks/images/truck.jpg). The command writes `scratch/segmentation-acceptance.json` by default. It seeds one point and checks 30 subsequent translated frames against the translated first mask, requiring at least 0.9 IoU, a nonempty mask, less than 95% foreground coverage, the frame cap and reset refusal. This measures temporal consistency on one example, not segmentation accuracy across other objects, occlusions or camera sources. It records each frame's elapsed time without a CI speed threshold. The test performs numerical checks and captures no screenshots.

## COCO decoding test instrumentation

Commit `65d6feb09` introduced the foreground-run decoder and its 300- and 600-pixel operation checks after the last green nightly. In run 43831610288 the 600-pixel test exceeded the unchanged five-second test budget on both platforms, taking 6.207 seconds on Windows. The same test passed on Windows in run 43824172798 and on both platforms in run 43820519938. This is test instrumentation overhead exposed by runner load, not evidence of a decoder performance regression.

For each size the old test spied on `Math.floor` while running the reference decoder three times, retaining 270,000 or 1,080,000 spy call records before counting optimized work. The reference now runs before installing that spy. Every decoded byte still compares with the reference, and optimized rounding still must equal the foreground-run count. Reference traversal counts remain derivable from the reference's single per-pixel floor call, rather than being measured again through a global spy in CI. No fixture size, product code, output assertion or deadline changes.

[Run 43860554212](https://github.com/JamelHammoud/basecase/actions/runs/43860554212), at `b7799712eda26e739e2ce79282149dba687df8d7`, again exhausted the unchanged five-second budget on the Windows 600-pixel test. The preceding run 43856125616 passed both unit jobs. The decoder and its test were unchanged between these runs. The classification is load-sensitive test overhead, rather than Windows-specific decoder logic. The earlier spy repair in `105e3fc1b` left three generic deep-equality comparisons over 360,000-byte typed arrays.

A single local stage probe on an Apple M5 Pro, macOS arm64 and Node 26.13.0 used the actual reference and production functions and the same three 600-pixel fixtures. Reference decoding totaled 5.10 ms and production decoding 2.85 ms. Generic `toEqual` comparisons took 489.50, 476.12 and 487.47 ms, totaling 1,453.09 ms. Comparing those same outputs through `Buffer.equals` took 0.23, 0.33 and 0.27 ms, totaling 0.83 ms. This isolates assertion overhead locally. It is not a Windows timing or a before-and-after flake-rate measurement, and the Windows log does not identify the timed-out stage.

The large fixtures now use `Buffer.equals` to check output length and every byte. Small exhaustive and generated masks retain generic deep equality. Fixture sizes, reference decoding, rounding counts, source immutability, independent-output checks and deadlines remain intact. No quarantine or coverage gap is introduced. Hosted Windows confirmation remains with the pull request's related unit check and the full nightly suite.


## SAM memory slots read retained frames directly

Whole-app search found the spatial bank and pointer ordering in `vision/segmentationMath.ts`. The segmentation engine reads the same pointer ordering for temporal distances. Bank construction now indexes retained frames directly. The exported pointer list uses the same lookup, preserving its independently owned result. First-frame conditioning, oldest-to-newest spatial slots, newest-to-oldest pointers and latest-frame spatial padding remain unchanged. Pointer padding repeats the oldest retained pointer, or the initial memory when history is empty.

With 15 recent memories, a bank previously built six temporary lists: six spatial references, six padded spatial references, seven complete spatial entries, 15 sliced pointer references, 16 pointer entries and the 16-slot pointer result. It reversed the pointer slice in place. Direct bank lookup removes all six lists, totaling 66 reference entries. The engine still receives its required 16-slot result, without the 15-entry slice and 16-entry staging list. These are allocation counts derived from the code, not elapsed-time measurements or a claim about model inference latency. Tensor sizes and arithmetic are unchanged.

`segmentationMath.test.ts` compares every byte in both complete tensor buffers against the previous slot construction for histories of 0, 1, 5, 6, 7, 14, 15, 16 and 20 frames. It also checks exact pointer identities, independent returned lists and history preservation. Existing prompt, mask and initial-bank tests remain active. No model execution, browser interaction, label or visible state changes, so existing help and screenshots remain accurate.

## Tracking runs in the inference worker at a fixed small cost

`src/vision/tracking/` tracks each camera's detections and counts them through zones and lines inside `inference.worker.ts`, after decoding and before the result returns. The main thread gains no tracking work. It reads the finished `tracking` field when it builds signals. A tracker holds at most 64 tracks and reads at most 64 detections a frame, a session at most 64 cameras and a worker at most 256 camera region entries.

A local probe on an Apple M5 Pro, macOS arm64 and Node 26.13.0 replayed 2,000 frames per size after a 200-frame warm-up. Each frame held the stated number of moving detections of two classes, two zones and two lines. It timed `trackResult` and `visionSignalValues` for the same frames with and without the `tracking` field.

| Detections per frame | Tracking median | Tracking p99 | Signals without tracking | Signals with tracking |
|---|---|---|---|---|
| 1 | 0.9 µs | 7 µs | 1.0 µs | 2.5 µs |
| 8 | 5.5 µs | 12.9 µs | 3.5 µs | 6.0 µs |
| 32 | 33.9 µs | 74 µs | 11.0 µs | 16.8 µs |
| 64 | 100.5 µs | 148.5 µs | 21.5 µs | 29.4 µs |

At the 64-detection cap, tracking adds about 0.1 ms in the worker and 8 µs on the main thread's signal build, against an inference step that takes milliseconds even for the smallest model. The added latency to the signal path is the worker time. A real 4-slot WASM detector frame in `routines/visionTracking.test.ts` runs through the same path.

Memory was measured as heap growth over 64 cameras, each fed 300 frames of 64 detections with two zones and two lines, after forcing garbage collection. It came to 17.3 KiB per camera at the track cap. This is a single-machine probe, not a CI threshold, and no timing assertion exists. The bound itself is asserted: `tracker.test.ts` checks the track, detection and camera caps hold however many objects appear.


## Inference worker setup on Check 46099587690

[Check 46099587690](https://github.com/JamelHammoud/basecase/actions/runs/46099587690) at `b027e6a8929d7195e2073911e58528752f7345e6` failed `inferenceWorker.test.ts` on Ubuntu in its 10000 ms beforeAll hook. Its only detection declaration did not execute. The log does not distinguish bundling, browser launch, page creation or navigation. No intervening change to this fixture since last green `04c830ec7de8eabf859ad011c6e143466529daab` establishes a broken merge. This is a Linux setup deadline with unresolved initial cause, not an established flaky assertion or environment regression.

The fixture had a separate reproducible ownership defect: `app` became available only after all setup completed. Hook timeout left afterAll without ownership of a browser or server that arrived later. Launch failure also happened outside its cleanup block. The fixture now retains its pending setup promise, aborts on teardown and closes late browsers and the HTTP server. Chrome starts directly on the test origin through a persistent context, removing separate context, page and navigation operations. Launch consumes the remaining existing ten-second setup budget. Five controlled lifecycle tests exercise normal closure, cancellation during launch, launch refusal, a missing initial page and preservation of the setup error when browser cleanup rejects, including an unreachable server after each cleanup. They do not measure hosted startup speed.

On macOS arm64 at the failed base revision plus this candidate, the named changed-file check passed six related files and fourteen assertions, including the real production worker and all four lifecycle cases. Linux candidate completion and a controlled before/after rate remain unmeasured. The pixel, encoded-image, corrupt-image and backend assertions remain unchanged. No new exclusion, retry or longer hook was added. These setup facts do not explain the separate Windows vision-training result or web signal failures.


## Shared camera consumers avoid duplicate rendering

The compiled-hook fixture at `af0bb91db8fc27bc157db1bbba0e611d18fda0a3` mounts a visible tile and a hidden consumer with identical cameras in one vision source. Each opened its own render worker when continuous inference became active. A scene-scope replacement opened two more. Both workers rendered and transferred images for the same inference assignment.

A local diagnostic probe used the production React compiler, software GL, WASM inference, the existing white target and pixel-sensitive ONNX model on an Apple M5 Pro, macOS arm64, Node 26.13.1 and Chrome 158.0.8127.37. Worker message and pixel-read instrumentation recorded four render-worker creations before the correction and two after it. The initial result arrived at 2109.52 ms before and 1566.07 ms after. Completion through scene-scope replacement fell from 3497.44 ms to 2298.60 ms. These are single local observations including diagnostic overhead, not a failure-rate measurement or hosted result. Evidence during implementation is `scratch/camera-startup/pixels.log` and `scratch/camera-startup/coverage-candidate.log`.

The baseline's first inference pixel read blocked for about 1614 ms, with another roughly 1202 ms after replacement. CPU-backed staging and disabling accelerated 2D canvases moved that cost into the producer rather than removing it. Neither candidate is retained. Presented-feed coverage removes duplicate producers instead. Frame pacing, rasterization, bitmap transfer, inference, deadlines and the existing five-second callback budget stay unchanged. The simulation-link lease correction and takeover assertions were added after the timing probe and are covered by the final named-file check. No Linux or Windows candidate timing or throughput claim is established. [Hosted failure evidence](testing-cameras.md#shared-feed-repair-on-check-46155442586) retains those limits.

## Compiled fixture source-map work

A focused build-only probe on macOS arm64 compared the exact `liveCameraFixture.ts` Vite configuration with Babel source maps enabled and disabled. Both retained the production React compiler, unminified output and all real worker assets. The ordered observations took 1479.55 ms and 1258.48 ms. Every emitted filename, content length and SHA-256 matched, including the 3,614,096-character main module, renderer and inference workers, and ONNX WASM. The final output publishes no source maps, so Babel's intermediate mapping work is discarded.

The source-map setting now omits that work. This is one ordered local comparison, with possible warm-process effects, not a controlled hosted rate or proof that the Linux ten-second setup failure is repaired. A separate constant-import split probe changed the main module by only 692 characters and did not justify a renderer refactor. That probe is not retained. Scripts and results remain in `scratch/repair/camera-build.mjs`, `camera-build.log`, `camera-constants.mjs` and `camera-constants.log`. [Current camera failure evidence](testing-cameras.md#compiled-camera-setup-on-check-46183421565) records the active hosted gap.

The final named thirteen-file check passed on macOS arm64 at the failed workload plus this candidate. It ran seventeen assertions across seven files in 7.46 seconds, including all three compiled live-camera declarations, the production inference worker, fixture lifecycle and retained-source checks. Formatting, lint, types, documentation and the 395-page site check passed. This different-platform pass does not establish Linux or Windows recovery. The log is `scratch/repair/focused-check-final.log`.


## Camera feed host dependencies

The compiled-camera setup failure in [Check 46186079490](https://github.com/JamelHammoud/basecase/actions/runs/46186079490), workload `83c5d8cea841225b42cb76f99b2b88b8ef1b7a8d`, spends 8390 ms compiling before launching Chrome. `LiveFeed` imported `liveStage.ts` solely for two image dimensions. That static edge also made the host bundler visit the renderer, training passes, captured-world renderer and video dependencies. Rendering already belongs to `feed.worker.ts`.

The constants now live in the existing `streamPace.ts`. The renderer imports its large default there, and the unused `cameraStage.ts` re-export is removed. A build-only probe on macOS arm64, Node 26.13.0, uses the fixture's production React compiler, unminified output and real worker assets. The host transform inventory falls from 667 to 575 modules, removing 92 visits. Main-module length falls from 3,614,096 to 3,613,404 characters. One ordered pair takes 1340.670166 ms before and 1283.443042 ms after. All assets except the main module and feed worker retain identical SHA-256 values. The feed worker retains its exact length and physical rendering path, with changed bundler naming and source ordering.

These are dependency counts and one local build pair, not a hosted latency distribution or failure-rate improvement. The raw inventories and asset digests are `scratch/camera-bundle-baseline.json` and `scratch/camera-bundle-candidate.json`. Setup also starts compilation and Chrome concurrently instead of adding their durations. Lifecycle tests prove this ordering and cleanup ownership without timing assertions. [Failure and coverage evidence](testing-cameras.md#overlapped-inference-setup-on-check-46186079490) retains the unresolved hosted outcome. No loading is paused, throttled or deferred.
