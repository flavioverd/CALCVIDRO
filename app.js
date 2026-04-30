// Configuração dos tipos de vidro
const glassTypes = [
    { id: 'comum_2mm', name: 'Comum 2mm', icon: '🪟', price: 80, unit: 'm²' },
    { id: 'comum_3mm', name: 'Comum 3mm', icon: '🪟', price: 100, unit: 'm²' },
    { id: 'comum_4mm', name: 'Comum 4mm', icon: '🪟', price: 120, unit: 'm²' },
    { id: 'comum_5mm', name: 'Comum 5mm', icon: '🪟', price: 140, unit: 'm²' },
    { id: 'temperado_4mm', name: 'Temperado 4mm', icon: '🛡️', price: 250, unit: 'm²' },
    { id: 'temperado_5mm', name: 'Temperado 5mm', icon: '🛡️', price: 300, unit: 'm²' },
    { id: 'temperado_6mm', name: 'Temperado 6mm', icon: '🛡️', price: 350, unit: 'm²' },
    { id: 'temperado_8mm', name: 'Temperado 8mm', icon: '🛡️', price: 450, unit: 'm²' },
    { id: 'laminado_4mm', name: 'Laminado 4mm', icon: '🔒', price: 280, unit: 'm²' },
    { id: 'laminado_6mm', name: 'Laminado 6mm', icon: '🔒', price: 380, unit: 'm²' },
    { id: 'fumê_4mm', name: 'Fumê 4mm', icon: '🌫️', price: 180, unit: 'm²' },
    { id: 'incolor_6mm', name: 'Incolor 6mm', icon: '✨', price: 200, unit: 'm²' },
];

// Estado da aplicação
let state = {
    selectedGlass: null,
    orderItems: [],
    history: [],
    currentCalculation: null
};

// Carregar dados salvos
function loadFromStorage() {
    try {
        const savedOrder = localStorage.getItem('calcvidro_order');
        const savedHistory = localStorage.getItem('calcvidro_history');

        if (savedOrder) {
            state.orderItems = JSON.parse(savedOrder);
        }
        if (savedHistory) {
            state.history = JSON.parse(savedHistory);
        }
    } catch (e) {
        console.error('Erro ao carregar dados:', e);
    }
}

// Salvar no localStorage
function saveToStorage() {
    try {
        localStorage.setItem('calcvidro_order', JSON.stringify(state.orderItems));
        localStorage.setItem('calcvidro_history', JSON.stringify(state.history));
    } catch (e) {
        console.error('Erro ao salvar dados:', e);
    }
}

// Inicializar tipos de vidro na tela
function initGlassTypes() {
    const container = document.getElementById('glassTypes');
    container.innerHTML = glassTypes.map(glass => `
        <div class="glass-type" data-id="${glass.id}" onclick="selectGlassType('${glass.id}')">
            <div class="icon">${glass.icon}</div>
            <div class="name">${glass.name}</div>
            <div class="price">R$ ${glass.price.toFixed(2)}/${glass.unit}</div>
        </div>
    `).join('');
}

// Selecionar tipo de vidro
function selectGlassType(glassId) {
    state.selectedGlass = glassTypes.find(g => g.id === glassId);

    // Atualizar UI
    document.querySelectorAll('.glass-type').forEach(el => {
        el.classList.toggle('selected', el.dataset.id === glassId);
    });

    calculatePrice();
}

// Calcular preço
function calculatePrice() {
    const width = parseFloat(document.getElementById('width').value) || 0;
    const height = parseFloat(document.getElementById('height').value) || 0;
    const quantity = parseInt(document.getElementById('quantity').value) || 1;
    const edgeFinish = parseFloat(document.getElementById('edgeFinish').value) || 0;
    const holes = parseFloat(document.getElementById('holes').value) || 0;

    if (!state.selectedGlass || width <= 0 || height <= 0) {
        document.getElementById('resultBox').style.display = 'none';
        state.currentCalculation = null;
        return;
    }

    // Calcular área em m²
    const area = (width / 100) * (height / 100);

    // Calcular perímetro para acabamento de borda (em metros)
    const perimeter = ((width + height) * 2) / 100;

    // Preço do vidro
    const glassPrice = area * state.selectedGlass.price * quantity;

    // Preço do acabamento
    const edgePrice = edgeFinish * perimeter * quantity;

    // Preço dos furos
    const holesPrice = holes * quantity;

    // Total
    const total = glassPrice + edgePrice + holesPrice;

    state.currentCalculation = {
        glass: state.selectedGlass,
        width,
        height,
        quantity,
        area: area.toFixed(4),
        perimeter: perimeter.toFixed(2),
        glassPrice,
        edgePrice,
        holesPrice,
        total
    };

    // Atualizar display
    const resultBox = document.getElementById('resultBox');
    resultBox.style.display = 'block';
    document.getElementById('resultValue').textContent = formatCurrency(total);

    let details = `${state.selectedGlass.name}: ${formatCurrency(glassPrice)}`;
    if (edgePrice > 0) {
        details += ` | Acabamento: ${formatCurrency(edgePrice)}`;
    }
    if (holesPrice > 0) {
        details += ` | Furos: ${formatCurrency(holesPrice)}`;
    }
    details += ` | ${area.toFixed(2)}m² x ${quantity}`;
    document.getElementById('resultDetails').textContent = details;
}

