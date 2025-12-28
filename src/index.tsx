import { Hono } from 'hono'
import { cors } from 'hono/cors'
import { serveStatic } from 'hono/cloudflare-workers'

type Bindings = {
  DB: D1Database;
}

const app = new Hono<{ Bindings: Bindings }>()

// Middlewares
app.use('/api/*', cors())
app.use('/static/*', serveStatic({ root: './public' }))

// ==================== HOME PAGE ====================
app.get('/', (c) => {
  return c.html(`
    <!DOCTYPE html>
    <html lang="pt-BR">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>AS PUBLIC - Sua Loja de Moda Online</title>
        <link href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" rel="stylesheet">
        <link href="/static/styles.css" rel="stylesheet">
    </head>
    <body>
        <!-- Header -->
        <header class="header">
            <div class="header-content">
                <a href="/" class="logo">aspublic</a>
                <nav>
                    <ul class="nav-menu">
                        <li><a href="/">Home</a></li>
                        <li><a href="/loja">Loja</a></li>
                        <li><a href="/sobre">Sobre Nós</a></li>
                        <li><a href="/blog">Blog</a></li>
                        <li><a href="/contato">Contato</a></li>
                    </ul>
                </nav>
                <div class="header-icons">
                    <a href="#" class="header-icon" onclick="toggleCart(); return false;">
                        <i class="fas fa-shopping-cart"></i>
                        <span id="cart-badge" class="cart-badge" style="display: none;">0</span>
                    </a>
                    <a href="#" class="header-icon">
                        <i class="fas fa-user"></i>
                    </a>
                    <a href="https://facebook.com" target="_blank" class="header-icon">
                        <i class="fab fa-facebook"></i>
                    </a>
                    <a href="https://instagram.com" target="_blank" class="header-icon">
                        <i class="fab fa-instagram"></i>
                    </a>
                    <a href="https://linkedin.com" target="_blank" class="header-icon">
                        <i class="fab fa-linkedin"></i>
                    </a>
                </div>
            </div>
        </header>

        <!-- Hero Section -->
        <section class="hero">
            <div class="hero-content">
                <div class="hero-text">
                    <h1>Pagamentos rápidos para seus designs com confiança.</h1>
                    <p>Sorria enquanto seus gastos passam pelo seu nariz em um e-mail. Meu Posmo ou dropshipping.</p>
                    <div class="hero-buttons">
                        <a href="/loja" class="btn btn-primary">Visite Agora</a>
                        <a href="#" class="btn btn-secondary">Sem Taxa</a>
                    </div>
                </div>
                <div class="hero-image">
                    <img src="https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=600" alt="Shopping" class="phone-mockup">
                </div>
            </div>
        </section>

        <!-- Products Section -->
        <section class="products-section">
            <div class="section-header">
                <h2 class="section-title">Cartões de Vantagem</h2>
                <div class="section-filters">
                    <button class="filter-btn active" onclick="filterProducts('all')">Todos</button>
                    <button class="filter-btn" onclick="filterProducts('roupas')">Roupas</button>
                    <button class="filter-btn" onclick="filterProducts('calçados')">Calçados</button>
                </div>
            </div>
            <div class="products-grid" id="products-container">
                <!-- Products will be loaded here -->
            </div>
        </section>

        <!-- Benefits Section -->
        <section class="benefits-section">
            <div class="section-header" style="flex-direction: column; align-items: center; text-align: center;">
                <h2 class="section-title">Por Que Comprar Conosco?</h2>
                <p style="color: #666; max-width: 600px; margin-top: 1rem;">
                    Oferecemos a melhor experiência de compra online com qualidade garantida
                </p>
            </div>
            <div class="benefits-grid">
                <div class="benefit-item">
                    <i class="fas fa-shipping-fast benefit-icon"></i>
                    <h3 class="benefit-title">Entrega Rápida</h3>
                    <p class="benefit-description">Receba seus produtos em até 7 dias úteis em todo o Brasil</p>
                </div>
                <div class="benefit-item">
                    <i class="fas fa-shield-alt benefit-icon"></i>
                    <h3 class="benefit-title">Compra Segura</h3>
                    <p class="benefit-description">Proteção total em todas as suas transações</p>
                </div>
                <div class="benefit-item">
                    <i class="fas fa-undo benefit-icon"></i>
                    <h3 class="benefit-title">Troca Grátis</h3>
                    <p class="benefit-description">30 dias para trocar ou devolver produtos</p>
                </div>
                <div class="benefit-item">
                    <i class="fas fa-headset benefit-icon"></i>
                    <h3 class="benefit-title">Suporte 24/7</h3>
                    <p class="benefit-description">Atendimento sempre disponível para você</p>
                </div>
            </div>
        </section>

        <!-- Downloads Section -->
        <section class="benefits-section" style="background: #f8f9fa;">
            <div class="section-header" style="flex-direction: column; align-items: center; text-align: center;">
                <h2 class="section-title">Downloads Digitais</h2>
                <p style="color: #666; max-width: 600px; margin-top: 1rem;">
                    Acesse nossos catálogos e materiais exclusivos
                </p>
            </div>
            <div class="benefits-grid">
                <div class="benefit-item">
                    <i class="fas fa-file-pdf benefit-icon" style="color: #dc3545;"></i>
                    <h3 class="benefit-title">Catálogo 2024</h3>
                    <p class="benefit-description">Confira todas as nossas coleções</p>
                    <a href="#" class="btn btn-primary" style="margin-top: 1rem; padding: 0.5rem 1.5rem;">Download</a>
                </div>
                <div class="benefit-item">
                    <i class="fas fa-book benefit-icon" style="color: #28a745;"></i>
                    <h3 class="benefit-title">Guia de Tamanhos</h3>
                    <p class="benefit-description">Encontre seu tamanho perfeito</p>
                    <a href="#" class="btn btn-primary" style="margin-top: 1rem; padding: 0.5rem 1.5rem;">Download</a>
                </div>
                <div class="benefit-item">
                    <i class="fas fa-image benefit-icon" style="color: #6f42c1;"></i>
                    <h3 class="benefit-title">Lookbook</h3>
                    <p class="benefit-description">Inspire-se com nossos looks</p>
                    <a href="#" class="btn btn-primary" style="margin-top: 1rem; padding: 0.5rem 1.5rem;">Download</a>
                </div>
            </div>
        </section>

        <!-- Footer -->
        <footer class="footer">
            <div class="footer-content">
                <div class="footer-logo-section">
                    <h2 class="logo">aspublic</h2>
                    <p class="footer-address">
                        Rua das Flores, 123<br>
                        Centro, São Paulo - SP<br>
                        CEP: 01234-567<br>
                        Tel: (11) 99999-9999
                    </p>
                </div>
                <div class="footer-menu-section">
                    <h3>Menu</h3>
                    <ul class="footer-menu">
                        <li><a href="/">Home</a></li>
                        <li><a href="/loja">Loja</a></li>
                        <li><a href="/sobre">Sobre Nós</a></li>
                        <li><a href="/blog">Blog</a></li>
                        <li><a href="/contato">Contato</a></li>
                    </ul>
                </div>
                <div class="footer-social">
                    <h3>Redes Sociais</h3>
                    <div class="social-icons">
                        <a href="https://facebook.com" target="_blank" class="social-icon">
                            <i class="fab fa-facebook"></i>
                        </a>
                        <a href="https://instagram.com" target="_blank" class="social-icon">
                            <i class="fab fa-instagram"></i>
                        </a>
                        <a href="https://linkedin.com" target="_blank" class="social-icon">
                            <i class="fab fa-linkedin"></i>
                        </a>
                    </div>
                </div>
            </div>
            <div class="footer-bottom">
                <p>&copy; 2024 AS PUBLIC. Todos os direitos reservados.</p>
            </div>
        </footer>

        <!-- Cart Sidebar -->
        <div id="cart-overlay" class="cart-overlay"></div>
        <div id="cart-sidebar" class="cart-sidebar">
            <div class="cart-header">
                <h2>Meu Carrinho</h2>
                <span class="close-cart" onclick="closeCart()">✕</span>
            </div>
            <div id="cart-items" class="cart-items">
                <!-- Cart items will be rendered here -->
            </div>
            <div class="cart-total">
                <div class="cart-total-row">
                    <span>Total:</span>
                    <span id="cart-total">R$ 0,00</span>
                </div>
            </div>
            <button class="checkout-btn" onclick="checkout()">
                <i class="fas fa-check"></i> Finalizar Compra
            </button>
        </div>

        <!-- WhatsApp Float Button -->
        <a href="#" class="whatsapp-float" onclick="openWhatsApp(); return false;" title="Fale Conosco no WhatsApp">
            <i class="fab fa-whatsapp"></i>
        </a>

        <script src="/static/app.js"></script>
    </body>
    </html>
  `)
})

