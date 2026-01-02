import { render, screen } from "@testing-library/react";
import BookingForm from "./BookingForm";

test("renders booking form fields", () => {
  render(<BookingForm />);

  expect(screen.getByLabelText(/Name/i)).toBeInTheDocument();
  expect(screen.getByLabelText(/Email/i)).toBeInTheDocument();
  expect(screen.getByLabelText(/Date/i)).toBeInTheDocument();
  expect(screen.getByLabelText(/Time/i)).toBeInTheDocument();
  expect(screen.getByRole("button", { name: /Confirm Booking/i }))
    .toBeInTheDocument();
});