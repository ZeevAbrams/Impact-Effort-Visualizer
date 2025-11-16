# Usage Guide - Impact Effort Visualizer

## Quick Start

1. **Start the application:**
   ```bash
   npm run dev
   ```
   Open your browser to `http://localhost:5173`

2. **Enter your concepts:**
   - Type concept names in the "Concept" column
   - Add Impact scores (1-10) where 10 = highest impact
   - Add Effort scores (1-10) where 10 = highest effort

3. **Watch the magic happen:**
   - Points automatically appear on the chart as you enter scores
   - Each point is labeled with its row number

## Two Ways to Edit

### Method 1: Edit in the Table
- Simply type in any field
- Impact and Effort values are automatically clamped to 1-10
- Empty values remove the point from the chart

### Method 2: Drag Points on the Chart
1. Click on any point
2. Drag it to a new position
3. Release to update
4. The table automatically updates with new values
5. Values snap to integers between 1-10

## Understanding the Quadrants

The chart is divided into four colored zones:

### 🟢 Quick Wins (Top-Left, Green)
- **High Impact, Low Effort**
- **Priority: DO THESE FIRST!**
- Best ROI for your time and resources
- Examples: Bug fixes with high user impact, simple UX improvements

### 🔵 Major Projects (Top-Right, Blue)
- **High Impact, High Effort**
- **Priority: Plan carefully**
- Worth doing but require significant resources
- Examples: Major feature launches, platform migrations

### 🟡 Fill In Tasks (Bottom-Left, Yellow)
- **Low Impact, Low Effort**
- **Priority: Do when you have spare time**
- Nice to have but not critical
- Examples: Minor polish, small optimizations

### 🔴 Money Pit (Bottom-Right, Pink)
- **Low Impact, High Effort**
- **Priority: Avoid or reconsider**
- Poor ROI - question if these are worth doing
- Examples: Over-engineered solutions, low-value features

## Tips & Tricks

### Efficient Data Entry
1. Paste concept names from Excel/spreadsheet
2. Use Tab key to move between fields quickly
3. Enter scores as you go or all at once

### Visual Analysis
- Look for clusters of points in each quadrant
- Identify your "Quick Wins" zone (top-left)
- Question anything in the "Money Pit" (bottom-right)
- Balance "Major Projects" with available resources

### Collaborative Use
- Share your screen during planning meetings
- Drag points in real-time during discussions
- Use the Reset button to start fresh scenarios
- Take screenshots for documentation

### Best Practices

#### Scoring Impact (Y-axis)
- **10**: Critical business impact, affects many users
- **7-9**: Significant impact, important to key segments
- **4-6**: Moderate impact, nice to have
- **1-3**: Minimal impact, edge cases

#### Scoring Effort (X-axis)
- **10**: Months of work, multiple teams
- **7-9**: Weeks of work, significant complexity
- **4-6**: Days to weeks, moderate complexity
- **1-3**: Hours to days, straightforward

#### Team Calibration
- Discuss scoring criteria with your team
- Use relative scoring (compare items to each other)
- Review and adjust scores as you learn more
- Update regularly as priorities change

## Common Workflows

### Product Planning Session
1. Brainstorm 10-20 product ideas
2. Score each on impact and effort
3. Identify Quick Wins for next sprint
4. Plan Major Projects for next quarter
5. Defer or cancel Money Pit items

### Sprint Planning
1. Import backlog items
2. Score based on current sprint capacity
3. Select Quick Wins to maximize value
4. Balance with 1-2 Major Project items
5. Fill remaining capacity with Fill In Tasks

### Stakeholder Presentation
1. Populate with proposed initiatives
2. Show visual prioritization
3. Explain quadrant strategy
4. Get buy-in on Quick Wins
5. Discuss resource allocation for Major Projects

## Keyboard Shortcuts

- **Tab**: Move to next field
- **Shift+Tab**: Move to previous field
- **Enter**: Move down in same column
- **Escape**: Clear focus from input

## Troubleshooting

### Points not appearing?
- Check that both Impact AND Effort have values
- Values must be between 1-10
- Try clicking in the field and re-entering

### Drag not working?
- Make sure you're clicking directly on a point (blue circle)
- Try clicking and holding for a moment before dragging
- Refresh the page if issues persist

### Table and chart out of sync?
- This shouldn't happen, but if it does:
- Click the "Reset All" button
- Re-enter your data
- Report the issue if it persists

## Resetting

Click the **"Reset All"** button in the header to:
- Clear all concept names
- Clear all scores
- Remove all points from the chart
- Start fresh

**Warning:** There's no undo! Make sure you've saved any data you need before resetting.

## Data Management

### No Auto-Save
- This app doesn't save data automatically
- All data is lost when you refresh or close the page
- Take screenshots or export data manually if needed

### Exporting Data
Currently, there's no built-in export feature. To save your work:
1. Take a screenshot of the chart
2. Copy concept names and scores from the table
3. Paste into Excel/Sheets for permanent storage

### Importing Data
To import from Excel:
1. Copy concept names from your spreadsheet
2. Paste into the Concept column (one at a time)
3. Manually enter Impact and Effort scores
4. Or type/paste values directly into the table

## Mobile Usage

The app works on mobile devices:
- Table and chart stack vertically on small screens
- Touch to drag points on the chart
- Pinch to zoom (browser default)
- Use landscape mode for better view

## Browser Compatibility

Tested and working on:
- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)

## Need Help?

- Check the README.md for technical details
- Review IMPLEMENTATION_SUMMARY.md for architecture info
- Open an issue on GitHub for bugs or feature requests

---

**Pro Tip:** Use this tool in recurring planning meetings to build a habit of impact-driven prioritization. Over time, your team will develop a shared understanding of what "high impact" and "low effort" really mean in your context.

