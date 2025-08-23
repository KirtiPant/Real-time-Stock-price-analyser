document.getElementById("getPriceBtn").addEventListener("click", getStockPrice);

let chart; // To store the Chart.js instance

function getStockPrice() {
    let stockSymbol = document.getElementById("stockSymbol").value.trim().toUpperCase();

    if (!stockSymbol) {
        document.getElementById("result").innerHTML = "⚠ Please enter a valid stock symbol.";
        return;
    }

    document.getElementById("result").innerHTML = "⏳ Fetching stock price...";

    // ✅ Corrected: fetch URL inside backticks
    fetch(`http://127.0.0.1:5000/stock/${stockSymbol}`)
    .then(response => response.json())
    .then(data => {
        if (data.error) {
            // ✅ Corrected: wrap string with backticks
            document.getElementById("result").innerHTML = `❌ Error: ${data.error}`;
        } else {
            // ✅ Use backticks for template literal
            document.getElementById("result").innerHTML = `
                <p>📈 <strong>Stock:</strong> ${data.symbol}</p>
                <p>💰 <strong>Current Price:</strong> $${data.price}</p>
                <p>📊 <strong>Change:</strong> ${data.change}%</p>
                <p>🔮 <strong>Predicted Price (Next Day):</strong> $${data.predicted_price}</p>
            `;

            // ✅ Corrected: Day ${i+1} must be inside backticks
            const labels = [...data.history.map((_, i) => `Day ${i + 1}`), "Today", "Predicted"];
            const values = [...data.history, data.price, data.predicted_price];

            const ctx = document.getElementById("stockChart").getContext("2d");

            if (chart) {
                chart.destroy();
            }

            chart = new Chart(ctx, {
                type: 'line',
                data: {
                    labels: labels,
                    datasets: [{
                        label: '📉 Stock Price ($)',
                        data: values,
                        borderColor: '#ff9c2bff',
                        backgroundColor: 'rgba(235, 93, 27, 0.2)',
                        fill: true,
                        tension: 0.4,
                        pointBackgroundColor: '#fff',
                        pointBorderColor: '#ff4b2b',
                        borderWidth: 2
                    }]
                },
                options: {
                    responsive: true,
                    scales: {
                        x: {
                            ticks: {
                                color: '#ffffff'
                            }
                        },
                        y: {
                            ticks: {
                                color: '#ffffff'
                            }
                        }
                    },
                    plugins: {
                        legend: {
                            labels: {
                                color: '#ffffff'
                            }
                        }
                    }
                }
            });
        }
    })
    .catch(error => {
        document.getElementById("result").innerHTML = "⚠ Unable to fetch stock price. Try again later.";
        console.error("Error fetching stock price:", error);
    });
}
