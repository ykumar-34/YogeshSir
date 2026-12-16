// payment.js

function downloadFile(url, filename) {
  const a = document.createElement('a');
  a.href = url;
  a.download = filename || 'download.pdf';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
}

document.getElementById('buyBookButton').addEventListener('click', async function (e) {
  e.preventDefault();

  const button = this;
  const originalText = button.textContent;
  button.disabled = true;
  button.textContent = "Processing...";

  try {
    // Replace with your actual Cloudflare Worker URL
    const response = await fetch("https://r-ffa3azorpay-order.yk-elearner.workers.dev/", {
      method: "POST",
      headers: { "Content-Type": "application/json" }
    });

    if (!response.ok) {
      throw new Error("Failed to create order");
    }

    const data = await response.json();

    const options = {
      key: data.key_id,
      amount: data.amount,
      currency: data.currency,
      name: "Learn With YK",
      description: "Computer Science Question Bank",
      order_id: data.order_id,
      handler: function (response) {
        // Payment successful → force direct download
        downloadFile(
          "study material/Python/CS QB - 2027.pdf",
          "CS-Question-Bank-2027.pdf"
        );
        alert("Payment successful! Your download should start automatically.");
      },
      modal: {
        ondismiss: function () {
          button.disabled = false;
          button.textContent = originalText;
        }
      },
      theme: {
        color: "#3399cc"
      }
    };

    const rzp = new Razorpay(options);
    rzp.on('payment.failed', function () {
      alert("Payment failed. Please try again.");
      button.disabled = false;
      button.textContent = originalText;
    });

    rzp.open();

  } catch (err) {
    console.error(err);
    alert("Something went wrong. Please try again later.");
    button.disabled = false;
    button.textContent = originalText;
  }
});
