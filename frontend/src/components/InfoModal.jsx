import { useEffect, useRef } from "react";
import styled from "styled-components";

// Popup window styling
const Modal = styled.dialog`
  width: 90%;
  max-width: 600px;
  max-height: 85vh;
  padding: 30px;
  border: none;
  border-radius: 20px;
  overflow-y: auto;

  /* Dark background behind the popup */
  &::backdrop {
    background: rgba(0, 0, 0, 0.6);
  }
`;

// Popup heading
const Heading = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  margin-bottom: 20px;
`;

// Information content
const Content = styled.div`
  line-height: 1.7;

  p {
    margin-bottom: 16px;
  }

  h3 {
    margin-top: 20px;
    margin-bottom: 8px;
  }
`;

// Close button
const CloseButton = styled.button`
  background: var(--accent);
  color: white;
  border: none;
  border-radius: 10px;
  padding: 10px 20px;
  cursor: pointer;
`;

// Reusable information popup
export function InfoModal({ title, children, onClose }) {
  const modalRef = useRef(null);

  // Open the popup when the component loads
  useEffect(() => {
    modalRef.current?.showModal();
  }, []);

  return (
    <Modal
      ref={modalRef}
      aria-label={title}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <Heading>
        <h2>{title}</h2>
        <CloseButton onClick={onClose} aria-label="Close popup">
          ✕
        </CloseButton>
      </Heading>

      <Content>{children}</Content>

      <CloseButton onClick={onClose}>Close</CloseButton>
    </Modal>
  );
}
