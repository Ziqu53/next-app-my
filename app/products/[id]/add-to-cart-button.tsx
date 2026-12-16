"use client";

import { useState } from "react";

export default function AddToCartButton() {
  const [added, setAdded] = useState(false);
  return (
    <button type="button" className="button button-primary" onClick={() => setAdded(true)} disabled={added}>
      {added ? "Добавлено!" : "В корзину"}
    </button>
  );
}
