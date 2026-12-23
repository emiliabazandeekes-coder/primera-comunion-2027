
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ShoppingBag,
} from "lucide-react";

type Product = {
  name: string;
  image: string;
  category: string;
  price: number;
  sizes?: string[];
};

const poloSizes = ["XS", "S", "M", "L", "XL"];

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
    category: "Adolescentes · Varones",
    price: 45,
    sizes: poloSizes,
  },
  {
    name: "Polo borgoña",
    image: "/images/Burgundy%20Polo%20with%20Chalice%20EmblemTEENSV.png",
    category: "Adolescentes · Varones",
    price: 45,
    sizes: poloSizes,
  },
  {
    name: "Polo bordado",
    image: "/images/Embroidered%20Chalice%20Emblem%20PoloTEENSV.png",
    category: "Adolescentes · Varones",
    price: 45,
    sizes: poloSizes,
  },
  {
    name: "Polo verde salvia",
    image: "/images/Sage%20Green%20Polo%20with%20Embroidered%20Chalice%20Emblem%20TEENSV.png",
    category: "Adolescentes · Varones",
    price: 45,
    sizes: poloSizes,
  },
];

const teenGirls: Product[] = [
  {
    name: "Polo rosa",
    image: "/images/Blush%20Pink%20Embroidered%20Emblem%20PoloTEENM.png",
    category: "Adolescentes · Mujeres",
    price: 45,
    sizes: poloSizes,
  },
  {
    name: "Polo borgoña",
    image: "/images/Burgundy%20Youth%20Polo%20with%20Eucharistic%20EmblemTEENM.png",
    category: "Adolescentes · Mujeres",
    price: 45,
    sizes: poloSizes,
  },
  {
    name: "Polo azul marino",
    image: "/images/Navy%20Polo%20with%20Chalice%20Emblem%20TEENM.png",
    category: "Adolescentes · Mujeres",
    price: 45,
    sizes: poloSizes,
  },
  {
    name: "Polo verde salvia",
    image: "/images/Sage%20Green%20Eucharist%20Polo%20ShirtTEENM.png",
    category: "Adolescentes · Mujeres",
    price: 45,
    sizes: poloSizes,
  },
];

const kidsBoys: Product[] = [
  {
    name: "Polo azul bebé",
    image: "/images/Baby%20Blue%20Chalice%20Emblem%20PoloKIDSV.png",
    category: "Niños · Varones",
    price: 45,
    sizes: poloSizes,
  },
  {
    name: "Polo borgoña",
    image: "/images/Burgundy%20Polo%20with%20Colorful%20Emblem%20KIDSV.png",
    category: "Niños · Varones",
    price: 45,
    sizes: poloSizes,
  },
  {
    name: "Polo bordado",
    image: "/images/Embroidered%20Communion%20Polo%20Shirt%20KIDSV.png",
    category: "Niños · Varones",
    price: 45,
    sizes: poloSizes,
  },
  {
    name: "Polo verde salvia",
    image: "/images/Sage%20Green%20Communion%20Polo%20ShirtKIDSV.png",
    category: "Niños · Varones",
    price: 45,
    sizes: poloSizes,
  },
];

const kidsGirls: Product[] = [
  {
    name: "Polo marrón chocolate",
    image: "/images/Chocolate%20Brown%20Girls%E2%80%99%20Embroidered%20Polo%20Shirt%20KIDSM.png",
    category: "Niñas · Mujeres",
    price: 45,
    sizes: poloSizes,
  },
  {
    name: "Polo rosa empolvado",
    image: "/images/Dusty%20Pink%20Girls%E2%80%99%20Polo%20Shirt%20with%20EmblemKIDSM.png",
    category: "Niñas · Mujeres",
    price: 45,
    sizes: poloSizes,
  },
  {
    name: "Polo lavanda",
    image: "/images/Lavender%20Girls%E2%80%99%20Polo%20with%20Chalice%20EmblemKIDSM.png",
    category: "Niñas · Mujeres",
    price: 45,
    sizes: poloSizes,
  },
  {
    name: "Polo terracota",
    image: "/images/Terracotta%20Girls%E2%80%99%20Polo%20with%20Eucharistic%20EmblemKIDSM.png",
    category: "Niñas · Mujeres",
    price: 45,
    sizes: poloSizes,
  },
];

