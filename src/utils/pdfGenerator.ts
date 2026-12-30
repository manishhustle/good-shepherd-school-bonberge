/**
 * Lightweight pure-JS PDF generator producing real downloadable PDF documents
 * for offline Admission Form, Fee Structure, Medical Form, and Academic Calendar.
 */

function escapePdfText(text: string): string {
  return text
    .replace(/[^\x20-\x7E]/g, ' ')
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)');
}

function buildSimplePdf(title: string, subtitle: string, sections: { heading: string; lines: string[] }[]): Blob {
  const lines: string[] = [];
  let y = 760;

  lines.push('BT /F2 17 Tf 50 760 Td (' + escapePdfText(title) + ') Tj ET');
  y -= 22;
  lines.push(`BT /F1 10 Tf 50 ${y} Td (` + escapePdfText(subtitle) + ') Tj ET');
  y -= 14;
  lines.push(`0.105 0.263 0.196 RG 1.2 w 50 ${y} m 562 ${y} l S`);
  y -= 24;

  for (const section of sections) {
    if (y < 90) break;
    lines.push(`BT /F2 12 Tf 50 ${y} Td (` + escapePdfText(section.heading) + ') Tj ET');
    y -= 18;
    for (const line of section.lines) {
      if (y < 70) break;
      lines.push(`BT /F1 10 Tf 60 ${y} Td (` + escapePdfText(line) + ') Tj ET');
      y -= 15;
    }
    y -= 10;
  }

  lines.push(
    'BT /F1 8 Tf 50 40 Td (Good Shepherd Nursery and Primary School (BonBerge) - Amarembo 1 Village, Nyabisindu Cell, Remera Sector, Gasabo District, Kigali | NESA Code: 121302) Tj ET'
  );

  const streamContent = lines.join('\n');
  const objects: string[] = [];
  objects.push('1 0 obj << /Type /Catalog /Pages 2 0 R >> endobj');
  objects.push('2 0 obj << /Type /Pages /Kids [3 0 R] /Count 1 >> endobj');
  objects.push(
    '3 0 obj << /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R /F2 6 0 R >> >> >> endobj'
  );
  objects.push(
    `4 0 obj << /Length ${streamContent.length} >> stream\n${streamContent}\nendstream endobj`
  );
  objects.push('5 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Helvetica >> endobj');
  objects.push('6 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >> endobj');

  let pdf = '%PDF-1.4\n';
  const offsets: number[] = [];
  for (const obj of objects) {
    offsets.push(pdf.length);
    pdf += obj + '\n';
  }
  const xrefPos = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += '0000000000 65535 f \n';
  for (const offset of offsets) {
    pdf += String(offset).padStart(10, '0') + ' 00000 n \n';
  }
  pdf += `trailer << /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefPos}\n%%EOF`;

  return new Blob([pdf], { type: 'application/pdf' });
}

