import { screen, render } from "@testing-library/react";
import { Loader } from "./Loader";

describe("Loader", () => {
  test('adds className "smallLoader" if the props smallLoader is provided', () => {
    render(<Loader smallLoader />);

    expect(screen.getByTestId("loader")).toHaveClass("smallLoader");
  });
  test('adds className "loadingScreenLoader" if the props loadingScreenLoader is provided', () => {
    render(<Loader loadingScreenLoader />);

    expect(screen.getByTestId("loader")).toHaveClass("loadingScreenLoader");
  });
});