// Adicionar ao pedido
function addToOrder() {
    if (!state.currentCalculation) {
        showToast('Preencha as dimensões e selecione um vidro');
        return;
    }

    const calc = state.currentCalculation;
    const item = {
        id: Date.now(),
        glassName: calc.glass.name,
        glassIcon: calc.glass.icon,
        width: calc.width,
        height: calc.height,
        quantity: calc.quantity,
        area: calc.area,
        glassPrice: calc.glassPrice,
        edgePrice: calc.edgePrice,
        holesPrice: calc.holesPrice,
        total: calc.total,
        edgeFinish: document.getElementById('edgeFinish').options[document.getElementById('edgeFinish').selectedIndex].text,
        holes: document.getElementById('holes').options[document.getElementById('holes').selectedIndex].text
    };

    state.orderItems.push(item);
    saveToStorage();
    updateOrderUI();

    // Resetar formulário
    document.getElementById('width').value = '';
    document.getElementById('height').value = '';
    document.getElementById('quantity').value = '1';
    document.getElementById('edgeFinish').selectedIndex = 0;
    document.getElementById('holes').selectedIndex = 0;
    document.querySelectorAll('.glass-type').forEach(el => el.classList.remove('selected'));
    state.selectedGlass = null;
    state.currentCalculation = null;
    document.getElementById('resultBox').style.display = 'none';

    showToast('Item adicionado ao pedido!');
}

// Remover item do pedido
function removeOrderItem(itemId) {
    state.orderItems = state.orderItems.filter(item => item.id !== itemId);
    saveToStorage();
    updateOrderUI();
    showToast('Item removido');
}

// Atualizar UI do pedido
function updateOrderUI() {
    const container = document.getElementById('orderItems');
    const count = state.orderItems.length;

    // Atualizar badges
    const orderCount = document.getElementById('orderCount');
    const navBadge = document.getElementById('navOrderBadge');

    if (count > 0) {
        orderCount.style.display = 'inline';
        navBadge.style.display = 'inline';
        orderCount.textContent = count;
        navBadge.textContent = count;

        // Mostrar cartão do cliente e total
        document.getElementById('customerCard').style.display = 'block';
        document.getElementById('totalBar').style.display = 'flex';

        // Renderizar itens
        container.innerHTML = state.orderItems.map(item => `
            <div class="order-item">
                <div class="order-item-info">
                    <div class="order-item-name">${item.glassIcon} ${item.glassName}</div>
                    <div class="order-item-details">
                        ${item.width}cm x ${item.height}cm | Qtd: ${item.quantity} | ${item.area}m²
                    </div>
                    ${item.edgePrice > 0 ? `<div class="order-item-details">Acabamento incluído</div>` : ''}
                </div>
                <div class="order-item-price">${formatCurrency(item.total)}</div>
                <button class="order-item-remove" onclick="removeOrderItem(${item.id})">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <line x1="18" y1="6" x2="6" y2="18"/>
                        <line x1="6" y1="6" x2="18" y2="18"/>
                    </svg>
                </button>
            </div>
        `).join('');

        // Atualizar total
        const total = state.orderItems.reduce((sum, item) => sum + item.total, 0);
        document.getElementById('totalValue').textContent = formatCurrency(total);
    } else {
        orderCount.style.display = 'none';
        navBadge.style.display = 'none';
        document.getElementById('customerCard').style.display = 'none';
        document.getElementById('totalBar').style.display = 'none';

        container.innerHTML = `
            <div class="empty-state">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <rect x="2" y="7" width="20" height="14" rx="2"/>
                    <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/>
                </svg>
                <p>Seu pedido está vazio.<br>Adicione itens na tela de orçamento.</p>
            </div>
        `;
    }
}

// Limpar pedido
function clearOrder() {
    if (state.orderItems.length === 0) return;

    if (confirm('Tem certeza que deseja limpar todo o pedido?')) {
        state.orderItems = [];
        saveToStorage();
        updateOrderUI();
        showToast('Pedido limpo');
    }
}

// Finalizar pedido
function finalizeOrder() {
    if (state.orderItems.length === 0) {
        showToast('Adicione itens ao pedido primeiro');
        return;
    }

    const customerName = document.getElementById('customerName').value.trim();
    const customerPhone = document.getElementById('customerPhone').value.trim();
    const customerEmail = document.getElementById('customerEmail').value.trim();

    if (!customerName) {
        showToast('Digite o nome do cliente');
        document.getElementById('customerName').focus();
        return;
    }

    if (!customerPhone) {
        showToast('Digite o telefone do cliente');
        document.getElementById('customerPhone').focus();
        return;
    }

    const total = state.orderItems.reduce((sum, item) => sum + item.total, 0);

    const order = {
        id: 'PED-' + Date.now().toString().slice(-8),
        date: new Date().toISOString(),
        customer: {
            name: customerName,
            phone: customerPhone,
            email: customerEmail
        },
        items: [...state.orderItems],
        total: total,
        status: 'completed'
    };

    state.history.unshift(order);
    state.orderItems = [];

    // Limpar formulário do cliente
    document.getElementById('customerName').value = '';
    document.getElementById('customerPhone').value = '';
    document.getElementById('customerEmail').value = '';

    saveToStorage();
    updateOrderUI();
    renderHistory();

    // Oferecer envio por WhatsApp
    if (confirm('Pedido salvo! Deseja enviar por WhatsApp?')) {
        sendWhatsApp(order);
    }

    showToast('Pedido finalizado com sucesso!');
}

