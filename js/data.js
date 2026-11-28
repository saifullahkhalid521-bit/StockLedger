/**
 * StockLedger - Data Management Module
 * Handles all data operations, LocalStorage persistence, and business logic
 */

const DataManager = (function() {
    // Storage keys
    const STORAGE_KEYS = {
        PROFILES: 'stockledger_profiles',
        HOLDINGS: 'stockledger_holdings',
        TRANSACTIONS: 'stockledger_transactions',
        SETTINGS: 'stockledger_settings'
    };

    // Default data structure
    let data = {
        profiles: [],
        holdings: [],
        transactions: [],
        settings: {
            currency: 'INR',
            dateFormat: 'YYYY-MM-DD'
        }
    };

    // Generate unique ID
    function generateId() {
        return Date.now().toString(36) + Math.random().toString(36).substr(2, 9);
    }

    // Format currency
    function formatCurrency(amount) {
        return new Intl.NumberFormat('en-IN', {
            style: 'currency',
            currency: 'INR',
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        }).format(amount);
    }

    // Format number
    function formatNumber(num) {
        return new Intl.NumberFormat('en-IN', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        }).format(num);
    }

    // Format date
    function formatDate(dateString) {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-IN', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });
    }

    // Calculate profit/loss
    function calculatePL(invested, currentValue) {
        return currentValue - invested;
    }

    // Calculate profit/loss percentage
    function calculatePLPercentage(invested, currentValue) {
        if (invested === 0) return 0;
        return ((currentValue - invested) / invested) * 100;
    }

    // Load data from LocalStorage
    function loadData() {
        try {
            const storedProfiles = localStorage.getItem(STORAGE_KEYS.PROFILES);
            const storedHoldings = localStorage.getItem(STORAGE_KEYS.HOLDINGS);
            const storedTransactions = localStorage.getItem(STORAGE_KEYS.TRANSACTIONS);
            const storedSettings = localStorage.getItem(STORAGE_KEYS.SETTINGS);

            if (storedProfiles) data.profiles = JSON.parse(storedProfiles);
            if (storedHoldings) data.holdings = JSON.parse(storedHoldings);
            if (storedTransactions) data.transactions = JSON.parse(storedTransactions);
            if (storedSettings) data.settings = { ...data.settings, ...JSON.parse(storedSettings) };

            // Ensure arrays
            data.profiles = Array.isArray(data.profiles) ? data.profiles : [];
            data.holdings = Array.isArray(data.holdings) ? data.holdings : [];
            data.transactions = Array.isArray(data.transactions) ? data.transactions : [];

            // Migrate old data if needed
            migrateData();

            return true;
        } catch (error) {
            console.error('Error loading data:', error);
            return false;
        }
    }

    // Save data to LocalStorage
    function saveData() {
        try {
            localStorage.setItem(STORAGE_KEYS.PROFILES, JSON.stringify(data.profiles));
            localStorage.setItem(STORAGE_KEYS.HOLDINGS, JSON.stringify(data.holdings));
            localStorage.setItem(STORAGE_KEYS.TRANSACTIONS, JSON.stringify(data.transactions));
            localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(data.settings));
            return true;
        } catch (error) {
            console.error('Error saving data:', error);
            return false;
        }
    }

    // Migrate old data structure
    function migrateData() {
        // Add currentPrice to holdings if missing
        data.holdings.forEach(holding => {
            if (holding.currentPrice === undefined) {
                holding.currentPrice = holding.avgPrice || 0;
            }
            if (holding.individualId === undefined && holding.profileId !== undefined) {
                holding.individualId = holding.profileId;
                delete holding.profileId;
            }
        });

        // Add charges to transactions if missing
        data.transactions.forEach(txn => {
            if (txn.charges === undefined) txn.charges = 0;
            if (txn.individualId === undefined && txn.profileId !== undefined) {
                txn.individualId = txn.profileId;
                delete txn.profileId;
            }
        });

        saveData();
    }

    // ========================================
    // Profile Operations
    // ========================================

    function getAllProfiles() {
        return [...data.profiles].sort((a, b) => a.name.localeCompare(b.name));
    }

    function getProfileById(id) {
        return data.profiles.find(p => p.id === id);
    }

    function createProfile(profileData) {
        const profile = {
            id: generateId(),
            name: profileData.name.trim(),
            email: profileData.email?.trim() || '',
            phone: profileData.phone?.trim() || '',
            notes: profileData.notes?.trim() || '',
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };

        data.profiles.push(profile);
        saveData();
        return profile;
    }

    function updateProfile(id, updates) {
        const index = data.profiles.findIndex(p => p.id === id);
        if (index === -1) return null;

        data.profiles[index] = {
            ...data.profiles[index],
            ...updates,
            updatedAt: new Date().toISOString()
        };

        saveData();
        return data.profiles[index];
    }

    function deleteProfile(id) {
        // Check if profile has holdings or transactions
        const hasHoldings = data.holdings.some(h => h.individualId === id);
        const hasTransactions = data.transactions.some(t => t.individualId === id);

        if (hasHoldings || hasTransactions) {
            throw new Error('Cannot delete profile with existing holdings or transactions');
        }

        const index = data.profiles.findIndex(p => p.id === id);
        if (index === -1) return false;

        data.profiles.splice(index, 1);
        saveData();
        return true;
    }

    // ========================================
    // Holding Operations
    // ========================================

    function getAllHoldings() {
        return [...data.holdings].sort((a, b) => {
            const profileA = getProfileById(a.individualId);
            const profileB = getProfileById(b.individualId);
            const nameA = profileA?.name || '';
            const nameB = profileB?.name || '';
            if (nameA !== nameB) return nameA.localeCompare(nameB);
            return a.stockName.localeCompare(b.stockName);
        });
    }

    function getHoldingsByIndividual(individualId) {
        return data.holdings
            .filter(h => h.individualId === individualId)
            .sort((a, b) => a.stockName.localeCompare(b.stockName));
    }

    function getHoldingById(id) {
        return data.holdings.find(h => h.id === id);
    }

    function getHoldingByIndividualAndSymbol(individualId, symbol) {
        return data.holdings.find(h => h.individualId === individualId && h.symbol === symbol);
    }

    function createHolding(holdingData) {
        const holding = {
            id: generateId(),
            individualId: holdingData.individualId,
            stockName: holdingData.stockName.trim(),
            symbol: holdingData.symbol.trim().toUpperCase(),
            quantity: parseFloat(holdingData.quantity),
            avgPrice: parseFloat(holdingData.price),
            currentPrice: parseFloat(holdingData.price), // Initially same as purchase price
            totalInvested: parseFloat(holdingData.quantity) * parseFloat(holdingData.price) + (parseFloat(holdingData.charges) || 0),
            totalCharges: parseFloat(holdingData.charges) || 0,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };

        data.holdings.push(holding);
        saveData();
        return holding;
    }

    function updateHolding(id, updates) {
        const index = data.holdings.findIndex(h => h.id === id);
        if (index === -1) return null;

        data.holdings[index] = {
            ...data.holdings[index],
            ...updates,
            updatedAt: new Date().toISOString()
        };

        saveData();
        return data.holdings[index];
    }

    function addToHolding(holdingId, quantity, price, charges = 0) {
        const holding = getHoldingById(holdingId);
        if (!holding) return null;

        const newQuantity = holding.quantity + quantity;
        const newTotalInvested = holding.totalInvested + (quantity * price) + charges;
        const newAvgPrice = newTotalInvested / newQuantity;

        return updateHolding(holdingId, {
            quantity: newQuantity,
            avgPrice: newAvgPrice,
            totalInvested: newTotalInvested,
            totalCharges: holding.totalCharges + charges
        });
    }

    function reduceHolding(holdingId, quantity) {
        const holding = getHoldingById(holdingId);
        if (!holding) return null;

        const newQuantity = holding.quantity - quantity;
        if (newQuantity < 0) return null;

        // Proportionally reduce invested amount based on quantity sold
        const investedPerShare = holding.totalInvested / holding.quantity;
        const newTotalInvested = investedPerShare * newQuantity;

        if (newQuantity === 0) {
            // Remove holding entirely
            return deleteHolding(holdingId);
        }

        return updateHolding(holdingId, {
            quantity: newQuantity,
            totalInvested: newTotalInvested,
            totalCharges: holding.totalCharges * (newQuantity / holding.quantity)
        });
    }

    function updateCurrentPrice(holdingId, price) {
        return updateHolding(holdingId, { currentPrice: parseFloat(price) });
    }

    function deleteHolding(id) {
        const index = data.holdings.findIndex(h => h.id === id);
        if (index === -1) return false;

        data.holdings.splice(index, 1);
        saveData();
        return true;
    }

    // ========================================
    // Transaction Operations
    // ========================================

    function getAllTransactions() {
        return [...data.transactions].sort((a, b) => new Date(b.date) - new Date(a.date));
    }

    function getTransactionsByIndividual(individualId) {
        return data.transactions
            .filter(t => t.individualId === individualId)
            .sort((a, b) => new Date(b.date) - new Date(a.date));
    }

    function getTransactionById(id) {
        return data.transactions.find(t => t.id === id);
    }

    function createTransaction(txnData) {
        const transaction = {
            id: generateId(),
            type: txnData.type, // 'buy' or 'sell'
            individualId: txnData.individualId,
            stockName: txnData.stockName.trim(),
            symbol: txnData.symbol.trim().toUpperCase(),
            quantity: parseFloat(txnData.quantity),
            price: parseFloat(txnData.price),
            charges: parseFloat(txnData.charges) || 0,
            date: txnData.date,
            total: parseFloat(txnData.quantity) * parseFloat(txnData.price) + (parseFloat(txnData.charges) || 0),
            createdAt: new Date().toISOString()
        };

        data.transactions.push(transaction);
        saveData();
        return transaction;
    }

    function updateTransaction(id, updates) {
        const index = data.transactions.findIndex(t => t.id === id);
        if (index === -1) return null;

        // Recalculate total if quantity or price changed
        let total = data.transactions[index].total;
        if (updates.quantity !== undefined || updates.price !== undefined || updates.charges !== undefined) {
            const qty = updates.quantity !== undefined ? updates.quantity : data.transactions[index].quantity;
            const prc = updates.price !== undefined ? updates.price : data.transactions[index].price;
            const chg = updates.charges !== undefined ? updates.charges : data.transactions[index].charges;
            total = qty * prc + chg;
        }

        data.transactions[index] = {
            ...data.transactions[index],
            ...updates,
            total: total
        };

        saveData();
        return data.transactions[index];
    }

    function deleteTransaction(id) {
        const index = data.transactions.findIndex(t => t.id === id);
        if (index === -1) return false;

        data.transactions.splice(index, 1);
        saveData();
        return true;
    }

    // ========================================
    // Calculations & Summaries
    // ========================================

    function getIndividualSummary(individualId) {
        const profile = getProfileById(individualId);
        if (!profile) return null;

        const holdings = getHoldingsByIndividual(individualId);
        const transactions = getTransactionsByIndividual(individualId);

        let totalInvested = 0;
        let totalCurrentValue = 0;
        let totalRealizedPL = 0;

        holdings.forEach(h => {
            totalInvested += h.totalInvested;
            totalCurrentValue += h.quantity * h.currentPrice;
        });

        // Calculate realized P/L from sell transactions
        transactions.filter(t => t.type === 'sell').forEach(t => {
            // Find the corresponding buy transactions to calculate realized P/L
            // For simplicity, we'll calculate based on average price at time of sale
            // This is a simplified calculation
            const buyTxns = transactions.filter(b => b.type === 'buy' && b.symbol === t.symbol);
            let avgBuyPrice = 0;
            let totalBuyQty = 0;
            buyTxns.forEach(b => {
                avgBuyPrice += b.price * b.quantity;
                totalBuyQty += b.quantity;
            });
            if (totalBuyQty > 0) {
                avgBuyPrice = avgBuyPrice / totalBuyQty;
                const realizedPL = (t.price - avgBuyPrice) * t.quantity - t.charges;
                totalRealizedPL += realizedPL;
            }
        });

        const unrealizedPL = totalCurrentValue - totalInvested;

        return {
            profile,
            holdingsCount: holdings.length,
            totalInvested,
            totalCurrentValue,
            unrealizedPL,
            realizedPL: totalRealizedPL,
            totalPL: unrealizedPL + totalRealizedPL,
            holdings,
            transactions
        };
    }

    function getOverallSummary() {
        const profiles = getAllProfiles();

        let totalIndividuals = profiles.length;
        let totalInvested = 0;
        let totalCurrentValue = 0;
        let totalRealizedPL = 0;

        profiles.forEach(profile => {
            const summary = getIndividualSummary(profile.id);
            if (summary) {
                totalInvested += summary.totalInvested;
                totalCurrentValue += summary.totalCurrentValue;
                totalRealizedPL += summary.realizedPL;
            }
        });

        const unrealizedPL = totalCurrentValue - totalInvested;

        // Combined holdings (aggregated by symbol)
        const combinedHoldings = {};
        data.holdings.forEach(h => {
            const key = h.symbol;
            if (!combinedHoldings[key]) {
                combinedHoldings[key] = {
                    symbol: h.symbol,
                    stockName: h.stockName,
                    totalQuantity: 0,
                    totalInvested: 0,
                    currentValue: 0,
                    individuals: []
                };
            }
            combinedHoldings[key].totalQuantity += h.quantity;
            combinedHoldings[key].totalInvested += h.totalInvested;
            combinedHoldings[key].currentValue += h.quantity * h.currentPrice;
            const profile = getProfileById(h.individualId);
            combinedHoldings[key].individuals.push({
                name: profile?.name || 'Unknown',
                quantity: h.quantity,
                invested: h.totalInvested
            });
        });

        return {
            totalIndividuals,
            totalInvested,
            totalCurrentValue,
            unrealizedPL,
            realizedPL: totalRealizedPL,
            totalPL: unrealizedPL + totalRealizedPL,
            combinedHoldings: Object.values(combinedHoldings),
            individualSummaries: profiles.map(p => getIndividualSummary(p.id)).filter(s => s !== null)
        };
    }

    // ========================================
    // Export/Import
    // ========================================

    function exportData() {
        return JSON.stringify(data, null, 2);
    }

    function importData(jsonString) {
        try {
            const imported = JSON.parse(jsonString);
            if (imported.profiles && imported.holdings && imported.transactions) {
                data = {
                    profiles: imported.profiles,
                    holdings: imported.holdings,
                    transactions: imported.transactions,
                    settings: imported.settings || data.settings
                };
                saveData();
                return true;
            }
            return false;
        } catch (error) {
            console.error('Error importing data:', error);
            return false;
        }
    }

    function clearAllData() {
        data = {
            profiles: [],
            holdings: [],
            transactions: [],
            settings: data.settings
        };
        saveData();
    }

    // ========================================
    // Public API
    // ========================================

    return {
        // Core
        loadData,
        saveData,
        formatCurrency,
        formatNumber,
        formatDate,
        calculatePL,
        calculatePLPercentage,

        // Profiles
        getAllProfiles,
        getProfileById,
        createProfile,
        updateProfile,
        deleteProfile,

        // Holdings
        getAllHoldings,
        getHoldingsByIndividual,
        getHoldingById,
        getHoldingByIndividualAndSymbol,
        createHolding,
        updateHolding,
        addToHolding,
        reduceHolding,
        updateCurrentPrice,
        deleteHolding,

        // Transactions
        getAllTransactions,
        getTransactionsByIndividual,
        getTransactionById,
        createTransaction,
        updateTransaction,
        deleteTransaction,

        // Summaries
        getIndividualSummary,
        getOverallSummary,

        // Export/Import
        exportData,
        importData,
        clearAllData
    };
})();