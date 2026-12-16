document.getElementById('buyBookButton').addEventListener('click', async function (e) {
  e.preventDefault();
  const button = this;
  button.disabled = true;
  button.textContent = "Processing...";

  try {
    const response = await fetch("https://r-ffa3azorpay-order.yk-elearner.workers.dev/", {
      method: "POST",
      headers: { "Content-Type": "application/json" }
    });

    const data = await response.json();

    const options = {
      key: data.key_id,
      amount: data.amount,
      currency: data.currency,
      name: "Learn With YK",
      description: "Computer Science Question Bank",
      order_id: data.order_id,
      handler: function () {
        window.location.href = "study material/Python/CS QB - 2027.pdf";
      },
      theme: { color: "#3399cc" }
    };

    const rzp = new Razorpay(options);
    rzp.open();
  } catch (err) {
    alert("Something went wrong. Please try again.");
  } finally {
    button.disabled = false;
    button.textContent = "Get Question Bank (PDF)";
  }
});