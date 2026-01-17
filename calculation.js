// Joinery Wood Calculation Engine

// ============================================
// JOINERY DATA DEFINITIONS
// ============================================

const joineryData = {
    // Windows
    W: {
        name: "Window (W)",
        type: "window",
        width: 6,      // feet
        height: 4,     // feet
        frameWidth: 3, // inches
        frameDepth: 5, // inches
        verticalBars: 2, // 2 vertical bars in middle
        shutterThickness: 1.5, // inches
        shutterWidth: 3, // inches
        hasShutter: true,
        others: null
    },
    W1: {
        name: "Window (W1)",
        type: "window",
        width: 4,
        height: 4,
        frameWidth: 3,
        frameDepth: 5,
        verticalBars: 1, // 1 vertical bar in middle
        shutterThickness: 1.5,
        shutterWidth: 3,
        hasShutter: true,
        others: null
    },
    FW: {
        name: "Fixed Window (FW)",
        type: "window",
        width: 6,
        height: 3,
        frameWidth: 3,
        frameDepth: 5,
        verticalBars: 1, // 1 vertical bar in middle
        shutterThickness: 1.5,
        shutterWidth: 3,
        hasShutter: true,
        others: null
    },
    W2: {
        name: "Window (W2)",
        type: "window",
        width: 2,
        height: 6,
        frameWidth: 3,
        frameDepth: 5,
        verticalBars: 0, // no vertical bars
        shutterThickness: 1.5,
        shutterWidth: 3,
        hasShutter: true,
        others: null
    },
    KW: {
        name: "Kitchen Window (KW)",
        type: "window",
        width: 3,
        height: 3,
        frameWidth: 3,
        frameDepth: 5,
        verticalBars: 1, // 1 vertical bar in middle
        shutterThickness: 1.5,
        shutterWidth: 3,
        hasShutter: true,
        others: null
    },
    GW: {
        name: "GW (Steps)",
        type: "window",
        width: 4.5,
        height: 20,
        frameWidth: 3,
        frameDepth: 5,
        verticalBars: 1, // 1 vertical bar in middle
        shutterThickness: 1.5,
        shutterWidth: 3,
        hasShutter: true,
        others: null
    },
    // Ventilators
    V: {
        name: "Ventilator (V)",
        type: "ventilator",
        width: 2.5,
        height: 2,
        frameWidth: 3,
        frameDepth: 4,
        verticalBars: 0, // only 2 edge bars, no middle
        hasShutter: false,
        others: "Louvres 12 phi diameter rods"
    },
    V1: {
        name: "Ventilator (V1)",
        type: "ventilator",
        width: 2.5,
        height: 2,
        frameWidth: 3,
        frameDepth: 4,
        verticalBars: 0, // only 2 edge bars, no middle
        hasShutter: false,
        others: "Louvres 12 phi diameter rods"
    },
    // Doors
    MD: {
        name: "Main Door (MD)",
        type: "door",
        width: 3.5,
        height: 7,
        frameWidth: 4,
        frameDepth: 6,
        verticalBars: 0, // only 2 edge bars, no middle
        shutterThickness: 1.5,
        hasShutter: true,
        others: null
    },
    D: {
        name: "Door (D)",
        type: "door",
        width: 3,
        height: 7,
        frameWidth: 3,
        frameDepth: 5,
        verticalBars: 0, // only 2 edge bars, no middle
        shutterThickness: 1.5,
        hasShutter: true,
        others: null
    },
    D1: {
        name: "Door (D1)",
        type: "door",
        width: 2.5,
        height: 7,
        frameWidth: 3,
        frameDepth: 4,
        verticalBars: 0, // only 2 edge bars, no middle
        hasShutter: false,
        others: "Flush door"
    },
    SD: {
        name: "Sliding Door (SD)",
        type: "door",
        width: 2.5,
        height: 7,
        frameWidth: 3,
        frameDepth: 4,
        verticalBars: 0, // only 2 edge bars, no middle
        hasShutter: false,
        others: "Flush door/Glass door"
    }
};

