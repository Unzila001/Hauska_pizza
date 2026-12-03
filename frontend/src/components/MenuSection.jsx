import styled from "styled-components";
import { Circle, Container } from "@hauska/Skeleton";

// Allows navigation between React pages
import { useNavigate } from "react-router-dom";

// UseRef references the slider element
// useState stores the current scroll progress
import { useEffect, useRef, useState } from "react";

import { observer } from "mobx-react-lite";
import { state } from "@hauska/state";
import { ChevronIcon } from "@hauska/icons";
import { AddToCartButton } from "@hauska/cart/AddToCartButton";
import { CategoryButton } from "@hauska/CategoryButton";
import {
  ALL_CATEGORY,
  DRINKS_CATEGORY,
  getCategoryLabel,
  getPizzaCategories,
} from "@hauska/utils/menu";

const Section = styled.section`
  display: flex;
  flex-direction: column;
`;

const MenuStatus = styled.p`
  margin: 16px 0 0;
  color: var(--muted);
  font-size: 14px;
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
  background: var(--surface-soft);

  transition:
    border-color 160ms ease,
    box-shadow 160ms ease;

  &:focus-within {
    border-color: var(--accent);
    box-shadow: 0 0 0 3px rgba(236, 69, 105, 0.12);
  }

  input {
    flex: 1;
    min-width: 0;
    border: none;
    outline: none;
    background: transparent;
    color: var(--ink);
    font-size: 13px;
  }

  input::placeholder {
    color: var(--muted);
    opacity: 1;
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
    overscroll-behavior-x: contain;

    &::-webkit-scrollbar {
      display: none;
    }
  }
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
  cursor: pointer;
  transition:
    color 160ms ease,
    opacity 160ms ease;

  &:hover {
    color: var(--accent);
    opacity: 1;
  }

  &:active {
    color: var(--accent-hover);
  }

  &:focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: 2px;
  }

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

  /* Prevent carousel overscroll from moving the whole page */
  overscroll-behavior-x: contain;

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
  aspect-ratio: 1.6 / 1;
  overflow: hidden;
  border-radius: var(--radius-md);
  background: var(--skeleton-image);
`;

const MissingImage = styled.div`
  display: grid;
  place-items: center;
  width: 100%;
  height: 100%;
  color: var(--muted);
  font-size: 12px;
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

const CardFooter = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-top: 10px;
  margin-bottom: 10px;
`;

// Pink circular button for adding a pizza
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
  /* Let dragging the rail work without scrolling the page on touch */
  touch-action: none;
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

function PizzaCard({ pizza }) {
  return (
    <Card>
      <Media>
        {pizza.image ? (
          <PizzaImage src={pizza.image} alt={pizza.name} />
        ) : (
          <MissingImage
            role="img"
            aria-label={`${pizza.name} photo unavailable`}
          >
            Photo unavailable
          </MissingImage>
        )}

        {pizza.tag && pizza.tag !== pizza.category && (
          <MediaTag>{pizza.tag}</MediaTag>
        )}
      </Media>
      <CardBody>
        <h3>{pizza.name}</h3>
        <p>{pizza.description}</p>
      </CardBody>

      <CardFooter>
        <strong>{pizza.price}</strong>
        <AddToCartButton menuItemId={pizza.id} label={pizza.name} />
      </CardFooter>
    </Card>
  );
}

