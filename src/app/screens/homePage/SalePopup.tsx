import React, { useEffect, useState } from "react";
import { Backdrop, Fade, Modal } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { useHistory } from "react-router-dom";
import { useGlobals } from "../../hooks/useGlobals";
import { sweetTopSmallSuccessAlert } from "../../../lib/sweetAlert";
import { Product } from "../../../lib/types/product";
import { ProductCollection } from "../../../lib/enums/product.enum";
import ProductService from "../../services/ProductService";
import { serverApi } from "../../../lib/config";

interface SalePopupProps {
  open: boolean;
  onClose: () => void;
}

export default function SalePopup(props: SalePopupProps) {
  const { open, onClose } = props;
  const { onAdd } = useGlobals();
  const history = useHistory();
  const [saleItems, setSaleItems] = useState<Product[]>([]);

  useEffect(() => {
    if (!open) return;
    const productService = new ProductService();
    productService
      .getProducts({ order: "createdAt", page: 1, limit: 3, productCollection: ProductCollection.SALE })
      .then((data) => setSaleItems(data))
      .catch((err) => console.log(err));
  }, [open]);

  const handleAdd = (item: Product) => {
    onAdd({
      _id: item._id,
      quantity: 1,
      name: item.productName,
      price: item.productPrice,
      image: item.productImages?.[0] || "",
    });
    sweetTopSmallSuccessAlert("Added to your cup", 1000);
    onClose();
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      closeAfterTransition
      slots={{ backdrop: Backdrop }}
      slotProps={{ backdrop: { timeout: 400 } }}
      className="sale-popup-modal"
    >
      <Fade in={open}>
        <div className="sale-popup-card">
          <button className="sale-popup-close" onClick={onClose}>
            <CloseIcon fontSize="small" />
          </button>

          <h2 className="sale-popup-title">Today's Sale</h2>
          <p className="sale-popup-sub">Grab one of today's discounted cups before they're gone</p>

          {saleItems.length === 0 ? (
            <div className="sale-popup-empty">No sale items right now — check back soon!</div>
          ) : (
            <div className="sale-popup-grid">
              {saleItems.map((item) => {
                const imagePath = item.productImages?.[0] ? `${serverApi}/${item.productImages[0]}` : "/img/sale1.jpg";
                return (
                  <button key={item._id} className="sale-popup-item" onClick={() => handleAdd(item)}>
                    <div className="sale-popup-item-img" style={{ backgroundImage: `url(${imagePath})` }}>
                      <span className="sale-popup-discount">SALE</span>
                    </div>
                    <div className="sale-popup-item-body">
                      <strong>{item.productName}</strong>
                      <div className="sale-popup-prices">
                        <span className="new">{item.productPrice.toLocaleString()}₩</span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          )}

          <button
            className="sale-popup-view-all"
            onClick={() => {
              onClose();
              history.push("/products");
            }}
          >
            View full menu →
          </button>
        </div>
      </Fade>
    </Modal>
  );
}
