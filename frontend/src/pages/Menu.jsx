import { useState } from "react";
import styled from "styled-components";

import { AddToCartButton } from "@hauska/cart/AddToCartButton";
import { FavoriteButton } from "@hauska/favorites/FavoriteButton";
import { BackLink } from "@hauska/BackLink";
import { BackToTopButton } from "@hauska/BackToTopButton";
import { CategoryButton } from "@hauska/CategoryButton";
import { formatPrice } from "@hauska/utils/price";
import {
  ALL_CATEGORY,
  DRINKS_CATEGORY,
  getMenuCategories,
} from "@hauska/utils/menu";

import { observer } from "mobx-react-lite";
import { state } from "@hauska/state";
import { useLocation } from "react-router-dom";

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
    color: var(--muted);
    margin: 0;
  }
`;

// Warning banner when online ordering is unavailable
const AvailabilityWarning = styled.p`
  /* Apply existing Hauska theme colours */
  background: var(--blush);
  color: var(--accent);

  /* Space inside and below the warning */
  padding: 14px 20px;
  margin: 0 0 24px;

  /* Rounded corners */
  border-radius: var(--radius-md);

  /* Text appearance */
  text-align: center;
  font-size: 14px;
  font-weight: 600;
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
    color: var(--accent);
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

const EmptyResults = styled.p`
  margin: 24px 0 0;
  color: #888888;
  text-align: center;
`;

function PizzaCards({ items }) {
  return (
    <PizzaGrid>
      {items.map((pizza) => {
        return (
          <PizzaCard key={pizza.id}>
            <FavoriteButton menuItemId={pizza.id} label={pizza.name} />
            {pizza.tag && pizza.tag !== pizza.category && (
              <Tag>{pizza.tag}</Tag>
            )}
            {pizza.image ? (
              <img
                src={pizza.image}
                alt={pizza.name}
                loading="lazy"
                decoding="async"
              />
            ) : (
              <div className="image-placeholder">Photo unavailable</div>
            )}
            <h3>{pizza.name}</h3>
            <p>{pizza.description}</p>
            <CardBottom>
              <strong>{pizza.price}</strong>
              <AddToCartButton menuItemId={pizza.id} label={pizza.name} />
            </CardBottom>
          </PizzaCard>
        );
      })}
    </PizzaGrid>
  );
}

function DrinkCards({ items }) {
  return (
    <PizzaGrid>
      {items.map((drink) => (
        <PizzaCard key={drink.id}>
          <FavoriteButton menuItemId={drink.id} label={drink.name} />
          <Tag>Drink</Tag>
          {drink.image ? (
            <img
              src={drink.image}
              alt={drink.name}
              loading="lazy"
              decoding="async"
            />
          ) : (
            <div className="image-placeholder">Photo unavailable</div>
          )}
          <h3>{drink.name}</h3>
          <p>{drink.description}</p>
          <CardBottom>
            <strong>{formatPrice(drink.priceCents)}</strong>
            <AddToCartButton menuItemId={drink.id} label={drink.name} />
          </CardBottom>
        </PizzaCard>
      ))}
    </PizzaGrid>
  );
}

export const Menu = observer(function Menu() {
  // Read shared restaurant settings and menu data from MobX
  const settings = state.restaurantSettings;
  const pizzas = state.menu.pizzas;
  const drinkItems = state.menu.drinks;
  const menuCategories = getMenuCategories(pizzas);

  // Determine which availability warning to display
  const orderWarning = !settings.isRestaurantOpen
    ? "The restaurant is currently closed."
    : !settings.acceptOnlineOrders
      ? "Online orders are temporarily paused."
      : !settings.pickupAvailable && !settings.deliveryAvailable
        ? "Pickup and delivery are currently unavailable."
        : "";
  // Receive the selected category from the homepage
  const location = useLocation();

  const [searchTerm, setSearchTerm] = useState("");

  // Use the received category or show all items by default
  const requestedCategory = location.state?.category;
  const initialCategory =
    requestedCategory &&
    (requestedCategory === DRINKS_CATEGORY ||
      pizzas.some((pizza) => pizza.category === requestedCategory))
      ? requestedCategory
      : ALL_CATEGORY;
  const [activeCategory, setActiveCategory] = useState(initialCategory);

  const searchQuery = searchTerm.trim().toLowerCase();
  const isSearching = Boolean(searchQuery);
  const matchesSearch = (item) =>
    `${item.name} ${item.description}`.toLowerCase().includes(searchQuery);

  const isFiltering = isSearching || activeCategory !== ALL_CATEGORY;
  const filteredPizzas = pizzas.filter((pizza) => {
    const matchesCategory =
      activeCategory === ALL_CATEGORY || pizza.category === activeCategory;

    return matchesSearch(pizza) && matchesCategory;
  });
  const filteredDrinks = drinkItems.filter(matchesSearch);
  const showDrinkResults = activeCategory === ALL_CATEGORY && isSearching;

  const crowdFavourites = filteredPizzas.slice(0, 4);
  const houseSpecials = filteredPizzas.slice(4);

  return (
    <Main tabIndex={-1}>
      <MenuNavigation>
        <BackLink to="/">Back to home</BackLink>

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
            placeholder="Search menu..."
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
          />
        </div>
      </MenuNavigation>

      {state.menu.status === "loading" && (
        <EmptyResults>Loading menu...</EmptyResults>
      )}
      {state.menu.status === "error" && (
        <EmptyResults role="alert">
          {state.menu.error ?? "Unable to load the menu."}
        </EmptyResults>
      )}

      <MenuContainer>
        <Heading>
          {/* Display a warning only when ordering is unavailable */}
          {orderWarning && (
            <AvailabilityWarning role="alert">
              {orderWarning}
            </AvailabilityWarning>
          )}
          <h1>The menu</h1>
          <p>Slow dough. Great toppings. Something for everyone</p>
        </Heading>

        {activeCategory === DRINKS_CATEGORY ? (
          <MenuSection>
            <SectionHeading>
              <span>01</span>
              <h2>Drinks</h2>
            </SectionHeading>
            {filteredDrinks.length ? (
              <DrinkCards items={filteredDrinks} />
            ) : (
              <EmptyResults>No drinks match your search.</EmptyResults>
            )}
          </MenuSection>
        ) : isFiltering ? (
          <>
            {filteredPizzas.length > 0 && (
              <MenuSection>
                <SectionHeading>
                  <span>01</span>
                  <h2>Pizza results</h2>
                </SectionHeading>
                <PizzaCards items={filteredPizzas} />
              </MenuSection>
            )}
            {showDrinkResults && filteredDrinks.length > 0 && (
              <MenuSection>
                <SectionHeading>
                  <span>{filteredPizzas.length > 0 ? "02" : "01"}</span>
                  <h2>Drink results</h2>
                </SectionHeading>
                <DrinkCards items={filteredDrinks} />
              </MenuSection>
            )}
            {filteredPizzas.length === 0 &&
              (!showDrinkResults || filteredDrinks.length === 0) && (
                <EmptyResults>No menu items match your search.</EmptyResults>
              )}
          </>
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
              <DrinkCards items={drinkItems} />
            </MenuSection>
          </>
        )}
      </MenuContainer>
      <BackToTopButton />
    </Main>
  );
});
