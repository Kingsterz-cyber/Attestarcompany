import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { SocialProof } from "../components/social-proof";

describe("SocialProof", () => {
  it("moves between experiences and keeps sample feedback clearly labeled", () => {
    render(<SocialProof />);

    expect(screen.getByText(/We needed replacement generator parts/)).toBeInTheDocument();
    expect(
      screen.getByText("Illustrative content, not verified customer feedback."),
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Next experience" }));
    expect(screen.getByText(/Attestar helped us check a filter part number/)).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Previous experience" }));
    expect(screen.getByText(/We needed replacement generator parts/)).toBeInTheDocument();
  });

  it("wraps around and offers direct access to every experience", () => {
    render(<SocialProof />);

    fireEvent.click(screen.getByRole("button", { name: "Previous experience" }));
    expect(
      screen.getByText(/We had several questions about generator components/),
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Show experience 3 of 6" }));
    expect(
      screen.getByText(/We were looking for generator maintenance products/),
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Talk to our team" })).toHaveAttribute(
      "href",
      "#contact",
    );
  });
});
