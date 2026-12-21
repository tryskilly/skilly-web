---
title: "How to Crop Video in Premiere Pro (Step by Step)"
description: "How to crop video in Premiere Pro with the Crop effect. Set Left, Top, Right, and Bottom, drag the handles, and reframe a sequence to 9:16."
pubDate: 2026-12-14
updatedDate: 2026-12-21
author: "Mohamed Saleh Zaied"
category: how-to
tags:
  - video-editing
  - premiere-pro
  - beginner
  - creative
canonicalKeyword: "how to crop video in premiere pro"
howTo:
  totalTime: "PT6M"
  tools:
    - "Adobe Premiere Pro"
  steps:
    - name: "Select the clip"
      text: "Move the playhead onto the clip you want to crop and select that clip in the Timeline."
    - name: "Apply the Crop effect"
      text: "Open Window > Effects and apply Video Effects > Transform > Crop. Double-click Crop with the clip selected, or drag it onto the clip."
    - name: "Set Left, Top, Right, and Bottom"
      text: "Open Window > Effect Controls, expand Crop, and set Left, Top, Right, and Bottom. Each value is the percentage of the image to remove from that edge."
    - name: "Drag the on-screen handles"
      text: "Click the Crop name in Effect Controls, then drag the handles in the Program Monitor. Those handles write the same four percentages."
    - name: "Resize only when you mean to scale"
      text: "Motion > Scale changes the size of the whole image. Set to Frame Size fits the entire clip in the sequence by changing Scale, and it does not resample. Scale to Frame Size resamples the clip to the sequence size."
    - name: "Change the sequence for a vertical frame"
      text: "Sequence > Sequence Settings sets Frame Size, for example 1080 by 1920 for 9:16. Sequence > Auto Reframe Sequence, with Target Aspect Ratio set to Vertical 9:16, builds a duplicate sequence that follows the subject."
faq:
  - question: "Is there a Crop tool in Premiere Pro?"
    answer: "No. The toolbar has Selection, Razor, Type, and the other edit tools. It does not have a Crop tool. Crop is an effect under Window > Effects, then Video Effects > Transform > Crop."
  - question: "Why don't the crop handles show up?"
    answer: "Click the word Crop in Effect Controls while the playhead is on the selected clip. The box you get when Motion is selected is Position and Scale. That one resizes the whole shot."
  - question: "What is the difference between cropping and Set to Frame Size?"
    answer: "Crop removes a percentage from each edge. Set to Frame Size, on the clip's right-click menu, changes Motion > Scale so the entire clip fits the sequence, and it does not resample the image. Scale to Frame Size resamples the clip to the sequence size and leaves Scale at 100%. If the menu says Fit to Frame, that command fits the whole clip inside the frame."
  - question: "How do I crop a video to vertical 9:16?"
    answer: "Change the sequence, not just the clip. With the sequence open, choose Sequence > Sequence Settings and set Frame Size to a 9:16 pair such as 1080 by 1920. Or select the sequence in the Project panel and choose Sequence > Auto Reframe Sequence, then set Target Aspect Ratio to Vertical 9:16. Cropping the sides of a 16:9 sequence leaves the sequence 16:9."
  - question: "Where is Feather on the Crop effect?"
    answer: "In current Premiere, Edge Feather is its own effect under Video Effects > Transform. Amount sets the width of a soft black border. If your Crop effect still has an Edge Feather row, that build is older, and that row does the same job."
  - question: "Can Skilly crop the clip for me?"
    answer: "Skilly points at the control. It never clicks, and it never moves your cursor. Hold Control+Option and ask where the Crop effect is. You drag the handle."
relatedArticles:
  - premiere-pro-effects-and-color-grading
  - premiere-pro-tutorial-for-beginners
midCta:
  moment: "Can't find Crop in the Effects panel? Ask \"where's the Crop effect?\" and Skilly points at Video Effects, then Transform, then Crop."
  landerHref: "/premiere-pro/"
  landerLabel: "AI for Premiere Pro"
stuckCta:
  moment: "Still looking at the Scale box? Ask Skilly to point at the Crop name in Effect Controls."
  landerHref: "/premiere-pro/"
  landerLabel: "AI for Premiere Pro"
---

