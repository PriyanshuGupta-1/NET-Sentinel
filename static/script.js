const fileInput = document.getElementById("csvFile");
const fileName = document.getElementById("fileName");
const analyzeBtn = document.getElementById("analyzeBtn");
const predictionInfo = document.getElementById("predictionInfo");
const downloadBtn = document.getElementById("downloadBtn");

let allPredictions = [];

fileInput.addEventListener("change", () => {
    if (fileInput.files.length > 0) {
        fileName.innerText = fileInput.files[0].name;
    } else {
        fileName.innerText = "No file selected";
    }
});

analyzeBtn.addEventListener("click", async () => {

    if (fileInput.files.length === 0) {
        alert("Please select a dataset.");
        return;
    }

    analyzeBtn.disabled = true;
    analyzeBtn.innerText = "Analyzing...";

    const formData = new FormData();
    formData.append("file", fileInput.files[0]);

    try {

        const response = await fetch("/analyze", {
            method: "POST",
            body: formData
        });

        if (!response.ok) {
            throw new Error("Request Failed");
        }

        const data = await response.json();

        allPredictions = data.predictions;

        document.getElementById("totalRecords").innerText = data.total_records;
        document.getElementById("normalCount").innerText = data.normal_connections;
        document.getElementById("attackCount").innerText = data.attack_connections;

        if (predictionInfo) {
            predictionInfo.innerText =
                `Showing first ${Math.min(50, data.predictions.length)} of ${data.predictions.length} predictions`;
        }

        loadPieChart(data.normal_connections, data.attack_connections);
        loadBarChart(data.normal_connections, data.attack_connections);
        loadTable(data.predictions);

    } catch (error) {
        console.error(error);
        alert("Unable to analyze the dataset.");
    }

    analyzeBtn.disabled = false;
    analyzeBtn.innerText = "Analyze Dataset";

});

let pieChart = null;

function loadPieChart(normal, attack) {

    if (pieChart) {
        pieChart.destroy();
    }

    pieChart = new Chart(document.getElementById("pieChart"), {

        type: "pie",

        data: {

            labels: ["Normal", "Attack"],

            datasets: [{

                data: [normal, attack],

                backgroundColor: [
                    "#3B82F6",
                    "#F97316"
                ],

                borderWidth: 1

            }]

        },

        options: {

            responsive: true,

            animation: false,

            plugins: {

                legend: {
                    position: "bottom"
                }

            }

        }

    });

}

let barChart = null;

function loadBarChart(normal, attack) {

    if (barChart) {
        barChart.destroy();
    }

    barChart = new Chart(document.getElementById("barChart"), {

        type: "bar",

        data: {

            labels: ["Normal", "Attack"],

            datasets: [{

                label: "Connections",

                data: [normal, attack],

                backgroundColor: [
                    "#3B82F6",
                    "#F97316"
                ]

            }]

        },

        options: {

            responsive: true,

            animation: false,

            plugins: {

                legend: {
                    display: false
                }

            },

            scales: {

                y: {
                    beginAtZero: true
                }

            }

        }

    });

}

function loadTable(predictions) {

    const table = document.getElementById("predictionTable");

    let rows = "";

    const limit = Math.min(50, predictions.length);

    for (let i = 0; i < limit; i++) {

        rows += `
            <tr>
                <td>${i + 1}</td>
                <td>${predictions[i]}</td>
            </tr>
        `;

    }

    table.innerHTML = rows;

}

if (downloadBtn) {

    downloadBtn.addEventListener("click", () => {

        if (allPredictions.length === 0) {
            alert("No prediction results available.");
            return;
        }

        let csv = "Connection,Prediction\n";

        allPredictions.forEach((item, index) => {
            csv += `${index + 1},${item}\n`;
        });

        const blob = new Blob([csv], {
            type: "text/csv"
        });

        const url = URL.createObjectURL(blob);

        const link = document.createElement("a");

        link.href = url;
        link.download = "prediction_results.csv";

        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        URL.revokeObjectURL(url);

    });

}