// ==================== LOJA PAGE ====================
app.get('/loja', (c) => {
  return c.html(`
    <!DOCTYPE html>
    <html lang="pt-BR">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Loja - AS PUBLIC</title>
        <link href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" rel="stylesheet">
        <link href="/static/styles.css" rel="stylesheet">
    </head>
    <body>
        <!-- Header -->
        <header class="header">
            <div class="header-content">
                <a href="/" class="logo">aspublic</a>
                <nav>
                    <ul class="nav-menu">
                        <li><a href="/">Home</a></li>
                        <li><a href="/loja">Loja</a></li>
                        <li><a href="/sobre">Sobre Nós</a></li>
                        <li><a href="/blog">Blog</a></li>
                        <li><a href="/contato">Contato</a></li>
                    </ul>
                </nav>
                <div class="header-icons">
                    <a href="#" class="header-icon" onclick="toggleCart(); return false;">
                        <i class="fas fa-shopping-cart"></i>
                        <span id="cart-badge" class="cart-badge" style="display: none;">0</span>
                    </a>
                    <a href="#" class="header-icon">
                        <i class="fas fa-user"></i>
                    </a>
                    <a href="https://facebook.com" target="_blank" class="header-icon">
                        <i class="fab fa-facebook"></i>
                    </a>
                    <a href="https://instagram.com" target="_blank" class="header-icon">
                        <i class="fab fa-instagram"></i>
                    </a>
                    <a href="https://linkedin.com" target="_blank" class="header-icon">
                        <i class="fab fa-linkedin"></i>
                    </a>
                </div>
            </div>
        </header>

        <!-- Page Header -->
        <div style="background: var(--bg-gradient); padding: 3rem 2rem; text-align: center;">
            <h1 style="color: white; font-size: 3rem; margin-bottom: 1rem;">Nossa Loja</h1>
            <p style="color: var(--light-blue); font-size: 1.2rem;">Explore nossa coleção completa de produtos</p>
        </div>

        <!-- Products Section -->
        <section class="products-section">
            <div class="section-header">
                <h2 class="section-title">Todos os Produtos</h2>
                <div class="section-filters">
                    <button class="filter-btn active" onclick="filterProducts('all')">Todos</button>
                    <button class="filter-btn" onclick="filterProducts('roupas')">Roupas</button>
                    <button class="filter-btn" onclick="filterProducts('calçados')">Calçados</button>
                </div>
            </div>
            <div class="products-grid" id="products-container">
                <!-- Products will be loaded here -->
            </div>
        </section>

        <!-- Footer -->
        <footer class="footer">
            <div class="footer-content">
                <div class="footer-logo-section">
                    <h2 class="logo">aspublic</h2>
                    <p class="footer-address">
                        Rua das Flores, 123<br>
                        Centro, São Paulo - SP<br>
                        CEP: 01234-567<br>
                        Tel: (11) 99999-9999
                    </p>
                </div>
                <div class="footer-menu-section">
                    <h3>Menu</h3>
                    <ul class="footer-menu">
                        <li><a href="/">Home</a></li>
                        <li><a href="/loja">Loja</a></li>
                        <li><a href="/sobre">Sobre Nós</a></li>
                        <li><a href="/blog">Blog</a></li>
                        <li><a href="/contato">Contato</a></li>
                    </ul>
                </div>
                <div class="footer-social">
                    <h3>Redes Sociais</h3>
                    <div class="social-icons">
                        <a href="https://facebook.com" target="_blank" class="social-icon">
                            <i class="fab fa-facebook"></i>
                        </a>
                        <a href="https://instagram.com" target="_blank" class="social-icon">
                            <i class="fab fa-instagram"></i>
                        </a>
                        <a href="https://linkedin.com" target="_blank" class="social-icon">
                            <i class="fab fa-linkedin"></i>
                        </a>
                    </div>
                </div>
            </div>
            <div class="footer-bottom">
                <p>&copy; 2024 AS PUBLIC. Todos os direitos reservados.</p>
            </div>
        </footer>

        <!-- Cart Sidebar -->
        <div id="cart-overlay" class="cart-overlay"></div>
        <div id="cart-sidebar" class="cart-sidebar">
            <div class="cart-header">
                <h2>Meu Carrinho</h2>
                <span class="close-cart" onclick="closeCart()">✕</span>
            </div>
            <div id="cart-items" class="cart-items"></div>
            <div class="cart-total">
                <div class="cart-total-row">
                    <span>Total:</span>
                    <span id="cart-total">R$ 0,00</span>
                </div>
            </div>
            <button class="checkout-btn" onclick="checkout()">
                <i class="fas fa-check"></i> Finalizar Compra
            </button>
        </div>

        <!-- WhatsApp Float Button -->
        <a href="#" class="whatsapp-float" onclick="openWhatsApp(); return false;" title="Fale Conosco no WhatsApp">
            <i class="fab fa-whatsapp"></i>
        </a>

        <script src="/static/app.js"></script>
    </body>
    </html>
  `)
})

