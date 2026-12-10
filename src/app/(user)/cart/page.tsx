import CartContainer from "@/components/CartContainer";
import Container from "@/components/Container";
import React from "react";

const CartPage = () => {
  return (
    <Container className="py-10 lg:py-14">
      <h1 className="mb-8 text-[32px] font-bold leading-tight text-ink lg:text-[40px]">
        Cart
      </h1>
      <CartContainer />
    </Container>
  );
};

export default CartPage;
