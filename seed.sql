-- Inserir produtos de exemplo (seguindo o design da imagem)
INSERT OR IGNORE INTO products (id, name, description, price, discount_price, image_url, badge, badge_color, category, is_featured, stock) VALUES 
  (1, 'Camiseta Azul Premium', 'Camiseta de algodão premium com design exclusivo', 20.00, NULL, 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400', 'Save 30%', '#FEBF34', 'Roupas', 1, 50),
  (2, 'Camiseta Estampada', 'Camiseta com estampa moderna e confortável', 2600, 1500, 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=400', 'New', '#394BFE', 'Roupas', 1, 30),
  (3, 'Tênis Esportivo Dual', 'Tênis moderno com design bicolor exclusivo', 2440, NULL, 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400', 'Save', '#DCE1F8', 'Calçados', 1, 20),
  (4, 'Camiseta Básica Azul', 'Camiseta básica de alta qualidade', 5440, NULL, 'https://images.unsplash.com/photo-1622445275463-afa2ab738c34?w=400', 'New', '#394BFE', 'Roupas', 1, 40),
  (5, 'Jaqueta Jeans Premium', 'Jaqueta jeans moderna com acabamento premium', 15900, 12900, 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400', 'Save 20%', '#FEBF34', 'Roupas', 0, 15),
  (6, 'Tênis Running Pro', 'Tênis profissional para corrida e treinos', 8900, NULL, 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=400', 'Best Seller', '#392684', 'Calçados', 0, 25),
  (7, 'Camisa Social Slim', 'Camisa social de corte moderno', 7500, 5900, 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=400', 'Save', '#DCE1F8', 'Roupas', 0, 35),
  (8, 'Moletom Premium', 'Moletom com capuz e design exclusivo', 12900, NULL, 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400', 'New', '#394BFE', 'Roupas', 0, 20);

-- Inserir posts do blog
INSERT OR IGNORE INTO blog_posts (id, title, slug, content, excerpt, image_url, author) VALUES 
  (1, 'Tendências de Moda 2024', 'tendencias-moda-2024', 'Descubra as principais tendências de moda para este ano...', 'As cores vibrantes e designs modernos dominam a temporada', 'https://images.unsplash.com/photo-1558769132-cb1aea8f9db5?w=800', 'Admin'),
  (2, 'Como Escolher o Tênis Perfeito', 'como-escolher-tenis-perfeito', 'Guia completo para escolher o tênis ideal para cada ocasião...', 'Conforto e estilo andam juntos na escolha do calçado perfeito', 'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=800', 'Admin'),
  (3, 'Guia de Cuidados com Roupas', 'guia-cuidados-roupas', 'Aprenda a cuidar das suas roupas para durarem mais tempo...', 'Dicas essenciais para manter suas peças sempre novas', 'https://images.unsplash.com/photo-1582735689369-4fe89db7114c?w=800', 'Admin');
