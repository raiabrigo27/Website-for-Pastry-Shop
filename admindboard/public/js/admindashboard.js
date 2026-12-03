var loadFirst = function() {
    setTimeout(function() {
        $('#core').removeClass('hidden');
        // $('#loader').addClass('hidden');
    }, 1000);
};

$("#overview").click(function(){       
        
    $.get('admindashboard.html', function(data) {
        $('#index').html(data);
    });   
});

$("#users").click(function () {
    $.get('users.html', function (data) {
        $('#main-content').html(data);
        $.getScript('public/js/users.js', function () {
            initUsersPage();
        });
    });
});

$("#sales").click(function () {
    $.get('sales.html', function (data) {
        $('#main-content').html(data);
        $.getScript('public/js/sales.js', function () {
            initSalesPage();
        });
    });
});

$("#products").click(function(){       
        
    $.get('product.html', function(data) {
        $('#main-content').html(data);
    });   
});

$("#orders").click(function () {
    $.get('orders.html', function (data) {
        $('#main-content').html(data); 
        $.getScript('public/js/orders.js', function () {
            initOrdersPage(); 
        });
    });
});

$("#manageproducts").click(function(){       
        
    $.get('manageproducts.html', function(data) {
        $('#main-content').html(data);
    });   
});


let salesChart = null;

function populatePendingOrdersTable(orders) {
    const tableBody = document.querySelector("#pending-orders-table tbody");
    tableBody.innerHTML = ""; 

    if (orders && orders.length > 0) {
        orders.forEach(order => {
            const row = document.createElement("tr");
            row.innerHTML = `
                <td>${order.orderID}</td>
                <td>${order.total}</td>
                <td>${order.status}</td>
            `;
            tableBody.appendChild(row);
        });
    } else {
        const emptyRow = document.createElement("tr");
        emptyRow.innerHTML = `
            <td colspan="3" class="text-center">No pending orders</td>
        `;
        tableBody.appendChild(emptyRow);
    }
}

function resetDashboard() {
    document.getElementById("sales-quota").textContent = "N/A";
    document.getElementById("profits").textContent = "N/A";
    document.getElementById("order").textContent = "N/A";

    if (salesChart) {
        salesChart.destroy();
        salesChart = null;
    }

    populatePendingOrdersTable([]);
}

function fetchDataAndPopulateDashboard(selectedDate) {
    fetch("public/php/dashboard.php")
        .then(response => response.json())
        .then(data => {
            console.log("Fetched Data:", data);

            if (data.sales && Array.isArray(data.sales) && data.sales.length > 0) {
                updateSalesOverview(data.sales, selectedDate);
                generateSalesCharts(data.sales, selectedDate);
            } else {
                console.warn("No sales data found.");
                resetDashboard();
            }

            if (data.pendingOrders && Array.isArray(data.pendingOrders)) {
                populatePendingOrdersTable(data.pendingOrders);
            } else {
                console.warn("No pending orders found.");
                populatePendingOrdersTable([]);
            }
        })
        .catch(error => console.error("Fetch Error:", error));
}

function updateSalesOverview(data, date) {
    const filteredData = data.filter(item => item.date === date);

    if (filteredData.length > 0) {
        const totalOrders = filteredData.reduce((sum, item) => sum + parseInt(item.number_of_orders), 0);
        const totalProfit = filteredData.reduce((sum, item) => sum + parseFloat(item.profit), 0);
        const salesQuota = ((totalOrders / 400) * 100).toFixed(2);

        document.getElementById("sales-quota").textContent = `${salesQuota}%`;
        document.getElementById("profits").textContent = `₱${totalProfit.toFixed(2)}`;
        document.getElementById("order").textContent = totalOrders;
    } else {
        console.warn(`No data available for the date: ${date}`);
        document.getElementById("sales-quota").textContent = "N/A";
        document.getElementById("profits").textContent = "N/A";
        document.getElementById("order").textContent = "N/A";
    }
}

function generateSalesCharts(salesData, selectedDate) {
    const startDate = "2024-11-27";
    const endDate = "2024-12-09";

    const filteredSalesPerDayData = salesData.filter(item => item.date >= startDate && item.date <= endDate)
        .map(item => ({ date: item.date, sales: parseInt(item.number_of_orders) || 0 }));

    const weeklySalesData = calculateWeeklySales(salesData);

    if (salesChart) {
        salesChart.destroy();
        salesChart = null;
    }

    const weeklySalesChart = document.querySelector("#weekly-sales-chart");

    if (weeklySalesData.length > 0) {
        generateBarChart(weeklySalesChart, weeklySalesData);
    } else {
        console.warn("No weekly sales data available for the selected date range.");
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

function generateBarChart(container, data) {
    const labels = data.map(item => item.week);
    const values = data.map(item => item.sales);
    const ctxBar = container.getContext("2d");

    salesChart = new Chart(ctxBar, {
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

document.addEventListener('DOMContentLoaded', function() {
    const defaultDate = "2024-12-09";
    
    const dateSelectElement = document.getElementById("date-select");

    if (dateSelectElement) {
        dateSelectElement.value = defaultDate;
    }

    fetchDataAndPopulateDashboard(defaultDate);
});

document.getElementById("date-select").addEventListener("change", function () {
    const selectedDate = this.value;
    fetchDataAndPopulateDashboard(selectedDate);
});



fetchDataAndPopulateDashboard("2024-12-09");