// ==================== API ROUTES ====================

// Get all products
app.get('/api/products', async (c) => {
  try {
    const { results } = await c.env.DB.prepare(`
      SELECT * FROM products ORDER BY is_featured DESC, created_at DESC
    `).all()

    return c.json({ success: true, products: results })
  } catch (error) {
    return c.json({ success: false, error: 'Failed to fetch products' }, 500)
  }
})

// Get featured products
app.get('/api/products/featured', async (c) => {
  try {
    const { results } = await c.env.DB.prepare(`
      SELECT * FROM products WHERE is_featured = 1 ORDER BY created_at DESC LIMIT 4
    `).all()

    return c.json({ success: true, products: results })
  } catch (error) {
    return c.json({ success: false, error: 'Failed to fetch products' }, 500)
  }
})

// Create order
app.post('/api/orders', async (c) => {
  try {
    const body = await c.req.json()
    const { customer_name, customer_email, customer_phone, items } = body

    // Calculate total
    const total = items.reduce((sum: number, item: any) => sum + (item.price * item.quantity), 0)

    // Insert order
    const orderResult = await c.env.DB.prepare(`
      INSERT INTO orders (customer_name, customer_email, customer_phone, total_amount, status)
      VALUES (?, ?, ?, ?, 'pending')
    `).bind(customer_name, customer_email, customer_phone || '', total).run()

    const orderId = orderResult.meta.last_row_id

    // Insert order items
    for (const item of items) {
      await c.env.DB.prepare(`
        INSERT INTO order_items (order_id, product_id, quantity, price)
        VALUES (?, ?, ?, ?)
      `).bind(orderId, item.id, item.quantity, item.price).run()
    }

    return c.json({
      success: true,
      order_id: orderId,
      total: total
    })
  } catch (error) {
    return c.json({ success: false, error: 'Failed to create order' }, 500)
  }
})

