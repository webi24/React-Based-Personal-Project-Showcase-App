import { render, screen, fireEvent } from "@testing-library/react"
import { BrowserRouter } from "react-router-dom"
import { describe, it, expect, vi } from "vitest"
import AddProductPage from "../pages/AddProductPage"

function renderForm(onAdd = vi.fn()) {
  return render(
    <BrowserRouter>
      <AddProductPage onAdd={onAdd} />
    </BrowserRouter>
  )
}

describe("AddProductPage", () => {
  it("renders the form heading", () => {
    renderForm()
    expect(screen.getByText("Add New Product")).toBeInTheDocument()
  })

  it("renders all form fields", () => {
    renderForm()
    expect(screen.getByPlaceholderText("e.g. The Alchemist")).toBeInTheDocument()
    expect(screen.getByPlaceholderText("e.g. 12.99")).toBeInTheDocument()
    expect(screen.getByPlaceholderText("e.g. 25")).toBeInTheDocument()
  })

  it("shows alert when required fields are missing", () => {
    window.alert = vi.fn()
    renderForm()
    fireEvent.click(screen.getByText("Add Product"))
    expect(window.alert).toHaveBeenCalledWith("Please fill in name, price, and stock")
  })

  it("calls onAdd with correct data when form is filled", () => {
    const onAdd = vi.fn()
    renderForm(onAdd)
    fireEvent.change(screen.getByPlaceholderText("e.g. The Alchemist"), { target: { value: "Dune" } })
    fireEvent.change(screen.getByPlaceholderText("e.g. 12.99"), { target: { value: "19.99" } })
    fireEvent.change(screen.getByPlaceholderText("e.g. 25"), { target: { value: "10" } })
    fireEvent.click(screen.getByText("Add Product"))
    expect(onAdd).toHaveBeenCalledWith(expect.objectContaining({ name: "Dune", price: 19.99, stock: 10 }))
  })
})