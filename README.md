# StockLedger

A personal Stock Management Application built with HTML, CSS, and Vanilla JavaScript. Manage multiple individuals' stock investments through a single Demat account with separate portfolios, transaction history, and profit/loss tracking.

## Features

- **Individual Profile Management** - Create and manage profiles for different individuals
- **Stock Purchase Recording** - Record buy transactions with quantity, price, date, and charges
- **Stock Sale Recording** - Record sell transactions with validation against available holdings
- **Portfolio Tracking** - View holdings with average purchase price, current value, and unrealized P/L
- **Dashboard** - Overall view of all individuals, combined holdings, and portfolio performance
- **Transaction History** - Complete history of all purchases and sales with filtering
- **Manual Price Updates** - Update current stock prices to track unrealized gains/losses
- **LocalStorage Persistence** - All data stored locally in the browser
- **Data Export/Import** - Backup and restore your data as JSON

## Tech Stack

- **HTML5** - Semantic structure
- **CSS3** - Modern styling with CSS custom properties (variables)
- **Vanilla JavaScript** - ES6+ modules, no frameworks
- **LocalStorage** - Client-side data persistence
- **Git/GitHub** - Version control

## Color Palette

- **Rose**: `#F6E2E9` - Light accent color
- **Cream**: `#FEFAF3` - Main background
- **Sage Light**: `#B8CFB3` - Secondary accent
- **Sage**: `#84A282` - Primary brand color

## Project Structure

```
stock-manager/
├── index.html          # Main HTML file
├── README.md           # This file
├── .gitignore          # Git ignore rules
├── assets/             # Images, icons, fonts
├── css/
│   └── style.css       # All styles
├── js/
│   ├── data.js         # Data management & business logic
│   └── app.js          # UI rendering & event handling
└── docs/               # Documentation
```

## Getting Started

### Prerequisites

- A modern web browser (Chrome, Firefox, Safari, Edge)
- No server required - runs entirely in the browser

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/stockledger.git
   cd stockledger
   ```

2. Open `index.html` in your browser:
   - Double-click the file, OR
   - Use a local server: `npx serve` or `python -m http.server`

### Usage

1. **Add Individuals** - Click "Add Individual" to create profiles for each person
2. **Record Purchases** - Click "Record Purchase" to add buy transactions
3. **Record Sales** - Click the sell button (📤) on any holding to sell shares
4. **Update Prices** - Click the price button (💲) to update current market prices
5. **View Dashboard** - See overall portfolio performance and individual summaries

## Data Model

### Profile
```javascript
{
  id: string,
  name: string,
  email: string,
  phone: string,
  notes: string,
  createdAt: ISODateString,
  updatedAt: ISODateString
}
```

### Holding
```javascript
{
  id: string,
  individualId: string,
  stockName: string,
  symbol: string,
  quantity: number,
  avgPrice: number,
  currentPrice: number,
  totalInvested: number,
  totalCharges: number,
  createdAt: ISODateString,
  updatedAt: ISODateString
}
```

### Transaction
```javascript
{
  id: string,
  type: 'buy' | 'sell',
  individualId: string,
  stockName: string,
  symbol: string,
  quantity: number,
  price: number,
  charges: number,
  date: ISODateString,
  total: number,
  createdAt: ISODateString
}
```

## Development

### Branching Strategy

- `main` - Stable, working version
- `feature/*` - Feature branches
- `fix/*` - Bug fix branches

### Commit Convention

- `feat:` - New feature
- `fix:` - Bug fix
- `style:` - UI/style changes
- `docs:` - Documentation
- `refactor:` - Code refactoring

### Milestones

- v0.1.0: Project setup and basic UI
- v0.2.0: Individual profiles
- v0.3.0: Stock purchases
- v0.4.0: Stock selling and calculations
- v0.5.0: LocalStorage persistence
- v0.6.0: Individual portfolio dashboard
- v0.7.0: Overall dashboard
- v0.8.0: Transaction history and backup
- v0.9.0: Testing and final improvements
- v1.0.0: First stable release

## Business Logic

### Demat Account vs Individual Allocation

The application distinguishes between:
- **Actual Demat Holdings** - Total shares held in your Demat account
- **Individual Allocations** - Internal tracking of who owns what portion

Example: Your Demat holds 100 shares of RELIANCE
- 40 shares allocated to you
- 60 shares allocated to another individual

The app maintains both views simultaneously.

### Calculations

- **Average Purchase Price** = Total Invested / Total Quantity
- **Current Value** = Quantity × Current Price
- **Unrealized P/L** = Current Value - Total Invested
- **Realized P/L** = Calculated from sell transactions vs average buy price

## Future Enhancements

- Multiple Demat account support
- Live stock price integration
- Dividend tracking
- Stock splits/bonus shares
- CSV import/export
- Advanced reporting
- React frontend
- Backend with database
- Authentication & cloud sync

## License

MIT License - Feel free to use and modify for personal use.

## Author

Built by Saifullah Khalid as a learning project for vanilla JavaScript development.
StockLedger is now deployed using GitHub Pages
