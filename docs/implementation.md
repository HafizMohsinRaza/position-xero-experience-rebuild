# Interview notes

## How the scene works

Both App Router routes share a client component. Next prerenders the HTML. An effect imports Three.js after mounting and owns the renderer for the lifetime of the page. The camera has a 45 degree vertical field of view. At a distance near 1.207 the view is about one world unit tall. A responsive width multiplier and a small depth correction frame the front bevel. The X has real side walls and rotates about two axes. A second plane fills the background.

The GLSL program draws XERO from rectangular distance tests, then tiles the lettering on a warped coordinate grid. On the mesh it perturbs screen coordinates with view normals, sinusoidal bands and grain before evaluating the lettering. This approximates rough glass. It does not trace physical refraction. Pointer movement offsets the camera and the object. When WebGL2 is missing the CSS wordmark remains visible.

## How the scroll works

The first region uses a sticky stage inside a spacer sized with small viewport units. Scroll distance divided by spacer height gives normalized progress. Multiplying by 27.825 expresses it in measured screen lengths. Each pane has an entry and exit interval. One requestAnimationFrame loop interpolates toward the scroll target, updates opacity, marks hidden panes inert and positions portfolio cards in CSS perspective. This is a custom implementation with no GSAP or ScrollTrigger dependency. Reverse motion follows the same functions. The white wipe is a clip polygon. Large jumps and reduced motion skip damping. Content after the scene uses normal document flow.

The calculator uses native ranges, controlled React state and an aria-live result. The monthly total is computed before rounding. Only the displayed currency is rounded. The range input remains keyboard accessible.

## How to check a change

Capture the same browser size and scroll state on both sites. Compare the measured rectangles first. If the heights differ, a percentage can point at different content. Inspect the corresponding section as well. Compare unmasked PNGs, then use the paired images and alpha overlays to distinguish geometry, text, color and motion differences. Changing the shader can alter the pixel score even if the heading has not moved.