// ============================================
// FLOOR-WISE JOINERY COUNTS
// ============================================

const floorCounts = {
    ground: {
        name: "Ground Floor",
        items: {
            W1: 3,
            V: 1,
            D: 1,
            D1: 1,
            KW: 1,
            MD: 1
        }
    },
    first: {
        name: "First Floor",
        items: {
            W: 1,
            W1: 1,
            W2: 2,
            GW: 1,
            V: 3,
            V1: 1,
            D: 3,
            D1: 3,
            KW: 1,
            FW: 1,
            MD: 1
        }
    },
    second: {
        name: "Second Floor",
        items: {
            W: 1,
            W1: 3,
            V: 2,
            D: 3,
            D1: 1,
            SD: 1
        }
    },
    third: {
        name: "Third Floor",
        items: {
            W1: 3,
            V: 2,
            D: 3,
            D1: 1,
            SD: 1
        }
    }
};

// ============================================
// CALCULATION FUNCTIONS
// ============================================

/**
 * Calculate frame wood volume in cubic feet
 * 
 * Correct calculation:
 * Horizontal bars (top + bottom):
 *   (Width + 0.5ft left wall + 0.5ft right wall) × FrameWidth × FrameDepth × 2
 * 
 * Vertical bars (2 edge + middle bars):
 *   Height × FrameWidth × FrameDepth × (2 + middleBars)
 */
function calculateFrameVolume(designation) {
    const item = joineryData[designation];
    if (!item) return 0;

    const frameWidthFt = item.frameWidth / 12; // convert inches to feet
    const frameDepthFt = item.frameDepth / 12; // convert inches to feet

    // Horizontal bars (top + bottom) with 0.5ft wall extension on each side
    const wallExtension = 0.5; // 0.5ft going into wall on each side
    const horizontalLength = item.width + wallExtension + wallExtension; // width + 1ft total
    const horizontalVolume = horizontalLength * frameWidthFt * frameDepthFt * 2; // 2 bars (top + bottom)

    // Vertical bars = 2 edge bars + middle bars (from verticalBars property)
    const middleBars = item.verticalBars || 0;
    const totalVerticalBars = 2 + middleBars; // 2 edge + middle
    const verticalVolume = item.height * frameWidthFt * frameDepthFt * totalVerticalBars;

    return horizontalVolume + verticalVolume;
}

/**
 * Calculate shutter wood volume in cubic feet
 * Shutter = Width × Height × Shutter Width × Shutter Thickness (for windows)
 * For doors: Width × Height × Shutter Thickness
 */
function calculateShutterVolume(designation) {
    const item = joineryData[designation];
    if (!item || !item.hasShutter) return 0;

    const shutterThicknessFt = item.shutterThickness / 12;

    if (item.type === 'window') {
        // Window shutter: perimeter-based calculation for shutter frame
        const shutterWidthFt = item.shutterWidth / 12;
        const shutterPerimeter = 2 * (item.width + item.height);
        return shutterPerimeter * shutterWidthFt * shutterThicknessFt;
    } else if (item.type === 'door') {
        // Door shutter: area-based calculation
        return item.width * item.height * shutterThicknessFt;
    }

    return 0;
}

/**
 * Calculate others volume (louvres, flush doors, etc.)
 * This is a placeholder - actual calculation depends on specific requirements
 */
function calculateOthersVolume(designation) {
    const item = joineryData[designation];
    if (!item || !item.others) return 0;

    // For flush doors, estimate as area × standard thickness (1.5")
    if (item.others.includes('Flush door') || item.others.includes('Glass door')) {
        return item.width * item.height * (1.5 / 12);
    }

    // For louvres, estimate based on ventilator opening
    if (item.others.includes('Louvres')) {
        // Assuming 12mm dia rods, approx volume
        const rodsPerFoot = 4; // approximate
        const totalRods = item.height * rodsPerFoot;
        const rodDiaFt = 0.039; // 12mm in feet
        const rodVolume = Math.PI * Math.pow(rodDiaFt / 2, 2) * item.width * totalRods;
        return rodVolume;
    }

    return 0;
}

