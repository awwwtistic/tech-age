import Container from "@/components/Container";
import ProductList from "@/components/ProductList";
import React from "react";

const ShopPage = () => {
  return (
    <Container className="py-10 lg:py-14">
      <h1 className="text-[32px] font-bold leading-tight text-ink lg:text-[40px]">
        All products
      </h1>
      <p className="mt-2 text-sm text-inkMuted">
        Browse the full TechAge range.
      </p>
      <div className="mt-8">
        <ProductList />
      </div>
    </Container>
  );
};

export default ShopPage;
