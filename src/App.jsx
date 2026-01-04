import { useState, useEffect } from "react";
import { Copy, Share2, FileText } from "lucide-react";
import ReportForm from "./components/ReportForm";
import WhatsAppPreview from "./components/WhatsAppPreview";
import {
  generateEndOfShiftReport,
  generateHourlyReport,
} from "./utils/reportTemplates";

function App() {
  const [selectedTemplate, setSelectedTemplate] = useState("end-of-shift");
  const [formData, setFormData] = useState({});
  const [generatedText, setGeneratedText] = useState("");
  const [copySuccess, setCopySuccess] = useState(false);

  useEffect(() => {
    // Generate report text whenever form data changes
    if (selectedTemplate === "end-of-shift") {
      setGeneratedText(generateEndOfShiftReport(formData));
    } else if (selectedTemplate === "hourly") {
      setGeneratedText(generateHourlyReport(formData));
    }
  }, [formData, selectedTemplate]);

  const handleCopyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(generatedText);
      setCopySuccess(true);
      setTimeout(() => setCopySuccess(false), 2000);
    } catch (err) {
      console.error("Failed to copy:", err);
      alert("Failed to copy to clipboard");
    }
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: "Report",
          text: generatedText,
        });
      } catch (err) {
        console.error("Error sharing:", err);
      }
    } else {
      alert("Share feature is not supported on this browser");
    }
  };

  return (
    <div className='min-h-screen bg-gradient-to-br from-green-50 to-blue-50'>
      {/* Header */}
      <header className='bg-green-600 text-white shadow-lg'>
        <div className='container mx-auto px-4 py-6'>
          <div className='flex items-center gap-3'>
            <FileText className='w-8 h-8' />
            <h1 className='text-2xl md:text-3xl font-bold'>
              Gilir Report Generator
            </h1>
          </div>
        </div>
      </header>

      <div className='container mx-auto px-4 py-8'>
        {/* Template Selection */}
        <div className='bg-white rounded-lg shadow-md p-6 mb-6'>
          <h2 className='text-xl font-semibold text-gray-800 mb-4'>
            Select Report Template
          </h2>
          <div className='flex flex-col sm:flex-row gap-4'>
            <button
              onClick={() => setSelectedTemplate("end-of-shift")}
              className={`flex-1 px-6 py-3 rounded-lg font-medium transition-colors ${
                selectedTemplate === "end-of-shift"
                  ? "bg-green-600 text-white shadow-lg"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              End Of Shift Report
            </button>
            <button
              onClick={() => setSelectedTemplate("hourly")}
              className={`flex-1 px-6 py-3 rounded-lg font-medium transition-colors ${
                selectedTemplate === "hourly"
                  ? "bg-green-600 text-white shadow-lg"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              Hourly Report
            </button>
          </div>
        </div>

        {/* Main Content */}
        <div className='grid grid-cols-1 lg:grid-cols-2 gap-6'>
          {/* Form Section */}
          <div className='bg-white rounded-lg shadow-md p-6 max-h-[800px] overflow-y-auto'>
            <ReportForm
              template={selectedTemplate}
              onDataChange={setFormData}
            />
          </div>

          {/* Preview Section */}
          <div className='space-y-4'>
            <div className='bg-white rounded-lg shadow-md p-6'>
              <h2 className='text-xl font-semibold text-gray-800 mb-4'>
                WhatsApp Preview
              </h2>
              <WhatsAppPreview text={generatedText} />
            </div>

            {/* Action Buttons */}
            <div className='bg-white rounded-lg shadow-md p-6'>
              <h3 className='text-lg font-semibold text-gray-800 mb-4'>
                Actions
              </h3>
              <div className='flex flex-col sm:flex-row gap-3'>
                <button
                  onClick={handleCopyToClipboard}
                  className='flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors'
                >
                  <Copy className='w-5 h-5' />
                  {copySuccess ? "Copied!" : "Copy to Clipboard"}
                </button>
                <button
                  onClick={handleShare}
                  className='flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors'
                >
                  <Share2 className='w-5 h-5' />
                  Share
                </button>
              </div>
              <p className='text-sm text-gray-500 mt-3'>
                💡 Data is automatically saved and will expire after 30 minutes
                of inactivity.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className='bg-gray-800 text-white mt-12'>
        <div className='container mx-auto px-4 py-6 text-center'>
          <p className='text-sm'>
            Gilir Report Generator by
            <a href='https://github.com/ryozzen99'>___ryozzen99</a>
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
