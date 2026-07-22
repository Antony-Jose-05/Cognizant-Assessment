import { render, screen } from "@testing-library/react";
import CohortDetails from "../CohortDetails";
import { cohortData } from "../Cohort";

describe("Cohort Details Component", () => {
  const cohort = cohortData[0];

  test("should create the component", () => {
    render(<CohortDetails cohort={cohort} />);
    expect(screen.getByTestId("cohort-card")).toBeInTheDocument();
  });

  test("should initialize the props", () => {
    render(<CohortDetails cohort={cohort} />);
    expect(screen.getByTestId("cohort-card")).toHaveAttribute("data-cohort-code", cohort.code);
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
