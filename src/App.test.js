import { render, screen } from "@testing-library/react";
import PrescriptionApp from "./PrescriptionApp";

test("renders app title and queue state", () => {
  render(<PrescriptionApp />);
  expect(
    screen.getByRole("heading", { name: /rx\s*flow/i })
  ).toBeInTheDocument();
  expect(
    screen.getByText(/no queue items match current filters/i)
  ).toBeInTheDocument();
});
