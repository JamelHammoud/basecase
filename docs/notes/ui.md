# UI notes (renderer: components, design system, App, SceneWorkspace)

Knowledge preserved from code comments before they were removed. AGENTS.md covers the rest.

## Build and composer control coverage

The Build panel renders Checks before the bill of materials, guide, saved builds and printing. Board creation and editing are children of the expanded Electrical connections check and remain absent from read-only checks. The existing first-section assertion in `e2e/buildCheck.e2e.test.ts` covers Checks leading Build. The board fixture opens Electrical connections before Define Board, and the outline-shrink declaration reopens that check when needed before Edit Board. The existing Windows board setup and outline quarantines and Build startup quarantine remain in force as documented in the Build guide.

`e2e/buildTime.e2e.test.ts` measures the rendered Time label text, input value and hours suffix with a four-digit budget and requires separation plus a 32px field height. `e2e/composerControls.e2e.test.ts` sends a draft through the ordinary composer while holding the prompt response, requires a centered 20px Stop SVG in the same 32px button, then clicks Stop and observes the cancel request. These assertions cover geometry and cancellation delivery, without judging appearance or exercising a live provider.

Pull request #1965 reports five passing browser cases across the board, build-time and composer files on macOS using the development harness. It also reports that restoring the earlier label CSS reproduced about 1.9px of overlap. Those are author-reported observations. Review did not rerun browser tests, and production-bundle browser execution on Linux and Windows remains for CI.

## Error toast recovery text

The portable-scene size error includes the filename and the existing import-error prefix. `Toast` previously constrained every tone to one truncated line within `max-w-md`, cutting off the instruction to remove large meshes or images and export again. Error messages now wrap with a 40px minimum height. The canvas wrapper caps the toast at the canvas width minus 24px. A shrink-resistant action keeps its label beside the message.

