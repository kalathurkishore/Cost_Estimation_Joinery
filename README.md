# Joinery Wood Calculation

A Streamlit web application for calculating wood requirements for joinery work including frames, shutters, and other components.

## Features

- 🪵 Calculate frame wood volume (horizontal + vertical bars)
- 🚪 Calculate shutter wood volume (panel-based for windows, full panel for doors)
- 📊 Floor-wise detailed breakdown
- 📥 Export to Excel
- 🌐 Accessible anywhere via Streamlit Cloud

## Calculation Logic

### Frame Wood
- **Horizontal Bars**: (Width + 1ft wall extension) × Frame Width × Frame Depth × 2
- **Vertical Bars**: Height × Frame Width × Frame Depth × (2 edge bars + middle bars)

### Shutter Wood
- **Windows**: 2×(Width+Height) × Shutter Width × Shutter Thickness (panel-based)
- **Doors**: Width × Height × Shutter Thickness (full panel)

## Run Locally

```bash
pip install -r requirements.txt
streamlit run app.py
```

## Deploy to Streamlit Cloud

1. Push this repository to GitHub
2. Go to [share.streamlit.io](https://share.streamlit.io)
3. Sign in with GitHub
4. Click "New app"
5. Select your repository
6. Set main file to `app.py`
7. Click "Deploy"

## Files

- `app.py` - Main Streamlit application
- `requirements.txt` - Python dependencies
- `.streamlit/config.toml` - Streamlit configuration (dark theme)

## License

MIT License
