import { render, screen } from "@testing-library/react";
import { describe, expect, test } from "vitest";
import CohortDetails from "../components/CohortDetails";
import { cohorts } from "../data/mockData";

describe("Cohort Details Component", () => {
  const cohort = cohorts[0];

  test("should create the component", () => {
    render(<CohortDetails cohort={cohort} />);
    expect(screen.getByTestId("cohort-card")).toBeInTheDocument();
  });

  test("should initialize the props", () => {
    render(<CohortDetails cohort={cohort} />);
    expect(screen.getByTestId("cohort-card")).toHaveAttribute("data-cohort-code", cohort.code);
    expect(screen.getByText(cohort.mentor)).toBeInTheDocument();
  });

  test("should display cohort code in h3", () => {
    render(<CohortDetails cohort={cohort} />);
    expect(screen.getByRole("heading", { level: 3, name: cohort.code })).toBeInTheDocument();
  });

  test("should always render same html", () => {
    const { asFragment } = render(<CohortDetails cohort={cohort} />);
    expect(asFragment()).toMatchSnapshot();
  });
});