To crop a clip in Premiere Pro, skip the toolbar. Select the clip, open **Window > Effects**, and apply **Video Effects > Transform > Crop**. In **Effect Controls**, **Left**, **Top**, **Right**, and **Bottom** are the percentage of the picture to remove from that edge. Click the name **Crop**, then drag the handles in the Program Monitor.

That is the crop. The rest of this page is the part where the handles turn out to be Scale, and the part where a vertical video means changing the sequence, not shaving the sides of a 16:9 frame.

The names were checked on 2026-12-14 against Adobe's [Transform effects](https://helpx.adobe.com/premiere/desktop/add-video-effects/effects-and-transitions-library/transform-effects.html) page (updated November 24, 2026), the [Auto Reframe sequence](https://helpx.adobe.com/premiere/desktop/add-video-effects/commonly-used-effects/add-auto-reframe-effect-to-a-sequence.html) steps, and the [sequence aspect ratio](https://helpx.adobe.com/premiere/desktop/edit-projects/intro-to-editing/set-the-aspect-ratio-of-a-sequence.html) page.

<!-- skilly-top-cta -->

## How to crop video in Premiere Pro, step by step

1. **Select the clip, with the playhead on it.** The effect applies to the selected clip. The Program Monitor shows the frame under the playhead. When those are the same clip, you watch the crop happen.
2. **Open the Effects panel.** **Window > Effects**. It is often a tab beside the Project panel. The search box at the top is the short path: type `crop`.
3. **Apply Video Effects > Transform > Crop.** Double-click **Crop** with the clip selected, or drag it onto the clip. **Auto Reframe** lives in that same Transform folder. That effect follows a subject into a new aspect ratio. The one that trims edges is **Crop**.

<!-- skilly-mid-cta -->

4. **Open Effect Controls.** **Window > Effect Controls**, clip still selected. Expand **Crop**.
5. **Set Left, Top, Right, or Bottom.** Each number is the percentage of the image to remove from that edge. Left at `10` takes 10% off the left. A side at `100` removes that entire edge. Opposite sides that add up to 100 or more remove the picture.
6. **Drag the handles if you would rather see it.** Click the word **Crop** in Effect Controls, then drag an edge in the Program Monitor. The handle and the number are the same control.

## The Premiere crop tool

People look for a Crop tool next to the Razor. Premiere's toolbar doesn't have one. The tools along the Timeline are Selection (V), Razor (C), Type (T), and the trim tools. Crop is an effect you apply, the same way you apply Warp Stabilizer.

If the Effects panel is missing, **Window > Effects** opens it. If the search box returns nothing, clear the search and open **Video Effects > Transform** by hand. Crop is in that folder.

## When the crop handles don't appear

You drag a corner and the whole shot gets bigger. That box is **Motion**, the Position and Scale controls. Crop's handles show up only when **Crop** is the effect selected in Effect Controls.

1. The playhead has to sit on the clip.
2. The clip has to be selected in the Timeline.
3. In Effect Controls, click the name **Crop**. Not the clip name at the top, and not Motion.

<!-- skilly-stuck-cta -->

**Window > Effect Controls** opens the panel when it isn't on screen. **Window > Properties** also lists the effects on the selected clip. The handles in these steps are tied to the Crop name in Effect Controls. Click that name, then look at the Program Monitor again.

## Feather the cropped edge

Current Premiere keeps **Edge Feather** as its own effect under **Video Effects > Transform**, beside Crop. It draws a soft black border. **Amount** is how wide that border is. A small Amount takes the hard cut off a crop, which helps when the clip sits on a higher track and you can see another shot around it.

If Crop itself still has an **Edge Feather** row, the build is older. That row is the same job. Use it, and leave the separate effect off.

**Fit** and **Fill** sit on the Crop effect in the current reference. They change how the cropped image sits in the sequence frame. Compare the two in the Program Monitor and keep the one that frames the subject. With the crop left as a trim, the removed area is empty: black on the bottom video track, or the clip underneath if this shot is on V2 or higher.

Older builds put a **Zoom** checkbox on Crop instead of Fit and Fill. Zoom scales the cropped area up to fill the frame, and it can stretch the picture when the four edges aren't even. Fit and Fill are the controls to look for now.

## Cropping, scaling, and Set to Frame Size

