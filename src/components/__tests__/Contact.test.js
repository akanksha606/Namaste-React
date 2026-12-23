import { render, screen } from "@testing-library/react";
import Contact from "../Contact";
import "@testing-library/jest-dom"

describe("Contact component", () => {

it("renders Contact component", () => {  //it and test keyword are same
    render(<Contact />);
    const headingElement = screen.getByRole("heading");
    expect(headingElement).toBeInTheDocument();
 });

 test("renders button in the contact component", () => {  
    render(<Contact />);
    const buttonElement = screen.getByRole("button");
    expect(buttonElement).toBeInTheDocument();
 });

  test("renders text send in the contact component", () => {  
    render(<Contact />);
    const sendText = screen.getByText("Send");
    expect(sendText).toBeInTheDocument();
 });

 test("renders input name in the contact component", () => {  
    render(<Contact />);
    const nameInput = screen.getByPlaceholderText("Your Name");
    expect(nameInput).toBeInTheDocument();
 });

  test("should render 2 input boxes in the contact component", () => {  
    render(<Contact />);
    const inputBoxes = screen.getAllByRole("textbox");
    expect(inputBoxes.length).toBe(2);
 });


});
