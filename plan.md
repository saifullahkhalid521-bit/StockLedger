# Project Brief: Personal Stock Management Application

## 1. Project Overview

I want to build a personal Stock Management Application using HTML, CSS, and Vanilla JavaScript.

The main purpose of this application is to manage and track stocks belonging to multiple individuals through a single Demat account.

Currently, I have one Demat account in my name. Through this account, I purchase stocks for different individuals, including myself and other people.

I want an application that allows me to maintain separate stock records for each individual, even though all the stocks are purchased through the same Demat account.

The application is intended for my personal use and should solve my actual stock management problem.

## 2. Main Objective

The primary objective is to create a simple, practical, and functional stock management system that allows me to:

- Manage multiple individual profiles.
- Track stocks belonging to each individual separately.
- Record stock purchases and sales.
- Calculate investment amounts and profit/loss.
- Maintain complete transaction history.
- View individual and overall investment summaries.
- Store all information locally in the browser.

The application should focus on solving the core problem rather than introducing unnecessary features.

## 3. Technologies

### Frontend

- HTML5 — application structure and pages.
- CSS3 — styling, responsive design, and layout.
- Vanilla JavaScript — application logic, DOM manipulation, event handling, stock calculations, and data management.
- LocalStorage — persistent storage of profiles, stock holdings, and transactions.

### Current Technical Limitations

For the initial version:

- No React.
- No TypeScript.
- No Node.js or Express.
- No backend.
- No SQL or NoSQL database.
- No external stock market API.
- No authentication system.

Stock prices will be entered or updated manually.

The application should work locally in the browser without requiring a server or internet connection.

## 4. Core Features — Initial Version

### A. Individual Profile Management

The application should allow me to:

- Create individual profiles.
- Edit profile information.
- View all individuals.
- Open a specific individual's portfolio.
- Track each person's stocks and transactions separately.

Each individual should have a unique identifier.

### B. Demat Account Management

Initially, the application will support one Demat account.

All stock purchases and holdings will belong to this account, but the application must maintain separate internal records for each individual's investments.

The structure should allow multiple Demat accounts to be introduced in the future.

### C. Stock Purchase Management

I should be able to record stock purchases with information such as:

- Individual profile.
- Stock name and symbol.
- Quantity purchased.
- Purchase price per share.
- Purchase date.
- Transaction charges, if applicable.

The application should update the individual's holdings after each purchase.

### D. Stock Selling Management

I should be able to record stock sales with:

- Individual profile.
- Stock name.
- Quantity sold.
- Selling price per share.
- Selling date.
- Transaction charges, if applicable.

The application should automatically update the remaining stock quantity and maintain the selling transaction in the history.

The application should prevent selling more shares than the individual currently holds.

### E. Portfolio Management

Each individual should have a separate portfolio displaying:

- Stock name and symbol.
- Total quantity held.
- Average purchase price.
- Total invested amount.
- Current stock price.
- Current portfolio value.
- Unrealized profit/loss.

Stock prices should be manually editable.

### F. Dashboard

The main dashboard should provide an overview of the entire stock management system.

It should display:

- Total number of individuals.
- Total invested amount.
- Total current portfolio value.
- Overall unrealized profit/loss.
- Individual investment summaries.
- Combined stock holdings across all individuals.

### G. Transaction History

The application should maintain a transaction history containing all purchases and sales.

Each transaction should include:

- Transaction type.
- Individual.
- Stock.
- Quantity.
- Price.
- Date.
- Charges, if applicable.

I should be able to view transaction history for a particular individual and for the overall portfolio.

### H. LocalStorage

All application data should be stored in LocalStorage.

The application should:

- Save data when changes occur.
- Load existing data when the application starts.
- Preserve information after refreshing or reopening the browser.
- Maintain relationships between individuals, stocks, and transactions.

The application should also be designed so that data can eventually be exported or backed up.

## 5. Important Business Logic

The application must distinguish between actual Demat account holdings and the internal allocation of stocks to individuals.

For example:

My Demat account may hold 100 shares of a company.

The application may internally allocate:

- 40 shares to me.
- 60 shares to another individual.

The application should display 100 shares as the total account holding while maintaining separate individual records.

Stock purchases, sales, and holdings must remain consistent across the overall account and individual portfolios.

## 6. Development Approach

I am a beginner developer currently learning JavaScript and React.

I have already built projects using HTML, CSS, and JavaScript, including a personal expense management application called Finora.

I want to build this stock management application using Vanilla JavaScript first because I need a working application as soon as possible.

I will later recreate this application using React after completing my React learning roadmap.

### My preferred development approach

- Keep the initial version simple.
- Build the application incrementally.
- Use modular JavaScript where appropriate.
- Write understandable and maintainable code.
- Avoid unnecessary abstractions and advanced concepts.
- Focus on functionality before adding advanced UI features.

