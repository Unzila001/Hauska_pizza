import styled from "styled-components";
import { Link } from "react-router-dom";

export const Main = styled.main`
  padding: 24px 0 64px;
`;

export const PageHeader = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 32px;
  margin-bottom: 34px;

  @media (max-width: 900px) {
    flex-direction: column;
    gap: 20px;
  }
`;

export const BackLink = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 22px;
  color: var(--ink);
  font-size: 13px;
  line-height: 1.4;

  &:hover {
    color: var(--accent);
  }
`;

export const Title = styled.h1`
  margin: 0 0 8px;
  color: var(--ink);
  font-size: clamp(34px, 4vw, 48px);
  font-weight: 600;
  line-height: 1.05;
  letter-spacing: -0.04em;
`;

export const Subtitle = styled.p`
  margin: 0;
  color: var(--muted);
  font-size: 15px;
  line-height: 1.5;
`;

export const Steps = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
  margin: 0;
  padding: 8px 0 0;
  list-style: none;
  color: var(--muted);
  font-size: 12px;
`;

export const Step = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;

export const StepDot = styled.span`
  display: grid;
  place-items: center;
  width: 24px;
  height: 24px;
  border: 1px solid
    ${({ $active }) => ($active ? "var(--accent)" : "var(--muted)")};
  border-radius: 50%;
  background: ${({ $active }) => ($active ? "var(--accent)" : "transparent")};
  color: ${({ $active }) => ($active ? "#fff" : "var(--muted)")};
  font-size: 11px;
  font-weight: 600;
`;

export const StepLabel = styled.span`
  color: ${({ $active }) => ($active ? "var(--ink)" : "var(--muted)")};
  font-weight: ${({ $active }) => ($active ? 600 : 400)};
`;

export const StepLine = styled.span`
  width: 34px;
  height: 1px;
  background: var(--line);

  @media (max-width: 500px) {
    width: 16px;
  }
`;

export const Grid = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) 400px;
  gap: 44px;
  align-items: start;

  @media (max-width: 1050px) {
    grid-template-columns: 1fr;
    gap: 32px;
  }
`;

export const Left = styled.div`
  min-width: 0;
`;

export const SectionHeadingRow = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 16px;
`;

export const SectionTitle = styled.h2`
  margin: 0;
  color: var(--ink);
  font-size: 20px;
  font-weight: 600;
  letter-spacing: -0.02em;
`;

export const CountPill = styled.span`
  padding: 4px 10px;
  border-radius: 999px;
  background: var(--surface-soft);
  color: var(--muted);
  font-size: 11px;
`;

export const Items = styled.div`
  display: flex;
  flex-direction: column;
  gap: 14px;
`;

export const ItemCard = styled.article`
  display: flex;
  gap: 20px;
  padding: 18px;
  border: 1px solid var(--line);
  border-radius: 14px;
  background: var(--surface);

  @media (max-width: 600px) {
    gap: 14px;
    padding: 14px;
  }
`;

export const ItemImage = styled.img`
  width: 104px;
  height: 104px;
  flex: none;
  border-radius: 10px;
  object-fit: cover;

  @media (max-width: 600px) {
    width: 78px;
    height: 78px;
  }
`;

export const ItemBody = styled.div`
  display: flex;
  flex: 1;
  flex-direction: column;
  min-width: 0;
`;

export const ItemTop = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
`;

export const ItemName = styled.h3`
  margin: 0;
  color: var(--ink);
  font-size: 17px;
  font-weight: 600;
  line-height: 1.2;
`;

export const ItemTotal = styled.strong`
  color: var(--ink);
  font-size: 17px;
  font-weight: 600;
  white-space: nowrap;
`;

export const ItemDescription = styled.p`
  margin: 6px 0 0;
  color: var(--muted);
  font-size: 12px;
  line-height: 1.5;
`;

export const ItemOptions = styled.p`
  margin: 10px 0 0;
  color: var(--ink);
  font-size: 12px;
  font-weight: 500;
  line-height: 1.4;
`;

export const ItemBottom = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  margin-top: auto;
  padding-top: 16px;
`;

export const UnitPrice = styled.span`
  color: var(--muted);
  font-size: 12px;
`;

export const ItemActions = styled.div`
  display: flex;
  align-items: center;
  gap: 18px;
`;

export const Quantity = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  height: 34px;
  padding: 3px;
  border-radius: 999px;
  background: var(--surface-soft);
`;

export const QuantityButton = styled.button`
  display: grid;
  place-items: center;
  width: 28px;
  height: 28px;
  border: 0;
  border-radius: 50%;
  background: transparent;
  color: var(--ink);
  font-size: 17px;
  line-height: 1;
  cursor: pointer;

  &:hover {
    background: #fff;
  }

  &:focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: 2px;
  }
`;

