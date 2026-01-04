import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { useLocalStorageWithExpiry } from "../hooks/useLocalStorageWithExpiry";

const ReportForm = ({ template, onDataChange }) => {
  const storageKey = `report-${template}`;
  const [formData, setFormData] = useLocalStorageWithExpiry(storageKey, {});

  const handleChange = (field, value) => {
    const newData = { ...formData, [field]: value };
    setFormData(newData);
    onDataChange(newData);
  };

  const handleArrayChange = (field, index, value) => {
    const array = formData[field] || [""];
    array[index] = value;
    handleChange(field, array);
  };

  const addArrayItem = (field) => {
    const array = formData[field] || [""];
    handleChange(field, [...array, ""]);
  };

  const removeArrayItem = (field, index) => {
    const array = formData[field] || [""];
    if (array.length > 1) {
      handleChange(
        field,
        array.filter((_, i) => i !== index)
      );
    }
  };

  const renderInput = (label, field, type = "text", placeholder = "") => (
    <div className='mb-4'>
      <label className='block text-sm font-medium text-gray-700 mb-1'>
        {label}
      </label>
      <input
        type={type}
        value={formData[field] || ""}
        onChange={(e) => handleChange(field, e.target.value)}
        placeholder={placeholder}
        className='w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500'
      />
    </div>
  );

  const renderTextarea = (label, field, placeholder = "") => (
    <div className='mb-4'>
      <label className='block text-sm font-medium text-gray-700 mb-1'>
        {label}
      </label>
      <textarea
        value={formData[field] || ""}
        onChange={(e) => handleChange(field, e.target.value)}
        placeholder={placeholder}
        rows={4}
        className='w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500'
      />
    </div>
  );

  const renderDynamicList = (label, field) => {
    const items = formData[field] || [""];

    return (
      <div className='mb-4'>
        <label className='block text-sm font-medium text-gray-700 mb-2'>
          {label}
        </label>
        {items.map((item, index) => (
          <div key={index} className='flex gap-2 mb-2'>
            <input
              type='text'
              value={item}
              onChange={(e) => handleArrayChange(field, index, e.target.value)}
              placeholder={`Item ${index + 1}`}
              className='flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500'
            />
            {items.length > 1 && (
              <button
                type='button'
                onClick={() => removeArrayItem(field, index)}
                className='px-3 py-2 bg-red-500 text-white rounded-md hover:bg-red-600'
              >
                <Trash2 className='w-4 h-4' />
              </button>
            )}
          </div>
        ))}
        <button
          type='button'
          onClick={() => addArrayItem(field)}
          className='flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700'
        >
          <Plus className='w-4 h-4' />
          Add Item
        </button>
      </div>
    );
  };

  if (template === "end-of-shift") {
    return (
      <div className='space-y-4'>
        <h2 className='text-2xl font-bold text-gray-800 mb-4'>
          End Of Shift Report
        </h2>

        {renderInput("Shift Name", "shiftName", "text", "e.g., Shift 1")}

        <div className='border-t pt-4'>
          <h3 className='text-lg font-semibold text-gray-700 mb-3'>
            Ticket Summary
          </h3>
          {renderInput("Total All Chat/User", "totalAllChat", "number")}
          {renderInput("Total New Chat/User", "totalNewChat", "number")}
          {renderInput("Returning Chat/User", "returningChat", "number")}
          {renderInput(
            "Total Chat Served Agent",
            "totalChatServedAgent",
            "number"
          )}
          {renderInput("Total Solved BOT", "totalSolvedBot", "number")}
          {renderInput("Total Chat Resolved", "totalChatResolved", "number")}
          {renderInput("Total Tiket New", "totalTiketNew", "number")}
          {renderInput("Total Tiket Open", "totalTiketOpen", "number")}
          {renderInput(
            "Total Tiket Onprogress",
            "totalTiketOnprogress",
            "number"
          )}
          {renderInput("Total Tiket Solved", "totalTiketSolved", "number")}
        </div>

        <div className='border-t pt-4'>
          <h3 className='text-lg font-semibold text-gray-700 mb-3'>
            Ticket Summary (Email)
          </h3>
          {renderInput("Total Email Ticket", "totalEmailTicket", "number")}
          {renderInput("New", "emailNew", "number")}
          {renderInput("Open", "emailOpen", "number")}
          {renderInput("On Progress", "emailOnProgress", "number")}
          {renderInput("Pending", "emailPending", "number")}
          {renderInput("Solved", "emailSolved", "number")}
        </div>

        <div className='border-t pt-4'>
          {renderDynamicList("Top Sub Topics Chat", "topSubTopicsChat")}
          {renderDynamicList("Top Sub Topics Email", "topSubTopicsEmail")}
        </div>

        <div className='border-t pt-4'>
          <h3 className='text-lg font-semibold text-gray-700 mb-3'>WO Stats</h3>
          {renderInput("Total pembuatan WO Pra Imp", "woPraImpTotal", "number")}
          {renderInput(
            "Pengecekan tiket pengembalian Wo pra implementasi",
            "woPraImpCheck",
            "number"
          )}
          {renderInput(
            "Pengambalian wo pra implementasi",
            "woPraImpReturn",
            "number"
          )}
          {renderInput("Close WO pra Imp", "woPraImpClose", "number")}
          {renderInput("Total pembuatan WO Imp", "woImpTotal", "number")}
          {renderInput(
            "Pengecekan tiket pengembalian Wo implementasi",
            "woImpCheck",
            "number"
          )}
          {renderInput("Close WO Imp", "woImpClose", "number")}
        </div>

        <div className='border-t pt-4'>
          <h3 className='text-lg font-semibold text-gray-700 mb-3'>
            Agent Info
          </h3>
          {renderInput("Total Agent On Duty", "totalAgentOnDuty", "text")}
          {renderInput("Agent Extend/Push Productivity", "agentExtend", "text")}
        </div>

        <div className='border-t pt-4'>
          {renderTextarea(
            "Catatan & Kendala",
            "notes",
            "Enter notes and issues..."
          )}
        </div>
      </div>
    );
  }

  if (template === "hourly") {
    return (
      <div className='space-y-4'>
        <h2 className='text-2xl font-bold text-gray-800 mb-4'>Hourly Report</h2>

        {renderInput("Start Time", "startTime", "text", "e.g., 09:00 AM")}
        {renderInput("End Time", "endTime", "text", "e.g., 10:00 AM")}
        {renderInput("Reporter Name", "reporterName", "text", "Your name")}
        {renderInput("Shift Name", "shiftName", "text", "e.g., Shift Pagi")}

        <div className='border-t pt-4'>
          <h3 className='text-lg font-semibold text-gray-700 mb-3'>
            Rekap Tiket Masuk (Per Channel)
          </h3>
          {renderInput("WhatsApp", "whatsappTickets", "number")}
          {renderInput("Live Chat/Web chat", "liveChatTickets", "number")}
          {renderInput(
            "Total (optional - auto calculated)",
            "totalChannelTickets",
            "number"
          )}
        </div>

        <div className='border-t pt-4'>
          <h3 className='text-lg font-semibold text-gray-700 mb-3'>
            Status Tiket
          </h3>
          {renderInput("New Conversation", "newConversation", "number")}
          {renderInput("New Ticket", "newTicket", "number")}
          {renderInput("Open Ticket", "openTicket", "number")}
          {renderInput("On Progress", "onProgress", "number")}
          {renderInput("Pending", "pending", "number")}
          {renderInput("Solved", "solved", "number")}
          {renderInput("Closed", "closed", "number")}
          {renderInput(
            "Total (optional - auto calculated)",
            "totalStatusTickets",
            "number"
          )}
        </div>

        <div className='border-t pt-4'>
          <h3 className='text-lg font-semibold text-gray-700 mb-3'>
            Distribusi Agent
          </h3>
          {renderInput(
            "Shift Pagi",
            "shiftPagi",
            "text",
            "e.g., 10 (1 L1, 9 L0)"
          )}
        </div>

        <div className='border-t pt-4'>
          {renderTextarea(
            "Catatan & Kendala",
            "notes",
            "Enter notes and issues..."
          )}
        </div>
      </div>
    );
  }

  return null;
};

export default ReportForm;