// Each pizza section receives its own heading, description and selected category
function MenuGroup({
  pizzas,
  searchQuery,
  title,
  subtitle,
  activeCategory,
  start = 0,
  limit,
}) {
  // Store the slider's current progress (0 = beginning)
  const slideRef = useRef(null);

  // Remember whether the user is dragging the progress bar
  const isDragging = useRef(false);

  const [scrollProgress, setScrollProgress] = useState(0);
  const [canScroll, setCanScroll] = useState(false);

  // Show only pizzas matching the category and search query
  const query = searchQuery.trim().toLowerCase();
  const filteredPizzas = pizzas
    .filter((pizza) => {
      const matchesCategory =
        activeCategory === "All pizzas" || pizza.category === activeCategory;
      const matchesSearch =
        !query ||
        `${pizza.name} ${pizza.description}`.toLowerCase().includes(query);

      return matchesCategory && matchesSearch;
    })
    .slice(start, limit === undefined ? undefined : start + limit);

  useEffect(() => {
    const slider = slideRef.current;
    if (!slider) return undefined;

    const updateScrollability = () => {
      const scrollable = slider.scrollWidth - slider.clientWidth > 4;
      setCanScroll(scrollable);

      if (!scrollable) {
        setScrollProgress(0);
      }
    };

    updateScrollability();

    const observer = new ResizeObserver(updateScrollability);
    observer.observe(slider);
    window.addEventListener("resize", updateScrollability);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", updateScrollability);
    };
  }, [filteredPizzas.length, activeCategory]);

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

  // Hide the second group when filtering leaves it empty
  if (start > 0 && filteredPizzas.length === 0) {
    return null;
  }

  return (
    <Group>
      <GroupHeader>
        <GroupTitles>
          {/* Display the heading and description passed to this section */}
          <GroupTitle>{title}</GroupTitle>
          <GroupSubtitle>{subtitle}</GroupSubtitle>
        </GroupTitles>
        {canScroll && (
          <Controls>
            {/* Click to move the pizza slider to the left */}
            <Arrow
              type="button"
              aria-label="Scroll left"
              onClick={() => scrollSlider(-1)}
            >
              <ChevronIcon direction="left" />
            </Arrow>

            {/* Click to move the pizza slider to the right */}
            <Arrow
              type="button"
              aria-label="Scroll right"
              onClick={() => scrollSlider(1)}
            >
              <ChevronIcon />
            </Arrow>
          </Controls>
        )}
      </GroupHeader>

      {/* Update progress whenever the pizza slider moves */}
      <Grid ref={slideRef} onScroll={updateScrollProgress}>
        {/* No Product at the moment message */}
        {filteredPizzas.length === 0 && start === 0 && (
          <p>
            {query
              ? "No pizzas match your search"
              : "No items available in this category yet"}
          </p>
        )}
        {/* Display only pizzas from the selected category */}
        {filteredPizzas.map((pizza) => (
          <PizzaCard
            // Unique key for each pizza card
            key={pizza.id}
            pizza={pizza}
          />
        ))}
      </Grid>

      {/* Progress bar for controlling the pizza slider */}
      {canScroll && (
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
      )}
    </Group>
  );
}

export const MenuSection = observer(function MenuSection() {
  const { pizzas, status, error } = state.menu;

  // Build the category filters from the current menu data
  const categories = [
    ALL_CATEGORY,
    ...getPizzaCategories(pizzas),
    DRINKS_CATEGORY,
  ];

  // Remember which pizza category is selected
  const [activeCategory, setActiveCategory] = useState(ALL_CATEGORY);
  const [searchQuery, setSearchQuery] = useState("");

  // Allow navigate to another page
  const navigate = useNavigate();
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
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
            />
          </Search>
        </TopRow>

        {/* Display a button for each menu category */}
        <Filters>
          {categories.map((category) => (
            <CategoryButton
              key={category}
              active={activeCategory === category}
              onClick={() => {
                if (category === ALL_CATEGORY) {
                  // Open the full menu page
                  navigate("/menu");
                } else if (category === DRINKS_CATEGORY) {
                  // Open the menu with the Drinks category selected
                  navigate("/menu", {
                    state: { category: DRINKS_CATEGORY },
                  });
                } else {
                  // Filter pizzas on the homepage
                  setActiveCategory(category);
                }
              }}
            >
              {/* Match category labels with the Menu page */}
              {category === ALL_CATEGORY
                ? "All items"
                : getCategoryLabel(category)}
            </CategoryButton>
          ))}
        </Filters>

        {status === "loading" && <MenuStatus>Loading menu...</MenuStatus>}
        {status === "error" && (
          <MenuStatus role="alert">
            {error ?? "Unable to load the menu."}
          </MenuStatus>
        )}

        <Groups>
          {/* First pizza section */}
          <MenuGroup
            pizzas={pizzas}
            searchQuery={searchQuery}
            title="The crowd favourites"
            subtitle="The ones you'll come back for again and again"
            activeCategory={activeCategory}
            start={0}
            limit={4}
          />

          {/* Second pizza section */}
          <MenuGroup
            pizzas={pizzas}
            searchQuery={searchQuery}
            title="A little less ordinary"
            subtitle="New Favourites for your next pizza night"
            activeCategory={activeCategory}
            start={4}
          />
        </Groups>
      </Container>
    </Section>
  );
});
