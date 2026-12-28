# Visual QA

Chromium at DPR 1. The reference runs WebGL with software rendering enabled. PNGJS and Pixelmatch compare the whole frame with threshold 0.1 and include antialiasing. No area is masked. A percentage is the proportion of pixels exceeding that threshold, not a similarity score. Animated states can change between captures, particularly on software WebGL. Video and a browser settling delay do not guarantee a matching frame.

| Viewport and state | First difference | Second difference | Changes and remaining differences |
| --- | ---: | ---: | --- |
| 1280 × 800 hero | 47.517% | 33.831% | Reduced grid and glass luminance, moved bevel edges, adjusted news and logo metrics. The bright lettering and highlights still differ. |
| 390 × 844 hero | 32.917% | 32.291% | Tightened grain and corrected mobile type spacing. Mobile glass remained too light and was adjusted again. |
| 1024 × 768 hero | 36.079% | 35.282% | Matched fixed header inset and news width. Color response varies. |
| 1280 × 800 calculator, 40% | 11.060% | 11.057% | Matched the 560px controls and 92px pitch. The reference had a 40px vertical transition offset. |
| 1280 × 800 process, 90% | 9.653% | 6.787% | Revised earlier section heights and card sizing. Some descriptions wrap differently. |
| 1280 × 800 footer | 20.569% | 22.316% | Shortened the footer and moved the X. The reference CTA overlapped the links during capture. The change increased the measured difference. |
| 390 × 844 footer | 5.787% | 5.795% | Two columns with a disclosure. Social links and text spacing still differ. |

At 1280 × 800 the page height moved from 28754 to 29057 against 29059. The headline box measured (51,595), 461 × 95, the same as the reference. At 390 × 844 the box measured (23,549), 343 × 72, also matching. Mobile height went from 36578 through 37281 to 37151, matching the measured 37151. At 1024 × 768 the measured heading was (41,582), 369 × 76. These matches do not establish identical font rasterization.

At 20% desktop the second capture differed by 50.451%. The perspective panels, background motion and independent illustrations are major sources of error. At 35% mobile the reference still showed the calculator while the reconstruction showed Method. A later correction extended the calculator interval, delayed Method and separated overlapping project descriptions. Header, project, service and menu animation curves remain estimates. The less than 1% objective was not established.

Local evidence lives in qa/reference, qa/local, qa/pairs, qa/overlays, qa/diff and qa/reports. Filenames give viewport and scroll percentage. Pairs have reference on the left. The before and local JSON files preserve the early passes. Later comparison runs replace matching pair and overlay files.
