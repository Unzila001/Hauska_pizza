import { useState } from "react";
import styled from "styled-components";

import { pizzas } from "@hauska/data/menu";
import { AddToCartButton } from "@hauska/cart/AddToCartButton";
import { CategoryButton } from "@hauska/CategoryButton";

const menuCategories = [
  { label: "All pizzas", value: "All pizzas" },
  { label: "Best sellers", value: "BestSellers" },
  { label: "Vegetarian", value: "Vegetarian" },
  { label: "Something different", value: "Something different" },
];

const Main = styled.main`
  padding: 40px 24px;
  background: #ffffff;
  min-height: 100vh;
`;

const MenuContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 40px;
  background: #ffffff;
  border: 1px solid #eeeeee;
  border-radius: 8px;
  box-shadow: 0 0 0 16px #fff0f3;
`;

const MenuNavigation = styled.div`
  max-width: 1200px;
  margin: 0 auto 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  flex-wrap: wrap;
  font-size: 14px;

  .breadcrumb {
    color: #888;
  }

  .breadcrumb strong {
    color: #222;
  }

  .categories {
    display: flex;
    align-items: center;
    gap: 10px;
    flex-wrap: wrap;

    @media (max-width: 700px) {
      flex-wrap: nowrap;
      width: 100%;
      overflow-x: auto;
      padding-bottom: 4px;
      scrollbar-width: none;
      overscroll-behavior-x: contain;

      &::-webkit-scrollbar {
        display: none;
      }
    }
  }

  .search {
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .search input {
    width: 190px;
    height: 38px;
    padding: 0 16px;
    border: 1px solid var(--line);
    border-radius: 999px;
    background: var(--surface-soft);
    color: var(--ink);
    font-size: 13px;
    outline: none;
    transition:
      border-color 160ms ease,
      box-shadow 160ms ease;

    &::placeholder {
      color: var(--muted);
    }

    &:focus {
      border-color: var(--accent);
      box-shadow: 0 0 0 3px rgba(236, 69, 105, 0.12);
    }
  }

  @media (max-width: 700px) {
    align-items: flex-start;
    flex-direction: column;
  }
`;

const Heading = styled.div`
  text-align: center;
  margin-bottom: 32px;

  h1 {
    font-size: 44px;
    margin: 0 0 8px;
    color: #191919;
  }

  p {
    color: #888888;
    margin: 0;
  }
`;

const MenuSection = styled.section`
  margin-top: 32px;
`;

const SectionHeading = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
  border-top: 2px solid #222222;
  padding-top: 16px;

  h2 {
    font-size: 24px;
    margin: 0;
  }

  span {
    color: #ff385c;
    font-size: 13px;
  }
`;

const PizzaGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 24px;
  margin-top: 24px;

  @media (max-width: 900px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 550px) {
    grid-template-columns: 1fr;
  }
`;

const PizzaCard = styled.article`
  position: relative;

  img,
  .image-placeholder {
    width: 100%;
    aspect-ratio: 1.3;
    border-radius: 12px;
  }

  img {
    object-fit: cover;
  }

  .image-placeholder {
    display: grid;
    place-items: center;
    background: var(--skeleton-image);
    color: var(--muted);
    font-size: 12px;
  }

  h3 {
    margin: 12px 0 6px;
    font-size: 18px;
  }

  p {
    color: #888888;
    font-size: 14px;
    min-height: 40px;
    margin: 0 0 12px;
  }
`;

const Tag = styled.span`
  position: absolute;
  top: 10px;
  left: 10px;
  background: white;
  padding: 6px 10px;
  border-radius: 20px;
  font-size: 11px;
`;

const CardBottom = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;

  strong {
    font-size: 17px;
  }
`;

function PizzaCards({ items }) {
  return (
    <PizzaGrid>
      {items.map((pizza) => {
        return (
          <PizzaCard key={pizza.name}>
            <Tag>{pizza.tag}</Tag>
            {pizza.image ? (
              <img src={pizza.image} alt={pizza.name} />
            ) : (
              <div className="image-placeholder">Photo unavailable</div>
            )}
            <h3>{pizza.name}</h3>
            <p>{pizza.description}</p>
            <CardBottom>
              <strong>{pizza.price}</strong>
              <AddToCartButton
                menuItemId={pizza.id}
                label={pizza.name}
              />
            </CardBottom>
          </PizzaCard>
        );
      })}
    </PizzaGrid>
  );
}

export function Menu() {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategory, setActiveCategory] = useState("All pizzas");

  const isFiltering = Boolean(searchTerm) || activeCategory !== "All pizzas";
  const filteredPizzas = pizzas.filter((pizza) => {
    const matchesSearch = pizza.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesCategory =
      activeCategory === "All pizzas" || pizza.category === activeCategory;

    return matchesSearch && matchesCategory;
  });

  const crowdFavourites = filteredPizzas.slice(0, 4);
  const houseSpecials = filteredPizzas.slice(4);

  return (
    <Main>
      <MenuNavigation>
        <div className="breadcrumb">
          Home / <strong>Our menu</strong>
        </div>

        <div className="categories">
          {menuCategories.map((category) => (
            <CategoryButton
              key={category.value}
              active={activeCategory === category.value}
              onClick={() => setActiveCategory(category.value)}
            >
              {category.label}
            </CategoryButton>
          ))}
        </div>

        <div className="search">
          <input
            type="text"
            placeholder="Search pizza..."
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
          />
        </div>
      </MenuNavigation>

      <MenuContainer>
        <Heading>
          <h1>The menu</h1>
          <p>Slow dough. Great toppings. Something for everyone</p>
        </Heading>

        {isFiltering ? (
          <MenuSection>
            <SectionHeading>
              <span>01</span>
              <h2>Results</h2>
            </SectionHeading>
            <PizzaCards items={filteredPizzas} />
          </MenuSection>
        ) : (
          <>
            <MenuSection>
              <SectionHeading>
                <span>01</span>
                <h2>Crowd favourites</h2>
              </SectionHeading>
              <PizzaCards items={crowdFavourites} />
            </MenuSection>
            <MenuSection>
              <SectionHeading>
                <span>02</span>
                <h2>House specials</h2>
              </SectionHeading>
              <PizzaCards items={houseSpecials} />
            </MenuSection>
            <MenuSection>
              <SectionHeading>
                <span>03</span>
                <h2>Drinks</h2>
              </SectionHeading>
            </MenuSection>
          </>
        )}
      </MenuContainer>
    </Main>
  );
}
