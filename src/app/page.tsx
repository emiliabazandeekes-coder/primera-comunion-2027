
"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  Home as HomeIcon,
  Image as ImageIcon,
  Mail,
  ShoppingBag,
  X,
  Minus,
  Plus,
} from "lucide-react";

const shortcuts = [
  {
    icon: BookOpen,
    title: "Nuestro Programa",
    text: "Conoce la propuesta de catequesis.",
    href: "#programa",
    tone: "yellow",
  },
  {
    icon: ShoppingBag,
    title: "Tienda",
    text: "Adquiere el pack y otros materiales.",
    href: "#catalogo",
    tone: "peach",
  },
  {
    icon: CalendarDays,
    title: "Calendario",
    text: "Fechas importantes del camino.",
    href: "#calendario",
    tone: "yellow",
  },
  {
    icon: ImageIcon,
    title: "Galería",
    text: "Revive nuestras actividades.",
    href: "#galeria",
    tone: "peach",
  },
];

const poloSizes = ["XS", "S", "M", "L", "XL"];

type Product = {
  name: string;
  image: string;
  price: number;
  category?: string;
  sizes?: string[];
};

const accessories: Product[] = [
  {
    name: "Mochila de adolescentes",
    image: "/images/Burgundy%20Eucharist%20Drawstring%20BackpackTEENS.png",
    category: "Mochilas",
    price: 40,
  },
  {
    name: "Mochila infantil",
    image: "/images/Catequesis%20de%20Primera%20Comuni%C3%B3n%20BackpackKIDS.png",
    category: "Mochilas",
    price: 40,
  },
  {
    name: "Libro de Primera Comunión",
    image: "/images/Colorful%20First%20Communion%202027%20Book%20Cover%20KIDS.png",
    category: "Libros",
    price: 35,
  },
  {
    name: "Botella térmica",
    image: "/images/Communion%20Emblem%20Insulated%20Bottle.png",
    category: "Botellas",
    price: 30,
  },
  {
    name: "Cartuchera infantil",
    image: "/images/Cream%20Eucharist%20Emblem%20Pencil%20PouchKIDS.png",
    category: "Cartucheras",
    price: 25,
  },
  {
    name: "Cartuchera adolescente",
    image: "/images/Navy%20Canvas%20Chalice%20Pencil%20PouchTEENS.png",
    category: "Cartucheras",
    price: 25,
  },
];

const teenBoys: Product[] = [
  {
    name: "Polo azul bebé",
    image: "/images/Baby%20Blue%20Polo%20with%20Chalice%20EmblemTEENSV.png",
    price: 45,
    sizes: poloSizes,
  },
  {
    name: "Polo borgoña",
    image: "/images/Burgundy%20Polo%20with%20Chalice%20EmblemTEENSV.png",
    price: 45,
    sizes: poloSizes,
  },
  {
    name: "Polo bordado",
    image: "/images/Embroidered%20Chalice%20Emblem%20PoloTEENSV.png",
    price: 45,
    sizes: poloSizes,
  },
  {
    name: "Polo verde salvia",
    image: "/images/Sage%20Green%20Polo%20with%20Embroidered%20Chalice%20Emblem%20TEENSV.png",
    price: 45,
    sizes: poloSizes,
  },
];

const teenGirls: Product[] = [
  {
    name: "Polo rosa",
    image: "/images/Blush%20Pink%20Embroidered%20Emblem%20PoloTEENM.png",
    price: 45,
    sizes: poloSizes,
  },
  {
    name: "Polo borgoña",
    image: "/images/Burgundy%20Youth%20Polo%20with%20Eucharistic%20EmblemTEENM.png",
    price: 45,
    sizes: poloSizes,
  },
  {
    name: "Polo azul marino",
    image: "/images/Navy%20Polo%20with%20Chalice%20Emblem%20TEENM.png",
    price: 45,
    sizes: poloSizes,
  },
  {
    name: "Polo verde salvia",
    image: "/images/Sage%20Green%20Eucharist%20Polo%20ShirtTEENM.png",
    price: 45,
    sizes: poloSizes,
  },
];

const kidsBoys: Product[] = [
  {
    name: "Polo azul bebé",
    image: "/images/Baby%20Blue%20Chalice%20Emblem%20PoloKIDSV.png",
    price: 45,
    sizes: poloSizes,
  },
  {
    name: "Polo borgoña",
    image: "/images/Burgundy%20Polo%20with%20Colorful%20Emblem%20KIDSV.png",
    price: 45,
    sizes: poloSizes,
  },
  {
    name: "Polo bordado",
    image: "/images/Embroidered%20Communion%20Polo%20Shirt%20KIDSV.png",
    price: 45,
    sizes: poloSizes,
  },
  {
    name: "Polo verde salvia",
    image: "/images/Sage%20Green%20Communion%20Polo%20ShirtKIDSV.png",
    price: 45,
    sizes: poloSizes,
  },
];