/**
 * Calculate all volumes for a single joinery item
 */
function calculateItemVolumes(designation, count) {
    const item = joineryData[designation];
    const framePerUnit = calculateFrameVolume(designation);
    const shutterPerUnit = calculateShutterVolume(designation);
    const othersPerUnit = calculateOthersVolume(designation);

    // Get dimensions
    const width = item ? item.width : 0;
    const height = item ? item.height : 0;
    const middleBars = item ? (item.verticalBars || 0) : 0;
    const totalVerticalBars = 2 + middleBars; // 2 edge bars + middle bars

    // Get frame size string
    const frameSize = item ? `${item.frameWidth}"×${item.frameDepth}"` : '-';

    // Get shutter size string
    let shutterSize = '-';
    if (item && item.hasShutter) {
        if (item.type === 'window' && item.shutterWidth) {
            shutterSize = `${item.shutterWidth}"×${item.shutterThickness}"`;
        } else if (item.shutterThickness) {
            shutterSize = `${item.shutterThickness}" thick`;
        }
    }

    // Calculate frame breakdown
    const frameWidthFt = item ? item.frameWidth / 12 : 0;
    const frameDepthFt = item ? item.frameDepth / 12 : 0;

    // Horizontal bars (top + bottom) with 0.5ft wall extension each side
    const wallExtension = 0.5;
    const horizontalLength = width + wallExtension + wallExtension;
    const horizontalPerUnit = horizontalLength * frameWidthFt * frameDepthFt * 2;
    const horizontalTotal = horizontalPerUnit * count;

    // Vertical bars (2 edge + middle bars)
    const verticalPerUnit = height * frameWidthFt * frameDepthFt * totalVerticalBars;
    const verticalTotal = verticalPerUnit * count;

    return {
        designation,
        name: item?.name || designation,
        count,
        width,
        height,
        middleBars,
        totalVerticalBars,
        frameSize,
        shutterSize,
        horizontalPerUnit,
        horizontalTotal,
        verticalPerUnit,
        verticalTotal,
        framePerUnit: framePerUnit,
        frameTotal: framePerUnit * count,
        shutterPerUnit: shutterPerUnit,
        shutterTotal: shutterPerUnit * count,
        othersPerUnit: othersPerUnit,
        othersTotal: othersPerUnit * count,
        othersDescription: item?.others || '-',
        totalPerUnit: framePerUnit + shutterPerUnit + othersPerUnit,
        grandTotal: (framePerUnit + shutterPerUnit + othersPerUnit) * count
    };
}

/**
 * Calculate all volumes for a floor
 */
function calculateFloorVolumes(floorKey) {
    const floor = floorCounts[floorKey];
    if (!floor) return null;

    const items = [];
    let totalFrame = 0;
    let totalShutter = 0;
    let totalOthers = 0;
    let totalHorizontal = 0;
    let totalVertical = 0;

    for (const [designation, count] of Object.entries(floor.items)) {
        const itemCalc = calculateItemVolumes(designation, count);
        items.push(itemCalc);
        totalFrame += itemCalc.frameTotal;
        totalShutter += itemCalc.shutterTotal;
        totalOthers += itemCalc.othersTotal;
        totalHorizontal += itemCalc.horizontalTotal;
        totalVertical += itemCalc.verticalTotal;
    }

    return {
        floorName: floor.name,
        items,
        totals: {
            frame: totalFrame,
            shutter: totalShutter,
            others: totalOthers,
            horizontal: totalHorizontal,
            vertical: totalVertical,
            grand: totalFrame + totalShutter + totalOthers
        }
    };
}

/**
 * Calculate grand totals across all floors
 */
function calculateGrandTotals() {
    let grandFrame = 0;
    let grandShutter = 0;
    let grandOthers = 0;
    const floorTotals = {};

    for (const floorKey of Object.keys(floorCounts)) {
        const floorCalc = calculateFloorVolumes(floorKey);
        floorTotals[floorKey] = floorCalc;
        grandFrame += floorCalc.totals.frame;
        grandShutter += floorCalc.totals.shutter;
        grandOthers += floorCalc.totals.others;
    }

    return {
        floorTotals,
        grandTotals: {
            frame: grandFrame,
            shutter: grandShutter,
            others: grandOthers,
            grand: grandFrame + grandShutter + grandOthers
        }
    };
}

