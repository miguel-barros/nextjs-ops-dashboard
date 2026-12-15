import { render, screen } from "@testing-library/react";
import { StatCard } from "../components/StatCard";

describe("StatCard", () => {
  it("renders the metric label and value", () => {
    render(<StatCard metric={{ id: "orders", label: "Orders today", value: 128, unit: "orders" }} />);
    expect(screen.getByText("Orders today")).toBeInTheDocument();
    expect(screen.getByText(/128/)).toBeInTheDocument();
  });
});
