// Sélecteur de services ultra-simple - Salva Tech
class SimpleServiceSelector {
    constructor() {
        this.selected = new Map(); // Maintenant on stocke id -> quantité
        this.mode = new URLSearchParams(window.location.search).get('parcours') === 'entreprise' ? 'entreprise' : 'pme';
        this.services = this.mode === 'entreprise' ? [
            { id: 'cadrage-data', name: 'Cadrage data', price: 150000, icon: '📊', quantityAllowed: false },
            { id: 'api', name: 'API métier', price: 300000, icon: '🔗', quantityAllowed: false },
            { id: 'pipeline-etl', name: 'Pipeline de données', price: 350000, icon: '🗂️', quantityAllowed: false },
            { id: 'automatisation', name: 'Automatisation de processus', price: 250000, icon: '⚙️', quantityAllowed: false },
            { id: 'base-donnees', name: 'Architecture de données', price: 300000, icon: '🛡️', quantityAllowed: false },
            { id: 'accompagnement-technique', name: 'Accompagnement technique', price: 100000, icon: '🤝', quantityAllowed: false }
        ] : [
            { id: 'pc-bureau', name: 'PC de bureau', price: 320000, icon: '💻' },
            { id: 'pc-portable', name: 'PC portable', price: 320000, icon: '💻' },
            { id: 'imprimante', name: 'Imprimante', price: 90000, icon: '🖨️' },
            { id: 'onduleur', name: 'Onduleur', price: 50000, icon: '🔋' },
            { id: 'installation', name: 'Installation du parc', price: 75000, icon: '🔧', quantityAllowed: false },
            { id: 'integration-gestion', name: 'Intégration Sage/Odoo/Dolibarr', price: 150000, icon: '📈', quantityAllowed: false },
            { id: 'formation', name: 'Formation des équipes', price: 50000, icon: '📚', quantityAllowed: false }
        ];
        this.render();
    }
    
    render() {
        const container = document.getElementById('services-grid');
        if (!container) return;
        
        container.innerHTML = this.services.map(service => {
            const isSelected = this.selected.has(service.id);
            const quantity = this.selected.get(service.id) || 1;
            
            return `
                <div class="service-card ${isSelected ? 'selected' : ''}" onclick="selector.toggle('${service.id}')">
                    <div class="service-icon">${service.icon}</div>
                    <div class="service-name">${service.name}</div>
                    <div class="service-check">
                        <i class="fas fa-check"></i>
                    </div>
                    ${isSelected && service.quantityAllowed !== false ? `
                        <div class="quantity-section" onclick="event.stopPropagation()">
                            <div class="quantity-label">Quantité :</div>
                            <div class="quantity-controls">
                                <button onclick="selector.changeQty('${service.id}', -1)" class="qty-btn">-</button>
                                <span class="qty-display">${quantity}</span>
                                <button onclick="selector.changeQty('${service.id}', 1)" class="qty-btn">+</button>
                            </div>
                        </div>
                    ` : ''}
                </div>
            `;
        }).join('');
        
        this.updateTotal();
    }
    
    toggle(id) {
        if (this.selected.has(id)) {
            this.selected.delete(id);
        } else {
            this.selected.set(id, 1); // Quantité par défaut = 1
        }
        this.render();
    }
    
    changeQty(id, change) {
        if (!this.selected.has(id)) return;
        
        const currentQty = this.selected.get(id);
        const newQty = currentQty + change;
        
        if (newQty <= 0) {
            this.selected.delete(id);
        } else {
            this.selected.set(id, newQty);
        }
        
        this.render();
    }
    
    updateTotal() {
        let total = 0;
        let itemCount = 0;
        
        // Calculer le total avec les quantités
        Array.from(this.selected).forEach(([id, qty]) => {
            const service = this.services.find(s => s.id === id);
            if (service) {
                total += service.price * qty;
                itemCount += qty;
            }
        });
        
        // Mettre à jour l'affichage du total
        const totalElement = document.getElementById('total');
        if (totalElement) {
            totalElement.textContent = total.toLocaleString();
        }
        
        const countElement = document.getElementById('count');
        if (countElement) {
            countElement.textContent = itemCount;
        }
        
        // Mettre à jour la liste détaillée
        this.updateDetailedView();
    }
    
    updateDetailedView() {
        const detailsElement = document.getElementById('selected-details');
        if (!detailsElement) return;
        
        if (this.selected.size === 0) {
            detailsElement.innerHTML = `
                <div class="no-selection">
                    <i class="fas fa-shopping-cart"></i>
                    <p>Aucun service sélectionné</p>
                </div>
            `;
            return;
        }
        
        let html = '<div class="selected-list">';
        
        Array.from(this.selected).forEach(([id, qty]) => {
            const service = this.services.find(s => s.id === id);
            if (service) {
                const subtotal = service.price * qty;
                html += `
                    <div class="selected-item">
                        <div class="item-info">
                            <span class="item-icon">${service.icon}</span>
                            <div class="item-details">
                                <div class="item-name">${service.name}</div>
                                <div class="item-calc">${service.quantityAllowed === false ? 'Service sélectionné' : `Quantité : ${qty}`}</div>
                            </div>
                        </div>
                    </div>
                `;
            }
        });
        
        html += '</div>';
        detailsElement.innerHTML = html;
    }
    
    getSelectedServices() {
        return Array.from(this.selected).map(([id, qty]) => {
            const service = this.services.find(s => s.id === id);
            return service ? {...service, quantity: qty} : null;
        }).filter(Boolean);
    }
}

let selector;
document.addEventListener('DOMContentLoaded', () => {
    selector = new SimpleServiceSelector();
});