import streamlit as st
import pandas as pd
from io import BytesIO
import json
import os

# ============================================
# PAGE CONFIGURATION
# ============================================
st.set_page_config(
    page_title="Joinery Wood Calculation",
    page_icon="🪵",
    layout="wide"
)

# ============================================
# CONFIGURATION PERSISTENCE
# ============================================
CONFIG_FILE = "checkbox_config.json"

def load_checkbox_config():
    """Load checkbox configuration from JSON file"""
    if os.path.exists(CONFIG_FILE):
        try:
            with open(CONFIG_FILE, 'r') as f:
                return json.load(f)
        except (json.JSONDecodeError, IOError):
            return {}
    return {}

def save_checkbox_config(config):
    """Save checkbox configuration to JSON file"""
    try:
        with open(CONFIG_FILE, 'w') as f:
            json.dump(config, f, indent=2)
    except IOError:
        pass

def get_checkbox_key(floor_name, designation):
    """Generate a unique key for checkbox state"""
    return f"cb_{floor_name}_{designation}"

def initialize_checkbox_states(floor_counts):
    """Initialize session state for all checkboxes - all selected by default"""
    saved_config = load_checkbox_config()
    
    for floor_name, designations in floor_counts.items():
        for designation in designations.keys():
            key = get_checkbox_key(floor_name, designation)
            if key not in st.session_state:
                # Use saved config if available, otherwise default to True
                st.session_state[key] = saved_config.get(key, True)

# ============================================
# JOINERY DATA DEFINITIONS
# ============================================
joinery_data = {
    # Windows
    "W": {
        "name": "Window (W)",
        "type": "window",
        "width": 6,
        "height": 4,
        "frameWidth": 3,
        "frameDepth": 5,
        "verticalBars": 2,
        "shutterThickness": 1.5,
        "shutterWidth": 3,
        "hasShutter": True,
        "others": None
    },
    "W1": {
        "name": "Window (W1)",
        "type": "window",
        "width": 4,
        "height": 4,
        "frameWidth": 3,
        "frameDepth": 5,
        "verticalBars": 1,
        "shutterThickness": 1.5,
        "shutterWidth": 3,
        "hasShutter": True,
        "others": None
    },
    "FW": {
        "name": "Fixed Window (FW)",
        "type": "window",
        "width": 6,
        "height": 3,
        "frameWidth": 3,
        "frameDepth": 5,
        "verticalBars": 1,
        "shutterThickness": 1.5,
        "shutterWidth": 3,
        "hasShutter": True,
        "others": None
    },
    "W2": {
        "name": "Window (W2)",
        "type": "window",
        "width": 2,
        "height": 6,
        "frameWidth": 3,
        "frameDepth": 5,
        "verticalBars": 0,
        "shutterThickness": 1.5,
        "shutterWidth": 3,
        "hasShutter": True,
        "others": None
    },
    "KW": {
        "name": "Kitchen Window (KW)",
        "type": "window",
        "width": 3,
        "height": 3,
        "frameWidth": 3,
        "frameDepth": 5,
        "verticalBars": 1,
        "shutterThickness": 1.5,
        "shutterWidth": 3,
        "hasShutter": True,
        "others": None
    },
    "GW": {
        "name": "GW (Steps)",
        "type": "window",
        "width": 4.5,
        "height": 20,
        "frameWidth": 3,
        "frameDepth": 5,
        "verticalBars": 1,
        "shutterThickness": 1.5,
        "shutterWidth": 3,
        "hasShutter": True,
        "others": None
    },
    # Ventilators
    "V": {
        "name": "Ventilator (V)",
        "type": "ventilator",
        "width": 2.5,
        "height": 2,
        "frameWidth": 3,
        "frameDepth": 4,
        "verticalBars": 0,
        "hasShutter": False,
        "others": "Louvres 12 phi diameter rods"
    },
    "V1": {
        "name": "Ventilator (V1)",
        "type": "ventilator",
        "width": 2.5,
        "height": 2,
        "frameWidth": 3,
        "frameDepth": 4,
        "verticalBars": 0,
        "hasShutter": False,
        "others": "Louvres 12 phi diameter rods"
    },
    # Doors
    "MD": {
        "name": "Main Door (MD)",
        "type": "door",
        "width": 3.5,
        "height": 7,
        "frameWidth": 4,
        "frameDepth": 6,
        "verticalBars": 0,
        "shutterThickness": 1.5,
        "hasShutter": True,
        "others": None
    },
    "D": {
        "name": "Door (D)",
        "type": "door",
        "width": 3,
        "height": 7,
        "frameWidth": 3,
        "frameDepth": 5,
        "verticalBars": 0,
        "shutterThickness": 1.5,
        "hasShutter": True,
        "others": None
    },
    "D1": {
        "name": "Door (D1)",
        "type": "door",
        "width": 2.5,
        "height": 7,
        "frameWidth": 3,
        "frameDepth": 4,
        "verticalBars": 0,
        "hasShutter": False,
        "others": "Flush door"
    },
    "SD": {
        "name": "Sliding Door (SD)",
        "type": "door",
        "width": 2.5,
        "height": 7,
        "frameWidth": 3,
        "frameDepth": 4,
        "verticalBars": 0,
        "hasShutter": False,
        "others": "Flush door/Glass door"
    }
}