// ============================================
// UI RENDERING FUNCTIONS
// ============================================

function formatNumber(num) {
    return num.toFixed(3);
}

function renderFloorTable(floorCalc) {
    if (!floorCalc) return '';

    let tableHTML = `
        <table>
            <thead>
                <tr>
                    <th>Designation</th>
                    <th>Name</th>
                    <th>Qty</th>
                    <th>W×H (ft)</th>
                    <th>Frame Size</th>
                    <th>Shutter Size</th>
                    <th>Horz Bars (2)</th>
                    <th>Horz (cft)</th>
                    <th>Vert Bars</th>
                    <th>Vert (cft)</th>
                    <th>Frame Total</th>
                    <th>Shutter</th>
                    <th>Others</th>
                    <th>Grand Total</th>
                </tr>
            </thead>
            <tbody>
    `;

    for (const item of floorCalc.items) {
        tableHTML += `
            <tr>
                <td><span class="designation-badge">${item.designation}</span></td>
                <td>${item.name}</td>
                <td>${item.count}</td>
                <td class="size-info">${item.width}×${item.height}</td>
                <td class="size-info">${item.frameSize}</td>
                <td class="size-info">${item.shutterSize}</td>
                <td class="wall-fitting">(${item.width}+1)×2</td>
                <td class="wall-fitting">${formatNumber(item.horizontalTotal)}</td>
                <td class="vertical-bar">${item.totalVerticalBars}</td>
                <td class="vertical-bar">${formatNumber(item.verticalTotal)}</td>
                <td class="value-frame">${formatNumber(item.frameTotal)}</td>
                <td class="value-shutter">${formatNumber(item.shutterTotal)}</td>
                <td class="value-others">${formatNumber(item.othersTotal)}</td>
                <td><strong>${formatNumber(item.grandTotal)}</strong></td>
            </tr>
        `;
    }

    tableHTML += `
            </tbody>
            <tfoot>
                <tr style="background: rgba(78, 205, 196, 0.2); font-weight: bold;">
                    <td colspan="7">Floor Totals</td>
                    <td class="wall-fitting">${formatNumber(floorCalc.totals.horizontal)}</td>
                    <td></td>
                    <td class="vertical-bar">${formatNumber(floorCalc.totals.vertical)}</td>
                    <td class="value-frame">${formatNumber(floorCalc.totals.frame)}</td>
                    <td class="value-shutter">${formatNumber(floorCalc.totals.shutter)}</td>
                    <td class="value-others">${formatNumber(floorCalc.totals.others)}</td>
                    <td><strong>${formatNumber(floorCalc.totals.grand)}</strong></td>
                </tr>
            </tfoot>
        </table>
    `;

    return tableHTML;
}

function renderFloorSection(floorKey, floorCalc) {
    return `
        <div class="floor-section" id="floor-${floorKey}">
            <div class="summary-cards">
                <div class="summary-card frame">
                    <h3>📐 Frame Wood</h3>
                    <span class="value">${formatNumber(floorCalc.totals.frame)}</span>
                    <span class="unit">cft</span>
                </div>
                <div class="summary-card shutter">
                    <h3>🚪 Shutter Wood</h3>
                    <span class="value">${formatNumber(floorCalc.totals.shutter)}</span>
                    <span class="unit">cft</span>
                </div>
                <div class="summary-card others">
                    <h3>🔧 Others</h3>
                    <span class="value">${formatNumber(floorCalc.totals.others)}</span>
                    <span class="unit">cft</span>
                </div>
                <div class="summary-card total">
                    <h3>📊 Total</h3>
                    <span class="value">${formatNumber(floorCalc.totals.grand)}</span>
                    <span class="unit">cft</span>
                </div>
            </div>
            
            <div class="table-container">
                <h2><span class="icon">📋</span> ${floorCalc.floorName} - Detailed Breakdown</h2>
                ${renderFloorTable(floorCalc)}
            </div>
        </div>
    `;
}