function ProductGrid({ products }: { products: Product[] }) {
  return (
    <div className="product-grid">
      {products.map((product, index) => (
        <article
          className="product-card"
          key={`${product.name}-${index}`}
        >
          <div className="product-image">
            <img
              src={product.image}
              alt={product.name}
              loading="lazy"
            />
          </div>

          <div className="product-info">
            <span className="product-category">
              {product.category}
            </span>

            <h3>{product.name}</h3>

            <p className="product-price">
              S/ {product.price.toFixed(2)}
            </p>

            {product.sizes && (
              <div className="product-sizes">
                <span className="sizes-label">
                  Tallas disponibles
                </span>

                <div className="sizes-list">
                  {product.sizes.map((size) => (
                    <span className="size-chip" key={size}>
                      {size}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <Link
              className="product-order-button"
              href={`/pedido?producto=${encodeURIComponent(product.name)}`}
            >
              <ShoppingBag size={17} />
              Consultar y pedir
              <ArrowRight size={16} />
            </Link>
          </div>
        </article>
      ))}
    </div>
  );
}

export default function TiendaPage() {
  return (
    <main className="store-page">
      <header className="topbar">
        <div className="topbar-inner">
          <Link
            className="brand"
            href="/"
            aria-label="Volver al inicio"
          >
            <img
              src="/images/Primera%20Comuni%C3%B3n%202027%20Badge.png"
              alt="Primera Comunión 2027"
            />
          </Link>

          <nav className="navlinks" aria-label="Navegación principal">
            <Link href="/">Inicio</Link>
            <Link href="/tienda" className="active">Tienda</Link>
            <Link href="/login">Mi cuenta</Link>
          </nav>

          <Link className="account-link" href="/">
            Volver al inicio
          </Link>
        </div>
      </header>

      <section className="catalog-section">
        <div className="section-heading">
          <span className="eyebrow">Tienda oficial</span>
          <h1>Materiales de Primera Comunión 2027</h1>
          <p>
            Encuentra los materiales que acompañarán este
            hermoso camino de fe. Explora nuestras categorías
            y consulta por el producto que necesitas.
          </p>
        </div>

        <section className="catalog-category">
          <div className="catalog-heading">
            <span className="eyebrow">Para todos</span>
            <h2>Mochilas y accesorios</h2>
          </div>
          <ProductGrid products={accessories} />
        </section>

        <section className="catalog-category">
          <div className="catalog-heading">
            <span className="eyebrow">Adolescentes</span>
            <h2>Polos para varones</h2>
          </div>
          <ProductGrid products={teenBoys} />
        </section>

        <section className="catalog-category">
          <div className="catalog-heading">
            <span className="eyebrow">Adolescentes</span>
            <h2>Polos para mujeres</h2>
          </div>
          <ProductGrid products={teenGirls} />
        </section>

        <section className="catalog-category">
          <div className="catalog-heading">
            <span className="eyebrow">Niños</span>
            <h2>Polos para varones</h2>
          </div>
          <ProductGrid products={kidsBoys} />
        </section>

        <section className="catalog-category">
          <div className="catalog-heading">
            <span className="eyebrow">Niñas</span>
            <h2>Polos para mujeres</h2>
          </div>
          <ProductGrid products={kidsGirls} />
        </section>
      </section>

      <footer className="footer">
        <Link href="/">
          <ArrowLeft size={16} />
          Volver a Primera Comunión 2027
        </Link>
        <br />
        ✦ Un encuentro con Jesús que quedará en el corazón ✦
      </footer>
    </main>
  );
}