The dedicated scene-limit browser declaration was removed after CI timed out waiting for its file chooser before importing either fixture. Its text-line, scroll-bound and canvas-containment assertions never ran in that Check. These rendered bounds and successful picker recovery remain browser coverage gaps. Fast decoder and stream tests retain size refusal, early cancellation and normal scene round trips, but do not establish rendered toast geometry. No timeout, retry or quarantine was added. [Failure evidence](performance-workspace.md#portable-scene-read-budget).

## Repeated control copy audit

The studio audit for #1660 traced Button, IconButton, Tooltip, NumberInput, SegmentedControl, ChoiceGrid, StripButton, LinkButton and menu composition before removing copy. Shared primitives need no change. The ordinary copy report counts two removed strings and no additions. The Board title references a local variable, which the existing extractor does not count. Counting rules are unchanged.

| Removed occurrence | Enclosing control | Simultaneously visible replacement |
| --- | --- | --- |
| `title={label}` in `components/build/BoardBuildAction.tsx`, no board | Build's Define Board button | Define Board remains the button's child and accessible name. Its handler and availability are unchanged. |
| `title={label}` in `components/build/BoardBuildAction.tsx`, saved board | Build's Edit Board button | Edit Board remains the button's child and accessible name. Its handler and availability are unchanged. |
| No printers in `components/settings/PrintersPane.tsx` | Saved printers card's action row when the list is empty | The Printers pane title, empty list, Find on Network and Add Printer remain visible. The row already has no label when printers exist. |
| No printers found in `components/settings/PrintersPane.tsx` | Completed network discovery's empty result row | On this network appears only after discovery produces a result. Its empty list carries the complete result. Find on Network and Add Printer remain in the preceding card. |

Retained occurrences and conditional checks:

- `parts/pages.tsx` and `PartDetails.tsx` pass LinkButton's `label` as an accessible name, not visible text. Those Amazon, datasheet and product links render only an icon, so their tooltips stay.
- `simulate/TryTimeline.tsx` shows a speed value. Its Speed tooltip names the value and retains the existing shortcut. `operate/RobotLadder.tsx` names each rung visibly but its hints explain distinct emulated-motor behavior. Current and unavailable rungs remain disabled with their hints intact.
- `agent/ModelMenu.tsx` identifies the selected model by name and its tooltip identifies the setting. Subtract identifies the retained base part. Quarter turns explain the axis action. Alignment icons, abbreviated dimensions, currency, time budget, hardware length and color swatches retain their names, units and explanations.
- Truncated Study names and comparison refusals retain their full-text tooltips. Board routing, vision and dataset presentation, Study family generation, mechanism creation and paired-phone presentation are unchanged.
- Error messages, search NoMatches, SVG recovery, printer connection replies, slicing warnings, stale-guide state, estimates, provenance and safety boundaries retain information absent from the controls. Library's No models has no Models header. Play's No robot describes a different object from its Cases icon. Neither is a repeated section caption.
- Printer discovery keeps `null` before the first search and an empty array after an empty or failed discovery. The On this network heading therefore still distinguishes an untouched pane from a completed empty result. Searching… and its disabled button remain unchanged. No discovery error detail was removed. Loading, populated results, connection-test success and failure and slicer recovery are unchanged.
- `Button` still names icon-only uses from `title`, wraps shortcut-only uses without a label, and exposes disabled-control tooltips through its wrapper. `IconButton` retains its required title. MenuItem names, details, shortcuts and disabled states are unchanged. Popover tooltips remain suppressed while expanded.
- The web Settings pane list excludes Printers. The Board action and ordinary scene import are available in both studio variants. No platform condition, Mac key glyph or Windows key-cap conversion changes.

Browser coverage remains in the existing declarations. `boardFixture.ts` imports the ordinary scene file, opens Build and clicks Define Board by its exact accessible name. The shorter outline-shrink declaration in `e2e/board.e2e.test.ts` now returns to Build, finds the visibly named Edit Board button, clicks it and verifies the existing width-edit-to-Board-fit-blocker result. The longer placement, lock, undo, export and reopen walkthrough stays intact. Both declarations have existing Windows-only quarantines, documented in the Build guide. This change does not lift them or change deadlines.

`e2e/measure.e2e.test.ts` retains the Done accessible-name and shortcut-only Esc tooltip assertions. `e2e/scenesMenu.e2e.test.ts` retains menu actions and confirmation behavior. `e2e/print.e2e.test.ts` retains manual printer configuration and populated discovery actions. Empty discovery and connection-test replies have no browser assertions. Source tracing establishes their unchanged conditions, not an observed browser pass. Linux and Windows browser execution belongs to CI.

No help steps or entry points change. Preflight's unchanged-help reminders were checked against the current source and existing images:

| Article | Accuracy check | Disposition |
| --- | --- | --- |
| [Add a printer](../../site/content/help/add-a-printer.md) | Add Printer still opens Name, Model and connection fields. Find on Network still lists results with Add. No step names either removed caption. The article has no images. | Leave unchanged. |
| [Fit an electronics board](../../site/content/help/fit-an-electronics-board.md) | Define Board and Edit Board retain their visible names and handlers. The placement, fit and outline images show the Inspector or Build with no repeated tooltip. Neither the steps nor the images depend on that tooltip. | Leave unchanged. |
| [Plates won't slice or send](../../site/content/help/troubleshoot-build-slicing-fails.md) | Slicers, Slice Plates, Add Printer and the Print controls retain their names and conditions. Slicer recovery and connection explanations remain intact. The article names neither removed printer caption and has no images. | Leave unchanged. |

The reminder explicitly allows an accurate article to stay unchanged. No article edits, new screenshots or announcement are needed for these removals.

Local verification: the seven-file changed check passed formatting, lint, documentation links, all 323 site copy pages, TypeScript and 13 related tests across seven files. Browser tests were not run locally. Existing Windows Board quarantines and the empty-discovery browser coverage gap remain unchanged.

## App (tab host)

- `MAX_TABS = 8`: every open scene stays mounted with its own WebGL canvas and agent session, and browsers cap WebGL contexts near 16, so tabs stop well short.
- `CLOSED_LIMIT = 10` closed scenes can be reopened with ⇧⌘T.
- `FIRST_TAB = 'main'`: agent callers with no workspace id (bench, parts generator) talk to this tab.
- Tab ids are new per tab, but the first tab's scene id is the fixed `my-robotics-design`; other scenes get `newSceneId()`.
- `blankSeed` numbers new scenes against open tabs and the tabs being closed in the same action, so a replacement for the last tab never reuses a name.
- Sidebar toggle position: 8px after the stoplights' bounding box (x 19–79). Without stoplights (browser, full screen) it centers on the rail column (x = 26, so `26 - 14`).
- Scene events carry their tab's `workspaceId`. Requests without one (dev tools) go to the scene in front. A request for a closed tab is answered with an error so the MCP call doesn't hang.
- Old saved scenes with robots imported before imports captured the maker's data (masses, centres of mass, limits) are upgraded from their descriptions at startup, one at a time, and saved back in place with `keepUpdatedAt`.
  - The save sends no thumbnail: the backend would copy it over `ai-reference/preview.png`.
- `captureFront` stores a preview frame of the scene in front before it goes to the back, because a paused viewport can't be read cheaply later. `refreshPreview` renders on demand for a background tab.
- Closing the last tab leaves a blank one. Its Undo removes it again only if it's still untouched.
- When the tab in front closes, its right neighbour comes forward, or the left one at the end.
- After a close or reopen, the newly active scene mounts its handle one render later, so the follow-up call runs in a `setTimeout`.
- Duplicate copies the scene, not the agent conversation, which stays with the original.
- Tab keys (⌘T, ⌘W, ⌃Tab…) work while typing. ⌘9 is always the last tab, like a browser.

## SceneWorkspace

### Lifecycle and host handle

- `aliveRef` goes false when the tab closes, so a run that finishes later never starts a queued message in a closed scene.
- The dev `__studio` hook (bench harness) always points at the scene in front. It exposes `sceneRecord`, `meshByColor` (solid triangles in the world frame, grouped by color, for the parts pipeline), `importRobot`, `robotPreview` (used by `tools/robots/previews.mjs`) and `load`.
- `hostRef` holds the latest closures while the handle object given to App stays stable, so App never re-registers.
- The memo comparator lets a background scene skip app-wide changes. Its own state still renders, and it catches up when it comes to the front.
- Joint ids: scenes saved before robots got unique joint ids are renumbered on open (`normalizeProject`).
- `copyName` produces “Sprout copy”, then “Sprout copy 2”… so library names stay unique.
- `pristine` in `WorkspaceMeta` means untitled, empty and never used: only then can opening a library scene reuse the tab.

### Undo history

- A `Snapshot` holds parts, joints and the pose. Joints belong to their parts: deleting parts deletes their joints, and undo brings both back.
- `live` edits (scrub, drag, typing) update the scene without history. `base` is the snapshot taken when the live edit began, and the next committed edit records one step back to it.
- `restoreJointsRef` and `restorePoseRef` put joints and pose back without recording a step. `restorePoseRef` is set after `usePosing` exists, hence the ref.
- Pose edits less than 700 ms apart fold into the step that started them (`lastPoseEditRef`).
- The upgrade of old imported robots also rewrites the undo history (`docRef`), so undoing never brings back a robot without its data. `upgradeMissingRef` remembers robots whose source wasn't found, so they aren't retried until restart.
- `partsRef` / `projectRef` / `docRef` exist so async agent work and double commits (Enter, then blur) read the latest state, not a stale closure.

### Selection

- `handleSelect`: a plain click on the canvas selects the part's whole group. The double-click `drill` selects just that part. Once inside a group, a plain click on another member selects that member. In Layers a plain click always targets the row itself.
- The Pose tool selects just the part. Clicking another robot selects all of it first; a click on the already selected robot picks a joint.
- Select All skips hidden parts and hidden reference photos.

### Context menu and clipboard (platform quirks)

- `TRACKPAD_TAP_GRACE_MS = 400`: a two-finger tap at the start or end of a trackpad scroll, or one that stops momentum, registers as a secondary click. A right-click within 400 ms of the last canvas wheel event is ignored. `lastWheelRef` records it.
- `menuPressRef` tracks a secondary press. On macOS `contextmenu` fires on press, so the menu waits for the release and opens only if the pointer barely moved. On Windows and Linux it fires after release, so the release records whether the press moved. A keyboard-triggered menu has no press.
- `lastKeyEditRef`: ⌘Z / ⌘A run from the keyboard record their time, so the native Edit menu doesn't repeat the same key. Undo, Redo and Select All stay registered with Electron so text fields keep native editing.
- The module-level `partsClipboard` is shared by every tab. The system clipboard holds only `application/x-basecase-parts` as a marker, so ⌘V pastes parts only while nothing newer was copied.
  - A cut, or a paste into another scene, lands in place first. Repeats step by 15 mm (`inPlace` set and `pastes` map).
- ⌘K's Copy and Cut run `execCommand` while the palette still has focus, so `copyViaCommand` sets `forceCopyRef` to let the copy handler act despite the focused field. Text fields and open sheets otherwise keep native editing (`skip`).

### Agent

- The Claude vision input is 1568px on the long edge. Larger only costs time, so uploads are downscaled to it.
- `agentBusyRef` mirrors `isAcpBusy` synchronously. Without it, a message sent in the gap before React re-renders would start a second run instead of steering the first.
- A queued message stays out of the transcript until it sends (`LaneFlags.queued`), so a chat message never carries a queued or unsent state. Stop pauses the queue instead of dropping it.
- A reopened conversation sets `pendingResumeRef`, and the next prompt resumes the ACP session first.
- A conversation lives in one scene: `studio.focusChat` shows the tab that already has it.
- `TRANSCRIPT_UPDATES`: only thought, message, tool call, tool call update and plan updates create a reply. Session metadata (commands, modes, usage) must not show as an empty reply.
- A finished run saves the conversation. A scene in the background reports “done” through `notify`.
- `agentQueueRef` serializes agent ops so parts appear one by one with the cursor leading. Each op waits 260 ms (add) or 160 ms (other) for the cursor to arrive, then 30 ms for React to commit so the next op reads fresh parts.
- One undo step per tool call: all ops but the last are `live`, the last commits.
- `agentFollowRef` keeps the camera following the agent until the user moves the view.
- Joint definitions from the agent take pivot and axis from the servo's real output (`servoOutput`) unless given.
- Setting a pose with a name already used on the same robot replaces the saved one.

### Robots and parts

- Imported robot joints get unique ids against the scene's existing ones (a second robot from the same maker would clash).
- Every import from a link renders its preview only after the robot is in the scene, so a window in the background never holds the import up.
- A dropped robot stands where it landed. Otherwise it goes beside what's in the scene (the import centres it on the origin). A drop already put it where the user is looking, so only the non-drop path sets `frameNextRef`.
- A catalog hand with a published description goes in as the articulated model. If the download fails, the fixed catalog mesh goes in instead.
- Hardware parts are named by spec (“M3 × 10 Socket Head Screw”), so duplicates are normal. Changing hardware size or length keeps the part's bottom in place. The color follows the finish unless it was set by hand (compared to `hardwareColor` of the old spec).
- Dropping a catalog item uses `at = [x, surfaceY, z]`. Hardware drag payloads are `hardware:type|size|length`.
- Library saves keep each part whole (`node.part`). Inserting a model saved from a scene recreates real parts under the model's name. Older saves come back as blocks, with a toast saying CAD shapes weren't saved.
- `resaveScene` (rename, duplicate, delete-undo) sends no thumbnail: the backend copies it to `ai-reference/preview.png`, which must keep showing the scene saved last. Library thumbnails render from the parts instead.
- Renaming a scene that is open in a tab renames the tab too, so its next save keeps the name.
- A boolean with several parts uses the first as the base. With one part, Subtract uses every visible Cutout that overlaps it.
- `handleMoveSelection` takes an absolute target computed from the latest parts, so Enter then blur can't move the selection twice.
- Drop to Floor: when every selected part is grouped, the selection lands as one piece instead of each part falling flat.
- ⌘F opens Parts and then retries a few frames to focus the search, because the field mounts with the Parts view.
- Simulate tab shows only while the scene has joints. Leaving the Pose tab (or closing the panel) returns the tool to Move. Turning the Sculpt setting off leaves the tool.

### Layout

- The title bar actions are centered on y = 23 (not 22) and end in line with the inspector card's content (8 + 12 px).
- Inspector aside width includes the 8px gap before the card, so collapsing closes the gap, and the resizer sits in it. `PanelTabs` is given `panelWidths.right - 16`, the card less its 8px padding.
- The rail's open view collapses the sidebar like an activity bar; any other opens it.
- Canvas card: a near-transparent white ring overlay (`z-10`, `pointer-events-none`) separates it from the chrome. The active scene tab opens into the canvas's top edge.
- Dropped catalog payloads that aren't ours (other drag types) are ignored.

## AcpStudioPanel (agent panel)

- `MAX_IMAGES = 20` images go inline with a message. More images and other files go as evidence.
- The picker can be opened from elsewhere (Attach Images in ⌘K) by incrementing `attachRequest`. The component compares to the last value so it doesn't open on mount.
- Attached images keep the order they were picked in (`Promise.all` over the inline set).
- Follow-the-bottom (`stickRef`):
  - Scrolling a nested scroller (code blocks, `data-inner-scroll`) doesn't count until it reaches its top.
  - Back within 4px of the bottom resumes following.
  - Dragging the overlay scrollbar (`data-scrollbar-drag`) unsticks it.
  - Content also grows on its own (thoughts expanding, images loading), so the follow runs on content size changes, not only on new messages.
- `COLLAPSED_PX = 212` is about 9 lines for a long user message.
- Old saved chats have no `segments`: they're rebuilt in a simple order (thoughts, text, tools).
- A live thought already says “Thinking” in its own header, so the status line is hidden when the last segment is a thought.
- `ThoughtBlock` keeps `override = null` until the user toggles it (open while live, folded once done). A layout effect keeps the live window on the newest line.
- `toolLabel` returns `null` to hide a step. A URL parse failure falls back to the raw text.
- `SHIMMER_TEXT` (transparent text with a gradient clipped to it) goes on the title alone, never around children with `opacity`: Chromium paints those in their own layer, the gradient never reaches them, and their text turns invisible while still taking space. A running step's detail did this and left blank lines in the feed.
- `CyclingPlaceholder`: each example ends by fading out, and that animation end advances the index. `key={exampleSet}` restarts from the first example when the set changes. Under reduced motion there is no animation and no cycling.

## AgentCursor

- Follows a 3D point, projected each frame, so it stays glued to the part while orbiting.
- Easing is `cur += (target - cur) * 0.16` per frame: quick start, soft landing.

## Annotations

- Pins update by direct style writes every frame (no React re-render).
- Shown pins: open threads plus the active one even if resolved.
- The thread card focuses its input after `requestAnimationFrame`, so it's positioned first.

## BuildPanel

- `purchaseCache` is module-level: purchase records are app-wide, so every Build tab shares one copy.
- Mesh measurements are taken after the viewport renders the new parts and settle before measuring.
- Run Checks sets its state, then runs the sweep in a `setTimeout`, so the button shows its state before the sweep blocks the thread.

## HardwareConfigurator

- `FINISH_ORDER` is the same for every type, so switching the head never moves the chips.
- Type tiles render at the default length, so scrubbing the length doesn't re-render every tile.
- `StockStrip` scrolls with the trackpad or Shift-scroll and centres the current length. It jumps on first show and glides after. Its edge fades only while lengths are hidden past it.

## ImportRobotSheet

- The folder picker uses `webkitdirectory`, which isn't in React's types, hence the `@ts-expect-error`.

## Inspector

- Material values are stored (they feed the AI brief); labels are for people.
- Multi-selection position and size are the selection's bounds, like Figma.
- `wrapDegrees` wraps rotations to (−180, 180] so they read naturally.
- Image planes keep their aspect ratio: editing width or height changes the other.
- `GroupName` commits once on Enter or blur.

## LeftSidebar, LibraryPanel, PartsPanel

- Sidebar aside width includes the 8px gap after the card, like the inspector.
- Layers: an empty scene returns no Layers content at all.
- Library: older models carry descriptions the app wrote (“Saved from 52 parts”, “Saved from scene (box)”, “3D model generated via ACP …”). `modelNote` hides them everywhere a description is read, since the subtitle and Parts already say it. The hover card is suppressed while renaming so it doesn't cover the field. Thumbnails and sizes use only solid, visible parts.
- Parts search:
  - Words under 3 characters must start a word (“5” finds “Pi 5”, not “65 mm”). Longer words can sit anywhere (“3215”).
  - Size queries parse “m3x12”, “M2.5 × 8”, “m3 12mm”, “608” into size, length and leftover words. A size turns hardware hits into that exact part.
  - A hardware match uses only its own type's label, so “flat” finds countersunk screws, not every screw.
  - Group and family words (`GROUP_WORDS`, `FAMILY_WORDS`) rank a match higher (“servo” → servos first).
  - Scoped search covers hardware by type, not by spec, since a size in the query makes a new variant.
  - Robots and object categories join the same ranked list (`insertSearch.ts`). A robot gets +0.5 so a whole robot outranks the parts named after it, and +20 when a query word names robots. Object categories match only whole words, singular or plural, because substring matching put Tools (“screwdrivers”) under “screw” and Appliances (“washers”) above washers.
- `lastSpecByFamily` is module-level, so coming back to a family keeps the last spec.
- The hardware family default item and Parts only list real components and hardware (`inParts`).
- Robot tiles try preview sources in order, moving to the next when one fails to load: shipped `public/robots`, then the remembered import preview.

## SceneTabs

- `press` stores `dx` in a ref because pointerup can arrive before the drag state renders.
- `settling` is set on drop so tabs that don't need to slide drop their drag offset at once.
- `initialIds`: tabs present at launch don't play the grow-in animation. The class is kept on later tabs because it plays only once, on mount.
- Layout math uses offsets, which ignore transforms, so positions stay put while tabs are being dragged. A neighbour makes room once the dragged tab's leading edge crosses its middle.
- Slide animation: the new start position is applied before animating (forced layout), then it transitions to the slot.
- Edge fades are measured from layout offsets, not `scrollWidth`, which counts tabs mid-slide or mid-drag as overflow.
- While one preview card is open, neighbours swap in at once.
- Tab width is a definite `width: 180` with `flexShrink: 1` and `minWidth: 96`, not just flex-basis, so the strip sizes to full tabs and then shrinks them to fit.

## Viewport3D

- Wheel/pinch needs a non-passive listener so a pinch doesn't zoom the whole page.
- Marquee select runs in the capture phase so it can disable OrbitControls before OrbitControls sees Shift and pans.
- Hit-test for the marquee: a part counts if a sampled vertex lands in the box, or a ray through the box hits it, so round parts select by silhouette and big parts select from inside.
- Setup effect runs once, so callbacks go through `callbacksRef` and gizmo/snap state through refs. `applySnaps` reads refs only.
- Pose tool: the joint gizmo is a single-axis, local-space ring or arrow. Leaving it must reset `showX/Y/Z` and space, hence the explicit undo of that setup in `attachGizmo`.
- `withRest` runs a function with every part in the modeled pose, then restores the posed one. Measurements, interference and sweeps use it. `toRest` maps an edit made while posed back to the modeled pose.
- The sweep (`sweepClashes`) skips pairs that already clash in the modeled pose (those belong to `check_scene`), and treats the floor as an obstacle.
- `servoOutput` takes the centre of the topmost cap of the servo mesh. Catalog servos are oriented output-up.
- `partTriangles` removes position and rotation but keeps scale, so print orientations use the model's own axes.
- Review captures hide reference photos (they'd confuse comparison), add a headlight (2.4) and lift the background so dark parts show detail. Silhouette mode renders flat white on black with nothing else.
- Agent view `az:<deg>,el:<deg>` converts agent frame (front −Y, left +X, Z up) to the scene as `(x, z, −y)`.
- Hardware, components and meshes are fixed-size: the scale gizmo never resizes them (`hasFixedSize`).
- Studio lighting: a PMREM room environment so dark plastic shows shape and metal horns don't render black. A fill light just above the camera (0.55) keeps faces turned from the key from going flat black.
- Shadow `normalBias` is about 1.5 shadow-map texels (`(2 * half / mapSize) * 1.5`) so big scenes don't get acne.
- Spawn animation uses easeOutBack with `c = 1.6`: a little overshoot reads as “placed”.
- Unmount calls `renderer.forceContextLoss()` because each open tab holds a context and browsers cap them.
- Sculpting converts a part to a welded sculptable mesh on the fly on its first stroke, and removes its static CAD edge lines so they don't stay stale.
- Only a primary click (`button === 0`) changes selection; a click that misses every part falls back to the ground plane (Y = 0) for annotation pins.
- Shift held turns snapping off (`shiftHeldRef`). Free moves keep 0.1 precision; snapped moves round as before. Shift-dragging a gizmo handle (`transformControls.axis`) is never a box select.
- Simulating: the gizmo becomes a hand (`handRef`) that grabs the selection and pulls it on a spring. Scale mode has nothing to grab. Parts are never changed by the grab.

## ViewportToolbar

- While a shape is dragged out, the Shapes menu fades but stays mounted: removing the drag source cancels the drag.
- `onDragStart` is deferred one `requestAnimationFrame` so the browser captures the drag image first.

## Design system

- `Button` / `IconButton`: tooltips are custom (`Tooltip`), never native `title`.
- `ColorPicker`: tracks `lastEmitted` so the field stays in sync when the value changes from outside (undo) without re-emitting. `PICKER_WIDTH = 248`. It opens left of the field, clamped to the window. A cancelled eyedropper (`EyeDropper` promise rejection) is swallowed.
- `SearchField`: clicking padding or icon focuses the input (Back doesn't). `onMouseDown` prevents default so a click doesn't flash the focus ring.
- `HoverCard`: the 450 ms open delay is slower than a warm tooltip, so passing across a grid doesn't flash cards. While one is open, neighbours still wait 220 ms so crossing a tile toward the card's links doesn't swap it.
- `ImageViewer`:
  - Zoom keeps the point under the pointer fixed.
  - Pointer capture retargets later events to the stage, so what was pressed (`onBackdrop`) is recorded at pointerdown.
  - A plain click on the backdrop closes. A drag doesn't.
  - “Fit” follows window resizes.
- `Kbd` keeps words (“Space”, “Esc”) whole and splits modifier glyph combos into separate caps.
- `NumberInput` evaluates math with a small hand-written parser (numbers, `+ - * /`, parentheses), never `eval`.
- `OverlayScrollbars`: refs and a state setter only, so the scroll listener can keep the first closure. Thumb rects are fixed-position.
- `PanelResizer`: `COLLAPSE_SLACK = 90` px past the minimum collapses. The hit area fills the 8px gap between cards.
- `PanelTabs`:
  - `FADE_PX = 24` is also the room kept between the fade and the current tab when scrolling it into view.
  - The `ResizeObserver` reports once on observe; the first report is skipped, or it would cut the smooth scroll short.
  - The tab row has 2px padding on every side, cancelled by a negative margin, so focus rings aren't clipped.
  - Optical padding: a tab with a menu keeps 11px right padding when idle (1px more than plain tabs, so the label looks centred); with the chevron, 7px, because the glyph carries 3px of air, putting its ink 10px from the edge like the label's.
  - The menu anchors to the whole row, so it opens under the card's first tab, not the pill.
  - The chevron's column grows from zero width, so the pill widens as the chevron fades in from the left.
- `PopoverMenu`: `GAP = { top: 10, bottom: 8, left: 8, right: 8 }` is the space between trigger and menu, and between menu and window edge. Placement is measured before paint and re-run on resize, scroll and content change.
- `Section`: an empty or collapsed section renders only its header, centered between equal paddings. The title is the toggle for keyboard and screen readers; the chevron mirrors it for the pointer.
- `useScrollFade`: a callback ref (attaches whenever the element mounts, also after a panel first renders without it). State changes only when an edge flips, so scrolling doesn't re-render. Image `load` doesn't bubble, so it's listened for in the capture phase. A `ResizeObserver` also watches children, since a child that grows (a tab widening on hover) changes overflow without resizing the container. On `input` (a textarea that grows) it measures on the next frame, never inside the event: the listener runs before React's `onChange`, so a state change there re-renders a controlled textarea with the old text and wipes the keystroke (Shift+Enter needed twice, characters lost as a line wrapped); the next frame also measures after the composer has resized.
- `focusPromptSoon` (`components/agent/`): refocuses the composer on the next frame and sets the caret, unless focus has moved elsewhere. A slash command picked with the keyboard skips it: the composer already has focus, and React setting the new value puts the caret at its end. Scheduling it anyway let the late caret move collapse a selection made in between, so select-all and Delete on the next frame deleted nothing.
- `cursors.ts`: cursors are 32 × 32 CSS px SVGs shipped at 2x in an `image-set` so they stay sharp on Retina. The OS draws them, so they never lag the pointer. The arrow is shared with `AgentCursor`; its tip sits so the 1.5px stroke's outer edge lands on (3, 3). Hotspots: arrow (3, 3), comment pin (3, 27), crosshair (16, 16).
- `icons.tsx`:
  - `Knockout` cuts children out through a mask for filled glyphs. The filled nut's cuts run past the silhouette (`NUT_CUTS`) so they reach its outer edge.
  - Nut: 19 tall, overshooting the sides by 0.25, because corner rounding costs visual mass.
  - Robot ball: r 10.25, overshooting the 2–22 live area, since circles read smaller than polygons of the same box.
  - Filled robot eyes are cut 3.8 × 4.55 (outline eyes are 3 × 3.75): dark holes in a bright shape read smaller than bright strokes.
  - Screw drives: head circle 9.5; recess fills about 60% of the head or it reads as a dot; hex r 5.4, Torx lobes A 12.6 / B 7.8; Pozidriv ribs are 1.5 strokes kept clear of the cross's corners so translucent idle color doesn't double up; the slot stops short of the rim.
- `theme.ts`: `cardPadding = 12` is “1px border + 11px padding” from when cards had a border; keep the total. Stoplights are 14px buttons, 23px apart, measured on macOS 27 (`lightsX: 19`), and `electron/main.mjs` `trafficLightPosition` must match.

## main.tsx

- `html.is-electron` lets the sidebar use native window vibrancy. `html.is-fullscreen` is toggled from the `window:fullscreen` events, since full screen has no desktop behind the window and the chrome must turn solid.

## Windows Routine Reload actionability

[Check 44474977845](https://github.com/JamelHammoud/basecase/actions/runs/44474977845) at `1e4b6bf9963a72b2c2f1625465453f1c4659cac9` completed its Windows browser shard 1 after the repair brief. The Routine-specific recovery declaration in `e2e/firstRoutine.e2e.test.ts` failed both existing attempts at the first Reload click, line 57. Playwright found the button visible, enabled and stable, then exhausted its unchanged 30-second action budget while scrolling it into view. The click was not established as delivered. Clearing the injected crash, the second Reload and restored Routine identity were not reached. The file also reported the existing two-server shutdown warning after the test failures.

Last full green [Check 44391437908](https://github.com/JamelHammoud/basecase/actions/runs/44391437908) passed the Windows recovery declaration in 927 ms and Linux in 1,571 ms. Its test source has not changed since `00ece242f`. No causative merge or changed environment component is established. Classification is a Windows browser actionability failure with an unresolved scroll or dispatch stage. The two existing attempts share one app and injected crash state, so they are not independent observations and establish no rate.

The Routine-specific declaration remains active on every platform. It checks the retained Routine identity, the missing flow during a forced crash, Reload while the failure remains active and recovery after clearing the failure. Both Reload actions now use the button's ordinary Enter activation. This avoids Playwright's automatic pointer scrolling, the stage where the Windows log stopped before delivering a click. The unchanged fallback, mounted-flow, identity and unexpected-error assertions still judge the result. No force click, retry, deadline change or Windows quarantine is added. This targets the demonstrated browser actionability stage and does not establish a measured Windows failure-rate improvement. CI owns browser execution.

`errorBoundary.e2e.test.ts` retains Parts and Canvas region isolation and recovery. Those shared tests do not replace the Routine-specific identity and persistent-failure assertions. Both shared declarations passed on Windows at the failing revision in 9,558 ms for the complete file.

Only named-file checks run locally. CI owns browser execution. Complete failure and previous-green logs are retained in `scratch/failed-windows-e2e-1.log` and `scratch/green-run.log` for the task handoff.

## Context submenu hover and click ordering

[Check 44513988396](https://github.com/JamelHammoud/basecase/actions/runs/44513988396), workload `86969f1d2ac7cab1c105dc809d9daa4fa679922a`, failed only the Linux servo-fault browser declaration. Both existing attempts reached a running try, the Peak torque row and Fault activation. Each then exhausted the unchanged 30-second locator deadline waiting for visible Limp. Applying the fault, recording it and asserting persisted evidence were not reached. The declaration took 67,366 ms across both attempts. The two-server shutdown warning followed the assertion failure and also appears in the preceding successful shard.

The same declaration passed in 10,911 ms in the immediately preceding [Check 44509387028](https://github.com/JamelHammoud/basecase/actions/runs/44509387028), workload `340379e8155ab67a8359d542b6647452a4f82dfe`. The intervening commit changes only Build quarantine data and documentation. `ContextMenu.tsx`, `RunResult.tsx` and the browser declaration also match last full green `d3ee63311358cc0494517acd42328e0bc22e06c8`. No causative merge since green or changed environment component is established.

Classification is an intermittent submenu interaction with a source-established event-order cause. The shared context menu's pointer-enter handler sets the open submenu index. Its click handler toggled that same index to null when already open. A pointer entering Fault before its click therefore opened and immediately closed the submenu, leaving Limp absent. Activation now sets the index directly, the same operation as hover. This repairs every shared context submenu without changing fault physics, recording, menu placement, deadlines or retries.

The existing servo-fault declaration now establishes hover expansion before clicking, checks that clicking preserves expansion and repeats the check after ordinary Enter activation. It retains all live-state, badge, recorded identity, kind, timestamp and unexpected-error assertions. This explicit sequence would close the old submenu at the click. No additional browser launch or test declaration is added. Its existing Windows exclusion remains. Browser execution is left to CI, and no local browser reproduction, same-commit pass or failure-rate measurement is claimed. The repair uses the demonstrated handler conflict rather than quarantining the test.

## Routine recovery selection dependency

The pull request Check selected only `reloads the Routines tab back to its Routine once the failure is gone`. Both attempts failed at the fallback count before Reload, with zero visible Routines fallbacks. The test process took 33.18 seconds and then reported the existing ten-second server shutdown warning. The aggregate check failed solely because `e2e-changed` failed. Its other required jobs succeeded or were correctly skipped.

The recovery declaration relied on the preceding declaration to open Play's Routines tab and create a Routine. Exact-name selection skipped that setup, leaving the tab closed when the crash was injected. This is a deterministic selection dependency, separate from the earlier Windows pointer actionability evidence.

Creation and recovery now form one independently selectable declaration in `e2e/firstRoutine.e2e.test.ts`. It retains every assertion from both declarations and the ordinary Enter activation for both Reload actions. The same app and rover startup serve the complete lifecycle, with no extra launch, wait, retry, quarantine or deadline change. Routine identity is checked only after a non-null Routine and mounted flow have been established. Shared region isolation and recovery remain covered by `e2e/errorBoundary.e2e.test.ts`. Browser execution remains for CI, so no passing browser duration or failure rate is claimed locally.

## Markdown image requests

Issue #1952 identified that shared Markdown used the default image renderer. A reply containing `![Evidence](https://example.com/log?d=scene)` therefore created a remote image request without a click. The default URL sanitizer accepts HTTP and HTTPS but strips data URLs, so an image component alone could not preserve embedded PNGs.

`Markdown.tsx` now renders only `data:image/` image sources. Its URL transform makes that exception only for an image node's `src`, delegating every other URL to `defaultUrlTransform`. Other image nodes use the same browser-link renderer as ordinary links, with alt text or the sanitized URL. Images already inside a link leave their alt text inside that destination, avoiding nested anchors. Refused sources leave plain alt text rather than an anchor without a destination. No app-served evidence exception is needed: `UserMessage` renders attachments separately and `ToolStep` renders viewed tool images separately. Those image components are outside this change.

`Markdown.test.ts` renders the real shared component and checks HTTP, HTTPS, protocol-relative and app-relative image links, empty alt text, linked thumbnails with inline and reference image syntax, embedded PNGs, unsafe schemes, ordinary data links and raw HTML. It also refuses image preload markup for remote sources. `e2e/markdownImages.e2e.test.ts` opens a saved agent reply through the Agent history menu, waits for its inline image and remote link, and checks both intercepted requests and the harness request log. At the 290px panel minimum it measures each link's text fragments against the Markdown container, then checks Tab and Enter open the linked thumbnail's enclosing destination without requesting either remote image. Browser regression execution belongs to CI. This coverage does not exercise a live provider or change tool-result image fetching.

Review validation passed types and 157 related tests across 42 files. The help capture opened a saved reply in a production bundle and recorded the remote link and embedded WebP. Development capture attempts reached the 30-second navigation deadline while source modules were still loading, before opening a saved reply. Those attempts provide no interaction evidence. The minimum-width and keyboard assertions remain for CI, with no browser deadline or retry change.

## Number field unit overlap

The UX audit found that `src/design-system/NumberInput.tsx` positioned every unit absolutely at the right edge while reserving only `pr-7` in the input. Existing callers include `mm/rad` in `components/pose/TendonEditor.tsx`, `N s/mm` in `components/pose/TendonLawFields.tsx` and `frames` in `components/visionLabels/AddFramesSheet.tsx`. Their unit text can exceed the fixed reserved space and cover a long draft. The input element also extends beneath the unit, so input-to-unit separation fails by construction.

The shared fix puts the suffix in a nonshrinking flex slot. It retains scrub labels, focus behavior, number formatting and native horizontal scrolling of drafts longer than the input. No per-caller unit estimates or layout measurements run in the app.

`e2e/numberInput.e2e.test.ts` uses the real primitive and stylesheet. It compares DOM Range text bounds for multi-character labels and units against the input rectangle at 88px, 160px and 272px widths inside a 296px container. Cases cover `mm`, `mm/rad`, `N s/mm`, `frames` and no unit. Long entered values, Escape, arithmetic expressions, arrow stepping, Tab, mixed values and disabled fields share the same fixture. The old absolute suffix fails the input-right-to-unit-left assertion. These browser assertions were authored for CI and were not executed locally, so there is no measured browser failure rate or pixel comparison in this audit.

Review found that the expression case evaluated to the existing value and the Tab case followed an arrow step that had already saved its value. Those assertions could pass without committing a draft. The fixture now commits changed expressions through Enter and Tab and refocuses to verify saved state. It retains the existing field widths and adds tooltip-wrapped scrub labels and external labels through the production `FieldRow`. Compound units and frame intervals use a 266px row, matching the content width at the right panel's 290px minimum after 12px side insets. Bounds assertions include the external label and containing row. Browser execution remains for CI.

Moving the pointer-transparent unit out of the input's bounds also removed click-to-focus over its text. The old absolute unit passed pointer events to the input underneath it. The flex slot passes them to the field container instead. The container now focuses the input when it receives a direct click, preserving unit clicks without intercepting scrub-label or input events. The browser fixture clicks the measured unit text after Escape has blurred the input and checks focus returns, for both scrub and external labels.

The same source audit traced Build verdict and Electrical connections setup, Agent composer and recovery, Inspector selection branches, Parts search and insertion, Play Cases, Routines and Operate, Library models and recordings, Settings panes and shared controls. Separate findings remain outside the suffix fix: `SettingsWindow.tsx` installs a window Escape listener without checking whether a nested dialog is open or restoring and trapping focus, and `library/Tile.tsx` requests a 21px rename field. These are source findings without a browser reproduction in this change. No screen is certified clear across every conditional state by this audit.


## Dimension-edit attempt ownership on Check 46176811374

Windows shard 15 of [Check 46176811374](https://github.com/JamelHammoud/basecase/actions/runs/46176811374), workload `17942cf83e5bda69850ee53e432153031c68de43`, first reaches the unchanged Undo restoration poll at `dimensions.e2e.test.ts:64` and fails. The existing retry reaches the earlier exact request assertion at line 57 and receives two identical `cad-tune` requests instead of one. Both name bracket, wall 3 and workspace main. The second failure does not establish a duplicate request from one edit.

The fixture opens its app once in `beforeAll` and closes it in `afterAll`. Its captured posts therefore survive the failed attempt. Loading the bracket again resets scene geometry, but does not replace that app's posts, browser state or error history. This is a source-established attempt-ownership defect. The browser file has no changes since last full green `04c830ec7de8eabf859ad011c6e143466529daab` in [Check 45076902944](https://github.com/JamelHammoud/basecase/actions/runs/45076902944). A causative product merge or changed environment component is not established, so reverting a later unrelated merge would not repair this fixture.

Each attempt now owns a fresh `appAttempt`, including pending acquisition and teardown. The exact single-request assertion is retained without filtering or clearing the old array. Every recompilation, mate movement, value and Undo assertion remains. The keyboard action uses `ControlOrMeta+z`, matching the platform primary modifier. That substitution alone does not establish the source of the first failed Undo. Existing `tools/testing/harnessLifetime.test.mjs` covers retirement during preparation, late browser acquisition, close-once cleanup and independent attempt state. The browser declaration remains the integrated acceptance boundary. No retry, timeout, exclusion or assertion is changed.

The full assigned nightly inventory remains in [Node-side evidence](node.md#follow-up-failures-on-check-46176811374). The final nine-file named check passes formatting, lint, documentation, TypeScript and all 15 existing harness-lifetime tests in a 182 ms test phase on macOS arm64 with Node 26.13.0. Browser execution remains with CI. No candidate Windows browser pass or full-suite recovery is established by that check. Evidence is `scratch/repair/final-check.log`.


Exact-workload Windows x64 [diagnostic 46179988164](https://github.com/JamelHammoud/basecase/actions/runs/46179988164), durable ticket `2dae874c-afa7-49f1-a63e-89581454e58e`, passes the complete original declaration in 11054.7479 ms within a 74692 ms process. Its verified manifest records Node 26.13.1, four CPUs and image `20261123.321.1`, with one independent process, one worker, zero retries, quarantine off and browser tracing enabled. Studio readiness takes 34571 ms and the closing app snapshot has no console errors. The process log still reports the existing ten-second two-Vite-server shutdown warning after browser closure, despite an empty manifest cleanup array.

This establishes same-revision Windows intermittency for the original Undo completion failure. The passing run uses the old shared fixture and old keyboard chord, so it proves neither candidate execution nor a keyboard cause. It does not exercise a second failed attempt, measure a rate or establish full-suite recovery. The separate request-history contamination remains source-established by the nightly retry and suite-level ownership. The manifest, test report, action trace and full job log remain under `scratch/diagnostics/2dae874c-afa7-49f1-a63e-89581454e58e/` in the task handoff.
