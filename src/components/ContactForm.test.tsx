import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import emailjs from "@emailjs/browser";
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import ContactForm from "./ContactForm";

vi.mock("@emailjs/browser", () => ({ default: { send: vi.fn() } }));
vi.mock("react-google-recaptcha", () => ({
  default: ({ onChange }: { onChange: (token: string | null) => void }) => (
    <>
      <button type="button" onClick={() => onChange("token")}>
        Solve captcha
      </button>
      <button type="button" onClick={() => onChange(null)}>
        Expire captcha
      </button>
    </>
  ),
}));

const send = vi.mocked(emailjs.send);
const click = (name: string) => userEvent.click(screen.getByRole("button", { name }));
const fillForm = async () => {
  await userEvent.type(screen.getByLabelText("Name"), "Sam");
  await userEvent.type(screen.getByLabelText("Email"), "sam@example.com");
  await userEvent.type(screen.getByLabelText("Your Message"), "Hello there");
};

beforeEach(() => {
  send.mockReset();
  render(<ContactForm />);
});
afterEach(cleanup);

test("shows inline errors, focuses the first one and sends nothing", async () => {
  await click("Submit");
  expect(screen.getByText("Enter your name.")).toBeTruthy();
  expect(screen.getByText("Enter a valid email address.")).toBeTruthy();
  expect(screen.getByText("Write at least 6 characters.")).toBeTruthy();
  expect(document.activeElement).toBe(screen.getByLabelText("Name"));
  expect(send).not.toHaveBeenCalled();
});

test("needs a captcha that has not expired", async () => {
  await fillForm();
  await click("Solve captcha");
  await click("Expire captcha");
  await click("Submit");
  expect(screen.getByRole("status").textContent).toContain("captcha");
  expect(send).not.toHaveBeenCalled();
});

test("sends the message and clears the form", async () => {
  send.mockResolvedValue({ status: 200, text: "OK" });
  await fillForm();
  await click("Solve captcha");
  await click("Submit");
  expect(await screen.findByText(/message was sent/)).toBeTruthy();
  expect(send.mock.calls[0][2]).toMatchObject({
    from_name: "Sam",
    from_email: "sam@example.com",
    message: "Hello there",
    "g-recaptcha-response": "token",
  });
  expect(screen.getByLabelText<HTMLInputElement>("Name").value).toBe("");

  await click("Submit");
  expect(screen.getByRole("status").textContent).toBe("");
});

test("keeps the message when sending fails", async () => {
  vi.spyOn(console, "error").mockImplementation(() => {});
  send.mockRejectedValue(new Error("offline"));
  await fillForm();
  await click("Solve captcha");
  await click("Submit");
  expect(await screen.findByText(/was not sent/)).toBeTruthy();
  expect(screen.getByLabelText<HTMLTextAreaElement>("Your Message").value).toBe("Hello there");
});