function renderSummarySection(allCalc) {
    let summaryHTML = `
        <div class="floor-section" id="floor-summary">
            <div class="grand-total">
                <h2>🏢 Building Grand Totals</h2>
                <div class="grand-total-grid">
                    <div class="grand-total-item">
                        <h4>📐 Total Frame Wood</h4>
                        <span class="value" style="color: var(--frame-color);">${formatNumber(allCalc.grandTotals.frame)} cft</span>
                    </div>
                    <div class="grand-total-item">
                        <h4>🚪 Total Shutter Wood</h4>
                        <span class="value" style="color: var(--shutter-color);">${formatNumber(allCalc.grandTotals.shutter)} cft</span>
                    </div>
                    <div class="grand-total-item">
                        <h4>🔧 Total Others</h4>
                        <span class="value" style="color: var(--others-color);">${formatNumber(allCalc.grandTotals.others)} cft</span>
                    </div>
                    <div class="grand-total-item">
                        <h4>📊 Grand Total</h4>
                        <span class="value" style="color: var(--secondary-color);">${formatNumber(allCalc.grandTotals.grand)} cft</span>
                    </div>
                </div>
            </div>
            
            <div class="table-container" style="margin-top: 30px;">
                <h2><span class="icon">📊</span> Floor-wise Summary</h2>
                <table>
                    <thead>
                        <tr>
                            <th>Floor</th>
                            <th>Frame (cft)</th>
                            <th>Shutter (cft)</th>
                            <th>Others (cft)</th>
                            <th>Total (cft)</th>
                        </tr>
                    </thead>
                    <tbody>
    `;

    for (const [floorKey, floorCalc] of Object.entries(allCalc.floorTotals)) {
        summaryHTML += `
            <tr>
                <td><strong>${floorCalc.floorName}</strong></td>
                <td class="value-frame">${formatNumber(floorCalc.totals.frame)}</td>
                <td class="value-shutter">${formatNumber(floorCalc.totals.shutter)}</td>
                <td class="value-others">${formatNumber(floorCalc.totals.others)}</td>
                <td><strong>${formatNumber(floorCalc.totals.grand)}</strong></td>
            </tr>
        `;
    }

    summaryHTML += `
                    </tbody>
                    <tfoot>
                        <tr style="background: linear-gradient(135deg, rgba(44, 90, 160, 0.3), rgba(78, 205, 196, 0.2)); font-weight: bold;">
                            <td>GRAND TOTAL</td>
                            <td class="value-frame">${formatNumber(allCalc.grandTotals.frame)}</td>
                            <td class="value-shutter">${formatNumber(allCalc.grandTotals.shutter)}</td>
                            <td class="value-others">${formatNumber(allCalc.grandTotals.others)}</td>
                            <td style="color: var(--secondary-color); font-size: 1.2rem;">${formatNumber(allCalc.grandTotals.grand)}</td>
                        </tr>
                    </tfoot>
                </table>
            </div>
        </div>
    `;

    return summaryHTML;
}

// ============================================
// EXCEL EXPORT FUNCTION
// ============================================

