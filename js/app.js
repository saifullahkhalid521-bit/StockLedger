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
    let deferredInstallPrompt = null;

    // Inline SVG icons. These render without a CDN or icon font, so the action
    // buttons stay visible offline and when the Font Awesome request fails.
    const ICONS = {
        edit: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4z"/></svg>',
        delete: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M3 6h18"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><path d="M10 11v6"/><path d="M14 11v6"/></svg>',
        tag: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M20.59 13.41 13.42 20.58a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><path d="M7 7h.01"/></svg>',
        sell: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M12 5v14"/><path d="m19 12-7 7-7-7"/></svg>'
    };


    // Initialize the application
    function init() {
        cacheElements();
        // Wire mobile navigation immediately, before other page setup can fail.
        initHamburger();
        bindEvents();
        loadInitialData();
        renderCurrentSection();
        setupDefaultDate();
        initPwaFeatures();
    }

    // Cache DOM elements
    function cacheElements() {
        elements = {
            // Navigation
            navLinks: document.querySelectorAll('.nav-link[data-section]'),
            contentSections: document.querySelectorAll('.content-section'),
            installAppNavItem: document.getElementById('install-app-nav-item'),
            installAppButton: document.getElementById('install-app-btn'),
            installHelpModal: document.getElementById('install-help-modal'),
            installHelpClose: document.getElementById('install-help-close'),
            installHelpDone: document.getElementById('install-help-done'),
            offlineIndicator: document.getElementById('offline-indicator'),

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
            txnStockFilter: document.getElementById('txn-stock-filter'),
            txnTypeFilter: document.getElementById('txn-type-filter'),
            txnDateFilter: document.getElementById('txn-date-filter'),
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

            editHoldingModal: document.getElementById('edit-holding-modal'),
            editHoldingModalClose: document.getElementById('edit-holding-modal-close'),
            editHoldingCancelBtn: document.getElementById('edit-holding-cancel-btn'),
            editHoldingForm: document.getElementById('edit-holding-form'),
            editHoldingId: document.getElementById('edit-holding-id'),
            editStockName: document.getElementById('edit-stock-name'),
            editStockSymbol: document.getElementById('edit-stock-symbol'),
            editStockDisplay: document.getElementById('edit-stock-name'),
            editQuantity: document.getElementById('edit-quantity'),
            editPrice: document.getElementById('edit-price'),
            editCharges: document.getElementById('edit-charges'),
            editIndividual: document.getElementById('edit-individual'),

            confirmModal: document.getElementById('confirm-modal'),
            confirmModalClose: document.getElementById('confirm-modal-close'),
            confirmCancelBtn: document.getElementById('confirm-cancel-btn'),
            confirmOkBtn: document.getElementById('confirm-ok-btn'),
            confirmMessage: document.getElementById('confirm-message'),

            // Edit Transaction Modal
            editTxnModal: document.getElementById('edit-txn-modal'),
            editTxnForm: document.getElementById('edit-txn-form'),
            editTxnModalClose: document.getElementById('edit-txn-modal-close'),
            editTxnCancelBtn: document.getElementById('edit-txn-cancel-btn'),
            editTxnId: document.getElementById('edit-txn-id'),
            editTxnType: document.getElementById('edit-txn-type'),
            editTxnOriginalQuantity: document.getElementById('edit-txn-original-quantity'),
            editTxnOriginalPrice: document.getElementById('edit-txn-original-price'),
            editTxnOriginalCharges: document.getElementById('edit-txn-original-charges'),
            editTxnIndividualId: document.getElementById('edit-txn-individual-id'),
            editTxnSymbol: document.getElementById('edit-txn-symbol'),
            editTxnStockName: document.getElementById('edit-txn-stock-name'),
            editTxnTypeDisplay: document.getElementById('edit-txn-type-display'),
            editTxnIndividualDisplay: document.getElementById('edit-txn-individual-display'),
            editTxnStockDisplay: document.getElementById('edit-txn-stock-display'),
            editTxnQuantity: document.getElementById('edit-txn-quantity'),
            editTxnPrice: document.getElementById('edit-txn-price'),
            editTxnDate: document.getElementById('edit-txn-date'),
            editTxnCharges: document.getElementById('edit-txn-charges')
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

        // Edit Holding modal
        elements.editHoldingModalClose.addEventListener('click', () => closeModal(elements.editHoldingModal));
        elements.editHoldingCancelBtn.addEventListener('click', () => closeModal(elements.editHoldingModal));
        elements.editHoldingForm.addEventListener('submit', handleEditHoldingSubmit);

        // Edit Transaction modal
        elements.editTxnModalClose.addEventListener('click', () => closeModal(elements.editTxnModal));
        elements.editTxnCancelBtn.addEventListener('click', () => closeModal(elements.editTxnModal));
        elements.editTxnForm.addEventListener('submit', handleEditTransactionSubmit);

        // Export/Import buttons
        document.getElementById('export-data-btn').addEventListener('click', handleExportData);
        document.getElementById('import-data-btn').addEventListener('click', handleImportData);
        document.getElementById('export-csv-btn').addEventListener('click', handleExportCSV);
        document.getElementById('import-file-input').addEventListener('change', handleImportFile);

        // PWA install and help controls
        elements.installAppButton.addEventListener('click', handleInstallApp);
        elements.installHelpClose.addEventListener('click', () => closeModal(elements.installHelpModal));
        elements.installHelpDone.addEventListener('click', () => closeModal(elements.installHelpModal));

        // Filters
        elements.individualFilter.addEventListener('change', renderHoldingsTable);
        elements.txnIndividualFilter.addEventListener('change', renderTransactionsTable);
        elements.txnStockFilter.addEventListener('change', renderTransactionsTable);
        elements.txnTypeFilter.addEventListener('change', renderTransactionsTable);
        elements.txnDateFilter.addEventListener('change', renderTransactionsTable);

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
                            <button class="btn btn-icon btn-sm edit-profile-btn" title="Edit" data-id="${profile.id}">
                                ${ICONS.edit}
                            </button>
                            <button class="btn btn-icon btn-sm delete-profile-btn" title="Delete" data-id="${profile.id}">
                                ${ICONS.delete}
                            </button>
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
                        <button class="btn btn-icon btn-sm update-price-btn" title="Update Price" data-id="${holding.id}">
                            ${ICONS.tag}
                        </button>
                        <button class="btn btn-icon btn-sm sell-btn" title="Sell" data-id="${holding.id}">
                            ${ICONS.sell}
                        </button>
                        <button class="btn btn-icon btn-sm delete-holding-btn" title="Delete" data-id="${holding.id}">
                            ${ICONS.delete}
                        </button>
                        <button class="btn btn-icon btn-sm edit-holding-btn" title="Edit" data-id="${holding.id}">
                            ${ICONS.edit}
                        </button>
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

        tbody.querySelectorAll('.edit-holding-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                openEditHoldingModal(btn.dataset.id);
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
        const filterStockSymbol = elements.txnStockFilter.value;
        const filterType = elements.txnTypeFilter.value;
        const filterDate = elements.txnDateFilter.value;

        let transactions = DataManager.getAllTransactions();

        if (filterIndividualId !== 'all') {
            transactions = transactions.filter(t => t.individualId === filterIndividualId);
        }

        if (filterStockSymbol !== 'all') {
            transactions = transactions.filter(t => t.symbol === filterStockSymbol);
        }

        if (filterType !== 'all') {
            transactions = transactions.filter(t => t.type === filterType);
        }

        if (filterDate) {
            transactions = transactions.filter(t => t.date === filterDate);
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
                        <button class="btn btn-icon btn-sm edit-txn-btn" title="Edit" data-id="${txn.id}">
                                ${ICONS.edit}
                            </button>
                        <button class="btn btn-icon btn-sm delete-txn-btn" title="Delete" data-id="${txn.id}">
                                ${ICONS.delete}
                            </button>
                    </td>
                </tr>
            `;
        }).join('');

        // Add event listeners
        tbody.querySelectorAll('.edit-txn-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                openEditTransactionModal(btn.dataset.id);
            });
        });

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
        const allSymbols = [...new Set(DataManager.getAllTransactions().map(t => t.symbol))].sort();

        // Update individual filter for holdings
        const currentIndividual = elements.individualFilter.value;
        elements.individualFilter.innerHTML = '<option value="all">All Individuals</option>' +
            profiles.map(p => `<option value="${p.id}" ${p.id === currentIndividual ? 'selected' : ''}>${escapeHtml(p.name)}</option>`).join('');

        // Update individual filter for transactions
        const currentTxnIndividual = elements.txnIndividualFilter.value;
        elements.txnIndividualFilter.innerHTML = '<option value="all">All Individuals</option>' +
            profiles.map(p => `<option value="${p.id}" ${p.id === currentTxnIndividual ? 'selected' : ''}>${escapeHtml(p.name)}</option>`).join('');

        // Update stock filter for transactions
        const currentTxnStock = elements.txnStockFilter.value;
        elements.txnStockFilter.innerHTML = '<option value="all">All Stocks</option>' +
            allSymbols.map(s => `<option value="${s}" ${s === currentTxnStock ? 'selected' : ''}>${escapeHtml(s)}</option>`).join('');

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

    // Progressive enhancement: install UI, network status, and offline shell caching.
    function initPwaFeatures() {
        if (elements.offlineIndicator) {
            const updateOnlineStatus = () => {
                elements.offlineIndicator.hidden = navigator.onLine;
            };
            window.addEventListener('online', updateOnlineStatus);
            window.addEventListener('offline', updateOnlineStatus);
            updateOnlineStatus();
        }

        const isStandalone = window.matchMedia('(display-mode: standalone)').matches ||
            window.navigator.standalone === true;
        const isIos = /iPad|iPhone|iPod/.test(window.navigator.userAgent) ||
            (window.navigator.platform === 'MacIntel' && window.navigator.maxTouchPoints > 1);
        if (elements.installAppNavItem) {
            // iOS has no beforeinstallprompt event; other browsers reveal this
            // control when they signal that installation is available.
            elements.installAppNavItem.hidden = isStandalone || !isIos;
        }

        window.addEventListener('beforeinstallprompt', (event) => {
            event.preventDefault();
            deferredInstallPrompt = event;
            elements.installAppNavItem.hidden = false;
        });

        window.addEventListener('appinstalled', () => {
            deferredInstallPrompt = null;
            elements.installAppNavItem.hidden = true;
        });

        if ('serviceWorker' in navigator && window.isSecureContext) {
            window.addEventListener('load', () => {
                navigator.serviceWorker.register('/sw.js', { scope: '/' }).catch((error) => {
                    console.warn('StockLedger: offline support could not be enabled.', error);
                });
            }, { once: true });
        }
    }

    async function handleInstallApp() {
        if (deferredInstallPrompt) {
            deferredInstallPrompt.prompt();
            const choice = await deferredInstallPrompt.userChoice;
            if (choice && choice.outcome === 'accepted') {
                elements.installAppNavItem.hidden = true;
            }
            deferredInstallPrompt = null;
            return;
        }

        // iOS Safari does not expose beforeinstallprompt; show its manual steps.
        openModal(elements.installHelpModal);
    }

    // Initialize the responsive navigation menu
    function initHamburger() {
        const hamburger = document.getElementById('hamburger');
        const mainNav = document.getElementById('main-nav');
        if (!hamburger || !mainNav) return;

        const setMenuOpen = (isOpen) => {
            mainNav.classList.toggle('active', isOpen);
            hamburger.classList.toggle('active', isOpen);
            hamburger.setAttribute('aria-expanded', String(isOpen));
            hamburger.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
        };

        hamburger.addEventListener('click', () => {
            setMenuOpen(!mainNav.classList.contains('active'));
        });

        // Close the drawer after navigation so the selected page is visible.
        mainNav.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => setMenuOpen(false));
        });

        // Allow dismissal by tapping outside the drawer or pressing Escape.
        document.addEventListener('click', (event) => {
            if (mainNav.classList.contains('active') &&
                !mainNav.contains(event.target) &&
                !hamburger.contains(event.target)) {
                setMenuOpen(false);
            }
        });

        document.addEventListener('keydown', (event) => {
            if (event.key === 'Escape' && mainNav.classList.contains('active')) {
                setMenuOpen(false);
                hamburger.focus();
            }
        });

        // Ensure the desktop navigation isn't left in its mobile drawer state.
        window.addEventListener('resize', () => {
            if (window.innerWidth > 1024) setMenuOpen(false);
        });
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

    function openEditHoldingModal(holdingId) {
        const holding = DataManager.getHoldingById(holdingId);
        if (!holding) return;

        elements.editHoldingId.value = holding.id;
        elements.editStockName.value = holding.stockName;
        elements.editStockSymbol.value = holding.symbol;
        elements.editQuantity.value = holding.quantity;
        // Existing holdings include charges in totalInvested; reconstruct the
        // editable per-share price so saving unchanged values preserves totals.
        elements.editPrice.value = Math.max(0.01, (holding.totalInvested - (holding.totalCharges || 0)) / holding.quantity);
        elements.editCharges.value = holding.totalCharges || 0;

        // Allow reassigning the holding to any existing individual.
        elements.editIndividual.innerHTML = '<option value="">Select individual</option>';
        DataManager.getAllProfiles().forEach(profile => {
            const option = document.createElement('option');
            option.value = profile.id;
            option.textContent = profile.name;
            elements.editIndividual.appendChild(option);
        });
        elements.editIndividual.value = holding.individualId;

        openModal(elements.editHoldingModal);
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

    function handleEditHoldingSubmit(e) {
        e.preventDefault();

        const holdingId = elements.editHoldingId.value;
        const individualId = elements.editIndividual.value;
        const quantity = Number(elements.editQuantity.value);
        const price = Number(elements.editPrice.value);
        const charges = Number(elements.editCharges.value || 0);
        const stockName = elements.editStockName.value.trim();
        const stockSymbol = elements.editStockSymbol.value.trim().toUpperCase();

        const holding = holdingId ? DataManager.getHoldingById(holdingId) : null;
        if (!holding) {
            showToast('Holding no longer exists', 'error');
            return;
        }
        if (!individualId || !DataManager.getProfileById(individualId)) {
            showToast('Select a valid individual', 'error');
            return;
        }
        if (!Number.isFinite(quantity) || quantity <= 0) {
            showToast('Valid quantity is required', 'error');
            return;
        }
        if (!Number.isFinite(price) || price <= 0) {
            showToast('Valid price is required', 'error');
            return;
        }
        if (!Number.isFinite(charges) || charges < 0) {
            showToast('Charges must be zero or greater', 'error');
            return;
        }
        if (!stockName) {
            showToast('Stock name is required', 'error');
            return;
        }
        if (!stockSymbol) {
            showToast('Stock symbol is required', 'error');
            return;
        }
        // A renamed/reassigned holding must not collide with another holding
        // owned by the selected individual, but its own unchanged symbol is OK.
        const symbolConflict = DataManager.getHoldingByIndividualAndSymbol(individualId, stockSymbol);
        if (symbolConflict && symbolConflict.id !== holdingId) {
            const owner = DataManager.getProfileById(individualId);
            showToast(`${owner?.name || 'That individual'} already has a ${stockSymbol} holding`, 'error');
            return;
        }

        try {
            const updated = DataManager.updateHolding(holdingId, {
                individualId,
                quantity,
                stockName,
                symbol: stockSymbol,
                avgPrice: price,
                totalInvested: quantity * price + charges,
                totalCharges: charges
            });
            if (!updated) throw new Error('Holding could not be updated');

            showToast('Holding updated successfully', 'success');
            closeModal(elements.editHoldingModal);
            renderHoldingsTable();
            renderDashboard();
            renderProfiles();
        } catch (error) {
            showToast('Error updating holding: ' + error.message, 'error');
        }
    }

    // Edit Transaction Modal
    function openEditTransactionModal(txnId) {
        const txn = DataManager.getTransactionById(txnId);
        if (!txn) return;

        const profile = DataManager.getProfileById(txn.individualId);

        elements.editTxnId.value = txn.id;
        elements.editTxnType.value = txn.type;
        elements.editTxnOriginalQuantity.value = txn.quantity;
        elements.editTxnOriginalPrice.value = txn.price;
        elements.editTxnOriginalCharges.value = txn.charges;
        elements.editTxnIndividualId.value = txn.individualId;
        elements.editTxnSymbol.value = txn.symbol;
        elements.editTxnStockName.value = txn.stockName;

        elements.editTxnTypeDisplay.value = txn.type === 'buy' ? 'Buy' : 'Sell';
        elements.editTxnIndividualDisplay.value = profile?.name || 'Unknown';
        elements.editTxnStockDisplay.value = `${txn.stockName} (${txn.symbol})`;
        elements.editTxnQuantity.value = txn.quantity;
        elements.editTxnPrice.value = txn.price;
        elements.editTxnDate.value = txn.date;
        elements.editTxnCharges.value = txn.charges;

        openModal(elements.editTxnModal);
    }

    function handleEditTransactionSubmit(e) {
        e.preventDefault();

        const txnId = elements.editTxnId.value;
        const originalQuantity = parseFloat(elements.editTxnOriginalQuantity.value);
        const originalPrice = parseFloat(elements.editTxnOriginalPrice.value);
        const originalCharges = parseFloat(elements.editTxnOriginalCharges.value);
        const originalType = elements.editTxnType.value;

        const newQuantity = parseFloat(elements.editTxnQuantity.value);
        const newPrice = parseFloat(elements.editTxnPrice.value);
        const newCharges = parseFloat(elements.editTxnCharges.value) || 0;
        const newDate = elements.editTxnDate.value;

        if (!txnId) {
            showToast('Invalid transaction', 'error');
            return;
        }
        if (!newQuantity || newQuantity <= 0) {
            showToast('Valid quantity is required', 'error');
            return;
        }
        if (!newPrice || newPrice <= 0) {
            showToast('Valid price is required', 'error');
            return;
        }
        if (!newDate) {
            showToast('Date is required', 'error');
            return;
        }

        try {
            // Get the holding for this transaction
            const holding = DataManager.getHoldingByIndividualAndSymbol(
                elements.editTxnIndividualId.value,
                elements.editTxnSymbol.value
            );

            // Reverse the original transaction effect on holding
            if (holding) {
                if (originalType === 'buy') {
                    // Original was a buy - reduce holding by original quantity
                    if (originalQuantity >= holding.quantity) {
                        // This would delete the holding, but we'll re-add with new values
                        DataManager.deleteHolding(holding.id);
                    } else {
                        DataManager.reduceHolding(holding.id, originalQuantity);
                    }
                } else {
                    // Original was a sell - add back the sold quantity
                    DataManager.addToHolding(holding.id, originalQuantity, originalPrice, originalCharges);
                }
            }

            // Update the transaction
            DataManager.updateTransaction(txnId, {
                quantity: newQuantity,
                price: newPrice,
                charges: newCharges,
                date: newDate
            });

            // Apply the new transaction effect on holding
            const updatedHolding = DataManager.getHoldingByIndividualAndSymbol(
                elements.editTxnIndividualId.value,
                elements.editTxnSymbol.value
            );

            if (updatedHolding) {
                if (originalType === 'buy') {
                    // Re-apply as buy with new values
                    DataManager.addToHolding(updatedHolding.id, newQuantity, newPrice, newCharges);
                } else {
                    // Re-apply as sell with new values
                    DataManager.createTransaction({
                        type: 'sell',
                        individualId: elements.editTxnIndividualId.value,
                        stockName: elements.editTxnStockName.value,
                        symbol: elements.editTxnSymbol.value,
                        quantity: newQuantity,
                        price: newPrice,
                        charges: newCharges,
                        date: newDate
                    });
                    if (newQuantity === updatedHolding.quantity) {
                        DataManager.deleteHolding(updatedHolding.id);
                    } else {
                        DataManager.reduceHolding(updatedHolding.id, newQuantity);
                    }
                }
            } else {
                // No holding exists, create new one if it's a buy
                if (originalType === 'buy') {
                    DataManager.createHolding({
                        individualId: elements.editTxnIndividualId.value,
                        stockName: elements.editTxnStockName.value,
                        symbol: elements.editTxnSymbol.value,
                        quantity: newQuantity,
                        price: newPrice,
                        charges: newCharges,
                        date: newDate
                    });
                }
            }

            showToast('Transaction updated successfully', 'success');
            closeModal(elements.editTxnModal);
            renderHoldingsTable();
            renderTransactionsTable();
            renderDashboard();
            renderProfiles();
        } catch (error) {
            showToast('Error updating transaction: ' + error.message, 'error');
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
    // Export/Import Functions
    // ========================================

    function handleExportData() {
        const jsonData = DataManager.exportData();
        const blob = new Blob([jsonData], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `stockledger-backup-${new Date().toISOString().split('T')[0]}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        showToast('Data exported successfully', 'success');
    }

    function handleImportData() {
        document.getElementById('import-file-input').click();
    }

    function handleImportFile(e) {
        const file = e.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = function(event) {
            try {
                const success = DataManager.importData(event.target.result);
                if (success) {
                    showToast('Data imported successfully', 'success');
                    updateFilterOptions();
                    renderProfiles();
                    renderHoldingsTable();
                    renderTransactionsTable();
                    renderDashboard();
                } else {
                    showToast('Invalid data format', 'error');
                }
            } catch (error) {
                showToast('Error importing data: ' + error.message, 'error');
            }
            // Reset file input
            e.target.value = '';
        };
        reader.readAsText(file);
    }

    function handleExportCSV() {
        const transactions = DataManager.getAllTransactions();
        if (transactions.length === 0) {
            showToast('No transactions to export', 'warning');
            return;
        }

        const headers = ['Date', 'Type', 'Individual', 'Stock Name', 'Symbol', 'Quantity', 'Price', 'Charges', 'Total'];
        const rows = transactions.map(txn => {
            const profile = DataManager.getProfileById(txn.individualId);
            return [
                txn.date,
                txn.type === 'buy' ? 'Buy' : 'Sell',
                profile?.name || 'Unknown',
                txn.stockName,
                txn.symbol,
                txn.quantity,
                txn.price,
                txn.charges,
                txn.total
            ];
        });

        const csvContent = [headers.join(','), ...rows.map(r => r.map(v => `"${v}"`).join(','))].join('\n');
        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `stockledger-transactions-${new Date().toISOString().split('T')[0]}.csv`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        showToast('CSV exported successfully', 'success');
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