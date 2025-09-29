import { render, screen } from "@testing-library/react";
import UserCard from "@/components/userCard";

beforeAll(() => {
  (global.fetch as jest.Mock) = jest.fn(() =>
    Promise.resolve({
      ok: true,
      json: () =>
        Promise.resolve({ id: 1, name: "Alice", email: "alice@example.com" }),
    })
  ) as jest.Mock;
});

afterAll(() => {
  (global.fetch as jest.Mock).mockRestore();
});

describe("UserCard", () => {
  it("renders user data returned by API", async () => {
    render(await UserCard());
    expect(await screen.findByLabelText("user-card")).toBeInTheDocument();
    expect(screen.getByText("Alice")).toBeInTheDocument();
    expect(screen.getByText("alice@example.com")).toBeInTheDocument();
  });

  it("throws on non-200", async () => {
    (global.fetch as jest.Mock).mockImplementationOnce(() =>
      Promise.resolve({ ok: false })
    );

    await expect(UserCard()).rejects.toThrow("Failed to load user");
  });
});
