import React, { useEffect, useState } from "react";
import AppLayout from "../common/AppLayout";
import "./Stock.css";
import { stockApiService } from "../../services/stockApi";

const STOCK_STORAGE_KEY = "salesManagementStockItems";

const getInitialStockItems = () => {
    const storedItems = localStorage.getItem(STOCK_STORAGE_KEY);

    if (!storedItems) {
        return [];
    }

    try {
        const parsedItems = JSON.parse(storedItems);
        return Array.isArray(parsedItems) ? parsedItems : [];
    } catch {
        localStorage.removeItem(STOCK_STORAGE_KEY);
        return [];
    }
};

const emptyForm = {
    productName: "",
    description: "",
    category: "",
    vendorName: "",
    buyingPrice: "",
    user: ""
};

export default function Stock({ user, dispatch, sidebarCollapsed, onToggleSidebar, stock }) {
    const [stockItems, setStockItems] = useState(getInitialStockItems);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [formData, setFormData] = useState(emptyForm);
    const [submissionError, setSubmissionError] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);

    useEffect(() => {
        localStorage.setItem(STOCK_STORAGE_KEY, JSON.stringify(stockItems));
    }, [stockItems]);

    const closeModal = () => {
        setIsModalOpen(false);
        setFormData(emptyForm);
        setSubmissionError("");
    };

    const handleModalKeyDown = (event) => {
        if (event.key === "Escape") {
            closeModal();
        }
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        setSubmissionError("");
        setIsSubmitting(true);

        try {
            const userId = user.userId ?? user.id;
            const product = {
                ...formData,
                ...(userId != null ? { user: { userId: userId } } : {}),
            };
            const response = await stockApiService.addStock(product);
            const savedProduct = {
                ...product,
                ...response.data,
                id: response.data?.id ?? `${Date.now()}`,
                buyingPrice: Number(response.data?.buyingPrice ?? formData.buyingPrice),
            };
            setStockItems((items) => [savedProduct, ...items]);
            dispatch({
                type: "ADD_STOCK",
                payload: savedProduct,
            });
            closeModal();
        } catch (error) {
            console.error('Failed to add product:', error);
            setSubmissionError("Unable to add product. Check the backend connection and try again.");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <AppLayout
            user={user}
            dispatch={dispatch}
            sidebarCollapsed={sidebarCollapsed}
            onToggleSidebar={onToggleSidebar}
        >
            <section className="stock-page">
                <header className="stock-page-header">
                    <h1 className="stock-page-title">Main Stock Area</h1>
                    <button
                        type="button"
                        className="stock-new-button"
                        onClick={() => setIsModalOpen(true)}
                    >
                        <span aria-hidden="true">+</span>
                        New stock
                    </button>
                </header>

                <div className="stock-table-card">
                    <div className="stock-table-scroll">
                        <table className="stock-table">
                            <thead>
                                <tr>
                                    <th scope="col">Product name</th>
                                    <th scope="col">Description</th>
                                    <th scope="col">Category</th>
                                    <th scope="col">Vendor name</th>
                                    <th scope="col">Buying price</th>
                                </tr>
                            </thead>
                            <tbody>
                                {stockItems.length > 0 ? (
                                    stockItems.map((item) => (
                                        <tr key={item.id}>
                                            <td>{item.productName}</td>
                                            <td>{item.description}</td>
                                            <td>{item.category}</td>
                                            <td>{item.vendorName}</td>
                                            <td>{item.buyingPrice.toFixed(2)}</td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td className="stock-empty-state" colSpan="5">
                                            No stock added yet. Select New stock to add a product.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </section>

            {isModalOpen && (
                <div
                    className="stock-modal-backdrop"
                    onClick={(event) => {
                        if (event.target === event.currentTarget) {
                            closeModal();
                        }
                    }}
                    onKeyDown={handleModalKeyDown}
                >
                    <section
                        className="stock-modal"
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="stock-modal-title"
                    >
                        <header className="stock-modal-header">
                            <div>
                                <h2 id="stock-modal-title">Add stock</h2>
                                <p>Enter the details for this product.</p>
                            </div>
                            <button
                                type="button"
                                className="stock-modal-close"
                                aria-label="Close"
                                onClick={closeModal}
                            >
                                <svg viewBox="0 0 20 20" aria-hidden="true">
                                    <path d="m5 5 10 10M15 5 5 15" />
                                </svg>
                            </button>
                        </header>

                        <form onSubmit={handleSubmit}>
                            {submissionError && <p className="stock-form-error" role="alert">{submissionError}</p>}
                            <div className="stock-form-grid">
                                <label className="stock-form-field" htmlFor="stock-product-name">
                                    Product name
                                    <input
                                        autoFocus
                                        id="stock-product-name"
                                        name="productName"
                                        type="text"
                                        value={formData.productName}
                                        onChange={(event) => setFormData({
                                            ...formData,
                                            productName: event.target.value,
                                        })}
                                        required
                                    />
                                </label>

                                <label className="stock-form-field" htmlFor="stock-category">
                                    Category
                                    <input
                                        id="stock-category"
                                        name="category"
                                        type="text"
                                        value={formData.category}
                                        onChange={(event) => setFormData({
                                            ...formData,
                                            category: event.target.value,
                                        })}
                                        required
                                    />
                                </label>

                                <label className="stock-form-field stock-form-field-wide" htmlFor="stock-description">
                                    Description
                                    <textarea
                                        id="stock-description"
                                        name="description"
                                        rows="2"
                                        value={formData.description}
                                        onChange={(event) => setFormData({
                                            ...formData,
                                            description: event.target.value,
                                        })}
                                        required
                                    />
                                </label>

                                <label className="stock-form-field" htmlFor="stock-vendor-name">
                                    Vendor name
                                    <input
                                        id="stock-vendor-name"
                                        name="vendorName"
                                        type="text"
                                        value={formData.vendorName}
                                        onChange={(event) => setFormData({
                                            ...formData,
                                            vendorName: event.target.value,
                                        })}
                                        required
                                    />
                                </label>

                                <label className="stock-form-field" htmlFor="stock-buying-price">
                                    Buying price
                                    <input
                                        id="stock-buying-price"
                                        name="buyingPrice"
                                        type="number"
                                        min="0"
                                        step="0.01"
                                        value={formData.buyingPrice}
                                        onChange={(event) => setFormData({
                                            ...formData,
                                            buyingPrice: event.target.value,
                                        })}
                                        required
                                    />
                                </label>
                            </div>

                            <footer className="stock-modal-actions">
                                <button type="button" className="stock-cancel-button" onClick={closeModal} disabled={isSubmitting}>
                                    Cancel
                                </button>
                                <button type="submit" className="stock-submit-button" disabled={isSubmitting}>
                                    {isSubmitting ? "Adding..." : "Add stock"}
                                </button>
                            </footer>
                        </form>
                    </section>
                </div>
            )}
        </AppLayout>
    );
}