I want to understand the code rather than simply copy and paste complete solutions from AI.

When helping me develop this project, explain concepts clearly and guide me through implementation step by step.

## 7. Future Possibilities

These features are not part of the initial version but may be introduced later:

- Multiple Demat account management.
- Live stock market prices.
- Dividend tracking.
- Stock splits and bonus shares.
- CSV import and export.
- Advanced portfolio reports.
- Backend using Node.js and Express.
- PostgreSQL database.
- React frontend.
- Secure authentication and cloud data synchronization.

The initial application should be structured in a way that makes future expansion possible without unnecessarily complicating the current version.

## 8. Instructions for the AI Assistant

Act as my development mentor and help me build this application step by step.

First, understand the project requirements and help me finalize the basic features.

Do not immediately generate the complete application or a large amount of code.

Help me make practical decisions about the application structure, data model, UI, and business logic.

Prioritize a working, simple, and reliable stock management application over advanced features.

The main goal is to solve my real-life stock management problem while improving my JavaScript development skills.



# Project Development Plan: Stock Management Application

## 1. Project Overview

I want to build a personal Stock Management Application using HTML, CSS, and Vanilla JavaScript.

I currently have one Demat account in my name, through which I purchase stocks for multiple individuals, including myself and other people.

The main purpose of this application is to manage each individual's stock investments separately while maintaining an overall view of the stocks held in my single Demat account.

I want to build a functional application that solves my real-life stock management problem as soon as possible.

## 2. Technology Stack

The initial version will use:

- HTML5 for structure.
- CSS3 for styling and responsive design.
- Vanilla JavaScript for application logic, DOM manipulation, events, and calculations.
- LocalStorage for persistent data storage.
- Git and GitHub for version control and project maintenance.

### Technologies not included in the initial version

- React
- TypeScript
- Node.js
- Express
- SQL or NoSQL databases
- Backend development
- External stock market APIs
- Authentication systems

Stock prices will be manually entered or updated.

The application should work locally in the browser without requiring a backend or internet connection.

In the future, I plan to recreate this application using React after completing my React learning roadmap. Backend and database integration may also be introduced in the future, but they are not part of the current project.

## 3. Main Features

The application should eventually include:

1. Individual profile management.
2. Single Demat account management.
3. Stock purchase management.
4. Stock selling management.
5. Individual stock portfolios.
6. Average purchase price calculations.
7. Realized and unrealized profit/loss calculations.
8. Individual and overall dashboards.
9. Transaction history.
10. LocalStorage persistence.
11. Data backup and restoration.
12. Search and filtering.

The initial version should remain simple and focused on essential functionality.

## 4. Phase-by-Phase Development Plan

Help me build the application through the following development phases.

### Phase 1: Project Setup and Basic UI

- Create the project folder and GitHub repository.
- Set up HTML, CSS, and JavaScript files.
- Create the basic application layout.
- Create the navigation bar or sidebar.
- Create an empty dashboard.
- Create placeholder sections for profiles, holdings, and transactions.
- Make the application responsive.

Initial folder structure:

stock-manager/
- index.html
- README.md
- .gitignore
- assets/
- css/
  - style.css
- js/
  - app.js
  - data.js
- docs/

### Phase 2: Individual Profile Management

- Add individual profiles.
- Display all individuals.
- Edit profile information.
- Delete profiles.
- Open individual profiles.
- Display an empty portfolio for each individual.

### Phase 3: Stock Purchase Management

- Record stock purchases.
- Select the individual associated with each purchase.
- Enter stock name, symbol, quantity, purchase price, date, and charges.
- Display stock holdings for each individual.
- Calculate total invested amount.
- Support multiple purchases of the same stock.

### Phase 4: Stock Selling and Portfolio Calculations

- Record stock sales.
- Validate available stock quantity.
- Update remaining holdings.
- Calculate average purchase price.
- Calculate realized profit/loss.
- Calculate unrealized profit/loss.
- Maintain accurate investment records.

Before implementing this phase, help me finalize the stock calculation methods and business logic.

### Phase 5: LocalStorage and Data Persistence

- Save individual profiles.
- Save stock transactions.
- Save stock prices.
- Load existing data when the application starts.
- Update LocalStorage whenever data changes.
- Handle invalid or missing stored data.

The application must preserve data after refreshing or reopening the browser.

### Phase 6: Individual Portfolio Dashboard

- Display each individual's stock holdings.
- Show total invested amount.
- Show current portfolio value.
- Show realized and unrealized profit/loss.
- Display stock-wise information.
- Display individual transaction history.
- Allow manual stock price updates.

### Phase 7: Overall Dashboard

