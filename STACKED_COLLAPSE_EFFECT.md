# Stacked Collapse Video Effect Implementation

## Overview
Successfully implemented a cinematic **stacked collapse effect** for video transitions that creates the illusion of layers folding or sliding backward into a stack when the video fades out.

## Effect Description
Instead of a simple opacity fade, the video now:
- **Splits into multiple visual layers** (4 layers total)
- **Each layer rotates and translates** at different angles and depths
- **Creates a 3D perspective** effect using CSS transforms
- **Layers collapse in sequence** with staggered timing
- **Appears as if the scene is being "packed away neatly"**

## Technical Implementation

### Animation Keyframes
- **`stackedCollapse`**: Main layer animation (45° rotation, 400px depth)
- **`stackedCollapseLayer1-3`**: Individual layer animations with varying:
  - Rotation angles (-25° to -35°)
  - Translation depths (-200px to -300px)
  - Opacity transitions (0.4 to 0.8 starting opacity)
  - Scale transformations (0.6 to 0.7 final scale)

### Timing Structure
1. **7 seconds**: Stacked collapse effect begins
2. **1.5 seconds**: Animation duration with staggered layers (0.1s, 0.2s, 0.3s delays)
3. **8.5 seconds**: Second video fades in
4. **10 seconds**: Main UI content appears

### CSS Features Used
- **3D Perspective**: `perspective(1000px)` for depth
- **Rotation**: `rotateX()` for folding effect
- **Translation**: `translateZ()` for depth movement
- **Scaling**: `scale()` for size reduction
- **Cubic-bezier easing**: `(0.25, 0.46, 0.45, 0.94)` for smooth motion

## Visual Result
The effect creates a sophisticated, cinematic transition where the video appears to:
- **Fold backward** like pages in a book
- **Stack on top of each other** in layers
- **Shrink and recede** into the background
- **Disappear with intentional depth** rather than simply fading

## Files Modified
- **`src/components/Hero.tsx`**: Added layer management and animation triggers
- **`src/index.css`**: Added keyframe animations and utility classes

This creates a much more engaging and professional video transition that enhances the overall user experience with a distinctive "packing away" visual metaphor.