const kidsGirls: Product[] = [
  {
    name: "Polo marrón chocolate",
    image: "/images/Chocolate%20Brown%20Girls%E2%80%99%20Embroidered%20Polo%20Shirt%20KIDSM.png",
    price: 45,
    sizes: poloSizes,
  },
  {
    name: "Polo rosa empolvado",
    image: "/images/Dusty%20Pink%20Girls%E2%80%99%20Polo%20Shirt%20with%20EmblemKIDSM.png",
    price: 45,
    sizes: poloSizes,
  },
  {
    name: "Polo lavanda",
    image: "/images/Lavender%20Girls%E2%80%99%20Polo%20with%20Chalice%20EmblemKIDSM.png",
    price: 45,
    sizes: poloSizes,
  },
  {
    name: "Polo terracota",
    image: "/images/Terracotta%20Girls%E2%80%99%20Polo%20with%20Eucharistic%20EmblemKIDSM.png",
    price: 45,
    sizes: poloSizes,
  },
];

function ProductGrid({
  products,
  onOrder,
}: {
  products: Product[];
  onOrder: (product: Product) => void;
}) {
  return (
    <div className="product-grid">
      {products.map((product) => (
        <article className="product-card" key={product.name}>
          <div className="product-image">
            <img src={product.image} alt={product.name} loading="lazy" />
          </div>

          <div className="product-info">
            {product.category && (
              <span className="product-category">{product.category}</span>
            )}

            <h3>{product.name}</h3>

            <p className="product-price">
              S/ {product.price.toFixed(2)}
            </p>

            {product.sizes && (
              <div className="product-sizes">
                <span className="sizes-label">Tallas disponibles</span>
                <div className="sizes-list">
                  {product.sizes.map((size) => (
                    <span className="size-chip" key={size}>
                      {size}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <button
              type="button"
              className="product-order-button"
              onClick={() => onOrder(product)}
            >
              Consultar y pedir
              <ArrowRight size={17} />
            </button>
          </div>
        </article>
      ))}
    </div>
  );
}

export default function HomePage() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedSize, setSelectedSize] = useState("");
  const [quantity, setQuantity] = useState(1);

  const [parentName, setParentName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [childName, setChildName] = useState("");
  const [notes, setNotes] = useState("");

  function openOrder(product: Product) {
    setSelectedProduct(product);
    setSelectedSize("");
    setQuantity(1);
    setParentName("");
    setPhone("");
    setEmail("");
    setChildName("");
    setNotes("");
  }

  function closeOrder() {
    setSelectedProduct(null);
  }

  return (
    <main>
      {/* NAVEGACIÓN */}
      <header className="topbar">
        <div className="topbar-inner">
          <Link className="brand" href="/" aria-label="Primera Comunión 2027">
            <img
              src="/images/Primera%20Comuni%C3%B3n%202027%20Badge.png"
              alt="Primera Comunión 2027"
            />
          </Link>

          <nav className="navlinks" aria-label="Navegación principal">
            <a className="active" href="#inicio">
              <HomeIcon size={20} />
              Inicio
            </a>
            <a href="#programa">
              <BookOpen size={21} />
              Nuestro Programa
            </a>
            <a href="#catalogo">
              <ShoppingBag size={21} />
              Tienda
            </a>
            <a href="#calendario">
              <CalendarDays size={21} />
              Calendario
            </a>
            <a href="#galeria">
              <ImageIcon size={21} />
              Galería
            </a>
            <a href="#contacto">
              <Mail size={21} />
              Contacto
            </a>
          </nav>

          <Link className="account-link" href="/login">
            Mi cuenta
          </Link>
        </div>
      </header>

      {/* PORTADA PRINCIPAL */}
      <section className="hero" id="inicio">
        <img
          className="hero-background"
          src="/images/Abstract%20Orange%20Gradient%20Waves.png"
          alt=""
          aria-hidden="true"
        />

        <div className="hero-inner">
          <div className="hero-copy">
            <img
              className="hero-title-image"
              src="/images/Primera%20Comuni%C3%B3n%202027%20Badge%20(1).png"
              alt="Primera Comunión 2027"
            />

            <div className="hero-actions">
              <a className="hero-button" href="#programa">
                Conoce el programa
                <ArrowRight size={18} />
              </a>
              <a className="hero-text-link" href="#catalogo">
                Ver materiales
              </a>
            </div>
          </div>

          <div className="hero-jesus">
            <img
              src="/images/Jesus%20with%20Eucharist%20and%20Communion%20Symbols.png"
              alt="Jesús con el pan y el cáliz de la Eucaristía"
            />
          </div>

          <div className="hero-message">
            <img
              src="/images/Un%20Encuentro%20Con%20Jes%C3%BAs.png"
              alt="Un encuentro con Jesús que quedará en el corazón"
            />
          </div>

          <img
            className="hero-cloud cloud-one"
            src="/images/Creamy%20Cartoon%20Cloud%20Sticker.png"
            alt=""
            aria-hidden="true"
          />
          <img
            className="hero-cloud cloud-two"
            src="/images/Creamy%20Cartoon%20Cloud%20Sticker.png"
            alt=""
            aria-hidden="true"
          />
        </div>

        <img
          className="wave"
          src="/images/Cream%20Wavy%20Decorative%20Banner.png"
          alt=""
          aria-hidden="true"
        />
      </section>

      {/* ACCESOS RÁPIDOS */}
      <section className="shortcut-grid" aria-label="Accesos rápidos">
        {shortcuts.map(({ icon: Icon, title, text, href, tone }) => (
          <a className={`shortcut ${tone}`} href={href} key={title}>
            <Icon className="shortcut-icon" strokeWidth={1.8} />
            <div className="shortcut-copy">
              <h2>{title}</h2>
              <p>{text}</p>
            </div>
            <span className="shortcut-arrow">
              <ArrowRight size={19} />
            </span>
          </a>
        ))}
      </section>

      {/* PROGRAMA */}
      <section className="program-section" id="programa">
        <div className="section-heading">
          <span className="eyebrow">Caminamos juntos</span>
          <h2>Un año para conocer y amar a Jesús</h2>
          <p>
            La catequesis de Primera Comunión 2027 acompaña
            a los niños y sus familias en la preparación para
            recibir a Jesús en la Eucaristía.
          </p>
        </div>

        <div className="program-points">
          <span>✦ Encuentros de formación y oración</span>
          <span>✦ Aprendizaje de la Biblia y los sacramentos</span>
          <span>✦ Actividades para vivir la fe en familia</span>
        </div>

        <img
          className="decorative-banner"
          src="/images/Cream%20Wavy%20Decorative%20Banner.png"
          alt=""
          aria-hidden="true"
        />
      </section>

      {/* PACK OFICIAL */}
      <section className="pack-section">
        <div className="pack-art">
          <img
            src="/images/Catequesis%20de%20Primera%20Comuni%C3%B3n%202027%20Set.png"
            alt="Pack de materiales de Primera Comunión 2027"
          />
        </div>

        <div className="pack-copy">
          <span className="pack-ribbon">Pack Oficial</span>
          <h2>Primera Comunión 2027</h2>
          <p>
            Todo lo que necesitas para vivir esta hermosa
            experiencia de fe.
          </p>
          <a className="pack-button" href="#catalogo">
            Ver pack completo
            <ArrowRight size={20} />
          </a>
        </div>
      </section>

      {/* CATÁLOGO */}
      <section className="catalog-section" id="catalogo">
        <div className="section-heading">
          <span className="eyebrow">Tienda oficial</span>
          <h2>Encuentra tus materiales</h2>
          <p>
            Descubre los polos y accesorios de Primera Comunión 2027.
            Elige los productos que acompañarán este camino de fe.
          </p>
        </div>

        <section className="catalog-category">
          <div className="catalog-heading">
            <span className="eyebrow">Para todos</span>
            <h2>Mochilas y accesorios</h2>
          </div>
          <ProductGrid products={accessories} onOrder={openOrder} />
        </section>

        <section className="catalog-category">
          <div className="catalog-heading">
            <span className="eyebrow">Adolescentes</span>
            <h2>Polos para varones</h2>
          </div>
          <ProductGrid products={teenBoys} onOrder={openOrder} />
        </section>

        <section className="catalog-category">
          <div className="catalog-heading">
            <span className="eyebrow">Adolescentes</span>
            <h2>Polos para mujeres</h2>
          </div>
          <ProductGrid products={teenGirls} onOrder={openOrder} />
        </section>

        <section className="catalog-category">
          <div className="catalog-heading">
            <span className="eyebrow">Niños</span>
            <h2>Polos para varones</h2>
          </div>
          <ProductGrid products={kidsBoys} onOrder={openOrder} />
        </section>

        <section className="catalog-category">
          <div className="catalog-heading">
            <span className="eyebrow">Niñas</span>
            <h2>Polos para mujeres</h2>
          </div>
          <ProductGrid products={kidsGirls} onOrder={openOrder} />
        </section>
      </section>

      {/* CALENDARIO Y GALERÍA */}
      <section className="lower-sections">
        <div id="calendario">
          <span className="eyebrow">Organiza tu camino</span>
          <h2>Calendario de catequesis</h2>
          <p>
            Consulta las fechas y actividades importantes
            de nuestro camino de preparación.
          </p>
          <div className="event-row">
            <b>Marzo 2027</b>
            <span>Inicio de catequesis</span>
          </div>
          <div className="event-row">
            <b>Octubre 2027</b>
            <span>Jornada familiar</span>
          </div>
          <div className="event-row">
            <b>Noviembre 2027</b>
            <span>Preparación final</span>
          </div>
        </div>

        <div id="galeria">
          <span className="eyebrow">Nuestros recuerdos</span>
          <h2>Galería de actividades</h2>
          <p>
            Muy pronto compartiremos fotografías y momentos
            de nuestra preparación.
          </p>
          <div className="gallery-placeholder">
            ✦ Un camino de fe, amistad y alegría ✦
          </div>
        </div>
      </section>

      {/* CONTACTO */}
      <section className="contact-section" id="contacto">
        <span className="eyebrow">Estamos para acompañarte</span>
        <h2>¿Tienes alguna consulta?</h2>
        <p>
          Escríbenos para recibir información sobre el programa,
          los materiales y el pack de Primera Comunión 2027.
        </p>
        <Link href="/login" className="pack-button">
          Acceder al portal familiar
          <ArrowRight size={20} />
        </Link>
      </section>

      {/* PIE DE PÁGINA */}
      <footer className="footer">
        ✦ Primera Comunión 2027 ✦
        <br />
        Un encuentro con Jesús que quedará en el corazón.
      </footer>

      {/* FORMULARIO DE PEDIDO */}
      {selectedProduct && (
        <div className="order-overlay" onClick={closeOrder}>
          <section
            className="order-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="order-title"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="order-close"
              onClick={closeOrder}
              aria-label="Cerrar formulario"
            >
              <X size={22} />
            </button>

            <span className="eyebrow">Tienda oficial</span>
            <h2 id="order-title">Solicitar producto</h2>
            <p className="order-intro">
              Completa tus datos. Nuestro equipo se comunicará contigo
              para confirmar tu pedido.
            </p>

            <div className="order-product">
              <img src={selectedProduct.image} alt={selectedProduct.name} />
              <div>
                <strong>{selectedProduct.name}</strong>
                <span>S/ {selectedProduct.price.toFixed(2)}</span>
              </div>
            </div>

            <form
              className="order-form"
              onSubmit={(event) => {
                event.preventDefault();
              }}
            >
              {selectedProduct.sizes && (
                <fieldset className="order-fieldset">
                  <legend>Selecciona una talla</legend>
                  <div className="order-size-options">
                    {selectedProduct.sizes.map((size) => (
                      <button
                        type="button"
                        key={size}
                        className={`order-size-button ${
                          selectedSize === size ? "selected" : ""
                        }`}
                        onClick={() => setSelectedSize(size)}
                        aria-pressed={selectedSize === size}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </fieldset>
              )}

              <label>
                Cantidad
                <div className="quantity-control">
                  <button
                    type="button"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    aria-label="Reducir cantidad"
                  >
                    <Minus size={16} />
                  </button>
                  <span>{quantity}</span>
                  <button
                    type="button"
                    onClick={() => setQuantity(quantity + 1)}
                    aria-label="Aumentar cantidad"
                  >
                    <Plus size={16} />
                  </button>
                </div>
              </label>

              <label>
                Nombre completo del apoderado
                <input
                  required
                  value={parentName}
                  onChange={(event) => setParentName(event.target.value)}
                  placeholder="Escribe tu nombre completo"
                />
              </label>

              <label>
                Número de celular
                <input
                  required
                  type="tel"
                  value={phone}
                  onChange={(event) => setPhone(event.target.value)}
                  placeholder="Ej. 999 999 999"
                />
              </label>

              <label>
                Correo electrónico
                <input
                  required
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="tucorreo@ejemplo.com"
                />
              </label>

              <label>
                Nombre del niño o adolescente
                <input
                  required
                  value={childName}
                  onChange={(event) => setChildName(event.target.value)}
                  placeholder="Nombre del participante"
                />
              </label>

              <label>
                Observaciones (opcional)
                <textarea
                  value={notes}
                  onChange={(event) => setNotes(event.target.value)}
                  placeholder="¿Deseas indicarnos algo más?"
                  rows={3}
                />
              </label>

              <div className="order-total">
                <span>Total referencial</span>
                <strong>
                  S/ {(selectedProduct.price * quantity).toFixed(2)}
                </strong>
              </div>

              <button
                type="submit"
                className="order-submit-button"
                disabled={Boolean(selectedProduct.sizes && !selectedSize)}
              >
                Continuar con mi pedido
                <ArrowRight size={18} />
              </button>

              <p className="order-note">
                Tu solicitud quedará pendiente de confirmación.
                Nuestro equipo se comunicará contigo.
              </p>
            </form>
          </section>
        </div>
      )}
    </main>
  );
}
