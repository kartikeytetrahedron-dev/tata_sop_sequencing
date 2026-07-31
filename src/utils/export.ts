import * as Print from "expo-print";
import * as Sharing from "expo-sharing";

/* ================= HTML TEMPLATE ================= */

const generateHTML = (data: any[]) => {
  const rows = data
    .map(
      (item, i) => `
      <tr>
        <td>${i + 1}</td>
        <td>${item.employee?.name || ""}</td>
        <td>${item.employee?.empId || ""}</td>
        <td>${item.result?.score || 0}</td>
        <td>${item.result?.total || 0}</td>
        <td>${item.result?.accuracy || 0}%</td>
        <td>${item.result?.timeTaken || 0}s</td>
        <td>${item.date || ""}</td>
      </tr>
    `
    )
    .join("");

  return `
    <html>
      <head>
        <style>
          body {
            font-family: Arial;
            padding: 20px;
          }

          h1 {
            text-align: center;
          }

          table {
            width: 100%;
            border-collapse: collapse;
            margin-top: 20px;
          }

          th, td {
            border: 1px solid #333;
            padding: 8px;
            text-align: center;
            font-size: 12px;
          }

          th {
            background-color: #eee;
          }
        </style>
      </head>

      <body>
        <h1>SOP Training Report</h1>

        <table>
          <thead>
            <tr>
              <th>#</th>
              <th>Name</th>
              <th>Employee ID</th>
              <th>Score</th>
              <th>Total</th>
              <th>Accuracy</th>
              <th>Time</th>
              <th>Date</th>
            </tr>
          </thead>

          <tbody>
            ${rows}
          </tbody>
        </table>
      </body>
    </html>
  `;
};

/* ================= EXPORT ALL ================= */

export const exportAllToPDF = async (data: any[]) => {
  try {
    if (!data || data.length === 0) {
      console.log("No data");
      return;
    }

    const html = generateHTML(data);

    const { uri } = await Print.printToFileAsync({
      html,
    });

    await Sharing.shareAsync(uri);
  } catch (e) {
    console.log("PDF export error:", e);
  }
};

/* ================= EXPORT ONE ================= */

export const exportOneToPDF = async (item: any) => {
  try {
    const html = generateHTML([item]);

    const { uri } = await Print.printToFileAsync({
      html,
    });

    await Sharing.shareAsync(uri);
  } catch (e) {
    console.log("PDF export error:", e);
  }
};