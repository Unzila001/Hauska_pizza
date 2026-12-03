import { Fragment } from "react";
import { Step, StepDot, StepLabel, StepLine, Steps } from "./cartStyles";

const steps = ["Cart", "Checkout", "Enjoy"];

export function CheckoutSteps({ current }) {
  return (
    <Steps as="ol" aria-label="Checkout progress">
      {steps.map((step, index) => {
        const active = step === current;

        return (
          <Fragment key={step}>
            {index > 0 && <StepLine as="li" aria-hidden="true" />}
            <Step as="li" aria-current={active ? "step" : undefined}>
              <StepDot $active={active} aria-hidden="true">
                {index + 1}
              </StepDot>
              <StepLabel $active={active}>{step}</StepLabel>
            </Step>
          </Fragment>
        );
      })}
    </Steps>
  );
}
