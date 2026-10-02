import { render } from "@testing-library/react";
import { Separator } from "./Separator";

describe("Separator", () => {
  test("properly renders Separator with defined text", () => {
    const { container } = render(<Separator>test</Separator>);
    const separator = container.firstChild

    expect(separator).toHaveTextContent('test')
  });
});