// Get blog posts
app.get('/api/blog', async (c) => {
  try {
    const { results } = await c.env.DB.prepare(`
      SELECT * FROM blog_posts WHERE published = 1 ORDER BY created_at DESC
    `).all()

    return c.json({ success: true, posts: results })
  } catch (error) {
    return c.json({ success: false, error: 'Failed to fetch blog posts' }, 500)
  }
})

// ==================== ADDITIONAL PAGES ====================

app.get('/sobre', (c) => {
  return c.html(`
    <!DOCTYPE html>
    <html lang="pt-BR">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Sobre Nós - AS PUBLIC</title>
        <link href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" rel="stylesheet">
        <link href="/static/styles.css" rel="stylesheet">
    </head>
    <body>
        <!-- Header -->
        <header class="header">
            <div class="header-content">
                <a href="/" class="logo">aspublic</a>
                <nav>
                    <ul class="nav-menu">
                        <li><a href="/">Home</a></li>
                        <li><a href="/loja">Loja</a></li>
                        <li><a href="/sobre">Sobre Nós</a></li>
                        <li><a href="/blog">Blog</a></li>
                        <li><a href="/contato">Contato</a></li>
                    </ul>
                </nav>
                <div class="header-icons">
                    <a href="#" class="header-icon" onclick="toggleCart(); return false;">
                        <i class="fas fa-shopping-cart"></i>
                        <span id="cart-badge" class="cart-badge" style="display: none;">0</span>
                    </a>
                    <a href="#" class="header-icon">
                        <i class="fas fa-user"></i>
                    </a>
                </div>
            </div>
        </header>

        <!-- Page Content -->
        <div style="background: var(--bg-gradient); padding: 3rem 2rem; text-align: center;">
            <h1 style="color: white; font-size: 3rem; margin-bottom: 1rem;">Sobre Nós</h1>
            <p style="color: var(--light-blue); font-size: 1.2rem;">Conheça nossa história e missão</p>
        </div>

        <section class="products-section" style="background: white;">
            <div style="max-width: 800px; margin: 0 auto; padding: 2rem;">
                <h2 style="font-size: 2rem; color: var(--primary-dark); margin-bottom: 2rem;">Quem Somos</h2>
                <p style="font-size: 1.1rem; line-height: 1.8; color: #666; margin-bottom: 1.5rem;">
                    A AS PUBLIC é uma loja de moda online comprometida em trazer as últimas tendências 
                    com qualidade excepcional e preços acessíveis. Desde 2024, trabalhamos para oferecer 
                    a melhor experiência de compra online.
                </p>
                <p style="font-size: 1.1rem; line-height: 1.8; color: #666; margin-bottom: 1.5rem;">
                    Nossa missão é democratizar a moda, tornando produtos de alta qualidade acessíveis 
                    para todos. Acreditamos que estilo e conforto devem andar juntos, e trabalhamos 
                    diariamente para trazer isso para você.
                </p>
                <p style="font-size: 1.1rem; line-height: 1.8; color: #666;">
                    Com uma equipe dedicada e apaixonada por moda, garantimos atendimento de excelência 
                    e produtos cuidadosamente selecionados para nossos clientes.
                </p>
            </div>
        </section>

        <!-- Footer -->
        <footer class="footer">
            <div class="footer-content">
                <div class="footer-logo-section">
                    <h2 class="logo">aspublic</h2>
                    <p class="footer-address">
                        Rua das Flores, 123<br>
                        Centro, São Paulo - SP<br>
                        CEP: 01234-567<br>
                        Tel: (11) 99999-9999
                    </p>
                </div>
                <div class="footer-menu-section">
                    <h3>Menu</h3>
                    <ul class="footer-menu">
                        <li><a href="/">Home</a></li>
                        <li><a href="/loja">Loja</a></li>
                        <li><a href="/sobre">Sobre Nós</a></li>
                        <li><a href="/blog">Blog</a></li>
                        <li><a href="/contato">Contato</a></li>
                    </ul>
                </div>
                <div class="footer-social">
                    <h3>Redes Sociais</h3>
                    <div class="social-icons">
                        <a href="https://facebook.com" target="_blank" class="social-icon">
                            <i class="fab fa-facebook"></i>
                        </a>
                        <a href="https://instagram.com" target="_blank" class="social-icon">
                            <i class="fab fa-instagram"></i>
                        </a>
                        <a href="https://linkedin.com" target="_blank" class="social-icon">
                            <i class="fab fa-linkedin"></i>
                        </a>
                    </div>
                </div>
            </div>
            <div class="footer-bottom">
                <p>&copy; 2024 AS PUBLIC. Todos os direitos reservados.</p>
            </div>
        </footer>

        <!-- Cart Sidebar -->
        <div id="cart-overlay" class="cart-overlay"></div>
        <div id="cart-sidebar" class="cart-sidebar">
            <div class="cart-header">
                <h2>Meu Carrinho</h2>
                <span class="close-cart" onclick="closeCart()">✕</span>
            </div>
            <div id="cart-items" class="cart-items"></div>
            <div class="cart-total">
                <div class="cart-total-row">
                    <span>Total:</span>
                    <span id="cart-total">R$ 0,00</span>
                </div>
            </div>
            <button class="checkout-btn" onclick="checkout()">
                <i class="fas fa-check"></i> Finalizar Compra
            </button>
        </div>

        <!-- WhatsApp Float Button -->
        <a href="#" class="whatsapp-float" onclick="openWhatsApp(); return false;">
            <i class="fab fa-whatsapp"></i>
        </a>

        <script src="/static/app.js"></script>
    </body>
    </html>
  `)
})

