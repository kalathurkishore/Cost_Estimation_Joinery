# Joinery Wood Calculation - Formulas & Reference

## Frame Calculation Formula

### Horizontal Bars (Top + Bottom)
```
Volume = (Width + 0.5ft + 0.5ft) × FrameWidth × FrameDepth × 2
       = (Width + 1ft wall extension) × (FrameW/12) × (FrameD/12) × 2
```

### Vertical Bars (2 Edge + Middle Bars)
```
Volume = Height × FrameWidth × FrameDepth × TotalBars
Where: TotalBars = 2 (edge) + MiddleBars (from config)
```

### Total Frame = Horizontal + Vertical

---

## Shutter Calculation Formula

### Windows (Panel-based for glass)
```
Volume = 2×(Width+Height) × ShutterWidth × ShutterThickness
       = Perimeter × (ShutterW/12) × (ShutterThick/12)
```

### Doors (Full Panel)
```
Volume = Width × Height × ShutterThickness
       = W × H × (ShutterThick/12)
```

---

## Vertical Bar Configuration

| Designation | Type | Middle Bars | Total Vert Bars |
|-------------|------|-------------|-----------------|
| W | Window | 2 | **4** |
| W1 | Window | 1 | **3** |
| FW | Window | 1 | **3** |
| W2 | Window | 0 | **2** |
| KW | Window | 1 | **3** |
| GW | Window | 1 | **3** |
| V, V1 | Ventilator | 0 | **2** |
| MD, D, D1, SD | Door | 0 | **2** |

---

## Joinery Specifications

| Designation | Name | Width | Height | Frame | Shutter |
|-------------|------|-------|--------|-------|---------|
| W | Window | 6' | 4' | 3"×5" | 3"×1.5" |
| W1 | Window | 4' | 4' | 3"×5" | 3"×1.5" |
| FW | Fixed Window | 6' | 3' | 3"×5" | 3"×1.5" |
| W2 | Window | 2' | 6' | 3"×5" | 3"×1.5" |
| KW | Kitchen Window | 3' | 3' | 3"×5" | 3"×1.5" |
| GW | GW (Steps) | 4.5' | 20' | 3"×5" | 3"×1.5" |
| V | Ventilator | 2.5' | 2' | 3"×4" | - |
| V1 | Ventilator | 2.5' | 2' | 3"×4" | - |
| MD | Main Door | 3.5' | 7' | 4"×6" | 1.5" thick |
| D | Door | 3' | 7' | 3"×5" | 1.5" thick |
| D1 | Door | 2.5' | 7' | 3"×4" | Flush door |
| SD | Sliding Door | 2.5' | 7' | 3"×4" | Flush door |

---

## Floor-wise Joinery Counts

### Ground Floor
| Designation | Count |
|-------------|-------|
| W1 | 3 |
| V | 1 |
| D | 1 |
| D1 | 1 |
| KW | 1 |
| MD | 1 |

### First Floor
| Designation | Count |
|-------------|-------|
| W | 1 |
| W1 | 1 |
| W2 | 2 |
| GW | 1 |
| V | 3 |
| V1 | 1 |
| D | 3 |
| D1 | 3 |
| KW | 1 |
| FW | 1 |
| MD | 1 |

### Second Floor
| Designation | Count |
|-------------|-------|
| W | 1 |
| W1 | 3 |
| V | 2 |
| D | 3 |
| D1 | 1 |
| SD | 1 |

### Third Floor
| Designation | Count |
|-------------|-------|
| W1 | 3 |
| V | 2 |
| D | 3 |
| D1 | 1 |
| SD | 1 |

---

## Sample Calculation: Window W (6' × 4')

### Frame Calculation
```
Horizontal = (6 + 0.5 + 0.5) × (3/12) × (5/12) × 2
           = 7 × 0.25 × 0.4167 × 2
           = 1.458 cft

Vertical = 4 × (3/12) × (5/12) × 4
         = 4 × 0.25 × 0.4167 × 4
         = 1.667 cft

Frame Total = 1.458 + 1.667 = 3.125 cft
```

### Shutter Calculation
```
Shutter = 2 × (6 + 4) × (3/12) × (1.5/12)
        = 2 × 10 × 0.25 × 0.125
        = 0.625 cft
```

---

## Building Grand Totals

| Component | Volume (cft) |
|-----------|--------------|
| Frame Wood | 99.083 |
| Shutter Wood | 42.469 |
| Others | 17.715 |
| **GRAND TOTAL** | **159.267** |

---

## Floor Totals

| Floor | Frame | Shutter | Others | Total |
|-------|-------|---------|--------|-------|
| Ground | 17.438 | 7.563 | 2.211 | 27.211 |
| First | 38.604 | 19.156 | 4.783 | 62.543 |
| Second | 21.854 | 7.875 | 6.903 | 36.631 |
| Third | 21.188 | 7.875 | 3.818 | 32.881 |