function exportToExcel() {
    const allCalc = calculateGrandTotals();

    // Create workbook
    const wb = XLSX.utils.book_new();

    // Create summary sheet
    const summaryData = [
        ['JOINERY WOOD CALCULATION - SUMMARY'],
        [],
        ['Floor', 'Frame (cft)', 'Shutter (cft)', 'Others (cft)', 'Total (cft)']
    ];

    for (const [floorKey, floorCalc] of Object.entries(allCalc.floorTotals)) {
        summaryData.push([
            floorCalc.floorName,
            Number(floorCalc.totals.frame.toFixed(3)),
            Number(floorCalc.totals.shutter.toFixed(3)),
            Number(floorCalc.totals.others.toFixed(3)),
            Number(floorCalc.totals.grand.toFixed(3))
        ]);
    }

    summaryData.push([]);
    summaryData.push([
        'GRAND TOTAL',
        Number(allCalc.grandTotals.frame.toFixed(3)),
        Number(allCalc.grandTotals.shutter.toFixed(3)),
        Number(allCalc.grandTotals.others.toFixed(3)),
        Number(allCalc.grandTotals.grand.toFixed(3))
    ]);

    const summarySheet = XLSX.utils.aoa_to_sheet(summaryData);
    XLSX.utils.book_append_sheet(wb, summarySheet, 'Summary');

    // Create floor-wise sheets
    for (const [floorKey, floorCalc] of Object.entries(allCalc.floorTotals)) {
        const floorData = [
            [`${floorCalc.floorName.toUpperCase()} - DETAILED BREAKDOWN`],
            ['Note: Frame calculation includes 2ft extra for wall fitting'],
            [],
            ['Designation', 'Name', 'Qty', 'Frame Size', 'Shutter Size', 'Frame/Unit (cft)', 'Frame Total (cft)',
                'Shutter/Unit (cft)', 'Shutter Total (cft)', 'Others Description',
                'Others Total (cft)', 'Grand Total (cft)']
        ];

        for (const item of floorCalc.items) {
            floorData.push([
                item.designation,
                item.name,
                item.count,
                item.frameSize,
                item.shutterSize,
                Number(item.framePerUnit.toFixed(3)),
                Number(item.frameTotal.toFixed(3)),
                Number(item.shutterPerUnit.toFixed(3)),
                Number(item.shutterTotal.toFixed(3)),
                item.othersDescription,
                Number(item.othersTotal.toFixed(3)),
                Number(item.grandTotal.toFixed(3))
            ]);
        }

        floorData.push([]);
        floorData.push([
            'FLOOR TOTALS', '', '', '', '',
            '', Number(floorCalc.totals.frame.toFixed(3)),
            '', Number(floorCalc.totals.shutter.toFixed(3)),
            '', Number(floorCalc.totals.others.toFixed(3)),
            Number(floorCalc.totals.grand.toFixed(3))
        ]);

        const floorSheet = XLSX.utils.aoa_to_sheet(floorData);
        XLSX.utils.book_append_sheet(wb, floorSheet, floorCalc.floorName);
    }

    // Create joinery details reference sheet
    const refData = [
        ['JOINERY DETAILS REFERENCE'],
        [],
        ['Designation', 'Name', 'Width (ft)', 'Height (ft)', 'Frame Size', 'Shutter Thickness', 'Others']
    ];

    for (const [key, item] of Object.entries(joineryData)) {
        refData.push([
            key,
            item.name,
            item.width,
            item.height,
            `${item.frameWidth}"x${item.frameDepth}"`,
            item.shutterThickness ? `${item.shutterThickness}"` : '-',
            item.others || '-'
        ]);
    }

    const refSheet = XLSX.utils.aoa_to_sheet(refData);
    XLSX.utils.book_append_sheet(wb, refSheet, 'Joinery Reference');

    // Save workbook
    XLSX.writeFile(wb, 'Joinery_Wood_Calculation.xlsx');
}

// ============================================
// INITIALIZATION
// ============================================

function initApp() {
    const allCalc = calculateGrandTotals();
    const contentContainer = document.getElementById('content');

    // Render all floor sections
    let contentHTML = '';

    for (const [floorKey, floorCalc] of Object.entries(allCalc.floorTotals)) {
        contentHTML += renderFloorSection(floorKey, floorCalc);
    }

    contentHTML += renderSummarySection(allCalc);

    contentContainer.innerHTML = contentHTML;

    // Set initial active tab
    showFloor('ground');
}

function showFloor(floorKey) {
    // Update tab buttons
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    document.querySelector(`[data-floor="${floorKey}"]`).classList.add('active');

    // Update floor sections
    document.querySelectorAll('.floor-section').forEach(section => {
        section.classList.remove('active');
    });
    document.getElementById(`floor-${floorKey}`).classList.add('active');
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', initApp);