app.get('/blog', (c) => {
  return c.html(`
    <!DOCTYPE html>
    <html lang="pt-BR">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Blog - AS PUBLIC</title>
        <link href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" rel="stylesheet">
        <link href="/static/styles.css" rel="stylesheet">
        <style>
          .blog-grid {
            max-width: 1200px;
            margin: 3rem auto;
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
            gap: 2rem;
            padding: 0 2rem;
          }
          .blog-card {
            background: white;
            border-radius: 15px;
            overflow: hidden;
            box-shadow: 0 5px 15px rgba(0,0,0,0.1);
            transition: transform 0.3s;
          }
          .blog-card:hover {
            transform: translateY(-5px);
          }
          .blog-image {
            width: 100%;
            height: 250px;
            object-fit: cover;
          }
          .blog-content {
            padding: 1.5rem;
          }
          .blog-title {
            font-size: 1.5rem;
            font-weight: bold;
            color: var(--primary-dark);
            margin-bottom: 1rem;
          }
          .blog-excerpt {
            color: #666;
            line-height: 1.6;
            margin-bottom: 1rem;
          }
          .blog-meta {
            color: #999;
            font-size: 0.9rem;
          }
        </style>
    </head>
    <body>
        <!-- Header -->
        <header class="header">
            <div class="header-content">
                <a href="/" class="logo">aspublic</a>
                <nav>
                    <ul class="nav-menu">
                        <li><a href="/">Home</a></li>
                        <li><a href="/loja">Loja</a></li>
                        <li><a href="/sobre">Sobre Nós</a></li>
                        <li><a href="/blog">Blog</a></li>
                        <li><a href="/contato">Contato</a></li>
                    </ul>
                </nav>
                <div class="header-icons">
                    <a href="#" class="header-icon" onclick="toggleCart(); return false;">
                        <i class="fas fa-shopping-cart"></i>
                        <span id="cart-badge" class="cart-badge" style="display: none;">0</span>
                    </a>
                    <a href="#" class="header-icon">
                        <i class="fas fa-user"></i>
                    </a>
                </div>
            </div>
        </header>

        <!-- Page Header -->
        <div style="background: var(--bg-gradient); padding: 3rem 2rem; text-align: center;">
            <h1 style="color: white; font-size: 3rem; margin-bottom: 1rem;">Nosso Blog</h1>
            <p style="color: var(--light-blue); font-size: 1.2rem;">Dicas, tendências e novidades do mundo da moda</p>
        </div>

        <!-- Blog Posts -->
        <div class="blog-grid" id="blog-container">
            <div class="blog-card">
                <img src="https://images.unsplash.com/photo-1558769132-cb1aea8f9db5?w=800" class="blog-image">
                <div class="blog-content">
                    <h3 class="blog-title">Tendências de Moda 2024</h3>
                    <p class="blog-excerpt">As cores vibrantes e designs modernos dominam a temporada</p>
                    <p class="blog-meta"><i class="fas fa-user"></i> Admin • <i class="fas fa-calendar"></i> Hoje</p>
                </div>
            </div>
            <div class="blog-card">
                <img src="https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=800" class="blog-image">
                <div class="blog-content">
                    <h3 class="blog-title">Como Escolher o Tênis Perfeito</h3>
                    <p class="blog-excerpt">Conforto e estilo andam juntos na escolha do calçado perfeito</p>
                    <p class="blog-meta"><i class="fas fa-user"></i> Admin • <i class="fas fa-calendar"></i> Hoje</p>
                </div>
            </div>
            <div class="blog-card">
                <img src="https://images.unsplash.com/photo-1582735689369-4fe89db7114c?w=800" class="blog-image">
                <div class="blog-content">
                    <h3 class="blog-title">Guia de Cuidados com Roupas</h3>
                    <p class="blog-excerpt">Dicas essenciais para manter suas peças sempre novas</p>
                    <p class="blog-meta"><i class="fas fa-user"></i> Admin • <i class="fas fa-calendar"></i> Hoje</p>
                </div>
            </div>
        </div>

        <!-- Footer -->
        <footer class="footer">
            <div class="footer-content">
                <div class="footer-logo-section">
                    <h2 class="logo">aspublic</h2>
                    <p class="footer-address">
                        Rua das Flores, 123<br>
                        Centro, São Paulo - SP<br>
                        CEP: 01234-567<br>
                        Tel: (11) 99999-9999
                    </p>
                </div>
                <div class="footer-menu-section">
                    <h3>Menu</h3>
                    <ul class="footer-menu">
                        <li><a href="/">Home</a></li>
                        <li><a href="/loja">Loja</a></li>
                        <li><a href="/sobre">Sobre Nós</a></li>
                        <li><a href="/blog">Blog</a></li>
                        <li><a href="/contato">Contato</a></li>
                    </ul>
                </div>
                <div class="footer-social">
                    <h3>Redes Sociais</h3>
                    <div class="social-icons">
                        <a href="https://facebook.com" target="_blank" class="social-icon">
                            <i class="fab fa-facebook"></i>
                        </a>
                        <a href="https://instagram.com" target="_blank" class="social-icon">
                            <i class="fab fa-instagram"></i>
                        </a>
                        <a href="https://linkedin.com" target="_blank" class="social-icon">
                            <i class="fab fa-linkedin"></i>
                        </a>
                    </div>
                </div>
            </div>
            <div class="footer-bottom">
                <p>&copy; 2024 AS PUBLIC. Todos os direitos reservados.</p>
            </div>
        </footer>

        <!-- Cart Sidebar -->
        <div id="cart-overlay" class="cart-overlay"></div>
        <div id="cart-sidebar" class="cart-sidebar">
            <div class="cart-header">
                <h2>Meu Carrinho</h2>
                <span class="close-cart" onclick="closeCart()">✕</span>
            </div>
            <div id="cart-items" class="cart-items"></div>
            <div class="cart-total">
                <div class="cart-total-row">
                    <span>Total:</span>
                    <span id="cart-total">R$ 0,00</span>
                </div>
            </div>
            <button class="checkout-btn" onclick="checkout()">
                <i class="fas fa-check"></i> Finalizar Compra
            </button>
        </div>

        <!-- WhatsApp Float Button -->
        <a href="#" class="whatsapp-float" onclick="openWhatsApp(); return false;">
            <i class="fab fa-whatsapp"></i>
        </a>

        <script src="/static/app.js"></script>
    </body>
    </html>
  `)
})

