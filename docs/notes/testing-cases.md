# Cases testing evidence

## Teaching admission cancellation review

Review of pull request #2026 reproduced a cancelled teaching startup entering ordinary recording finalization after its saved-policy load finished. `startCaseTeaching` returns null when the startup lease has expired before dispatch. `beginTeaching` nevertheless called `finish`, which requested `stopRecording(undefined)`. If Stop had already disposed the simulator, the worker had no engine and returned no recording reply. The finish guard then remained set, preventing later tries from finishing. If a new try had begun instead, that ordinary stop request could consume its recording and stop its drive.

The regression in `useCaseTry.test.ts` holds admission, cancels its lease and releases a null result. The baseline failed because it requested ordinary recording finalization. Evidence is `scratch/review-2026-startup-red.log`. A cancelled admission now returns before touching finalization. Acknowledged starts retain identified completion, including starts whose lease expires while the worker replies. The regression covers cancellation alone and cancellation followed by a new ordinary try, checking that the obsolete continuation neither finalizes its recording nor stops its drive. `caseTeaching.test.ts` additionally covers late source refusal. A cancelled source lookup returns null instead of reaching the old attempt’s failure handler, while a current lookup still reports its refusal.

The six-file `check:changed` passed formatting, ESLint, documentation, site validation across 385 pages, TypeScript and all twelve related tests across five files. The related phase reported 724 ms. Evidence is `scratch/review-2026-admission-check.log`. These are hook and admission checks, without a local browser execution. The existing Case controls, Library ownership and dataset browser declarations remain for CI.

## Teaching rebuild after the navigation failure

