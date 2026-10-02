import { render, screen, fireEvent } from "@testing-library/react";
import { Button } from "./Button";
import { MemoryRouter } from "react-router-dom";

describe("Button", () => {
  test("properly displays text in the button", () => {
    const exampleText = "hello123";

    render(<Button>{exampleText}</Button>);
    expect(screen.getByRole("button")).toHaveTextContent("hello123");
  });

  test('renders link instead of button when "to" props is provided', () => {
    render(
      <MemoryRouter>
        <Button to="/login">test</Button>
      </MemoryRouter>,
    );

    expect(screen.getByRole("link")).toHaveAttribute("href", "/login");
  });

  test('add additional className "extraPadding" when "hasExtraPadding" props is provided', () => {
    render(<Button hasExtraPadding>test</Button>);

    expect(screen.getByRole("button")).toHaveClass("extraPadding");
  });

  test('add additional className "margin" when "hasExtraMargin" props is provided', () => {
    render(<Button hasExtraMargin>test</Button>);

    expect(screen.getByRole("button")).toHaveClass("margin");
  });

  test('add additional className "fullWidth" when "fullWidth" props is provided', () => {
    render(<Button fullWidth>test</Button>);

    expect(screen.getByRole("button")).toHaveClass("fullWidth");
  });

  test('add additional className "purple" when "purple" props is provided', () => {
    render(<Button purple>test</Button>);

    expect(screen.getByRole("button")).toHaveClass("purple");
  });

  test('add additional className "disabled" when "disabled" props is provided', () => {
    render(<Button disabled>test</Button>);

    expect(screen.getByRole("button")).toHaveClass("disabled");
  });

  test('properly displays defined type if the "type" props is provided', () => {
    render(<Button type="submit">test</Button>);
    expect(screen.getByRole("button")).toHaveAttribute("type", "submit");
  });

  test("triggers onClickCallback when the button is clicked", () => {
    const onClickCallback = jest.fn();

    render(<Button onClick={onClickCallback}>test</Button>);
    fireEvent.click(screen.getByRole("button"));

    expect(onClickCallback).toHaveBeenCalled();
  });

  test('applies custom class when "className" props is provided', () => {
    render(<Button className="custom-class">test</Button>);

    expect(screen.getByRole("button")).toHaveClass("custom-class");
  });
});
