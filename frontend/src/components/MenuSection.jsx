import styled from "styled-components";
import { TextButton } from "@hauska/ActionButton";
import { Circle, Container } from "@hauska/Skeleton";

import { Link } from "react-router-dom";

// UseRef references the slider element
// useState stores the current scroll progress
import { useEffect, useRef, useState } from "react";

import { observer } from "mobx-react-lite";
import { state } from "@hauska/state";
import { ChevronIcon } from "@hauska/icons";
import { AddToCartButton } from "@hauska/cart/AddToCartButton";
import { FavoriteButton } from "@hauska/favorites/FavoriteButton";
import { CategoryButton } from "@hauska/CategoryButton";
import {
  ALL_CATEGORY,
  DRINKS_CATEGORY,
  getMenuCategories,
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
  align-items: center;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 26px;

  /* Mobile layout */
  @media (max-width: 760px) {
    /* Allow category buttons to move onto the next row */
    flex-wrap: wrap;

    /* Reduce spacing between buttons on smaller screens */
    gap: 8px;

    /* Reduce spacing above the category buttons */
    margin-top: 20px;

    /* Reduce View menu link padding on mobile */
    & > a {
      padding: 8px 4px;
      font-size: 13px;
      white-space: nowrap;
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

const ItemImage = styled.img`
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

function MenuCard({ item }) {
  return (
    <Card>
      <Media>
        {item.image ? (
          <ItemImage
            src={item.image}
            alt={item.name}
            loading="lazy"
            decoding="async"
          />
        ) : (
          <MissingImage
            role="img"
            aria-label={`${item.name} photo unavailable`}
          >
            Photo unavailable
          </MissingImage>
        )}

        {item.tag && item.tag !== item.category && (
          <MediaTag>{item.tag}</MediaTag>
        )}

        <FavoriteButton menuItemId={item.id} label={item.name} />
      </Media>
      <CardBody>
        <h3>{item.name}</h3>
        <p>{item.description}</p>
      </CardBody>

      <CardFooter>
        <strong>{item.price}</strong>
        <AddToCartButton menuItemId={item.id} label={item.name} />
      </CardFooter>
    </Card>
  );
}

function MenuGroup({ items, title, subtitle, emptyMessage }) {
  // Store the slider's current progress (0 = beginning)
  const slideRef = useRef(null);

  // Remember whether the user is dragging the progress bar
  const isDragging = useRef(false);

  const [scrollProgress, setScrollProgress] = useState(0);
  const [canScroll, setCanScroll] = useState(false);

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
  }, [items.length]);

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
          {subtitle && <GroupSubtitle>{subtitle}</GroupSubtitle>}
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
        {items.length === 0 && <p>{emptyMessage}</p>}
        {items.map((item) => (
          <MenuCard key={item.id} item={item} />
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
  const { pizzas, drinks, status, error } = state.menu;
  const categories = getMenuCategories(pizzas);

  const [activeCategory, setActiveCategory] = useState(ALL_CATEGORY);
  const [searchQuery, setSearchQuery] = useState("");

  const allItemsSelected = activeCategory === ALL_CATEGORY;
  const drinksSelected = activeCategory === DRINKS_CATEGORY;
  const query = searchQuery.trim().toLowerCase();
  const matchesSearch = (item) =>
    `${item.name} ${item.description}`.toLowerCase().includes(query);
  const filteredPizzas = drinksSelected
    ? []
    : pizzas.filter(
        (pizza) =>
          (allItemsSelected || pizza.category === activeCategory) &&
          matchesSearch(pizza),
      );
  const filteredDrinks =
    allItemsSelected || drinksSelected ? drinks.filter(matchesSearch) : [];
  const showPizzas =
    !drinksSelected &&
    (filteredPizzas.length > 0 || filteredDrinks.length === 0);

  return (
    <Section aria-label="Menu">
      <Container>
        <TopRow>
          <Title>What are you craving?</Title>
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

        <Filters>
          {categories.map(({ label, value }) => (
            <CategoryButton
              key={value}
              active={activeCategory === value}
              aria-pressed={activeCategory === value}
              onClick={() => setActiveCategory(value)}
            >
              {label}
            </CategoryButton>
          ))}
          <TextButton as={Link} to="/menu">
            View menu
          </TextButton>
        </Filters>

        {status === "loading" && <MenuStatus>Loading menu...</MenuStatus>}
        {status === "error" && (
          <MenuStatus role="alert">
            {error ?? "Unable to load the menu."}
          </MenuStatus>
        )}

        <Groups>
          {showPizzas && (
            <MenuGroup
              items={filteredPizzas.slice(0, 4)}
              title="The crowd favourites"
              subtitle="The ones you'll come back for again and again"
              emptyMessage={
                query
                  ? "No items match your search"
                  : "No items available in this category yet"
              }
            />
          )}
          {filteredPizzas.length > 4 && (
            <MenuGroup
              items={filteredPizzas.slice(4)}
              title="A little less ordinary"
              subtitle="New Favourites for your next pizza night"
            />
          )}
          {(drinksSelected || filteredDrinks.length > 0) && (
            <MenuGroup
              items={filteredDrinks}
              title="Drinks"
              emptyMessage={
                query
                  ? "No drinks match your search"
                  : "No drinks available yet"
              }
            />
          )}
        </Groups>
      </Container>
    </Section>
  );
});