# ============================================
# FLOOR-WISE JOINERY COUNTS
# ============================================
floor_counts = {
    "Ground Floor": {
        "W1": 3, "V": 1, "D": 1, "D1": 1, "KW": 1, "MD": 1
    },
    "First Floor": {
        "W": 1, "W1": 1, "W2": 2, "GW": 1, "V": 3, "V1": 1,
        "D": 3, "D1": 3, "KW": 1, "FW": 1, "MD": 1
    },
    "Second Floor": {
        "W": 1, "W1": 3, "V": 2, "D": 3, "D1": 1, "SD": 1
    },
    "Third Floor": {
        "W1": 3, "V": 2, "D": 3, "D1": 1, "SD": 1
    }
}

# ============================================
# CALCULATION FUNCTIONS
# ============================================

def calculate_frame_volume(designation):
    """Calculate frame wood volume in cubic feet"""
    item = joinery_data.get(designation)
    if not item:
        return 0
    
    frame_width_ft = item["frameWidth"] / 12
    frame_depth_ft = item["frameDepth"] / 12
    
    # Horizontal bars (top + bottom) with 0.5ft wall extension each side
    wall_extension = 0.5
    horizontal_length = item["width"] + wall_extension + wall_extension
    horizontal_volume = horizontal_length * frame_width_ft * frame_depth_ft * 2
    
    # Vertical bars = 2 edge bars + middle bars
    middle_bars = item.get("verticalBars", 0)
    total_vertical_bars = 2 + middle_bars
    vertical_volume = item["height"] * frame_width_ft * frame_depth_ft * total_vertical_bars
    
    return horizontal_volume + vertical_volume

def calculate_shutter_volume(designation):
    """Calculate shutter wood volume in cubic feet"""
    item = joinery_data.get(designation)
    if not item or not item.get("hasShutter"):
        return 0
    
    shutter_thickness_ft = item.get("shutterThickness", 1.5) / 12
    
    if item["type"] == "window":
        shutter_width_ft = item.get("shutterWidth", 3) / 12
        shutter_perimeter = 2 * (item["width"] + item["height"])
        return shutter_perimeter * shutter_width_ft * shutter_thickness_ft
    elif item["type"] == "door":
        return item["width"] * item["height"] * shutter_thickness_ft
    
    return 0

def calculate_others_volume(designation):
    """Calculate others volume (louvres, flush doors, etc.)"""
    item = joinery_data.get(designation)
    if not item or not item.get("others"):
        return 0
    
    if "Flush door" in item["others"] or "Glass door" in item["others"]:
        return item["width"] * item["height"] * (1.5 / 12)
    
    if "Louvres" in item["others"]:
        rods_per_foot = 4
        total_rods = item["height"] * rods_per_foot
        rod_dia_ft = 0.039
        return total_rods * item["width"] * 3.14159 * (rod_dia_ft / 2) ** 2
    
    return 0

