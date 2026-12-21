# Web projects portfolio

A standalone static portfolio with contextual links to the developer's web projects. No project source code or deployment configuration is shared here.

## Try the projects

These are my projects. The examples below give you small, repeatable checks you can run without using personal files. The expected results describe what to look for, not a record of tests already run.

### Product photo and video checks

| Project | Try this | What to check |
| --- | --- | --- |
| [TryImager image comparison](https://www.tryimager.com/compare-images) | Save two copies of a 100 × 100 solid-color PNG. Change a 10 × 10 square in one copy to a contrasting color with hard edges. | Exactly 100 of 10,000 pixels differ (1%). If you see a wider pattern, check for scaling or JPEG conversion. |
| [RemoveBG](https://removebg.tryimager.com/) | Photograph a mug against a plain wall. Place the cutout over both black and white backgrounds. | The opening in the handle should show the new background, with no strip of wall left inside it. |
| [ClarityUp 4K](https://clarityup4k.tryimager.com/) | Enlarge a 320 × 240 pixel test card at 3×. Include small text and a diagonal line. | Expect 960 × 720 pixels. Compare the lettering against the original at the same display size and look for halos along the line. |
| [Metadata Survival](https://metadata.tryimager.com/compare-image-metadata/) | Compare a JPEG with an exact copy, then replace the second file with a fresh export from an editor. | The duplicate is the control. Check whether the export kept the same orientation, capture time and camera fields. An absent field in both files tells you nothing about stripping. |
| [ClearMark AI](https://clearmark-ai.tryimager.com/) | Add a small date label to a copy of your own five-second test clip. Keep the clean clip as a reference. Process only the label area. | Pause where an object crosses behind the label. Compare that frame with the clean reference, then play at normal speed to catch flicker. Reconstructed pixels may differ from the original. |

### Project planning and launch checks

* **Track a split shift.** Enter 09:00–12:15 and 13:00–17:30 in the [CalcNivo time card](https://www.calcnivo.com/work-hours-calculator/). The two sessions total 7 hours 45 minutes, or 7.75 hours. A single shift from 09:00 to 17:30 with a 45-minute break should yield the same result. Deduct the break only once.
* **Check a public page after deployment.** Run the [Aarviko Digital website health checker](https://www.aarvikodigital.com/tools/website-health-checker) on the [live portfolio](https://ranjithr092.github.io/github.io/). Compare the reported title with the title in `index.html` and confirm the viewport tag is present. A successful HTTP response alone cannot tell you whether the layout works on a phone.

## Publish

In this repository's Settings → Pages, select Deploy from a branch, `main`, and `/ (root)`. The expected project site URL is https://ranjithr092.github.io/github.io/.

The HTML contains ordinary links without `nofollow`. The links are project references, not independent endorsements. Review the destinations periodically. Search engine crawling, indexing and ranking credit are not guaranteed.
