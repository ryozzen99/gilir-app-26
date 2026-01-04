import { format } from "date-fns";

export const generateEndOfShiftReport = (data) => {
  const currentDate = format(new Date(), "dd-MM-yyyy");

  let report = `*Report End Of Shift ${data.shiftName || "[Shift Name]"}*\n\n`;
  report += `Time Checked: ${currentDate}\n\n`;

  report += `*Ticket Summary:*\n`;
  report += `• Total All Chat/User: ${data.totalAllChat || 0}\n`;
  report += `• Total New Chat/User: ${data.totalNewChat || 0}\n`;
  report += `• Returning Chat/User: ${data.returningChat || 0}\n`;
  report += `• Total Chat Served Agent: ${data.totalChatServedAgent || 0}\n`;
  report += `• Total Solved BOT: ${data.totalSolvedBot || 0}\n`;
  report += `• Total Chat Resolved: ${data.totalChatResolved || 0}\n`;
  report += `• Total Tiket New: ${data.totalTiketNew || 0}\n`;
  report += `• Total Tiket Open: ${data.totalTiketOpen || 0}\n`;
  report += `• Total Tiket Onprogress: ${data.totalTiketOnprogress || 0}\n`;
  report += `• Total Tiket Solved: ${data.totalTiketSolved || 0}\n\n`;

  report += `*Ticket Summary (Email):*\n`;
  report += `• Total Email Ticket: ${data.totalEmailTicket || 0}\n`;
  report += `  - New: ${data.emailNew || 0}\n`;
  report += `  - Open: ${data.emailOpen || 0}\n`;
  report += `  - On Progress: ${data.emailOnProgress || 0}\n`;
  report += `  - Pending: ${data.emailPending || 0}\n`;
  report += `  - Solved: ${data.emailSolved || 0}\n\n`;

  if (data.topSubTopicsChat && data.topSubTopicsChat.length > 0) {
    report += `*Top Sub Topics Chat:*\n`;
    data.topSubTopicsChat.forEach((topic, index) => {
      if (topic.trim()) {
        report += `${index + 1}. ${topic}\n`;
      }
    });
    report += `\n`;
  }

  if (data.topSubTopicsEmail && data.topSubTopicsEmail.length > 0) {
    report += `*Top Sub Topics Email:*\n`;
    data.topSubTopicsEmail.forEach((topic, index) => {
      if (topic.trim()) {
        report += `${index + 1}. ${topic}\n`;
      }
    });
    report += `\n`;
  }

  report += `*WO Stats:*\n`;
  report += `• Total pembuatan WO Pra Imp: ${data.woPraImpTotal || 0}\n`;
  report += `• Pengecekan tiket pengembalian Wo pra implementasi: ${
    data.woPraImpCheck || 0
  }\n`;
  report += `• Pengambalian wo pra implementasi: ${data.woPraImpReturn || 0}\n`;
  report += `• Close WO pra Imp: ${data.woPraImpClose || 0}\n`;
  report += `• Total pembuatan WO Imp: ${data.woImpTotal || 0}\n`;
  report += `• Pengecekan tiket pengembalian Wo implementasi: ${
    data.woImpCheck || 0
  }\n`;
  report += `• Close WO Imp: ${data.woImpClose || 0}\n\n`;

  report += `*Agent Info:*\n`;
  report += `• Total Agent On Duty: ${data.totalAgentOnDuty || 0}\n`;
  report += `• Agent Extend/Push Productivity: ${data.agentExtend || "-"}\n\n`;

  if (data.notes) {
    report += `*Catatan & Kendala:*\n${data.notes}\n`;
  }

  return report;
};

export const generateHourlyReport = (data) => {
  const currentDate = format(new Date(), "dd-MM-yyyy");

  let report = `*Hourly Report*\n\n`;
  report += `Tanggal: ${currentDate}\n`;
  report += `Jam Laporan: ${data.startTime || "[Start]"} – ${
    data.endTime || "[End]"
  }\n`;
  report += `Report By: ${data.reporterName || "[Name]"}\n`;
  report += `Shift: ${data.shiftName || "[Shift Name]"}\n\n`;

  report += `*Rekap Tiket Masuk (Per Channel):*\n`;
  report += `• WhatsApp: ${data.whatsappTickets || 0}\n`;
  report += `• Live Chat/Web chat: ${data.liveChatTickets || 0}\n`;
  const totalChannel =
    (parseInt(data.whatsappTickets) || 0) +
    (parseInt(data.liveChatTickets) || 0);
  report += `• Total: ${data.totalChannelTickets || totalChannel}\n\n`;

  report += `*Status Tiket:*\n`;
  report += `• New Conversation: ${data.newConversation || 0}\n`;
  report += `• New Ticket: ${data.newTicket || 0}\n`;
  report += `• Open Ticket: ${data.openTicket || 0}\n`;
  report += `• On Progress: ${data.onProgress || 0}\n`;
  report += `• Pending: ${data.pending || 0}\n`;
  report += `• Solved: ${data.solved || 0}\n`;
  report += `• Closed: ${data.closed || 0}\n`;
  const totalStatus = [
    data.newConversation,
    data.newTicket,
    data.openTicket,
    data.onProgress,
    data.pending,
    data.solved,
    data.closed,
  ].reduce((sum, val) => sum + (parseInt(val) || 0), 0);
  report += `• Total: ${data.totalStatusTickets || totalStatus}\n\n`;

  report += `*Distribusi Agent:*\n`;
  report += `• Shift Pagi: ${data.shiftPagi || "-"}\n\n`;

  if (data.notes) {
    report += `*Catatan & Kendala:*\n${data.notes}\n`;
  }

  return report;
};