export const QuantityValue = styled.span`
  min-width: 16px;
  color: var(--ink);
  font-size: 13px;
  font-weight: 600;
  text-align: center;
`;

export const RemoveButton = styled.button`
  padding: 0;
  border: 0;
  background: none;
  color: var(--muted);
  font: inherit;
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;

  transition: color 160ms ease;

  &:hover {
    color: var(--accent);
    text-decoration: underline;
  }

  &:focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: 3px;
  }
`;

export const NoteBlock = styled.section`
  margin-top: 28px;
`;

export const NoteTitle = styled.h2`
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 0 0 12px;
  color: var(--ink);
  font-size: 18px;
  font-weight: 600;
`;

export const Optional = styled.span`
  color: var(--muted);
  font-size: 12px;
  font-weight: 400;
`;

export const NoteInput = styled.textarea`
  width: 100%;
  min-height: 64px;
  padding: 16px 18px;
  border: 1px solid var(--muted);
  border-radius: 8px;
  background: #f7f3f0;
  color: var(--ink);
  font: inherit;
  font-size: 13px;
  line-height: 1.5;
  outline: none;
  resize: vertical;

  transition:
    border-color 160ms ease,
    box-shadow 160ms ease;

  &::placeholder {
    color: var(--muted);
    opacity: 1;
  }

  &:focus {
    border-color: var(--accent);
    box-shadow: 0 0 0 2px var(--accent);
  }
`;
export const Allergies = styled.p`
  display: flex;
  align-items: flex-start;
  gap: 8px;
  margin: 14px 0 0;
  color: var(--muted);
  font-size: 11px;
  line-height: 1.5;
`;

export const AllergiesAccent = styled.span`
  color: var(--accent);
  font-weight: 500;
`;

export const Drinks = styled.section`
  margin-top: 34px;
`;

export const DrinksTitle = styled.h2`
  margin: 0 0 4px;
  color: var(--ink);
  font-size: 22px;
  font-weight: 600;
  letter-spacing: -0.02em;
`;

export const DrinksSubtitle = styled.p`
  margin: 0 0 16px;
  color: var(--muted);
  font-size: 13px;
`;

export const DrinksGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
  }
`;

export const DrinkCard = styled.article`
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 12px 16px 12px 12px;
  border: 1px solid var(--line);
  border-radius: 12px;
  background: var(--surface);
`;

export const DrinkArt = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 3px;
  width: 54px;
  height: 68px;
  flex: none;
  padding: 4px;
  border-radius: 8px;
  background: linear-gradient(
    145deg,
    ${({ $color }) => $color},
    ${({ $color }) => $color}cc
  );
  color: ${({ $accent }) => $accent};
  font-size: 8px;
  font-weight: 700;
  line-height: 1.1;
  text-align: center;
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.25);
`;

export const ItemDrinkArt = styled(DrinkArt)`
  width: 104px;
  height: 104px;
  font-size: 12px;

  small {
    font-size: 8px;
    font-weight: 500;
  }

  @media (max-width: 600px) {
    width: 78px;
    height: 78px;
    font-size: 10px;
  }
`;

export const DrinkText = styled.div`
  flex: 1;
  min-width: 0;

  h3 {
    margin: 0 0 3px;
    color: var(--ink);
    font-size: 14px;
  }

  p {
    margin: 0;
    color: var(--muted);
    font-size: 11px;
  }
`;

export const DrinkPrice = styled.div`
  margin-top: 7px;
  color: var(--ink);
  font-size: 13px;
  font-weight: 600;
`;

export const AddDrink = styled.button`
  display: grid;
  place-items: center;
  width: 30px;
  height: 30px;
  flex: none;
  border: 0;
  border-radius: 50%;
  background: var(--blush);
  color: var(--accent);
  font-size: 20px;
  line-height: 1;
  cursor: pointer;

  &:hover {
    background: var(--blush-strong);
  }

  &:focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: 2px;
  }
`;

export const Summary = styled.aside`
  position: sticky;
  top: 24px;
  padding: 26px;
  border-radius: 24px;
  background: var(--blush);

  @media (max-width: 1050px) {
    position: static;
  }

  @media (max-width: 600px) {
    padding: 20px;
    border-radius: 18px;
  }
`;

export const SummaryTitle = styled.h2`
  margin: 0 0 20px;
  color: var(--ink);
  font-size: 23px;
  font-weight: 600;
  letter-spacing: -0.02em;
`;

export const TypeToggle = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4px;
  padding: 4px;
  border-radius: 999px;
  background: #fff;
