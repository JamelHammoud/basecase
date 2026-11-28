---
title: Import a captured world
date: 2026-11-14
collection: simulate-and-train
type: task
covers:
  - src/cases/worldImport.ts
  - src/cases/worldImport/limits.ts
  - src/cases/worldImport/geometry.ts
  - src/cases/worldImportClient.ts
  - src/cases/importedWorld.ts
  - src/components/cases/NewCaseCard.tsx
  - src/workspace/worldImport.ts
  - src/workspace/useCanvasDrop.ts
  - src/three/viewport/importedWorld.ts
  - src/cameras/capturedWorld.ts
  - src/cameras/liveStage.ts
  - src/cameras/streamPace.ts
keywords:
  - Marble
  - World Labs
  - Polycam
  - Scaniverse
  - Luma
  - Gaussian splat
hub_the_design_agent_order: 145
hub_the_design_agent: |
  In a [captured world](/help/import-a-world), the agent's simulation camera shots show the Case's splat or mesh. It sees the same place as the live camera tiles when it [drives the robot](/help/watch-what-the-robots-cameras-see#let-the-agent-look).
---

Bring a captured or generated place into a Case so your robot can drive through it at true size.

The capture must have a GLB, glTF or OBJ collider mesh. A splat alone can't supply the floor or walls.

1. Open a scene with a robot.
2. Press [[⌘K]], choose **Import World**, and select the world's GLB, glTF or OBJ collider and its companion files. You can also drop a collider together with its SPZ or Gaussian PLY splat and any texture folders onto the canvas.
3. In **New Case**, choose a goal for the robot. The world is already picked under **World**, named after the collider file.

![New Case with Kitchen picked as the World and Reach a Spot chosen](/help/import-a-world/new-case.png)

4. Set the goal's distance and time.
5. Click **Make Case**.

![A rover in an imported kitchen world with its Case goal](/help/import-a-world/kitchen.png)

6. Click **Try It**, then drive with [[W]], [[A]], [[S]] and [[D]].
7. Click **Stop Try** to save the result.

A mesh without a splat shows its own colors or textures. Keep every linked file inside the dropped set, because Basecase doesn’t download missing resources.

World files can total up to 64 MB, with up to 200,000 collider triangles and 1,000,000 splat points. Basecase reads the world as meters unless its largest extent is at least 1,000 units, which it reads as millimeters. It levels the largest upward-facing plane to the floor.

These limits apply to captured worlds. To bring a model in as editable parts, use **Import** or drop it without a splat. Model imports have no captured-world size or triangle limit.

The canvas, camera tiles and exported dataset videos show the imported splat, or the mesh when there is no splat. Depth and [camera visibility comparisons](/help/compare-camera-placements) follow the collider.

![The Scene camera tile beside a rover in Kitchen](/help/import-a-world/camera-tiles.png)

To keep camera videos from passed tries, follow [Export a LeRobot dataset](/help/export-a-lerobot-dataset).

For a RoomPlan JSON capture, follow [Import a scanned room as a Case world](/help/import-a-scanned-room). Continue with [Try a Case](/help/try-a-case) to record another run.

For scans in an imported ROS recording, use **Make World** from the **Map** row's menu in **Layers**. It opens **New Case** with the reconstructed world selected. A planar scan's floor and 1 m obstacle height are estimates, labeled under **World**. Follow [Map a robot run](/help/map-a-robot-run) for the steps and limits.
