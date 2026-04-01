// Array de productos
    const productos = [
      {
        id: 1,
        nombre: "NVIDIA GeForce RTX 4080",
        precio: 999999,
        categoria: "GPU",
        imagen: "https://www.nvidia.com/content/dam/en-zz/Solutions/geforce/ada/rtx-4080/geforce-ada-4080-og-1200x630.jpg"
      },
      {
        id: 2,
        nombre: "AMD Radeon RX 7900 XT",
        precio: 899999,
        categoria: "GPU",
        imagen: "https://external-preview.redd.it/amd-radeon-rx-7900-xt-is-now-available-for-659-v0-TMUvveueUuUyWUVjc7fj3X1o3DFk5iOmdZEAsep6HaU.jpg?auto=webp&s=65026e796bd94e4f323f2ff3ba1a78217371568d"
      },
      {
        id: 3,
        nombre: "Intel Core i9-13900K",
        precio: 579999,
        categoria: "CPU",
        imagen: "https://www.drako.it/drako_catalog/imagemagic.php?img=ntHTyNDiYWBjbpGnlZzOY5dfn9TZ&w=500&h=500"
      },
      {
        id: 4,
        nombre: "AMD Ryzen 9 7950X",
        precio: 549999,
        categoria: "CPU",
        imagen: "https://katech.com.ar/wp-content/uploads/7900-jpg.webp"
      },
      {
        id: 5,
        nombre: "Corsair Vengeance RGB Pro 32GB",
        precio: 129999,
        categoria: "RAM",
        imagen: "https://assets.corsair.com/image/upload/c_pad,q_85,h_1100,w_1100,f_auto/products/Memory/CMW32GX4M2D3600C18/Gallery/Vengeance_RGB_Pro_01.webp"
      },
      {
        id: 6,
        nombre: "Kingston FURY Beast 64GB",
        precio: 199999,
        categoria: "RAM",
        imagen: "https://http2.mlstatic.com/D_NQ_NP_858841-MLA99888447873_112025-O.webp"
      },
      {
        id: 7,
        nombre: "Samsung 980 PRO SSD 2TB",
        precio: 159999,
        categoria: "Almacenamiento",
        imagen: "https://http2.mlstatic.com/D_NQ_NP_761299-MLA99514353855_112025-O.webp"
      },
      {
        id: 8,
        nombre: "WD Black SN850X 4TB",
        precio: 199999,
        categoria: "Almacenamiento",
        imagen: "https://dinobyte.ar/wp-content/uploads/Disco-Solido-Nvme-Western-Digital-Black-SN850X-2TB-Gen4.jpg"
      },
      {
        id: 9,
        nombre: "NZXT H7 Flow RGB",
        precio: 89999,
        categoria: "Gabinetes",
        imagen: "https://http2.mlstatic.com/D_NQ_NP_826995-MLA94004352803_102025-O.webp"
      },
      {
        id: 10,
        nombre: "Corsair 5000D Airflow",
        precio: 119999,
        categoria: "Gabinetes",
        imagen: "https://assets.corsair.com/image/upload/c_scale%2Cq_auto/products/Cases/base-5000d-airflow/Gallery/5000D_AF_BLACK_001.webp"
      },
      {
        id: 11,
        nombre: "EVGA SuperNOVA 1000 G6",
        precio: 129999,
        categoria: "Fuentes",
        imagen: "https://http2.mlstatic.com/D_NQ_NP_634780-CBT86046510836_062025-O.webp"
      },
      {
        id: 12,
        nombre: "Corsair RM850x",
        precio: 89999,
        categoria: "Fuentes",
        imagen: "https://http2.mlstatic.com/D_NQ_NP_860080-CBT78396367728_082024-O.webp"
      },
      {
        id: 13,
        nombre: "Logitech G Pro X Superlight",
        precio: 59999,
        categoria: "Periféricos",
        imagen: "https://fullh4rd.com.ar/img/productos/14/mouse-logitech-g-pro-x-superlight-white-910005941-0.jpg"
      },
      {
        id: 14,
        nombre: "Razer BlackWidow V3 Pro",
        precio: 109999,
        categoria: "Periféricos",
        imagen: "https://www.invidcomputers.com/images/0000000000415051216210415051.png"
      },
      {
        id: 15,
        nombre: "Corsair Virtuoso RGB Wireless",
        precio: 119999,
        categoria: "Periféricos",
        imagen: "https://gorilagames.com/img/Public/1019/9548-producto-corsair-auricular-virtuoso-wireless-rgb-hifi-gaming-carbon-gorila-g.jpg"
      }
    ];
    
    // DOM Elements
    const productsGrid = document.getElementById('products-grid');
    const filterBtns = document.querySelectorAll('.filter-btn');
    const cartBtn = document.getElementById('cart-btn');
    const closeCartBtn = document.getElementById('close-cart');
    const cartOverlay = document.getElementById('cart-overlay');
    const cartContainer = document.getElementById('cart-container');
    const cartItems = document.getElementById('cart-items');
    const cartCount = document.querySelector('.cart-count');
    const totalPrice = document.querySelector('.total-price');
    const hamburgerBtn = document.getElementById('hamburger');
    const navLinks = document.querySelector('.nav-links');
    const contactForm = document.getElementById('contact-form');
    
    // Carrito
    let carrito = JSON.parse(localStorage.getItem('carrito')) || [];
    
    // Funciones
    
    // Cargar productos
    function renderProducts(productos) {
      productsGrid.innerHTML = '';
      
      productos.forEach(producto => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        
        productCard.innerHTML = `
          <div class="product-img">
            <img src="${producto.imagen}" alt="${producto.nombre}">
            <div class="product-category">${producto.categoria}</div>
          </div>
          <div class="product-info">
            <h3 class="product-name">${producto.nombre}</h3>
            <div class="product-price">$${formatPrice(producto.precio)}</div>
            <button class="add-to-cart" data-id="${producto.id}">
              <i class="fas fa-shopping-cart"></i> Agregar al carrito
            </button>
          </div>
        `;
        
        productsGrid.appendChild(productCard);
      });
      
      // Agregar event listeners a los botones de agregar al carrito
      document.querySelectorAll('.add-to-cart').forEach(button => {
        button.addEventListener('click', addToCart);
      });
    }
    
    // Formatear precio
    function formatPrice(price) {
      return new Intl.NumberFormat('es-AR').format(price);
    }
    
    // Filtrar productos
    function filterProducts(category) {
      if (category === 'todos') {
        renderProducts(productos);
      } else {
        const filteredProducts = productos.filter(producto => producto.categoria === category);
        renderProducts(filteredProducts);
      }
    }
    
    // Agregar al carrito
    function addToCart(e) {
      const productId = parseInt(e.currentTarget.dataset.id);
      const producto = productos.find(p => p.id === productId);
      
      // Verificar si el producto ya está en el carrito
      const existingItemIndex = carrito.findIndex(item => item.id === productId);
      
      if (existingItemIndex !== -1) {
        carrito[existingItemIndex].cantidad++;
      } else {
        carrito.push({
          id: producto.id,
          nombre: producto.nombre,
          precio: producto.precio,
          imagen: producto.imagen,
          cantidad: 1
        });
      }
      
      // Guardar en localStorage
      localStorage.setItem('carrito', JSON.stringify(carrito));
      
      // Actualizar interfaz
      updateCart();
      
      // Mostrar notificación
      showNotification(producto.nombre + ' agregado al carrito');
    }
    
    // Mostrar notificación
    function showNotification(message) {
      const notification = document.createElement('div');
      notification.className = 'notification';
      notification.innerHTML = `
        <i class="fas fa-check-circle"></i>
        <p>${message}</p>
      `;
      
      document.body.appendChild(notification);
      
      setTimeout(() => {
        notification.classList.add('show');
      }, 100);
      
      setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
          document.body.removeChild(notification);
        }, 300);
      }, 2000);
    }
    
    // Actualizar carrito
    function updateCart() {
      // Actualizar contador
      cartCount.textContent = carrito.reduce((total, item) => total + item.cantidad, 0);
      
      // Actualizar contenido del carrito
      if (carrito.length === 0) {
        cartItems.innerHTML = `
          <div class="cart-empty">
            <i class="fas fa-shopping-cart"></i>
            <p>Tu carrito está vacío</p>
          </div>
        `;
        totalPrice.textContent = '$0';
      } else {
        // Generar HTML de items
        let html = '';
        
        carrito.forEach(item => {
          html += `
            <div class="cart-item">
              <div class="cart-item-img">
                <img src="${item.imagen}" alt="${item.nombre}">
              </div>
              <div class="cart-item-info">
                <h4 class="cart-item-name">${item.nombre}</h4>
                <p class="cart-item-price">$${formatPrice(item.precio)} x ${item.cantidad}</p>
              </div>
              <button class="remove-item" data-id="${item.id}">
                <i class="fas fa-trash"></i>
              </button>
            </div>
          `;
        });
        
        cartItems.innerHTML = html;
        
        // Agregar event listeners a los botones de eliminar
        document.querySelectorAll('.remove-item').forEach(button => {
          button.addEventListener('click', removeFromCart);
        });
        
        // Actualizar precio total
        const total = carrito.reduce((total, item) => total + (item.precio * item.cantidad), 0);
        totalPrice.textContent = '$' + formatPrice(total);
      }
    }
    
    // Eliminar del carrito
    function removeFromCart(e) {
      const productId = parseInt(e.currentTarget.dataset.id);
      
      // Filtrar el carrito
      carrito = carrito.filter(item => item.id !== productId);
      
      // Guardar en localStorage
      localStorage.setItem('carrito', JSON.stringify(carrito));
      
      // Actualizar interfaz
      updateCart();
    }
    
    // Validar formulario
    function validateForm(e) {
      e.preventDefault();
      
      let isValid = true;
      const nameInput = document.getElementById('name');
      const emailInput = document.getElementById('email');
      const messageInput = document.getElementById('message');
      const nameError = document.getElementById('name-error');
      const emailError = document.getElementById('email-error');
      const messageError = document.getElementById('message-error');
      const formSuccess = document.getElementById('form-success');
      
      // Validar nombre
      if (nameInput.value.trim() === '') {
        nameError.style.display = 'block';
        isValid = false;
      } else {
        nameError.style.display = 'none';
      }
      
      // Validar email
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(emailInput.value)) {
        emailError.style.display = 'block';
        isValid = false;
      } else {
        emailError.style.display = 'none';
      }
      
      // Validar mensaje
      if (messageInput.value.trim() === '') {
        messageError.style.display = 'block';
        isValid = false;
      } else {
        messageError.style.display = 'none';
      }
      
      // Si todo es válido, mostrar mensaje de éxito
      if (isValid) {
        formSuccess.style.display = 'block';
        contactForm.reset();
        
        setTimeout(() => {
          formSuccess.style.display = 'none';
        }, 5000);
      }
    }
    
    // Inicializar la aplicación
    function init() {
      // Cargar productos
      renderProducts(productos);
      
      // Actualizar carrito
      updateCart();
      
      // Event listeners para filtros
      filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
          // Quitar clase active de todos los botones
          filterBtns.forEach(b => b.classList.remove('active'));
          
          // Agregar clase active al botón clickeado
          btn.classList.add('active');
          
          // Filtrar productos
          filterProducts(btn.dataset.category);
        });
      });
      
      // Event listeners para carrito
      cartBtn.addEventListener('click', () => {
        cartOverlay.classList.add('active');
        cartContainer.classList.add('active');
      });
      
      closeCartBtn.addEventListener('click', () => {
        cartOverlay.classList.remove('active');
        cartContainer.classList.remove('active');
      });
      
      cartOverlay.addEventListener('click', () => {
        cartOverlay.classList.remove('active');
        cartContainer.classList.remove('active');
      });
      
      // Event listener para menú hamburguesa
      hamburgerBtn.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        hamburgerBtn.innerHTML = navLinks.classList.contains('active') 
          ? '<i class="fas fa-times"></i>' 
          : '<i class="fas fa-bars"></i>';
      });
      
      // Event listener para scroll (ocultar menú móvil)
      window.addEventListener('scroll', () => {
        if (navLinks.classList.contains('active')) {
          navLinks.classList.remove('active');
          hamburgerBtn.innerHTML = '<i class="fas fa-bars"></i>';
        }
      });
      
      // Event listener para formulario
      contactForm.addEventListener('submit', validateForm);
      
      // Event listener para checkout
      document.querySelector('.checkout-btn').addEventListener('click', () => {
        alert('¡Gracias por tu compra! En un entorno real, aquí te llevaríamos al proceso de pago.');
        carrito = [];
        localStorage.setItem('carrito', JSON.stringify(carrito));
        updateCart();
        cartOverlay.classList.remove('active');
        cartContainer.classList.remove('active');
      });
      
      // Efecto smooth scroll para los enlaces de navegación
      document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
          e.preventDefault();
          
          // Cerrar el menú móvil si está abierto
          if (navLinks.classList.contains('active')) {
            navLinks.classList.remove('active');
            hamburgerBtn.innerHTML = '<i class="fas fa-bars"></i>';
          }
          
          document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
          });
        });
      });
    }
    
    // Estilos adicionales para la notificación
    const style = document.createElement('style');
    style.textContent = `
      .notification {
        position: fixed;
        bottom: -100px;
        left: 50%;
        transform: translateX(-50%);
        background: var(--dark-light);
        border-left: 4px solid var(--primary);
        color: var(--light);
        padding: 15px 20px;
        display: flex;
        align-items: center;
        gap: 10px;
        border-radius: 5px;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
        z-index: 9999;
        transition: bottom 0.3s ease;
      }
      
      .notification.show {
        bottom: 30px;
      }
      
      .notification i {
        color: var(--primary);
        font-size: 1.2rem;
      }
    `;
    document.head.appendChild(style);
    
    // Iniciar la aplicación cuando se cargue la página
    document.addEventListener('DOMContentLoaded', init);