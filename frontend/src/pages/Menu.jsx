import { useState } from "react";
import styled from "styled-components";

import margherita from "../assets/margherita.png";
import pepperoni from "../assets/pepperoni.png";
import burrata from "../assets/burrata.png";
import truffle from "../assets/truffle.png";
import meatLover from "../assets/meat-lover.png";
import chickenSupreme from "../assets/chicken-supreme.png";
import bbqChicken from "../assets/bbq-chicken.png";
import hawaiian from "../assets/hawaiian.png";

const pizzas = [
  {
    name: "Margherita",
    description: "Tomato, mozzarella, fresh basil, olive oil.",
    price: "€12.90",
    tag: "Classic",
    image: margherita,
  },
  {
    name: "Pepperoni Party",
    description: "Tomato, mozzarella, crispy pepperoni",
    price: "€15.90",
    tag: "Best Seller",
    image: pepperoni,
  },
  {
    name: "Burrata Bliss",
    description: "Tomato, creamy burrata, cherry tomatoes, basil.",
    price: "€17.90",
    tag: "Fan Favourite",
    image: burrata,
  },
  {
    name: "Truffle Shuffle",
    description: "Mushroom, parmesan, truffle oil.",
    price: "€16.90",
    tag: "Vegetarian",
    image: truffle,
  },
  {
    name: "Meat Lover",
    description: "Pepperoni, ground beef, bacon, mozzarella.",
    price: "€17.90",
    tag: "Meat Lover",
    image: meatLover,
  },
  {
    name: "Chicken Supreme",
    description: "Chicken, peppers, red onion, mozzarella.",
    price: "€16.90",
    tag: "Popular",
    image: chickenSupreme,
  },
  {
    name: "BBQ Chicken",
    description: "Chicken, BBQ sauce, red onion.",
    price: "€16.50",
    tag: "Smoky",
    image: bbqChicken,
  },
  {
    name: "Hawaiian",
    description: "Ham, pineapple, mozzarella",
    price: "€14.90",
    tag: "Classic",
    image: hawaiian,
  },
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
  }

  .categories button {
    border: 1px solid #eeeeee;
    background: white;
    padding: 9px 16px;
    border-radius: 30px;
    cursor: pointer;
  }

  .categories button.active {
    background: #ff385c;
    color: white;
    border-color: #ff385c;
  }

  .search {
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .search button {
    padding: 10px 16px;
    border: 1px solid #eeeeee;
    border-radius: 30px;
    background: white;
    cursor: pointer;
    font-size: 14px;
  }

  .search button:hover {
    background: #f8f8f8;
  }

  .search input {
    width: 150px;
    padding: 10px 14px;
    border: 1px solid #eeeeee;
    border-radius: 30px;
    outline: none;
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

  img {
    width: 100%;
    aspect-ratio: 1.3;
    object-fit: cover;
    border-radius: 12px;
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

  button {
    background: #ff385c;
    color: white;
    border: none;
    border-radius: 50%;
    width: 34px;
    height: 34px;
    font-size: 22px;
    cursor: pointer;
  }
`;

function PizzaCards({ items }) {
  return (
    <PizzaGrid>
      {items.map((pizza) => (
        <PizzaCard key={pizza.name}>
          <Tag>{pizza.tag}</Tag>
          <img src={pizza.image} alt={pizza.name} />
          <h3>{pizza.name}</h3>
          <p>{pizza.description}</p>
          <CardBottom>
            <strong>{pizza.price}</strong>
            <button type="button" aria-label={`Add ${pizza.name}`}>
              +
            </button>
          </CardBottom>
        </PizzaCard>
      ))}
    </PizzaGrid>
  );
}

export function Menu() {
  const [searchTerm, setSearchTerm] = useState("");
  const filteredPizzas = pizzas.filter((pizza) =>
    pizza.name.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  const crowdFavourites = filteredPizzas.slice(0, 4);
  const houseSpecials = filteredPizzas.slice(4, 8);

  return (
    <Main>
      <MenuNavigation>
        <div className="breadcrumb">
          Home / <strong>Our menu</strong>
        </div>

        <div className="categories">
          <button className="active">All pizzas</button>
          <button>Best sellers</button>
          <button>Vegetarian</button>
          <button>Something different</button>
        </div>

        <div className="search">
          <button>Filter</button>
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
          <p>Slow dough. Great toppings. Something for everyone.</p>
        </Heading>

        {searchTerm ? (
          <MenuSection>
            <SectionHeading>
              <span>01</span>
              <h2>Search results</h2>
            </SectionHeading>
            <PizzaCards items={filteredPizzas} />
          </MenuSection>
        ) : (
          <MenuSection>
            <SectionHeading>
              <span>01</span>
              <h2>Crowd favourites</h2>
            </SectionHeading>
            <PizzaCards items={crowdFavourites} />
          </MenuSection>
        )}
        {!searchTerm && (
          <MenuSection>
            <SectionHeading>
              <span>02</span>
              <h2>House specials</h2>
            </SectionHeading>
            <PizzaCards items={houseSpecials} />
          </MenuSection>
        )}

        {!searchTerm && (
          <MenuSection>
            <SectionHeading>
              <span>03</span>
              <h2>Drinks</h2>
            </SectionHeading>
          </MenuSection>
        )}
      </MenuContainer>
    </Main>
  );
}
