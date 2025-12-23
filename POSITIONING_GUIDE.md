# ACUPUNCTURE 3D MODEL - POINT POSITIONING GUIDE
## Mathematical Coordinate System

### Overview
Your 3D human body model uses a **Cartesian coordinate system** (X, Y, Z) where:
- **X-axis**: Left (-) to Right (+) (horizontal width)
- **Y-axis**: Down (-) to Up (+) (vertical height)  
- **Z-axis**: Back (-) to Front (+) (depth)

### Model Origin
- The model `corpo.obj` is positioned at `Y = -95` (line 1390 in acu.html)
- This shifts the entire body down so feet are at approximately Y = -95
- Head is around Y = 75 (total height ~170 units)

---

## Acupoint Positioning Logic

### 1. **Vaso Concepção (VC) - Midline Points**
These points run along the front midline of the body:

```javascript
// Example: VC2 to VC24
X = 0.05 (nearly centered, slight offset)
Y = ranges from -6 (lower abdomen) to 60 (face)
Z = ranges from 1.2 to 7.3 (front of body)
```

**Pattern**: 
- VC points are evenly spaced vertically (approximately 2.5-3 units apart)
- Located on the anterior midline (X ≈ 0, Z = positive/front)

### 2. **Pulmão (P) - Lung Meridian**
Runs from chest to thumb on the LEFT side:

```javascript
// Example: P1 to P11
X = -13.3 to -30.6 (LEFT side, negative X)
Y = 46 (shoulder) down to -13.2 (hand)
Z = -1.1 to 6.0 (varies front to back)
```

**Pattern**:
- Starts upper chest (high Y)
- Descends down the inner arm
- Ends at thumb (low Y, front Z)

### 3. **Intestino Grosso (IG) - Large Intestine**
Oppsite arm - RIGHT side:

```javascript
// Example: IG1 to IG20  
X = 29.2 to 1.9 (RIGHT side, positive X)
Y = -20 (hand) up to 62.9 (face)
Z = 0.4 to 4.9
```

**Pattern**:
- Starts at index finger (low Y)
- Ascends outer arm to shoulder
- Continues to face/nose (high Y)

### 4. **Estômago (E) - Stomach Meridian**
Long meridian from face to foot:

```javascript
// Example: E1 to E45
X = -2.97 to -12.47 (LEFT side)
Y = 66.7 (eye area) down to -93.2 (foot)
Z = 3.0 to 11.3
```

**Pattern**:
- Longest meridian (~160 Y units)
- Face (high Y) → chest → abdomen → leg → foot (low Y)
- Points E19-E30 are vertically spaced on torso
- Points E31-E45 descend the leg

---

## Adding Point Names to the 3D Model

### Method 1: Using the textLabels.js File

**Step 1:** Include the script in your HTML:
```html
<script src="js/textLabels.js"></script>
```

**Step 2:** After creating each acupoint sphere, add its label:
```javascript
// Example for VC2
var object = new THREE.Mesh(geometry, new THREE.MeshLambertMaterial({color: 0xa742f4}));
object.name = 'vc2';
object.position.set(0.05, -6, 6.4);
scene.add(object);

// ADD THIS LINE to create the label:
addTextLabel('VC2', {x: 0.05, y: -6, z: 6.4});
```

**Step 3:** For all points, add after each `scene.add(object)`:
```javascript
addTextLabel(object.name.toUpperCase(), object.position);
```

### Method 2: Automated Label Addition

Add this code AFTER all acupoints are created (around line 1342):

```javascript
// Auto-add labels to all acupoints
scene.children.forEach(function(child) {
    if (child instanceof THREE.Mesh && child.name && child.geometry.type === "SphereGeometry") {
        // This is an acupoint sphere
        addTextLabel(child.name.toUpperCase(), child.position);
    }
});
```

---

## Coordinate Calculation Examples

### How were these coordinates determined?

**1. Proportional Body Measurements (CUN 寸)**
Traditional acupuncture uses "cun" (body inches):
- 1 cun ≈ width of thumb at knuckle
- Model scale: approximately 1 cun = 2.5-3 units

**2. Anatomical Landmarks**
Points are positioned relative to:
- **Bones**: e.g., VC2 is on pubic bone (Y = -6)
- **Nipple line**: E17 and E18 (Y ≈ 33-30)
- **Umbilicus**: VC8 (Y = 12.7)
- **Knee**: E34-E36 (Y ≈ -39 to -53)

