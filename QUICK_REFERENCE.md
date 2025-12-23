# QUICK REFERENCE: 3D Coordinate System for Acupoints

## Axis Orientation

```
        +Y (UP)
         ↑
         |
         |      +Z (FRONT)
         |     ↗
         |   ↗
         | ↗
         O────────→ +X (RIGHT)
       ↗
     ↗
   ↗
 -Z (BACK)

-X (LEFT)          Origin          +X (RIGHT)
```

## Body Position in Space

```
         HEAD (Y ≈ +75)
              ↑
              |
         CHEST (Y ≈ +30-50)
              |
     ABDOMEN (Y ≈ 0-25)
              |
         PELVIS (Y ≈ -10)
              |
          LEGS (Y ≈ -10 to -70)
              |
          FEET (Y ≈ -95)
              ↓
```

## Example Positions by Meridian

### Vaso Concepção (VC) - Purple
```
VC2:  (0.05, -6,   6.4)   ← Pelvis, front midline
VC8:  (0.05, 12.7, 6.1)   ← Umbilicus (belly button)
VC12: (0.05, 23.4, 6.58)  ← Upper abdomen
VC17: (0.05, 36,   4.7)   ← Chest center
VC24: (0.02, 60,   5)     ← Lower lip
```

### Pulmão (P) - Yellow (LEFT ARM)
```
P1:  (-13.27, 46,   -1.1)  ← Chest, outer
P5:  (-24.17, 15.7, -4.6)  ← Elbow area
P9:  (-27.37, -5.5, -0.3)  ← Wrist
P11: (-30.57, -13.2, 6)    ← Thumb tip
```

### Estômago (E) - Blue (LEFT SIDE)
```
E1:  (-2.97,  66.7,  3)     ← Eye area
E12: (-6.67,  48.6, -2.2)   ← Collarbone
E25: (-3.17,  7.38,  7)     ← Abdomen
E36: (-12.47, -53.2, -0.1)  ← Leg (famous point!)
E45: (-9.97,  -93.2, 11.3)  ← Foot
```

## Color Code Reference

| Meridian           | Color Code | RGB Values    | Hex Color |
|--------------------|------------|---------------|-----------|
| Vaso Concepção (VC)| Purple     | (167,66,244)  | #a742f4   |
| Pulmão (P)         | Yellow     | (244,232,66)  | #f4e842   |
| Estômago (E)       | Blue       | (0,106,255)   | #006aff   |
| Intestino Grosso   | Random     | Various       | ---       |

## Label Positioning Formula

```javascript
// Basic formula:
Label Position = Acupoint Position + Offset

// Current implementation:
label.x = point.x + 2  // Right
label.y = point.y + 2  // Up
label.z = point.z + 0  // Same depth
```

## Testing Your Labels

Open browser console and look for:
```
Clicked: VC8
Position: {x: 0.05, y: 12.7, z: 6.1}
```

This confirms the coordinate system is working!

## Common Issues & Solutions

**Labels too small?**
→ Edit `sprite.scale.set(8, 4, 1.0)` to `(12, 6, 1.0)`

**Labels behind body?**
→ Increase Z offset: `position.z + 2`

**Can't see labels?**
→ Check `depthTest: false` in SpriteMaterial

**Labels overlapping?**
→ Stagger Y offset: `position.y + (2 + Math.random() * 2)`

---

## File Structure

```
src/
├── acu.html                    ← Main 3D viewer
├── acu_with_labels_demo.html   ← Demo with labels
├── js/
│   └── textLabels.js           ← Label creation functions
├── three/
│   ├── modelo/
│   │   └── corpo.obj           ← 3D body model
│   └── textura/
│       └── UV_Grid_Sm.jpg      ← Body texture
└── POSITIONING_GUIDE.md        ← Full documentation
```

---

To add labels to your existing acu.html:

1. Add `<script src="js/textLabels.js"></script>` after other scripts
2. After each `scene.add(object)`, add: `addTextLabel(object.name.toUpperCase(), object.position);`
3. Done! ✅
