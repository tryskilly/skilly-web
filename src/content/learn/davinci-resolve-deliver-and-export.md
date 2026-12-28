---
title: "DaVinci Resolve export: Deliver page step by step"
description: "DaVinci Resolve export on the Deliver page: Shift+8, YouTube 1080p, file name and location, Add to Render Queue, then Start Render."
pubDate: 2026-06-29
updatedDate: 2026-12-28
author: "Mohamed Saleh Zaied"
category: how-to
series: "DaVinci Resolve"
lessonNumber: 7
tags:
  - video-editing
  - color-grading
  - davinci-resolve
  - beginner
  - creative
canonicalKeyword: "davinci resolve export"
howTo:
  totalTime: "PT6M"
  tools:
    - "DaVinci Resolve"
  steps:
    - name: "Open the Deliver page"
      text: "Click the Deliver button at the bottom of the interface, or press Shift+8. Shift+7 opens Fairlight, not Deliver."
    - name: "Pick a render preset"
      text: "In Render Settings on the left, choose YouTube 1080p for HD web delivery. For 4K, open the YouTube resolution menu and choose 2160p."
    - name: "Set the file name and location"
      text: "Type a File Name, then click Browse next to Location and choose the folder. A job cannot go to the Render Queue without a location."
    - name: "Choose the range"
      text: "Leave the Deliver timeline on Entire Timeline for the full edit, or set In and Out points to export only a section."
    - name: "Add to Render Queue"
      text: "Click Add to Render Queue at the bottom of Render Settings. The job appears in the Render Queue on the right."
    - name: "Start Render and check the file"
      text: "In the Render Queue, click Start Render. When the job finishes, open the file from the location you set and play it."
faq:
  - question: "How do I export from DaVinci Resolve?"
    answer: "Open the Deliver page with the Deliver button or Shift+8. Choose a preset such as YouTube 1080p, set File Name and Location, click Add to Render Queue, then click Start Render. File > Quick Export is the shorter path when you only need one file and do not need the queue."
  - question: "Why does Shift+7 not open Deliver?"
    answer: "Shift+7 opens the Fairlight page. Deliver is the last page tab, and the shortcut is Shift+8. You can also click the Deliver button at the bottom of the window."
  - question: "Do I need DaVinci Resolve Studio to export?"
    answer: "No. The Deliver page, YouTube presets, Add to Render Queue, and Start Render all work in the standard version of DaVinci Resolve. Studio adds other tools; it is not required for this export."
  - question: "Where did my exported file go?"
    answer: "It is in the folder you set in Location, under the File Name you typed. If Location was empty, Resolve asks for a destination when you click Add to Render Queue. After the render finishes, open that folder and play the file."
relatedArticles:
  - davinci-resolve-audio-and-fairlight
  - davinci-resolve-tutorial-for-beginners
  - how-to-add-text-in-davinci-resolve
midCta:
  moment: "Ask \"where's Add to Render Queue?\" and Skilly points at that button on the Deliver page."
  landerHref: "/davinci-resolve/"
  landerLabel: "AI for DaVinci Resolve"
---

To export from DaVinci Resolve, open the **Deliver** page, choose a preset such as **YouTube 1080p**, set the file name and folder, click **Add to Render Queue**, then click **Start Render**. The file lands in the folder you picked.

That is the whole job for one finished timeline. The steps below are the same path, with the panels named so you can find them. Labels were checked on 2026-12-28 against Blackmagic Design's [DaVinci Resolve 20 Beginner's Guide](https://documents.blackmagicdesign.com/UserManuals/DaVinci-Resolve-20-Beginners-Guide.pdf) and [Colorist Guide](https://documents.blackmagicdesign.com/UserManuals/DaVinci-Resolve-20-Colorist-Guide.pdf).

> **Lesson 7 of the DaVinci Resolve curriculum.** Before this: [Audio and Fairlight](/learn/davinci-resolve-audio-and-fairlight/). This is the final lesson in the current sequence.

## DaVinci Resolve export, step by step

1. **Open the Deliver page.** Click **Deliver** at the bottom of the window, or press **Shift+8**. Shift+7 opens Fairlight. If the mixer is on screen, you are on the wrong page.
2. **Find the two panels.** **Render Settings** is on the left. **Render Queue** is on the right. You set the job on the left, then send it to the queue.
3. **Choose a preset.** At the top of Render Settings, pick **YouTube 1080p** for a 1920×1080 web file. The Resolve 20 guides show that preset as MP4, H.264, and AAC audio, at the timeline frame rate. For 4K, open the YouTube resolution menu and choose **2160p**. Use **Custom** only when you need a setting the preset hides.
4. **Name the file and pick a folder.** Type a **File Name**. Click **Browse** next to **Location** and choose the folder. Blackmagic's Colorist Guide is blunt about this: a job cannot be sent to the Render Queue without a location.
5. **Choose the range.** On the Deliver timeline, leave **Entire Timeline** selected to export the full edit. Set In and Out points when you only want a section.
6. **Click Add to Render Queue.** The button sits at the bottom of Render Settings. The job appears in the Render Queue on the right. If you skipped Location, Resolve asks for a folder now.
7. **Click Start Render.** The button is in the Render Queue. The job shows progress while it writes the file. When it finishes, open the folder from Location and play the file.

<!-- skilly-mid-cta -->

If Resolve warns that the export resolution is higher than the timeline, that is the upscale warning from the Colorist Guide. For a faithful file, keep the export at the timeline resolution or lower, unless you meant to upscale.

## Quick Export, when you only need one file

**File > Quick Export** works from other pages. Pick a preset, click Export, then choose the folder and file name. Use Deliver when you want the queue, a custom range, or the extra audio and file settings. Quick Export is the shorter door. Deliver is the one this lesson teaches.

## Settings worth a glance before you queue

You do not have to rebuild the YouTube preset. After you pick it, check three things:

- **Resolution** matches the timeline, unless you chose a lower size on purpose.
- **Frame rate** is Timeline Frame Rate.
- **Format and codec** are the ones the preset filled in. For YouTube 1080p in the Resolve 20 guides, that is MP4 and H.264.

**Normalize Audio** is on the same panel if a platform asked for a loudness target. Leave it off unless you were given a spec.

## Do it hands-free with Skilly

The buttons are small, and Deliver is easy to miss when Fairlight is one tab away. [AI for DaVinci Resolve](/davinci-resolve/) is the page for that. Hold Control+Option and ask "where's Add to Render Queue?" [Skilly](/) looks at your Resolve window, answers out loud, and points at the button. It never clicks, and it never moves your cursor. 15-minute trial, no card. macOS 14.2 or later.

## Keep going

This is the last stage of the **[DaVinci Resolve beginner curriculum](/learn/davinci-resolve-tutorial-for-beginners/)**. Previous: [Audio and Fairlight](/learn/davinci-resolve-audio-and-fairlight/). If the export is waiting on a title, use [how to add text in DaVinci Resolve](/learn/how-to-add-text-in-davinci-resolve/).
