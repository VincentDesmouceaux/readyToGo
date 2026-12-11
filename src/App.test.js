import "@testing-library/jest-dom";
import { render, screen } from "@testing-library/react";
import App from "./App";

test("renders the three ON and OFF controls", () => {
  render(<App />);

  expect(
    screen.getAllByRole("button", { name: /^ON$/i })
  ).toHaveLength(3);

  expect(
    screen.getAllByRole("button", { name: /^OFF$/i })
  ).toHaveLength(3);

  expect(
    screen.getByRole("button", { name: /no way/i })
  ).toBeInTheDocument();
});