A crop throws away edges. Scale changes the size of the whole image.

**Motion > Scale**, under Motion in Effect Controls, enlarges or shrinks everything, including the part you meant to keep. The corner handles you see when Motion is selected are that Scale box. Shift-drag a corner when you want the proportions to stay put.

**Set to Frame Size** is the right-click command on a Timeline clip. It sets Motion > Scale so the whole clip fits inside the sequence, and it does not resample the image. **Scale to Frame Size**, in that same menu, resamples the clip to the sequence's pixel size and leaves Scale at 100%. Scale it up again after that and you are enlarging the resampled frame. Adobe's [Motion effect page](https://helpx.adobe.com/ie/premiere-pro/using/motion-position-scale-rotate-clip.html) draws the same line: Set to Frame Size does not resample, and Scale to Frame Size does.

If the right-click menu says **Fit to Frame** and **Fill Frame** instead, Fit is the command that shows the whole clip inside the frame. Fill covers the frame and hides whatever doesn't fit. Neither one is the Crop effect.

A 16:9 clip in a square sequence, after Set to Frame Size, shows the entire shot and the empty bars around it. That is a fit. A crop is how you drop the edges instead.

## Keyframe a crop

The stopwatch next to a Crop value is Toggle Animation, the same control as on Opacity.

1. Select the clip and expand Crop in Effect Controls.
2. Move the playhead to the first frame of the move.
3. Click the stopwatch next to Left, Top, Right, or Bottom. The number you have is the first keyframe.
4. Move the playhead and change the number. Premiere adds the next keyframe.
5. Play across the two points. A crop that clears a logo on frame one can eat a face a second later, so watch the middle, not only the keyframes.

## Crop to vertical

Shaving the left and right of a 16:9 sequence does not make a vertical video. The sequence is still 16:9, with empty space where the crop removed the picture. The frame itself changes in Sequence Settings, or Premiere builds a new frame with Auto Reframe.

**Sequence Settings.** With the sequence open, choose **Sequence > Sequence Settings**. Frame Size is a width and a height, and Premiere shows the aspect ratio from those two numbers. A 1920 × 1080 sequence becomes 9:16 when Frame Size is **1080** horizontal and **1920** vertical. The clips are not cropped by that change. A landscape shot then sits in a taller frame, with bars, until you scale it or reframe it. For a new sequence, the same fields are under **File > New > Sequence**, on the Settings tab.

**Auto Reframe.** Select the sequence in the Project panel, then **Sequence > Auto Reframe Sequence**. Set **Target Aspect Ratio** to **Vertical 9:16**. **Motion Tracking** is **Slower Motion** for a talking head, **Default** for most shots, or **Faster Motion** when the subject is actually moving. **Clip Nesting** is the optional checkbox for a sequence that already has motion keyframes you want to keep. Premiere makes a duplicate sequence, saves it in the **Auto Reframe Sequences** folder, and puts the Auto Reframe effect on every clip. The keyframes are ordinary keyframes after that. Nudge them in Effect Controls if the face drifts.

One clip, not the whole timeline: apply **Video Effects > Transform > Auto Reframe** to that clip. The sequence command is the one that reframes every clip in one pass.

## Do it hands-free with Skilly

The path is short until the Effects panel is a tab you can't find, or the Program Monitor is showing Scale handles.

[AI for Premiere Pro](/premiere-pro/) is the voice tutor for this app. Hold **Control+Option** and ask out loud, something like "where's the Crop effect?" [Skilly](/) looks at your Premiere window, answers in voice, and points at the control. It never clicks, and it never moves your cursor. Premiere Pro is one of the bundled skills. 15-minute trial, no card. macOS 14.2 or later. If you have used Clicky on Windows, [a Clicky alternative](/vs/clicky/) is the Mac comparison.

Worth asking while the panels are open:

- "Where's the Crop effect?"
- "Why am I seeing Scale handles?"
- "Where is Sequence Settings?"

## Keep going

- [Premiere Pro effects and color grading](/learn/premiere-pro-effects-and-color-grading/): the Effects panel, the Properties panel, and keyframes.
- [Premiere Pro tutorial for beginners](/learn/premiere-pro-tutorial-for-beginners/): the full curriculum, from the workspace to export.
