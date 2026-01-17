# Joinery Wood Calculation System - Implementation Plan

## Goal
Build a web application and Excel sheet to calculate wood requirements (in cubic feet) for frames, shutters, and other components based on joinery details across all floor plans.

---

## Data Extracted from Joinery Details

| Designation | Width | Height | Nos | Frame Size | Shutter Size | Others |
|-------------|-------|--------|-----|------------|--------------|--------|
| **W** | 6' | 4' | 2 | 3"x5" | 3"x1.5" | - |
| **W1** | 4'0" | 4' | 7 | 3"x5" | 3"x1.5" | - |
| **FW** | 6' | 3' | 1 | 3"x5" | 3"x1.5" | - |
| **W2** | 2' | 6' | 2 | 3"x5" | 3"x1.5" | - |
| **KW** | 3' | 3' | 2 | 3"x5" | 3"x1.5" | - |
| **GW (Steps)** | 4.5' | 20' | 1 | 3"x5" | 3"x1.5" | - |
| **V** | 2.5' | 2' | 10 | 3"x4" | - | Louvres 12 phi diameter rods |
| **V1** | 2.5' | 2' | 1 | 3"x4" | - | Louvres 12 phi diameter rods |
| **MD** | 3.5' | 7' | 2 | 4"x6" | 1.5" | - |
| **D** | 3' | 7' | 8 | 3"x5" | 1.5" | - |
| **D1** | 2.5' | 7' | 8 | 3"x4" | - | Flush door |
| **SD** | 2.5' | 7' | 2 | 3"x4" | - | Flush door/Glass door |

---

## Joinery Counts by Floor (Extracted from Plans)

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

## Proposed Changes

### Component 1: Calculation Engine & Web Application

#### [NEW] [index.html](file:///c:/Users/K C KISHORE KUMAR/Downloads/Cost_Estimation_Joinery/index.html)
- Main HTML structure for the web application
- Floor-wise tabs for navigation
- Summary tables and calculation displays

#### [NEW] [index.css](file:///c:/Users/K C KISHORE KUMAR/Downloads/Cost_Estimation_Joinery/index.css)
- Professional styling with modern design
- Responsive layout for tables
- Color-coded categories (frames, shutters, others)

#### [NEW] [calculation.js](file:///c:/Users/K C KISHORE KUMAR/Downloads/Cost_Estimation_Joinery/calculation.js)
- Joinery data definitions (dimensions, quantities)
- Wood volume calculation formulas:
  - **Frame**: `2 × (Width + Height) × FrameWidth × FrameDepth` (in cubic feet)
  - **Shutter**: `Width × Height × ShutterThickness × NumPanels` (in cubic feet)
- Floor-wise breakdown calculations
- Excel export functionality using SheetJS library

---

## Wood Calculation Formula

### Frame Calculation
```
Frame Volume = Perimeter × Frame Cross-section
             = 2 × (Opening Width + Opening Height) × Frame Width × Frame Depth
             = 2 × (W + H) × Fw × Fd cubic feet
```

### Shutter Calculation
```
Shutter Volume = Shutter Area × Thickness × Number of Panels
               = Width × Height × Shutter Thickness × Panels cubic feet
```

### Others (Louvres, Flush Doors)
```
Volume calculated based on specific dimensions and type
```

---

## Verification Plan

### Manual Verification
1. **Open the application** in browser at `index.html`
2. **Verify floor tabs** navigate correctly
3. **Check calculations** for each designation match expected formulas
4. **Test Excel export** - download and verify data matches UI
5. **Validate totals** across all floors

### Sample Calculation Verification
For W1 (4'×4', Frame 3"×5", Shutter 3"×1.5", 7 nos):
- Frame Per Unit: 2×(4+4)×(3/12)×(5/12) = 16 × 0.25 × 0.417 = 1.67 cft
- Total W1 Frame: 7 × 1.67 = 11.69 cft

---

## Deliverables
1. ✅ Web application with floor-wise calculations
2. ✅ Excel sheet export with detailed breakdown
3. ✅ Summary view with grand totals