def calculate_item_volumes(designation, count):
    """Calculate all volumes for a single joinery item"""
    item = joinery_data.get(designation)
    frame_per_unit = calculate_frame_volume(designation)
    shutter_per_unit = calculate_shutter_volume(designation)
    others_per_unit = calculate_others_volume(designation)
    
    width = item["width"] if item else 0
    height = item["height"] if item else 0
    middle_bars = item.get("verticalBars", 0) if item else 0
    total_vertical_bars = 2 + middle_bars
    
    frame_size = f'{item["frameWidth"]}"×{item["frameDepth"]}"' if item else "-"
    
    # Shutter size
    shutter_size = "-"
    if item and item.get("hasShutter"):
        if item["type"] == "window" and item.get("shutterWidth"):
            shutter_size = f'{item["shutterWidth"]}"×{item.get("shutterThickness", 1.5)}"'
        elif item.get("shutterThickness"):
            shutter_size = f'{item.get("shutterThickness")}" thick'
    
    # Calculate breakdown
    frame_width_ft = item["frameWidth"] / 12 if item else 0
    frame_depth_ft = item["frameDepth"] / 12 if item else 0
    
    wall_extension = 0.5
    horizontal_length = width + wall_extension + wall_extension
    horizontal_per_unit = horizontal_length * frame_width_ft * frame_depth_ft * 2
    horizontal_total = horizontal_per_unit * count
    
    vertical_per_unit = height * frame_width_ft * frame_depth_ft * total_vertical_bars
    vertical_total = vertical_per_unit * count
    
    return {
        "designation": designation,
        "name": item["name"] if item else designation,
        "count": count,
        "width": width,
        "height": height,
        "total_vertical_bars": total_vertical_bars,
        "frame_size": frame_size,
        "shutter_size": shutter_size,
        "horizontal_total": horizontal_total,
        "vertical_total": vertical_total,
        "frame_per_unit": frame_per_unit,
        "frame_total": frame_per_unit * count,
        "shutter_per_unit": shutter_per_unit,
        "shutter_total": shutter_per_unit * count,
        "others_per_unit": others_per_unit,
        "others_total": others_per_unit * count,
        "others_desc": item.get("others", "-") if item else "-",
        "grand_total": (frame_per_unit + shutter_per_unit + others_per_unit) * count
    }

def calculate_floor_volumes(floor_name, selected_designations=None):
    """Calculate all volumes for a floor, filtering by selected designations"""
    floor_items = floor_counts.get(floor_name, {})
    items = []
    totals = {"frame": 0, "shutter": 0, "others": 0, "horizontal": 0, "vertical": 0}
    
    for designation, count in floor_items.items():
        item_calc = calculate_item_volumes(designation, count)
        # Add checkbox inclusion status
        key = get_checkbox_key(floor_name, designation)
        is_included = st.session_state.get(key, True) if selected_designations is None else designation in selected_designations
        item_calc["included"] = is_included
        items.append(item_calc)
        
        # Only add to totals if included
        if is_included:
            totals["frame"] += item_calc["frame_total"]
            totals["shutter"] += item_calc["shutter_total"]
            totals["others"] += item_calc["others_total"]
            totals["horizontal"] += item_calc["horizontal_total"]
            totals["vertical"] += item_calc["vertical_total"]
    
    totals["grand"] = totals["frame"] + totals["shutter"] + totals["others"]
    return items, totals

def calculate_grand_totals():
    """Calculate grand totals across all floors, respecting checkbox states"""
    grand = {"frame": 0, "shutter": 0, "others": 0}
    
    for floor_name in floor_counts.keys():
        _, totals = calculate_floor_volumes(floor_name)
        grand["frame"] += totals["frame"]
        grand["shutter"] += totals["shutter"]
        grand["others"] += totals["others"]
    
    grand["total"] = grand["frame"] + grand["shutter"] + grand["others"]
    return grand

def save_current_config():
    """Save all checkbox states to config file"""
    config = {}
    for floor_name, designations in floor_counts.items():
        for designation in designations.keys():
            key = get_checkbox_key(floor_name, designation)
            config[key] = st.session_state.get(key, True)
    save_checkbox_config(config)

# ============================================
# STREAMLIT UI
# ============================================

# Custom CSS
st.markdown("""
<style>
    .metric-card {
        background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
        padding: 20px;
        border-radius: 15px;
        text-align: center;
        border: 1px solid #4ecdc4;
    }
    .metric-value {
        font-size: 2rem;
        font-weight: bold;
        color: #4ecdc4;
    }
    .metric-label {
        color: #a0a0a0;
        font-size: 0.9rem;
    }
    .stDataFrame {
        background-color: #1a1a2e;
    }
</style>
""", unsafe_allow_html=True)

# Initialize checkbox states
initialize_checkbox_states(floor_counts)

# Header
st.title("🪵 Joinery Wood Calculation")
st.caption("Calculate wood requirements for Frames, Shutters & Other components in Cubic Feet")

# Calculate grand totals
grand_totals = calculate_grand_totals()

# Summary Cards
col1, col2, col3, col4 = st.columns(4)

with col1:
    st.metric("Total Frame Wood", f"{grand_totals['frame']:.3f} cft")
with col2:
    st.metric("Total Shutter Wood", f"{grand_totals['shutter']:.3f} cft")
with col3:
    st.metric("Total Others", f"{grand_totals['others']:.3f} cft")
with col4:
    st.metric("🏆 Grand Total", f"{grand_totals['total']:.3f} cft")

st.divider()

# Floor Tabs
floor_names = list(floor_counts.keys()) + ["Summary"]
tabs = st.tabs(floor_names)