`;

export const TypeButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  height: 36px;
  border: 0;
  border-radius: 999px;
  background: ${({ $active }) => ($active ? "var(--ink)" : "transparent")};
  color: ${({ $active }) => ($active ? "#fff" : "var(--ink)")};
  font: inherit;
  font-size: 12px;
  font-weight: ${({ $active }) => ($active ? 600 : 500)};
  cursor: pointer;
  /* Show when delivery or pickup is unavailable */
  &:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }
`;

export const PlanInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 15px;
  margin-top: 20px;
`;

export const PlanRow = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  color: var(--ink);
  font-size: 12px;
  line-height: 1.5;
`;

export const PlanIcon = styled.span`
  flex: none;
  padding-top: 1px;
`;

export const PlanMain = styled.div`
  strong {
    display: block;
    color: var(--ink);
    font-size: 12px;
    font-weight: 600;
  }

  span {
    display: block;
    margin-top: 2px;
    color: var(--muted);
    font-size: 11px;
  }
`;

export const Divider = styled.hr`
  margin: 22px 0;
  border: 0;
  border-top: 1px solid rgba(22, 18, 15, 0.12);
`;

export const SummaryRows = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

export const SummaryRow = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 16px;
  color: var(--muted);
  font-size: 12px;

  strong {
    color: var(--ink);
    font-weight: 600;
  }
`;

export const FeeNote = styled.p`
  margin: 8px 0 0;
  color: var(--muted);
  font-size: 11px;
  line-height: 1.4;
`;

export const MinimumOrderNotice = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 10px;
  margin-top: 16px;
  padding: 12px 14px;
  border: 1px solid
    ${({ $met }) =>
      $met ? "rgba(6, 118, 71, 0.22)" : "rgba(181, 31, 68, 0.24)"};
  border-radius: 12px;
  background: ${({ $met }) => ($met ? "#f2fbf5" : "#fff6f7")};
`;

export const MinimumOrderIcon = styled.span`
  display: inline-flex;
  flex: none;
  padding-top: 1px;
  color: ${({ $met }) => ($met ? "#067647" : "#b51f44")};
`;

export const MinimumOrderCopy = styled.div`
  min-width: 0;
  color: var(--ink);
  font-size: 13px;
  line-height: 1.5;

  strong {
    display: block;
    font-size: 14px;
    font-weight: 600;
  }

  span {
    display: block;
    margin-top: 4px;
    color: var(--muted);
    font-size: 13px;
  }
`;

export const TotalRow = styled.div`
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 16px;
  margin-top: 24px;

  span {
    color: var(--ink);
    font-size: 16px;
    font-weight: 600;
  }

  strong {
    color: var(--ink);
    font-size: 24px;
    font-weight: 600;
  }
`;

export const Vat = styled.p`
  margin: 4px 0 18px;
  color: var(--muted);
  font-size: 10px;
`;

export const CheckoutButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  width: 100%;
  height: 46px;
  border: 0;
  border-radius: 999px;
  background: var(--accent);
  color: #fff;
  font: inherit;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 160ms ease;

  &:hover {
    background: var(--accent-hover);
  }

  &:disabled {
    cursor: wait;
    opacity: 0.65;
  }

  &:focus-visible {
    outline: 2px solid var(--ink);
    outline-offset: 3px;
  }
`;

export const CheckoutNote = styled.p`
  margin: 10px 0 0;
  color: #b51f44;
  font-size: 11px;
  line-height: 1.45;
  text-align: center;
`;

export const Secure = styled.p`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  margin: 12px 0 0;
  color: var(--muted);
  font-size: 10px;
`;

export const Promo = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  margin-top: 18px;
  padding: 0 8px;
`;

export const PromoIcon = styled.span`
  display: grid;
  place-items: center;
  width: 38px;
  height: 38px;
  flex: none;
  border-radius: 50%;
  background: #fff;
  color: var(--accent);
`;

export const PromoText = styled.div`
  strong {
    display: block;
    color: var(--ink);
    font-size: 12px;
    font-weight: 600;
  }

  span {
    display: block;
    margin-top: 2px;
    color: var(--muted);
    font-size: 11px;
    line-height: 1.4;
  }
`;

export const EmptyCard = styled.section`
  padding: 64px 24px;
  border: 1px solid var(--line);
  border-radius: 16px;
  text-align: center;
`;

export const EmptyTitle = styled.h2`
  margin: 0 0 8px;
  color: var(--ink);
  font-size: 26px;
  font-weight: 600;
`;

export const EmptyText = styled.p`
  margin: 0 0 22px;
  color: var(--muted);
  font-size: 14px;
`;

export const EmptyLink = styled(Link)`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 44px;
  padding: 0 20px;
  border-radius: 999px;
  background: var(--ink);
  color: #fff;
  font-size: 13px;
  font-weight: 600;

  &:hover {
    background: #2b2521;
  }
`;
