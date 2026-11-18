import styled from "styled-components";
import { Bar, Box, Circle, Container } from "@hauska/Skeleton";

// UseRef references the slider element
// useState stores the current scroll progress
import { useRef, useState } from "react";

// Import pizza pics from the assets folder.
import Margherita from "../assets/margherita.png";
import Pepperoni from "../assets/pepperoni.png";
import Burrata from "../assets/burrata.png";
import Truffle from "../assets/truffle.png";
import MeatLover from "../assets/meat-lover.png";
import ChickenSupreme from "../assets/chicken-supreme.png";
import BBQChicken from "../assets/bbq-chicken.png";
import Hawaiian from "../assets/hawaiian.png";

// Pizza image array, same order as to display
const pizzaImages = [
  Margherita,
  Pepperoni,
  Burrata,
  Truffle,
  MeatLover,
  ChickenSupreme,
  BBQChicken,
  Hawaiian,
];

// Information for each pizza, in the same order as pizzaImages
// Each pizza is stored as an obect insode the array
const pizzas = [
  // Pizza 1: Classic Vegetarian pizzza
  {
    name: "Margherita", // Name displayed on the pizza card
    description: "Tomato, mozzarella, fresh basil, olive oil.", //Ingredients
    price: "€12.90", //Price displayed on the card

    // Short category label displayed on the pizza photograph
    tag: "Classic",

    // Category used to filter pizzas
    category: "Vegetarian",
  },

  // Pizza 2: Popular pepperoni pizza
  {
    name: "Pepperoni Party",
    description: "Tomato, mozzarella, crispy pepperoni",
    price: "€15.90",
    tag: "BestSeller",
    category: "BestSellers",
  },

  // Pizza :3 Pizza with creamy burrata cheese
  {
    name: "Burrata Bliss",
    description: "Tomato, ceamy burrata, cherry tomatoes, basil.",
    price: "€17.90",
    tag: "Fan Favourite",
    category: "Something different",
  },

  // Pizza 4: Mushroom pizza with truffle flavour
  {
    name: "Truffle Shuffle",
    description: "Mushroom, parmesan, truffle oil.",
    price: "€16.90",
    tag: "Vegetarian",
    category: "Something different",
  },

  // Pizza 5: Popular meat-lover pizza
  {
    name: "Meat Lover",
    description: "Pepperoni, grounded beef, bacon, mozzarella.",
    price: "€17.90",
    tag: "Meat Lover",
    category: "BestSellers",
  },

  // Pizza 6: Chicken pizza with vegetables
  {
    name: "Chicken Supreme",
    description: "Chicken, peppers, red onion, mozzarella.",
    price: "€16.90",
    tag: "Popular",
    category: "BestSellers",
  },

  // Pizza 7: Chicken pizza with BBQ sauce
  {
    name: "BBQ Chicken",
    description: "Chicken, BBQ sauce, red onion.",
    price: "€16.50",
    tag: "Smoky",
    category: "Something different",
  },

  // Pizza 8: Classic ham and pineapple pizza
  {
    name: "Hawaiian",
    description: "Ham, pineapple, mozzarella",
    price: "€14.90",
    tag: "Classic",
    category: "Something different",
  },
];
const Section = styled.section`
  display: flex;
  flex-direction: column;
`;

const TopRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;

  @media (max-width: 680px) {
    align-items: flex-start;
    flex-direction: column;
    gap: 18px;
  }
`;

// Main heading above the pizza menu
const Title = styled.h2`
  /* Dark text */
  color: var(--ink);

  /* Large, bold heading */
  font-size: 28px;
  font-weight: 700;

  /* Remove default heading space */
  margin: 0;

  /* Smaller heading on mobile */
  @media (max-width: 680px) {
    font-size: 24px;
  }
