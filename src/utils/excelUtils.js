import * as XLSX from 'xlsx';

export function exportToExcel(jsonData, fileName) {
  const ws = XLSX.utils.json_to_sheet(jsonData);
  const wb = XLSX.utils.book_new();

  XLSX.utils.book_append_sheet(wb, ws, "Sheet1");
  XLSX.writeFile(wb, fileName + ".xlsx");
}

export function tableToExcel(table, filename) {
    // Convert the table to a workbook
    const wb = XLSX.utils.table_to_book(table, { sheet: 'Sheet 1' });

    // Write the workbook to an Excel file
    XLSX.writeFile(wb, filename + '.xlsx');
 }