// Enviar pedido por WhatsApp
function sendWhatsApp(order) {
    const phone = order.customer.phone.replace(/\D/g, '');

    let message = `*${order.id}* - ${order.customer.name}\n\n`;
    message += `*Itens do Pedido:*\n`;

    order.items.forEach((item, index) => {
        message += `${index + 1}. ${item.glassName} - ${item.width}cm x ${item.height}cm x ${item.quantity}\n`;
        message += `   ${formatCurrency(item.total)}\n`;
    });

    message += `\n*Total: ${formatCurrency(order.total)}*`;
    message += `\n\nOrçamento gerado por CalcVidro`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/55${phone}?text=${encodedMessage}`;

    window.open(whatsappUrl, '_blank');
}

// Renderizar histórico
function renderHistory() {
    const container = document.getElementById('historyList');

    if (state.history.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <circle cx="12" cy="12" r="10"/>
                    <polyline points="12 6 12 12 16 14"/>
                </svg>
                <p>Nenhum pedido registrado ainda.</p>
            </div>
        `;
        return;
    }

    container.innerHTML = state.history.map(order => {
        const date = new Date(order.date);
        const formattedDate = date.toLocaleDateString('pt-BR') + ' ' + date.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });

        return `
            <div class="history-item">
                <div class="history-header">
                    <div>
                        <div class="history-id">${order.id}</div>
                        <div class="history-date">${formattedDate}</div>
                    </div>
                    <div class="history-total">${formatCurrency(order.total)}</div>
                </div>
                <div class="history-items-count">${order.items.length} item(ns) | ${order.customer.name}</div>
                <div style="margin-top: 8px; display: flex; gap: 8px;">
                    <button class="btn btn-outline btn-sm" onclick="viewOrderDetails('${order.id}')" style="flex: 1;">
                        Ver Detalhes
                    </button>
                    <button class="btn btn-secondary btn-sm" onclick="resendWhatsApp('${order.id}')" style="flex: 1;">
                        WhatsApp
                    </button>
                </div>
            </div>
        `;
    }).join('');
}

// Ver detalhes do pedido
function viewOrderDetails(orderId) {
    const order = state.history.find(o => o.id === orderId);
    if (!order) return;

    let details = `Pedido: ${order.id}\n`;
    details += `Cliente: ${order.customer.name}\n`;
    details += `Telefone: ${order.customer.phone}\n`;
    if (order.customer.email) {
        details += `Email: ${order.customer.email}\n`;
    }
    details += `\nItens:\n`;

    order.items.forEach((item, index) => {
        details += `${index + 1}. ${item.glassName}\n`;
        details += `   ${item.width}cm x ${item.height}cm x ${item.quantity}\n`;
        details += `   ${formatCurrency(item.total)}\n\n`;
    });

    details += `Total: ${formatCurrency(order.total)}`;

    alert(details);
}

// Reenviar WhatsApp
function resendWhatsApp(orderId) {
    const order = state.history.find(o => o.id === orderId);
    if (order) {
        sendWhatsApp(order);
    }
}

// Navegação entre páginas
function switchPage(pageName) {
    // Atualizar páginas
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    document.getElementById(`page-${pageName}`).classList.add('active');

    // Atualizar navegação
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
    });
    document.querySelector(`[data-page="${pageName}"]`).classList.add('active');

    // Atualizar histórico se necessário
    if (pageName === 'historico') {
        renderHistory();
    }
}

// Formatador de moeda
function formatCurrency(value) {
    return value.toLocaleString('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    });
}

// Toast notification
function showToast(message) {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.classList.add('show');

    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// Adicionar listeners para cálculo automático
function initEventListeners() {
    const inputs = ['width', 'height', 'quantity'];
    inputs.forEach(id => {
        document.getElementById(id).addEventListener('input', calculatePrice);
    });

    const selects = ['edgeFinish', 'holes'];
    selects.forEach(id => {
        document.getElementById(id).addEventListener('change', calculatePrice);
    });
}

// Service Worker para PWA
function registerServiceWorker() {
    if ('serviceWorker' in navigator) {
        navigator.serviceWorker.register('sw.js')
            .then(registration => {
                console.log('ServiceWorker registrado:', registration);
            })
            .catch(error => {
                console.log('Erro no ServiceWorker:', error);
            });
    }
}

// Inicialização
document.addEventListener('DOMContentLoaded', () => {
    loadFromStorage();
    initGlassTypes();
    initEventListeners();
    updateOrderUI();
    registerServiceWorker();
});