`;

const Search = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  width: min(286px, 100%);
  height: 46px;
  padding: 0 18px;
  border: 1px solid var(--line);
  border-radius: var(--radius-pill);
  background: var(--skeleton-soft);

  /* Style the search input */
  input {
    flex: 1;
    min-width: 0;
    border: none;
    outline: none;
    background: transparent;
    color: var(--ink);
    font-size: 13px;
    }

    /* Style the placeholder text */
    input: :placeholder {
    color: var(--muted);
    }

  @media (max-width: 680px) {
    width: 100%;
    height: 42px;
  }
`;

const SearchGlyph = styled(Circle)`
  width: 12px;
  height: 12px;
  border: 2px solid var(--skeleton-strong);
  background: transparent;
`;

const SearchLine = styled(Bar)`
  width: 54%;
  height: 9px;
`;

const Filters = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 26px;

  @media (max-width: 760px) {
    flex-wrap: nowrap;
    overflow-x: auto;
    padding-bottom: 6px;
    margin-inline: calc(var(--gutter) * -1);
    padding-inline: var(--gutter);
    scrollbar-width: none;

    &::-webkit-scrollbar {
      display: none;
    }
  }
`;

// Category buttons for filtering the pizza menu
const FilterPill = styled.button`
  /* Space inside each button */
  padding: 0 22px;

  /* Button appearance */
  height: 36px;
  border: none;
  border-radius: 999px;

  /* Active button is dark, others are light */
  background: ${({ $active }) =>
    $active ? "var(--ink)" : "var(--surface-soft)"};

  /* Active button has white text */
  color: ${({ $active }) => ($active ? "white" : "var(--ink)")};

  /* Text appearance */
  font-size: 12px;
  font-weight: 600;

  /* Show hand cursor */
  cursor: pointer;

  /* Keep category text in one line */
  white-space: nowrap;
`;

const Groups = styled.div`
  display: flex;
  flex-direction: column;
  gap: 58px;
  margin-top: 52px;

  @media (max-width: 680px) {
    gap: 44px;
    margin-top: 38px;
  }
`;

const Group = styled.article``;

const GroupHeader = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 24px;
`;

const GroupTitles = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

// Main heading for each pizza section
const GroupTitle = styled.h2`
  color: var(--ink);
  font-size: 24px;
  font-weight: 700;
  line-height: 1.3;
  margin: 0;
`;

// Smaller description below heading
const GroupSubtitle = styled.p`
  color: var(--muted);
  font-size: 12px;
  line-height: 1.5;
  margin: 0;
`;

const Controls = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  padding-top: 2px;
`;

const Arrow = styled.button`
  display: grid;
  place-items: center;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  color: var(--ink);
  background: var(--skeleton-soft);
  opacity: ${({ $muted }) => ($muted ? 0.55 : 1)};

  @media (max-width: 640px) {
    width: 32px;
    height: 32px;
  }
`;

// Horizontal container for pizza card
const Grid = styled.div`
  /* Arrange pizza card next to each other */
  display: flex;

  /* Space between pizza cards */
  gap: 22px;

  /* Allow horizontal scrolling */
  overflow-x: auto;

  /* Make scrolling smooth */
  scroll-behavior: smooth;

  /* Snap scrolling to each pizza card */
  scroll-snap-type: x mandatory;

  /* Space above pizza card */
  margin-top: 22px;

  /* Hide the scrollbar in Firefox*/
  scrollbar-width: none;

  /* Hide the scroll bar in other browsers*/
  &::-webkit-scrollbar {
    display: none;
  }

  /* size of each pizza card is one quarter */
  & > * {
    flex: 0 0 calc((100% - 66px) / 4);
    scroll-snap-align: start;
  }

  /* Tablet: show two cards */
  @media (max-width: 1024px) {
    & > * {
      flex-basis: calc((100% - 22px) / 2);
    }
  }

  /* Mobile: show one card and part of next card */
  @media (max-width: 560px) {
    & > * {
      flex-basis: 85%;
    }
  }
`;

const Card = styled.div`
  display: flex;
  flex-direction: column;
  min-width: 0;
`;

const Media = styled.div`
  position: relative;
`;

const MediaImage = styled(Box)`
  aspect-ratio: 1.22 / 1;
  height: auto;
  border-radius: var(--radius-md);