# Floor-wise tables
for i, floor_name in enumerate(floor_names[:-1]):
    with tabs[i]:
        st.subheader(f"📋 {floor_name} - Detailed Breakdown")
        
        # Designation checkboxes in an expander
        with st.expander("☑️ Select Designations to Include in Calculation", expanded=True):
            floor_designations = list(floor_counts[floor_name].keys())
            num_cols = min(len(floor_designations), 6)  # Max 6 columns
            checkbox_cols = st.columns(num_cols)
            
            for idx, designation in enumerate(floor_designations):
                key = get_checkbox_key(floor_name, designation)
                item = joinery_data.get(designation, {})
                item_name = item.get("name", designation) if item else designation
                
                with checkbox_cols[idx % num_cols]:
                    # Create checkbox with callback to save config
                    new_value = st.checkbox(
                        f"{designation}",
                        value=st.session_state.get(key, True),
                        key=key,
                        help=f"{item_name}"
                    )
            
            # Save configuration whenever checkboxes change
            save_current_config()
        
        items, totals = calculate_floor_volumes(floor_name)
        
        # Create DataFrame
        df_data = []
        for item in items:
            status = "✓" if item.get("included", True) else "✗"
            df_data.append({
                "Include": status,
                "Designation": item["designation"],
                "Name": item["name"],
                "Qty": item["count"],
                "W×H (ft)": f'{item["width"]}×{item["height"]}',
                "Frame Size": item["frame_size"],
                "Shutter Size": item["shutter_size"],
                "Horz Bars": f'({item["width"]}+1)×2',
                "Horz (cft)": round(item["horizontal_total"], 3),
                "Vert Bars": item["total_vertical_bars"],
                "Vert (cft)": round(item["vertical_total"], 3),
                "Frame Total": round(item["frame_total"], 3),
                "Shutter": round(item["shutter_total"], 3),
                "Others": round(item["others_total"], 3),
                "Grand Total": round(item["grand_total"], 3)
            })
        
        df = pd.DataFrame(df_data)
        st.dataframe(df, use_container_width=True, hide_index=True)
        
        # Floor totals - styled cards
        st.markdown("### 📊 Floor Totals (Selected Items Only)")
        tot_col1, tot_col2, tot_col3, tot_col4 = st.columns(4)
        with tot_col1:
            st.metric("🪵 Frame", f"{totals['frame']:.3f} cft")
        with tot_col2:
            st.metric("🚪 Shutter", f"{totals['shutter']:.3f} cft")
        with tot_col3:
            st.metric("📦 Others", f"{totals['others']:.3f} cft")
        with tot_col4:
            st.metric("🏆 Grand Total", f"{totals['grand']:.3f} cft")

# Summary Tab
with tabs[-1]:
    st.subheader("🏢 Building Grand Totals")
    
    summary_data = []
    for floor_name in floor_counts.keys():
        _, totals = calculate_floor_volumes(floor_name)
        summary_data.append({
            "Floor": floor_name,
            "Frame (cft)": round(totals["frame"], 3),
            "Shutter (cft)": round(totals["shutter"], 3),
            "Others (cft)": round(totals["others"], 3),
            "Total (cft)": round(totals["grand"], 3)
        })
    
    summary_df = pd.DataFrame(summary_data)
    st.dataframe(summary_df, use_container_width=True, hide_index=True)
    
    st.markdown(f"""
    ### 🏆 Building Grand Total: **{grand_totals['total']:.3f} cft**
    """)

st.divider()

# Export to Excel
def create_excel():
    output = BytesIO()
    with pd.ExcelWriter(output, engine='openpyxl') as writer:
        for floor_name in floor_counts.keys():
            items, _ = calculate_floor_volumes(floor_name)
            df_data = []
            for item in items:
                df_data.append({
                    "Designation": item["designation"],
                    "Name": item["name"],
                    "Qty": item["count"],
                    "W×H (ft)": f'{item["width"]}×{item["height"]}',
                    "Frame Total": round(item["frame_total"], 3),
                    "Shutter": round(item["shutter_total"], 3),
                    "Others": round(item["others_total"], 3),
                    "Grand Total": round(item["grand_total"], 3)
                })
            df = pd.DataFrame(df_data)
            df.to_excel(writer, sheet_name=floor_name[:31], index=False)
    
    return output.getvalue()

col1, col2, col3 = st.columns([1, 1, 1])
with col2:
    excel_data = create_excel()
    st.download_button(
        label="📥 Export to Excel",
        data=excel_data,
        file_name="joinery_calculation.xlsx",
        mime="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
    )

st.divider()

# Footer
st.caption("Joinery Wood Calculation System | All measurements in Cubic Feet (cft)")
st.caption("Frame = 2 × (Width + Height) × Frame Width × Frame Depth | Shutter = Perimeter × Shutter Width × Thickness")
