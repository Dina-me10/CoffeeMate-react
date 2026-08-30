import React, { useEffect, useMemo, useRef, useState } from "react";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import SearchIcon from "@mui/icons-material/Search";
import { Product } from "../../../lib/types/product";
import ProductService from "../../services/ProductService";
import { ProductCollection } from "../../../lib/enums/product.enum";
import { serverApi } from "../../../lib/config";
import { useHistory } from "react-router-dom";
import { useGlobals } from "../../hooks/useGlobals";
import { sweetTopSmallSuccessAlert } from "../../../lib/sweetAlert";

const categories: { label: string; value: ProductCollection }[] = [
  { label: "Sale", value: ProductCollection.SALE },
  { label: "Coffee", value: ProductCollection.COFFEE },
  { label: "Bakery", value: ProductCollection.BAKERY },
  { label: "Combo & Breakfast", value: ProductCollection.COMBO_BREAKFAST },
  { label: "Smoothies", value: ProductCollection.SMOOTHIES },
  { label: "Tea", value: ProductCollection.TEA },
  { label: "Other", value: ProductCollection.OTHER },
];

type SortKey = "createdAt" | "productPrice" | "productViews";
const sortOptions: { label: string; value: SortKey }[] = [
  { label: "New", value: "createdAt" },
  { label: "Price", value: "productPrice" },
  { label: "Views", value: "productViews" },
];

type CategoryMap = Record<string, Product[]>;

export default function Products() {
  const { onAdd } = useGlobals();
  const history = useHistory();

  const [searchText, setSearchText] = useState("");
  const [activeCategory, setActiveCategory] = useState<ProductCollection>(ProductCollection.SALE);
  const [sortKey, setSortKey] = useState<SortKey>("createdAt");
  const [categoryProducts, setCategoryProducts] = useState<CategoryMap>({});
  const [searchResults, setSearchResults] = useState<Product[] | null>(null);
  const sectionRefs = useRef<Record<string, HTMLDivElement | null>>({});

  useEffect(() => {
    const productService = new ProductService();
    categories.forEach((c) => {
      productService
        .getProducts({ order: "createdAt", page: 1, limit: 50, productCollection: c.value })
        .then((data) => setCategoryProducts((prev) => ({ ...prev, [c.value]: data })))
        .catch((err) => console.log(err));
    });
  }, []);

  const sortItems = (items: Product[]) => {
    const sorted = [...items];
    if (sortKey === "productPrice") sorted.sort((a, b) => a.productPrice - b.productPrice);
    else if (sortKey === "productViews") sorted.sort((a, b) => b.productViews - a.productViews);
    else sorted.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    return sorted;
  };

  const sortedCategoryProducts = useMemo(() => {
    const result: CategoryMap = {};
    Object.keys(categoryProducts).forEach((key) => {
      result[key] = sortItems(categoryProducts[key]);
    });
    return result;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [categoryProducts, sortKey]);

  const runSearch = () => {
    if (searchText.trim() === "") {
      setSearchResults(null);
      return;
    }
    const productService = new ProductService();
    productService
      .getProducts({ order: sortKey, page: 1, limit: 50, search: searchText })
      .then((data) => setSearchResults(data))
      .catch((err) => console.log(err));
  };

  const scrollToCategory = (value: ProductCollection) => {
    setActiveCategory(value);
    setSearchResults(null);
    setSearchText("");
    sectionRefs.current[value]?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const quickAddHandler = (e: React.MouseEvent, product: Product) => {
    e.stopPropagation();
    onAdd({
      _id: product._id,
      quantity: 1,
      name: product.productName,
      price: product.productPrice,
      image: product.productImages?.[0] || "",
    });
    sweetTopSmallSuccessAlert("Added to your Cart", 900);
  };

  const CARD_TILTS = [-3, 2, -1.5, 2.5, -2, 1.5, -1, 3];

  const renderCard = (product: Product, index: number) => {
    const imagePath = product.productImages?.[0] ? `${serverApi}/${product.productImages[0]}` : "/img/sale1.jpg";
    const tilt = CARD_TILTS[index % CARD_TILTS.length];
    return (
      <div
        className="dk-menu-card"
        key={product._id}
        style={{ "--tilt": `${tilt}deg` } as React.CSSProperties}
        onClick={() => history.push(`/products/${product._id}`)}
      >
        <div className="dk-menu-card-photo">
          <div className="dk-menu-card-thumb" style={{ backgroundImage: `url(${imagePath})` }} />
          <span className="dk-menu-card-caption">{product.productName}</span>
          <span className="dk-menu-card-price-tag">{product.productPrice.toLocaleString()}₩</span>
        </div>
        <p className="dk-menu-card-desc">{product.productDesc || "A CoffeeMate favorite, made fresh."}</p>
        <button className="dk-menu-card-add" onClick={(e) => quickAddHandler(e, product)}>
          <ShoppingCartIcon fontSize="small" />
        </button>
      </div>
    );
  };

  return (
    <div className="dk-menu-page">
      <div className="dk-menu-hero">
        <h1>Our Menu</h1>
        <p>From our fresh-baked bakery case to smoothies, teas, and everything else on the board.</p>
        <div className="dk-menu-search-row">
          <div className="dk-menu-search">
            <SearchIcon fontSize="small" />
            <input
              type="search"
              placeholder="Search our menu…"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") runSearch();
              }}
            />
          </div>
        </div>

        <div className="dk-menu-sort-row">
          {sortOptions.map((s) => (
            <button
              key={s.value}
              className={`dk-menu-sort-chip ${sortKey === s.value ? "active" : ""}`}
              onClick={() => setSortKey(s.value)}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      {searchResults ? (
        <div className="dk-menu-body dk-menu-body-search">
          <div className="dk-menu-main">
            <div className="dk-menu-section-head">
              <h2>Search results</h2>
              <span>{searchResults.length} items</span>
            </div>
            <div className="dk-menu-grid">
              {searchResults.length ? searchResults.map(renderCard) : <div className="dk-menu-empty">No matches — try another word.</div>}
            </div>
          </div>
        </div>
      ) : (
        <div className="dk-menu-body">
          <aside className="dk-menu-sidebar">
            {categories.map((c) => (
              <button
                key={c.value}
                className={`dk-menu-sidebar-item ${activeCategory === c.value ? "active" : ""}`}
                onClick={() => scrollToCategory(c.value)}
              >
                {c.label}
              </button>
            ))}
          </aside>

          <div className="dk-menu-main">
            {categories.map((c) => {
              const items = sortedCategoryProducts[c.value] || [];
              return (
                <div key={c.value} className="dk-menu-section" ref={(el) => (sectionRefs.current[c.value] = el)}>
                  <div className="dk-menu-section-head">
                    <h2>{c.label}</h2>
                    <span>{items.length} items</span>
                  </div>
                  <div className="dk-menu-grid">
                    {items.length ? items.map(renderCard) : <div className="dk-menu-empty">Coming soon.</div>}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
