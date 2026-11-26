import jsPDF from 'jspdf';
import { Swimmer, Coach, Booking, TrainingSession, PoolLocation, UserMembership } from '../types';

export interface GeneratePdfParams {
  swimmer: Swimmer;
  coach?: Coach;
  membership?: UserMembership;
  bookings: Booking[];
  sessions: TrainingSession[];
  pools: PoolLocation[];
  schoolMotto?: string;
  lang?: string;
}

export function generateSwimmerProgressPdf({
  swimmer,
  coach,
  membership,
  bookings,
  sessions,
  pools,
  schoolMotto = 'Плыви в удовольствие',
}: GeneratePdfParams): void {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const pageWidth = doc.internal.pageSize.getWidth();

  // Background Header Wave Graphic
  doc.setFillColor(14, 116, 144); // Cyan-700
  doc.rect(0, 0, pageWidth, 42, 'F');

  doc.setFillColor(8, 145, 178); // Cyan-600
  doc.rect(0, 38, pageWidth, 5, 'F');

  // School Brand Header
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(22);
  doc.text('AQUAJOY - SWIMFLOW', 16, 18);

  doc.setFontSize(11);
  doc.setTextColor(207, 250, 254);
  doc.text(`Official Swimmer Progress Report & Certificate | ${schoolMotto}`, 16, 26);

  const todayStr = new Date().toISOString().split('T')[0];
  doc.setFontSize(9);
  doc.text(`Issue Date: ${todayStr}`, pageWidth - 16, 18, { align: 'right' });

  // Swimmer Profile Card Section
  doc.setFillColor(248, 250, 252); // Slate-50
  doc.roundedRect(14, 48, pageWidth - 28, 44, 3, 3, 'F');
  doc.setDrawColor(226, 232, 240);
  doc.roundedRect(14, 48, pageWidth - 28, 44, 3, 3, 'S');

  doc.setTextColor(15, 23, 42); // Slate-900
  doc.setFontSize(14);
  doc.text(`Swimmer: ${swimmer.name}`, 20, 58);

  doc.setFontSize(10);
  doc.setTextColor(71, 85, 105); // Slate-600
  doc.text(`Level: ${swimmer.level.toUpperCase()}`, 20, 66);
  doc.text(`Birth Year: ${swimmer.birthYear}`, 20, 73);
  doc.text(`Parent / Contact: ${swimmer.parentName || 'N/A'} (${swimmer.parentPhone || ''})`, 20, 80);

  if (coach) {
    doc.text(`Assigned Head Coach: ${coach.name}`, 110, 66);
    doc.text(`Coach Title: ${coach.title.substring(0, 40)}...`, 110, 73);
  }
  if (membership) {
    doc.text(`Membership: ${membership.planTitle} (${membership.remainingSessions} sessions left, valid to ${membership.endDate})`, 110, 80);
  }

  // Key Metrics Banner
  let yPos = 98;
  doc.setFontSize(13);
  doc.setTextColor(14, 116, 144);
  doc.text('PERFORMANCE & ENDURANCE SUMMARY', 14, yPos);

  yPos += 6;
  const colW = (pageWidth - 28) / 3;

  // Metric Box 1
  doc.setFillColor(236, 254, 255);
  doc.roundedRect(14, yPos, colW - 3, 24, 2, 2, 'F');
  doc.setTextColor(14, 116, 144);
  doc.setFontSize(18);
  doc.text(`${(swimmer.totalDistanceMeters / 1000).toFixed(1)} km`, 18, yPos + 12);
  doc.setFontSize(9);
  doc.setTextColor(71, 85, 105);
  doc.text('Total Swum Distance', 18, yPos + 19);

  // Metric Box 2
  doc.setFillColor(236, 254, 255);
  doc.roundedRect(14 + colW, yPos, colW - 3, 24, 2, 2, 'F');
  doc.setTextColor(14, 116, 144);
  doc.setFontSize(18);
  doc.text(`${swimmer.completedWorkouts} Sessions`, 18 + colW, yPos + 12);
  doc.setFontSize(9);
  doc.setTextColor(71, 85, 105);
  doc.text('Completed Workouts', 18 + colW, yPos + 19);

  // Metric Box 3
  doc.setFillColor(236, 254, 255);
  doc.roundedRect(14 + colW * 2, yPos, colW - 3, 24, 2, 2, 'F');
  doc.setTextColor(14, 116, 144);
  doc.setFontSize(18);
  doc.text(`${swimmer.personalBests.freestyle50m || 34.2}s`, 18 + colW * 2, yPos + 12);
  doc.setFontSize(9);
  doc.setTextColor(71, 85, 105);
  doc.text('Personal Best 50m Free', 18 + colW * 2, yPos + 19);

  // Personal Bests Table
  yPos += 34;
  doc.setFontSize(12);
  doc.setTextColor(15, 23, 42);
  doc.text('Personal Bests by Swimming Discipline', 14, yPos);

  yPos += 6;
  doc.setFillColor(241, 245, 249);
  doc.rect(14, yPos, pageWidth - 28, 8, 'F');
  doc.setFontSize(9);
  doc.setTextColor(51, 65, 85);
  doc.text('Discipline', 18, yPos + 5.5);
  doc.text('Personal Best (PB)', 90, yPos + 5.5);
  doc.text('Technique Standard', 140, yPos + 5.5);

  const pbs = [
    { stroke: 'Freestyle (Crawl) 50m', time: `${swimmer.personalBests.freestyle50m || 34.2} s`, notes: 'High elbow catch, bilateral breathing 3/3' },
    { stroke: 'Freestyle (Crawl) 100m', time: `${swimmer.personalBests.freestyle100m || 78.5} s`, notes: 'Even pacing, flip turn on 50m' },
    { stroke: 'Breaststroke 50m', time: `${swimmer.personalBests.breaststroke50m || 44.1} s`, notes: 'Whip kick acceleration, underwater pullout' },
    { stroke: 'Backstroke 50m', time: `${swimmer.personalBests.backstroke50m || 41.8} s`, notes: 'Steady flutter kick, 45 deg shoulder roll' },
    { stroke: 'Butterfly (Dolphin) 50m', time: `${swimmer.personalBests.butterfly50m || 39.4} s`, notes: 'Double undulating kick per stroke cycle' },
  ];

  yPos += 8;
  pbs.forEach((item, index) => {
    if (index % 2 === 1) {
      doc.setFillColor(248, 250, 252);
      doc.rect(14, yPos, pageWidth - 28, 7, 'F');
    }
    doc.setFontSize(9);
    doc.setTextColor(15, 23, 42);
    doc.text(item.stroke, 18, yPos + 5);
    doc.text(item.time, 90, yPos + 5);
    doc.setTextColor(100, 116, 139);
    doc.text(item.notes, 140, yPos + 5);
    yPos += 7;
  });

  // Recent Training Sessions & Coach Feedback
  yPos += 8;
  doc.setFontSize(12);
  doc.setTextColor(15, 23, 42);
  doc.text('Recent Training Sessions & Coach Feedback', 14, yPos);

  yPos += 6;
  doc.setFillColor(241, 245, 249);
  doc.rect(14, yPos, pageWidth - 28, 8, 'F');
  doc.setFontSize(9);
  doc.setTextColor(51, 65, 85);
  doc.text('Date', 18, yPos + 5.5);
  doc.text('Facility / Lane', 48, yPos + 5.5);
  doc.text('Status', 90, yPos + 5.5);
  doc.text('Coach Feedback Notes', 115, yPos + 5.5);

  yPos += 8;
  const displayBookings = bookings.slice(0, 4);

  if (displayBookings.length === 0) {
    doc.setFontSize(9);
    doc.setTextColor(148, 163, 184);
    doc.text('No training records logged yet.', 18, yPos + 6);
    yPos += 12;
  } else {
    displayBookings.forEach((bkg, idx) => {
      const sess = sessions.find((s) => s.id === bkg.sessionId);
      const pool = sess ? pools.find((p) => p.id === sess.poolId) : undefined;
      const dateStr = sess ? sess.date : bkg.bookingDate.split('T')[0];
      const poolName = pool ? pool.name.substring(0, 20) : 'Main Pool';

      if (idx % 2 === 1) {
        doc.setFillColor(248, 250, 252);
        doc.rect(14, yPos, pageWidth - 28, 9, 'F');
      }

      doc.setFontSize(8);
      doc.setTextColor(15, 23, 42);
      doc.text(dateStr, 18, yPos + 6);
      doc.text(poolName, 48, yPos + 6);

      const statusLabel = bkg.status === 'attended' ? 'Attended' : bkg.status === 'confirmed' ? 'Booked' : 'Completed';
      doc.setTextColor(bkg.status === 'attended' ? 16 : 80, bkg.status === 'attended' ? 149 : 90, 100);
      doc.text(statusLabel, 90, yPos + 6);

      doc.setTextColor(71, 85, 105);
      const noteText = bkg.coachNotes || 'Regular technique and aerobic drills successfully performed.';
      const truncatedNote = noteText.length > 55 ? noteText.substring(0, 52) + '...' : noteText;
      doc.text(truncatedNote, 115, yPos + 6);

      yPos += 9;
    });
  }

  // Official Seal & Signatures
  yPos = 250;
  doc.setDrawColor(203, 213, 225);
  doc.line(14, yPos, pageWidth - 14, yPos);

  yPos += 6;
  doc.setFontSize(9);
  doc.setTextColor(100, 116, 139);
  doc.text('Certified by Head Coach / Technical Director', 20, yPos);
  doc.text('Official Digital Seal: SWIMFLOW-VERIFIED-CERT', pageWidth - 20, yPos, { align: 'right' });

  yPos += 14;
  doc.setFontSize(10);
  doc.setTextColor(14, 116, 144);
  doc.text('Signature: __________________________', 20, yPos);
  doc.text('Seal Stamp: [ A Q U A J O Y   S W I M ]', pageWidth - 20, yPos, { align: 'right' });

  // Save the PDF
  const cleanName = swimmer.name.replace(/\s+/g, '_');
  doc.save(`SwimFlow_Report_${cleanName}_${todayStr}.pdf`);
}