export function downloadSchoolFormPdf(
  formId: 'admission' | 'fees' | 'medical' | 'calendar'
): void {
  let blob: Blob;
  let filename: string;

  if (formId === 'admission') {
    filename = 'Good-Shepherd-BonBerge-Admission-Form.pdf';
    blob = buildSimplePdf(
      'Student Admission Application Form',
      'Good Shepherd Nursery and Primary School (BonBerge) | Offline Registration Copy',
      [
        {
          heading: '1. Applicant Information',
          lines: [
            'Applicant Type:   [ ] New Beginner (Min. age 3 for Nursery 1)    [ ] Transfer Student',
            'Student Full Name: ________________________________________________________',
            'Date of Birth (DD/MM/YYYY): ____/____/________    Applying For Class: __________',
          ],
        },
        {
          heading: '2. Transfer Students Only (Rwanda SDMS)',
          lines: [
            'Rwanda SDMS Student Code: _________________________________________________',
            'Previous School Name: _____________________________________________________',
            'Last Grade Completed: _________________   Report Card Attached: [ ] Yes  [ ] No',
          ],
        },
        {
          heading: '3. Parent / Guardian Information',
          lines: [
            'Full Name: _______________________________________________________________',
            'Phone / WhatsApp: ________________________   Email: ________________________',
            'Home Sector / Cell / Village: _______________________________________________',
          ],
        },
        {
          heading: '4. Required Documents Checklist',
          lines: [
            '[ ] Copy of Birth Certificate (New Beginners)',
            '[ ] Previous School Report Card & SDMS Transfer Slip (Transfer Students)',
            '[ ] Completed Medical & Immunization Form',
            '[ ] 2 Passport-Size Photos',
          ],
        },
        {
          heading: '5. Consent (Rwanda Law No. 058/2021)',
          lines: [
            'I consent to Good Shepherd Nursery and Primary School (BonBerge) processing this data solely for admission,',
            'educational placement, and statutory NESA/SDMS reporting.',
            'Signature: ____________________________   Date: ____/____/________',
          ],
        },
      ]
    );
  } else if (formId === 'fees') {
    filename = 'Good-Shepherd-BonBerge-Fee-Structure-Overview.pdf';
    blob = buildSimplePdf(
      'Tuition & Fee Structure Overview',
      'Good Shepherd Nursery and Primary School (BonBerge) | 2026-2027 Academic Year',
      [
        {
          heading: 'Academic Divisions',
          lines: [
            'Nursery Section: N1 Baby Class (3-4), N2 Middle Class (4-5), N3 Top Class (5-6)',
            'Primary Section: Primary 1 (6-7) through Primary 6 (11-12) - Full CBC',
          ],
        },
        {
          heading: 'Fee Schedule Notes',
          lines: [
            'Tuition is billed across three terms: Term 1 (Sep-Dec), Term 2 (Jan-Apr), Term 3 (Apr-Jul).',
            'Registration, school uniform, meals, and educational trips are itemized by the Bursar.',
            'Please visit or contact the Admissions Desk at Amarembo 1 Village, Nyabisindu, Remera',
            'for the latest signed term fee slip and bank payment reference details.',
          ],
        },
        {
          heading: 'Payment Guidelines',
          lines: [
            '- Quote the student full name and class level on every bank deposit slip.',
            '- Present payment confirmation to the school Bursar to receive an official receipt.',
            '- Flexible installment requests may be discussed directly with the School Director.',
          ],
        },
      ]
    );
  } else if (formId === 'medical') {
    filename = 'Good-Shepherd-BonBerge-Medical-Form.pdf';
    blob = buildSimplePdf(
      'Learner Medical & Emergency Form',
      'Good Shepherd Nursery and Primary School (BonBerge) | Student Health Record',
      [
        {
          heading: 'Student Details',
          lines: [
            'Full Name: _______________________________________  Class: _________________',
            'Date of Birth: ____/____/________   Blood Group (if known): ___________________',
          ],
        },
        {
          heading: 'Health & Allergy Disclosures',
          lines: [
            'Known Allergies (food, medication, insects): __________________________________',
            'Chronic Conditions (asthma, etc.): __________________________________________',
            'Current Regular Medications: _______________________________________________',
            'Immunization Card Verified (Nursery / New Beginners):  [ ] Yes    [ ] Pending',
          ],
        },
        {
          heading: 'Emergency Contacts',
          lines: [
            'Primary Contact Name & Phone: _____________________________________________',
            'Secondary Contact Name & Phone: ___________________________________________',
            'Preferred Clinic / Health Insurance (Mutuelle/RSSB/Private): ___________________',
          ],
        },
        {
          heading: 'Parent Authorization',
          lines: [
            'I authorize school staff to seek urgent medical care in an emergency while',
            'immediately contacting the parent/guardian listed above.',
            'Signature: ____________________________   Date: ____/____/________',
          ],
        },
      ]
    );
  } else {
    filename = 'Good-Shepherd-BonBerge-Academic-Calendar.pdf';
    blob = buildSimplePdf(
      '2026-2027 Academic Calendar',
      'Good Shepherd Nursery and Primary School (BonBerge) | Three-Term Year (Sep - Jul)',
      [
        {
          heading: 'Term 1 (September - December)',
          lines: [
            'Sep 2026: Opening of 2026-2027 Academic Year & Parent Orientation',
            'Oct 2026: Mid-Term Revision & Parent-Teacher Check-Ins',
            'Dec 2026: Term 1 Examinations, Report Cards & End-of-Term Break',
          ],
        },
        {
          heading: 'Term 2 (January - April)',
          lines: [
            'Jan 14, 2027: Second Term Begins',
            'Feb 2027: Educational Field Excursions (RBA, Senate, Airport, Museum)',
            'Apr 2, 2027: Second Term Closes & Report Day',
          ],
        },
        {
          heading: 'Term 3 (April - July)',
          lines: [
            'Apr 19, 2027: Third Term Begins & Intensive P6 PLE Preparation',
            'Jul 2, 2027: Third Term Closes, Graduation & Talent Showcase',
            'Jul 6 - Jul 8, 2027: Primary Leaving Examination (PLE) - NESA Code 121302',
          ],
        },
      ]
    );
  }

  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