`;

// Display each pizza pic inside a rounded card
const PizzaImage = styled.img`
  /* Fill the availabl card width */
  width: 100%;

  /* Match the proportions */
  aspect-ratio: 1.6 / 1;

  /* Crop the image without stretching it */
  object-fit: cover;

  /* Rounded corners */
  border-radius: var(--radius-md);

  /* Display image as block */
  display: block;
`;

// Small category label displayed over each pizza pic
const MediaTag = styled.span`
  /* Position the label at top-left */
  position: absolute;
  top: 14px;
  left: 14px;
  z-index: 2;

  /* Space inside the label */
  padding: 6px 14px;

  /* Soft pink background with rounded corners */
  background: var(--blush);
  border-radius: 999px;

  /* Small dark text */
  color: var(--accent);
  font-size: 11px;
  font-weight: 600;
`;

// Container for the pizza name and description
const CardBody = styled.div`
  /* Arrange the text vertically */
  display: flex;
  flex-direction: column;

  /* Space between the name and description */
  gap: 8px;

  /* Space below the pizza pic */
  padding-top: 14px;

  /* Style the pizza name */
  h3 {
    font-size: 16px;
    font-weight: 700;
    line-height: 1.3;
    margin: 0;
  }

  /* Style the ingredients description */
  p {
    font-size: 12px;
    line-height: 1.5;
    color: var(--muted);
    margin: 0;
    min-height: 36px;
  }
`;

const CardTitle = styled(Bar)`
  width: 58%;
  height: 16px;
  margin-bottom: 2px;
`;

const CardText = styled(Bar)`
  width: ${({ $w }) => $w};
  height: 9px;
`;

const CardFooter = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-top: 10px;
`;

const Price = styled(Bar)`
  width: 46px;
  height: 13px;
`;

// Pink circular button for adding a pizza
const AddButton = styled.button`
  /* Center the + symbol */
  display: grid;
  place-items: center;

  /* Button size */
  width: 34px;
  height: 34px;

  /* Pink background and rounded shape */
  background: var(--blush);
  border: none;
  border-radius: 50%;

  /* Pink plus symbol */
  color: var(--accent);
  font-size: 22px;
  font-weight: 400;

  /* Show hand cursor */
  cursoe: pointer;
`;

const ProgressRail = styled.div`
  position: relative;
  /* Larger invisible area for easier mouse interaction */
  height: 14px;

  /* Center teh thin line vertically */
  display: flex;
  align-items: center;

  /* Show a hand cursor when hovering over the progress bar */
  cursor: pointer;
  /* Prevent text selection */
  user-select: none;
`;

const ProgressValue = styled.span`
  position: absolute;
  height: 2px;
  flex-shrink: 0;
  /* Center the black line vertically inside the 14px clickable area */
  top: 50%;
  transform: translateY(-50%);
  width: calc(25% - 15px);
  background: var(--ink);
  /* Move the black indicator across the remaining track */
  left: ${({ $progress }) =>
    `calc((100% - (25% - 15px)) * ${$progress / 100})`};

  @media (max-width: 1024px) {
    width: calc(50% - 9px);
  }

  @media (max-width: 560px) {
    width: 100%;
  }
`;

const filterWidths = ["92px", "118px", "112px", "162px", "108px", "82px"];
// Categories displayed above the pizza menu
const categories = [
  "All pizzas",
  "BestSellers",
  "Vegetarian",
  "Something different",
  "Make your own", //Custom pizza builder category
  "Sides & dips",
  "Drinks",
];

const cardWidths = ["90%", "74%", "86%", "68%"];

