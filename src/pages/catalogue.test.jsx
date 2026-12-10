
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, it, expect, vi } from "vitest";
import Catalogue from "./Catalogue";
import { getProducts } from "../services/api";

vi.mock("../services/api", () => ({
  getProducts: vi.fn(),
}));

describe("Catalogue Component", () => {
  it("displays products fetched from API", async () => {
    getProducts.mockResolvedValue({
      list: [
        {
          _id: "1",
          name: "Test Cooker",
          slug: "test-cooker",
          brand: "Fizzen",
          price: { amount: 247500 },
          primaryMedia: { mediaUrl: "test.jpg" },
        },
      ],
    });

    render(
      <MemoryRouter>
        <Catalogue />
      </MemoryRouter>
    );

    expect(
      await screen.findByText("Test Cooker")
    ).toBeInTheDocument();
  });
});