The closed attempt’s final [Linux browser Check](https://github.com/JamelHammoud/basecase/actions/runs/44882615261/job/136780996910) passed the dataset correction and frozen warm-start declaration in 20.854 seconds. The continuous-try declaration reached ownership readability, then failed while waiting for a timeline Close button. It took 52.275 seconds, including the unchanged 30-second locator deadline. This establishes neither completion of the long-history assertions nor a Windows pass.

`CanvasCard.tsx` hides that Close control when `useCaseRun` supplies the playback console header. Its Done action calls `timeline.close`. The rebuild uses that ordinary Done button, scoped to the Case console area, and asserts the timeline is gone before replacing the fixture recording and reopening it. Existing text bounds, complete labels and timestamps, canvas containment, keyboard scrolling and unchanged playback-frame assertions remain. No timeout, retry, geometry tolerance or source assertion changed. The two declarations remain for CI execution.

Implementation, generated fixtures, screenshots and prior measurements are recovered from the closed attempt at `0730a8bfac7a700499109417f42746a86697360a` onto its unchanged base `fc9d421df0694c00a5aa12b18f9b9d0be28a9246`. Historical native results below describe that source, not a new training run in the rebuild. The help and announcement publication dates are 21 November 2026. Existing screenshots still describe the same controls. Dataset guide eligibility now states the failed-correction exception and full-context worker preparation beside its ordinary-demonstration rules. The rebuild’s preflight reports twenty unchanged covering articles. Their retained paths match the source-specific dispositions below. The current audit confirms that all 63 unique referenced images match the base bytes and retains article, source and image identities in `scratch/teaching-help-audit.json`. The new teaching article owns the policy, correction, ownership and dataset states. These content checks do not establish a fresh browser pass.

### Rebuild recording-fixture repair

At revision `92efd36a0a074c20bd644ca3a42a2ad01db8282b`, Linux Check passed the frozen warm-start browser declaration in 23.414 seconds. The continuous-try declaration reached the long-history fixture, then failed at `manyTeachingIntervals` reading `recording.teaching` from a null decode after 36.297 seconds. The aggregate Check failed because `e2e-changed` failed. This is separate from the earlier Close-button navigation failure. The log also reported two preview servers remaining at shutdown, which this repair does not attribute to the decode failure.

The helper passed a Node Buffer into `decodeRecording`. Its `sliceArrays` uses `bytes.slice(...).buffer` to make each typed array. Buffer slicing retains the complete backing store, so teaching lengths fail validation. Browser Uint8Array slicing copies only the selected bytes. The fixture now uses the same `base64ToBytes` and `bytesToBase64` helpers as the desktop try store. Production decoding and all browser assertions remain unchanged.

A scratch probe built the existing correction-snapshot fixture in code, reproduced a null decode with Buffer, then decoded the same base64 through the shared helper. It verified complete recording equality, generated 40 ownership intervals and verified equality and all 40 intervals after re-encoding and decoding. That single test passed locally in a 543 ms Vitest invocation. Source and output are `scratch/teaching-base64.test.ts` and `scratch/teaching-base64.log`. This verifies the fixture byte path, not browser scrolling or a hosted-platform pass. The three-file changed check passed formatting, ESLint, docs and TypeScript. Its output is `scratch/teaching-revision-check.log`. Browser execution remains with CI, without changed deadlines, retries, skips or assertions.

### Playback containment reference repair

The supplied PR #2026 Linux changed-browser log reached all 40 ownership intervals and passed ownership readability. It then compared the timeline’s bottom, 694.5 px, with the first visible canvas’s bottom, 336.5 px. The continuous-try declaration failed after 15.975 seconds. The frozen warm-start declaration passed in 15.093 seconds. The aggregate Check failed only because `e2e-changed` failed. The later Vite shutdown warning does not identify a containment cause.

The selector used document order across every visible canvas. `DEFAULT_CONSOLE` puts its camera area before the scene card, and `CameraTile` renders that preview as a canvas. `CanvasCard` owns the bottom-anchored timeline. The assertion now reads its `[data-canvas-card]` ancestor, matching the existing continuation containment check, rather than treating a console preview as the timeline’s containing viewport. Both vertical comparisons remain exact. Added horizontal comparisons check the other two edges. The 40-interval count, readable timestamps, scroll overflow, End-key access to the final row and unchanged playback-frame assertions remain intact. This repairs the test’s boundary reference without changing product layout, tolerances, deadlines, retries or quarantine.

The three-file `check:changed` passed formatting, ESLint, documentation and TypeScript. Its log is `scratch/teaching-containment-check.log`. Preflight reports no copy findings and the same 17 retained help reminders. Browser execution remains with CI. The existing help audit below remains applicable because this revision changes only browser measurement and contributor documentation. No workflow, label, screenshot state or covered production source changes.

### Rebuild verification

The first 104-file changed check passed ESLint, documentation, all 383 site pages and TypeScript. Its formatting finding in the browser helper was corrected. The default-parallel related phase was stopped after deadline failures in the existing walker-drive, editable-assembly and continuation declarations, plus an electrical suite reporting nineteen skipped cases. Its log remains `scratch/teaching-check.log`. These observations do not identify a cause or establish a failure rate.

The same 104 named files then passed `check:changed` with the supported local `VITEST_MAX_WORKERS=1` setting. It passed formatting, lint, documentation, all 383 site pages, TypeScript and 4,435 tests across 634 passing files. One existing file/test was skipped. The related phase took 484.49 seconds and selected 635 of 1,865 files through 77 production inputs. Evidence is `scratch/teaching-bounded-check.log`. This local resource setting changes no assertions, deadlines, retries, quarantine, repository configuration or CI selection. A separate five-file navigation and documentation follow-up passed its static phases. Its log is `scratch/teaching-followup-check.log`.

All 77 production and native files match the retained experiment revision byte for byte. `scratch/retained-acceptance-evidence.json` records those identities and distinguishes the historical native results from this session’s changed-file execution. No local browser or new native-training experiment ran during this rebuild. The changed browser declarations remain CI work, including the long ownership-list assertions beyond the corrected Done action.

### Revision preflight article audit

The revision preflight listed the 17 retained articles in the table below. Each was read again against the current covered source changes, including the surrounding steps, limits, links and screenshot captions. Their steps remain applicable, so none receives an unrelated text edit or a narrower `covers` list.

`CaseTeachingControls` adds controls only when a retained Case source is available or a teaching session owns the action. Ordinary Drive uses `inPlace = false`. `useCaseTry` still stages the complete team for Try It, while its teaching entry is explicit. `TryOwnership` returns nothing for ordinary scripted recordings, leaving the branching article's checkpoint and export states intact. `STAYS_IN_RUN` includes all three teaching commands. `useCaseRun.done` still closes playback or leaves the running console. These paths preserve the console, driving, branching, multi-robot and run articles' instructions.

The `SkillOrigin` change adds provenance, without changing Arena's variants or Case acceptance. The runtime change belongs to `learnFromTries`, leaving the edited-robot article's Stand mapping and Kit recheck paths intact. `datasetCommands` keeps comparison dispatch separate and chooses vision eligibility, Train and Stop Training through its images branch. Study, sharing, New Case, Build navigation and real-mat controls keep their existing handlers. Worker teaching replies preserve the ordinary frame stream and intent mirror. `createPolicyState` retains the exact missing-joint refusal quoted by simulation troubleshooting.

The 17 articles reference 56 unique images. Every image matches its `origin/main` bytes. Their captions depict the ordinary workflows above, whose controls and states remain in place. No new capture or visual judgment was performed. `scratch/teaching-revision-help-audit.json` records each article's current SHA-256, its covered changed source hashes, the individual disposition from the table, and every referenced image hash against base `85af70d9129e4698616db7c3bce8664d2de046c8`. `scratch/audit-teaching-help.py` reproduces the identity checks. This audit resolves the article reminders by retaining accurate instructions. It does not establish a browser execution pass.

### Current preflight reread

After the containment repair, all 17 preflight articles were read again in full against the current changed source, including their steps, limits, screenshot captions and hub contributions. Each retains the disposition in the table below. The added teaching entry points do not change the ordinary Drive, team try, console arrangement, comparison, Study, sharing, Build or real-mat workflows. Image datasets still dispatch through the vision-training branch. The extracted policy initializer preserves the quoted missing-joint error. Teaching provenance remains optional and does not replace Arena or independent Case acceptance.

The current audit records article and changed covered-source hashes in `scratch/teaching-current-help-audit.json`. All 56 unique referenced images match `origin/main` at `a1343c78bd20cb8b65188be40c16d428e5fd039a`. The images continue to describe the ordinary workflows named by their captions. No article text, capture or coverage declaration needs replacement. `scratch/audit-teaching-preflight.py` reproduces the identity checks. These checks establish source and asset identity, without browser execution or visual judgment. Preflight retains its structural reminders because the accurate articles remain unchanged.

### Help coverage follow-up

A second reading of all twenty preflight articles found three gaps. Console playback now qualifies Space by focus and documents native ownership-list scrolling. Drive troubleshooting names Take Control before manual input during a teaching try. The Case task replaces its passed-only training guidance with fitting samples and independent validation. Seventeen articles retain their existing instructions for the specific reasons below. No covers entry was removed or narrowed to suppress a reminder.

All 63 unique images referenced by these articles match the base bytes. The corrected passages describe focus, ownership and eligibility rather than replacing their ordinary playback or Case states. Their existing screenshots and captions remain accurate for those states. The dedicated correction article retains the ownership and dataset captures. The audit reads source and asset identity without a new browser capture or visual judgment.

`scratch/teaching-help-followup-audit.json` retains each article’s current hash, covered source hashes, per-article disposition and referenced image identities.

| Article under `site/content/help/` | Current disposition and source evidence |
| --- | --- |
| `arena.md` | Retain. artifacts.ts adds optional teaching provenance to SkillOrigin. Arena variants, independent Case judgment and acceptance bars are unchanged. |
| `arrange-a-case-console.md` | Retain. Teaching commands join caseCommands.tsx without changing Add Panel, editing, layout persistence, undo or the source-edit refusal for a normal try. |
| `branch-a-simulated-try.md` | Retain. TryOwnership renders only for teaching records. Scripted checkpoint selection, branching, original deadlines and portable export retain their paths. |
| `compare-saved-tries.md` | Retain. datasetCommands.tsx changes policy-training sample eligibility. Compare Tries, alignment, saved signals, cameras and comparison closing are unchanged. |
| `compare-two-robots-on-a-case.md` | Retain. Teaching commands are additive. Compare With still uses the same scene comparison, seeded Case runs and current retained-skill selection. |
| `drive-a-robot-in-the-simulation.md` | Retain. useDrive inPlace defaults to false. The documented no-Case Drive still sets its controller and respawns, with the same input and fall-check behavior. |
| `get-a-robot-ready-to-build.md` | Retain. CaseSections.tsx adds controls only in Try. Case Checks navigation, readiness, seeded results and the pictured Build controls are unchanged. |
| `make-a-case.md` | Retain. Case construction, naming, removal and comparison handlers are unchanged. Added teaching commands do not alter New Case or agent-authored console setup. |
| `play-a-try-through-its-console.md` | Corrected. Playback keys yield Space, Home and End to a focused ownership list. Narrowed manual-input wording and described the additional ownership channel. Existing captures show ordinary playback. |
| `put-two-robots-in-one-case.md` | Retain. The normal useCaseTry path still stages a team and records both arms. Teaching is explicitly requested and refuses multiple robots. The documented manual team workflow is unchanged. |
| `retrain-an-edited-robot.md` | Retain. skillsRuntime.ts changes learnFromTries cancellation and freshness. Local Stand mapping, Motor Kit retraining and Arena recheck are unchanged. |
| `run-a-case.md` | Retain. The new teaching and correction commands are included in STAYS_IN_RUN, matching the existing statement that driving, trying and dataset commands keep the Case open. Done still leaves or closes playback. |
| `run-a-trained-skill-on-the-emulated-robot.md` | Retain. useSimWorker.ts adds teaching replies and recording finalization. The existing frame stream, intent mirror, skill Try and Operate motor-stop path are unchanged. |
| `share-a-robot-as-a-link.md` | Retain. The shared command list gains teaching entries. Sharing handlers, account setup, gallery admission, bundle contents and the pictured publication states are unchanged. |
| `study-design-options.md` | Retain. Teaching commands leave Study dispatch, design choices, worker evaluation, comparison, Apply and undo unchanged. |
| `train-a-vision-model.md` | Retain. datasetCommands.tsx still chooses vision eligibility and its existing Train/Stop actions whenever images are present. The changed sample count applies to policy cloning. |
| `troubleshoot-app-simulation-stops.md` | Retain. createPolicyState preserves the missing-joint error. Ordinary simulation admission, stop/restart, tendon refusal, measured model controls and error recovery paths are unchanged. |
| `troubleshoot-drive.md` | Corrected. During policy ownership, keyboard commands do not replace the actor. Added Take Control before drive keys for a teaching try. Ordinary Drive, fall-check and input recovery guidance remains unchanged. |
| `try-a-case-on-your-real-robot.md` | Retain. CaseSections.tsx keeps mat admission, Try on Real Robot, tracking and Real results unchanged. Teaching controls do not replace the documented camera workflow. |
| `try-a-case.md` | Corrected. Dataset training now accepts explicitly selected corrections alongside ordinary demonstrations. Replaced the passed-only training condition with fitting-sample and validation requirements. |

## Simulated teaching primitives

### Ownership layout recurrence in pull request #2009

The next supplied Linux run still reported the same seven strings after full-width flex rows. The continuous-try declaration failed in 30.997 seconds, while frozen warm-start preparation passed in 19.310 seconds. The log contains no rectangles, so it cannot establish whether the text exceeded its parent or the ownership root. The aggregate Check only reflects that browser failure.

This revision removes horizontal flex allocation from interval rows. Labels and ranges use separate padded block lines, and each complete timestamp range renders as one text node. The existing readability assertion still checks every text rectangle and overlaps. Both ownership assertions now retain root, list, row and text rectangles and computed fonts on failure. This diagnostic runs only after failure and rethrows it. Deadlines, retries and the shared assertion remain unchanged. No local browser run was performed. Linux and Windows geometry confirmation remains pending CI.

The six-file revision check passed formatting, ESLint, documentation, all 383 site pages, TypeScript and 13 related tests across seven files. Vitest reported 419 ms. Evidence is `scratch/revise-2009-check.log`. Preflight reports no copy findings and 22 unchanged-article overlap reminders. Their dispositions are retained in the table below. The correction article still describes source identity and intervals without promising a horizontal arrangement. No protected path differs from `origin/main`.

The supplied Linux changed-browser log from 21 November failed the Library ownership readability assertion again after the natural-width row change. It reported seven text-bound violations across two Correction labels and five timestamps. The continuous-try test took 29.472 seconds. Frozen correction selection and compatible warm-start dispatch passed in 18.666 seconds. The aggregate Check failed because this browser job failed, with no separate aggregate defect in the supplied log. Vite also reported a shutdown timeout after the assertions.

Natural-width packing did not establish readable ownership rows. Each interval now occupies a full-width row instead of sharing a line with neighboring intervals. Both label and time range grow into spare row width instead of retaining tightly fitted text boxes. The complete range can wrap below its label and remains on one line. The existing full text-bound assertion, ownership counts, source hash, zero retries and deadlines remain unchanged. No browser run was performed locally. CI owns confirmation on Linux and Windows.

The three-file revision check passed formatting, lint, documentation, all 383 site pages, TypeScript and 13 related tests across seven files. Vitest reported 1.06 seconds. The log is `scratch/revise-2009-check.log`. Preflight retained only the 21 unchanged-help reminders covered by the article audit below, with no copy findings. The protected-path scan against `origin/main` returned no paths.

Work on #1988 starts from `d9cd830214a8c1aa246407492d8fadba82f1e107`. The first three assertions in `src/sim/teaching.test.ts` failed because the engine had no teaching API. The initial evidence is retained in `scratch/teaching-red.log`. The subsequent focused changed-file check passed those three tests against real WASM MuJoCo in 726 ms. Its log is `scratch/teaching-focused-check.log`.

The fixture uses the generated three-joint fixed arm and a previous-action-sensitive policy. It exercises two policy/operator handoffs, preservation of qpos and time at handoff, measured manual initialization, fresh policy output from the last applied operator action and unchanged source policy JSON. A stuck fault spans the correction and the return to policy. Every physics boundary carries one owner. The recording round trip retains faults and the ordinary contact channel. Malformed ownership, missing arrays, truncated controls, duplicate timestamps and nonfinite history are refused. A separate declaration checks selection at a frame timestamp rounded above its physics boundary.

The first broader changed-file run selected 536 related files. It passed 3,779 tests and hit seven unchanged 5,000 ms deadlines. These were replacement-finger lifecycle, small-cube-flat replacement grasp, Hand Off to a Spot replay, two-slot Hand Off to a Spot, changed-bottom-side electrical Kit refusal, hexapod turn-away-to-walk and 1,000-image condition resources. The full log is `scratch/teaching-check.log`. This identifies declarations and their deadlines, without attributing their execution time to a particular setup or behavior stage. No timeout, retry or quarantine changed.

The final production-input check in `scratch/teaching-current-check.log` passed formatting, lint, docs, site copy and types. It selected 537 related files and passed 3,757 tests. Eighteen existing test declarations timed out, alongside the electrical Kit's 10,000 ms setup hook. The test deadlines were 5,000 ms except Lighten's 30,000 ms deadline. The failures cover both replacement-finger lifecycle declarations, four replacement grasp rows, hexapod reach and terrain references, chest scene persistence, two selected-object picks, the two-slot handoff, Lighten, two hexapod transitions, recorded-world mapping and the two 1,000-image resource declarations. No teaching assertion failed. Exact declaration names and errors are retained in `scratch/teaching-current-failures.json`. A failed broad run does not establish that these primitives are ready to publish.

The final focused changed-file check passed all five teaching declarations, with Vitest reporting 353 ms. It also passed formatting, lint, docs, all 364 site pages and types. Its log is `scratch/teaching-focused-final.log`. This establishes the primitive checks on macOS, without browser, hosted-platform or native learning evidence.

The continuation adds an actual worker lifecycle check in `teachingWorker.test.ts`. It starts a 0.2-second Case, performs repeated ownership requests and verifies one identified recording at automatic completion. It starts another session, replaces the scene and verifies preservation before model destruction. A third session is disposed during a correction, with the final recording sent before disposal acknowledgment. Repeated stop requests produce no second recording.

`teachingTasks.test.ts` runs ten generated nominal tasks through real WASM: block pickup, cylinder transfer, tray placement, drawer pulling, hinged-lid opening, button pressing, lever operation, object pushing, obstacle-aware reaching and placing a block inside a chest. The fixtures include the 1.05-scaled arm geometry and changed effector bindings. Each nominal reference passes and each independent stationary actor fails. The pushing fixture requires physical contact and final object placement. The reaching fixture requires both targets in order and forbids obstacle contact. Five rows include native actuator history with a 6 ms delay. Every teaching row crosses a weak fault during correction, checks repeated handoff state continuity, complete deadline, one boundary owner, portable round-trip state and scoring parity without ownership metadata. Contact transitions are required in the nine contact tasks. The first matrix observation passed all ten rows in 8.63 seconds. Evidence is `scratch/teaching-matrix-check.log`, whose static findings were corrected afterward.

The latency acceptance test reproduced mislabeled delayed policy actions before the fix. `ControlDelay` now carries originating ownership through its existing queue, and recording occurs after that wrapper and control limits. The focused delay selection passed all 15 tests in 567 ms. A further declaration reproduces controls queued before teaching being mislabeled as operator targets. Such controls must remain explicit context, including controls left by a previous teaching session. The queue also retains its source session, so actions from an earlier session remain context. Startup adopts the last applied controls even when the policy controller was just replaced.

A combined focused check passed 24 tests across the five teaching, dataset and preparation files in 19.39 seconds. It passed formatting, lint, site copy and types. Evidence is `scratch/teaching-integration-final.log`. A subsequent focused run passed all 20 declarations across source admission, teaching primitives and the eleven task/scoring rows in 11.29 seconds. This includes a physical deadline missed before intervention. It passed static phases and types. Evidence is `scratch/teaching-entry-fix-check.log`.

The required 76-file check passed formatting, lint, docs, site copy and types, then failed its related selection. Vitest selected 583 files and reported 3,942 passed tests, 132 failed tests and 51 skipped tests in 349.48 seconds. Forty-one files failed and one file was skipped. Seven new teaching task rows hit the existing 5,000 ms deadline: block pickup, cylinder transfer, tray placement, drawer pulling, lever operation, object pushing and placing a block inside a chest. The teaching task file took 87.955 seconds in that run, versus the focused observations above. Other failures include native parity, existing gripper generation, Kit transitions and image resource checks. Four suite setup hooks also reached their existing deadlines. No timeout, retry or quarantine was changed. These observations establish a failed required check, not a cause. The full log and exact failure declarations are `scratch/teaching-all-final-check.log` and `scratch/teaching-all-final-failures.json`.

After that check, the control-boundary dispatch was refined to construct payloads only for teaching or an explicit boundary hook. Ordinary recording installs no teaching hook. The unchanged latency wrapper keeps its ownership buffers empty until a teaching session needs them. A focused current-input selection is recorded in `scratch/teaching-owned-final-check.log`. The required selection remains failed and must be resolved before publication.

The retained work was integrated with main `6042d2712fb419357dbf6f09847e876350c470a1`, including the continuation workflow. Merge recovery preserved the earlier diff and the newly shipped protocol, checkpoint recorder and historical branch methods. A focused selection passed 17 tests across six files, including teaching and continuation worker paths. Another passed 26 tests across six files, including the ten-task matrix, continuation takeover, portable checkpoint handling and correction preparation. Logs are `scratch/recovery-main/combined-check.log` and `scratch/recovery-main/pipeline-check.log`. Early identified recording replies remain available to their matching session, while unsolicited ordinary replies are discarded. `useRecordingLink.test.ts` covers that distinction.

The documentation capture passed in 41.79 seconds without retries. It used ordinary Try Policy, two Take Control and Resume Policy handoffs, keyboard hand motion and R/Start over. Exactly one try was saved. Library reopened its source identity and ownership intervals. An ordinary multi-selection gathered the teaching try and four originals across the Library groups. Use Corrections selected two operator windows, and Train from Tries dispatched the frozen revision with a warm actor. Four validated help PNGs and the changelog cover are retained under `site/public/`. Evidence is `scratch/recovery-main/capture-selected.log`. The runner reported a Vite close timeout after the test passed. No deadline, retry, boot overlay or shared harness was changed. This capture does not establish Linux or Windows execution, native learning improvement or every scene-retirement path.

The two focused browser declarations remain in `e2e/teaching.e2e.test.ts` for CI, with zero retries. Their entry helper now focuses the unobstructed canvas region used by the passing capture. The controlled browser actor and fabricated ready evidence are orchestration fixtures, not training or acceptance evidence for a learned policy. Real candidate judgment is measured separately in the Skills note.

A required current-main selection passed 4,227 tests across 608 files and failed one new chest teaching row at the existing five-second deadline. One file and one test were skipped by existing policy. The log is `scratch/recovery-main/all-check.log`. A controlled standalone chest observation measured 419.411 ms for its reference, 202.058 ms for the full native stationary negative and 158.118 ms for a one-layer stationary negative. Both negatives produced identical complete traces and failed the contract. The matrix now uses that smaller independent stationary negative while retaining the native actor for teaching. Its portable qpos assertion compares exact bytes instead of walking numeric elements in the matcher. No assertion, deadline or task was removed. The following focused selection passed 19 tests in 7.13 seconds, including the complete matrix and new retirement notification check. Logs are `scratch/recovery-main/chest-profile.log` and `scratch/recovery-main/retirement-green.log`. This focused result does not supersede the required selection's failure.

The scene-retirement regression first reproduced a missing finish request after the session listener was removed. A second regression reproduced an asynchronous save appending the original try to a replacement scene. Retirement now requests final scoring, and stored-try insertion checks the current scene before updating its project. The original try's global Library record retains its original context. Red evidence is `scratch/recovery-main/retirement-red.log` and `scratch/recovery-main/scene-red2.log`.

The final named-file check selected 612 related files. It passed 4,223 tests and failed seven at their existing five-second deadlines, with one existing skipped file and test. The failing declarations are the chest teaching row, two-slot handoff, replacement-finger lifecycle, two replacement-grasp rows, body identification and saved-world mapping. The chest row took 6.465 seconds. Static phases, documentation, all 372 site pages and types passed. Logs and exact declarations are `scratch/recovery-main/final-check.log` and `scratch/recovery-main/final-failures.json`. The required check remains failed. No cause is inferred from these durations.

The focused scene-storage check passed seven tests across four files in 693 ms. Its original-scene insertion regression passed after guarding replacement-scene mutation. Additional retirement captures reached the saved Library tile after closing the original scene, but did not produce a readable ownership view. Reopening the scene is asynchronous, and playback also needs the compatible robot and Case world. The corrected scratch script awaits the restored tab before opening that Case. Its last observation stopped at the unchanged 30-second `page.goto` deadline before startup. The end-to-end retirement playback remains unproven. Evidence is `scratch/recovery-main/retirement-capture.log`, `retirement-reopen-capture.log`, `retirement-case-capture.log` and `retirement-restored-capture.log` in the same folder. No deadline, retry, skip or shared harness was changed.

Covered help was checked against the retained ordinary paths. The dataset overview’s claim that training excludes all failures and requires five passed tries was made untrue by correction selections, so those lines were corrected. The training and export articles distinguish corrections from ordinary demonstrations. The remaining covered articles describe unchanged Case construction, manual Drive, historical scripted branches, console arrangement, ordinary replay, comparison, Multiply, sharing, emulated and real-robot workflows, engineering Checks, Arena, Study and vision training. Their existing labels and images describe those retained paths. The new teaching states have their own article and captures. Preflight still emits unchanged-article coverage reminders.

### Recovery after the retained deadline failures

The corrected scene-retirement capture passed in 36.24 seconds. It closed an actively corrected scene, awaited the restored source tab, reopened its Case and found exactly one saved Library try. Its ownership view contained the operator interval. The capture used ordinary controls and kept existing deadlines and zero retries. Evidence is `scratch/recovery-finish/retirement-capture.log` and `scratch/teaching-retirement.png`. Vite again reported a close timeout after the passing test. The earlier startup and fixture-navigation failures remain above as historical observations, not current retirement failures.

A phase profile of the complete chest path retained its 27-second Case and 13,500 physics boundaries. Reference generation took 406.374 ms, the independent stationary negative 166.257 ms and teaching 289.206 ms. Portable round trip took 22.614 ms, with scoring at 14.811 and 14.466 ms. Evidence is `scratch/recovery-finish/chest-phases.log`. This is one local observation, not a performance guarantee. The two independent goals now have separate matrix declarations: physical reference/negative validation and continuous teaching ownership. All original state, ownership, contact, delay, fault, portable, source identity and scoring assertions remain. Immutable reference recordings are shared within the file, including the early-deadline test, so each task’s reference is generated once. No physics steps, task duration, contract, timeout or assertion was removed. The focused selection passed 21 tests in 2.81 seconds before the final redundant reference generation was removed.

The subsequent default-parallel changed-file selection passed static phases, types and all 372 site pages. It passed 4,239 tests across 610 files, including every teaching assertion, and failed the unchanged replacement-finger complete-history declaration at its existing five-second deadline, observed at 5.046 seconds. One existing file/test was skipped. The selection took 121.15 seconds. Evidence is `scratch/recovery-finish/all-check.log`. The same declaration has earlier deadline observations in the replacement-finger review evidence below.

One controlled comparison ran the exact same 93 named inputs with `VITEST_MAX_WORKERS=1`. It passed 4,240 tests across 611 files, with one existing quarantined file/test skipped, in 433.11 seconds. Static phases, types and all 372 site pages passed. Evidence is `scratch/recovery-finish/single-worker-check.log`. The installed runner supports this environment variable. No timeout, assertion, retry, skip, quarantine, repository configuration or CI configuration changed. This slower local comparison was justified by the isolated unchanged CAD deadline and the earlier same-declaration evidence. It is not an added check or wait in the loop. The parallel failure remains part of the evidence. CI executes the two focused browser declarations through its existing Linux and Windows jobs.

### Covered help audit for policy corrections

The current preflight follow-up re-read all 22 flagged articles against their 14 changed covered sources. Two articles needed the new focus exception: Keyboard shortcuts and Scrub a try on the timeline now explain that Home, End and Space scroll the focused ownership list. The timeline task tells readers to click a joint lane to restore playback keys. The ordinary handlers, labels and instructions in the other 20 articles remain valid for the reasons in the table below. Every one of their 65 unique referenced images matches `origin/main` byte for byte. Their captions describe retained ordinary states, and the dedicated correction article already shows ownership intervals. No image replacement is needed for this keyboard clarification.

Current article hashes, covered sources and image identities are in `scratch/current-help-audit.json`. The source diff inventory is `scratch/current-help-source.diff`. This audit checks instructions and source/asset identity without judging appearance or establishing browser geometry. Preflight continues to list unchanged covered articles because it has no acknowledgment input.

An earlier audit checked twenty-five preflight articles against their covered source changes. Four articles now clarify correction limits or independent Case acceptance. The other twenty-one retain their instructions and labels. All 69 unique referenced images match main byte for byte. Their captions describe retained ordinary paths, not the new teaching states. The dedicated correction article carries the new teaching captures. No screenshot was judged visually or recaptured solely for this audit.

| Article | Retained contract or correction | Images |
| --- | --- | --- |
| [arena](../../site/content/help/arena.md) | SkillOrigin gains optional teaching provenance only. Arena variants, confidence thresholds, freshness rules and the separate 32-run Case judgment stay unchanged. | 1 |
| [arrange-a-case-console](../../site/content/help/arrange-a-case-console.md) | caseCommands retains addPanelCommands, console layout editing and STAYS_IN_RUN entries. Dragging, resizing, confirmation, undo and layout limits are unchanged. | 2 |
| [branch-a-simulated-try](../../site/content/help/branch-a-simulated-try.md) | TryTimeline adds optional ownership metadata only. BranchTryControls and checkpoint selection remain. Policy controllers still cannot restore historical checkpoints. | 4 |
| [compare-saved-tries](../../site/content/help/compare-saved-tries.md) | datasetCommands changes only policy-training sample counting. Compare Tries, alignment, signals, source identity and recording limits keep their existing handlers. | 3 |
| [compare-two-robots-on-a-case](../../site/content/help/compare-two-robots-on-a-case.md) | caseCommands retains Compare With handlers. Its twenty-run comparison, saved Case policy selection and cost/weight rows are unchanged. | 2 |
| [drive-a-robot-in-the-simulation](../../site/content/help/drive-a-robot-in-the-simulation.md) | useDrive defaults inPlace to false. Ordinary Drive still sets its controller and respawns. The key, gamepad, camera, gait and stop paths are unchanged. | 0 |
| [get-a-robot-ready-to-build](../../site/content/help/get-a-robot-ready-to-build.md) | CaseSections adds teaching controls in Try only. Checks, readiness, payload, current estimates, twenty-run Case results and their navigation are unchanged. | 6 |
| [keyboard-shortcuts](../../site/content/help/keyboard-shortcuts.md) | Added the ownership-list focus exception for Home, End and Space. Other key mappings and shortcut groups are unchanged. | 0 |
| [lerobot-dataset-contents](../../site/content/help/lerobot-dataset-contents.md) | Clarified that correction windows are excluded from both layouts. episodes defaults remain DATASET_FPS=25. The alternate cadence is for internal correction training only. | 0 |
| [make-a-case](../../site/content/help/make-a-case.md) | caseCommands retains New Case, builder, import-world, naming, deletion, comparison and mat commands. Teaching commands are appended separately. | 4 |
| [multiply-a-try-into-demonstrations](../../site/content/help/multiply-a-try-into-demonstrations.md) | Clarified the takeover limit. replayTry starts the saved controller and schedules commands, faults and world events, but never replays teaching ownership. Ordinary manual Multiply and its screenshots remain valid. | 3 |
| [play-a-try-through-its-console](../../site/content/help/play-a-try-through-its-console.md) | TryTimeline inserts TryOwnership after SegmentLane only when teaching metadata exists. Ordinary playback, cards, recorded video, device-command display, speed, loop and Done are unchanged. | 3 |
| [publish-a-dataset-to-hugging-face](../../site/content/help/publish-a-dataset-to-hugging-face.md) | Clarified that publishing excludes correction windows. frozenDatasetEpisodes filters correction targets. Accounts, token handling, publishing controls, tags, archives and image packages are unchanged. | 1 |
| [put-two-robots-in-one-case](../../site/content/help/put-two-robots-in-one-case.md) | useCaseTry retains teamFor, staged slots, second-arm script and ordinary begin(false). Only the teaching entry passes inPlace=true. Both-arm recording and scoring remain. | 6 |
| [retrain-an-edited-robot](../../site/content/help/retrain-an-edited-robot.md) | skillsRuntime changes learnFromTries cancellation and design guards only. Stand warm mappings, Motor Kit training and Recheck paths remain. Teaching reuse requires the same model. | 4 |
| [run-a-case](../../site/content/help/run-a-case.md) | CaseSections retains Try It, clock, Stop Try and real-robot controls. caseCommands retains Run Case and existing STAYS_IN_RUN commands, adding teaching commands to that set. | 5 |
| [run-a-trained-skill-on-the-emulated-robot](../../site/content/help/run-a-trained-skill-on-the-emulated-robot.md) | useSimWorker adds teaching replies and recording completion handling. Existing pose delivery and policy playback remain. No daemon, safety limit, motor-stop or package-export implementation changed. | 0 |
| [scrub-a-try-on-the-timeline](../../site/content/help/scrub-a-try-on-the-timeline.md) | Added the ownership-list focus exception and a click on a joint lane to restore playback keys. TryTimeline retains effort display, failure positioning, selection, looping and close handlers. TryOwnership is absent from the ordinary tries depicted. | 2 |
| [share-a-robot-as-a-link](../../site/content/help/share-a-robot-as-a-link.md) | caseCommands retains Share Robot. Bundle construction, account flow, browser controls, League admission and the 8 MB limit are untouched. | 3 |
| [simulation-in-basecase](../../site/content/help/simulation-in-basecase.md) | Replaced the claim that every skill must pass Arena with acceptance checks on MuJoCo. Case-derived candidates use independent Case judgment. Model generation, calibration, contacts and other physics descriptions are unchanged. | 0 |
| [study-design-options](../../site/content/help/study-design-options.md) | caseCommands retains Study and comparison entries. Study configuration, immutable baseline, metrics, workers, saved results, apply and undo are untouched. | 5 |
| [train-a-vision-model](../../site/content/help/train-a-vision-model.md) | datasetCommands retains the image branch and vision handlers. Only non-image policy sample counting changes. Vision tasks, limits, grouped validation/test data and retention are untouched. | 4 |
| [troubleshoot-app-simulation-stops](../../site/content/help/troubleshoot-app-simulation-stops.md) | engine and worker retain stop/error paths, movable-joint admission and unsupported-joint/tendon refusals. Teaching is opt-in and does not alter the documented ordinary remedies. | 0 |
| [troubleshoot-drive](../../site/content/help/troubleshoot-drive.md) | useDrive keeps default controller/respawn behavior, focus handling, camera/voice inputs, fall checks and stop controls. Teaching alone requests in-place access. | 0 |
| [try-a-case-on-your-real-robot](../../site/content/help/try-a-case-on-your-real-robot.md) | CaseSections retains realTry as the live source during a real run, plus mat controls and Try on Real Robot. Camera tracking, timing, refusal and Real results are untouched. | 7 |
| [try-a-case](../../site/content/help/try-a-case.md) | Try It, Try Reference, manual drive, team scripts, full-try scoring, Results and existing command labels remain. Try Policy appears only when a saved Case record has passing evidence. Ordinary screenshots do not depict a saved-policy teaching session. | 4 |

The six-file changed check passed formatting, documentation and all 372 site pages. Evidence is `scratch/help-preflight/check.log`. The source diff inventory is `scratch/help-source-review.diff`. Per-article decisions, current content hashes and image identities are retained in `scratch/help-preflight/audit.json`. Preflight still lists unchanged covered articles mechanically. Those reminders do not identify a stale instruction after the source and asset checks above.

Coverage: [cases](../guide/cases.md#testing-coverage). Shared contracts: [Running and testing](../guide/running-and-testing.md#0e-tests).

## Measured workbench placement

Issue #1927 adds nominal entered-placement rehearsal through the existing Case pipeline. The workbench suite uses real WASM MuJoCo and the ordinary contract evaluator. Its generated tasks are:

| Task | Physical evidence |
| --- | --- |
| Block sorting | Lift and place the selected block at its authored spot |
| Tray packing | The same lift-and-place contract inside four fixed tray walls |
| Drawer opening | Passive slider travel and handle contact |
| Hinged-lid opening | Passive hinge travel and handle contact |
| Lever operation | Rotated lever geometry, hinge travel and contact |
| Button pressing | Spring-loaded button travel and contact |
| Cylinder transfer | A physical cylinder with the existing lift-and-place contract |
| Shelf placement | Lift and placement on a fixed 35 mm shelf |
| Conveyor pickup | Pickup from a stopped conveyor surface |
| Fixed receptacle insertion | Placement inside fixed receptacle walls |

The two arm geometries differ by five percent. Alternate tasks use a 1 mm end-effector binding offset. Generated bench translations and yaw rotations cancel through independently composed base coordinates, preserving physical task outcomes against ordinary unrelocated rollouts. Tests retain original contracts and physical parameters, check actual tool and object travel, and refuse distant base placements. One unchanged drawer workbench passes with its clear base placement and becomes obstructed when the base moves into a fixed obstacle. A separate 5 mm and 3-degree relative base change passes physically. A vertical-placement test checks the transformed implicit floor in the emitted model. Separate real-engine controls penetrate the welded base into a fixture and the floor. Their task contracts still pass, but native geometry-distance validation refuses both placements. MuJoCo suppresses welded-body contacts, so recorded contacts alone cannot detect these overlaps.

Transform tests independently compute trigonometric composition, inverse point transforms and orientation changes. They check joint axes and origins, point probes, unmodified dimensions and resistance, and identity under automatic reach adaptation. Other cases cover malformed poses, unsupported joint or velocity semantics, unit isolation, Case and binding changes, a one-bit mesh-coordinate change, corrupt retained fingerprints, cancellation before posting and after posting, source retention, undo/redo and compressed scene-file reopening. The native lifecycle test terminates a warmed production Case worker and awaits its exit while preserving prior evidence.

The initial focused check selected eleven related files and passed 47 tests. A later physics, transport and source selection passed 30 tests in 5.11 seconds. The native worker lifecycle test passed in a 1.51-second invocation. These are local macOS observations, not CI rates. Later owning-file checks supersede them for the final revision.

The documentation capture opened the existing generated drawer Case through Scenes and Cases, entered a 5 mm and 3-degree placement for `bench-arm`, ran rehearsal and captured its passed and unreachable states. It asserted no robot connect or command calls. That dev-server capture took 31.69 seconds including startup and screenshots. A subsequent attempt to capture the identity tooltip failed in `openApp` at the unchanged 30000 ms `page.goto` deadline before reaching its body. The Vite servers then reported a close timeout. This is retained as a local startup gap, without a demonstrated cause or a flake-rate claim. No deadline, retry, shared harness or quarantine changed.

The committed browser declarations separate entry and unreachable refusal from undo and real scene-library reopening. They have not been run locally as e2e declarations. Linux and Windows delivery remain CI-owned. The conveyor fixture is stopped, and the sorting and packing contracts operate on one selected object. The matrix establishes no moving-belt tracking, physical registration accuracy, camera registration, motor execution or learned-policy relocation. Existing recording and platform quarantine owners remain unchanged.

Pull request #1940's Linux Check failed at the entry walkthrough's tooltip assertion on 20 November 2026. The entry test took 62.91 seconds across two attempts, while persistence passed in 20.57 seconds. The test called programmatic focus after clicking Rehearse. `Tooltip` opens for pointer entry or focus matching `:focus-visible`, so that call did not establish the keyboard focus condition. The revised walkthrough hovers the result before asserting both hash labels. All assertions remain, with no timeout, retry or harness changes. Browser verification of this correction remains CI-owned. The aggregate Check failed because the changed-browser job failed, with no separate aggregate defect in the supplied log.

### Workbench help overlap audit

The follow-up for #1940 read all 18 preflight articles against the diff from `origin/main`. `caseCommands.tsx` appends `workbenchCommands(core)` without changing the existing command definitions. `caseChecks.ts` exports the existing `wireRobot` function without changing its body. `SimulatePanel.tsx` inserts Workbench placement between Study and Control, while its existing controls retain their props and order. The section renders only for an open single-slot arm Case. `useCases.ts` adds placement retention and Case-deletion cleanup, and preserves the existing try removal and fixed-base calculations. `docHistory.ts` tracks placements alongside existing fields without changing the history limit or code-only guard. The regular record job still calls `seedReplay` with three arguments, retaining its default randomized effort reconstruction. Only workbench rehearsal supplies `false` for the new fourth argument.

| Article | Instructions and image states checked |
| --- | --- |
| [Arrange a Case's console](../../site/content/help/arrange-a-case-console.md) | Add Panel, moving, resizing, rename, confirmed deletion and console undo use unchanged command entries and console code. The pictured console is separate from the new Simulate section. |
| [Compare two robots on a Case](../../site/content/help/compare-two-robots-on-a-case.md) | Compare With, palette comparison, Results rows, twenty randomized runs and retained-skill selection are unchanged. Exporting the serializer changes no comparison inputs or results. |
| [Drive a robot in the simulation](../../site/content/help/drive-a-robot-in-the-simulation.md) | Drive, keyboard and gamepad controls, reset, stop and camera commands are unchanged. Its steps require no open Case, so Workbench placement is absent. |
| [Get a robot ready to build](../../site/content/help/get-a-robot-ready-to-build.md) | Build Checks, twenty-run Case rows, seeded trails and readiness remain unchanged. The new nominal placement result does not enter Checks or its screenshots. |
| [Make a Case pass with the agent](../../site/content/help/make-a-case-pass-with-the-agent.md) | Make It Pass, the composer and the twenty-run Checks pipeline are unchanged. The serializer export changes no agent verdict or cache behavior. |
| [Multiply a try into demonstrations](../../site/content/help/multiply-a-try-into-demonstrations.md) | Multiply still selects the newest passed try from the palette. Results actions, progress, retained variations, deletion and dataset behavior are unchanged. |
| [Pose and simulate your first robot](../../site/content/help/pose-and-simulate-your-first-robot.md) | Robot insertion, posing, Simulate, Limp, Reset and Stop simulation are unchanged. These steps open no Case, so the new section is absent. |
| [Publish a skill to Hugging Face](../../site/content/help/publish-a-skill-to-hugging-face.md) | Train and ready-skill menu props, publishing commands, Accounts recovery and publication toast are unchanged. Existing images show those same skill menu and toast states. |
| [Replay a failing seed](../../site/content/help/replay-a-failing-seed.md) | The record job keeps randomized reconstruction through the default argument. Trails, first-trip seeking, timeline controls and temporary replay restoration are unchanged. |
| [Retrain an out-of-date policy](../../site/content/help/retrain-an-out-of-date-policy.md) | Train, policy freshness, Retrain, progress and stop behavior are unchanged. The existing policy menu and training image states remain applicable. |
| [Run a Case](../../site/content/help/run-a-case.md) | Run Case, the expanded console, daemon card, Try It, Results and Done are unchanged. Edit Workbench Placement follows the ordinary command behavior that exits the console, consistent with the listed exceptions. |
| [Run a simulation](../../site/content/help/run-a-simulation.md) | SimControls, Control, Push, Results and Peak torque retain their existing inputs. The pictured Build torque-estimate check is unchanged. |
| [Share a robot as a link](../../site/content/help/share-a-robot-as-a-link.md) | Share Robot, Accounts recovery, League submission and gallery rendering are unchanged. The new placement command changes none of the pictured sharing or browser states. |
| [Study design options](../../site/content/help/study-design-options.md) | Study command, choice fields, plot, comparison, Apply and its undo behavior are unchanged. The new section follows Study and changes no Study result or image state. |
| [Teach a robot a skill](../../site/content/help/teach-a-robot-a-skill.md) | Train, Teach it to, Teach, contract interaction and skill rows retain their props. Control, Train and Results keep their documented relative order. |
| [Train a policy from your tries](../../site/content/help/train-a-policy-from-your-tries.md) | The serializer body, retained policy selection and Checks callers are unchanged. Dataset training, thresholds and pictured outcomes are outside the placement path. |
| [Try a Case](../../site/content/help/try-a-case.md) | CaseSection and TrySection remain before the new section, and Control, Train and Results retain their order and behavior. Recording, replay, confirmed try deletion, Multiply and datasets use the same paths. |
| [Undo what the agent changed](../../site/content/help/undo-agent-changes.md) | History still holds fifty steps, and code-only undo still stops at a non-console step. Adding placement snapshots changes neither agent undo nor Revert Changes. |

No step, label or depicted action in these articles became false. Their text and existing captures remain unchanged. This is a source audit, not a new browser run or visual judgment. The already corrected [Make a Case](../../site/content/help/make-a-case.md) article covers the changed deletion behavior, including retained placements. Preflight has no acknowledgment input and continues reporting the 18 unchanged-article overlaps after this audit.

## Selected-object pick baseline

The generated target set contains a small cube, tall carton, thin rectangular bar, wide box, asymmetric rectangular payload, upright short and tall cylinders, a horizontal cylinder, a narrow cylinder and an offset cylinder. Sources retain their exact box dimensions or circular diameters, rotations, 12 g supplied mass and declared friction of 0.8. The fixture arm uses its existing opposing slider jaws. This is a baseline for selected-object evaluation, not evidence about replacement-finger geometry, mounting strength or physical grasp performance.

`selectedPick.test.ts` checks the immutable target snapshot through Case parsing, staging and attempted reach rescaling. It rejects unsupported shapes, missing or negative physical values, oversized targets, insufficient jaw travel, robot-owned targets and selected objects on other goals. Synthetic traces exercise the production Rust contract against palm-only contact, one-jaw contact, pushing, premature release, held final placement and elevated final placement. Changed friction changes the ordinary readiness fingerprint, and contradictory saved dimensions or physical values refuse reopening.

`selectedPick.integration.test.ts` compiles and executes every exact target in ordinary MuJoCo. It encodes and decodes contact recordings, scores saved traces, replays recorded controls and requires matching jaw-contact signals. Removing contact evidence must fail the same contract. `selectedPickPersistence.test.ts` uses ordinary native scene-file encoding and gallery bundle serialization for all ten targets. Seeded placement changes retain the source snapshot and reopen without resizing it.

The scene-source regression initially emitted two bodies for one selected object, one from the loose scene part and one from the staged Case world. The integration assertion expected one and observed two. MJCF loose-part emission now excludes only explicit `sourcePartId` values supplied by selected-target staging. A second regression uses a loose source named `spot` and an ordinary Case marker of the same id. Both remain present because ordinary world and scene ids occupy separate namespaces. Removing loose objects on world-id equality alone failed that assertion. Robot-owned bodies retain their existing ownership.

Replacement-finger coverage is separate from this existing-jaw baseline and is recorded below. Linux and Windows results and physical hardware results are not established by local execution.

## Fixture spring coverage

`src/cases/fixtureSprings.test.ts` checks hinge and slide spring declarations through Case parsing, compressed scene files, reach scaling and generated MJCF. Both force fixtures disable gravity, have no actuators and compare passive force against the declared SI stiffness and rest coordinate. Rejection cases include negative stiffness, infinite stiffness, a nonfinite rest coordinate and a rest coordinate outside the stops. Legacy Cases keep absent spring fields absent.

`src/cases/assemblyCapture.test.ts` exercises the existing Library conversion functions with a supplied-mass two-part chest, nested mesh data, a passive hinge and a rotated mounting frame. It checks JSON retention, full-precision relative placement, remapped identities and independent geometry and limit edits across copies. It does not exercise the selection menu, Case builder, composed chore, recorded tries or datasets.

These tests add no C MuJoCo spring parity or accelerated-backend claim. The existing Forge spring refusal remains the admission boundary. No new quarantine, timeout or retry is introduced. The ten-Case matrix and the complete household chore are not established by this coverage.

### Household and assembly continuation coverage

The initial local matrix passed 24 of 26 tests. The chest reference and the closing control's successful-placement precondition failed. A rotating flat handle interfered with the gripper and the block was misplaced. The final generated chest uses a 24 mm diameter barrel with a 35 mm grasping span, a 35 mm stem, and a collision-clear side retreat. Its reference retains opening contact, an actual lifted grasp, placement while gripped, released placement and lid closure. The negative controls still assert the intended preconditions. No success threshold was relaxed.

Captured chest reuse initially added a second bottom surface and changed the pickup route when Width changed. Reuse keeps the captured bottom and uses a clear pickup position. The 100 mm-wide captured chest passes its complete reference and recorded scoring. Placement and parameter tests also preserve supplied stops, springs and sub-gram mass, reject mismatched hinge/slider goals and distinguish estimated mass from an explicit Weight edit. Estimated mass follows dimension edits and includes the existing affine transform's volume scale.

On 16 November 2026, `householdTasks.test.ts` passed all 14 declarations in 10.39 seconds on the local macOS host. These cover ten contact-driven references, binary recorded scoring, locked and limp controls, distinct household geometry and three chore faults. A later focused group of five files passed 25 declarations in 10.93 seconds. The final physics/provenance group passed 11 declarations in 1.33 seconds. These are local observations, not cross-platform results or runtime benchmarks.

`fixtureWorkflow.test.ts` restores the same Case through compressed scene and gallery files, runs the resized captured chest, scores its binary recording and extracts finite robot-only dataset actions. It checks that physics edits change the Try manifest and the actual readiness fingerprint. An earlier version combined three complete physical runs in one test and exceeded five seconds under concurrent load. The final declarations run one physical reference per portable format. No deadline, retry or quarantine changed.

The live script previously delivered commands once per render loop. A four-times-speed documentation capture produced a failed chore. `stepScriptedCase` now delivers commands at the existing 20 ms Case boundary. `fixtureLive.test.ts` passes recorded scoring at 20, 80 and 300 ms rendering batches, with the same physical Case. Its three declarations completed in 1.59 seconds locally. Ordinary live inputs and non-Case script scheduling keep their existing paths.

The screenshot walkthrough used the real selection menu, Library save, New Case fixture choice, Width edit, reference button and recorded-try row. It passed with no app errors and retained a 1,368-frame recording at 20 ms, totaling 27.36 simulated seconds. Screenshots are in `site/public/help/reuse-an-assembly-in-cases/`. The pickup and two-arm handoff builder captures were also refreshed through their article steps for the expanded goal list, with no app errors. The former complete browser declaration also saved and reopened the scene before opening its try. It was not run locally during that implementation. Under #1779, its browser coverage was narrowed to selection capture, New Case reuse, Width editing and scene reopening, leaving the full recording to the pipeline tests. Capture timings include dev-server startup and teardown, and establish no product performance claim. The dev servers reported their existing ten-second close warning after successful capture.

An async-preview capture exposed another bug: committing a NumberInput again on blur replaced its unchanged values object, invalidating the prepared draft during Make Case. Unchanged number commits now retain their values object. Stale preview results cannot replace a changed fixture, robot, goal or values. The capture then passed.

`fixtureRandom.test.ts` checks repeatable native damping, friction loss and spring arrays for the same seed, changed draws for another seed, the 80% to 120% bounds, unchanged nominal arrays and a retained rest coordinate with zero actuators. `fixtureCollision.test.ts` prepares a rotated imported tetrahedron and requires mesh collision emission instead of a box. Large imported assemblies have no local production-frame timing measurement. No physical fit, force, GPU or physical transfer result is claimed.

A later consolidated check passed 543 of 550 files and 3,684 assertions. Six declarations exceeded their existing deadlines, including the combined chest positive, locked and limp declaration. That combined declaration was replaced with one physical scenario per declaration, retaining every assertion and adding a locked-travel check. Its horizon, physics and deadlines stay unchanged.

The first consolidated changed-file check selected 548 related files. It passed 542 files and 3,673 assertions, with nine failures in five files, mainly five-second timeouts in classroom, map reconstruction, Case builder, handoff and Motor Kit work. No baseline cause was established. Eight lint findings were corrected. A one-word Fleet help contraction was corrected to unblock site copy. A subsequent unmodified default-worker run selected 550 files, passed 544 files and 3,704 assertions, and reported six deadline failures. The same required check with four local workers passed 549 files and 3,710 assertions, with one existing skip, in 153.35 seconds. The default run took 184.67 seconds. The local cap changed worker concurrency only, through an untracked CLI preload. No assertion, deadline, retry, exclusion or repository configuration changed. Later source-identity assertions also check reversed selection order, mounted-frame defaults and rejected lost-motion bindings. Their correction check passed 950 assertions across 124 files, with one existing skipped file. The household matrix now has 35 declarations, separating each physical scenario and checking cylinder-axis alignment and an upright thin gate. It passed locally in 2.90 seconds after aligning the knob rotor, connecting the knob and button handles and correcting the gate panel axes. Final input checks belong to the retained task handoff.

The slider spring force fixture uses 0.2 N s/m damping. Its earlier 0.02 N s/m fixture was still oscillating at 5.08997 mm after four simulated seconds around a 5 mm rest coordinate. Initial force matched the spring, so the fixture damping was corrected without changing force or position assertions or the test deadline.

### Review corrections for reusable fixtures

A probe resizing a saved drawer from 80 mm to 160 mm deep retained its original -10 to 50 mm stops and 5 mm spring rest coordinate. The placement path had scaled these values, but the builder replaced them with unscaled source defaults. Defaults now follow the dimension scale along the resolved slide axis before explicit physics edits apply. `fixtureReuse.test.ts` covers X, Z and diagonal axes, explicit overrides, unchanged stiffness and source isolation.

A separate probe split a 0.1 g body into 64 collision hulls. Six-decimal kilogram rounding emitted 0.000002 kg per hull, totaling 0.128 g. Mass shares now retain full numeric precision. `fixtureCollision.test.ts` compiles the 64-hull body in WASM MuJoCo and checks the resulting body mass.

The review changed-file check on 16 November selected 273 related files. It passed 1,932 assertions with one existing skip and reported six deadline failures in classroom cup grading, the hexapod Case builder, rover visibility and a Motor Kit transition. The new fixture assertions passed. The run took 126.52 seconds. No baseline cause was established. The same check with Vitest’s supported `VITEST_MAX_WORKERS=4` environment setting passed 272 files and 1,938 assertions, with one existing skip, in 111.04 seconds. No declaration, assertion, deadline or repository configuration changed.

A multi-joint probe selected a drawer’s hinged lid before its tray. New Case used slider defaults but made the lid’s hinge primary, overwriting the wrong joint’s physics. Reversing declarations could also offer the assembly for hinge goals. Matching and placement now choose the same primary joint as the rig and source defaults. `fixtureReuse.test.ts` checks both declaration orders with child geometry first, parent-slider edits, retained child hinge physics and mismatched-goal refusal.

After the primary-joint correction, the four-worker related run passed 274 files and 2,133 assertions, with one existing skip, in 120.21 seconds. Its type phase caught a missing group field on the new test part. The corrected fixture then passed its own changed-file check, including global types and all ten reuse assertions. No browser or native Forge run was added locally.

## Default console coverage

The overlapping default-layout walkthrough and its Windows quarantine were removed under [#1151](https://github.com/JamelHammoud/basecase/issues/1151). In run 43739315274 it took 40.949 s on Linux, including 23.279 s until studio readiness. The remaining custom-console walkthrough took 12.071 s and retains Run Case through ⌘K, live recording, timer and score updates, Reset and Esc. The log does not identify which startup stage caused the delay.

### Windows custom-console manual stop

[Check 44241579596](https://github.com/JamelHammoud/basecase/actions/runs/44241579596) at `bba4728cf77c9bb4b863327dfff76e1df45252f1` failed both Windows attempts of `Run Case > opens a Case’s own console: its areas, a live timer and score, Try It and Reset as buttons`. Both reached Drive on, playing, disabled Reset, a decreasing timer and positive score. The first Stop Try click resolved a visible, enabled and stable button, completed scrolling, then found the HTML element intercepting pointer events before the button detached. The unchanged 30-second click deadline expired. The second completed its stop and saved-count poll but recorded 6.04 seconds against the unchanged early-stop bound of less than five seconds. The combined declaration took 70.305 seconds. Reset and final Escape were not reached.

Classification is Windows-observed intermittency with an unresolved input-delivery or lifecycle stage. Full green [Check 43948835889](https://github.com/JamelHammoud/basecase/actions/runs/43948835889) passed the Windows declaration in 13,283 ms. Linux passed at the failing revision in 13,420 ms. The browser declaration, harness, `workspace/useCaseTry.ts`, Case console sources and console components have no intervening changes. No causative merge or environment change is established. The Case lasts six seconds and `useCaseTry` automatically finishes at its duration, but neither pointer interception nor the exact event ordering is traced. The duration assertion cannot be treated as proof that a manual stop happened early.

Only this declaration is quarantined on Windows through 28 November 2026 under existing open priority recording owner [#1026](https://github.com/JamelHammoud/basecase/issues/1026). Keep this path separate from reference startup, canvas stop persistence and the code-frame lamp action until traces establish a common cause. Linux and macOS retain the complete custom-console walkthrough. Fast console rendering, signal-bus, recording and contract-scoring, startup-ownership and cancellation tests remain active. The paused-simulation Stop Try browser sibling also remains active on Windows. These do not replace the combined custom-console pointer delivery, early stop, saved recording and Reset path.

Restoration requires traces from page boot through Try It, recording phase, signal updates, button hit testing, manual end delivery, automatic completion, stop reply, scoring, persistence and cleanup. Preserve the exact panel order, area count and geometry, initial and reset clock, playing state, disabled Reset, decreasing timer, positive score, one saved try shorter than `caseSeconds - 1`, final Escape and empty app errors. Require an established fix and at least ten baseline and ten candidate Windows observations at equal load with retries disabled. This repair takes no flake-rate measurements and changes no assertion, deadline or retry.

Same-revision Windows diagnostic [44243772337](https://github.com/JamelHammoud/basecase/actions/runs/44243772337), durable ticket `7b1b27fc-3d36-432a-a441-9acf4171a1d3`, passed the exact declaration in 15,345.7226 ms with one worker, quarantine off and zero retries. Its independent process took 27,065 ms and the hosted job took 3.75 elapsed minutes including preparation. The verified manifest records Windows x64, Node v26.13.0, image `20261103.298.1` and four CPUs. The workload revision is the failing commit and the workflow revision is `3abeb081d738d597437de447e754b149aea8d476`. The retained process log reports the existing ten-second Vite server shutdown warning despite an empty manifest cleanup list. Collection and its manifest live in `scratch/diagnostics/7b1b27fc-3d36-432a-a441-9acf4171a1d3/`. This establishes intermittency at the identical commit, not a failure rate or a product repair.

The other assigned failures are already handled by merged repair [#1773](https://github.com/JamelHammoud/basecase/pull/1773) in this checkout. The Linux corridor failures are the topic-only import regression from #1766, documented in [Worlds](testing-worlds.md#topic-only-import-map-regression). The Linux 64-module native-kernel timeout is the redundant serialized workload removed in #1773, documented in [Build](testing-build.md). The Windows lamp action remains separately quarantined under #1026, with its earlier-stage uncertainty documented in [Case code](testing-case-code.md). None of those existing repairs or quarantines changes here.

## Live arm drive smoke test

Issue [#1439](https://github.com/JamelHammoud/basecase/issues/1439) removes `drives an arm with W` from `e2e/drive.e2e.test.ts`. [Run 43864963744](https://github.com/JamelHammoud/basecase/actions/runs/43864963744) passed it in 65.661 s on Windows shard 4 and 3.873 s on Linux shard 4. These are reported test durations, not a local reproduction. The log does not isolate the slow startup stage, so no engine performance fix is claimed.

The test started `arm-6dof`, asserted the arm drive class, held W for 800 ms, waited for simulation time above one second, checked no fall and stopped with Escape. It never asserted end-effector or joint movement. Existing real-MuJoCo tests in `driveClasses.test.ts` assert arm classification, forward end-effector displacement above 60 mm and idle or release drift below 5 mm. Key mapping tests, gripper release tests and the arm Pick Up a Block browser walkthrough remain active. The later rover test shortening is recorded below. There is no longer a standalone browser assertion for W on an arm, and no new quarantine or restoration condition is introduced. Browser runs remain with CI.

## Reference-startup quarantine

The reference-startup walkthrough in `e2e/caseStartup.e2e.test.ts` remains quarantined on Windows through 28 November 2026 under [#1026](https://github.com/JamelHammoud/basecase/issues/1026). Run 43698588307 could not find Stop Try on the first attempt or click it after the clock advanced on retry. Each attempt opens a fresh app. Linux passed at the same commit in 8.5 s, and the preceding Windows run passed in 11.0 s. The recording phase or browser timing cause is not established. Restoring it requires Windows traces and at least ten runs before and after at the same load.

## Cases in Checks

The duplicate row-count browser test was removed after taking 89 s in run 43642970706 (#863).

### Windows Make It Pass Check row

[Check 44358913096](https://github.com/JamelHammoud/basecase/actions/runs/44358913096/job/134994555443) at `a0545fd0ae5014421f3b1e574517e90d7eb86c72` failed `Cases in Checks > puts /pass and the open Case in the composer from ⌘K when its row fails` on both Windows attempts. Scene loading reached the expected part count and the test selected Build. The row-count poll at line 314 retained zero Reach a Spot buttons through its unchanged 90-second deadline. Both attempts together took 182.827 seconds. The palette, Make It Pass action and composer assertions were never reached. The following fit-refusal declaration loaded the same arm and Case and passed in 1.475 seconds.

Previous Windows [Check 44353177242](https://github.com/JamelHammoud/basecase/actions/runs/44353177242/job/134974103266) passed the exact declaration in 23.912 seconds. The last full green [Check 44245137178](https://github.com/JamelHammoud/basecase/actions/runs/44245137178/job/134602156139) passed it in 4.086 seconds. Linux at the failing revision passed it in 3.266 seconds. The test, fixtures, Case worker pool and readiness hook are unchanged from that green revision. Self-contact support changed model preparation and readiness identity afterward. The immediately preceding Windows pass already included it. The latest harness change stubs exchange rates and does not establish the cause of the missing row.

Classification: Windows-only flake confirmed by same-revision [diagnostic 44362858893](https://github.com/JamelHammoud/basecase/actions/runs/44362858893), ticket `f7494334-12b1-4f06-bee4-09d05ede4cb1`. The exact test passed in 4.6480942 seconds with one worker, zero retries and quarantine off. Studio readiness took 42.900 seconds and process wall time was 60.609 seconds. Both preceding and failing Windows Checks and this diagnostic used runner image `20261116.315.1`. The diagnostic used Node 26.13.0 and workflow revision `e0503d6f6c7ffa23783f80684987a0dfe9c6e405`. Its verified manifest and logs are retained under `scratch/diagnostics/f7494334-12b1-4f06-bee4-09d05ede4cb1/`. The process exited zero but retained the same ten-second Vite shutdown warning after passing assertions, despite an empty manifest cleanup summary. This one focused observation confirms intermittency, not a failure rate or a repaired product path.

The failure log does not separate mesh readiness, model preparation, worker inspection, readiness invalidation or final publication. `runReadiness` waits for all inspection results before returning Case rows. No evidence establishes a product defect in one of those stages, a single responsible merge or a changed environment dependency to pin. The later Vite shutdown warning occurs after the assertion failure and does not explain the missing row.

The exact declaration is quarantined only on win32 through 28 November 2026 under existing priority Check-row owner [#988](https://github.com/JamelHammoud/basecase/issues/988). Its incompatible-arm refusal path remains separate from that issue's seeded-trail path until tracing establishes a shared cause. Restore after tracing the stages from page load, fixing the demonstrated cause and retaining at least ten baseline and ten candidate Windows observations at equal load with retries disabled. Preserve all row, status, Case-opening, palette, composer and empty-error assertions and their existing deadlines.

Linux and macOS retain the complete declaration. Windows retains the adjacent fit-refusal row, reason, Case header and New Case flow. `src/readiness/caseChecks.test.ts`, `src/workspace/caseChecks.test.ts` and `src/cases/caseCheckJob.test.ts` retain row thresholds, ownership, replaced runs and real worker-session coverage. They do not replace Windows palette-to-composer delivery. Repair ran no local browser suite or failure-rate measurement.

## Case startup reproduction

**#984 reproduction:** the preparation lease added in #936 depended on the parsed Case object. `readCases` recreated that object during workspace renders, so phase and model updates cancelled the current startup. The focused browser probe failed all 10 runs before the fix on `727e7e1f4`, returning Drive off after `referenceTry` resolved. With validated identities retained by source record and the initial paused frame published before ready, all 10 runs passed. Both batches used the same three-CPU `linux/amd64` container on a shared macOS host, `node:26.13.0-bookworm`, Chrome 157.0.8103.78 with the harness's software rendering flags, production desktop and web bundles, `CI=true` and `BASECASE_QUARANTINE=off`. Each invocation ran `npx vitest run --config vitest.e2e.config.ts --retry=0 e2e/caseStartup.e2e.test.ts`. These are process wall times including app setup and teardown, excluding builds. Successful runs complete model loading and recording, so this measures correctness rather than a speed improvement. Windows execution was unavailable on this host.

| Run | Before, failed (s) | After, passed (s) |
| --- | ---: | ---: |
| 1 | 25.051 | 39.548 |
| 2 | 22.752 | 45.169 |
| 3 | 25.992 | 39.682 |
| 4 | 24.135 | 46.617 |
| 5 | 23.785 | 49.551 |
| 6 | 23.904 | 50.966 |
| 7 | 23.638 | 44.997 |
| 8 | 24.558 | 42.697 |
| 9 | 26.573 | 42.078 |
| 10 | 24.796 | 46.226 |
| Total | 245.184 | 447.531 |

The four original walkthroughs also passed on the final bundle without retries: the default console in 44.22 s, the custom console in 22.70 s, panel playback in 37.60 s and the timeline in 29.02 s. These are Vitest's per-test durations, including each test's fixture hooks.

## Passive lid and drawer fixtures

Issue #1268 adds two Case goals on the existing builder and passive world topology. Local real-MuJoCo checks cover default contact references, limp and welded fixtures, recording encode/decode, source scoring and command replay. Robot joint and actuator counts remain equal to the entering arm's counts. Portable `.basecase` files and gallery bundles retain fixture parents, pivots, axes and limits. Robot undo and redo retain the Case object. Console signal checks read the same signed travel as recorded scoring. Body poses are Float32 in recordings, so the travel comparison uses 0.001 degree or millimeter precision rather than binary equality with live Float64 poses.

The native matrix in `src/sim/fixtures/passiveParity.test.ts` captures both goals in eight configurations each. They are nominal, limp, locked, 0.00001-unit actuator effort, 30-unit travel, high joint resistance, reversed axes and a 90° scene rotation. Nominal, shorter, reversed and rotated cases pass. Limp, locked, weak and resisted cases fail. Resistance combines 1000 SI damping and frictionloss. Frictionloss alone is a compliant solver constraint and is not a lock. All fixture force comes from robot contact or gravity. The helper never assigns fixture qpos, body poses or a fixture actuator.

The matrix passed locally in 4.45 s including module loading and C replay after static frame geometry was added. This timing is an observation on the shared macOS host, not a performance bar or CI timing. The C/WASM state threshold is 1e-6, active body contacts must match exactly, and contract margins must differ by less than 1e-6. Every physics substep's control is captured, with comparisons every ten substeps. Both engines use the repository's pinned MuJoCo version. These checks establish agreement for these scenes, not physical accuracy or transfer.

The browser checks choose both goals, change Weight to 35 g, run the reference through the Try section, and reopen its saved row. CI runs them on Linux and Windows. The local capture walkthrough supplies documentation images without judging their appearance. Wider robot morphologies, SimReady-to-Case fixture registration, reusable assembly editing and composed mechanism tasks are outside this step. Existing robot import retains its joint transforms, with no new importer added.

The explicit stop check found 2.85 mm of drawer overtravel under a sustained pull with the default limit response. Fixture joints now set `solreflimit="0.004 1"`. The sixteen native parity cases pass with stop overshoot bounded to 2 degrees or millimeters and numerical state drift below 1e-6. This is solver compliance, separate from comparison tolerance. The direct-import per-case parity checks completed locally in 4.66 s as a group, including Python startup for each case.

The final changed-file run with two local workers passed 415 test files and 2,835 tests, with the repository's existing quarantine left unchanged. Its remaining findings were one lint spacing issue and the then-missing drawer screenshots. The spacing was corrected. Documentation captures subsequently passed both UI walks, including a 35 g plate, a passed recorded verdict and a seek to the last frame. They use the dev server and are not substitutes for the production-bundle browser checks in CI. Earlier capture attempts hit dev-server navigation and startup deadlines while dependencies were being optimized. Capture setup isolated its dependency cache, used a fresh app for each goal and waited for the visible running state before the result. No product or committed browser-test deadline changed.

A live try can start recording after the passive joint has settled against its closed stop. The browser assertion therefore uses the same 2-unit stop-compliance bound at the first frame, rather than requiring an exact zero coordinate after simulation has already stepped. It still requires recorded motion beyond 20 units and a passed reopened verdict. Recorded travel remains the measured signed coordinate, including small limit penetration.

## Passive robot joints

Recording assertions check nq and nv against physical DOFs and nu against the exact powered count, including zero-actuator robots. Control buffers have frames times nu entries. The dataset and demonstration feature schema still pairs powered joint positions with powered actions. Passive coordinates remain in the saved recording rather than acquiring fake actions. This does not change articulated Case fixture bindings or recording formats.

## Operate alert predicates

`operateConditions.test.ts` evaluates existing Case contract predicates against supplied voltage using the real contract WASM. Samples at 0, 400, 800 and 1,000 ms establish a one-second condition. A 100 ms transient followed by fresh healthy voltage creates no alert. A gap from 400 to 1,000 ms resets continuity. Stale and missing readings remain unknown, including under negation. Duplicate and reordered samples do not extend duration, and a reading exactly on the threshold follows the evaluator's strict margin rule.

These tests cover whole-window immediate predicates and continuous `hold_for` conditions. Windowed and sequence formulas and delta expressions remain saved-try scoring rules. No simulation geometry or unsupplied sensor fact is fabricated for a live robot. The worker retains only continuity timestamps and bounded pending messages. Fleet persistence and the browser path are recorded in [Robot runtime evidence](testing-robot-runtime.md#retained-fleet-incidents).


The telemetry subscription test supplies a first sample at 1,000 ms followed by a sample whose daemon clock advances 100 ms while arrival advances only 50 ms. The second sample remains fresh at 1,050 ms rather than being rejected as future data. It also replaces two pending samples and asserts a continuity reset. The worker test visits 33 units and then resumes the first at 400 ms intervals. Its duration starts again after eviction and reaches one second only at 2,400 ms. These are deterministic clock and operation observations, not throughput measurements.

## Windows passive fixture recording quarantine

[#1364](https://github.com/JamelHammoud/basecase/issues/1364) owns both Windows-only fixture walkthrough quarantines through 28 November 2026. Run 43831610288 reached Drive on but retained zero saved tries at line 46 on both attempts for Open a Lid and Pull a Drawer. Linux passed both at the same revision in 29.259 seconds. Run 43824172798 failed only one of the two on Windows, while run 43820519938 failed both. Commit `37dccba61` introduced the browser tests after the last green nightly.

Each attempt owns a fresh app. The failing logs do not distinguish recording, automatic finish, scoring and persistence. `passiveFixtures.test.ts` retains real contact motion, saved recording round trips and limp and locked negative controls on every platform. Native passive parity and persistence tests remain active. Linux and macOS retain the complete builder, 35 g weight edit, reference pass, reopened travel above 20 units and initial travel below 2 units. Restoration requires Windows stage traces and ten before and ten after observations at equal load, keeping those assertions and cleanup evidence.

Focused Windows diagnostic [43838539188](https://github.com/JamelHammoud/basecase/actions/runs/43838539188), ticket `5bdc16c4-8047-4637-9b6f-8b4a65268367`, reran the exact Open a Lid test at published revision `129c2956` with one worker, quarantine disabled and zero retries. The single observation again reached Drive on and failed at line 46 with zero saved tries. Studio readiness took 15.468 seconds, the test took 50.181 seconds and the process took 62.369 seconds. The retained log reports the existing ten-second Vite server shutdown warning, despite an empty cleanup summary in the manifest. The verified artifact records Windows x64, Node 26.13.0 and runner image 20261103.298.1. It reproduces the failure without establishing its product cause or a failure rate. The runner used workflow revision `e7feb58e1a8b343dcb39cc0b0412cfb106cee9df`.

Run 43856125616 at `3ef3c70d1c36e8629b5097260dffe1d802075e48` observed Open a Lid failing twice again with zero saved tries at line 46, taking 38.175 seconds across both attempts. Pull a Drawer passed in 22.534 seconds. These ran only in the optional quarantine observation step, which completed without failing the job. This repeats #1364's recording-completion symptom and does not establish a new cause. Both existing Windows entries and their restoration conditions remain unchanged. The release-blocking failure in that shard was the separate camera-stream timing assertion recorded in [Case code evidence](testing-case-code.md#windows-camera-stream-cost).

## Classroom assignments

### Coverage and local observations

The launch's calculation matrix lives in `src/classroom/grading.test.ts`. It builds the production portable-file, Study and Case handlers with Vite SSR, then dispatches them through native Node worker threads and the existing Case worker pool. MuJoCo, contract evaluation, geometry preparation, BOM, engineering Checks and Study grading are real. The generated files round-trip through gallery and classroom parsing before grading. Worker bundles and WASM copies stay under `scratch/`.

The ten generated assignments cover cup carrying over a table under $60, rover reach, corridor navigation, block pushing, arm reach, block pickup, gripper comparison, arm payload, quadruped standing and walking with a budget. Each has a positive reference result and a weakened submission with zero passes. Weak quadrupeds are refused by the existing fit check before seeded evaluation. This is preserved as zero runs and an explicit refusal, not presented as twenty failed executions. The standing contract negates the existing fall predicate over the whole run. The walking fixture asks for 300 mm in four seconds, within its supported reference's travel. The cup task raises the pickup objects and reference targets onto an 80 mm table and uses a cylinder for the cup.

The matrix also checks identical-input repeat results, modified submitted reference commands with a recomputed content fingerprint, forged scores and ready flags, the teacher's budget, duplicate names, distinct revisions, malformed batch continuation and cancellation. `caseChecksClient.test.ts` separately rejects active and queued work on disposal and proves a disposed pool cannot spawn another worker. Envelope tests refuse missing world bytes even when the world is already registered, changed world content, cycles, missing links and meshes, duplicate ids, nonfinite effort, oversized files and oversized geometry. Study tests cover cumulative prepared-geometry limits and incomplete-price budgets.

The initial native-worker matrix completed 23 tests in 30.01 seconds on the local host. Combined positive/negative declarations exceeded the existing five-second unit deadline for cup carrying and block pushing. At launch, the matrix separated worker and geometry setup from four batches of five seeds and final engineering assertions. Every revision still executes all twenty prescribed seeds. The [seed deadline repair](#classroom-seed-workload-deadline) now uses one seed per callback in both the matrix and independent repeat checks. Deadlines remain unchanged. The four-second walking fixture initially requested more distance than its reference reached and correctly produced zero passes. The generated assignment now uses the supported 300 mm distance. No controller, contract evaluator, retry or deadline was weakened.

The scratch screenshot walkthrough used `openApp`, real browser parsing, IndexedDB, Study workers and Case workers. It imported an assignment, graded an intact rover and an incompatible robot, captured their grid, then opened an independent student attempt. The first capture passed in 43.12 seconds. A later capture drove the real Case export, imported the resulting file, graded both robots, edited an independent attempt and submitted it before capturing the student scene. That capture passed in 54.30 seconds. The final capture with the shared Check disclosure control passed in 48.10 seconds. The existing harness reported that its two Vite servers did not exit within the ten-second teardown window. The captures were not used to judge appearance. The committed classroom browser tests were not run locally, following the build lane contract. Linux and Windows observations belong to their CI runs. No Chromebook or school-device result has been measured.

Resource measurements and supported limits are in [Classroom grading](performance-cases.md#classroom-grading).

The complete changed-file check passed with 1,041 tests and one existing skip in 76.31 seconds, using `VITEST_MAX_WORKERS=2` for the local invocation. The default parallel selection had timed out in the existing depth-floor reconstruction test at 5.103 seconds. Its assertions and timeout were unchanged in the two-worker run. No shared test setting, retry or CI selection changed. Later focused checks pass for shipped-catalog mesh export refusal, automatic Check focus and malformed mass fields. The boundary selection passed 127 tests across seven files. The export refusal test passed separately.

After updating the retained worktree to `aad7c597f`, the complete changed-file check passed 1,043 tests across 164 files in 81.52 seconds. One existing test file stayed skipped. The invocation again used two local test workers. The publication hook had rejected `exportClassroom` at complexity 17 against the limit of 15. Extracting source readiness validation preserved the missing-mesh and stale-scene guards and brought the export function within the existing limit. Formatting, lint, types, docs and site copy passed on the updated base.

The ordinary Case menu, comparison, real-robot mat, Build, Study, posing, keyboard command and shared-link help paths retain their documented behavior. Classroom uses optional context fields and grading flags, so existing instructions and screenshots remain applicable. Its separate import, submit and grading tasks document the new path.

### Classroom inspection selector failure

The 16 November pull request Check failed twice at `classroom.e2e.test.ts:116` after reaching independent scene inspection. The first walkthrough took 70.682 seconds across both attempts. The reload walkthrough passed in 26.130 seconds. The aggregate `check` job failed because `e2e-changed` failed, with all three required jobs and copy successful.

`RightPanelTabs` supplies Build with a blocker status. `PanelTabs` renders that status before the tab text, and `StatusDot` exposes its count as an image's accessible name. A failing design therefore names the tab `N to fix Build`. The exact `Build` locator cannot find it. The corrected locator accepts the optional numeric prefix and still requires Build to be selected before checking focus on the failing Check. No product behavior, assertion outcome, timeout, retry or quarantine changed. Browser execution remains in CI. This diagnosis does not establish browser duration after correction or explain the existing Vite teardown warning.

### Existing help audit

The Strength task and the Ready to build troubleshooting task now open a Check only if closed, since classroom inspection can expand it automatically. Their existing screenshots remain applicable. The inventory task distinguishes full classroom design cost from remaining purchases. The readiness articles distinguish a classroom result from fresh Build Checks and describe automatic inspection focus.

The remaining overlapping articles retain their existing text and images for these reasons:

| Article | Code boundary checked |
| --- | --- |
| Compare two robots on a Case | Classroom adds browser menu actions alongside Compare With. Comparison rows, seeds, inventory pricing and retained-skill selection stay unchanged. |
| Export plates as 3MF | `sceneCommands` appends classroom commands. Export 3MF Plates, the Export menu, output files and print orientation stay unchanged. |
| Make a Case | Case creation, goal fields, opening, rename and delete stay unchanged. The pictured creation and rename states do not show the new assignment menu. |
| Point the agent at a part | `FindingRow` gains only an optional context field. Quote, Fix and Annotate actions stay unchanged. |
| Pose a robot | Appended classroom commands leave Pose, Rest Pose, saved poses and their shortcuts unchanged. |
| Run any command from the keyboard | Classroom commands use the existing context-dependent command list. Matching, navigation, shortcuts and documented examples stay unchanged. |
| Share a robot as a link | Only classroom replay supplies embedded rendering and its Open Scene override. Standalone gallery links retain their controls, console, training and scene-opening behavior. |
| Study design options | Ordinary Study leaves `completeBudget` unset and uses the default unlimited geometry refresh. Classroom-only options leave Study pricing, runs, controls and pictured states unchanged. |
| Try a Case on your real robot | Classroom actions are browser-only. The documented desktop mat menu, tracking, recording and pictured states stay unchanged. |

Preflight's overlap scan reports every unchanged covered article, even after this audit. It has no acknowledgment input. These remaining reminders do not identify a stale step, label or screenshot.

The follow-up audit reread all ten flagged articles against the diff from `origin/main`. `WorkspaceLeftSidebar` supplies classroom menu actions only with `IS_WEB_DEMO`, preserving the desktop comparison and mat menus pictured in those tasks. `CasesPanel` keeps the same comparison callback, New Case card, rename and delete entries. `sceneCommands` appends classroom commands without altering Export 3MF Plates, pose commands or palette matching. `FindingRow` adds only the optional focus field, preserving Quote and Fix callbacks. `CheckItem` uses that field for initial disclosure state, which required the troubleshooting correction above. The troubleshooting article contains no screenshots to replace.

`GalleryApp` omits the new embedded and scene-opening overrides, so the shared-link article's standalone browser, console and trained-skill instructions remain true. `ClassroomReplay` supplies both overrides only for its modal. Regular Study's `refreshStudyGeometryIn` omits the optional triangle limit and its grading callers omit `completeBudget`, preserving the article's pricing, eight seeds, controls and screenshots. The nine unchanged articles need no replacement captures because the changed code does not alter the states their images document. This was a source and instruction audit, not a browser execution or visual judgment.

### Classroom review corrections

The review found that arbitrary supply and component ids, including unknown variants, could suppress the incomplete-price Budget guard without producing a BOM line. Study now resolves purchase keys before treating them as priced inputs. The regression matrix includes an unknown supply, an unknown component and an unknown catalog variant.

Deletion confirmation previously captured a tile object that grading could replace before confirmation. The action now matches the immutable submission fingerprint. Its test leaves the dialog pending, replaces the tile and confirms that only the chosen revision is deleted. Export now rechecks its source after file-worker preparation and the scene flush. Action tests change parts and project settings during preparation and require refusal without a download.

The original classroom browser declaration combined export, a clean student session, editing, submission, grading and inspection. It is split into separate export, student editing and grading-inspection declarations while retaining file identity, robot contents, seeded results, selected Build tab, failing-Check focus and grid persistence assertions. Reload and repeated-import coverage remains in its existing declaration. Browser execution stays with CI. The results still display weight through the shared unit formatter, with no extra measurement caption. The changelog describes the handoff instead of giving UI steps.

The retained-file error path also releases the initial loading state so a missing record does not disable the assignment picker permanently. This hook error path is inspected in source. No browser result is claimed for it.

The file pickers now use the existing TextInput primitive, preserving native selection with the shared 32px control height. Classroom also uses CasesIcon in both its context-menu and palette entry. These are source-checked UI corrections. The existing captures still document the same import, attempt, export and results states. No new captures or visual judgment were performed during review.

The review's final 18-file changed selection passed formatting, lint, docs, types and site copy for 295 pages. Its 145 related tests passed across 16 files in 30.87 seconds. No browser walkthrough was executed locally, and no browser timing claim follows from the split. Copy accounting against the reviewed head reports no added strings and one removed string.


### Windows classroom submission download

[Full Check 43919874616](https://github.com/JamelHammoud/basecase/actions/runs/43919874616) at `c3694589d6cd7c1e46ba1c7f999a0fa85edca4c4` failed `edits an independent assignment attempt and exports its robot submission` on both Windows attempts. The part-count assertion completed after ordinary cube editing. The download wait at `classroom.e2e.test.ts:84` then exhausted 30000 ms after Submit. Both attempts took 83121 ms together. Assignment export, two-revision grading inspection and reload with a later Submit passed in the same file. The job also reported two Vite servers still open after its existing shutdown deadline. That cleanup report does not identify the download failure's cause.

Classification: intermittent Windows submission failure. [Previous Check 43906210676](https://github.com/JamelHammoud/basecase/actions/runs/43906210676) at `d91150aeea1b6596e48b9a651304ed7a6761e4ce` passed the same Windows declaration in 17539 ms. Classroom modules, the export action, autosave, download helper, browser harness and browser configuration have no diff between that revision and the failing revision. Linux passed the exact declaration at the failing revision in 5922 ms. The comparison logs are `scratch/previous-classroom-windows.log` and `scratch/classroom-linux.log`. No intervening faulty merge, platform-specific application defect or changed environment version is established. Classroom arrived after the last fully green Check, but a later Windows pass with unchanged relevant inputs gives no isolated defective merge to revert.

Submit waits on mesh readiness, checks source identity, prepares the file in a worker, flushes the saved scene, checks source identity again and dispatches a Blob download. Errors become toasts. The supplied log contains neither a toast nor a worker result or browser download failure. Source guards, persistence, worker preparation and browser delivery remain possible stages to trace, rather than demonstrated causes. The exact declaration is quarantined only on win32 until 30 November 2026 under [#1508](https://github.com/JamelHammoud/basecase/issues/1508), labelled `loop:fix`, `loop:next` and `loop:priority`. Its sibling reload walkthrough still submits a real file and checks the edited robot and assignment fingerprint on Windows. The other three declarations, non-Windows browser coverage, file validation and native-worker grading matrix remain active.

The fix owner must trace from page load through command selection, mesh readiness, source guards, worker results, save flush, error toasts and browser delivery. Restoration retains the native download, file parsing, student name, fingerprint and edited-part assertions, with existing deadlines and no added retry. Require at least ten baseline and ten candidate Windows observations at equal load with retries disabled. A single repair diagnostic uses ticket `90e17b96-fa03-4133-8315-9f3cae2bc475` and [run 43923237758](https://github.com/JamelHammoud/basecase/actions/runs/43923237758) at the exact failing revision. It is a focused observation, not a failure-rate measurement. Repair ran no local browser tests.

That diagnostic passed the exact declaration in 28148 ms with one worker, retries disabled and quarantine off. Its independent process took 41313 ms. The workload ran on Windows x64, Node 26.13.0, image `20261103.298.1`, with four CPUs and about 16 GiB memory. Although the manifest's cleanup array is empty, `run-1.log` retains the same ten-second close timeout and two Vite servers preventing exit. This successful download therefore still has the cleanup warning. The verified manifest, report and logs are retained under `scratch/diagnostics/90e17b96-fa03-4133-8315-9f3cae2bc475/`. Setup and execution used 4.8 elapsed CI job minutes and no additional session starts. This pass at the failing revision confirms intermittence but does not identify the missing download's cause under full-suite load.

The repair's changed-file check passed formatting, docs, quarantine validation and 113 tests across thirteen related files in 7.56 seconds. Its log is `scratch/repair-check.log`. Direct selection checks confirmed platform scope, the exact classroom declaration, sibling preservation and expiry. Preflight reported no findings. No runtime, assertion, timeout or retry changes were made.

### Classroom batch grading deadline

[Full Check 43899757955](https://github.com/JamelHammoud/basecase/actions/runs/43899757955) at `6b82a5cfc8f441b06d53e962c2c86eac8be5ddf9` reported one failure: Windows unit test `classroom production grading pipeline > keeps malformed revisions from stopping a batch and retains distinct revisions with the same name` exceeded its 5,000 ms deadline. The supplied unit summary records 1 failed and 9,276 passed tests, with 14 existing skips, in 401.28 seconds. No other failed job was supplied.

Classification: a test workload regression introduced by `1817ec4b9` (#1468), observed on Windows under the full-suite load. The last successful main Check before that merge was [43864963744](https://github.com/JamelHammoud/basecase/actions/runs/43864963744) at `6be4b9dd8d0e4cf9f0d9c7ceef80166365e36d03`. The failing declaration created a malformed revision and two valid revisions, then called the real `ClassroomGrader.grade` serially for all three. Each accepted revision started fresh portable-file, Study and Case workers and evaluated all twenty seeds before engineering grading. The batch-continuation assertion therefore included two complete grading sessions inside one deadline, duplicating calculation coverage already present in the native-worker matrix. The timeout log does not identify a Windows-specific code defect or establish a repeated pass/fail rate.

The batch assertion moves to `classroom/batch.test.ts`. It uses the production assignment and submission envelopes, fingerprint deduplication, portable-file pinning and batch loop. Only the expensive grading boundary returns controlled Study rows. It preserves malformed rejection and subsequent successful results, and adds exact grading-call order, running callbacks, result fingerprint and duplicate-name assertions. The ten-assignment native-worker matrix continues to evaluate twenty seeds for each valid and weakened submission. Whole-request repeat grading, engineering results and cancellation remain covered there. No application behavior, seed count, deadline, retry, assertion or quarantine changes. The full feature is retained because the fault is isolated to this redundant test workload.

The pull request's Check runs these unit tests on Linux only. Windows execution of the replacement test remains unverified until a scheduled or manually dispatched Full Check runs it. Local focused results are recorded below without claiming a Windows reproduction or a flake rate.


`npm run check:changed -- src/classroom/grading.test.ts src/classroom/batch.test.ts docs/guide/cases.md docs/notes/testing-cases.md` passed formatting, ESLint, docs, site copy, TypeScript and 106 tests across two files. The related test phase took 50.07 seconds on the shared macOS host. This is a single correctness run, not a repeated timing comparison. The required no-commit revert of `1817ec4b9` applied cleanly. Restoring the feature with the focused test repair produced a diff byte-identical to the checked inputs. The final documentation-only evidence update was checked separately.

The remaining-job log from the same Full Check also reports this declaration timing out on Ubuntu at the same 5,000 ms deadline. Its unit summary records 1 failed and 9,287 passed tests, with five existing skips, in 469.34 seconds. This establishes that the duplicate grading workload affected both platforms. Merged repair `1b94370d9` (#1476) already removes that declaration and retains its batch assertions in `batch.test.ts`, so the Ubuntu failure needs no second implementation or quarantine. The current Cases guide already describes the replacement coverage. This follow-up does not claim another local or hosted execution of that replacement.


### Independent grading deadline

[Check 43930391936](https://github.com/JamelHammoud/basecase/actions/runs/43930391936) at `7adf6a243fdb72c14daf544d2c0dd5514d096682` failed three Windows repeat-grading trials at 5,043, 5,005 and 5,019 ms against the existing 5,000 ms test deadline. Linux passed all 105 classroom grading tests at the same revision. Windows passed the twenty-submission matrix, whose physics was already divided into five-seed batches. Its cup batches took 2,229 to 2,898 ms, followed by a 334 ms engineering assertion. The Windows unit job reported five failures across classroom grading, browser selection and copy context, with 9,312 passed tests in 679.48 seconds. Logs are retained locally as `scratch/windows-unit.log` and `scratch/linux-unit.log`.

Classification: a classroom test workload regression introduced by `1817ec4b9` (#1468) after the last full green run at `6be4b9dd8d0e4cf9f0d9c7ceef80166365e36d03`. Each repeat trial still included preparation, twenty physics seeds and engineering Checks inside one deadline, unlike the matrix. No Windows-specific logic defect or environment change is demonstrated. No single merge explains all five failures. A read-only reverse-application check against the original index conflicts with later classroom repairs and documentation, recorded in `scratch/classroom-revert-check.log`, so this change fixes the test workload forward.

That repair split each repeat session into the matrix's existing preparation, four five-seed batches and final engineering assertion. The [seed deadline repair](#classroom-seed-workload-deadline) now uses one seed per callback. All three sessions remain independent and evaluate all twenty prescribed seeds. Exact result, budget, forged-score and changed-Case assertions remain, with added seed-order and terminated-worker assertions. Production grading, physics inputs, deadlines, retries and quarantine remain unchanged. Whole-request incompatible-robot and cancellation tests remain active. The repair does not measure a flake rate or claim native Windows candidate execution.

The changed-file check passed formatting, ESLint, docs, site copy, TypeScript and all 127 related tests across the three affected files. Its related-test phase took 39.21 seconds on the shared macOS host. The log is `scratch/repair-check.log`. This is one correctness run, not native Windows verification or a repeated timing comparison.

### Classroom seed workload deadline

[Check 44693928469](https://github.com/JamelHammoud/basecase/actions/runs/44693928469) at `9e03330f0551fa85d754280f570590cad23be3aa` completed its Windows unit shard 2 after the repair brief was prepared. `Push a block with a failing submission` completed its first five seeds in 4,661 ms, then its remaining five-seed callbacks exceeded the unchanged 5,000 ms deadline at 5,020, 5,011 and 5,008 ms. The final engineering assertion found 15 results instead of 20. The other classroom cases passed. Last full green [Check 44558099086](https://github.com/JamelHammoud/basecase/actions/runs/44558099086) at `80182267e0ae1a07c559d11607945631d99de6b9` passed all 117 classroom declarations in 78,894 ms. Its failing-submission push batches took 1,561, 1,630, 1,616 and 1,701 ms. Relevant classroom, Case, simulation and Study sources are unchanged since that green. No intervening causative merge is established.

Classification is a test workload deadline with a cascading aggregate failure under Windows full-suite load. Each callback awaits five complete seeded physics trajectories. Timing out the callback does not cancel its worker request, so later callbacks queue behind unfinished work and the aggregate can run before the final result has been appended. The code and log establish that dependency, without proving that the native physics pipeline is defective or quantifying a flake rate.

Both the generated assignment matrix and independent repeat sessions now send one prescribed seed per timed worker callback. Every assignment still uses all twenty seeds in exact order, the same native production handlers, robot and controller inputs, trajectories, pass and failure assertions, engineering Checks and worker-disposal checks. The aggregate assertion still requires twenty completed outcomes for compatible robots and explicit refusal for incompatible robots. No physics work is removed or repeated. Cancellation and whole-request incompatible-robot coverage remain active. Preparation, test and hook deadlines stay unchanged, with no retry or quarantine. The change reduces each seed callback's physics workload by a factor of five without adding a wait. CI owns Windows candidate execution. The named six-file changed check passed formatting, lint, docs, site copy for 344 pages, quarantine validation, TypeScript and 613 tests across 16 related files in 28.50 seconds. This includes the complete 485-declaration classroom grading matrix after splitting seeds. It is one local correctness run, not a repeated performance comparison or Windows verification. Local checks and logs are referenced in `scratch/task-handoff.json`.

## Study camera visibility

Camera Study's owning behavior and current coverage are in [Cases](../guide/cases.md#studying-camera-visibility) and [Cameras](../guide/cameras.md#study-camera-visibility). [Camera evidence](testing-cameras.md#study-camera-visibility) records the generated render matrix, source-model placeholder failure, triangle-limit correction and production entry capture.

The saved-record test round-trips camera choices, thresholds, source identity and unavailable samples through `encodeSceneFile` and `decodeSceneFile`. Mismatched source keys, reversed timestamps and empty targets discard the Study. The history and training-hook integration applies a pose and fisheye lens, performs one Undo and Redo, retains unrelated infill settings, and observes those actual part fields at the existing `makeTrainingImages` boundary. Its generated plan uses the applied optical center, direction and lens. No second camera-settings store is involved.

The first broad changed-file run selected 80 files and finished in 94.55 seconds. In addition to the new test issues corrected in this change, existing fixture replay, seeded Study parity and the classroom cup seed batches exceeded their unchanged five-second limits under concurrent host load. The classroom aggregate consequently saw only 15 completed seeds. Those failures were not treated as successful evidence or repaired in this camera step. No assertion, timeout or quarantine in those areas changed.

Both the original full-rover browser story and its two-sample replacement exceeded their completion polls. `e2e/studyCamera.e2e.test.ts` now checks saved-try selection, sample and pose editing, camera and target eligibility, and clearing the source without starting a duplicate rendering comparison. Exact coverage remains in the production-worker matrix. Preview, Apply and Undo stay covered by the shared Study browser test and the camera history/training integration. Visibility-detail expansion has no active browser assertion. The prior production documentation capture remains historical evidence of the full flow. The revised configuration declaration has not been run locally. [Camera evidence](testing-cameras.md#camera-study-browser-completion-poll) records the second failure.

The final named changed-file check for camera Study passed 507 related tests across 85 files in 41.84 seconds. Earlier shared-host classroom seed timeouts did not recur after the redundant fisheye fixture captures were removed. No existing classroom, Study or camera test budget, retry or quarantine changed.

Review found that removing a saved Study’s visibility request left its measurements loadable, while Apply treated it as an ordinary Study and skipped source validation. `cameraPersistence.test.ts` now rejects orphaned baseline measurements, orphaned candidate measurements and a record with both. An ordinary camera-choice Study with neither request nor measurements still loads. The Try selector’s blank option retains return to ordinary Study without repeating its field label. The Study help now limits seeded runs to comparisons with a Case.

The review’s changed-file check passed formatting, ESLint, documentation, TypeScript, all 297 site pages and 283 related tests across 52 files. The log is `scratch/review-check.log`. Browser tests were not run locally.

### Configuration-only browser fixture

Issue [#1776](https://github.com/JamelHammoud/basecase/issues/1776) targets `configures a saved camera try in Study and returns to ordinary Study`. [Run 44245137178](https://github.com/JamelHammoud/basecase/actions/runs/44245137178) passed the declaration in 45,448 ms on Windows shard 3 and 11,027 ms on Linux shard 3. These are hosted test durations. The logs do not isolate the slow stage.

Review identified unique browser coverage in the deleted declaration. The browser assertions are restored unchanged. The title names the lightweight fixture so changed-browser selection runs this declaration in CI. It selects a saved simulated try, edits samples and pose, removes and restores camera and target selections to check Run Study eligibility, then clears the Try selection. It never executes Study.

`keepStudyTry` now saves two prescribed static body poses through the real try store. It no longer loads catalog meshes, starts scene preparation or builds a simulation model. The manifest uses a configuration-only model hash. This fixture checks selection and configuration wiring and cannot supply a valid visibility execution source. The existing studio inventory retains the hook. No timeout, retry, quarantine or assertion changes accompany this revision.

`studyCameraRun.test.ts` retains immutable source reuse, cancellation and invalid-source tests. `cameraPersistence.test.ts` covers portable records and source identity. `studyTrainingImages.test.ts` checks applied optical fields through history and training-image generation. `e2e/study.e2e.test.ts` retains ordinary command entry, execution, preview, Apply and Undo. The production-worker rendering matrix remains under its existing quarantine, as documented in the [camera guide](../guide/cameras.md#study-camera-visibility).

Local verification uses the named changed-file check. Browser execution and comparative hosted timings remain with CI, so no measured runtime reduction or flake rate is claimed.

## Linked design comparison

Scene History calls the existing shared Case comparison after both open robots are measured. The current Case and both scene fingerprints bind the result. A fingerprint change during measurement or before merge refuses the operation. `caseCompare.test.ts` retains its physical shared-Case and BOM/Weight checks and adds fingerprint coverage. The graph and selective-merge matrix lives in `workspace/versionOperations.test.ts` and `workspace/versionMerge.test.ts`. Browser entry-point declarations are in `e2e/sceneVersions.e2e.test.ts`. No incoming local try, policy, skill or handoff evidence is copied by a geometry merge.

The version comparison also checks captured immutable part, project and annotation references plus the goal before and after worker merge. This rejects edits to settings outside the Checks fingerprint, including skeleton changes, without hashing full scene records on the renderer. The skeleton recovery integration case exercises this distinction.

## Windows reusable chest recording

[Check 44034821423](https://github.com/JamelHammoud/basecase/actions/runs/44034821423) at `7d9caca812075dd51fd702160b35bc4a66a75ece` retained zero tries at `reusableFixtures.e2e.test.ts:90` after Try Reference on both Windows attempts. The attempts took 58,757 ms together. Linux passed the same declaration at that revision in 31,415 ms. Commit `14ef50083` (#1570) introduced this walkthrough after full green Check 43948835889. Each attempt opens a fresh app and cleared save map.

Classification is a Windows-observed recording failure with the cause unestablished. The log does not distinguish Case startup, recording, automatic finish, scoring or persistence. The existing passive lid/drawer recording owner [#1364](https://github.com/JamelHammoud/basecase/issues/1364) owns this related chest path with its own traces, rather than assuming the same root cause. The issue received the exact new failure and restoration scope.

Under [#1779](https://github.com/JamelHammoud/basecase/issues/1779), the browser declaration was narrowed to selection capture, New Case reuse, Width editing and scene reopening. Its Windows recording quarantine was removed with the recording workload. The issue reports 31 seconds in [Check 44245137178](https://github.com/JamelHammoud/basecase/actions/runs/44245137178). The story combined selection capture, Library reuse, Width editing, a 27.36-second simulated chore, persistence, scene reopening and travel inspection. Its four-times simulation speed did not remove the browser, rendering and recording costs. The log does not attribute the 31 seconds to individual stages. The shortened declaration removes reference execution, recording and travel inspection, with no measured claim about total shard savings.

Existing tests retain the functional assertions: `fixtureAssembly.test.ts` covers captured Library geometry and independent placement, `fixtureReuse.test.ts` covers resized values and source isolation, and `fixtureWorkflow.test.ts` runs the 100 mm captured chest through scene and gallery round-trips, binary recorded scoring and dataset extraction. `fixtureLive.test.ts` checks passing recorded chest scoring across 20, 80 and 300 ms rendering batches. The lid/drawer browser tests retain New Case, reference recording and opening the saved try. `e2e/reusableFixtures.e2e.test.ts` retains selection-menu capture, Library-to-New Case wiring and reopening the chest scene with its resized fixture geometry intact. Browser recording and reopened chest travel no longer have a combined assertion. Removing that workload does not establish a fix for the historical Windows recording symptom. The shortened declaration was not run locally during review, so its duration and platform results remain for CI. The remaining lid/drawer quarantines under #1364 are unchanged. No timeout, retry or replacement quarantine was added.

## Reusable fixture browser entry points

Issue [#1872](https://github.com/JamelHammoud/basecase/issues/1872) reports that `captures an assembly from selection and reopens its resized New Case fixture` took 50 seconds in [Check 44537680149](https://github.com/JamelHammoud/basecase/actions/runs/44537680149). This was the shortened story left after #1779 removed reference recording. The report does not attribute time to individual stages. The remaining story still loaded two scenes, captured a Library assembly, created and resized a Case, waited for autosave and reopened the scene.

Review rejected deleting the story because direct pipeline calls cannot detect disconnected UI controls. `e2e/reusableFixtures.e2e.test.ts` now separates three entry points. The selection-menu check loads only the source assembly and requires one saved Library fixture. The New Case check seeds that fixture as a Library model, selects it, changes Width to 100 mm and checks the created Case has resized captured geometry. The Scenes check seeds a scene containing a 100 mm captured chest and opens it through the scene row, requiring the complete Case to match. Each declaration owns a fresh app and checks for app errors.

The tests no longer depend on an earlier browser capture or an autosave delay. They do not assert a single browser-created fixture survives capture, creation, autosave and reopening together. `fixtureAssembly.test.ts` covers independent placement and captured source geometry. `fixtureReuse.test.ts` covers independent dimensions, resistance, source isolation and the 100 mm chest. `fixtureWorkflow.test.ts` retains the complete production capture/build pipeline, compressed scene and gallery round-trips, physical reference, binary recorded scoring and dataset extraction. The lid/drawer browser checks and their existing Windows quarantine remain unchanged. No timeout, retry, skip or new quarantine is added.

Before this revision, local validation on 19 November 2026 passed all 19 assertions across those three pipeline files in 1.06 seconds. That result covers the unchanged pipeline tests, not the new browser declarations. Browser execution remains for CI. The revision passed `npm run check:changed` for the browser file, owning guide and this note, covering formatting, lint, documentation and global types. Individual stage costs, replacement browser durations and total shard savings have not been measured locally.

### Windows classroom teacher reload

[Full Check 44210703841](https://github.com/JamelHammoud/basecase/actions/runs/44210703841) at `db9b3a73ae0063a70884d53bc7f570dec7794d4d` failed only Windows browser shard 2 among the workload jobs. The exact declaration `grades two revisions and opens the failing Check without losing the grid` failed both attempts at `classroom.e2e.test.ts:159`. Both revisions completed grading, the first returned 20/20, the second reported the incompatible robot, and independent inspection selected Build and focused the failing Check. The original teacher grid still contained two tiles. After teacher reload, its DOM count stayed zero until the unchanged 10,000 ms poll expired. The combined attempts took 60,069 ms. The log does not show whether the persisted records were absent, loading rejected, reads stalled or rendering failed.

Classification: intermittent Windows teacher reload failure with an unresolved cause. [Previous Check 44206588211](https://github.com/JamelHammoud/basecase/actions/runs/44206588211) at `eb8bc0b3f508ebb67ed07f9ec4b09f2ad23a640b` passed the exact Windows declaration in 15,132 ms. No application, e2e, lockfile, Vite or browser configuration changes separate those revisions. Linux at the failing revision passed it in 7,157 ms. The last fully green main Check was [43948835889](https://github.com/JamelHammoud/basecase/actions/runs/43948835889) at `348373decd8013d264fc3e2e9fe1f8b298051b34`. Since that green run, the database helper gained `idbGetMany`, but the classroom read/write path is unchanged. No isolated defective merge or changed environment is established, so no revert is justified. Comparison logs are `scratch/previous-check.log`, `scratch/classroom-linux.log` and `scratch/classroom-windows.log`.

`useClassroom` queues saves and updates the visible value before the save promise completes. `classroomStore` writes the index and changed records in one transaction, then remembers the saved immutable value. Loading reads the index, assignment and submission records and reports missing-file errors. Those facts identify stages to trace, not a demonstrated cause. The exact declaration is quarantined only on win32 through 28 November 2026 under [#1754](https://github.com/JamelHammoud/basecase/issues/1754), labelled `loop:fix`, `loop:next` and `loop:priority`. The owner must capture save completion and aborts, stored keys before navigation, the reload URL and boot, load results and errors, and final rendering. Student Submit delivery remains the separate path owned by #1508. Shared classroom and database helper edits must coordinate with that owner.

Linux and macOS retain the complete grading, inspection and grid-reload walkthrough. Windows retains assignment export, the student's edited-attempt reload and native Submit download, real envelope validation and the native-worker grading matrix. Windows temporarily lacks the combined teacher grading, failing-Check inspection and grid-reload browser assertions. Restoration requires at least ten baseline and ten candidate Windows observations at equal load with retries disabled and every existing assertion and deadline intact. Repair measures no flake rate.

The job's later quarantine observation step exhausted its existing one-minute limit during `trainFromTries`. That step has `continue-on-error: true` and did not cause the workload failure. The two-Vite-server shutdown warning followed the failed assertion and does not establish its cause. Existing quarantine observation limits and cleanup policy remain unchanged.

The single [Windows diagnostic 44212666461](https://github.com/JamelHammoud/basecase/actions/runs/44212666461) passed the exact test at the failing revision in 11,640.8835 ms. Ticket `023bf8af-dd18-44ad-9198-918cdd4bac22` was submitted and collected in this repair session. The verified manifest records Windows x64, Node 26.13.0, runner image `20261103.298.1`, four CPUs, about 16 GiB memory, one worker, retries disabled and quarantine off. Its independent process took 24,368 ms. Setup and execution used 3.5 elapsed CI job minutes and no additional session starts. The manifest, report and retained logs are under `scratch/diagnostics/023bf8af-dd18-44ad-9198-918cdd4bac22/`. This same-revision pass establishes intermittency, not its cause or failure rate under full-suite load.

The diagnostic's passing process still reported the ten-second close timeout and two Vite servers preventing exit. Its manifest cleanup array was empty, so the retained process log remains the cleanup evidence. The initial changed-file check passed formatting, documentation, quarantine validation and 116 tests across thirteen files in 6.31 seconds. Direct selection assertions verified exact Windows scope, unaffected Linux and macOS, retained active siblings, no whole-file exclusion and expiry. Preflight reported no findings. The final evidence and quarantine-reason edits received another named changed-file check. No local browser walkthrough or repeated rate measurement ran.

## Windows canvas stop recording

[Full Check 44222219427, attempt 1](https://github.com/JamelHammoud/basecase/actions/runs/44222219427/attempts/1) at `e816d7f30b1e138deacda96650416bcce55f4cc9` failed Windows browser shard 3 and Windows unit shard 2. The aggregate check only reported those failures. Unit parity for the locked drawer exceeded its unchanged 5,000 ms deadline at 5,015 ms. Current main already contains #1765's exact Windows quarantine under #1390. [Native fixture evidence](testing-simulate.md#windows-locked-drawer-deadline) records that separate path. No additional parity change is needed here.

The browser failure was `stopping a try on the first launch rover > ends the try at once from the canvas’s Stop Driving`. Its first attempt reached Drive on, started Try It, found the visible clock, delivered the canvas click and removed the clock within the unchanged 3,000 ms deadline. The saved-try count remained zero through the unchanged 30,000 ms poll at `tryStop.e2e.test.ts:45`. The existing retry reused the same `beforeAll` app and failed its initial Drive-on poll at line 35 with Drive off. That retry does not establish why recording failed. The paused-simulation sibling passed. Both declarations together took 113,524 ms. The final ten-second Vite close warning followed the failed assertions and does not establish a recording cause.

[Previous Check 44218519123](https://github.com/JamelHammoud/basecase/actions/runs/44218519123) at `88795454ecb795f17e855d5ca2b50a3f95b1be14` passed the exact Windows canvas-stop declaration in 11,641 ms. Linux at the failed revision passed it in 5,523 ms. The walkthrough, `useCaseTry`, recorder, recording link and drive hook are unchanged since the last fully green main run, [43948835889](https://github.com/JamelHammoud/basecase/actions/runs/43948835889) at `348373decd8013d264fc3e2e9fe1f8b298051b34`. The intervening cache isolation changes configuration but has no demonstrated causal link to this missing try. No isolated defective merge or changed environment is established, so no revert is justified. Run attempt 2 was cancelled and supplies no passing evidence.

Classification is a Windows-observed intermittent manual-stop recording failure with an unresolved cause. `useCaseTry` refuses recordings shorter than two frames, stops the drive and returns to idle even when scoring or saving fails. A visible clock alone does not establish frame count. The log does not retain worker recording frames, stop replies, refusal feedback, score completion or persistence results, so it cannot distinguish these stages. Existing Case recording owner [#1026](https://github.com/JamelHammoud/basecase/issues/1026) owns this manual-stop path separately from reference startup. Shared recording helper changes must coordinate with #1049 and #1364 without assuming a shared cause.

Only the exact canvas-stop declaration is quarantined on Windows through 28 November 2026. The paused-simulation declaration remains active on Windows and both declarations remain active on Linux and macOS. `cases/tries.test.ts` retains real recording, replay and contract scoring, and the startup tests retain ownership and cancellation coverage. Windows temporarily lacks the combined canvas click, prompt clock removal, short saved try and restored Try It browser path. Restoration requires stage and cleanup tracing, an established fix and at least ten baseline and ten candidate Windows observations at equal load with retries disabled. Preserve the three-second clock limit, saved count of one, duration below six seconds, enabled Try It and empty app errors. Repair performs no repeated rate measurement and changes no test assertion, deadline or retry.

Retained logs are `scratch/repair-44222219427/attempt-1-failed.log`, `previous-check.log` and `linux-e2e-3.log` in this repair worktree. The focused Windows diagnostic ticket is `0274a0f5-f3f4-4efa-904e-0332e6a5373c`, [run 44226427636](https://github.com/JamelHammoud/basecase/actions/runs/44226427636), selecting the exact failing declaration at the failed workload revision with one worker, one observation, quarantine off and retries disabled. Its collection artifacts belong to `scratch/diagnostics/0274a0f5-f3f4-4efa-904e-0332e6a5373c/`.

The collected diagnostic passed the exact declaration in 9,661.5486 ms at the failed workload revision. Its process took 34,277 ms. The verified manifest records Windows x64, Node v26.13.0, runner image `20261103.298.1`, four CPUs, about 16 GiB memory, one worker, quarantine off and zero retries. Setup and execution consumed 4.92 elapsed CI job minutes and no additional session starts. This confirms intermittency, not the cause or a failure rate under full-suite load. The passing process still reported the ten-second close timeout and two Vite servers preventing exit. The manifest cleanup array is empty, so `run-1.log` retains that cleanup evidence. The warning occurs after successful assertions too and does not establish the recording cause.

## Windows drive file startup

[Check 44777833264](https://github.com/JamelHammoud/basecase/actions/runs/44777833264) at `fc60b88a64bda47b3efa879619dbba83725f8e04` failed Windows shard 4 because `e2e/drive.e2e.test.ts:50` exhausted its unchanged 120,000 ms `beforeAll` budget awaiting `openApp()`. No studio-ready message appeared for this file and none of its nine declarations ran. The other 21 files passed, with 28 assertions passed and 17 skipped across the shard. The aggregate `check` job failed solely because Windows e2e failed. Its required, static, Linux browser, packaged-app, ROS, iOS, LeRobot, vision, daemon and electrical results were successful.

The preceding [Check 44770263184](https://github.com/JamelHammoud/basecase/actions/runs/44770263184) at `7178bec4a39276de95d573e8b4fc6febf68e0189` started the same Windows file in 15,949 ms and passed its three active declarations in 40,391 ms. The rover declaration took 4,467 ms, biped teaching 3,099 ms and gripper pickup 16,470 ms. The only intervening merge, #1888, changed the packaged macOS runner and its documentation. The browser harness, drive tests, dependencies and e2e configuration are unchanged. Last full green [44697629334](https://github.com/JamelHammoud/basecase/actions/runs/44697629334) at `0df24e9148cb8833f61d1268291f9302d131ffcb` started the file in 8,212 ms and passed its three active declarations in 32,526 ms. Linux passed all nine declarations at the failed revision in 42,744 ms after 2,892 ms to studio readiness. Windows used image `20261103.298.1` in the preceding and last full green runs, and `20261116.315.1` in the failure. No changed image component or causative merge is established, so neither a product revert nor an environment pin is justified.

Only entry into shared setup and deadline expiry are established. `openApp` awaits Chrome launch, page creation, fixture routing, navigation and studio readiness before returning ownership. The hook timeout cannot identify which stage stalled. Since the app handle never returned, the file's optional `app?.close()` cannot clean up any late browser or temporary Library resources. The final ten-second warning about two Vite servers preventing exit is teardown evidence, not a demonstrated startup cause.

The whole file is quarantined only on Windows through 28 November 2026 under existing priority startup owner [#1860](https://github.com/JamelHammoud/basecase/issues/1860). Keep the drive and Build setup paths separate until traces establish a shared cause, and coordinate any `harness.ts` ownership changes there. Whole-file filtering is necessary because setup precedes declaration filtering. Linux and macOS retain all nine declarations. Windows temporarily lacks the three combined browser paths for rover keyboard movement and edit shortcuts, the biped teaching offer and gripper pickup recording. The six pre-existing #205 exclusions remain independent when startup is restored. The first-launch and gallery keyboard movement declarations are already quarantined on Windows under #1799 and #1403, so they do not fill this gap.

`sim/drive.test.ts` retains real MuJoCo rover movement, stopping and turning. `sim/driveClasses.test.ts` retains per-class keys, biped teaching and physical arm movement. `sim/driveGrip.test.ts` retains gripper keys and release holding. `cases/tries.test.ts` retains live recording, replay and shared contract scoring, and `workspace/useCaseTry.test.ts` retains startup ownership and cancellation. These fast tests do not replace the combined browser paths. Restoration requires setup-stage and late-cleanup traces, a demonstrated fix and at least ten baseline and ten candidate Windows observations at equal load with retries disabled. Preserve all three active declarations, every assertion and existing deadline. Repair performs no repeated flake-rate measurement and changes no assertion, timeout or retry.

The focused Windows diagnostic selects `live drive > drives a rover forward with W while edit shortcuts leave the part count unchanged` at the exact failed revision, with one worker, one observation, quarantine off and zero retries. Its durable ticket is `41dbaf9b-a29a-4f7f-94ee-d8ca1cbdd0df`, [run 44780580604](https://github.com/JamelHammoud/basecase/actions/runs/44780580604). Collection artifacts belong to `scratch/diagnostics/41dbaf9b-a29a-4f7f-94ee-d8ca1cbdd0df/`. Retained source logs are `scratch/failed-run.log`, `scratch/previous-run.log` and `scratch/green-run.log` in this repair worktree.

The verified diagnostic passed the exact rover declaration in 4,595.7611 ms after studio startup took 45,200 ms. Its independent process took 64,795 ms. The manifest records Windows x64, Node v26.13.0, four CPUs, about 16 GiB memory and image `20261116.315.1`, matching the failed shard. Classification is intermittent Windows setup at the same commit and image, with no established responsible stage. This single focused process does not reproduce full shard history, measure a failure rate or verify a candidate correction. Preparation and execution consumed 4.63 elapsed CI job minutes and no additional session starts. The process log still reported the ten-second Vite close timeout and two servers preventing exit, despite an empty manifest cleanup array. That warning also following a passing assertion does not establish a startup cause.

## Live rover drive smoke test

Issue [#1824](https://github.com/JamelHammoud/basecase/issues/1824) shortens `drives a rover forward with W, and S, F and Backspace never edit parts` from `e2e/drive.e2e.test.ts`. [Check 44391437908](https://github.com/JamelHammoud/basecase/actions/runs/44391437908) passed it in 48.385 seconds on Windows shard 4 and 6.973 seconds on Linux shard 4. The downloaded run log is retained locally at `scratch/issue-1824-run.log`. These are CI test durations, not a local reproduction or an engine startup measurement.

The original test loaded `rover-diff`, started Drive, held W for 2.5 seconds, checked forward travel above 0.1 m, pressed S, F, Backspace and Meta+Z, checked unchanged part count and ready/drive state, and stopped with Escape. The revised test replaces the fixed hold with W held until the same forward-travel assertion passes within its unchanged poll deadline. It releases W in `finally`, including on failure, and removes the unused `holdKey` helper. It retains studio Drive entry, canvas focus, the combined shortcut part-count assertion, ready/drive state and Escape on every platform. Undo uses `ControlOrMeta+z` so Windows sends Control+Z. Unchanged counts did not establish unchanged dimensions, selection or history, and the test did not explicitly select a part before Backspace.

Existing `src/sim/drive.test.ts` checks differential and four-wheel rover forward movement above 0.15 m, stopping drift below 0.02 m and turning above 0.2 radians in real MuJoCo. `driveClasses.test.ts` checks rover W and turn mappings and opposing-key cancellation. The remaining arm Pick Up a Block browser walkthrough checks Space-controlled gripping and a passed recorded try. The focused-text-field browser walkthrough still enters Drive and stops with Escape on Linux and macOS.

`e2e/firstLaunch.e2e.test.ts` still declares forward movement while W is held on the starting rover. That declaration is quarantined on Windows through 28 November 2026 under [#1799](https://github.com/JamelHammoud/basecase/issues/1799). The gallery Drive button and W movement declaration is also quarantined on Windows through that date under [#1403](https://github.com/JamelHammoud/basecase/issues/1403). Removing the studio movement assertion would therefore lose active Windows browser coverage of rover keyboard movement. The studio test retains that assertion alongside its Drive-button-to-Escape path and combined live-drive shortcut assertion on every platform. No timeout, retry, quarantine or production behavior changes. The fixed 2.5-second wait is removed. Startup cost remains, and neither the revised duration nor net shard and merge time savings have been measured. Browser execution remains with CI.

### Student attempt reload workload

Issue [#1894](https://github.com/JamelHammoud/basecase/issues/1894) reports 54 seconds for `keeps an edited student attempt and its assignment after reload and imports the same task independently` in [run 44792356422](https://github.com/JamelHammoud/basecase/actions/runs/44792356422). The report supplies the duration, without stage timings.

The declaration combined initial import and editing, two Submit commands, a reload and a second import. It now keeps one Submit download before reload, which awaits the existing scene flush, and checks restored parts, assignment fingerprint and display name through the existing scene hook. Removing the second submission and import removes one file preparation and download, a Classroom navigation and a third studio startup. No measured candidate browser duration is available because browser execution remains with CI.

`classroom/attempt.test.ts` covers the removed repeated-import isolation check through production assignment validation and attempt creation. Only scene writes are captured. It edits the first attempt's parts before importing again, then checks distinct ids, the unchanged starter robot, assignment context, budget and source preservation. The existing clean-student walkthrough retains import, shape editing and Submit. The reload walkthrough still downloads and parses a real submission on every platform, including Windows. No timeout, retry or quarantine changes apply.

## Replacement-finger launch

The replacement matrix retains the same ten exact selected targets at 12 g and friction 0.8, with both flat and V-shaped fingers. Alternate fixtures supply 28 × 24 mm carriers with 14 mm hole spacing and 21 mm jaw travel. Standard carriers use 26 × 20 mm with 12 mm spacing and 22 mm travel. Three fixture families rotate the whole gripper and target by 30 degrees. Native CAD, production MuJoCo, binary contact recordings, saved scoring, control replay, native scenes and gallery bundles share each row.

`gripperFingers/generation.test.ts` covers native solids, impossible dimensions, unsupported interfaces, stale preparation, cancellation, insufficient travel, oversized targets, driver obstruction and numeric source rejection. `lifecycle.test.ts` uses real document history and native parameter regeneration for complete undo/redo and file reopening. Both lifecycle declarations passed in `scratch/finger-current-2.log`. `sourceParts.test.ts` covers explicit visual source replacement and ordinary same-name world markers.

The first replacement matrix exposed alternate carriers penetrating the palm. Fixture anchoring now accounts for supplied carrier height. Archive comparisons exposed signed zero and undefined fields, so newly assembled references are normalized to the ordinary JSON representation in the worker. The matrix then passed 15 of 20 physical rows in `scratch/finger-matrix-3.log`. Rotated tall and offset cylinders moved before robot contact, and the narrow V-shaped grasp lost placement during descent. `targetSupport.test.ts` reproduces rotated cylinder movement with no robot present. Selected circular cylinders now emit an equivalent collision orientation without axial twist, while the saved source pose stays intact. The isolated support check and all 20 replacement rows passed in `scratch/finger-canonical-support.log`. Placement reuses the existing handoff easing helper at 20% drive speed. This corrected the narrow V-shaped fixture without changing its target or contract. No deadline, retry, quarantine or verdict assertion was weakened.

`e2e/gripperFingers.e2e.test.ts` retains the saved generated scene, selected-object Case, existing reference and saved-try contact inspection path. The combined selection, generation, parameter edit and undo/redo declaration was removed after the CI failure documented below. Browser execution belongs to CI. Recorded simulation does not establish physical grasp performance.

Native geometry assertions raycast both through holes and adjacent material. Separate native-ray and convex-piece assertions require the V recess to remain open while its lips retain solid contact geometry. Swept interference and modified jaw travel refuse generation or findings.

The documentation capture found that reopening a newly added Case through a stale list cleared its selection. The new action now relies on the existing builder’s add-and-stage behavior. Capture then completed ordinary selection, native V fingers, a length edit, Test Grasp, Try Reference and saved-try inspection with a passed cylinder grasp. The independent browser declaration also asserts the active Case before starting its reference. These are capture observations, not local execution of the browser test suite.

The first 86-file related check selected 694 test files. It passed 665, skipped one and failed 28. All 72 reported failures hit unchanged hook or test deadlines under heavy concurrent load, including the new native matrices. No assertion, timeout or retry changed. Later local checks limit worker concurrency to two to reduce the measured contention. Earlier capture startup failures retained 300 pending source requests and no page errors. Screenshot-only source warming loaded 2,496 dev modules before opening the app. It changes no application, browser harness or CI policy.

`gripperFingers/sourceIdentity.test.ts` and the replacement pipeline exercise ordinary and prepared models with a selected source later moved inside the palm and made fixed in the scene. Its Case retains the original floor snapshot. The source must neither become an embedded robot part nor duplicate the world body. Both paths retain the exact target and a passing recorded reference. This source exclusion happens before automatic adoption as well as loose-part emission.

The exact-current focused check in `scratch/finger-final-focus.log` passed 28 tests across the 20 replacement profile/target rows, native holes and recesses, source-identity staging, parameter edits, complete history, cancellation and stale completion. Reference replay retains matching grip signals. The mounting-spacing edit updates both native carriers and their stock fasteners in the same history step. Existing source-part identities survive the compact worker preparation.

World conversion strips any serialized `sourcePartId` from retained geometry. Only selected-target staging can add that runtime alias back. The source-parts test covers an ordinary snapshot carrying a conflicting alias, so reopening arbitrary geometry cannot hide an unrelated source collider.

The final broad named check in `scratch/finger-all-changed-3.log` passed formatting, lint, docs, site copy and types, plus 5,140 related tests across 694 passing files. One existing file remained skipped. A focused follow-up passed 32 tests after tightening manufacturing identity/quantity assertions and serialized runtime-alias handling. Native recipe compilation now checks both outboard bore ports. No timeout, retry, quarantine, shared testing policy or browser harness changed.

Preflight rechecked all 19 existing help articles covering touched files. The Build-check reference now lists Finger mounts. Cases and contract references distinguish fixed selected-object pickups from generated-target scaling, and the simulation concept names the finger-collider exception. The other articles retain their valid export, agent-tool, ordinary Case, camera, joint, pose, parameter and self-contact instructions and captures.

The final mounting guard check in `scratch/finger-axis-check.log` passed four native-generation tests. It retains authored axis vectors scaled to length three, normalizes directions only while checking motion, and refuses a diagonal slide whose face is misaligned.

### Shared-parameter help preflight

The unchanged shared-parameter article correctly describes Freeze and Delete, which substitutes a literal expression and keeps the binding. `scratch/finger-freeze-before.log` passed both lifecycle declarations before any implementation correction. Extending the same history test to Unbind reproduced a real mismatch: subsequent native regeneration threw “Keep the finger thickness linked.” in `refreshFingerHardware`, despite a valid 4 mm CAD thickness. `scratch/finger-unbind-before.log` retains that failure.

The redundant binding-presence requirement is removed. Hardware already reads the current canonical finger dimensions, and pair, mounting and full-motion validation remain in place. The lifecycle declaration now freezes thickness, unbinds it on both fingers, changes length and hole spacing, and checks stock hardware, complete undo/redo and native reopening. No help exception or new copy is needed. The other fourteen preflight articles retain their existing instructions and captures.

The command-palette help review also tightened availability to the existing builder’s pick goals. Selecting an object in a scene without a compatible gripper no longer exposes generation or Test Grasp. Existing labels and shortcuts are unchanged.

### Main integration and publication lint recovery

The runner’s publication hook rejected an unused destructuring binding in the serialized source-alias filter. World conversion now clones the geometry and deletes the runtime alias from that local copy. The selected source and saved input remain unchanged. The first recovery check also found a missing statement-separating blank line, which is corrected.

The retained worktree then merged main at `9e1b4e235e61539f041b0c958bb29731358f8afb`. Five additive autostash conflicts affected the Build and Canvas guides, Build evidence, geometry-worker handlers and studio-hook inventory. Resolution retains main’s frozen builds and cradle paths alongside the replacement-finger paths. Four covered help articles changed on main. Their revised build, export and joint instructions remain accurate, as do the other eleven unchanged articles.

All twenty physical target/profile rows passed in `scratch/finger-recovery-check.log`. Native preparation measured 13.93–160.87 ms and reference execution 312.41–966.40 ms on the shared host. Collision counts remain three per flat finger and seven per V finger. These are local observations rather than isolated performance comparisons.

The generated-source identity declaration exceeded its unchanged 5,000 ms test deadline during native setup at 5,923 ms. Its assertion now runs in each existing replacement pipeline row, using those already prepared carriers. The ordinary-jaw source identity declaration remains separate. Every generated row moves the original source into the palm and makes it fixed after Case creation, then requires one world target body, the exact retained geometry and a passed recorded grasp. This removes one duplicate native setup and broadens the guard to all twenty profiles and targets without changing deadlines, retries or quarantine.

The merged-tree 95-file check passed 5,191 tests across 697 files, with one existing skip. Three declarations exceeded the unchanged 5,000 ms deadline: generated source identity, League pinned-runner evidence and print-merge determinism. No assertion failed. Total related-test duration was 837.13 seconds. The host load average was 63.22 during the run. The separate correction check includes the consolidated source guard, serialized alias filter and those two unchanged failing declarations, with no test-policy changes.

The 493-file correction run passed static checks and 3,751 tests. It recorded seven 5,000 ms declaration deadlines, a 10,000 ms electrical-kit setup deadline and twenty new exact-snapshot assertion failures. Those assertions differed only in signed zero from the normalized Case geometry. The final assertion copies the Case snapshot before running, independently of the later scene-source mutation. All twenty native rows then passed in `scratch/finger-recovery-pipeline.log`, including scoring, replay and archives, in 42.13 seconds.

The six deadline-only files passed a focused single-worker `check:changed` run in `scratch/finger-recovery-deadlines.log`: 109 tests in 61.40 seconds. The League and print-merge declarations passed in the preceding correction run. Every reported failure is covered by a subsequent passing check. Existing deadlines, retries, quarantines, browser harness and shared policy remain unchanged.

### Replacement-finger browser history failure

PR #1968's changed-browser job failed the combined generation, parameter-edit and history declaration twice. The assertion after two palette Undo commands expected no finger references and observed all fourteen generated references. The declaration took 78.449 seconds including its existing retry. The separate selected-cylinder Case and saved-evidence declaration passed in 21.298 seconds. The final check job only propagated that changed-browser failure. The log does not establish which history transition or command boundary failed.

The failing declaration is deleted rather than increasing a deadline, adding a retry or weakening its assertions. `gripperFingers/lifecycle.test.ts` retains real native generation, parameter regeneration, exactly two document history entries, complete source restoration after two undos, complete redo and native scene reopening. It also checks cancellation and refused edits. The remaining browser declaration retains selected-cylinder Case creation, a passed reference and saved contact evidence. Automated browser coverage of Layers-to-generation and Inspector finger editing is removed. The earlier article capture observations remain evidence of those entry paths, not a replacement browser test result. No quarantine or production behavior changes.

The revision's focused `check:changed` run includes the edited browser file, owning guide, this evidence note and the unchanged native lifecycle test. Formatting, lint, docs, site copy across 356 pages, types and both lifecycle declarations passed. The browser suite was not run locally. Preflight retains thirteen unchanged-help reminders. Their agent tool inventory, plate export, Build verdict, imported-world rendering, joint semantics, ordinary Case creation, training-image export, posing, two-arm handoff, palette entry, agent priorities and weight rules remain true. The additive finger commands, optional finger reference and selected-object source exclusion do not change those existing steps or captures. No copy-budget finding remains.

### Replacement-finger help review

The thirteen unchanged-help preflight reminders were compared individually with the feature diff. All retain their existing steps, labels and captures. These are content-review outcomes, not new browser executions.

| Article in `site/content/help/` | Compared change and reason to retain the article |
| --- | --- |
| `agent-tools.md` | `moduleRecipes.mjs` adds one result to the existing `find_recipes` tool. The article inventories tools, not individual recipes. Its existing recipe-search description remains correct. |
| `export-plates-as-3mf.md` | `sceneCommands.tsx` prepends finger commands without changing plate export commands, file naming, materials, cradle or coupon handling. The rover export-menu capture remains applicable. |
| `from-design-to-build.md` | `engineering.ts` adds Finger mounts to the existing blocker pipeline. The article's Checks verdict, purchasing and manufacturing explanations remain correct. The linked Build-check reference already names Finger mounts in this diff. |
| `get-a-robot-ready-to-build.md` | The additive finger commands do not change Show Build, Run Checks, the Build panel or seeded Case checks. Existing robot and settings captures show those unchanged paths. |
| `import-a-world.md` | `liveStage.ts` excludes scene copies only when a world item explicitly names a selected source. Imported meshes and splats keep their existing rendering, depth, import limits and entry steps. |
| `joints-and-kinematics.md` | `robotics.ts` adds optional finger metadata to scene parts. Joint fields, passive behavior, followers, pose controls and IK contracts remain unchanged. |
| `make-a-case.md` | `caseBuilder.ts` and `caseGoals.ts` add an optional selected target. The documented New Case route supplies no selected target and retains its goal, world, numbers and Make Case behavior. The separate finger article documents Test Grasp. |
| `make-training-images.md` | `useTrainingImages.ts` uses `caseWorldItems` to retain selected-source identity and imported colliders. The picker, cameras, classes, limits, dataset formats and export steps remain unchanged. Existing ordinary Block captures remain applicable. |
| `pose-a-robot.md` | `sceneCommands.tsx` adds finger commands without altering Pose commands, joint controls, pose folding or saved poses. |
| `put-two-robots-in-one-case.md` | `handoffReference.ts` imports the extracted `lowerCommands` helper. Its control-step sampling, interpolation and timing are identical to the removed local function. Handoff setup, controls, recording and captures remain applicable. |
| `run-a-command.md` | Finger commands use the existing palette registration and conditional availability. The documented search, keyboard selection, activation and dismissal remain unchanged. |
| `the-design-agent.md` | The guide adds a declared recipe interface. The article's tool capabilities, priorities, Checks verdict and scene-edit ownership remain correct. Feature-specific finger instructions stay in the finger article. |
| `weight-and-center-of-mass.md` | `engineering.ts` adds only the finger-mount check. Weight sources, robot membership, scenery exclusion and stability calculations do not change. |

The structural preflight continues to flag unchanged covering articles because it cannot record this content comparison. No article is edited solely to silence that reminder, and no help coverage metadata is removed.

### Replacement-finger review corrections

The review found that Finger mounts accepted removed or resized fasteners and independently displaced fingers. Its validator read the canonical dimensions and travel but never reconciled the actual attachments. Native generation coverage now removes a screw, removes both fingers while retaining their hardware, substitutes a shorter screw, changes a screw to a reference, moves a screw, translates or rotates a finger, adds a boolean modifier and removes screw ownership from the jaw. Each state must fail the production assembly validator. The unchanged complete assembly must pass. Validation now checks stock identities, dimensions, native attachment poses and jaw child membership. Source recognition also refuses additional shape overrides.

The command availability check previously accepted any selected canonical carriage, while generation used the Case builder's gripper. Selecting a loose spare could therefore modify another carriage pair. Availability now requires a selected carriage owned by that builder's jaw. The focused browser declarations exercise this refusal before selecting the actual jaw and target, then drive both profile commands and edit linked length through ordinary Inspector fields. They measure the longest generated name, entered value and unit at the 290 px panel minimum. Parameter names now occupy their own full-width row above the value controls. These declarations replace the missing generation and editing coverage without restoring the retired combined history story. The saved-try declaration remains separate. Browser execution belongs to CI.

The changelog no longer walks through the UI. The help article and changelog distinguish palm contact alone from a valid both-jaw hold, matching the contract rather than claiming that every incidental palm contact fails. Cancel uses the shared Close icon. No new product strings, timeouts, retries or quarantines were added.

The review checks ran on macOS at merged head `e0137228f1273bf70c64be0aa95bf809b5c11be7` plus these corrections. The two-worker related run in `scratch/review-1968-check-final.log` passed formatting, lint, docs, site copy across 358 pages and types. It passed 4,293 tests across 579 files, including all twenty replacement grasp rows. Seven declarations reached the unchanged 5,000 ms deadline: native complete history at 5,074 ms, the electrical Kit pan-tilt and sensor-rich composition rows, its changed-hash, changed-hole and changed-bottom-side refusals, and the 1,000-image evidence resource row at 5,006 ms. No assertion failure was reported. The deadlines identify declarations, not the internal setup or behavior stage that consumed the time.

The single-worker focused check in `scratch/review-1968-focused-check.log` then passed all 25 tests in generation, native lifecycle and electrical Kit in 42.61 seconds. The single-worker evidence-resource check passed both rows in 1.24 seconds in `scratch/review-1968-vision-check.log`. The selection-hook correction check passed six related tests in `scratch/review-1968-selection-final.log`. Each reported failure therefore has a subsequent passing observation at the same source inputs. This establishes intermittent local execution, without a measured failure rate or an attributed cause. Assertions, deadlines, retries and quarantines remain unchanged. Browser execution remains with CI.

## Authored person encounters

Issue #1990 extends ordinary Cases with scripted rigid people. `personEncounters.fixtures.ts` generates kitchen, doorway, warehouse, workshop, hospital, retail, classroom, outdoor, arm-workbench and two-person rover workflows. It varies proxy dimensions, robot body width, rover wheel layouts, crossing direction, speed, pauses and start times. The fixtures use generated geometry without local assets or outside accounts.

`personEncounters.integration.test.ts` runs every declaration through real WASM MuJoCo, ordinary contracts, recorded physical replay and live Case stepping at 0.02- and 0.08-second rendering batches. Complete poses, contacts and timestamps match when the live engine receives the headless reference's realized command stream. Independent faults start a person touching the robot, leave the robot limp or require an absent observation. The contract evaluator explicitly refuses an absent required signal. Ground-target commands are not a second live steering implementation, so parity uses the reference's recorded commands.

`personPersistence.test.ts` checks all ten native scene and gallery round trips, malformed-route refusal and real Case worker identity changes after sensor edits. The existing `validateFixtureImports`, called by `decodeSceneFile`, now validates person declarations as well as articulated fixtures. Gallery parsing continues through `parseCase`. No new file format or persistence backend is introduced.

`personEncounter.test.ts` checks route bounds, resource caps, conflicting ownership, static-wall refusal, real scale and delayed pauses. `personAuthoring.test.ts` preserves task success while adding and removing ordinary contact guards. It rejects a route that extends beyond the Case's horizon. `workspace/useTryEvidence.test.ts` checks scope, part, joint and other-slot invalidation, including completion after an asynchronous boundary. The recording path checks that evidence before scoring and again before saving.

The initial broad run selected 629 related files and reported 4731 passing tests, six timed-out tests and one timed-out setup hook. A later run reported five encounter-row timeouts. The matrix repeatedly compared small per-person slices and whole typed arrays with generic deep equality. Those comparisons now use exact byte equality over the complete buffers. The redundant slice traversal was removed because the full-buffer comparison includes every person pose. No pose, event, contact, timestamp or contract assertion was removed.

After integrating current main, the focused declaration, authoring, persistence, physics and worker lifecycle check passed 48 tests in six files in 8.28 seconds. The rendered-camera, LiDAR, source-invalidation and simulation check passed 28 tests in four files in 8.00 seconds. Those observations precede the final Case-horizon guard and its added acceptance test. The final encounter selection passed all 101 tests across nine files in 13.81 seconds, with formatting, lint, types, documentation and 370 site pages passing.

`e2e/personEncounters.e2e.test.ts` declares the generated-rover authoring flow, Library replay at the recorded crossing and a separate saved-Case reopening, with no retries. CI owns full browser verification. The screenshot-only article capture exercised ordinary Case creation, route and start edits, recording and Library playback. Its final successful capture inspected frame 100, two recorded seconds into the try. Earlier captures failed at navigation or a readiness locator for a tile hidden by playback. The readiness locator was corrected to the visible timeline. Startup checks remained intact and no boot overlay was hidden.

The affected help articles were checked against their source changes. Existing console arrangement, comparison, driving, skill publishing, training, Study and assembly controls retain their actions and labels. The reference article now records true-scale person worlds and base contact probes. Simulation, recorded-world playback and continuation limitations were updated where their behavior changed.

### Person encounter help coverage

Every preflight covering article was checked against the changed source. Nine articles now describe affected cache, recording or world-ownership behavior. The remaining eight retain their existing instructions. No coverage metadata was removed, and no page was edited solely to clear a reminder.

| Article | Source comparison and disposition |
| --- | --- |
| `arrange-a-case-console.md` | Updated the recording limit. `useTryEvidence` invalidates a normal try when console edits replace its Case source. Arranging panels remains allowed, so the drag screenshot and its controls remain accurate. |
| `drive-a-robot-in-the-simulation.md` | Unchanged. `caseCommands.tsx` adds Add Person without changing Drive. The article starts without a Case, so the new Case World section is absent. Keys, controllers and reset behavior remain the same. |
| `get-a-robot-ready-to-build.md` | Updated Case result freshness and kept-skill matching to include camera lenses and sensor components. `caseChecks.ts` adds `caseSensorKey` to the model key. Check labels, seeded-run counts and pictured states remain unchanged. |
| `make-a-case-pass-with-the-agent.md` | Updated the cached-result condition for sensor edits. Make It Pass, its palette search and the composer flow are unchanged. Existing screenshots still show those actions. |
| `make-a-case.md` | Updated the warning for agent edits during a recorded try. New Case fields, goals, world choices, rename and delete commands remain unchanged. The pictures still illustrate Case creation rather than person authoring. |
| `pose-and-simulate-your-first-robot.md` | Unchanged. This tutorial creates an arm without opening a Case. `SimulatePanel.tsx` renders the added World section only for an active Case. Pose, Limp, Reset and Stop simulation retain their behavior. |
| `publish-a-skill-to-hugging-face.md` | Unchanged. The added Case section does not change Train, ready-skill menus, Accounts, publication or their pictured states. |
| `put-two-robots-in-one-case.md` | Updated the limit on editing either arm during recording. Partner part and joint identities now invalidate a normal try. The added base-contact branch leaves slot-effector and grip probes unchanged, so the handoff steps and images remain accurate. |
| `retrain-an-out-of-date-policy.md` | Unchanged. Policy physics freshness, Retrain, the training controller and the pictured policy rows were not changed. Case cache sensor identity is separate from these policy controls. |
| `reuse-an-assembly-in-cases.md` | Unchanged. `fixtureCollision.ts` skips hull preparation only for person objects. Existing passive assemblies retain their preparation, joint controls, recording and export behavior. The chest images still show the documented states. |
| `run-a-case.md` | Updated the condition for saving a try after Case or robot edits. Run Case, its console controls, Stop Try and Done remain unchanged. Using the engine-owned WorldMoves preserves ordinary code-world motion and recording. |
| `run-a-simulation.md` | Unchanged. The existing joint controllers, Push, gizmo, Pause, Reset, speeds and results retain their behavior. An empty person-motion collection adds no actor to this workflow. The Checks image remains accurate. |
| `share-a-robot-as-a-link.md` | Updated the scripted-world exception. `worldRefusal` rejects changes to authored people even though they are movable bodies. Share Robot, Accounts, League admission, bundle size and the existing browser controls remain unchanged. |
| `study-design-options.md` | Unchanged. The only change in its covered `caseCommands.tsx` adds a separate person command. Study fields, seeded runs, comparison, Apply and all pictured states remain unchanged. |
| `teach-a-robot-a-skill.md` | Unchanged. Teach, contract authoring, Arena, skill controls and physical-design freshness were not changed. The added Case World section does not alter these instructions. |
| `train-a-policy-from-your-tries.md` | Updated the condition for reusing a kept skill in Checks. `caseSkillRecord` requires the current model key, which now includes sensor identity. Dataset selection, training, evaluation counts and existing screenshots remain unchanged. |
| `troubleshoot-app-simulation-stops.md` | Updated the generic repair instruction to include a Case route. Person preparation can refuse a route before simulation starts. Existing controller, joint, calibration and self-contact symptoms retain their instructions. |

The existing screenshots remain valid illustrations of their named controls and states. The new encounter article owns the person authoring, live motion and recorded playback captures. Structural preflight still flags the eight unchanged covering articles because it cannot record this content comparison.

### Person encounter validation limits

The first combined post-merge selection reported 4889 passing tests and 18 deadline failures across nine files. Its schema line-limit finding was corrected by extracting `worldItem` into a sibling module while retaining the schema export. The next source check passed formatting, lint, types, documentation and site checks across 66 changed files. Its broad related-test phase was stopped after existing deadlines continued failing for about nine minutes.

A later focused selection included every newly added unit test and every test file that had failed in those broad runs. It reported 320 passing tests and three deadline failures. These were the cold first camera fixture, the existing finger lifecycle transaction and the existing 1000-image vision evidence probe. The camera fixture now initializes its scene and one shader frame inside the existing renderer setup hook. All ten fixtures still render and check all three encounter states. No deadline, retry or assertion changed. The subsequent final encounter selection passed all 101 tests, including the complete camera matrix.

The shared host reached load averages above 93 and retained about 16 GiB of swap during these runs. This observation does not attribute every deadline failure to host load. An isolated checkout of base revision `3699e8e13c013bf24750d963d10f52311a9634bf` checked twenty failing-file candidates with one worker. Eighteen files passed. Two geometry files could not start the CAD kernel through the diagnostic checkout's dependency link, so that comparison does not establish a regression rate. No source or test in those unrelated areas changed.

The final encounter selection uses `VITEST_MAX_WORKERS=1` with the ordinary `check:changed` command. This is a local resource setting, not a repository or CI setting. The browser declarations remain for CI at existing deadlines with retries disabled. Article captures and the final resource probe both passed separately.

The final combined selection checked all 66 changed files with one worker. Formatting, lint, types, documentation and 370 site pages passed. Related tests reported 4936 passing, one existing skip and one deadline failure across 660 files in 720.63 seconds. The failure was the unchanged 1000-prediction case in `vision/training/conditionResources.test.ts`. [Earlier isolated base evidence](testing-simulate.md) records this same resource case timing out without the later simulation changes. The encounter matrix additionally compares contact-frame offsets in physical replay and both live rendering batches.

The final proof selection passed all 42 tests in two files in 7.66 seconds, including explicit contact-frame offsets and the isolated 1000-prediction resource case. This focused result does not turn the earlier broad selection into a passing run. Two additional authoring regressions preserve an existing rule with a duplicate contact label and an existing contact signal. IDs now reserve existing probe and contract signals, and deletion matches the generated guard structurally. Their changed-file selection passed all 78 tests across six related files in 21.40 seconds, plus formatting, lint, types and 370 site pages.

### Person encounter saved-file browser fixture

PR #2004's Linux changed-browser Check passed the authoring, recorded-try and Library playback walkthrough in 16.576 seconds. Its saved-file walkthrough failed after 13.853 seconds because the part count remained zero instead of five. The aggregate Check failed solely because that browser job failed. This was not evidence of a failed route assertion or damaged person declaration.

The default `openApp` backend returns an empty object for unconfigured scene writes and reads. Portable import calls `save-scene` before opening the saved record through `scene`. The walkthrough configured neither response, so it could not open the imported tab. It now installs the existing `supportSceneStorage` helper before dropping the file. That helper retains complete posted records by scene ID and returns them to subsequent reads. Production file decoding, saving, tab opening and the original person field assertions remain in the exercised path. No deadline, retry, quarantine or assertion changed. The browser rerun belongs to CI.

### Person encounter review corrections

Review found that person schedules used absolute engine time while ordinary Try It only respawns the robot. A late first try or a second try could therefore begin with a person already past the crossing. `LiveCase` now restarts only the person schedules at its current boundary. The integration regression advances the same engine for eight seconds before each of two live starts, checks the initial pose and delayed movement, then checks the schedule after engine reset.

Normal tries previously checked source validity before the asynchronous save but used the unguarded single-record store callback afterward. They now share the existing guarded batch store with branches. `useStoredTries.test.ts` suspends that write and checks both unchanged-source retention and edited-source deletion through the normal callback. No timeout, retry, skip or assertion was weakened.

The route coordinates now use equal grid columns and numeric form fields can shrink at the right panel's minimum width. Person and waypoint Delete buttons use the required danger tone. The browser declarations measure label, draft-value and suffix separation at 290 px using boundary values, check disabled editing while recording, activate Add Waypoint with the keyboard and exercise Cancel and Delete for both deletion dialogs. Browser execution remains with CI. The screen's Try actions precede World and the simulation controls sit above the scrolling content.

The authoring controls omit the implementation-only proxy caption. The help article retains the collision-model and physical-safety limits. The changelog describes settings without setup steps. The help task now has ten steps, with each existing screenshot immediately after its corresponding state and optional body and pause fields outside the main sequence.

Source-edit warnings in the existing help articles now name simulated tries. Real mat recordings use their existing storage path and do not acquire the normal simulation evidence guard.

The review's changed-file check passed formatting, lint, documentation, TypeScript, all 377 site pages and 2251 tests across 284 passing files in 163.55 seconds with two local workers. One existing test and its file remained skipped. The command, selected files and full output are in `scratch/review-2004-check.log`. The first focused run passed the 43 timing and store tests but reported a type error from a test-only `Promise.withResolvers` call against the ES2023 target. The test now uses an ordinary deferred promise and the complete changed-file run passed types. An intermediate broad command stopped before tests after reporting the unformatted deferred-promise edit. No assertion, deadline or retry changed.

Preflight's copy checks pass. Its eight unchanged-article reminders match the disposition table above. The review reread all eight against their named code paths. Drive and Pose without a Case do not render World, training and publishing retain their existing actions, Study retains its palette command, and ordinary assemblies still use hull preparation. These articles retain valid steps, labels and pictured controls. The structural reminders remain without adding content solely to clear them. Browser execution and the new measured layout assertions remain with CI.

The final caption and help-wording selection passed formatting, lint, documentation, types, all 377 site pages and 13 related tests across seven files in `scratch/review-2004-final.log`. This checks the final caption removal and the simulated-try wording after the larger run. `git diff --check` also passed.

## Study purchasing feasibility

The sourcing integration matrix composes ten generated robot families at quantities one and twenty. Candidate composition, BOM construction and engineering are real. Case outcomes are controlled failures, so the matrix proves purchasing completeness remains separate from task success without duplicating the existing MuJoCo parity suite. A fixed-arm declaration also runs the full geometry grader and persists the requirements, evidence identity, evaluation time and results through autosave JSON and the portable scene encoder and decoder.

The workspace declarations use the production Study application helper, current purchasing bridge reads and the existing document-history functions. They cover a complete candidate edit, Undo, Redo, evidence edits, newly expired evidence, cancellation, source edits and scene changes during replay. The composition declaration uses real battery mesh bytes and controlled kernel output through the existing named-dimension compiler.

Two browser declarations in `e2e/studySourcing.e2e.test.ts` use command-palette entry and portable scene import. The first runs real candidate preparation and Checks, inspects late and on-time alternatives and opens the existing offer editor. The second imports a saved comparison after changing its selected offer, checks historical evidence and requires Apply refusal without a scene edit. Both declarations explicitly use zero retries and retain existing browser deadlines. They were authored for Linux, Windows and macOS CI and were not run locally.

The first Linux Check passed the late/on-time walkthrough in 23.373 seconds. Historical reopening failed in 14.995 seconds at the saved sourcing identity assertion, before opening Study or applying a design. The default harness returns an empty object for unstubbed scene save and load routes. The historical test now installs the existing `supportSceneStorage` helper before import, retaining the imported scene through both routes. A local portable-codec probe passed with the same generated fixture, establishing that its saved Study survives encoding and decoding. Browser execution of the corrected fixture remains assigned to CI. No assertion, deadline or retry changed.

A documentation-only capture drove the first entry path with the real app and supplier storage. It captured configuration, late results, on-time results and the offer editor using `captureArticle`, without visual judgment. The capture completed in 55.16 seconds including development-server startup and module transformation. Vitest then reported that two Vite servers exceeded its teardown deadline. The test and image validation passed. This is capture evidence, not a browser-suite pass or a production interaction benchmark. Source and log are retained in `scratch/study-article.test.ts` and `scratch/article-capture.log`.

The first broad changed-file selection passed 2,194 tests and failed two existing declarations at their 5,000 ms deadlines: `cases/slots.test.ts` handoff between two fixture arms and `gripperFingers/lifecycle.test.ts` mounting and native reopening. The log is `scratch/check-sourcing.log`. These failures occurred outside the new sourcing declarations. No timeout, retry, quarantine or acceptance assertion was changed. Focused sourcing results and the final changed-file result are recorded in the task handoff.

The later 42-file changed check passed formatting, lint, documentation, all 370 site pages and TypeScript, then failed its related-test phase. It reported 2,178 passing tests, 40 failing tests and two skipped tests across 236 files. One failure exposed that the arm fixture only warned about torque. Its full-grader declaration now carries an explicit 5,000 g hand payload and retains the failure assertion. The other 39 reported failures were existing 5,000 ms test or 10,000 ms hook deadlines in Cases, gripper generation, simulation, map-world runs and catalog geometry. No attribution beyond those failed stages is established. The full log is `scratch/check-final.log`.

A focused five-file acceptance check subsequently passed 37 tests, with its log in `scratch/check-acceptance.log`. Later source refinements retain unused offer books once and limit agent replies to source identity, time and requirements, while rows retain their selected evidence. Their final check logs are retained in the handoff.

Refreshing the documentation capture exposed a missing accessible date name after switching its field to grouped layout. The field now names that input explicitly. Two subsequent capture attempts stopped at `openApp`'s existing 30-second navigation deadline, before configuration or screenshot replacement. Their logs are `scratch/article-capture-final.log` and `scratch/article-capture-complete.log`. The earlier captured assets remain on disk. Those attempts left the grouped date input and populated offer editor without a current capture. No deadline or retry was added, and the browser acceptance declarations remain assigned to CI.

A subsequent 43-file check again passed formatting, lint, docs, site validation and TypeScript, then exceeded existing Case deadlines during its broad related selection. Its case-comparison declaration took 63.6 seconds before reporting failure, and captured-world declarations also exceeded their deadlines. That already-failing related selection was stopped to release its workers. `scratch/check-current.log` retains the partial results and `scratch/stopped-check.json` records the stopped owned process tree. That interrupted run provided no complete passing all-file check.


### Resumed verification and documentation captures

The resumed default 43-file selection passed formatting, lint, docs, all 370 site pages and TypeScript. Its related selection completed in 260.19 seconds with 2,089 passing tests, 97 failing tests and 35 skipped tests across 236 files. The report recorded 236 isolated workers and about 833 ms startup per worker. Most reported failures were existing deadlines in Cases, physical fixtures, native regeneration and simulation. Full output is retained in `scratch/check-resumed.log`.

The next local invocation keeps the same `check:changed` command and selected files, with the official Vitest `--maxWorkers=1` flag supplied by an ignored launcher. `scratch/local-check-workers.mjs` appends only that resource setting when the checker starts Vitest. It leaves test selection, assertions, isolation, deadlines and retries unchanged. This local resource setting adds no repository or CI policy. The reason for using it is the completed 260.19-second parallel observation above, following earlier recorded deadline failures. That invocation passed formatting, lint, documentation, all 370 site pages, TypeScript and 2,220 tests, with one existing skipped test across 236 files. Its related phase took 328.88 seconds. The log is `scratch/check-resumed-single-worker.log`. This establishes a passing local observation at the checked inputs, without a measured failure rate or an attributed cause for the earlier deadlines.

The documentation capture now serves only the app with its own Vite cache. `openApp` and `captureArticle` retain their existing readiness and navigation deadlines. Request instrumentation records pending and failed requests if navigation refuses, without modifying responses or app state. The capture completed in 54.06 seconds and produced configuration, late and on-time results, populated offers, the changelog cover and a historical-refusal state after importing the saved comparison. The offer capture waits for Edit Match, and the historical capture waits for the existing rerun toast. Source and log are `scratch/study-article.test.ts` and `scratch/article-capture-isolated.log`. This is documentation capture evidence rather than local browser acceptance. Setup and host load were not isolated, so the earlier navigation failures have no attributed cause.

The final editor-plan follow-up passed formatting, lint, all 370 site pages, TypeScript and 17 related tests across nine files. Its log is `scratch/check-editor-plan.log`. A further ordinary-mode acceptance case verifies that a real agent request omitting sourcing overrides an earlier sourced comparison, while an ordinary panel Run retains its configured requirements. The implementation distinguishes an explicit request field from the panel's default request, with no new tool parameter or product copy.

The final capture preparation compiles only the actual pending browser source URLs from the recorded navigation trace, preserving each query string. It prepared 284 modules in 8.296 seconds. The capture then completed in 36.98 seconds, including the populated editor's saved plan and historical refusal. Logs are `scratch/article-navigation.json`, `scratch/article-transform-preparation.json` and `scratch/article-capture-bounded.log`. No browser deadline, retry or boot-overlay behavior changed. The successful capture retains the existing Vite teardown warning. This capture preparation remains ignored session code, with no change to the shared browser harness.

### Purchasing screen review

Review found that Quantity inherited NumberInput's default mm suffix, optional purchasing setup preceded the design choices, and unbroken source references had no wrapping boundary. Destination's ordinary field grid also left its native text input's intrinsic width competing with the label at the minimum panel width. The controls now use a unitless count and full-width destination and date fields after the choices. Selected evidence wraps within its grid cell.

SupplierOfferSheet uses a React portal, so its clicks still reached StudyResultRow's selection handler. In the multiple-row comparison, clicking the editor's Destination field reduced the selection to one row and removed the comparison section hosting the dialog. Enter on the Supplier Offers button also reached row selection before its click could open the editor. Row selection now ignores button and dialog clicks and accepts Enter only from the row itself. A sheet boundary keeps editor render failures recoverable without replacing Simulate.

`studySourcingLayout.ts` extends the existing late/on-time browser declaration with measured configuration and evidence text bounds at the 290 px minimum panel width, the maximum quantity, incomplete requirements, ordinary mode with purchasing disabled, and keyboard toggling. It opens the offer editor with Enter from a multiple-row comparison, edits Destination, enters a quote and cancels while asserting that both compared designs remain selected. It reuses the existing panel and text-bound helpers without changing deadlines, retries or acceptance assertions. Browser execution remains assigned to CI. The help article removes a repeated definition, and the changelog describes editor behavior without setup instructions.

The ten-file review check passed formatting, ESLint, documentation, site validation across 377 pages, TypeScript and all thirteen related tests across seven files. Its log is `scratch/review-2005-check.log`. This verifies the edited sources and browser declarations statically. It does not establish browser interaction or layout results.

### Teaching and person-encounter merge

The merged scoring path keeps identified teaching recordings and their saved scene context alongside normal-try source validation. `useTryEvidence.test.ts` checks both finalization contracts across an asynchronous boundary. Normal validity follows later source edits. Teaching validity is captured before teardown, and an already stale teaching source remains refused. `useStoredTries.test.ts` retains both source-edit removal during asynchronous batch storage and original-scene storage without replacement-scene mutation. These unit tests do not execute scene retirement through a browser. Existing teaching retirement captures remain historical evidence, and browser verification belongs to CI.

The nine-file merge check passed formatting, ESLint, documentation, all 381 site pages and TypeScript. Its related selection passed 2,436 tests across 316 files, with 11 skipped tests. `src/cases/personCamera.test.ts` failed in its existing `beforeAll` at line 22 after the 15,000 ms setup deadline, before its camera assertions ran. The related phase reported 120.74 seconds across 318 selected files. The full log is `scratch/rebase-check.log`. No deadline, retry or quarantine was changed, and no repeat of that broad selection was run. The storage and finalization unit tests passed. This local run does not establish passing rendered person-camera coverage.

### Policy correction review

The review found that simulator shutdown requested identified finalization through the stop listener, then immediately resolved that request to null through recording cancellation. The worker’s later final recording no longer reached the scoring promise. `useRecordingLink.test.ts` reproduces this ordering with an identified and an ordinary pending request. Its baseline failed the identified recording identity assertion, with the ordinary request correctly cancelled. Shutdown now preserves identified waiters, while worker failure resolves every waiter and clears cached completions. The regression also checks that an error does not reuse cached results. Baseline evidence is `scratch/review-2009-recording-red.log`.

The two teaching browser declarations now resize both sidebars to their supported minimum widths. They measure actual text bounds and overlap in the complete Try section, the ownership view and the dataset pane, and activate teaching, handoffs and training from the keyboard. They retain the continuous recording and frozen request assertions. No browser execution, preview or visual judgment was performed in review. Browser execution remains with CI.

The eleven-file review check passed formatting, lint, documentation, all 383 site pages and TypeScript. Its related selection passed 21 tests across 10 files in 827 ms, including all three recording-link declarations. The full log is `scratch/review-2009-check.log`. This establishes static validity of the browser declarations, not their execution or measured browser layout results. The help task now has ten steps, with optional timeline inspection linked separately, and the changelog describes behavior without instructions.

### Teaching ownership interval bounds

PR #2009’s Linux changed-browser run passed the continuous try’s two operator intervals, three policy intervals and source identity assertions. Its subsequent readability assertion failed at `e2e/teaching.e2e.test.ts:48`, reporting timestamps, separators and Correction labels outside their containing bounds. The frozen dataset and warm-start request walkthrough passed in 14.329 seconds. The aggregate Check failed solely because the changed-browser job failed.

`TryOwnership` now lets each interval wrap its label and time range within its containing width. The time range keeps its intrinsic width and stays on one line instead of shrinking inside a flex row. The existing browser assertion remains unchanged, with no new wait, timeout, retry or quarantine. Browser confirmation belongs to CI. No local browser run or visual judgment was performed.

The four-file revision check passed formatting, ESLint, documentation, all 383 site pages, TypeScript and 13 related tests across seven files. Its log is `scratch/revise-2009-check.log`. Preflight reported no copy findings and retained the same 21 unchanged-help reminders covered by the existing article audit above. This layout change adds no action, label or workflow step to those articles.

### Rechecked teaching help reminders

The revision reread all 21 unchanged articles named by preflight against the current diff from `origin/main`. Their 13 changed covered source files retain the documented commands, ordinary Drive respawn, team recording, playback, Case construction, comparison, Study, vision training and emulated-robot paths. Teaching commands are additive. Optional teaching provenance does not replace Arena or independent Case judgment, and the ownership display is absent from the ordinary recordings used by the timeline articles. The steps and labels remain valid, so these articles stay unchanged.

All 65 unique images referenced by those 21 articles match current `origin/main` byte for byte. Their captions describe the retained ordinary workflows. This verifies image identity, not rendered appearance. No browser, screenshot capture or visual judgment was performed. The existing correction article covers the new states. `scratch/revise-2009-help-audit.json` records each article’s current hash, changed covered source hashes, disposition and image hashes against the recorded base commit. The earlier 69-image audit above included four additional articles and remains historical evidence. Preflight still emits the 21 structural reminders because unchanged, valid articles remain unchanged.

The follow-up audit checked each reminder against the current covered-source diff. All 21 articles remain unchanged for the reasons below. The 65 referenced images again match `origin/main` byte for byte. The hash manifest is `scratch/revise-2009-help-audit.json`. This establishes asset identity and source compatibility, without a new browser capture or visual judgment.

| Article under `site/content/help/` | Why the existing steps, labels and images still hold |
| --- | --- |
| `arena.md` | `SkillOrigin` gains optional teaching provenance. Arena variants, Case judgment and independent acceptance do not change. |
| `arrange-a-case-console.md` | New teaching commands join the command list. Add Panel, rename, delete, console layout and their shortcuts retain their implementations. |
| `branch-a-simulated-try.md` | The timeline adds ownership only for teaching recordings. The article starts with Try Reference, whose checkpoints, branch controls and export remain unchanged. |
| `compare-saved-tries.md` | Dataset training counts now include selected corrections. Compare Tries, alignment and saved signal comparison retain their paths. |
| `compare-two-robots-on-a-case.md` | Case commands gain teaching entries. Compare With and the two-scene comparison path retain their behavior. |
| `drive-a-robot-in-the-simulation.md` | Only teaching passes the new in-place option. Ordinary Drive still selects its controller and respawns, with the same keys and fall checks. |
| `get-a-robot-ready-to-build.md` | CaseSections adds optional teaching controls. Build verdicts, Case Checks navigation and seeded results are unchanged. |
| `make-a-case.md` | Case creation, rename, delete and comparison commands are unchanged. Teaching entries do not replace them. |
| `play-a-try-through-its-console.md` | TryOwnership returns nothing for the ordinary Try It recordings shown. Console playback, timeline keys, speed and loop controls remain unchanged. |
| `put-two-robots-in-one-case.md` | Normal Try It retains team staging and records both arms. The new teaching startup is a separate explicit path. |
| `retrain-an-edited-robot.md` | The runtime change wraps Case-try learning. Local Stand source mapping, Train, Recheck and Arena retention are unchanged. |
| `run-a-case.md` | Teaching commands also stay in Run Case. The listed commands still do, and console entry, Try It, Stop Try and Done retain their paths. |
| `run-a-trained-skill-on-the-emulated-robot.md` | Worker changes add teaching replies and preserve recordings during disposal. Existing skill Try, policy selection and intent mirroring remain unchanged. |
| `scrub-a-try-on-the-timeline.md` | The added ownership display is absent from the article's ordinary Try It recordings. Joint plots, keys, loop and playback actions remain unchanged. |
| `share-a-robot-as-a-link.md` | Teaching commands are additive. Share Robot, account handling, submission and browser publication are unchanged. |
| `study-design-options.md` | Teaching commands do not alter Study, its choices, measured results or Apply. |
| `train-a-vision-model.md` | The image-dataset branch still uses vision availability and busy state. Correction sample counts affect policy training, not the illustrated vision controls. |
| `troubleshoot-app-simulation-stops.md` | Simulation stop and worker error handling remain available. Policy-state extraction retains the missing-joint refusal, and tendon controller checks remain in force. |
| `troubleshoot-drive.md` | The in-place option defaults to false. Drive availability, fall checks, keyboard focus, camera and microphone recovery are unchanged. |
| `try-a-case-on-your-real-robot.md` | Teaching controls are added beside the existing controls. Mat export, Try on Real Robot, tracking and Real results retain their paths. |
| `try-a-case.md` | Normal Try It still records manual drive and finishes through ordinary scoring. Teaching is explicitly requested, and its optional button does not replace the documented controls. |



### Teaching finalization before passive cleanup

A further review reproduced direct workspace unmount invalidating teaching evidence before retirement requested final scoring. `useTryEvidence` registers its passive cleanup before `useFinishTry`. When both cleanups ran in that order, the original source was marked stale before `tryEvidenceAtFinish` captured validity, so the asynchronous scoring path refused the recording. The regression in `useTryCompletion.test.ts` failed its expected retained validity with `false` instead of `true`. Evidence is `scratch/review-2009-teardown-red.log`. This is a hook-lifecycle reproduction, not a browser observation.

Retirement now starts finalization in layout cleanup, before passive evidence invalidation and simulator disposal. The same regression checks that a source edited before teardown remains refused. Identified completion still ignores another session and detaches its listener during retirement. No wait, retry, timeout, browser assertion or product copy changed. Browser execution remains with CI.

The four-file changed check passed formatting, ESLint, documentation, all 383 site pages, TypeScript and ten tests across five related files. Its log is `scratch/review-2009-teardown-check.log`. These results establish the hook ordering regression and static validity, without browser execution.

### Correction selection boundary review

The review reproduced overlapping correction selections when a short policy interval separates two operator intervals inside the same 20 ms recording frames. The baseline returned [5, 7) and [6, 9), so extracting both ranges repeated operator targets. `correctionSnapshot.test.ts` failed its expected single [5, 9) selection. Evidence is `scratch/review-2009-overlap-red.log`.

Correction range construction now merges overlapping rounded intervals before dataset selection. Extraction still filters by the saved operator boundary channel, preserving policy actions as context. A second regression retains a one-frame correction with a recorded operator target. The ordinary demonstration minimum stays unchanged. The simulation guide now describes the shipped full-width ownership rows. Existing browser declarations retain their keyboard and measured text-bound checks for the complete Try section, Library ownership and dataset controls. No browser execution or visual judgment was performed in this review.

The six-file boundary check passed formatting, ESLint, documentation, all 383 site pages, TypeScript and 756 related tests across 148 passing files. One existing file and test were skipped by the current policy. Vitest reported 37.77 seconds. Evidence is `scratch/review-2009-boundaries-check.log`.

The containing-screen trace also found that ownership rows were outside the timeline’s existing plot scroller. A long handoff history could therefore grow the bottom-anchored panel above the canvas. The interval list now scrolls within 20% of the window height, keeps each row at its content height and accepts keyboard focus. Timeline shortcuts yield native scrolling keys while that list has focus, so End scrolls instead of seeking playback. The existing browser walkthrough reopens a controlled 40-interval version of its saved recording at a 720 px window height, retains the measured text-bound assertion and checks canvas containment and End-key access to the last interval. The fixture changes only ownership arrays and matching interval metadata. It does not claim 40 interactive handoffs were collected. Browser execution remains with CI.

The final seven-file UI check passed formatting, ESLint, documentation, all 383 site pages, TypeScript and 19 related tests across eight files in 614 ms. Evidence is `scratch/review-2009-final-check.log`. The browser declaration also asserts that End leaves the playback frame unchanged. These are static and unit results, without a local browser execution.
## Portable CLI evaluation

`tools/cli/evaluation.test.mjs` creates ordinary baseline and 30%-motor rover scenes. It uses production freeze and run functions in process and invokes the actual
inspect command with ordered seeds 7 and 3. Both passing baseline trials become candidate failures, with
exit 1 and matching JSON/HTML identities. Ordinary archive decoding checks the saved seed, source revision and model.
Independent production `runCase` execution reproduces the weak-rover outcome, margin and failure.

`evaluationVariants.test.mjs` covers unchanged controls, altered chassis geometry, a changed retained policy,
randomized conditions, missing geometry, corrupt bytes, mismatched engines, rejected run-time seed overrides and
eight-recording retention across sixteen paired trials. `evaluationFiles.test.mjs` covers changed Case contracts,
duplicate and out-of-range seeds, rounded physics budgets, declaration identity, unsafe paths, symbolic links,
missing/corrupt files, HTML escaping and forged completion without complete ordered pair coverage.

`evaluationInterruption.test.mjs` freezes its package in process and observes the initial incomplete report from an actual running CLI child. One
case creates its stop file. Another terminates the process before completion. Both require incomplete output rather
than a complete passing report. Production checkpoint coverage separately verifies engine disposal after cancellation.

`evaluationReplay.test.ts` retains exact source scene, model, realized Case, trace, efforts and failure frames through
ordinary binary bytes. Re-encoding must reproduce those bytes exactly. Changed identity and executable XML are refused.
`evaluationAssets.test.ts` refuses external, relative, file and executable data resources in GLBs before loading them.
It also checks the decompression bound before allocation. `workspace/evaluationScene.test.ts` verifies source restoration
from an altered working scene while preserving that working scene. Matching source inputs avoid another source tab.

`e2e/evaluation.e2e.test.ts` declares actual CLI generation followed by ordinary Import, Library and timeline controls.
It checks the stored revision, seed, evaluation identity and failed outcome. It then opens a new scene and reopens
the saved failure, requiring its source tab and timeline again. The declaration has no retries and uses existing
browser deadlines. Browser execution on Linux and Windows belongs to CI. A separate throwaway article capture drove
those same import and reopening states on macOS and captured the timeline and static report.

The first retained implementation lacked source restoration, policy/calibration support, common-world pinning,
interruption coverage and launch documentation. Those gaps now have implementation and focused coverage. Initial
continuation checks exposed React ref access during render, a missing declaration for the shared CLI fixture and
function/complexity limits. Event-only timeline helpers, a declaration file and extracted validation resolved them.
The first retention fixture ran only 0.2 simulated seconds, below its ordinary contract's 0.3-second hold requirement.
It now runs one second and retains all original outcome, completion, count and byte-bound assertions.

Copy accounting remains the existing accounting. The scanner reports no added or removed strings on its counted UI
surfaces. CLI help, report labels and new errors are separately inventoried in the answer. Shared `CompareRows` was
inspected, with no demonstrated repeated visible copy to remove. Existing accessible names and recovery text remain.
These results do not replace Checks or skill retention and establish no physical-transfer or statistical-confidence claim.
No quarantine, restoration condition, timeout, retry or repository gate changed.

The final 59-path `check:changed` selection passed formatting, lint, documentation, 377 site pages and types.
It passed 3,673 tests across 521 files, with one existing skipped file, in 188.63 seconds of test execution.
A subsequent correction strengthened cancellation to the second checkpoint, after physics had advanced, and validates
retained snapshots before archive publication. Its three-path selection passed all five tests across two files in
4.30 seconds, including fresh equal-workload resource measurements. Other production inputs from the broad selection remain unchanged.

The final delivery selection passed all 17 tests across three files in 6.74 seconds. It includes ordinary binary
recording round trips for every admitted generated workflow, actual CLI weak-rover regression, retained controller
and geometry changes, randomized reproduction, integrity refusal and bounded retention. Formatting, lint, types,
documentation and 377 site pages passed. The committed browser declaration and Linux/Windows execution remain in CI.

### Covering help articles

Preflight also names existing articles covering shared entry points. Their contents were checked against the final
implementation. The Cases concept and timeline article now distinguish ordinary tries from frozen evaluation inputs.
The new feature article supplies its own summary to the Library hub. Existing screenshots still show unchanged controls.

| Article | Disposition after checking its steps, labels and captures |
| --- | --- |
| `check-your-robot-in-ci.md` | The new `evaluation` dispatch leaves `check` and `export` handlers intact. The documented `--case`, `--json`, output fields and 0/1/2 exits remain accurate. No depicted control changes. |
| `compare-saved-tries.md` | `useTryTimeline` still delegates two-recording comparison to `useSavedTimeline`. Alignment, signals, source clocks and camera panels keep their existing controls and screenshot states. Evaluation source restoration applies to single-recording opening. |
| `connect-a-robot-computer.md` | `robot install` still dispatches before offline fetch replacement. SSH, package/scene, family, key and pairing arguments remain accepted. Installation, ladder and connection controls depicted in its screenshots are untouched. |
| `export-a-robot-package.md` | Export placement, availability, file layout, policy selection and MJCF/URDF behavior remain unchanged. `policyObservation` only adds the actual optional clock input to policy metadata, without changing either export screenshot state. |
| `open-a-try-from-any-scene.md` | Scope the missing-Case fallback to ordinary tries. Frozen evaluation playback uses its retained Case and source scene. Library controls and ordinary-try screenshots remain accurate. |
| `replay-a-failing-seed.md` | `seedReplay` retains its boolean default and existing callers retain seeded physics. The added options object is used by evaluations. Trail sampling, first-trip selection, keyboard controls, temporary recording and restored simulation remain accurate in both screenshots. |
| `robot-package-contents.md` | The `spec.json` row promises actual input names and sizes, not a fixed input list. The optional clock has two values and now appears in that list. File layout, joint map and policy exclusions remain accurate. This reference has no screenshots. |
| `try-a-case.md` | Desktop decoding moves to the archive worker, while evaluation-only encoding preserves ordinary save behavior. `useCases` forwards source restoration options without changing drive, reference, Results, deletion, dataset or Checks controls. All four pictured states remain accurate. |

The structural preflight reminders remain for unchanged covering articles. No unrelated article or screenshot was
edited solely to silence them.

The preflight follow-up reread all nine remaining articles against their covered diffs. The branch article's generic
imported-try requirement now says imported branch. Evaluation imports carry a source scene, while branch imports
still require the matching robot scene. Its branch steps, labels and four captures remain accurate. The eight other
articles retain the behaviors documented in the table above. No new screenshots or product strings are needed for
this wording correction.

### Review of portable evaluation delivery

Review found that evaluation timeline opening explicitly discarded its retained Case and trace. This hid authored
console panels, recorded probe signals and agent-readable contract evidence even though the archive kept them.
Opening now builds the inspection scene from the retained Case, model and trace without reach scaling. Both branch
availability and branch-source access refuse evaluation recordings independently of that inspection scene.

The source-scene test requires those retained objects to reach timeline preparation even when the active Case list
is empty. It also forges a correctly hashed snapshot with an absent component mesh and requires import to fail before
the persistence callback. Source scene decoding and component-reference checks now run in the archive worker during
import and persisted-source validation. Missing archive meshes cannot fall back to the current catalog.

The static report previously let its table overflow a narrow document. Its table now scrolls inside a focusable
region while input hashes wrap. `evaluationLayout.ts` extends the actual CLI import browser declaration with measured
report text bounds at 390 px, document containment and keyboard scrolling. It checks timeline canvas containment,
joint names, values, units and action text at a 1100 px studio width, plus keyboard frame stepping and the absence of
Branch Try. Browser execution remains assigned to CI, with no timeout, retry or assertion relaxation.

The 14-path review check passed formatting, lint, docs, 383 site pages and types on macOS arm64 with Node 26.13.0.
Its related selection passed 620 tests across 125 files and failed three declarations across two files in 39.17 seconds.
Both declarations in `tools/cli/evaluation.test.mjs` exceeded their unchanged five-second deadlines, at 5,049 and
5,005 ms. The hexapod row in `src/cases/evaluationMatrix.test.ts` exceeded the same deadline at 7,408 ms. The log
reports deadline errors without value assertion mismatches. Other worktrees were running checks concurrently,
but that observation does not establish the cause of these failures.

The isolated three-path check passed all 13 tests across the source-scene test, CLI workflow file and workflow matrix
in 3.70 seconds. It retained default worker selection, retries and quarantine configuration. Its assertions include
the new timeline Case/trace preservation and pre-persistence missing-mesh refusal. Logs are
`scratch/review-2012-check.log` and `scratch/review-2012-focused-check.log`. This focused pass establishes intermittent
execution, not repaired deadlines or a passing broader selection. The two test files remain review blockers until
their workload is made steady without weaker coverage, retries or increased deadlines.

### Revision of evaluation test costs

The CLI file now starts two children across its two declarations, down from five. Valid freeze preparation and
duplicate-seed refusal call the same production `freezeEvaluation` with Vitest-loaded repository modules. Execution
uses production `runEvaluation` with that loader. Inspect and mismatched-Case freeze remain actual CLI children.
The variant suite retains successful CLI freeze and run dispatch coverage. The interruption suite retains actual
run cancellation coverage. No outcome, seed ordering, archive, independent reproduction or report assertion was removed.

The hexapod matrix Case now asks for 100 mm of traversal in two seconds. Its prior generated default asked for
500 mm in fourteen seconds. Each of its three rollouts and the recorded-effort reconstruction now handles 100
frames instead of 700 at the unchanged 20 ms recording interval. All ten workflows retain their reproduction
and portable round-trip assertions. An explicit hexapod pass assertion keeps the smaller task meaningful. This
reduces fixture work, without changing the production timestep, contract evaluator, deadlines or retry policy.

The initial focused revision check passed 22 tests across six files in 5.22 seconds, before the final short-distance
hexapod pass assertion was added. That run established reproduction for the two-second fixture but it missed its
original 500 mm target. The final fixture uses the builder's supported 100 mm minimum and requires a pass.
The unchanged-head baseline attempt ended with exit 1 after starting related tests and provided no test summary.
Its incomplete output is `scratch/revise-baseline.log`, so it supplies no additional baseline timing claim.

The first broader revision selection passed 626 tests and failed the CLI workflow at its existing five-second
deadline in 26.41 seconds across 128 files. The hexapod passed its 100 mm task with margin
0.028123836188717773 and 100 recorded frames. Moving only freeze preparation in process had not removed enough
startup work. The final revision also runs production `runEvaluation` in process, while the other CLI integration
files retain direct run-command coverage. The first broader log is `scratch/revise-broad.log`.

The final 17-path changed-file selection passed formatting, lint, documentation, all 383 site pages and types.
It passed all 627 related tests across 128 files in 24.95 seconds, including both CLI declarations and all ten
workflow rows. The default five-second deadlines and retry configuration remain unchanged. The final log is
`scratch/revise-final-broad.log`. These local results establish the repaired related selection, not Linux or Windows
browser execution. No product code, controls or captures changed in this revision.

Preflight reports only the eight unchanged covering-article reminders listed above. The CLI check, export and robot
install paths, saved comparison, Library, ordinary seed replay and live Case actions retain their documented behavior.
This revision changes test execution boundaries and fixture size only, so those articles and captures remain valid.
Copy preflight reports no new finding.

### Covering-article preflight follow-up

A fresh read of all eight named articles against their covered source diffs found one overbroad statement in
`open-a-try-from-any-scene.md`. Its missing-Case fallback now explicitly applies to ordinary tries and imports.
`prepareOpening` constructs frozen evaluation inspection from the retained Case and trace, while `showTimeline`
restores its source scene before opening. The existing feature article supplies the evaluation-specific Library
hub summary. Its source-scene and timeline captures already show this behavior, so no new image is needed.

The other seven articles remain unchanged for the reasons in the disposition table. In particular, the extracted
`policyObservation` adds the optional two-value clock to `spec.json`, whose reference already describes observation
inputs and sizes without restricting their list. Neither robot-package article enumerates an obsolete fixed schema.
The evaluation CLI namespace leaves check, export and robot install behavior intact. Saved comparison stays on
`useSavedTimeline`, seed replay retains the boolean default randomization path, and ordinary Case recording retains
its existing persistence contract. No step, label or pictured control in those seven articles changed.

### Static report browser context correction

The pull request's Linux changed-browser job reached `evaluationReportLayout` after studio startup and actual CLI
failure generation. It failed at `page.context().newPage()` with `Please use browser.newContext()`. The declaration
failed after 25,398 ms. The aggregate Check failed solely because that browser job failed. This is a deterministic
Playwright ownership error: `openApp` uses `browser.newPage()`, whose automatically owned context permits one page.
It does not establish a rollout, import or timeline failure.

The report helper now creates an explicit context on the same browser, opens its report page there and closes the
context in `finally`, including when page creation or an assertion fails. It retains the 390 by 844 viewport,
readability, document containment, keyboard scrolling and recording-link assertions. The studio import, frozen
identity, timeline and cross-scene reopening assertions remain unchanged. No deadline, retry or quarantine changed.
Browser execution remains assigned to CI.

The context correction's three-file changed check passed formatting, lint, documentation and types. It selected no
unit tests. Preflight retained only the seven unchanged covering-article reminders already assessed above. A fresh
read confirms that the context correction changes none of their commands, steps, labels or recorded states.

### Oversized failure reconstruction bound

Review found that the eight-failure reconstruction bound counted only successfully saved archives. Failures rejected
by the source snapshot or archive byte limits left that count unchanged, allowing subsequent failures to reconstruct
efforts beyond the documented 120,000-step bound. Retention now consumes one of eight attempts before reconstruction,
including when its snapshot or archive exceeds its byte limit. Paired trial execution and scoring continue normally.

`evaluationRetention.test.mjs` drives production retention with ten failed trials for each of those two limits. Before
the fix, both declarations reported ten replay calls against an expectation of eight. They use controlled oversized
payloads at the encoding boundary, without additional physics or CLI startup. Existing CLI workflow and matrix tests
retain production physics, successful archive retention and portable recording coverage. Failure evidence is in
`scratch/review-2012-retention-before.log`. Browser report and timeline assertions remain assigned to CI.

The four-file review selection passed formatting, lint, docs and all four related tests across two files.
The final check log is `scratch/review-2012-check.log`. No product strings, timeouts, retries or browser assertions
changed.

## Nightly platform exclusions on 21 November

Check 44878070469 reached different stages on Linux and Windows in the newly added continuation story. Linux recorded its source and opened the timeline, then measured a control ending at x=788 beyond the root's right edge at 766.5. The slider's inline grid had fixed label columns and a native track but could shrink to 200px. Its stacked presentation separates labels from the full-width track, but the pull request Check subsequently reproduced the same x=788 control edge against the x=766.5 root edge. Stacking alone did not resolve containment. The existing containment, text, track-width and overlap assertions remain unchanged. Browser verification of the candidate remains with CI.

Review extends the same browser declaration with keyboard scrubbing to the first and last frames at 1240 × 720. Geometry checks now require both track edges to align with the slider container and measure pairwise text separation. Tooltip wrappers retain their original text-containment checks, while only their text-bearing children participate in pairwise overlap checks. Earlier Classroom coverage paragraphs now reflect the separate Windows student-reload exclusion instead of claiming that path remains active. Browser execution remains with CI.

Windows never reached that layout. Its source try clock did not reach 1.5 seconds in `endTryAt`. Only that declaration is quarantined on Windows through 28 November under existing recording owner [#1026](https://github.com/JamelHammoud/basecase/issues/1026). The other legacy-inspection and cancellation declarations and fast continuation capture, takeover and persistence coverage stay active. A Linux layout correction does not establish a Windows startup fix.

The purchasing Study story opened and ran alternatives on Windows, but its result predicate at lines 36-44 stayed false. Its historical purchasing declaration passed, and Linux passed both. Priority [#2015](https://github.com/JamelHammoud/basecase/issues/2015) owns source preparation, execution, grading and UI result installation separately. Only the late/on-time declaration is quarantined on Windows through 28 November. The other browser declaration and fast Study and purchasing pipelines remain active.

The student-attempt story edited the robot and invoked Submit, then its 30000 ms download promise expired before reload in both Windows attempts. Last full green 44792356422 passed it. This joins existing download owner [#1508](https://github.com/JamelHammoud/basecase/issues/1508), not the separate teacher-reload owner. Its Windows quarantine expires 28 November. Assignment, submission and scene persistence tests remain active, but do not replace combined browser export and reload.

`personCamera.test.ts` exhausted its 15000 ms beforeAll deadline on Windows before any of ten pixel assertions ran. MuJoCo loading, bundle, server, browser, worker readiness and shader initialization lack separate stage traces. Existing OffscreenCanvas owner [#1400](https://github.com/JamelHammoud/basecase/issues/1400) owns this path. Whole-file Windows quarantine through 28 November is required because setup precedes filtering. Linux and macOS retain rendered RGB, instance and depth assertions. Windows retains real person physics, sensing, persistence and geometry checks.

Each excluded path requires its own demonstrated correction and ten baseline and ten candidate equal-load observations on Windows with retries disabled and existing assertions and deadlines intact before restoration. No same-cause or flake-rate claim is made.

### Continuation containment revision

The pull request Check failed at the first minimum-window containment assertion in both attempts. The aggregate job failed solely because `E2E_CHANGED` was `failure`. Its other required jobs succeeded or were correctly skipped. No separate aggregate-check repair is needed.

Playback placed tooltip anchors directly in a wrapping flex row beside a growing slider. Those anchors were allowed to shrink even though the enclosed controls had fixed or minimum widths. Play now has a nonshrinking wrapper, and speed and Close share a nonshrinking flex group. The row can wrap these groups without relying on each tooltip anchor’s intrinsic minimum. The slider retains its 200px minimum and stacked track. This addresses the remaining flex-sizing boundary without clipping controls or weakening assertions. The failed log does not name the overflowing control, so the containment assertions now include each control’s accessible name or text.

The existing browser story retains control and text containment, pairwise overlap checks, track alignment, checkpoint selection, keyboard scrubbing to both ends and saved branch recovery. No test, assertion, deadline, retry or quarantine scope changes. Browser execution remains assigned to CI. This is a candidate sizing correction, not a locally observed browser pass.

The revision’s five-file changed check passed formatting, lint, documentation, site copy across 381 pages, TypeScript and thirteen related tests across seven files on Node 26.13.1. The final log is `scratch/revise-check-final.log`. Preflight retains five unchanged-help reminders, reread against the timeline, gizmo attachment and tendon coverage changes. No workflow step, label or pictured state in those articles changed.

The five article reminders have these dispositions:

| Article | Why its existing instructions and images still apply |
| --- | --- |
| [Branch a simulated try](../../site/content/help/branch-a-simulated-try.md) | Checkpoint selection, Branch Try, manual driving, Stop Try and portable export retain their controls and behavior. Playback sizing does not change the retained checkpoint or saved-try states. |
| [Play a try through its console](../../site/content/help/play-a-try-through-its-console.md) | Console entry, plotted seeking, Space, speed, looping and Done retain their handlers. Playback controls wrap within the same timeline and the console states remain the same. |
| [Scrub a try on the timeline](../../site/content/help/scrub-a-try-on-the-timeline.md) | Joint lanes, failure markers, frame and second stepping, Home, End and loop gestures are unchanged. The stacked slider and nonshrinking control groups preserve those actions. |
| [Joints and kinematics](../../site/content/help/joints-and-kinematics.md) | The covered guide adds a platform-specific tendon browser coverage exclusion. Joint fields, posing, IK, imports and the linked tendon behavior do not change. |
| [Snap parts together by their mounting holes](../../site/content/help/snap-parts-together-by-their-mounting-holes.md) | The gizmo change watches attachment removal and detaches controls from removed objects. Port compatibility, snap distance, dragging, mate following, modifier handling and Undo are unchanged. |

These reminders ask for source comparison rather than mandatory article edits. The existing captions describe retained feature states rather than exact slider label placement. No article or capture is replaced solely to clear a structural reminder.

### Case console handoff during timeline opening

The next pull request Check reproduced the same containment failure twice and named Play: its right edge was 788 against the timeline's 766.5. The aggregate job again failed only because the changed-browser job failed. The earlier stacked slider and nonshrinking wrappers did not resolve this failure.

Source inspection found a separate allocation boundary. Console cards mount at their declared widths immediately, while the studio sidebar and Inspector previously took 240 ms to collapse. At 1240 px, the 288 px sidebar, 328 px Inspector and default 400 px plus 328 px console cards exceed the available row width before gaps. The canvas permits zero width. Its padded timeline can then overflow before the studio panels finish collapsing. This explains why changing playback's internal flex sizing did not remove the opening hazard. The log does not include frame-by-frame panel measurements.

The inert sidebar and hidden Inspector now collapse without a width transition when console cards appear. Ordinary sidebar toggles retain their animation. The existing continuation story sets the minimum viewport before opening playback and checks immediately after the timeline appears. Geometry checks additionally require inert studio panels to occupy zero width and the timeline to fit inside its canvas. Control containment, text bounds, overlap, track alignment, keyboard scrubbing, checkpoint branching and saved recovery assertions remain intact. No sleep, poll, retry, timeout or quarantine was added. Browser execution remains with CI.

This fixes the panel handoff without changing console entry actions. The existing branch, playback and timeline help instructions and screenshots remain accurate, as do the previously recorded joints and snapping article dispositions. This refinement needs no new help steps or changelog entry.

Preflight also flags three articles through the panel files. [Build a Case app with the agent](../../site/content/help/build-a-case-app-with-the-agent.md) retains the Agent tab during a Case, its console controls, Undo and Done. The right panel's existing Agent visibility condition is unchanged. [Save a model to the Library](../../site/content/help/save-a-model-to-the-library.md) retains the Library rail entry, New Model menu, save and insertion actions, search and confirmation behavior. [The Basecase window](../../site/content/help/the-basecase-window.md) retains all tabs, toggles, resize handles and ordinary panel animations. None describes the Case-entry collapse duration, so their steps and pictured states require no replacement. Together with the earlier five dispositions, all eight preflight reminders have been checked against their source articles.

The seven-file changed check passed on Node 26.13.0, including formatting, lint, docs, 383 site-copy pages, types and 13 related tests across seven files. Its log is `scratch/revise-check.log`. Local browser execution was not run. CI must establish the handoff and continuation story result on the candidate.


## Nightly evaluation and camera repair on 21 November

[Check 44885120824](https://github.com/JamelHammoud/basecase/actions/runs/44885120824) tested
`49bc213c8ddd9462ea323dacd07a1378b94783f5`. Last full green was
[44792356422](https://github.com/JamelHammoud/basecase/actions/runs/44792356422) at
`943616a63a697fd81f0f162e454ccb594dfbf877`. This repair starts at `85af70d91`, which already includes #2023.
The log names six failed declarations or suites across its two jobs, including the Linux camera hook omitted from
the short job summary.

| Failure | Classification and disposition |
| --- | --- |
| Windows browser inventory audit | Existing parser regression, already fixed by #2023. A regular expression's `.test()` helper in `worldImport.e2e.test.ts` had entered the test inventory. The identifier-root guard and its regression test remain unchanged. The exact committed-inventory audit is checked on current main. |
| Windows short-cylinder-v gripper pipeline | Unresolved platform-specific simulation result with margin -0.5 and no named failed labels. #2023 already quarantines this exact declaration on Windows and Linux through 28 November under #2014. The other 19 matrix rows remain active. This repair neither changes geometry nor restores that path. |
| Windows retained-controller variant | Workload regression introduced by #2012. Its declaration started fresh CLI processes for both freeze and run within a five-second budget. Production freeze and run now execute in process with the same fixtures, controller, Case, engine, seed and pass-loss assertions. |
| Windows changed-geometry variant | The same #2012 two-process workload pattern, with independent common-world and geometric-regression assertions preserved. Other variant preparations and executions use the same shared production loader. |
| Linux evaluation resources | Workload regression introduced by #2012. Freeze and run plus four sequential ordinary CLI checks launched six fresh Node processes within five seconds. The replacement directly exercises production freeze, run and ordinary scene checks. It preserves both seeds, baseline and candidate margins, preparation reuse and resource bounds without a CI wall-clock benchmark. |
| Linux person camera setup | Unresolved setup deadline in the #2004 rendered-person fixture. `beforeAll` exceeded 15000 ms before any of its ten pixel assertions ran. The log does not distinguish MuJoCo loading, bundling, server startup, browser launch, worker readiness or shader initialization. This is not evidence of a physics or pixel assertion regression. |

There is no single clean feature revert covering these different commits and the fixes already landed in #2023.
The evaluation repair fixes forward without removing the comparison feature. The first local implementation removed
freeze startup but retained one CLI run per affected declaration. That selection still exceeded 5000 ms in the
resource declaration and the retained-controller variant. The other 138 assertions passed across the 19 selected
files. The complete log is `scratch/repair-initial-check.log`. This is one diagnostic observation, not a flake-rate
measurement. Removing only freeze startup was insufficient on this shared host.

The final resource declaration compares each ordinary nominal scene result with both frozen seeds. It checks exactly
two geometry preparations during freeze and no further preparations during run. Run now snapshots the preparation
counter at entry, so a same-process freeze cannot be misreported as execution preparation. The existing retained
archive, report integrity, ordered seed, changed-controller, geometry and interruption coverage remains active.
The sixteen-pair bounded-retention variant retains one actual successful CLI freeze. Inspect, CLI Case mismatch,
runtime-seed refusal and actual run interruption retain subprocess boundaries. This does not establish a CLI startup
speedup, equal-process RSS comparison or CI wall-clock speed ratio. The former resource test's scratch timing output
is no longer produced by the unit suite.

The camera file joins its existing open priority owner [#1400](https://github.com/JamelHammoud/basecase/issues/1400)
on Linux only, through 28 November 2026. That issue already has `loop:fix`, `loop:next` and `loop:priority`.
The separate Windows entry stays intact. Whole-file quarantine is necessary because the hook precedes declaration
filtering. macOS retains all ten rendered RGB, instance and depth occlusion assertions. Linux and Windows retain
person physics, sensing, persistence and camera-geometry checks, which do not replace the excluded pixel path.
Restore Linux only after stage tracing, a demonstrated correction and ten baseline and ten candidate observations
at equal Linux load with retries disabled and existing assertions and deadlines intact. This repair does not measure
that rate or infer a shared Linux and Windows cause. No assertion, timeout, retry or browser harness contract changes.


Final code validation on the shared macOS host with Node 26.13.0 passed `npm run check:changed` for all six code
and quarantine paths. It passed 142 tests across 20 related files in 12.32 seconds. The independent current-inventory
check passed its one audit in 722 ms. Logs are `scratch/repair-code-check.log` and
`scratch/repair-inventory-check.log`. Documentation validation is recorded in `scratch/repair-doc-check.log`.
These focused local results do not establish a new Linux or Windows full-suite verdict. CI owns that verification.
The pinned project version is Node 26.13.1, so these local observations also do not replace execution on the pinned
runtime. No browser test or visual change is part of this repair.


Preflight names only the unchanged [Compare robot revisions](../../site/content/help/compare-robot-revisions.md)
article because it covers `evaluationRun.mjs`. Its export, freeze, run, report, Import, Library and timeline steps,
flags, exit meanings, limits, cancellation and copied-folder instructions remain accurate. The preparation-counter
correction changes a JSON metric for repeated in-process use, not the article's commands or pictured report and
timeline states. No help text or capture needs replacement. The retained structural reminder is in
`scratch/repair-preflight.json`.

## Remaining failures from Check 44885120824

The failed workload is `49bc213c8ddd9462ea323dacd07a1378b94783f5`, with last full green `943616a63a697fd81f0f162e454ccb594dfbf877` in Check 44792356422. This repair starts after #2023 and #2027. Their source corrections and platform exclusions already cover many failures in the older log. No single merge or environment change explains all eleven remaining jobs, so reverting one feature would not repair the run. Windows unit shard 1/2 and Ubuntu unit shard 2/2 remain assigned to the earlier repair.

| Job | Evidence and disposition |
| --- | --- |
| Windows browser 2 | Study's result predicate and workbench's applicable-evidence predicate failed. Existing Windows exclusions under #2015 and #2021 remain in place. No worker or scoring cause is inferred. |
| Ubuntu unit 1/2 | #2023 already fixes the inventory parser and excludes only the unresolved short-cylinder row under #2014. #2027 already removes redundant CLI startups from both evaluation variants. |
| Windows browser 6 | Existing #2013 exclusions cover Make without a new build for returns and allocation. The independent-context path instead stalls during studio startup before reservation. [Build evidence](node.md#additional-build-and-replay-boundaries-in-check-44885120824) keeps these stages separate. |
| Windows unit 2/2 | #2017 already excludes stationary-rover deadline exhaustion. #2027 fixes evaluation process-startup cost, and #2023 fixes Sharp filename-handle cleanup. The requirement-resource test now removes repeated benchmarking while preserving correctness at both fixture sizes. [Vision evidence](testing-vision-training.md#requirement-resource-correctness-workload) records the workload. |
| Windows browser 1 | The existing #2014 exclusion covers missing saved gripper evidence. Appearance reached reload with a stale scale after live and stored equality had passed. Its Windows declaration joins #2028. [Reload evidence](performance-viewport.md#windows-appearance-reload) records the separate writer and restoration gap. |
| Windows browser 4 | Historical replay reached its result and reopened after wiring edits, but did not expose historical status. Its existing #2016 exclusion remains, with this later invalidation boundary added to the owner. |
| Windows browser 5 | Photo import fails before photo selection, during build creation, and joins #2013. The existing #2019 exclusion covers Repair's 15000 ms callback. Tendons fail physical response or saved-try delivery in separate attempts and join #2020 on Windows. |
| Linux browser 3 | Continuation's x=788 control overflow versus the x=766.5 root is already addressed by #2023's console-entry panel collapse and playback wrapping corrections. Its containment, text, overlap and scrubbing assertions remain active. No new exclusion is added. |
| Linux browser 5 | Existing #2019 and #2020 exclusions cover the Repair callback and tendon physical-response failure. The retry's missing motor row does not supersede the first failure. |
| Linux browser 1 | The complete log names no failed declaration. The job was cancelled while buildRecords was running, about 52 seconds after that story's studio-ready message. This is accumulated job capacity evidence, not a proved buildRecords hang. #2023 already moves Linux from six to eight disjoint shards without raising a deadline. |
| Linux browser 4 | Scan Map's two failures are deterministic Import/Import World selector ambiguity, corrected in every matching helper. Current replay instead stalls clicking Build after scene-tab handoff and joins #2016 only on Linux. The regular run completes in 656.80 seconds with those three failures, then job cancellation interrupts teardown about eight seconds later. The existing eight-shard correction supplies capacity without a longer deadline. |

[World-import evidence](testing-worlds.md#exact-import-selection-after-import-world), [build evidence](node.md#additional-build-and-replay-boundaries-in-check-44885120824) and [tendon evidence](testing-simulate.md#windows-tendon-recording-in-check-44885120824) record current coverage and restoration requirements. Existing issue owners #2013, #2016 and #2020 retain their new platform and stage evidence. Their tasks use available CI capabilities and do not require interactive hosts or execution of unpublished diagnostic workloads. The new Appearance owner is #2028. Every added exclusion expires on 28 November 2026 and preserves the existing assertions, deadlines and retries. No local browser suite or flake-rate experiment runs in this repair. Candidate hosted completion remains unverified.

The focused changed-file check passed 134 tests across 17 related files in 11.48 seconds, plus formatting, lint, types, documentation, 383 site-copy pages and validation of all 164 active quarantine entries. The runtime was macOS arm64 Node 26.13.0, while hosted CI pins 26.13.1. The log is `scratch/repair-448851/check.log`. These local correctness results do not establish candidate Windows or Linux browser completion.

Preflight flags [Joints and kinematics](../../site/content/help/joints-and-kinematics.md) because it covers the changed joints guide. Its joint fields, import entry points, Pose and Simulate behavior, passive motion, IK refusal for ideal tendons and multi-robot selection remain unchanged. The guide edit records test coverage only, so no help step, label or pictured state becomes untrue. The article stays unchanged. Preflight output is `scratch/repair-448851/preflight.json`.

Both same-revision diagnostic tickets completed and verified their artifacts. [Windows Appearance 44886986248](https://github.com/JamelHammoud/basecase/actions/runs/44886986248) passed the exact declaration in 10,106.9 ms, confirming same-revision intermittency. [Linux Current replay 44887192974](https://github.com/JamelHammoud/basecase/actions/runs/44887192974) reproduced the invisible Build-tab action failure in 51,821.58622 ms. Both used one worker, one independent process, Node 26.13.1, quarantine off and retries disabled. They observe the failed published workload, not this candidate, and provide no flake-rate estimate. Subsystem notes retain environment, process and elapsed job costs. `scratch/task-handoff.json` retains both tickets and artifact paths.

The final quarantine-reason and coverage-documentation check passed 132 related tests across 16 files in 8.71 seconds, plus formatting, documentation and all 164 active quarantine entries. Its log is `scratch/repair-448851/final-check.log`. Code inputs remain those checked by the earlier 134-test run. Subsequent evidence-only edits receive a separate named documentation check.

## Checkpoint publication and Check 44887426902

The failed nightly ran `a1343c78bd20cb8b65188be40c16d428e5fd039a`. This repair starts on `7796ee5b90f5dfca2a6b0ae9cf43420a8fee84cd`, which already contains #2029's exact Import selectors and Windows Appearance, photo-import, tendon and Linux Current replay exclusions. No part of that earlier repair is reverted or duplicated. The last full green was run 44792356422 at `943616a63a697fd81f0f162e454ccb594dfbf877`. The failing paths entered through several subsequent feature merges, so the evidence does not identify one clean merge to revert for the entire incident.

The CLI interruption failure is a publication race introduced with evaluation support in `49bc213c8ddd9462ea323dacd07a1378b94783f5`. `saveReport` renamed `comparison.json` before `report.html`. The real child test kills the process when JSON appears, so it can retain valid incomplete JSON without HTML. The resource integration now intercepts every real JSON rename and synchronously runs the production inspector. Before the fix it reproduced ENOENT for `report.html` in 155 ms. HTML now renames first. The same test validates the initial incomplete report, both incomplete paired checkpoints and the final complete checkpoint, including matching HTML. This orders two per-file atomic renames, rather than promising a two-file transaction or surviving arbitrary interruption between every generation's writes.

The retention variant exhausted five seconds on Linux and Windows. It ran a complete CLI freeze child before the in-process 16-seed retention pipeline. It now uses the existing production freeze loader without a child. Both actual interruption declarations still exercise successful CLI freeze and run dispatch. The one-second Case, all 16 pairs, eight failure archives, complete status and 128 MiB bound remain unchanged. No timestep, assertion, timeout or retry changed.

| Failed job or path | Disposition and evidence |
| --- | --- |
| Windows unit shard 2, route fixture graph | Same-revision focused diagnostic 44889745027 passed in 2374.964 ms after the nightly's 5000 ms callback failure. Add only this Windows declaration to existing #2018. |
| Linux unit shard 2, stationary rover | Same-revision focused diagnostic 44889747894 passed in 4776.298395 ms after the nightly's 5000 ms callback failure. Add Linux to existing #2017. |
| Linux unit shard 2, Fleet repair references | The full log additionally names a 10000 ms beforeAll failure omitted from the supplied headline. Diagnostic 44889753590 reproduced that setup failure before any assertion. Add the whole Linux file to existing #1401. |
| Linux unit shard 2, scalar cover alpha | The nightly passed setup and twelve other renderer declarations, then hit 5000 ms in the scalar-alpha callback. Diagnostic 44889750784 instead hit 15000 ms in shared setup. Keep the stages separate under composition owner #2022 and exclude the whole Linux file because the hook precedes filtering. |
| Linux unit shard 2, forced CLI interruption | Fix the demonstrated JSON-before-HTML race and keep the real child assertion active. |
| Both unit shard 1 jobs, evaluation retention | Remove the redundant freeze child, retaining all original retention and completion assertions. |
| Linux browser shard 1, Appearance | Add the Linux save/reload declaration to existing #2028 for the scale-25 to scale-10 restoration failure. |
| Linux browser shard 1, frozen builds | Add the Linux declaration to #2013. Both builds reopened before the missing source Width field, unlike the Windows creation failure. |
| Windows browser shard 3, continuation | Add only scene-switch cancellation to existing source-recording owner #1026. Both failures precede branch creation. |
| Linux browser shards 2 and 6, data and map import | Already fixed by #2029's exact Import selection on this checkout. The strict-mode ambiguity named Import and Import World. |
| Linux browser shard 2, printing | Add Linux build-order dispatch to existing #1853. Retain the first Start Next failure separately from the retry's Settings navigation failure. |
| Windows browser shard 5, photos and tendons | Already excluded by #2029 under #2013 and #2020. Their earlier creation, physical response and retry row failures remain distinct. |
| Linux browser shard 5, Current replay | Already excluded by #2029 under #2016 for the invisible Build-tab action. |
| Aggregate check | `REQUIRED` contained a unit failure, and both browser aggregate results failed. Static and the required native/integration jobs passed. No independent check-gate defect is shown. |

The new platform exclusions expire on 28 November 2026. They preserve assertions and deadlines, run only in quarantine observations on the affected platforms, and require a demonstrated correction plus ten baseline and ten candidate equal-load observations there with retries disabled before restoration. The repair runs single focused observations, not a flake-rate experiment. Owning guides and subsystem notes record each remaining coverage gap. `scratch/failed-run.log`, diagnostic manifests, requests and results, and `scratch/task-handoff.json` retain the complete source references and durable tickets. No local browser suite or whole-suite check runs.

All eight focused diagnostics completed and their artifacts were collected in this repair context. Six artifacts verified their selected assertion. Fleet and composition are marked `verified: false` because their beforeAll failures selected zero assertions, and remain setup-failure evidence rather than assertion observations. Four passed the exact failing declaration at the failed workload revision: Windows route bundling and continuation, and Linux stationary motion and Appearance. Fleet reproduced its setup deadline. Composition failed earlier in shared setup. Frozen builds and printing failed at different reload and delivery boundaries. The collected manifests and each owning subsystem note retain those distinctions. Every selection used one independent process and one worker with retries disabled and quarantine off. No candidate revision was published or observed.

The initial synchronous checkpoint regression failed on the old publication order with ENOENT. After writing HTML first and removing the redundant retention freeze child, the focused CLI check passed all 12 tests across five related files in 3.87 seconds, including both real child interruption declarations. This is macOS correctness evidence, not a hosted flake-rate comparison. Logs are `scratch/report-publication-before.log` and `scratch/evaluation-verified.log`.

Final named-file validation passed formatting, lint, documentation, all 172 active quarantine entries and 142 tests across 20 related files in 8.57 seconds. Later evidence corrections and the existing help article's interruption sentence passed a five-file documentation and site-copy check, including all 383 pages. Preflight returned no findings. Logs are `scratch/repair-check.log`, `scratch/final-docs-check.log` and `scratch/preflight.json`. These checks do not replace candidate hosted or full-suite completion.


## Windows workbench evidence before persistence

[Check 44889841702](https://github.com/JamelHammoud/basecase/actions/runs/44889841702) at `7796ee5b90f5dfca2a6b0ae9cf43420a8fee84cd` failed `undoes an entered placement and reopens it through scene persistence` in Windows shard 2 on both attempts. Studio startup completed, the existing arm Case opened, Unit was entered and Rehearse was clicked. At line 79 the unchanged poll still found zero entered-placement outputs. Undo, Redo, the save predicate and reload were never reached. This does not establish a scene persistence defect. Preparation, model readiness, worker completion, stale-source guards and evidence installation remain unresolved stages, separate from the earlier result-applicability failure at line 56 in the other declaration.

Classify this as a Windows-only unresolved browser failure. Last full green was [44792356422](https://github.com/JamelHammoud/basecase/actions/runs/44792356422) at `943616a63a697fd81f0f162e454ccb594dfbf877`. Workbench support arrived after that green in `cb4fb201c`, but no single commit or environment change has been demonstrated to cause this outcome. Reverting the feature would remove supported behavior without establishing a correction. The same persistence story previously passed on retry in Check 44878070469. A focused observation, rather than a local browser run or rate experiment, selects the exact failed published workload with one Windows process, one worker, retries disabled and quarantine off. Ticket `8f6a0b2c-5eef-4392-a7ca-8746dcf27e8c` retains [run 44892325066](https://github.com/JamelHammoud/basecase/actions/runs/44892325066), its selection and collection under `scratch/diagnostics/`.

The persistence declaration joins existing workbench owner [#2021](https://github.com/JamelHammoud/basecase/issues/2021) only on Windows through 28 November 2026. Both workbench browser stories are now temporarily excluded there. Linux and macOS retain both. Windows retains fast transform, source-identity, unit-isolation, cancellation, history, portable scene-file, transport and real WASM rehearsal tests across ten generated tasks. Those tests do not replace ordinary Rehearse-to-Undo-to-reload browser coverage. Restore this path only after a demonstrated correction and ten baseline and ten candidate equal-load Windows observations with retries disabled and current assertions and deadlines intact. No cause shared with the earlier applicability failure is inferred.

## Nightly 45043548948 Windows interruption and teaching failures

Nightly [45043548948](https://github.com/JamelHammoud/basecase/actions/runs/45043548948) at `7ba2890a9` failed four groups. The Arena source lock, the retained body experiment walkthrough and the native, vision and Windows condition timeouts already have an open repair in #2053, so this repair leaves them alone.

`evaluationInterruption.test.mjs` timed out at its unchanged 5000 ms default on Windows in both declarations. The same pair took 3845 ms and 5613 ms across its two tests in run 45033521946 and one declaration timed out in run 44964826807, so the cost sits at the deadline and varies with load. Each declaration started two Node processes, one to freeze the package and one to run the evaluation. The freeze now calls `freezeEvaluation` in process with the same seeds and defaults, as `evaluationVariants.test.mjs` already does. The running child, its stop file and the forced termination stay real, and no deadline or assertion changed. No Windows observation was taken in this session, so the effect on the Windows rate is unmeasured.

Both `e2e/teaching.e2e.test.ts` declarations failed on Windows shard 2 at `correctTwice`, where Take Control stayed hidden for the unchanged 5000 ms poll after Try Policy was activated with Enter. The file passed on Windows in runs 45033521946 and 44964826807 and on Linux in all three, and the intervening commits touch no teaching code. The stalled stage is not established, so both are quarantined on Windows through 4 December 2026 under [#2060](https://github.com/JamelHammoud/basecase/issues/2060). Linux and macOS keep the browser walkthrough, and the teaching, task, worker, tries and Case unit tests stay active on Windows. Restoration needs stage timing, a fix that keeps every assertion and deadline, and ten baseline and ten candidate equal-load Windows observations with retries disabled.

## Case fault list on 22 November

`caseFaults.integration.test.ts` runs the generated matrix on production WASM MuJoCo with six seeds per row. Measured on the fixtures: the quadruped's Walk Without Falling passes 6 of 6 unbroken and 0 of 6 with a limp knee (`leg0_bend`) or a limp hip (`leg0_swing`), and the hexapod passes 6 of 6 with the same limp knee. The six-joint arm's Pick Up a Block passes 5 of 6 unbroken and with a weak `arm1`, and 0 of 6 with a stuck `arm5`. The rover reaches the flag 6 of 6 with a laggy left wheel and 0 of 6 with a limp one. Each scenario runs twice and compares seed, pass, margin and failure labels, and requires margins that differ from the unbroken run, so a fault the runner dropped would fail. The weak shoulder row only requires the unbroken pass count, since a fixture that passes 5 of 6 reads warn, not pass.

The control compares the full summary JSON, including every seed's path, for a Case with no fault, a Case that carries a list but passes none, and one that passes `fault: undefined`. The failing-seed test records seed 2 with a limp knee and requires the recording's `faults` to be `[{ joint: 'leg0_bend', kind: 'limp', at: 0 }]`, an empty list for the unbroken recording, identical qpos on a rerun, zero force on that joint in `seedReplay`'s efforts and the same list in `tryManifest`. The matrix takes about 15 seconds on a laptop. `e2e/caseFaults.e2e.test.ts` is the one browser story. It passed locally in 25 seconds against the Vite dev server, including Checks over 21 batches of seeds, the failing-seed replay and the scene reopen, and its later CI reopening failure is recorded below.

Not covered: a fault that starts mid-run, more than one fault in one run, and a Walk policy as the controller. Forge applies no Case fault, and nothing in training reads the list.

## Sourcing orchestration fixture clock

[Check 46035381829](https://github.com/JamelHammoud/basecase/actions/runs/46035381829) at `0879a160f8182db93dd9d80034145c8fdb8ba554` failed `studySourcingRun.test.ts` on Ubuntu and Windows unit shard 1/2. Both received false for the first candidate's `purchasingComplete` at line 65. The preceding same-revision run 46001412880 failed identically. Last green 45076902944 at `04c830ec7de8eabf859ad011c6e143466529daab` passed on both platforms on November 22.

This is a deterministic fixture expiry, independent of the three later feature merges. The test supplied the real current Date to capture and evaluate purchases, but `sourcingEvidence` retained fixed arrival dates of November 23 to 25. `arrivalIssues` correctly marks an arrival before the evaluation date stale. The unchanged test failed locally on macOS on November 27 with the same line-65 assertion. The test now mocks only Date at the existing `SOURCING_TIME` of November 20 and restores it afterward. Timers, production clocks, supplier staleness rules, assertions and cancellation remain intact. The focused named-file check verifies the real worker-handler fallback and purchasing pipeline. Local logs are `scratch/sourcing-unpinned.log` and `scratch/check-code.log` in the repair handoff.


## Case fault scene reopen race

[Full Check 46065444695](https://github.com/JamelHammoud/basecase/actions/runs/46065444695) failed the Case fault browser declaration twice on Linux at `34de3dac71e9f2f845a3c8f68f20699a947959f3`. Both attempts reached the final scene reopen after authoring the limp knee, completing the seeded fault checks and opening its failing seed. `openPlayTab` found the selected Cases tab, then the element detached and its existing 30-second click deadline expired. The declaration took 88.533 seconds across both attempts.

The declaration entered main in `0879a160f8182db93dd9d80034145c8fdb8ba554` (#2151). Last green full Check [45076902944](https://github.com/JamelHammoud/basecase/actions/runs/45076902944), at `04c830ec7de8eabf859ad011c6e143466529daab`, predates it. Linux shard 10 in [46035381829](https://github.com/JamelHammoud/basecase/actions/runs/46035381829) at `0879a160f8182db93dd9d80034145c8fdb8ba554` reports this declaration passing on its retry in 59.622 seconds. That establishes a failed and successful attempt on the same Linux revision, although the passing job does not retain the first attempt's error. Classification is an intermittent fixture synchronization failure, with the failing stage established by the newer full run. No Windows conclusion is inferred from these Linux observations.

`__studio.load` calls `seedLoader`, which schedules the document and sidebar state changes together. `resetDoc` writes `partsRef` synchronously, while `leaveSceneView` switches Cases to Parts when React commits. The test's part-count poll can therefore succeed before that commit, particularly when reloading the same robot. `openPlayTab` can read the old selected Play rail, skip clicking it and begin clicking Cases as the scene load removes that tab. The correction keeps the part-count assertion and waits for the rendered Parts rail to be selected before reopening Play. This observes the load's existing result without changing app scheduling, click deadlines or retries. All declaration, fault, seeded-check, replay, row-geometry and saved-fault assertions remain active. No quarantine is added.


[Hosted diagnostic 46066708209](https://github.com/JamelHammoud/basecase/actions/runs/46066708209), ticket `9ebb00a2-9c3c-4fce-a26d-155561a73e4c`, ran the unchanged `34de3dac71e9f2f845a3c8f68f20699a947959f3` declaration in three independent Linux x64 processes with one worker, retries disabled, quarantine off and browser tracing enabled. All three passed, in 37.363, 32.720 and 32.214 seconds of test time. The host had four CPUs, Node 26.13.1 and runner image `20261122.9.1`. Setup and measurement used 5.783 job minutes. The two full-run failures and these three passes establish intermittency on that exact Linux revision. Tracing and the focused workload differ from the full shard, so these observations do not measure a comparable failure rate or prove the candidate correction. The trace did not capture a failing attempt.

The candidate's named-file check passes formatting, lint, docs and TypeScript. Preflight reports no findings. Candidate browser execution remains assigned to publication CI, including the unchanged Windows coverage. Local evidence is retained under `scratch/diagnostics/9ebb00a2-9c3c-4fce-a26d-155561a73e4c/`, with the named-file output in `scratch/check-changed.log`. These scratch references belong to the repair handoff and are not clean-checkout test inputs.

## Windows comparison reopening on 27 November

[Check 46065444695](https://github.com/JamelHammoud/basecase/actions/runs/46065444695) ran `34de3dac71e9f2f845a3c8f68f20699a947959f3` on Windows x64, Node 26.13.1 and image `20261123.321.1`. `compares two ordinary MCAP imports, aligns events and reopens an unchanged original` passed both imports, independent values, camera pixels, spatial metadata, signal differences, event alignment and backward seeking. After Escape and clicking the original Library tile, it found zero comparison sources through the unchanged poll at line 137. This is an original-reopening boundary, not a failure of the earlier comparison or alignment assertions. Tile action delivery, recording reads, worker opening and publication are untraced in the failing run.

Focused [Windows diagnostic 46068067249](https://github.com/JamelHammoud/basecase/actions/runs/46068067249), ticket `b926cffb-22b1-447c-936c-2854539ce100`, passed the exact declaration at `34de3dac71e9f2f845a3c8f68f20699a947959f3` in 24,186.650 ms, with a 35,939 ms process. It used one worker, zero retries and quarantine disabled on Windows x64, Node 26.13.1 and image `20261123.321.1`. Its trace reached the reopened original and final 0.4 value with no console errors. Classification is intermittent Windows reopening at the same revision. It retains the ten-second Vite close warning despite an empty manifest cleanup array. No source cause or full-suite failure rate is established. The complete browser story and fast comparison-session, source identity, sampling, alignment and disposal tests stay active. No assertion, deadline, retry or exclusion changes.

## CLI rover evaluation workload on 27 November

[Check 46072081800](https://github.com/JamelHammoud/basecase/actions/runs/46072081800) at `ac73f640dde7515c7c7295dbbc57b76a6b6feafe` failed Windows unit shard 2 in `tools/cli/evaluation.test.mjs`, declaration `compares paired rover revisions, independently reproduces the failure and inspects it through the CLI`. Its unchanged 5000 ms callback deadline expired. The file took 7641 ms across its two declarations. The log does not identify which internal operation crossed the deadline. Earlier [evaluation deadline evidence](#revision-of-evaluation-test-costs) records the same compound workload's cost and previous removal of redundant CLI startups.

The shared fixture inherited the builder's eight-second, 900 mm reach. One comparison executes four complete rollouts for its two ordered seeds, reconstructs retained failure evidence, independently reruns the weaker robot and starts a real inspection child. The fixture now authors a four-second, 450 mm reach. This halves the declared simulation horizon for ordinary trials while retaining a passing baseline and failing weaker robot. The policy and geometry variants still produce regressions, and the independent fixed and randomized outcomes still match. The retention-specific one-second Case stays unchanged. All ten declarations across four suites, their assertions, seeds, five-second deadlines, real child processes and platform coverage remain active.

On macOS arm64 with Node 26.13.0, the original fixture's named-file check passed all ten tests in 2.03 seconds. A candidate check passed the same ten tests in 2.11 seconds. These single warm local observations establish preserved outcomes, not a wall-clock improvement or a Windows failure-rate change. The deterministic reduction is the authored rollout horizon. The earlier two-second candidate failed baseline/regression assertions and was discarded. Windows candidate execution belongs to publication CI. No quarantine is added or extended.

This repair addresses only the CLI workload. The same Check also failed Windows import-to-Sketch conversion, network servo checking, motion preview, saved person-Case reopening, Linux code-panel probes and the [packaged Windows converter memory probe](node.md#windows-converter-memory-probe-on-27-november). Repairs #2163 and #2164 already changed depth reconstruction, software camera warm-up and servo-layout capture. They do not establish resolution of the remaining paths. The newer full Check 46075290592 was progressing during this investigation, so rerunning the older failed Check or cancelling the newer run would duplicate or interrupt useful work.


## Windows workbench on Check 46084134521

[Check 46084134521](https://github.com/JamelHammoud/basecase/actions/runs/46084134521) at `cf5197af3938ae19fad1cf0c887185e00ef51d7d` failed both Windows attempts of each workbench declaration. Together they took 141,953 ms before the job was later cancelled. Their dated exclusions had expired before execution. The preceding run skipped both, so it establishes no passing result.

Two exact-revision Windows diagnostics used one worker, zero retries, quarantine off and browser tracing on Windows x64, Node 26.13.1, four CPUs and image `20261123.321.1`:

| Declaration | Diagnostic | Test duration | Observed failure |
| --- | --- | --- | --- |
| Ordinary entry and unreachable refusal | [46087159721](https://github.com/JamelHammoud/basecase/actions/runs/46087159721), ticket `ca597af7-ccd3-4477-b9ce-9c739f86e22e` | 35,721.996 ms | Rehearse click completed, then the existing applicability poll expired at line 56 |
| Undo and scene persistence | [46087159619](https://github.com/JamelHammoud/basecase/actions/runs/46087159619), ticket `7846ca2b-10a9-4f22-9c21-34a7b3376763` | 69,520.611 ms | Rehearse click completed, then zero entered outputs remained through the existing poll at line 79 |

Both close snapshots showed Rehearsing and no console errors. The ordinary-entry trace finally resolved an entered output with `data-passed=true` at 00:30:18.977 UTC, after browser closure began and about 13.8 seconds after the Rehearse click completed. Its hashes, unreachable refusal and no-command assertions were never reached. The persistence trace never reached Undo, save or reload. Worker execution, model preparation and outcome installation are not separately timed. A busy worker failing the one-second diagnostic resource query does not identify which of those stages is responsible. Both processes retained the existing ten-second Vite close warning despite empty manifest cleanup lists.

Classification remains a Windows-observed completion deadline with source cause unresolved. Each controlled selection failed its only attempt, so neither is classified as intermittent load from these observations. Owner [#2021](https://github.com/JamelHammoud/basecase/issues/2021) retains both investigations. Both declarations remain active after expiry with the original assertions and deadlines. Fast transforms, source identity, cancellation, unit isolation, history, portable scene persistence, transport and the ten-task real-WASM rehearsal matrix remain active. They do not replace the ordinary Rehearse-to-reload browser path. No source repair or failure-rate improvement is claimed.

## Windows Case paths on Check 46099587690

[Check 46099587690](https://github.com/JamelHammoud/basecase/actions/runs/46099587690), workload `b027e6a8929d7195e2073911e58528752f7345e6`, cancelled Windows browser shards 2 and 3 at their existing 25-minute limits. Shard 3 printed eight failures in six files after 1,150.16 seconds of Vitest execution. Shard 2 reported five failed declarations in four files before cancellation suppressed final assertion stacks. [Network and retained-motion evidence](testing-robot-runtime.md#windows-network-fixture-isolation-on-check-46099587690), [electrical evidence](testing-electrical.md#windows-import-preparation-on-check-46099587690) and [web-skill evidence](testing-skills.md#windows-web-installation-on-check-46099587690) retain the other paths.

Last full green was Check 45076902944 at `04c830ec7de8eabf859ad011c6e143466529daab`. The classroom, passive-fixture, quadruped Study, workbench and routed-board declaration and source paths inspected here are unchanged since that green. Several dated Windows exclusions have expired. That explains added execution, not the source of a failed result. No single causative merge or changed environment component is established, so no clean revert is justified.

Single-attempt diagnostics below ran the exact failed workload on Windows x64, four CPUs, Node 26.13.1 and image `20261123.321.1`, with one worker, zero retries, quarantine off and browser tracing. These are focused observations, not full-shard failure rates or candidate results.

| Path | Nightly stage | Focused Windows observation |
| --- | --- | --- |
| Teacher grading and grid reload | Both attempts graded and inspected both submissions, then reload retained zero tiles at line 159 | [46102887151](https://github.com/JamelHammoud/basecase/actions/runs/46102887151), ticket `5c969c59-5877-41af-8061-87aa41135e85`, passed every assertion in 18,121.1022 ms. Same-revision Windows intermittency, with persistence cause unresolved under #1754 |
| Entered workbench rehearsal | Both attempts missed applicable evidence at line 56 | [46102867421](https://github.com/JamelHammoud/basecase/actions/runs/46102867421), ticket `a263960b-6c2f-4970-80f3-fe217adf37bb`, failed that same poll in 38,586.3501 ms. Close snapshot remained Rehearsing with no console errors. One Case worker loaded MuJoCo in 7,669.575 ms, while another could not answer the diagnostic query. This does not isolate preparation, simulation or publication |
| Workbench Undo and persistence | Both attempts retained zero entered outputs at line 79 | Undo, save and reload were not reached. No focused pass or persistence cause is established. Existing #2021 retains this boundary separately |
| Open a Lid | Both attempts reached Drive on but retained zero tries at line 46 | [46102971047](https://github.com/JamelHammoud/basecase/actions/runs/46102971047), ticket `9815c8b6-ad9e-4cf1-976d-1fca6f32dd1f`, failed the same recording poll in 59,960.8993 ms. The body and workers could not answer close queries. Startup, progress, finish, scoring and storage are not separately established under #1364 |
| Pull a Drawer | Both attempts retained Drive off at line 45 | No recording assertion ran. This remains a startup boundary separate from the lid recording failure under #1364 |
| Late and on-time sourcing Study | Callback failed before cancellation hid its assertion stack | [46102967898](https://github.com/JamelHammoud/basecase/actions/runs/46102967898), ticket `a73d3397-ee38-402f-b1ec-38db8145db5c`, failed the completed-two-row predicate at line 44 in 36,942.6797 ms. Close snapshot showed Stop Study and a busy Study worker, with no console errors. No purchasing verdict defect is established under #2015 |
| Generated-cylinder grasp | Both attempts failed before cancellation hid their assertion stacks | [46102969438](https://github.com/JamelHammoud/basecase/actions/runs/46102969438), ticket `d1ba476d-6763-4ec3-8bae-eb1e82084fae`, failed the saved-try poll at line 129 in 41,818.6753 ms. The close snapshot was still driving at 9.6 of 15.0 seconds with Stop Try. The grasp verdict and contact assertions were not reached. A separate camera model-cache refusal is visible, without an established causal relationship to recording under #2014 |

The quadruped Study nightly retained zero of six rows at line 84 on both attempts. Exact-revision [Windows diagnostic 46103270256](https://github.com/JamelHammoud/basecase/actions/runs/46103270256), ticket `2391f83f-b4a0-4521-bbd8-d4ea1d5937dc`, reproduced the same zero-row failure in 24,946.2821 ms, with a 36,929 ms process and the environment above. The close snapshot showed Stop Study, a live Study worker and a simulator worker about 1,896 ms into its lifetime, with no console errors. Baseline preparation, the hold simulation and first candidate publication are not individually timed. No same-revision Windows pass or source cause is established. An earlier diagnostic dispatch returned HTTP 500 before measurement, retained separately as ticket `d1101259-b8ff-4bb9-8f6c-a5d63192a441`. It supplies no test result. Foot-only Study, historical purchasing and the edited-student reload story passed in the same Windows nightly. Those sibling passes do not establish a pass for the failed declarations.

All declarations remain active with their original assertions and deadlines. Fast Study enumeration, geometry, grading, Apply and history, real classroom file and grading workers, ten-task workbench physics and retention, passive contact and recording, and generated-finger geometry and grasp pipelines remain active. They do not replace the failed ordinary browser paths. Controlled failed selections above failed their only attempts and are not classified as intermittent load. No exclusion, assertion relaxation, retry or timeout change is made. Existing owners retain the unresolved source investigations, and the handoff retains the exact selections, manifests and bounded logs.

## Historical sourcing refusal on Check 46132153464

[Check 46132153464](https://github.com/JamelHammoud/basecase/actions/runs/46132153464), workload `272970b59c39de360bf11adb21530956b98fed53`, fails the Windows historical purchasing declaration at `studySourcing.e2e.test.ts:153`. The log establishes successful import, historical evidence comparison and delivery of Apply. Its exact-text locator then matches two elements: the refusal toast's span under `role="status"` and the persistent stale-results paragraph under `data-testid="study-results"`. Playwright rejects that ambiguous locator immediately. This is a deterministic selector defect when both valid messages coexist, rather than evidence of a failed purchasing refusal or a slow worker.

The selector and both message sources predate last full green `04c830ec7de8eabf859ad011c6e143466529daab`. The test line originated in `371ecdd3b1`. No single intervening merge explains when the two messages became simultaneous, so a causal revert is not established. The correction scopes the same exact-text assertion to the toast's status region. It does not choose an arbitrary first match. Both browser declarations, zero retries, deadlines, historical evidence equality and unchanged scene assertions remain intact on every platform. No new product string, timing allowance or quarantine entry is added.

The [complete failure inventory](node.md#full-failure-inventory-for-check-46132153464) keeps this confirmed selector cause separate from the unresolved Study grading, classroom reload, passive recording and workbench completion stages. Candidate browser execution belongs to the pull request's changed-test Check. The local named-file check performs formatting, lint, documentation and types without starting a browser suite.

## Custom-console stop on Check 46132153464

[Check 46132153464](https://github.com/JamelHammoud/basecase/actions/runs/46132153464) at `272970b59c39de360bf11adb21530956b98fed53` fails both Windows attempts of the custom-console declaration at `caseRun.e2e.test.ts:97`. Run Case, the authored areas and panel order, Try It, Drive on, playing, disabled Reset, decreasing timer and positive score all complete. Stop Try resolves a visible, enabled, stable button, then the first attempt reports HTML intercepting pointer events and detachment. The second reports detachment during scrolling. Both exhaust the unchanged 30,000 ms click budget. Saved-count, early-stop, Reset and final Escape assertions are not reached.

The six-second Case can finish automatically while the external browser actions run, but these traces do not establish whether hit testing, renderer scheduling or automatic completion first prevents the manual stop. The earlier same-revision Windows pass documented under Default console coverage belongs to `bba4728cf77c9bb4b863327dfff76e1df45252f1`, not this workload. The exact-revision Windows diagnostic below establishes intermittency, while the action-delivery source remains unresolved. Owner #1026 retains this path separately from paused Stop Try, canvas Stop Driving and reference startup.

The complete custom-console declaration is active on Windows after its dated exclusion expired on 28 November. Original pointer delivery, early-stop bound, saved recording, Reset, layout, timer, score and error assertions remain. Fast console, signal-bus, recording, scoring, startup and cancellation tests remain active. They do not replace the failed manual-stop path. No timeout, retry, assertion or platform coverage changes.

Exact-revision [Windows diagnostic 46135005958](https://github.com/JamelHammoud/basecase/actions/runs/46135005958), ticket `9c868395-474f-4cb4-aa74-8725c91f847f`, passes the complete declaration in 42,744.4016 ms within a 55,776 ms process. Its verified manifest records Windows x64, Node 26.13.1, four CPUs, 16 GiB memory, image `20261123.321.1`, one worker, one attempt, zero retries, quarantine off and browser tracing. The pointer click, early-stop bound, saved try, Reset and final Escape all pass. This establishes same-revision Windows intermittency, not a candidate repair or a failure rate. The process log retains the ten-second Vite close warning despite an empty manifest cleanup array. The source and original assertions stay intact.

## Windows Case entry on Check 46160172750

At `bd4d286130f97803876ecea7d1f8bcbc5581486f`, [Check 46160172750](https://github.com/JamelHammoud/basecase/actions/runs/46160172750) Windows shard 5 reports five Case-related failures. Open a Lid and Pull a Drawer both start reference driving, then retain zero tries at line 46 before playback and travel assertions. The quadruped Study retains zero of six rows at line 84 before grading, Apply and Undo. The first workbench declaration receives no passed entered evidence at line 56. The persistence declaration receives no initial entered record at line 79, before Undo, Redo, storage or reopening.

The logs do not establish shared recording, worker, model or persistence causes. There is no new exact-revision passing observation or source correction for these five declarations in this repair. Existing recording and Study owners and workbench owner #2021 retain their respective stages. All reference-result, travel, six-row grading, complete-design Apply, unreachable-placement refusal, zero-command and persistence assertions remain active with unchanged deadlines. Full job log `scratch/new-job-141025536028.log` and the complete assigned-job inventory are retained in `scratch/task-handoff.json` during repair.

## Windows seeded trails on Check 46160172750

At `bd4d286130f97803876ecea7d1f8bcbc5581486f`, [Check 46160172750](https://github.com/JamelHammoud/basecase/actions/runs/46160172750) Windows shard 17 misses the initial Checks row whose text ends in of 20 at `caseTrails.e2e.test.ts:46`, on both attempts. Opening all twenty trails and replaying a failed seed at its first trip have not started. The stack does not distinguish seeded evaluation from Checks result delivery. Existing Case ownership retains that boundary, with every seed, trail, replay and first-trip assertion active. No current-revision Windows pass, introducing merge or changed environment component is established. No Case source, deadline, retry or exclusion changes accompany this observation.

## Grip-force evidence

The Case acceptance matrix uses the existing editable six-axis arm, its two prismatic jaws and generated rigid targets. It retains each jaw's normal force, the simultaneous total and its substep maximum through binary encoding and reference replay. Selected-object lift, continuous hold and released-placement assertions remain intact. Additional controls separate a lift that exceeds the ceiling, a force-controlled lift and insufficient closure that fails to hold the object.

Portable evidence passes through the existing scene codec, gallery bundle and try archive. An old recording still decodes after the optional force fields are absent, but cannot satisfy a newly added force requirement. Relevant Case edits and model XML changes leave force judgment unresolved. Malformed metadata, missing arrays and nonfinite channels are refused. Seeded reruns compare force arrays exactly. Cancellation returns no partial retained try.

The prior attempt’s final article capture authored a 20 N generated-block Case through ordinary controls, ran Try Reference, opened its force plot and reopened the retained try through Library. It retained 770 force samples, a 12.080975183656879 N peak, a passing verdict and identical reopened evidence, with no browser errors. The capture took 42.18 seconds. The existing Vite close warning remains in `scratch/force-final-capture.log`. The dedicated browser acceptance declaration remains for CI.

The final focused named check passed formatting, ESLint, documentation, site copy and types. Thirty tests passed and two positive matrix rows failed. The 60 g heavy cube reached 3.188787301812111 N against its unchanged 3 N ceiling at 8.14 seconds. The low-friction cube reached 3.7463812704118498 N at the same time. Both overloads occurred during the 0.75 closure command, before lifting. Their margins were -0.06292910060403696 and -0.2487937568039499. Eleven other generated shape rows passed. Those observations left #2221 incomplete at that point. Their limits, contracts and assertions were not relaxed. Evidence is `scratch/force-retained-check.log`.

The broader all-changed selection reported 5,183 passing tests, seven failures and one skip across 712 selected files. It included an unchanged stationary-rover motion declaration timing out at 5,000 ms. That observation does not establish its cause. An intermediate missing import was corrected and the final focused type check passed. The broader selection preceded the last controller restoration and is not an exact final-input pass. Evidence is `scratch/force-final-check.log`. No timeout, retry or quarantine changed.


### Grip-force completion after source refresh

The autostash reapplied without conflicts on `bd4d28613`. Positive requirements remain at 3 N. The controller now derives closing direction from its recognized gripper, limits the unloaded target ramp to 5 mm/s and uses the existing eased reference for gentler placement. The fourteen-row positive matrix includes symmetric jaw ranges alongside the thirteen retained shapes and material variants. Current per-row peak, margin, sample count and provenance are retained under `scratch/grip-force-workflows/`.

The three prior failures were reproduced before correction. Symmetric ranges reached 12.19762122182064 N. The heavy and low-friction cube impacts matched the earlier 3.188787301812111 N and 3.7463812704118498 N peaks. The corrected positive selection passed all fourteen rows without relaxing a ceiling or assertion. Separate controls continue to require dropping, excessive-force failure and controlled success. Worker frames after Case end now prove that live force observations clear. Mid-recording observation-source changes omit force evidence and keep the recording readable.

The final all-changed check on Node 26.13.1 passed 5,503 related tests across 754 files, with one existing skipped file. All 34 focused force tests passed, including all fourteen positive workflows, physical negative controls, seeded repetition, source replacement, cancellation, persistence and worker lifecycle. The heavy cube now peaks at 2.0096406404007277 N and the low-friction cube at 2.38433081516981 N under their original 3 N ceilings. Evidence is `scratch/force-resume-all-check.log` and `scratch/grip-force-workflows/`.

A new article capture on the final source passed ordinary 20 N authoring, Try Reference, recorded plotting and Library reopening. It retained 770 samples and an 11.001810921848715 N peak. Reopened evidence matched exactly and the browser reported no errors. The capture took 57.58 seconds and retained the existing Vite server-close warning after successful completion. Evidence is `scratch/force-resume-capture.log`, `scratch/force-resume-browser-summary.json` and the three article images. The dedicated browser declaration remains for Linux and Windows CI. No assertion, timeout, retry or quarantine was relaxed.


### Grip-force deadlines after main 382aa1189

The required 55-file check after the clean main refresh is not green. `gripForce.integration.test.ts` exceeded its existing 5,000 ms callback deadline for small-cube, tall-carton, thin-bar, wide-box, offset-cylinder and low-friction-cube. The two `gripForceControls.integration.test.ts` callbacks covering closure outcomes and seeded recording equality also exceeded 5,000 ms. No force-ceiling, hold-contract or recording assertion failed. The source code is unchanged from the earlier passing fourteen-workflow observation.

The same run reports body-motion and visibility callback deadlines and an electrical-fixture setup deadline. [Simulation evidence](testing-simulate.md#grip-force-check-after-main-382aa1189) records the exact current main, totals, host load and verification limits. That selection did not complete verification. All acceptance declarations, strict 3 N ceilings and existing deadlines remain active. No retries or exclusions were added.


### Force-case continuation after traversal correction

The observer traversal correction reduces native geometry-array reads from 48 to one in the solved multi-contact fixture. Its two-file related selection passes 2,691 tests, including the force-Case matrix and closure controls, with their original 3 N ceilings and callback deadlines. [Traversal evidence](testing-simulate.md#force-collector-traversal-correction) retains the failing operation-count assertion and candidate check separately from the complete changed-file selection. The earlier deadline observation remains historical evidence, not a demonstrated shared source cause.


### Force acceptance under local contention

The complete selection after update-local native-view reuse passed the exact-physics control regression but still timed out small-cube, combined closure outcomes and stationary-rover body motion. The first two are force acceptance callbacks, so that result cannot be called complete. [Local concurrency evidence](testing-simulate.md#bounded-local-check-concurrency) records the failing selection and subsequent four-worker verification with every original assertion and deadline active.


### Completed force acceptance selection

The final named 56-file check passes all 5,511 related tests with four local Vitest workers, including all fourteen positive workflows below their original 3 N ceilings. The largest peak remains 2.3916134985239044 N. Heavy and low-friction cubes retain peaks of 2.0096406404007277 N and 2.38433081516981 N. Closure-outcome, deterministic seeded equality, recording and archive round trips, stale/missing evidence and cancellation assertions remain intact. Native-view tests require 48-to-one geometry-array read reduction and five-to-two control-array read reduction in their respective fixtures, together with numerical parity. The complete log is `scratch/force-bounded-all-changed.log`, and archived workflow rows are in `scratch/grip-force-workflows-bounded/`.

The earlier ordinary-controls article capture and exact Library reopening evidence remain in `scratch/force-resume-capture.log` and `scratch/force-resume-browser-summary.json`. The traversal changes preserve force summation and controls, and do not change labels or depicted states. The dedicated browser declaration remains active for Linux and Windows CI. The local passing selection does not establish an unrestricted-host failure rate.

### Grip-force builder review

The ceiling field used `FieldRow`'s fixed 88px label column with truncation. It now uses the existing stacked layout. The browser declaration narrows the actual Cases sidebar to its 230px minimum, toggles the limit through Space and Enter, checks that the field disappears while off, and enters the maximum 1,000,000 N value. Its geometry assertions measure complete label text, input padding and value width, the unit and both main action buttons. The existing reference, retained trace, passing verdict and Library reopening assertions remain active.

The named five-file review check on Node 26.13.1 passes formatting, lint, documentation, the 395-page site scan, types and all 13 related tests across seven files. The complete log is `scratch/review-2234-check-final.log`. No browser was run locally, so the new minimum-width and keyboard declarations await CI execution. Physics source and its acceptance limits are unchanged by these review corrections.


## Grip-force Windows callbacks on Check 46176811374

Windows unit shard 2 of [Check 46176811374](https://github.com/JamelHammoud/basecase/actions/runs/46176811374) at `17942cf83e5bda69850ee53e432153031c68de43` exceeds the existing 5000 ms callbacks for `retains target-bound jaw forces and the complete verdict for tall-cylinder` and `distinguishes dropping, excessive closure and a force-controlled lift with the original holding contract`. The reported durations are 5499 and 5040 ms. The other thirteen positive workflows, seeded retention and cancellation declarations pass. The tall-cylinder callback includes reference execution, binary round-trip, force reconstruction, saved scoring, physical replay and refusal controls. The closure callback includes three physical rollouts and the original holding-contract verdicts. The log does not locate a slow internal stage in either callback.

Two focused observations use that exact workload on Windows x64, Node 26.13.1, four CPUs and image `20261123.321.1`, with one worker, one selected attempt, retries disabled and quarantine off. [Tall-cylinder diagnostic 46178075647](https://github.com/JamelHammoud/basecase/actions/runs/46178075647), ticket `7f0a9d7f-8f51-4b2a-abb7-64b7d9d09320`, passes in 2984.5079 ms within a 5919 ms process. [Closure diagnostic 46177716004](https://github.com/JamelHammoud/basecase/actions/runs/46177716004), ticket `ef765c4b-7050-4774-b59e-50b09da2d208`, passes in 4499.4408 ms within a 7661 ms process. Their verified manifests have empty cleanup arrays. These establish same-revision Windows intermittency for both declarations, not a source cause, a failure rate or candidate verification.

The source, fourteen positive declarations, negative holding controls, exact force arrays, replay assertions, original ceilings and platform coverage remain unchanged. No exclusion, deadline or retry changes. The named three-file local check including Body Motion passes all 28 tests on macOS arm64 with Node 26.13.0 in 10.75 seconds. That different-platform observation does not establish Windows recovery. Existing force ownership retains the unresolved callbacks. Complete job logs, manifests and reports are referenced by the retained repair handoff.


## Grip-force Linux closure on Check 46176811374

Ubuntu unit shard 2/2 of [Check 46176811374](https://github.com/JamelHammoud/basecase/actions/runs/46176811374), workload `17942cf83e5bda69850ee53e432153031c68de43`, exceeds the unchanged 5000 ms callbacks for small-cube, tall-cylinder, closure outcomes and seeded retention. Windows shard 1/2 separately exceeds the persistence callback. These logs do not identify the slow rollout, replay, encoding or scoring stage, and supply no force-ceiling or holding-contract assertion failure.

Exact-workload Linux x64 [diagnostic 46179842790](https://github.com/JamelHammoud/basecase/actions/runs/46179842790), durable ticket `ab48bce4-0a15-4734-b078-19d0664bf03e`, selects `distinguishes dropping, excessive closure and a force-controlled lift with the original holding contract`. Its verified manifest records Node 26.13.1, four CPUs and image `20261122.9.1`, with one independent process, one worker, zero retries and quarantine off. All three physical outcomes and original holding assertions pass in 2461.569017 ms within a 4320 ms process, with an empty cleanup array.

This establishes same-revision Linux intermittency for that declaration only. It does not locate the source, measure a rate or establish a pass for the two positive workflows, seeded-retention declaration, Windows persistence or force browser story. Their existing acceptance coverage and deadlines remain active. No force source, fixture, assertion, retry or exclusion is changed. The request, manifest, report and process and job logs remain under `scratch/diagnostics/ab48bce4-0a15-4734-b078-19d0664bf03e/` in the task handoff.


## Grip-force closure on Check 46186079490

Ubuntu unit shard 2 of [Check 46186079490](https://github.com/JamelHammoud/basecase/actions/runs/46186079490), workload `83c5d8cea841225b42cb76f99b2b88b8ef1b7a8d`, exceeds the unchanged 5000 ms closure callback in `gripForceControls.integration.test.ts`. It combines three production rollouts with excessive-force, insufficient-force and controlled-lift verdicts. Its stack does not locate the slow rollout or scoring stage.

Exact-workload [Linux diagnostic 46187808245](https://github.com/JamelHammoud/basecase/actions/runs/46187808245), ticket `22d00e4d-a829-497e-8458-830184ba29b2`, passes the complete declaration in 4184.731685 ms within a 6728 ms process. The verified manifest records Linux x64, Node 26.13.1, four CPUs, image `20261122.9.1`, one worker, one attempt, zero retries, quarantine off and no cleanup errors. This establishes same-revision Linux intermittency for this declaration, without a source attribution or rate estimate. The force-ceiling and original holding assertions, seeded recordings, slicing, cancellation and every platform remain active. No source, fixture, assertion, deadline, retry or exclusion changes. The existing force investigation retains the unresolved slow stage.

## Person-camera retirement on Check 46189977255

Ubuntu unit shard 2 of [Check 46189977255](https://github.com/JamelHammoud/basecase/actions/runs/46189977255), workload `e459566e0a9b55b816a9a8c9c38bdf37383b56d4`, exhausts the unchanged 15000 ms `personCamera.test.ts:22` setup hook. None of its ten occlusion declarations runs. The hook includes MuJoCo loading, render-worker preparation and one warm-up render. Its log does not identify which stage expired. The same job also misses Appearance setup. This establishes no shared pixel or physics cause.

Source inspection found that person-camera teardown awaited `worker.run({ close: true })` before aborting setup or closing Chrome. A stalled warm-up or worker reply could therefore prevent the browser retirement that releases it. The other six consumers of `openOffscreenWorker` already retire their browser without this request. Person Camera now follows that existing ownership order, and its unused worker-close message branch is removed. All ten RGB, instance, depth and contract assertions stay intact. No deadline, retry, declaration, platform or exclusion changes.

The existing helper lifetime suite now holds a rendering RPC unresolved until browser closure, then checks interruption of that request and closure of the HTTP server. Both successful and rejected browser cleanup are seeded. These checks exercise resource retirement without waiting for worker cooperation. They do not replace rendered occlusion or studio browser coverage. The original hosted setup failure, camera inference callbacks, Windows physics deadlines and separate browser failures remain unresolved.

The named five-file `check:changed` passed formatting, lint, documentation, all 395 site pages, types and 27 tests across five related files in 3.25 seconds on macOS. These include all ten rendered person-occlusion scenarios and the seeded lifetime failures. The log is `scratch/doctor/person-camera-final-check.log`. Existing owner [#1400](https://github.com/JamelHammoud/basecase/issues/1400) retains the unresolved hosted setup investigation. Candidate hosted completion and comparable baseline/candidate rates remain unmeasured.

## Windows force and Study on Check 46189977255

At workload `e459566e0a9b55b816a9a8c9c38bdf37383b56d4`, [Check 46189977255](https://github.com/JamelHammoud/basecase/actions/runs/46189977255) exceeds five-second Windows callbacks for small-cube, tall-carton, short-cylinder, low-friction-cube, three-way closure outcomes and force persistence. Each positive workflow combines real rollout, binary retention, target-bound force reconstruction, strict ceiling assertions, saved scoring, replay and refusal controls. The log does not identify a slow internal stage. Earlier same-revision observations at other workloads do not classify these current declarations. All fourteen positive workflows, original holding contract, force arrays, persistence and cancellation coverage remain active.

Windows e2e shard 5 separately loads the quadruped, opens Study and clicks Run Study, then observes zero of six rows at line 84 on both attempts. Source capture, mesh preparation, grading and result publication remain unseparated. The joints-free Study story passes in 11882 ms on Windows at this exact workload, but it is a different path and does not establish intermittency for the quadruped story. Both complete stories retain their existing declarations, physics, Checks, design equality and one-step undo assertions. The offscreen setup correction does not change Study or force execution.

Exact-workload Windows x64 [diagnostic 46191423993](https://github.com/JamelHammoud/basecase/actions/runs/46191423993), ticket `ba21966d-bd47-4bac-b155-f9f4328ff770`, reproduces the quadruped's missing six rows in its only selected attempt, taking 28184.6478 ms within a 40465 ms process. The verified manifest records Node 26.13.1, four CPUs and image `20261123.321.1`, with one worker, zero retries and quarantine off. The action trace confirms Run Study delivery. Closing state still shows Stop Study, with no browser errors. Study, simulation, geometry and analysis workers answer the bounded diagnostic query, while thumbnail and guide workers do not. Query responsiveness alone does not locate the blocked Study operation. Every selected attempt fails, so this is not classified as intermittent load. The original complete declaration stays active, and no source correction for Study is claimed.

Exact-workload Windows x64 [force-control diagnostic 46191663872](https://github.com/JamelHammoud/basecase/actions/runs/46191663872), ticket `f791525a-4398-48f8-b535-c5d40e07c6be`, passes the complete three-way closure declaration in 2918.1337 ms within a 5312 ms process. The verified manifest records Node 26.13.1, four CPUs, image `20261123.321.1`, one worker, one attempt, zero retries, quarantine off and no cleanup messages. Combined with its same-revision Windows nightly callback failure, this establishes intermittency for this declaration only. It does not identify a slow rollout or scoring stage, establish a rate, or verify the four timed-out positive workflows and persistence. All assertions and platforms remain active with no quarantine change.


## Classroom reload on Check 46189977255

The teacher grading declaration in Windows shard 4 of [Check 46189977255](https://github.com/JamelHammoud/basecase/actions/runs/46189977255), workload `e459566e0a9b55b816a9a8c9c38bdf37383b56d4`, grades both revisions, opens the failing Check and retains two submission tiles before reload. Both nightly attempts then observe zero tiles at line 159. The source of the failed reload is not established by those counts.

Exact-workload [Windows diagnostic 46193915553](https://github.com/JamelHammoud/basecase/actions/runs/46193915553), ticket `06341cab-a4a0-497f-8db5-456437ecdb94`, passes the complete declaration in 22690.4857 ms within a 38805 ms process. Its verified manifest records Windows x64, Node 26.13.1, four CPUs, image `20261123.321.1`, one worker, one independent process, zero retries, quarantine off and tracing. This establishes same-revision Windows intermittency for this declaration only. It does not identify a persistence cause, measure a rate or verify a repair. The declaration and every grading, independent inspection, focus and reload assertion remain active. No source, fixture, deadline or exclusion changes. Verified evidence remains under `scratch/diagnostics/06341cab-a4a0-497f-8db5-456437ecdb94/`.


## Case stages on Check 46194026095

The following observations all execute Windows at exact workload `f5af374b4ef7b779707f109664f763449a6dbc6f` in [Check 46194026095](https://github.com/JamelHammoud/basecase/actions/runs/46194026095). None is classified as intermittent from a pass on another platform.

| Path | Last observed boundary |
| --- | --- |
| Grip-force positive workflows | Unit shard 2 exceeds the unchanged five-second callbacks for small-cube, tall-carton, asymmetric-payload, short-cylinder, tall-cylinder and heavy-cube. Rollout, signal sampling, retained recording, scoring and replay costs remain unseparated. |
| Three closure outcomes | The same shard exceeds the five-second callback distinguishing dropping, excessive closure and controlled lift. The log does not identify which rollout or assertion was last completed. |
| Authored person crossing | Browser shard 13 edits the delayed crossing and waypoint, clicks Try It, then retains drive off at `personEncounters.e2e.test.ts:135`. Startup and early completion remain unseparated. Recording and saved encounter assertions are unreached. |
| Passive lid | Shard 5 authors Open a Lid and starts its reference, but saves no try at `passiveFixtures.e2e.test.ts:46` on either attempt. Recorded-reference reopening is unreached. |
| Quadruped Study | Shard 5 starts Run Study but publishes zero of six rows on the first attempt and one of six on the second at `study.e2e.test.ts:84`. The latter shows partial publication, without identifying the remaining candidate stage. Apply and Undo are unreached. |
| Entered workbench placement | Shard 5 clicks Rehearse but retains no entered evidence at `workbenchPlacement.e2e.test.ts:79` on either attempt. Undo and persistent reopening are unreached. |
| Seeded trails | Shard 17 never publishes its initial Checks result ending in of 20 at `caseTrails.e2e.test.ts:46` on either attempt. Trail inspection and failed-seed replay are unreached. |

Every declaration, original assertion, platform and callback budget remains active. No causal merge, changed environment component or shared source defect is established for these independent stages. Existing force, person, fixture, Study, placement and trail pipelines retain their coverage. Full-suite recovery remains unverified.


Exact-workload Windows x64 [diagnostic 46195533965](https://github.com/JamelHammoud/basecase/actions/runs/46195533965), ticket `bc13ae29-e77d-404e-bab4-fa327571c766`, passes the three-outcome force-control declaration in 2136.8608 ms within a 4629 ms process. Its verified manifest records Node 26.13.1, four CPUs, image `20261123.321.1`, one worker, one process, zero retries, quarantine off and no cleanup errors. This establishes same-revision Windows intermittency only for that closure-control declaration. It does not locate a source cause or establish intermittency for the six positive workflow callbacks, Body Motion or browser paths. The complete original holding, excessive-force and controlled-force assertions remain active. No candidate physics or fixture change is tested.


Exact-workload Windows x64 [diagnostic 46195526178](https://github.com/JamelHammoud/basecase/actions/runs/46195526178), ticket `e96febd6-f838-4176-b6fd-503a2273096c`, passes the complete authored-crossing declaration in 36396.0206 ms within a 49120 ms process. It reaches drive startup, saved recording, disabled editor fields and recorded encounter playback. Its verified manifest records Node 26.13.1, four CPUs, image `20261123.321.1`, one worker, one process, zero retries, quarantine off and tracing. This establishes same-revision Windows intermittency for that declaration without attributing the original startup delay or measuring its rate. The snapshot has no browser errors. The process retains the existing Vite shutdown warning despite an empty manifest cleanup array. No person or startup source repair is claimed.
