Task: Create a responsive header/navigation component in Astro with smooth animated transitions.

Initial State
The page background is black.
Centered horizontally in the header is a white rounded rectangle container.
On desktop (lg+):
The container width is approximately 33% (1/3) of the viewport.
It has highly rounded corners.
On tablet (md) and mobile (sm):
The container expands to nearly the full width of the screen.
Keep small left and right margins.
Rounded corners remain visible.
Header Layout

Inside the white container:

Left side
Hamburger menu icon.
Text label: "Menu" displayed next to the icon.
Center
Brand logo perfectly centered.
Right side
Shopping cart icon.

The logo should remain visually centered regardless of the width of the left and right sections.

Menu Open Animation

When the user clicks the hamburger menu:

Desktop Behavior

Animate the navigation container so that:

Width expands from 1/3 of the viewport to almost the full width of the screen.
Small left and right margins remain.
Border radius decreases, making the container appear more rectangular.
A large dropdown/navigation panel expands downward from the header.
The expanded menu occupies approximately 75% of the viewport height (3/4 screen height).
The left menu section moves toward the far left edge.
The cart section moves toward the far right edge.
The logo remains centered.
The hamburger icon smoothly morphs into a close (X) icon.

Use smooth transitions for:

Width
Height
Border radius
Icon transformation
Position changes

Animation duration: 300–500ms with an elegant ease-in-out effect.

Menu Close Animation

When the user clicks the X icon:

The dropdown panel collapses.
Container height returns to normal.
Width shrinks back to 1/3 of the viewport.
Border radius returns to its original rounded appearance.
Menu and cart sections return to their original positions.
X icon morphs back into the hamburger icon.
All transitions should animate smoothly in reverse.
Technical Requirements
Framework: Astro
Use semantic HTML.
Use CSS transitions or Tailwind animations.
Prevent layout shifts during animations.
Keep the logo perfectly centered at all times.
The component should be fully responsive across desktop, tablet, and mobile.
Use GPU-friendly animations where possible (transform, opacity, etc.).
Maintain accessibility:
Proper button elements
aria-expanded
aria-label
Keyboard accessibility
Desired Result

The final effect should feel like a premium luxury-fashion or modern e-commerce website navigation: compact and elegant when closed, then smoothly expanding into a large immersive navigation panel when opened.