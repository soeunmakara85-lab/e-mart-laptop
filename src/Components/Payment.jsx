import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { sendOrderToTelegram } from "../utils/telegram";

function Payment() {
  const navigate = useNavigate();

  const [cartItems, setCartItems] = useState([]);
  const [paymentMethod, setPaymentMethod] = useState("aba");

  const [orderSuccess, setOrderSuccess] = useState(false);
  const [orderNumber, setOrderNumber] = useState("");
  const [orderDate, setOrderDate] = useState("");
  const [finalTotal, setFinalTotal] = useState(0);
  const [paymentStatus, setPaymentStatus] = useState("Unverified");

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const [customer, setCustomer] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
    address: "",
    city: "Phnom Penh",
    note: "",
  });

  useEffect(() => {
    try {
      const savedCart = JSON.parse(
        localStorage.getItem("laptophub-cart") || "[]"
      );
      setCartItems(Array.isArray(savedCart) ? savedCart : []);
    } catch (error) {
      console.error("Load cart error:", error);
      setCartItems([]);
    }
  }, []);

  const totalItems = useMemo(
    () => cartItems.reduce((t, i) => t + Number(i.quantity || 0), 0),
    [cartItems]
  );

  const subtotal = useMemo(
    () =>
      cartItems.reduce(
        (t, i) => t + Number(i.price || 0) * Number(i.quantity || 0),
        0
      ),
    [cartItems]
  );

  const deliveryFee = 0;
  const total = subtotal + deliveryFee;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCustomer((p) => ({ ...p, [name]: value }));
    setSubmitError("");
  };

  const validateCustomer = () => {
    if (
      !customer.firstName.trim() ||
      !customer.lastName.trim() ||
      !customer.phone.trim() ||
      !customer.address.trim() ||
      !customer.city.trim()
    ) {
      return "Please complete all required customer information.";
    }
    if (customer.phone.trim().length < 6) {
      return "Please enter a valid phone number.";
    }
    if (
      customer.email.trim() &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customer.email.trim())
    ) {
      return "Please enter a valid email address.";
    }
    return "";
  };

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;
    setSubmitError("");

    if (!cartItems.length) {
      setSubmitError("Your cart is empty.");
      return;
    }

    const customerError = validateCustomer();
    if (customerError) {
      setSubmitError(customerError);
      return;
    }

    const invalidProduct = cartItems.some((item) => {
      const price = Number(item.price);
      const quantity = Number(item.quantity);
      return (
        !item.name ||
        !Number.isFinite(price) ||
        !Number.isFinite(quantity) ||
        price < 0 ||
        quantity <= 0 ||
        !Number.isInteger(quantity)
      );
    });
    if (invalidProduct) {
      setSubmitError("Your cart contains invalid product information.");
      return;
    }

    setIsSubmitting(true);

    const newOrderNumber = "LH-" + Date.now().toString().slice(-8);
    const createdAt = new Date().toISOString();

    const order = {
      orderNumber: newOrderNumber,
      customer: {
        firstName: customer.firstName.trim(),
        lastName: customer.lastName.trim(),
        phone: customer.phone.trim(),
        email: customer.email.trim(),
        address: customer.address.trim(),
        city: customer.city.trim(),
        note: customer.note.trim(),
      },
      paymentMethod,
      items: cartItems.map((item) => ({
        id: item.id == null ? null : String(item.id),
        name: item.name,
        price: Number(item.price),
        quantity: Number(item.quantity),
        image: item.image || "",
      })),
      subtotal: Number(subtotal.toFixed(2)),
      deliveryFee: Number(deliveryFee.toFixed(2)),
      total: Number(total.toFixed(2)),
      createdAt,
    };

    try {
      const result = await sendOrderToTelegram(order);

      const completedOrder = {
        ...order,
        status: "Pending",
        paymentStatus: result.paymentStatus,
        telegramMessageId: result.message_id,
      };

      let previousOrders = [];
      try {
        previousOrders = JSON.parse(
          localStorage.getItem("laptophub-orders") || "[]"
        );
      } catch {
        previousOrders = [];
      }
      if (!Array.isArray(previousOrders)) previousOrders = [];

      localStorage.setItem(
        "laptophub-orders",
        JSON.stringify([...previousOrders, completedOrder])
      );
      localStorage.setItem(
        "laptophub-order",
        JSON.stringify(completedOrder)
      );

      setOrderNumber(newOrderNumber);
      setOrderDate(new Date(createdAt).toLocaleString());
      setFinalTotal(Number(total.toFixed(2)));
      setPaymentStatus(result.paymentStatus);

      localStorage.removeItem("laptophub-cart");
      setCartItems([]);
      window.dispatchEvent(new Event("cart-updated"));

      setOrderSuccess(true);
    } catch (error) {
      console.error("Place order error:", error);

      if (error.name === "AbortError") {
        setSubmitError("Request timed out. Please try again.");
      } else if (error instanceof TypeError) {
        setSubmitError(
          "Cannot reach Telegram. Check your internet connection."
        );
      } else {
        setSubmitError(
          error.message || "Unable to place your order. Please try again."
        );
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  if (orderSuccess) {
    return (
      <div className="min-h-screen bg-gray-50 px-4 pt-32 pb-20">
        <div className="mx-auto max-w-xl rounded-3xl border border-gray-200 bg-white p-8 text-center shadow-sm">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-green-100 text-4xl text-green-600">
            ✓
          </div>

          <h1 className="mt-6 text-3xl font-bold">Order Placed!</h1>

          <p className="mt-3 text-gray-500">
            Thank you for shopping with LAPTOPHUB. Your order has been sent to
            our team on Telegram.
          </p>

          <div className="mt-8 rounded-2xl bg-gray-50 p-5 text-left">
            <p className="text-sm text-gray-500">Order Number</p>
            <p className="mt-1 text-xl font-bold">{orderNumber}</p>

            <div className="mt-4 flex justify-between gap-4">
              <span className="text-gray-500">Date</span>
              <span className="text-right font-semibold">{orderDate}</span>
            </div>

            <div className="mt-3 flex justify-between gap-4">
              <span className="text-gray-500">Customer</span>
              <span className="text-right font-semibold">
                {customer.firstName} {customer.lastName}
              </span>
            </div>

            <div className="mt-3 flex justify-between gap-4">
              <span className="text-gray-500">Payment</span>
              <span className="text-right font-semibold">
                {paymentMethod === "aba" ? "ABA KHQR" : "Cash on Delivery"}
              </span>
            </div>

            <div className="mt-3 flex justify-between gap-4">
              <span className="text-gray-500">Payment Status</span>
              <span className="text-right font-semibold text-orange-600">
                {paymentStatus}
              </span>
            </div>

            <div className="mt-3 flex justify-between border-t pt-4">
              <span className="font-semibold">Total</span>
              <span className="text-xl font-bold">
                ${finalTotal.toFixed(2)}
              </span>
            </div>
          </div>

          <p className="mt-5 text-sm text-gray-400">
            LAPTOPHUB has received your order information.
          </p>

          <button
            onClick={() => navigate("/products")}
            className="mt-7 w-full rounded-xl bg-black px-6 py-4 font-semibold text-white transition hover:bg-gray-800"
          >
            Continue Shopping
          </button>

          <button
            onClick={() => navigate("/")}
            className="mt-3 w-full rounded-xl border border-gray-200 px-6 py-4 font-semibold transition hover:bg-gray-50"
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 px-4 pb-20 pt-32 text-gray-900">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gray-400">
            LAPTOPHUB / CHECKOUT
          </p>
          <h1 className="mt-3 text-3xl font-bold md:text-4xl">
            Payment & Checkout
          </h1>
          <p className="mt-3 text-gray-500">
            Complete your information to place your order.
          </p>
        </div>

        {cartItems.length === 0 ? (
          <div className="rounded-3xl border border-gray-200 bg-white px-6 py-16 text-center">
            <div className="text-5xl">🛒</div>
            <h2 className="mt-5 text-2xl font-bold">Your Cart is Empty</h2>
            <p className="mt-2 text-gray-500">
              Please select products before checkout.
            </p>
            <button
              onClick={() => navigate("/products")}
              className="mt-7 rounded-xl bg-black px-8 py-4 font-semibold text-white hover:bg-gray-800"
            >
              Browse Products
            </button>
          </div>
        ) : (
          <form onSubmit={handlePlaceOrder}>
            <div className="grid gap-8 lg:grid-cols-[1.3fr_0.8fr]">
              <div className="space-y-7">
                <section className="rounded-2xl border border-gray-200 bg-white p-6 md:p-8">
                  <div className="mb-6">
                    <h2 className="text-xl font-bold">Customer Information</h2>
                    <p className="mt-1 text-sm text-gray-500">
                      Enter your personal and delivery information.
                    </p>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label className="mb-2 block text-sm font-semibold">
                        First Name *
                      </label>
                      <input
                        type="text"
                        name="firstName"
                        value={customer.firstName}
                        onChange={handleChange}
                        placeholder="First name"
                        required
                        maxLength={100}
                        className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:border-black"
                      />
                    </div>
                    <div>
                      <label className="mb-2 block text-sm font-semibold">
                        Last Name *
                      </label>
                      <input
                        type="text"
                        name="lastName"
                        value={customer.lastName}
                        onChange={handleChange}
                        placeholder="Last name"
                        required
                        maxLength={100}
                        className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:border-black"
                      />
                    </div>
                  </div>

                  <div className="mt-5">
                    <label className="mb-2 block text-sm font-semibold">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={customer.phone}
                      onChange={handleChange}
                      placeholder="Enter your phone number"
                      required
                      maxLength={30}
                      className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:border-black"
                    />
                  </div>

                  <div className="mt-5">
                    <label className="mb-2 block text-sm font-semibold">
                      Email Address
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={customer.email}
                      onChange={handleChange}
                      placeholder="example@gmail.com"
                      maxLength={150}
                      className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:border-black"
                    />
                  </div>

                  <div className="mt-5">
                    <label className="mb-2 block text-sm font-semibold">
                      Delivery Address *
                    </label>
                    <textarea
                      name="address"
                      value={customer.address}
                      onChange={handleChange}
                      placeholder="House number, street, village..."
                      rows="3"
                      required
                      maxLength={500}
                      className="w-full resize-none rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:border-black"
                    />
                  </div>

                  <div className="mt-5">
                    <label className="mb-2 block text-sm font-semibold">
                      City / Province *
                    </label>
                    <input
                      type="text"
                      name="city"
                      value={customer.city}
                      onChange={handleChange}
                      required
                      maxLength={100}
                      className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:border-black"
                    />
                  </div>

                  <div className="mt-5">
                    <label className="mb-2 block text-sm font-semibold">
                      Order Note
                    </label>
                    <textarea
                      name="note"
                      value={customer.note}
                      onChange={handleChange}
                      placeholder="Additional information (optional)"
                      rows="2"
                      maxLength={500}
                      className="w-full resize-none rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:border-black"
                    />
                  </div>
                </section>

                <section className="rounded-2xl border border-gray-200 bg-white p-6 md:p-8">
                  <h2 className="text-xl font-bold">Payment Method</h2>
                  <p className="mb-6 mt-1 text-sm text-gray-500">
                    Select your preferred payment method.
                  </p>

                  <div className="space-y-4">
                    <button
                      type="button"
                      onClick={() => setPaymentMethod("aba")}
                      className={`flex w-full items-center gap-4 rounded-xl border p-5 text-left transition ${
                        paymentMethod === "aba"
                          ? "border-black bg-gray-50"
                          : "border-gray-200 hover:border-gray-400"
                      }`}
                    >
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-xl font-bold text-blue-700">
                        A
                      </div>
                      <div className="flex-1">
                        <h3 className="font-bold">ABA KHQR</h3>
                        <p className="mt-1 text-sm text-gray-500">
                          Pay using ABA Mobile Banking
                        </p>
                      </div>
                      <div
                        className={`h-5 w-5 rounded-full border-2 ${
                          paymentMethod === "aba"
                            ? "border-black bg-black"
                            : "border-gray-300"
                        }`}
                      />
                    </button>

                    <button
                      type="button"
                      onClick={() => setPaymentMethod("cash")}
                      className={`flex w-full items-center gap-4 rounded-xl border p-5 text-left transition ${
                        paymentMethod === "cash"
                          ? "border-black bg-gray-50"
                          : "border-gray-200 hover:border-gray-400"
                      }`}
                    >
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-50 text-2xl">
                        💵
                      </div>
                      <div className="flex-1">
                        <h3 className="font-bold">Cash on Delivery</h3>
                        <p className="mt-1 text-sm text-gray-500">
                          Pay when your order arrives.
                        </p>
                      </div>
                      <div
                        className={`h-5 w-5 rounded-full border-2 ${
                          paymentMethod === "cash"
                            ? "border-black bg-black"
                            : "border-gray-300"
                        }`}
                      />
                    </button>
                  </div>

                  {paymentMethod === "aba" && (
                    <div className="mt-5 rounded-xl bg-blue-50 p-4 text-sm text-blue-800">
                      <p className="font-semibold">ABA KHQR Selected</p>
                      <p className="mt-1">
                        ABA payment verification is not connected yet. Your
                        order will be sent as pending for payment verification.
                      </p>
                    </div>
                  )}
                </section>
              </div>

              <aside className="h-fit rounded-2xl border border-gray-200 bg-white p-6 md:p-7">
                <h2 className="text-xl font-bold">Order Summary</h2>
                <p className="mb-6 mt-1 text-sm text-gray-500">
                  {totalItems} Products in your cart
                </p>

                <div className="space-y-5">
                  {cartItems.map((item, index) => (
                    <div
                      key={item.id || index}
                      className="flex gap-4 border-b border-gray-100 pb-5"
                    >
                      <div className="flex h-20 w-20 flex-shrink-0 items-center justify-center overflow-hidden rounded-xl bg-gray-50">
                        {item.image ? (
                          <img
                            src={item.image}
                            alt={item.name || "Product"}
                            className="h-full w-full object-contain"
                          />
                        ) : (
                          <span className="text-3xl">💻</span>
                        )}
                      </div>
                      <div className="min-w-0 flex-1">
                        <h3 className="line-clamp-2 font-semibold">
                          {item.name || "Laptop Product"}
                        </h3>
                        <p className="mt-1 text-sm text-gray-500">
                          Qty: {item.quantity}
                        </p>
                        <p className="mt-2 font-bold">
                          $
                          {(
                            Number(item.price || 0) *
                            Number(item.quantity || 0)
                          ).toFixed(2)}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-6 space-y-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Subtotal</span>
                    <span className="font-semibold">
                      ${subtotal.toFixed(2)}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Delivery Fee</span>
                    <span className="font-semibold">Free</span>
                  </div>
                  <div className="border-t border-gray-200 pt-5">
                    <div className="flex justify-between">
                      <span className="text-lg font-bold">Total</span>
                      <span className="text-2xl font-bold">
                        ${total.toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>

                {submitError && (
                  <div
                    role="alert"
                    className="mt-5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
                  >
                    <p className="font-semibold">Order Failed</p>
                    <p className="mt-1 break-words">{submitError}</p>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="mt-7 flex w-full items-center justify-center gap-2 rounded-xl bg-black px-6 py-4 font-semibold text-white transition hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isSubmitting ? (
                    <>
                      <span className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" />
                      Sending Order...
                    </>
                  ) : (
                    "Place Order →"
                  )}
                </button>

                <p className="mt-4 text-center text-xs text-gray-400">
                  By placing your order, you confirm your customer and delivery
                  information.
                </p>
              </aside>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

export default Payment;