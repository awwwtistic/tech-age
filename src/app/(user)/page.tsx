import Container from "@/components/Container";
import React from "react";
import Banner from "@/components/Banner";
import Facilities from "@/components/Facilities";
import ProductList from "@/components/ProductList";
import StoreInfo from "@/components/StoreInfo";

const Home = async () => {
  return (
    <Container className="py-10 lg:py-14">
      <Banner />
      <Facilities />
      <section className="mt-14 lg:mt-20">
        <h2 className="text-[32px] font-bold leading-tight text-ink lg:text-[40px]">
          Explore products
        </h2>
        <p className="mt-2 max-w-xl text-sm leading-relaxed text-inkMuted">
          Laptops, phones, audio and accessories — compare the range and find
          the right fit.
        </p>
        <div className="mt-8">
          <ProductList />
        </div>
      </section>
      <StoreInfo />
    </Container>
  );
};

export default Home;
