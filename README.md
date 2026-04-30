# CalcVidro - Orçamento de Vidros

Aplicativo web mobile para orçamento de vidros e gerenciamento de pedidos.

## 🚀 Funcionalidades

- **Orçamento de Vidros**: Calcule preços de vidros por m²
- **Tipos de Vidro**: Comum, Temperado, Laminado, Fumê, Incolor
- **Acabamentos**: Lapidado simples, polido, meia esquadria
- **Furos e Cortes**: Adicione custos de furos e recortes especiais
- **Pedidos**: Gerencie múltiplos itens em um único pedido
- **Dados do Cliente**: Cadastre nome, telefone e e-mail
- **WhatsApp**: Envie orçamentos diretamente pelo WhatsApp
- **Histórico**: Consulte pedidos realizados anteriormente
- **PWA**: Funciona offline após primeiro carregamento

## 📱 Como Usar

### 1. Instalando os Ícones PWA

Para que o app funcione como PWA (instalável no celular), você precisa gerar os ícones:

1. Abra o arquivo `generate-icons.html` no navegador
2. Os ícones serão gerados automaticamente
3. Salve os arquivos PNG na pasta `icons/` com os nomes:
   - `icon-72.png`
   - `icon-96.png`
   - `icon-128.png`
   - `icon-144.png`
   - `icon-152.png`
   - `icon-192.png`
   - `icon-384.png`
   - `icon-512.png`

### 2. Executando o Aplicativo

#### Opção A: Servidor Local (Recomendado)
```bash
# Usando Python
python -m http.server 8000

# Usando Node.js
npx serve .

# Usando PHP
php -S localhost:8000
```
Acesse: `http://localhost:8000`

#### Opção B: Abrir Diretamente
Basta abrir o arquivo `index.html` no navegador.
*Nota: O Service Worker pode não funcionar corretamente sem servidor HTTP.*

### 3. Instalando no Celular

1. Acesse o app pelo navegador do celular
2. Toque no menu (três pontos)
3. Selecione "Adicionar à tela inicial" ou "Instalar aplicativo"
4. O app será instalado como um aplicativo nativo

## 🪟 Tipos de Vidro Disponíveis

| Tipo | Espessura | Preço/m² |
|------|-----------|----------|
| Comum | 2mm, 3mm, 4mm, 5mm | R$ 80 - R$ 140 |
| Temperado | 4mm, 5mm, 6mm, 8mm | R$ 250 - R$ 450 |
| Laminado | 4mm, 6mm | R$ 280 - R$ 380 |
| Fumê | 4mm | R$ 180 |
| Incolor | 6mm | R$ 200 |

## 🔧 Acabamentos de Borda

- **Nenhum**: Sem custo adicional
- **Lapidado Simples**: R$ 15,00/metro linear
- **Lapidado Polido**: R$ 25,00/metro linear
- **Meia Esquadria**: R$ 35,00/metro linear

## 🔩 Furos e Cortes Especiais

- **1 furo simples**: R$ 20,00
- **2 furos**: R$ 35,00
- **Recorte especial**: R$ 50,00

## 📋 Fluxo de Trabalho

1. **Selecione o tipo de vidro** na grade de opções
2. **Informe as dimensões** (largura e altura em cm)
3. **Informe a quantidade**
4. **Selecione acabamentos** (opcional)
5. **Clique em "Adicionar ao Pedido"**
6. Repita os passos para mais itens
7. **Preencha os dados do cliente**
8. **Clique em "Finalizar Pedido"**
9. **Envie por WhatsApp** (opcional)

## 💾 Armazenamento

Os dados são salvos no navegador usando `localStorage`:
- Pedidos em andamento
- Histórico de pedidos finalizados

## 🛠️ Personalização

### Alterar Preços

Edite o arquivo `app.js` e modifique a array `glassTypes`:

```javascript
const glassTypes = [
    { id: 'comum_2mm', name: 'Comum 2mm', icon: '🪟', price: 80, unit: 'm²' },
    // ... outros tipos
];
```

### Alterar Cores

Edite o arquivo `index.html` e modifique as variáveis CSS:

```css
:root {
    --primary: #1976d2;
    --primary-dark: #1565c0;
    --secondary: #ff9800;
    // ... outras cores
}
```

## 📂 Estrutura de Arquivos

```
CalcVidro/
├── index.html          # Página principal
├── app.js              # Lógica da aplicação
├── manifest.json       # Configuração PWA
├── sw.js               # Service Worker (offline)
├── generate-icons.html # Gerador de ícones
├── README.md           # Este arquivo
└── icons/              # Pasta dos ícones PNG
    ├── icon-72.png
    ├── icon-96.png
    ├── icon-128.png
    ├── icon-144.png
    ├── icon-152.png
    ├── icon-192.png
    ├── icon-384.png
    └── icon-512.png
```

## 🌐 Compatibilidade

- **Navegadores Suportados**: Chrome, Firefox, Safari, Edge (versões recentes)
- **Mobile**: iOS 11.4+, Android 5.0+
- **Requisitos**: JavaScript habilitado, localStorage disponível

## 📝 Licença

Uso livre para fins comerciais e pessoais.

## 👨‍💻 Desenvolvimento

Para contribuir ou modificar:

1. Faça um fork do projeto
2. Clone seu fork
3. Faça as alterações
4. Teste em diferentes dispositivos
5. Envie um pull request

## 🆘 Suporte

Em caso de dúvidas ou problemas, verifique:
1. Se todos os arquivos estão na mesma pasta
2. Se os ícones foram gerados corretamente
3. Se o navegador suporta PWA
4. Se o JavaScript está habilitado

---

**CalcVidro** - Orçamento de Vidros © 2024