function Chevron({ direction = "right" }) {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      style={{
        transform: direction === "left" ? "rotate(180deg)" : undefined,
      }}
    >
      <path
        d="M2.75 8h10.5M9.25 3.75 13.5 8l-4.25 4.25"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function PizzaCardSkeleton({ index }) {
  return (
    <Card>
      <Media>
        {/* Display Margherita in the first card */}
        <PizzaImage
          src={pizzaImages[index]}
          alt={`Pizza number ${index + 1}`}
        />

        {/* Display the category label from the pizza array */}
        <MediaTag>{pizzas[index].tag}</MediaTag>
      </Media>
      <CardBody>
        {/* Display the pizza name from pizzas array */}
        <h3>{pizzas[index].name}</h3>

        {/* Display the ingredients for this pizza */}
        <p>{pizzas[index].description}</p>
      </CardBody>

      <CardFooter>
        {/* Display the price for this pizza */}
        <strong>{pizzas[index].price}</strong>

        {/* + button for adding a pizza to cart */}
        <AddButton
          type="button"
          aria-label={`Add ${pizzas[index].name} to cart`}
        >
          +
        </AddButton>
      </CardFooter>
    </Card>
  );
}

// Each pizza section receives its own heading, description and selected category
function MenuGroup({ delayOffset = 0, title, subtitle, activeCategory }) {
  // Store the slider's current progress (0 = beginning)
  const slideRef = useRef(null);

  // Remember whether the user is dragging the progress bar
  const isDragging = useRef(false);

  const [scrollProgress, setScrollProgress] = useState(0);

  // Show all pizzas or only pizzas from selected category
  const filteredPizzas = pizzas.filter((pizza) => {
    // All pizzas shows every pizza
    if (activeCategory === "All pizzas") {
      return true;
    }

    // Or show only matching category pizza
    return pizza.category === activeCategory;
  });

  // Move the pizza slider left ot right
  const scrollSlider = (direction) => {
    // Get the slider element
    const slider = slideRef.current;

    // Stop if slider not available
    if (!slider) return;

    // Move the pizza card smoothly
    slider.scrollBy({
      left: direction * slider.clientWidth,
      behavior: "smooth",
    });
  };

  // Calculate how far a pizza slider has moved
  const updateScrollProgress = () => {
    // Get the slider element
    const slider = slideRef.current;

    // Stop if slider is not available
    if (!slider) return;

    // Calculate max scroll distance
    const maxScroll = slider.scrollWidth - slider.clientWidth;

    // Calcuate progress as a percentage (0 to 100)
    const progress = maxScroll > 0 ? (slider.scrollLeft / maxScroll) * 100 : 0;

    // Save the new progress in React state
    setScrollProgress(progress);
  };

  // Move the pizza slider when the progress bar is clicked
  const handleProgressClick = (event) => {
    console.log("Progress bar clicked");
    // Get the pizza slider
    const slider = slideRef.current;
    if (!slider) return;

    // Get the position and width of the progress bar
    const rail = event.currentTarget.getBoundingClientRect();

    // Calculate where the user clicked (between 0 and 1)
    const position = (event.clientX - rail.left) / rail.width;

    // Calculate the max scrolling distance
    const maxScroll = slider.scrollWidth - slider.clientWidth;

    // Move the pizzas to the clicked position
    slider.scrollTo({
      left: position * maxScroll,
      behavior: "smooth",
    });
  };

  // Start dragging when the mouse button is pressed
  const handleDragStart = (event) => {
    // Rememberthat dragging has started
    isDragging.current = true;

    // Keep receiving mouse events during dragging
    event.currentTarget.setPointerCapture(event.pointerId);

    if (!isDragging.current) return;

    // Get the pizza slider
    const slider = slideRef.current;
    if (!slider) return;

    // Get the progress bar's position and width
    const rail = event.currentTarget.getBoundingClientRect();

    // Calculate mouse position between 0 and 1
    const position = Math.max(
      0,
      Math.min(1, (event.clientX - rail.left) / rail.width),
    );

    // Calculate max scrolling distance
    const maxScroll = slider.scrollWidth - slider.clientWidth;

    // Move the pizzas immediately with mouse
    slider.scrollLeft = position * maxScroll;
  };

  // Move Pizzas when th emouse is dragged
  const handleDragMove = (event) => {
    // Only move when drag is active
    if (!isDragging.current) return;

    // Get the pizza slider
    const slider = slideRef.current;
    if (!slider) return;

    // Get the progress bar's position and width
    const rail = event.currentTarget.getBoundingClientRect();

    // Calculate mouse position between 0 and 1
    const position = Math.max(
      0,
      Math.min(1, (event.clientX - rail.left) / rail.width),
    );

    // Calculate max scrolling distance
    const maxScroll = slider.scrollWidth - slider.clientWidth;

    // Move the pizzas immediately with mouse
    slider.scrollLeft = position * maxScroll;
  };

  // Stop dragging when the mouse button is released
  const handleDragEnd = () => {
    // Remember that dragging has stopped
    isDragging.current = false;
  };

  return (
    <Group>
      <GroupHeader>
        <GroupTitles>
          {/* Display the heading and description passed to this section */}
          <GroupTitle>{title}</GroupTitle>
          <GroupSubtitle>{subtitle}</GroupSubtitle>
        </GroupTitles>
        <Controls>
          {/* Click to move the pizza slider to the left */}
          <Arrow
            type="button"
            aria-label="Scroll left"
            onClick={() => scrollSlider(-1)}
          >
            <Chevron direction="left" />
          </Arrow>

          {/* Click to move the pizza slider to the right */}
          <Arrow
            type="button"
            aria-label="Scroll right"
            onClick={() => scrollSlider(1)}
          >
            <Chevron />
          </Arrow>
        </Controls>
      </GroupHeader>

      {/* Update progress whenever the pizza slider moves */}
      <Grid ref={slideRef} onScroll={updateScrollProgress}>
        {/* No Product at the moment message */}
        {filteredPizzas.length === 0 && (
          <p>No items available in this category yet.</p>
        )}
        {/* Display only pizzas from the selected category */}
        {filteredPizzas.map((pizza) => (
          <PizzaCardSkeleton
            // Unique key for each pizza card
            key={pizza.name}
            // Find the correct pizza and its image
            index={pizzas.indexOf(pizza)}
          />
        ))}
      </Grid>

      {/* Progress bar for controlling the pizza slider */}
      <ProgressRail
        // Move pizzas when the progress bar is clicked
        onClick={handleProgressClick}
        // Start dragging when the mouse button is pressed
        onPointerDown={handleDragStart}
        // Move pizzas while dragging the mouse
        onPointerMove={handleDragMove}
        // Stop dragging when the mouse button is released
        onPointerUp={handleDragEnd}
        // Stop dragging if the browser cancels the action
        onPointerCancel={handleDragEnd}
      >
        {/* Black indicator showing slider progress */}
        <ProgressValue $progress={scrollProgress} />
      </ProgressRail>
    </Group>
  );
}

export function MenuSection() {
  // Remember which pizza category is selected
  const [activeCategory, setActiveCategory] = useState("All pizzas");

  return (
    <Section aria-label="Menu">
      <Container>
        <TopRow>
          {/* Heading for the pizza menu */}
          <Title>What are you craving?</Title>
          {/* Search field for finding pizzas */}
          <Search>
            <SearchGlyph aria-hidden="true" />
            <input
              type="search"
              placeholder="Search the menu"
              aria-label="Search the menu"
            />
          </Search>
        </TopRow>

        {/* Display the six pizza category buttons */}
        <Filters>
          {categories.map((category, index) => (
            <FilterPill
              // Give each button a unique key
              key={category}
              // Highlight the currently selected category
              $active={activeCategory === category}
              // Change the selected category when clicked
              onClick={() => setActiveCategory(category)}
              // Prevent the button from submitting a form
              type="button"
            >
              {/* Display the category name */}
              {category}
            </FilterPill>
          ))}
        </Filters>

        <Groups>
          {/* First pizza section */}
          <MenuGroup
            title="The crowd favourites"
            subtitle="The ones you'll come back for again and again."
            activeCategory={activeCategory}
          />

          {/* Second pizza section */}
          <MenuGroup
            delayOffset={4}
            title="A little less ordinary"
            subtitle="New Favourites for your next pizza night."
            activeCategory={activeCategory}
          />
        </Groups>
      </Container>
    </Section>
  );
}
