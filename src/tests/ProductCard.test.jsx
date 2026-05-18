import { render, screen, fireEvent } from "@testing-library/react"
import { BrowserRouter } from "react-router-dom"
import { describe, it, expect, vi } from "vitest"
import ProductCard from "../components/ProductCard"

const mockProduct = {
  id: 1,
  name: "The Midnight Library",
  category: "Fiction",
  author: "Matt Haig",
  description: "A novel about infinite possibilities",
  price: 14.99,
  stock: 32,
}

function renderCard(onDelete = vi.fn()) {
  return render(
    <BrowserRouter>
      <ProductCard product={mockProduct} onDelete={onDelete} />
    </BrowserRouter>
  )
}

describe("ProductCard", () => {
  it("renders the product name", () => {
    renderCard()
    expect(screen.getByText("The Midnight Library")).toBeInTheDocument()
  })

  it("renders the product price", () => {
    renderCard()
    expect(screen.getByText("$14.99")).toBeInTheDocument()
  })

  it("renders the category badge", () => {
    renderCard()
    expect(screen.getByText("Fiction")).toBeInTheDocument()
  })

  it("renders the author", () => {
    renderCard()
    expect(screen.getByText("by Matt Haig")).toBeInTheDocument()
  })

  it("calls onDelete when delete is confirmed", () => {
    const onDelete = vi.fn()
    window.confirm = vi.fn(() => true)
    renderCard(onDelete)
    fireEvent.click(screen.getByText("Delete"))
    expect(onDelete).toHaveBeenCalledTimes(1)
  })

  it("does NOT call onDelete when delete is cancelled", () => {
    const onDelete = vi.fn()
    window.confirm = vi.fn(() => false)
    renderCard(onDelete)
    fireEvent.click(screen.getByText("Delete"))
    expect(onDelete).not.toHaveBeenCalled()
  })
})
