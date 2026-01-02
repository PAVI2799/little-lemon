import { render, screen } from "@testing-library/react";
import App from "./App";
import { BrowserRouter } from "react-router-dom";

test("renders Little Lemon logo", () => {
  render(<App />
  );

  const logoText = screen.getByText(/Little Lemon/i);
  expect(logoText).toBeInTheDocument();
});