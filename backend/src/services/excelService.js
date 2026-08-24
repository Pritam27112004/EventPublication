const ExcelJS = require('exceljs');

/**
 * Generate a formatted Excel spreadsheet for event participants using ExcelJS
 * @param {Object} event - The event document
 * @param {Array} participants - List of participant registration documents
 * @returns {Promise<Buffer>} - Excel workbook buffer
 */
async function generateParticipantsExcel(event, participants) {
  const workbook = new ExcelJS.Workbook();
  workbook.creator = 'IEEE Computer Society Event Management Platform';
  workbook.created = new Date();

  const worksheet = workbook.addWorksheet('Participants', {
    pageSetup: { paperSize: 9, orientation: 'landscape' },
    views: [{ state: 'frozen', ySplit: 5 }],
  });

  // Title & Metadata Block
  worksheet.mergeCells('A1:J1');
  const titleCell = worksheet.getCell('A1');
  titleCell.value = 'IEEE COMPUTER SOCIETY — PARTICIPANT ROSTER';
  titleCell.font = { name: 'Arial', size: 16, bold: true, color: { argb: 'FFFFFFFF' } };
  titleCell.alignment = { horizontal: 'center', vertical: 'middle' };
  titleCell.fill = {
    type: 'pattern',
    pattern: 'solid',
    fgColor: { argb: 'FF002855' }, // IEEE Navy Blue
  };
  worksheet.getRow(1).height = 36;

  worksheet.mergeCells('A2:J2');
  const eventInfoCell = worksheet.getCell('A2');
  eventInfoCell.value = `Event: ${event.title} | Date: ${new Date(event.date).toLocaleDateString()} | Venue: ${event.venue} (${event.mode})`;
  eventInfoCell.font = { name: 'Arial', size: 11, italic: true, color: { argb: 'FFFFFFFF' } };
  eventInfoCell.alignment = { horizontal: 'center', vertical: 'middle' };
  eventInfoCell.fill = {
    type: 'pattern',
    pattern: 'solid',
    fgColor: { argb: 'FF00629B' }, // IEEE Royal Blue
  };
  worksheet.getRow(2).height = 24;

  worksheet.mergeCells('A3:J3');
  const metaCell = worksheet.getCell('A3');
  metaCell.value = `Total Registrations: ${participants.length} / ${event.maxParticipants} | Status: ${event.status} | Exported: ${new Date().toLocaleString()}`;
  metaCell.font = { name: 'Arial', size: 10, bold: true, color: { argb: 'FF334155' } };
  metaCell.alignment = { horizontal: 'center', vertical: 'middle' };
  metaCell.fill = {
    type: 'pattern',
    pattern: 'solid',
    fgColor: { argb: 'FFF1F5F9' },
  };
  worksheet.getRow(3).height = 20;

  // Empty row for spacing
  worksheet.getRow(4).height = 10;

  // Table Column Headers (Row 5)
  const columns = [
    { header: 'Registration ID', key: 'registrationId', width: 22 },
    { header: 'Full Name', key: 'fullName', width: 26 },
    { header: 'Email Address', key: 'email', width: 30 },
    { header: 'Phone Number', key: 'phone', width: 18 },
    { header: 'College / Institution', key: 'college', width: 32 },
    { header: 'Department', key: 'department', width: 24 },
    { header: 'Year of Study', key: 'year', width: 20 },
    { header: 'IEEE Member', key: 'ieeeMember', width: 15 },
    { header: 'IEEE Member ID', key: 'ieeeMembershipId', width: 20 },
    { header: 'Registration Date', key: 'registeredAt', width: 22 },
  ];

  const headerRow = worksheet.getRow(5);
  columns.forEach((col, index) => {
    const cell = headerRow.getCell(index + 1);
    cell.value = col.header;
    cell.font = { name: 'Arial', size: 11, bold: true, color: { argb: 'FFFFFFFF' } };
    cell.alignment = { horizontal: 'center', vertical: 'middle' };
    cell.fill = {
      type: 'pattern',
      pattern: 'solid',
      fgColor: { argb: 'FF002855' },
    };
    cell.border = {
      top: { style: 'thin', color: { argb: 'FF94A3B8' } },
      left: { style: 'thin', color: { argb: 'FF94A3B8' } },
      bottom: { style: 'medium', color: { argb: 'FF001733' } },
      right: { style: 'thin', color: { argb: 'FF94A3B8' } },
    };
  });
  headerRow.height = 28;

  // Insert participant data rows
  participants.forEach((p, idx) => {
    const rowNumber = 6 + idx;
    const row = worksheet.getRow(rowNumber);
    const isEven = idx % 2 === 0;

    const rowData = [
      p.registrationId,
      p.fullName,
      p.email,
      p.phone,
      p.college,
      p.department,
      p.year,
      p.ieeeMember ? 'YES' : 'NO',
      p.ieeeMembershipId || 'N/A',
      p.registeredAt ? new Date(p.registeredAt).toLocaleString() : 'N/A',
    ];

    rowData.forEach((val, colIndex) => {
      const cell = row.getCell(colIndex + 1);
      cell.value = val;
      cell.font = { name: 'Arial', size: 10, color: { argb: 'FF1E293B' } };
      cell.alignment = {
        horizontal: colIndex === 0 || colIndex === 7 ? 'center' : 'left',
        vertical: 'middle',
      };
      cell.fill = {
        type: 'pattern',
        pattern: 'solid',
        fgColor: { argb: isEven ? 'FFFFFFFF' : 'FFF8FAFC' },
      };
      cell.border = {
        top: { style: 'thin', color: { argb: 'FFE2E8F0' } },
        left: { style: 'thin', color: { argb: 'FFE2E8F0' } },
        bottom: { style: 'thin', color: { argb: 'FFE2E8F0' } },
        right: { style: 'thin', color: { argb: 'FFE2E8F0' } },
      };
    });

    row.height = 22;
  });

  // Set explicit column widths
  columns.forEach((col, index) => {
    worksheet.getColumn(index + 1).width = col.width;
  });

  return await workbook.xlsx.writeBuffer();
}

module.exports = {
  generateParticipantsExcel,
};