app.get('/contato', (c) => {
  return c.html(`
    <!DOCTYPE html>
    <html lang="pt-BR">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Contato - AS PUBLIC</title>
        <link href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" rel="stylesheet">
        <link href="/static/styles.css" rel="stylesheet">
        <style>
          .contact-form {
            max-width: 600px;
            margin: 3rem auto;
            padding: 2rem;
            background: white;
            border-radius: 15px;
            box-shadow: 0 5px 20px rgba(0,0,0,0.1);
          }
          .form-group {
            margin-bottom: 1.5rem;
          }
          .form-group label {
            display: block;
            margin-bottom: 0.5rem;
            font-weight: 600;
            color: var(--primary-dark);
          }
          .form-group input,
          .form-group textarea {
            width: 100%;
            padding: 1rem;
            border: 2px solid var(--light-blue);
            border-radius: 10px;
            font-size: 1rem;
            transition: border-color 0.3s;
          }
          .form-group input:focus,
          .form-group textarea:focus {
            outline: none;
            border-color: var(--primary-blue);
          }
          .form-group textarea {
            min-height: 150px;
            resize: vertical;
          }
          .submit-btn {
            width: 100%;
            background: var(--primary-blue);
            color: white;
            padding: 1rem;
            border: none;
            border-radius: 10px;
            font-size: 1.1rem;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.3s;
          }
          .submit-btn:hover {
            background: var(--primary-dark);
            transform: translateY(-2px);
          }
        </style>
    </head>
    <body>
        <!-- Header -->
        <header class="header">
            <div class="header-content">
                <a href="/" class="logo">aspublic</a>
                <nav>
                    <ul class="nav-menu">
                        <li><a href="/">Home</a></li>
                        <li><a href="/loja">Loja</a></li>
                        <li><a href="/sobre">Sobre Nós</a></li>
                        <li><a href="/blog">Blog</a></li>
                        <li><a href="/contato">Contato</a></li>
                    </ul>
                </nav>
                <div class="header-icons">
                    <a href="#" class="header-icon" onclick="toggleCart(); return false;">
                        <i class="fas fa-shopping-cart"></i>
                        <span id="cart-badge" class="cart-badge" style="display: none;">0</span>
                    </a>
                    <a href="#" class="header-icon">
                        <i class="fas fa-user"></i>
                    </a>
                </div>
            </div>
        </header>

        <!-- Page Header -->
        <div style="background: var(--bg-gradient); padding: 3rem 2rem; text-align: center;">
            <h1 style="color: white; font-size: 3rem; margin-bottom: 1rem;">Fale Conosco</h1>
            <p style="color: var(--light-blue); font-size: 1.2rem;">Estamos aqui para ajudar você</p>
        </div>

        <!-- Contact Form -->
        <section class="products-section" style="background: #f8f9fa;">
            <div class="contact-form">
                <h2 style="text-align: center; margin-bottom: 2rem; color: var(--primary-dark);">Envie sua Mensagem</h2>
                <form onsubmit="handleSubmit(event)">
                    <div class="form-group">
                        <label for="name">Nome Completo</label>
                        <input type="text" id="name" required>
                    </div>
                    <div class="form-group">
                        <label for="email">E-mail</label>
                        <input type="email" id="email" required>
                    </div>
                    <div class="form-group">
                        <label for="phone">Telefone</label>
                        <input type="tel" id="phone">
                    </div>
                    <div class="form-group">
                        <label for="message">Mensagem</label>
                        <textarea id="message" required></textarea>
                    </div>
                    <button type="submit" class="submit-btn">
                        <i class="fas fa-paper-plane"></i> Enviar Mensagem
                    </button>
                </form>
            </div>
        </section>

        <!-- Footer -->
        <footer class="footer">
            <div class="footer-content">
                <div class="footer-logo-section">
                    <h2 class="logo">aspublic</h2>
                    <p class="footer-address">
                        Rua das Flores, 123<br>
                        Centro, São Paulo - SP<br>
                        CEP: 01234-567<br>
                        Tel: (11) 99999-9999
                    </p>
                </div>
                <div class="footer-menu-section">
                    <h3>Menu</h3>
                    <ul class="footer-menu">
                        <li><a href="/">Home</a></li>
                        <li><a href="/loja">Loja</a></li>
                        <li><a href="/sobre">Sobre Nós</a></li>
                        <li><a href="/blog">Blog</a></li>
                        <li><a href="/contato">Contato</a></li>
                    </ul>
                </div>
                <div class="footer-social">
                    <h3>Redes Sociais</h3>
                    <div class="social-icons">
                        <a href="https://facebook.com" target="_blank" class="social-icon">
                            <i class="fab fa-facebook"></i>
                        </a>
                        <a href="https://instagram.com" target="_blank" class="social-icon">
                            <i class="fab fa-instagram"></i>
                        </a>
                        <a href="https://linkedin.com" target="_blank" class="social-icon">
                            <i class="fab fa-linkedin"></i>
                        </a>
                    </div>
                </div>
            </div>
            <div class="footer-bottom">
                <p>&copy; 2024 AS PUBLIC. Todos os direitos reservados.</p>
            </div>
        </footer>

        <!-- Cart Sidebar -->
        <div id="cart-overlay" class="cart-overlay"></div>
        <div id="cart-sidebar" class="cart-sidebar">
            <div class="cart-header">
                <h2>Meu Carrinho</h2>
                <span class="close-cart" onclick="closeCart()">✕</span>
            </div>
            <div id="cart-items" class="cart-items"></div>
            <div class="cart-total">
                <div class="cart-total-row">
                    <span>Total:</span>
                    <span id="cart-total">R$ 0,00</span>
                </div>
            </div>
            <button class="checkout-btn" onclick="checkout()">
                <i class="fas fa-check"></i> Finalizar Compra
            </button>
        </div>

        <!-- WhatsApp Float Button -->
        <a href="#" class="whatsapp-float" onclick="openWhatsApp(); return false;">
            <i class="fab fa-whatsapp"></i>
        </a>

        <script src="/static/app.js"></script>
        <script>
          function handleSubmit(e) {
            e.preventDefault();
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const phone = document.getElementById('phone').value;
            const message = document.getElementById('message').value;
            
            const whatsappMessage = \`Nome: \${name}\\nEmail: \${email}\\nTelefone: \${phone}\\n\\nMensagem:\\n\${message}\`;
            const whatsappUrl = \`https://wa.me/5511999999999?text=\${encodeURIComponent(whatsappMessage)}\`;
            
            window.open(whatsappUrl, '_blank');
            alert('Redirecionando para o WhatsApp...');
          }
        </script>
    </body>
    </html>
  `)
})

export default app