- Display total number of individuals.
- Display combined investment amount.
- Display combined portfolio value.
- Display overall profit/loss.
- Display individual investment summaries.
- Allow searching and filtering individuals.

### Phase 8: Transaction History and Data Management

- Display all purchases and sales.
- Filter transactions by individual, stock, and date.
- Edit or delete incorrect transactions.
- Export application data to JSON or CSV.
- Implement data backup and restoration.

Prioritize JSON backup and restoration because it can preserve the complete application data.

### Phase 9: Testing and Bug Fixing

Test the application with realistic sample data.

Important test cases include:

- Adding multiple individuals.
- Purchasing the same stock multiple times.
- Selling part of a holding.
- Selling the entire holding.
- Preventing sales beyond available quantities.
- Refreshing the application.
- Editing and deleting transactions.
- Checking individual and overall calculations.
- Exporting and restoring data.

Fix bugs and validate calculations before using the application for actual financial records.

### Phase 10: Final UI Improvements and Deployment

- Improve responsive design.
- Improve form validation.
- Add confirmation messages.
- Add empty states.
- Improve the dashboard and portfolio layouts.
- Polish the user interface.
- Update the README.
- Deploy the application using a static hosting service such as GitHub Pages or Netlify.
- Release the first stable version as v1.0.0.

Remember that LocalStorage data remains in the browser where it was created and does not automatically synchronize between devices.

## 5. Git and GitHub Maintenance

I want to maintain this project professionally using Git and GitHub.

### Branching strategy

- main: Stable and working version.
- feature/profile-management
- feature/stock-purchases
- feature/stock-selling
- feature/local-storage
- feature/dashboard
- feature/transaction-history
- fix/calculation-bugs

Create branches only when their corresponding features are being developed.

### Development workflow

For every feature:

1. Update the main branch.
2. Create a feature branch.
3. Develop the feature.
4. Test the functionality.
5. Commit changes using meaningful commit messages.
6. Push the branch to GitHub.
7. Review changes through a pull request.
8. Merge into main only after the feature works correctly.
9. Delete the merged feature branch.

### Commit message convention

Use meaningful commit messages such as:

- feat: add individual profile management
- feat: implement stock purchase records
- feat: add LocalStorage persistence
- fix: prevent selling unavailable quantity
- fix: correct average purchase price calculation
- style: improve dashboard layout
- docs: update project README

### Suggested Git milestones

- v0.1.0: Project setup and basic UI.
- v0.2.0: Individual profiles.
- v0.3.0: Stock purchases.
- v0.4.0: Stock selling and calculations.
- v0.5.0: LocalStorage.
- v0.6.0: Individual portfolio.
- v0.7.0: Overall dashboard.
- v0.8.0: Transaction history and backup.
- v0.9.0: Testing and final improvements.
- v1.0.0: First stable release.

## 6. My Learning Background and Development Preferences

I am a beginner developer learning JavaScript and React.

I have already built projects using HTML, CSS, and JavaScript, including a personal expense management application called Finora.

I want to build this stock management application using Vanilla JavaScript first because I need a working application as soon as possible.

I want to understand the code rather than copy and paste complete solutions from AI.

When helping me:

- Explain concepts in simple language.
- Guide me step by step.
- Do not generate the complete application at once.
- Do not provide large amounts of code unless I specifically ask.
- Help me write the code myself.
- Explain why a particular implementation is needed.
- Encourage me to attempt the solution before providing it.
- Help me debug my code and understand the errors.
- Keep the project aligned with the current development phase.
- Avoid introducing unnecessary technologies or advanced concepts.

I want to learn through practical implementation while building a real-world application.

## 7. Important Architectural Considerations

The application must distinguish between actual Demat account holdings and the internal allocation of stocks to individuals.

For example, my Demat account may hold 100 shares of a company, while the application internally allocates:

- 40 shares to me.
- 60 shares to another individual.

The application should maintain accurate overall account holdings and separate individual investment records.

The data structure should also allow multiple Demat accounts to be introduced in the future without unnecessarily rebuilding the entire application.

Before implementing stock purchases, help me define the data structure for individuals, Demat accounts, stock holdings, and transactions.

Do not overcomplicate the initial implementation.

## 8. How I Want to Begin

Start by reviewing this complete project plan.

Then help me begin Phase 1: Project Setup and Basic UI.

Do not immediately generate the entire project or its complete code.

First, help me:

1. Finalize the initial folder structure.
2. Set up the GitHub repository.
3. Create the basic HTML, CSS, and JavaScript files.
4. Build the initial application layout.
5. Establish the Git workflow.

Once Phase 1 is complete, guide me through Phase 2 and continue incrementally.

The main objective is to build a simple, reliable, and useful Stock Management Application while improving my JavaScript development skills.