**3. Meridian Pathways**
Following TCM meridian maps:
- **Yin channels**: medial aspects (inner arm/leg) - negative X for left
- **Yang channels**: lateral aspects (outer arm/leg) - positive X for right

### Example Calculation: VC Points
```
VC8 (umbilicus) = Y: 12.7
VC9 (1 cun above) = Y:  15.9 (+3.2)
VC10 (2 cun above) = Y: 18.4 (+2.5)
VC11 (3 cun above) = Y: 20.9 (+2.5)
VC12 (4 cun above) = Y: 23.4 (+2.5)
```
→ Average spacing = ~2.5 units per cun

---

## Customizing Label Appearance

Edit `js/textLabels.js` to change:

```javascript
// Font size
fontsize: 14  // Make larger (18) or smaller (10)

// Background color (RGBA)
backgroundColor: {r:255, g:255, b:255, a:0.8}  // White, 80% opacity

// Text color
textColor: {r:0, g:0, b:0, a:1.0}  // Black

// Border
borderThickness: 3
borderColor: {r:0, g:0, b:0, a:1.0}  // Black border

// Size/Scale
sprite.scale.set(8, 4, 1.0);  // Width, Height, Depth
```

---

## Color-Coded Meridian System

Current color scheme:
- **Purple (0xa742f4)**: Vaso Concepção (VC)
- **Yellow (0xf4e842)**: Pulmão (P)
- **Blue (0x006aff)**: Estômago (E)
- **Random colors**: Intestino Grosso (IG)

Suggested label colors to match:
```javascript
// For VC points
addTextLabel('VC2', position, {r:167, g:66, b:244});  // Purple text

// For P points
addTextLabel('P1', position, {r:244, g:232, b:66});  // Yellow text

// For E points
addTextLabel('E1', position, {r:0, g:106, b:255});  // Blue text
```

---

## Implementation Steps

### Full Integration Guide:

1. **Add script tag** to acu.html (after line 23):
```html
<script src="js/textLabels.js"></script>
```

2. **Find the END of acupoint creation** (line ~1342)

3. **Add this automated labeling code**:
```javascript
/* AUTO-ADD LABELS TO ALL ACUPOINTS */
setTimeout(function() {
    scene.children.forEach(function(child) {
        if (child instanceof THREE.Mesh && child.name) {
            if (child.geometry.type === "SphereGeometry") {
                // Determine color based on meridian
                var color = null;
                if (child.name.indexOf('vc') === 0) {
                    color = {r:167, g:66, b:244};  // Purple for VC
                } else if (child.name.indexOf('p') === 0 && !child.name.indexOf('cs') === 0) {
                    color = {r:244, g:232, b:66};  // Yellow for P
                } else if (child.name.indexOf('e') === 0) {
                    color = {r:0, g:106, b:255};  // Blue for E
                }
                
                addTextLabel(child.name.toUpperCase(), child.position, color);
            }
        }
    });
}, 100);  // Small delay to ensure all objects are loaded
```

4. **Adjust label positioning** if needed:
Edit the `addTextLabel` function in textLabels.js:
```javascript
// Change offset values (currently +2, +2)
sprite.position.set(position.x + 2, position.y + 3, position.z + 1);
//                              ↑         ↑         ↑
//                          right/left  up/down  front/back
```

---

## Testing & Fine-Tuning

### Visibility Issues
If labels are too small/large:
- Edit `sprite.scale.set(8, 4, 1.0)` → try (12, 6, 1) for larger
- Edit `fontsize: 14` → try 18 or 20 for bolder text

### Label Overlapping
If labels overlap:
- Increase Y offset: `position.y + 4` instead of `+2`
- Stagger offsets for nearby points

### Performance
- ~100 labels should run fine
- If slow, reduce `fontsize` or simplify `roundRect()` function

---

## Coordinate Reference Table

| Meridian | X Range | Y Range | Z Range | Count |
|----------|---------|---------|---------|-------|
| VC | 0.0-0.05 | -6 to 60 | 1-7 | 23 pts |
| P (Left) | -11 to -31 | -13 to 48 | -5 to 6 | 11 pts |
| IG (Right) | 1 to 30 | -20 to 63 | 0 to 6 | 20 pts |
| E (Left) | -2 to -13 | -93 to 67 | -4 to 11 | 45 pts |

Total Acupoints: **99 points** currently implemented

---

## Next Steps

- Add remaining meridians (Kidney, Liver, Spleen, etc.)
- Implement toggle to show/hide labels
- Add hover tooltips with point information
- Create search/filter by meridian function

---

Would you like me to generate the complete integrated acu.html file with labels already added?
