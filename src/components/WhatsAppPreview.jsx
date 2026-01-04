import { Check, CheckCheck } from "lucide-react";
import { format } from "date-fns";

const WhatsAppPreview = ({ text }) => {
  const currentTime = format(new Date(), "hh:mm a");

  return (
    <div className='w-full max-w-md mx-auto bg-[#0a1014] rounded-lg shadow-xl overflow-hidden'>
      {/* WhatsApp Header */}
      <div className='bg-[#1f2c33] px-4 py-3 flex items-center gap-3'>
        <div className='w-10 h-10 rounded-full bg-gray-500 flex items-center justify-center text-white font-semibold'>
          H
        </div>
        <div className='flex-1'>
          <div className='text-white font-medium'>Helpdesk L0 - L3</div>
          <div className='text-gray-400 text-xs'>
            Peruri ABC sedang mengetik...
          </div>
        </div>
      </div>

      {/* Chat Area */}
      <div
        className='p-4 min-h-[400px] max-h-[600px] overflow-y-auto'
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.03'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          backgroundColor: "#0a1014",
        }}
      >
        {/* Message Bubble */}
        <div className='flex justify-end mb-2'>
          <div className='bg-[#005c4b] rounded-lg px-3 py-2 max-w-[85%] shadow-md'>
            <pre className='text-white text-sm whitespace-pre-wrap font-sans leading-relaxed'>
              {text || "Preview will appear here..."}
            </pre>
            <div className='flex items-center justify-end gap-1 mt-1'>
              <span className='text-gray-300 text-xs'>{currentTime}</span>
              <CheckCheck className='w-4 h-4 text-blue-400' />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WhatsAppPreview;
