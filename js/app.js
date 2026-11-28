/**
 * StockLedger - Main Application Module
 * Handles UI rendering, event handling, and user interactions
 */

const App = (function() {
    // DOM Elements
    let elements = {};

    // State
    let currentSection = 'dashboard';
    let confirmCallback = null;

    // Initialize the application
    function init() {
        cacheElements();
        bindEvents();
        loadInitialData();
        renderCurrentSection();
        setupDefaultDate();
    }

    // Cache DOM elements
    function cacheElements() {
        elements = {
            // Navigation
            navLinks: document.querySelectorAll('.nav-link'),
            contentSections: document.querySelectorAll('.content-section'),

            // Dashboard
            totalIndividuals: document.getElementById('total-individuals'),
            totalInvested: document.getElementById('total-invested'),
            totalPortfolioValue: document.getElementById('total-portfolio-value'),
            totalUnrealizedPL: document.getElementById('total-unrealized-pl'),
            individualSummaries: document.getElementById('individual-summaries'),
            combinedHoldings: document.getElementById('combined-holdings'),

            // Profiles
            addProfileBtn: document.getElementById('add-profile-btn'),
            profilesList: document.getElementById('profiles-list'),

            // Holdings
            addPurchaseBtn: document.getElementById('add-purchase-btn'),
            individualFilter: document.getElementById('individual-filter'),
            holdingsTable: document.getElementById('holdings-table'),

            // Transactions
            txnIndividualFilter: document.getElementById('txn-individual-filter'),
            txnTypeFilter: document.getElementById('txn-type-filter'),
            transactionsTable: document.getElementById('transactions-table'),

            // Modals
            profileModal: document.getElementById('profile-modal'),
            profileForm: document.getElementById('profile-form'),
            profileModalTitle: document.getElementById('profile-modal-title'),
            profileModalClose: document.getElementById('profile-modal-close'),
            profileCancelBtn: document.getElementById('profile-cancel-btn'),
            profileId: document.getElementById('profile-id'),
            profileName: document.getElementById('profile-name'),
            profileEmail: document.getElementById('profile-email'),
            profilePhone: document.getElementById('profile-phone'),
            profileNotes: document.getElementById('profile-notes'),

            purchaseModal: document.getElementById('purchase-modal'),
            purchaseForm: document.getElementById('purchase-form'),
            purchaseModalTitle: document.getElementById('purchase-modal-title'),
            purchaseModalClose: document.getElementById('purchase-modal-close'),
            purchaseCancelBtn: document.getElementById('purchase-cancel-btn'),
            purchaseId: document.getElementById('purchase-id'),
            purchaseIndividual: document.getElementById('purchase-individual'),
            purchaseStockName: document.getElementById('purchase-stock-name'),
            purchaseStockSymbol: document.getElementById('purchase-stock-symbol'),
            purchaseQuantity: document.getElementById('purchase-quantity'),
            purchasePrice: document.getElementById('purchase-price'),
            purchaseDate: document.getElementById('purchase-date'),
            purchaseCharges: document.getElementById('purchase-charges'),

            sellModal: document.getElementById('sell-modal'),
            sellForm: document.getElementById('sell-form'),
            sellModalClose: document.getElementById('sell-modal-close'),
            sellCancelBtn: document.getElementById('sell-cancel-btn'),
            sellHoldingId: document.getElementById('sell-holding-id'),
            sellIndividualId: document.getElementById('sell-individual-id'),
            sellStockSymbol: document.getElementById('sell-stock-symbol'),
            sellStockDisplay: document.getElementById('sell-stock-display'),
            sellAvailableQty: document.getElementById('sell-available-qty'),
            sellQuantity: document.getElementById('sell-quantity'),
            sellPrice: document.getElementById('sell-price'),
            sellDate: document.getElementById('sell-date'),
            sellCharges: document.getElementById('sell-charges'),

            priceModal: document.getElementById('price-modal'),
            priceForm: document.getElementById('price-form'),
            priceModalClose: document.getElementById('price-modal-close'),
            priceCancelBtn: document.getElementById('price-cancel-btn'),
            priceHoldingId: document.getElementById('price-holding-id'),
            priceStockDisplay: document.getElementById('price-stock-display'),
            priceCurrent: document.getElementById('price-current'),

            confirmModal: document.getElementById('confirm-modal'),
            confirmModalClose: document.getElementById('confirm-modal-close'),
            confirmCancelBtn: document.getElementById('confirm-cancel-btn'),
            confirmOkBtn: document.getElementById('confirm-ok-btn'),
            confirmMessage: document.getElementById('confirm-message')
        };
    }

    // Bind event listeners
    function bindEvents() {
        // Navigation
        elements.navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const section = link.dataset.section;
                switchSection(section);
            });
        });

        // Profile modal
        elements.addProfileBtn.addEventListener('click', () => openProfileModal());
        elements.profileModalClose.addEventListener('click', () => closeModal(elements.profileModal));
        elements.profileCancelBtn.addEventListener('click', () => closeModal(elements.profileModal));
        elements.profileForm.addEventListener('submit', handleProfileSubmit);

        // Purchase modal
        elements.addPurchaseBtn.addEventListener('click', () => openPurchaseModal());
        elements.purchaseModalClose.addEventListener('click', () => closeModal(elements.purchaseModal));
        elements.purchaseCancelBtn.addEventListener('click', () => closeModal(elements.purchaseModal));
        elements.purchaseForm.addEventListener('submit', handlePurchaseSubmit);

        // Sell modal
        elements.sellModalClose.addEventListener('click', () => closeModal(elements.sellModal));
        elements.sellCancelBtn.addEventListener('click', () => closeModal(elements.sellModal));
        elements.sellForm.addEventListener('submit', handleSellSubmit);

        // Price modal
        elements.priceModalClose.addEventListener('click', () => closeModal(elements.priceModal));
        elements.priceCancelBtn.addEventListener('click', () => closeModal(elements.priceModal));
        elements.priceForm.addEventListener('submit', handlePriceSubmit);

        // Confirm modal
        elements.confirmModalClose.addEventListener('click', () => closeModal(elements.confirmModal));
        elements.confirmCancelBtn.addEventListener('click', () => closeModal(elements.confirmModal));
        elements.confirmOkBtn.addEventListener('click', handleConfirm);

        // Filters
        elements.individualFilter.addEventListener('change', renderHoldingsTable);
        elements.txnIndividualFilter.addEventListener('change', renderTransactionsTable);
        elements.txnTypeFilter.addEventListener('change', renderTransactionsTable);

        // Close modals on overlay click
        document.querySelectorAll('.modal-overlay').forEach(overlay => {
            overlay.addEventListener('click', (e) => {
                if (e.target === overlay) {
                    closeModal(overlay);
                }
            });
        });

        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                closeAllModals();
            }
        });
    }

    // Load initial data
    function loadInitialData() {
        DataManager.loadData();
        updateFilterOptions();
    }

    // Set default date to today
    function setupDefaultDate() {
        const today = new Date().toISOString().split('T')[0];
        elements.purchaseDate.value = today;
        elements.sellDate.value = today;
    }

    // Switch section
    function switchSection(sectionName) {
        // Update nav links
        elements.navLinks.forEach(link => {
            link.classList.toggle('active', link.dataset.section === sectionName);
        });

        // Update content sections
        elements.contentSections.forEach(section => {
            section.classList.toggle('active', section.id === sectionName);
        });

        currentSection = sectionName;

        // Render section content
        renderCurrentSection();
    }

    // Render current section
    function renderCurrentSection() {
        switch (currentSection) {
            case 'dashboard':
                renderDashboard();
                break;
            case 'profiles':
                renderProfiles();
                break;
            case 'holdings':
                renderHoldingsTable();
                updateFilterOptions();
                break;
            case 'transactions':
                renderTransactionsTable();
                updateFilterOptions();
                break;
        }
    }

    // ========================================
    // Dashboard Rendering
    // ========================================

    function renderDashboard() {
        const summary = DataManager.getOverallSummary();

        // Update stat cards
        elements.totalIndividuals.textContent = summary.totalIndividuals;
        elements.totalInvested.textContent = DataManager.formatCurrency(summary.totalInvested);
        elements.totalPortfolioValue.textContent = DataManager.formatCurrency(summary.totalCurrentValue);

        const unrealizedPL = summary.unrealizedPL;
        elements.totalUnrealizedPL.textContent = DataManager.formatCurrency(unrealizedPL);
        elements.totalUnrealizedPL.className = 'stat-value ' + (unrealizedPL >= 0 ? 'profit' : 'loss');

        // Render individual summaries
        renderIndividualSummaries(summary.individualSummaries);

        // Render combined holdings
        renderCombinedHoldings(summary.combinedHoldings);
    }

    function renderIndividualSummaries(summaries) {
        if (!summaries || summaries.length === 0) {
            elements.individualSummaries.innerHTML = '<p class="empty-state">No individuals added yet. <a href="#profiles" data-section="profiles">Add your first individual</a></p>';
            // Add click handler for the link
            const link = elements.individualSummaries.querySelector('a');
            if (link) {
                link.addEventListener('click', (e) => {
                    e.preventDefault();
                    switchSection('profiles');
                });
            }
            return;
        }

        elements.individualSummaries.innerHTML = summaries.map(summary => `
            <div class="summary-item" data-id="${summary.profile.id}">
                <div class="summary-item-info">
                    <span class="summary-item-name">${escapeHtml(summary.profile.name)}</span>
                    <span class="summary-item-detail">${summary.holdingsCount} holdings • ${summary.transactions.length} transactions</span>
                </div>
                <div class="summary-item-stats">
                    <span class="summary-item-value">${DataManager.formatCurrency(summary.totalCurrentValue)}</span>
                    <span class="summary-item-pl ${summary.unrealizedPL >= 0 ? 'profit' : 'loss'}">
                        ${summary.unrealizedPL >= 0 ? '+' : ''}${DataManager.formatCurrency(summary.unrealizedPL)}
                    </span>
                </div>
            </div>
        `).join('');

        // Add click handlers to navigate to individual portfolio
        elements.individualSummaries.querySelectorAll('.summary-item').forEach(item => {
            item.style.cursor = 'pointer';
            item.addEventListener('click', () => {
                const id = item.dataset.id;
                // Filter holdings by this individual
                elements.individualFilter.value = id;
                switchSection('holdings');
            });
        });
    }

    function renderCombinedHoldings(holdings) {
        if (!holdings || holdings.length === 0) {
            elements.combinedHoldings.innerHTML = '<p class="empty-state">No holdings yet. <a href="#holdings" data-section="holdings">Record your first purchase</a></p>';
            const link = elements.combinedHoldings.querySelector('a');
            if (link) {
                link.addEventListener('click', (e) => {
                    e.preventDefault();
                    switchSection('holdings');
                });
            }
            return;
        }

        elements.combinedHoldings.innerHTML = holdings.map(h => `
            <div class="summary-item">
                <div class="summary-item-info">
                    <span class="summary-item-name">${escapeHtml(h.stockName)} (${escapeHtml(h.symbol)})</span>
                    <span class="summary-item-detail">${h.individuals.map(i => `${i.name}: ${i.quantity}`).join(', ')}</span>
                </div>
                <div class="summary-item-stats">
                    <span class="summary-item-value">${DataManager.formatCurrency(h.currentValue)}</span>
                    <span class="summary-item-pl ${h.currentValue >= h.totalInvested ? 'profit' : 'loss'}">
                        ${h.currentValue >= h.totalInvested ? '+' : ''}${DataManager.formatCurrency(h.currentValue - h.totalInvested)}
                    </span>
                </div>
            </div>
        `).join('');
    }

    // ========================================
    // Profiles Rendering
    // ========================================

    function renderProfiles() {
        const profiles = DataManager.getAllProfiles();

        if (profiles.length === 0) {
            elements.profilesList.innerHTML = '<p class="empty-state">No individuals added yet. Click "Add Individual" to create your first profile.</p>';
            return;
        }

        elements.profilesList.innerHTML = profiles.map(profile => {
            const summary = DataManager.getIndividualSummary(profile.id);
            return `
                <div class="profile-card" data-id="${profile.id}">
                    <div class="profile-card-header">
                        <h4 class="profile-name">${escapeHtml(profile.name)}</h4>
                        <div class="profile-actions">
                            <button class="btn btn-icon btn-sm edit-profile-btn" title="Edit" data-id="${profile.id}">✏️</button>
                            <button class="btn btn-icon btn-sm delete-profile-btn" title="Delete" data-id="${profile.id}">🗑️</button>
                        </div>
                    </div>
                    ${profile.email ? `<div class="profile-info">📧 ${escapeHtml(profile.email)}</div>` : ''}
                    ${profile.phone ? `<div class="profile-info">📱 ${escapeHtml(profile.phone)}</div>` : ''}
                    ${profile.notes ? `<div class="profile-info">${escapeHtml(profile.notes)}</div>` : ''}
                    ${summary ? `
                        <div class="profile-stats">
                            <div class="profile-stat">
                                <span class="profile-stat-label">Holdings</span>
                                <span class="profile-stat-value">${summary.holdingsCount}</span>
                            </div>
                            <div class="profile-stat">
                                <span class="profile-stat-label">Invested</span>
                                <span class="profile-stat-value">${DataManager.formatCurrency(summary.totalInvested)}</span>
                            </div>
                            <div class="profile-stat">
                                <span class="profile-stat-label">Current Value</span>
                                <span class="profile-stat-value">${DataManager.formatCurrency(summary.totalCurrentValue)}</span>
                            </div>
                            <div class="profile-stat">
                                <span class="profile-stat-label">Unrealized P/L</span>
                                <span class="profile-stat-value ${summary.unrealizedPL >= 0 ? 'profit' : 'loss'}">
                                    ${summary.unrealizedPL >= 0 ? '+' : ''}${DataManager.formatCurrency(summary.unrealizedPL)}
                                </span>
                            </div>
                        </div>
                    ` : ''}
                </div>
            `;
        }).join('');

        // Add event listeners
        elements.profilesList.querySelectorAll('.edit-profile-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                openProfileModal(btn.dataset.id);
            });
        });

        elements.profilesList.querySelectorAll('.delete-profile-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                confirmDeleteProfile(btn.dataset.id);
            });
        });

        // Click on card to view holdings
        elements.profilesList.querySelectorAll('.profile-card').forEach(card => {
            card.style.cursor = 'pointer';
            card.addEventListener('click', () => {
                elements.individualFilter.value = card.dataset.id;
                switchSection('holdings');
            });
        });
    }

    // ========================================
    // Holdings Table Rendering
    // ========================================

    function renderHoldingsTable() {
        const filterIndividualId = elements.individualFilter.value;
        let holdings;

        if (filterIndividualId === 'all') {
            holdings = DataManager.getAllHoldings();
        } else {
            holdings = DataManager.getHoldingsByIndividual(filterIndividualId);
        }

        const tbody = elements.holdingsTable.querySelector('tbody');

        if (holdings.length === 0) {
            tbody.innerHTML = '<tr class="empty-row"><td colspan="10">No holdings recorded yet.</td></tr>';
            return;
        }

        tbody.innerHTML = holdings.map(holding => {
            const profile = DataManager.getProfileById(holding.individualId);
            const currentValue = holding.quantity * holding.currentPrice;
            const invested = holding.totalInvested;
            const unrealizedPL = currentValue - invested;
            const plClass = unrealizedPL >= 0 ? 'profit' : 'loss';
            const plSign = unrealizedPL >= 0 ? '+' : '';

            return `
                <tr data-id="${holding.id}">
                    <td>${escapeHtml(profile?.name || 'Unknown')}</td>
                    <td>${escapeHtml(holding.stockName)}</td>
                    <td>${escapeHtml(holding.symbol)}</td>
                    <td>${DataManager.formatNumber(holding.quantity)}</td>
                    <td>${DataManager.formatCurrency(holding.avgPrice)}</td>
                    <td>${DataManager.formatCurrency(invested)}</td>
                    <td><input type="number" class="current-price-input" value="${DataManager.formatNumber(holding.currentPrice)}" step="0.01" min="0.01" data-holding-id="${holding.id}" style="width: 100px; padding: 4px 8px; border: 1px solid var(--color-border); border-radius: 4px;"></td>
                    <td>${DataManager.formatCurrency(currentValue)}</td>
                    <td class="${plClass}">${plSign}${DataManager.formatCurrency(unrealizedPL)}</td>
                    <td class="actions-cell">
                        <button class="btn btn-icon btn-sm update-price-btn" title="Update Price" data-id="${holding.id}">💲</button>
                        <button class="btn btn-icon btn-sm sell-btn" title="Sell" data-id="${holding.id}">📤</button>
                        <button class="btn btn-icon btn-sm delete-holding-btn" title="Delete" data-id="${holding.id}">🗑️</button>
                    </td>
                </tr>
            `;
        }).join('');

        // Add event listeners
        tbody.querySelectorAll('.update-price-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                openPriceModal(btn.dataset.id);
            });
        });

        tbody.querySelectorAll('.sell-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                openSellModal(btn.dataset.id);
            });
        });

        tbody.querySelectorAll('.delete-holding-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                confirmDeleteHolding(btn.dataset.id);
            });
        });

        tbody.querySelectorAll('.current-price-input').forEach(input => {
            input.addEventListener('change', (e) => {
                const holdingId = e.target.dataset.holdingId;
                const price = parseFloat(e.target.value);
                if (!isNaN(price) && price > 0) {
                    DataManager.updateCurrentPrice(holdingId, price);
                    showToast('Price updated successfully', 'success');
                    renderHoldingsTable();
                    if (currentSection === 'dashboard') renderDashboard();
                }
            });
        });
    }

    // ========================================
    // Transactions Table Rendering
    // ========================================

    function renderTransactionsTable() {
        const filterIndividualId = elements.txnIndividualFilter.value;
        const filterType = elements.txnTypeFilter.value;

        let transactions = DataManager.getAllTransactions();

        if (filterIndividualId !== 'all') {
            transactions = transactions.filter(t => t.individualId === filterIndividualId);
        }

        if (filterType !== 'all') {
            transactions = transactions.filter(t => t.type === filterType);
        }

        const tbody = elements.transactionsTable.querySelector('tbody');

        if (transactions.length === 0) {
            tbody.innerHTML = '<tr class="empty-row"><td colspan="10">No transactions recorded yet.</td></tr>';
            return;
        }

        tbody.innerHTML = transactions.map(txn => {
            const profile = DataManager.getProfileById(txn.individualId);
            const typeClass = txn.type === 'buy' ? 'profit' : 'loss';
            const typeLabel = txn.type === 'buy' ? '📥 Buy' : '📤 Sell';

            return `
                <tr data-id="${txn.id}">
                    <td>${DataManager.formatDate(txn.date)}</td>
                    <td><span class="${typeClass}">${typeLabel}</span></td>
                    <td>${escapeHtml(profile?.name || 'Unknown')}</td>
                    <td>${escapeHtml(txn.stockName)}</td>
                    <td>${escapeHtml(txn.symbol)}</td>
                    <td>${DataManager.formatNumber(txn.quantity)}</td>
                    <td>${DataManager.formatCurrency(txn.price)}</td>
                    <td>${DataManager.formatCurrency(txn.charges)}</td>
                    <td>${DataManager.formatCurrency(txn.total)}</td>
                    <td class="actions-cell">
                        <button class="btn btn-icon btn-sm delete-txn-btn" title="Delete" data-id="${txn.id}">🗑️</button>
                    </td>
                </tr>
            `;
        }).join('');

        // Add event listeners
        tbody.querySelectorAll('.delete-txn-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                confirmDeleteTransaction(btn.dataset.id);
            });
        });
    }

    // ========================================
    // Filter Options
    // ========================================

    function updateFilterOptions() {
        const profiles = DataManager.getAllProfiles();

        // Update individual filter for holdings
        const currentIndividual = elements.individualFilter.value;
        elements.individualFilter.innerHTML = '<option value="all">All Individuals</option>' +
            profiles.map(p => `<option value="${p.id}" ${p.id === currentIndividual ? 'selected' : ''}>${escapeHtml(p.name)}</option>`).join('');

        // Update individual filter for transactions
        const currentTxnIndividual = elements.txnIndividualFilter.value;
        elements.txnIndividualFilter.innerHTML = '<option value="all">All Individuals</option>' +
            profiles.map(p => `<option value="${p.id}" ${p.id === currentTxnIndividual ? 'selected' : ''}>${escapeHtml(p.name)}</option>`).join('');

        // Update purchase modal individual select
        const currentPurchaseIndividual = elements.purchaseIndividual.value;
        elements.purchaseIndividual.innerHTML = '<option value="">Select individual</option>' +
            profiles.map(p => `<option value="${p.id}" ${p.id === currentPurchaseIndividual ? 'selected' : ''}>${escapeHtml(p.name)}</option>`).join('');
    }

    // ========================================
    // Modal Handling
    // ========================================

    function openModal(modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
        // Focus first input
        const firstInput = modal.querySelector('input, select, textarea');
        if (firstInput) {
            setTimeout(() => firstInput.focus(), 100);
        }
    }

    function closeModal(modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }

    function closeAllModals() {
        document.querySelectorAll('.modal-overlay').forEach(modal => closeModal(modal));
    }

    // Profile Modal
    function openProfileModal(profileId = null) {
        resetProfileForm();

        if (profileId) {
            const profile = DataManager.getProfileById(profileId);
            if (profile) {
                elements.profileModalTitle.textContent = 'Edit Individual';
                elements.profileId.value = profile.id;
                elements.profileName.value = profile.name;
                elements.profileEmail.value = profile.email || '';
                elements.profilePhone.value = profile.phone || '';
                elements.profileNotes.value = profile.notes || '';
            }
        } else {
            elements.profileModalTitle.textContent = 'Add Individual';
        }

        openModal(elements.profileModal);
    }

    function resetProfileForm() {
        elements.profileForm.reset();
        elements.profileId.value = '';
    }

    function handleProfileSubmit(e) {
        e.preventDefault();

        const profileData = {
            name: elements.profileName.value.trim(),
            email: elements.profileEmail.value.trim(),
            phone: elements.profilePhone.value.trim(),
            notes: elements.profileNotes.value.trim()
        };

        if (!profileData.name) {
            showToast('Name is required', 'error');
            return;
        }

        const profileId = elements.profileId.value;

        try {
            if (profileId) {
                DataManager.updateProfile(profileId, profileData);
                showToast('Individual updated successfully', 'success');
            } else {
                DataManager.createProfile(profileData);
                showToast('Individual added successfully', 'success');
            }

            closeModal(elements.profileModal);
            updateFilterOptions();
            renderProfiles();
            renderDashboard();
        } catch (error) {
            showToast(error.message, 'error');
        }
    }

    // Purchase Modal
    function openPurchaseModal() {
        resetPurchaseForm();
        elements.purchaseModalTitle.textContent = 'Record Stock Purchase';
        openModal(elements.purchaseModal);
    }

    function resetPurchaseForm() {
        elements.purchaseForm.reset();
        elements.purchaseId.value = '';
        elements.purchaseCharges.value = '0';
        setupDefaultDate();
    }

    function handlePurchaseSubmit(e) {
        e.preventDefault();

        const purchaseData = {
            individualId: elements.purchaseIndividual.value,
            stockName: elements.purchaseStockName.value.trim(),
            symbol: elements.purchaseStockSymbol.value.trim().toUpperCase(),
            quantity: elements.purchaseQuantity.value,
            price: elements.purchasePrice.value,
            date: elements.purchaseDate.value,
            charges: elements.purchaseCharges.value || '0'
        };

        // Validation
        if (!purchaseData.individualId) {
            showToast('Please select an individual', 'error');
            return;
        }
        if (!purchaseData.stockName) {
            showToast('Stock name is required', 'error');
            return;
        }
        if (!purchaseData.symbol) {
            showToast('Stock symbol is required', 'error');
            return;
        }
        if (!purchaseData.quantity || parseFloat(purchaseData.quantity) <= 0) {
            showToast('Valid quantity is required', 'error');
            return;
        }
        if (!purchaseData.price || parseFloat(purchaseData.price) <= 0) {
            showToast('Valid price is required', 'error');
            return;
        }
        if (!purchaseData.date) {
            showToast('Date is required', 'error');
            return;
        }

        try {
            // Check if holding already exists for this individual and symbol
            const existingHolding = DataManager.getHoldingByIndividualAndSymbol(purchaseData.individualId, purchaseData.symbol);

            if (existingHolding) {
                // Add to existing holding
                DataManager.addToHolding(
                    existingHolding.id,
                    parseFloat(purchaseData.quantity),
                    parseFloat(purchaseData.price),
                    parseFloat(purchaseData.charges)
                );
            } else {
                // Create new holding
                DataManager.createHolding(purchaseData);
            }

            // Record transaction
            DataManager.createTransaction({
                ...purchaseData,
                type: 'buy'
            });

            showToast('Purchase recorded successfully', 'success');
            closeModal(elements.purchaseModal);
            updateFilterOptions();
            renderHoldingsTable();
            renderTransactionsTable();
            renderDashboard();
            renderProfiles();
        } catch (error) {
            showToast('Error recording purchase: ' + error.message, 'error');
        }
    }

    // Sell Modal
    function openSellModal(holdingId) {
        const holding = DataManager.getHoldingById(holdingId);
        if (!holding) return;

        const profile = DataManager.getProfileById(holding.individualId);

        elements.sellHoldingId.value = holding.id;
        elements.sellIndividualId.value = holding.individualId;
        elements.sellStockSymbol.value = holding.symbol;
        elements.sellStockDisplay.value = `${holding.stockName} (${holding.symbol})`;
        elements.sellAvailableQty.value = `${DataManager.formatNumber(holding.quantity)} shares`;
        elements.sellQuantity.max = holding.quantity;
        elements.sellQuantity.value = '';
        elements.sellPrice.value = '';
        elements.sellCharges.value = '0';
        elements.sellDate.value = new Date().toISOString().split('T')[0];

        openModal(elements.sellModal);
    }

    function handleSellSubmit(e) {
        e.preventDefault();

        const holdingId = elements.sellHoldingId.value;
        const quantity = parseFloat(elements.sellQuantity.value);
        const price = parseFloat(elements.sellPrice.value);
        const charges = parseFloat(elements.sellCharges.value) || 0;
        const date = elements.sellDate.value;

        if (!holdingId) {
            showToast('Invalid holding', 'error');
            return;
        }
        if (!quantity || quantity <= 0) {
            showToast('Valid quantity is required', 'error');
            return;
        }
        if (!price || price <= 0) {
            showToast('Valid price is required', 'error');
            return;
        }
        if (!date) {
            showToast('Date is required', 'error');
            return;
        }

        const holding = DataManager.getHoldingById(holdingId);
        if (!holding) {
            showToast('Holding not found', 'error');
            return;
        }

        if (quantity > holding.quantity) {
            showToast(`Cannot sell more than available (${DataManager.formatNumber(holding.quantity)} shares)`, 'error');
            return;
        }

        try {
            // Record sell transaction
            DataManager.createTransaction({
                type: 'sell',
                individualId: holding.individualId,
                stockName: holding.stockName,
                symbol: holding.symbol,
                quantity: quantity,
                price: price,
                charges: charges,
                date: date
            });

            // Reduce holding
            if (quantity === holding.quantity) {
                // Delete holding entirely
                DataManager.deleteHolding(holdingId);
            } else {
                DataManager.reduceHolding(holdingId, quantity);
            }

            showToast('Sale recorded successfully', 'success');
            closeModal(elements.sellModal);
            renderHoldingsTable();
            renderTransactionsTable();
            renderDashboard();
            renderProfiles();
        } catch (error) {
            showToast('Error recording sale: ' + error.message, 'error');
        }
    }

    // Price Modal
    function openPriceModal(holdingId) {
        const holding = DataManager.getHoldingById(holdingId);
        if (!holding) return;

        elements.priceHoldingId.value = holding.id;
        elements.priceStockDisplay.value = `${holding.stockName} (${holding.symbol})`;
        elements.priceCurrent.value = DataManager.formatNumber(holding.currentPrice);

        openModal(elements.priceModal);
    }

    function handlePriceSubmit(e) {
        e.preventDefault();

        const holdingId = elements.priceHoldingId.value;
        const price = parseFloat(elements.priceCurrent.value);

        if (!holdingId) {
            showToast('Invalid holding', 'error');
            return;
        }
        if (!price || price <= 0) {
            showToast('Valid price is required', 'error');
            return;
        }

        try {
            DataManager.updateCurrentPrice(holdingId, price);
            showToast('Price updated successfully', 'success');
            closeModal(elements.priceModal);
            renderHoldingsTable();
            renderDashboard();
        } catch (error) {
            showToast('Error updating price: ' + error.message, 'error');
        }
    }

    // Confirm Modal
    function showConfirm(message, callback) {
        elements.confirmMessage.textContent = message;
        confirmCallback = callback;
        openModal(elements.confirmModal);
    }

    function handleConfirm() {
        if (confirmCallback) {
            confirmCallback();
            confirmCallback = null;
        }
        closeModal(elements.confirmModal);
    }

    // Delete Confirmations
    function confirmDeleteProfile(profileId) {
        const profile = DataManager.getProfileById(profileId);
        if (!profile) return;

        showConfirm(`Are you sure you want to delete "${profile.name}"? This action cannot be undone.`, () => {
            try {
                DataManager.deleteProfile(profileId);
                showToast('Individual deleted successfully', 'success');
                updateFilterOptions();
                renderProfiles();
                renderDashboard();
            } catch (error) {
                showToast(error.message, 'error');
            }
        });
    }

    function confirmDeleteHolding(holdingId) {
        const holding = DataManager.getHoldingById(holdingId);
        if (!holding) return;

        showConfirm(`Are you sure you want to delete the holding for ${holding.stockName} (${holding.symbol})? This will also remove all related transactions.`, () => {
            try {
                // Also delete related transactions
                const transactions = DataManager.getAllTransactions();
                transactions
                    .filter(t => t.individualId === holding.individualId && t.symbol === holding.symbol)
                    .forEach(t => DataManager.deleteTransaction(t.id));

                DataManager.deleteHolding(holdingId);
                showToast('Holding deleted successfully', 'success');
                renderHoldingsTable();
                renderTransactionsTable();
                renderDashboard();
                renderProfiles();
            } catch (error) {
                showToast('Error deleting holding: ' + error.message, 'error');
            }
        });
    }

    function confirmDeleteTransaction(txnId) {
        const txn = DataManager.getTransactionById(txnId);
        if (!txn) return;

        showConfirm(`Are you sure you want to delete this ${txn.type === 'buy' ? 'purchase' : 'sale'} transaction? This will also update the holding quantities.`, () => {
            try {
                // Reverse the transaction effect on holdings
                const holding = DataManager.getHoldingByIndividualAndSymbol(txn.individualId, txn.symbol);
                if (holding) {
                    if (txn.type === 'buy') {
                        // Reduce holding by purchased quantity
                        if (txn.quantity >= holding.quantity) {
                            DataManager.deleteHolding(holding.id);
                        } else {
                            DataManager.reduceHolding(holding.id, txn.quantity);
                        }
                    } else {
                        // Add back the sold quantity
                        DataManager.addToHolding(holding.id, txn.quantity, txn.price, txn.charges);
                    }
                }

                DataManager.deleteTransaction(txnId);
                showToast('Transaction deleted successfully', 'success');
                renderHoldingsTable();
                renderTransactionsTable();
                renderDashboard();
                renderProfiles();
            } catch (error) {
                showToast('Error deleting transaction: ' + error.message, 'error');
            }
        });
    }

    // ========================================
    // Toast Notifications
    // ========================================

    function showToast(message, type = 'info') {
        // Remove existing toasts
        let container = document.querySelector('.toast-container');
        if (!container) {
            container = document.createElement('div');
            container.className = 'toast-container';
            document.body.appendChild(container);
        }

        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        toast.innerHTML = `
            <span>${escapeHtml(message)}</span>
        `;

        container.appendChild(toast);

        // Auto remove after 3 seconds
        setTimeout(() => {
            toast.style.animation = 'slideIn 0.3s ease reverse';
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    }

    // ========================================
    // Utility Functions
    // ========================================

    function escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    // ========================================
    // Public API
    // ========================================

    return {
        init,
        switchSection,
        renderDashboard,
        renderProfiles,
        renderHoldingsTable,
        renderTransactionsTable,
        showToast
    };
})();

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    App.init();
});