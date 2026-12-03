function loadChartJs(callback) {
    if (typeof Chart === "undefined") {
        const script = document.createElement("script");
        script.src = "https://cdn.jsdelivr.net/npm/chart.js";
        script.onload = callback;
        script.onerror = () => console.error("Failed to load Chart.js");
        document.head.appendChild(script);
    } else {
        callback();
    }
}

function initSalesPage() {
    loadChartJs(() => {
        console.log("Chart.js loaded. Initializing Sales Page...");

        const salesOverview = document.querySelector(".sales-metrics");
        const dateInput = document.querySelector("#date-select");

        const defaultDate = "2024-12-09"; 
        const startDate = "2024-12-03"; 
        const endDate = "2024-12-09";   

        if (!salesOverview || !dateInput) {
            console.error("Required elements are not available in the DOM.");
            return;
        }

        fetch("public/php/sales.php")
            .then(response => response.json())
            .then(salesData => {
                console.log("Sales Data:", salesData);

                updateSalesOverview(salesData, defaultDate);
                generateSalesCharts(salesData, startDate, endDate);

                dateInput.addEventListener("change", function () {
                    const selectedDate = dateInput.value;
                    if (selectedDate) {
                        updateSalesOverview(salesData, selectedDate);
                    }
                });
            })
            .catch(error => {
                console.error("Error fetching or processing data:", error);
            });
    });
}

function resetSales() {
    document.getElementById("metric").textContent = "N/A";

    if (salesChart) {
        salesChart.destroy();
        salesChart = null;
    }
}

function updateSalesOverview(data, date) {
    const formattedDate = date ? date : "";
    
    const filteredData = data.filter(item => item.date === formattedDate);

    if (filteredData.length > 0) {
        const totalOrders = filteredData.reduce((sum, item) => sum + parseInt(item.number_of_orders), 0);
        const totalAccounts = filteredData.length;
        const totalProfit = filteredData.reduce((sum, item) => sum + parseFloat(item.profit), 0);
        const profitGrowth = ((totalProfit / 8000) * 100 - 100).toFixed(2);

        const metrics = [
            { title: "Number of Orders", value: `${totalOrders} Orders` },
            { title: "Total Accounts", value: `${totalAccounts} Accounts` },
            { title: "Profit", value: `₱ ${totalProfit.toFixed(2)}` },
            { title: "Profit Growth", value: `${profitGrowth}% Growth` }
        ];

        const metricDivs = document.querySelectorAll(".sales-metrics .metric");
        metricDivs.forEach((div, index) => {
            div.querySelector("h3").textContent = metrics[index].title;
            div.querySelector("p").textContent = metrics[index].value;
        });
    } else {
        console.warn(`No data available for the date: ${formattedDate}`);
        const metrics = [
            { title: "Number of Orders", value: "N/A" },
            { title: "Total Accounts", value: "N/A" },
            { title: "Profit", value: "N/A" },
            { title: "Profit Growth", value: "N/A" }
        ];

        const metricDivs = document.querySelectorAll(".sales-metrics .metric");
        metricDivs.forEach((div, index) => {
            div.querySelector("h3").textContent = metrics[index].title;
            div.querySelector("p").textContent = metrics[index].value;
        });
    }
}


function generateSalesCharts(salesData, startDate, endDate) {
    const filteredSalesPerDayData = salesData.filter(item => item.date >= startDate && item.date <= endDate)
        .map(item => ({ date: item.date, sales: parseInt(item.number_of_orders) || 0 }));

    const weeklySalesData = calculateWeeklySales(salesData);

    const salesPerDayChart = document.querySelector("#sales-per-day-chart");
    const weeklySalesChart = document.querySelector("#weekly-sales-chart");

    if (filteredSalesPerDayData.length > 0) {
        generateLineChart(salesPerDayChart, filteredSalesPerDayData);
    } else {
        console.warn("No data available for the selected date range.");
        salesPerDayChart.innerHTML = "<p>No data available for the selected date range.</p>";
    }

    if (weeklySalesData.length > 0) {
        generateBarChart(weeklySalesChart, weeklySalesData);
    } else {
        console.warn("No weekly sales data available.");
        weeklySalesChart.innerHTML = "<p>No data available for weekly sales.</p>";
    }
}

function calculateWeeklySales(data) {
    const weeks = {};

    data.forEach(({ date, number_of_orders }) => {
        const weekNumber = getWeekNumber(new Date(date));
        weeks[weekNumber] = (weeks[weekNumber] || 0) + parseInt(number_of_orders);
    });

    return Object.keys(weeks).map(week => ({
        week: `Week ${week}`,
        sales: weeks[week]
    }));
}

function getWeekNumber(date) {
    const start = new Date(date.getFullYear(), 0, 1);
    const diff = (date - start + (start.getTimezoneOffset() - date.getTimezoneOffset()) * 60 * 1000) / (1000 * 60 * 60 * 24);
    return Math.ceil((diff + start.getDay() + 1) / 7);
}

function generateLineChart(container, data) {
    const labels = data.map(item => item.date);
    const values = data.map(item => item.sales);
    const ctxLine = container.getContext("2d");

    new Chart(ctxLine, {
        type: "line",
        data: {
            labels,
            datasets: [
                {
                    label: "Total Orders Per Day",
                    data: values,
                    borderColor: "#593d3b",
                    backgroundColor: "rgba(89, 61, 59, 0.2)",
                    tension: 0.2
                }
            ]
        },
        options: {
            responsive: true,
            plugins: {
                legend: { display: false }
            }
        }
    });
}

function generateBarChart(container, data) {
    const labels = data.map(item => item.week);
    const values = data.map(item => item.sales);
    const ctxBar = container.getContext("2d");

    new Chart(ctxBar, {
        type: "bar",
        data: {
            labels,
            datasets: [
                {
                    label: "Total Orders Per Week",
                    data: values,
                    backgroundColor: "#472d30",
                    borderColor: "#593d3b",
                    borderWidth: 1
                }
            ]
        },
        options: {
            responsive: true,
            plugins: {
                legend: { display: false }
            }
        }
    });
}

if (document.querySelector(".sales")) {
    initSalesPage();
}
