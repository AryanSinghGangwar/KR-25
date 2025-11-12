import { useState } from "react";
import axios from "axios";
import toast, { Toaster } from "react-hot-toast";
import { CheckCircle2, Loader2 } from "lucide-react";

function App() {
  document.title = "Karwaan'25";
  const [formData, setFormData] = useState({
    studentId: "",
    name: "",
    email: "",
  });

  const [linkedInVisited, setLinkedInVisited] = useState({
    account1: false,
    account2: false,
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [registeredName, setRegisteredName] = useState(""); // ✅ New state to hold name after submission

  const linkedInAccounts = {
    account1: "https://www.linkedin.com/company/tinggit/",
    account2:
      "https://www.linkedin.com/company/techeelashots/posts/?feedView=all",
  };

  // 🔗 Google Apps Script Web App URL
  const GOOGLE_SHEET_URL =
    "https://script.google.com/macros/s/AKfycbzYvsrpxxfGXCHEUHVlVpxPOgfmRbEezBsXAiD9TpgbUzNiwRyIgjXgRqYUQI3d0lKF9w/exec";

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleLinkedInClick = (account: "account1" | "account2", url: string) => {
    window.open(url, "_blank");
    setTimeout(() => {
      setLinkedInVisited((prev) => ({ ...prev, [account]: true }));
    }, 500);
  };

  const isFormValid = () => {
    const studentIdPattern = /^30\d{3}$/;
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return (
      studentIdPattern.test(formData.studentId) &&
      formData.name.trim().length > 0 &&
      emailPattern.test(formData.email) &&
      linkedInVisited.account1 &&
      linkedInVisited.account2
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isFormValid()) return;
    setIsSubmitting(true);

    try {
      // send as application/x-www-form-urlencoded to avoid CORS preflight
      const params = new URLSearchParams();
      params.append("studentId", formData.studentId);
      params.append("name", formData.name);
      params.append("email", formData.email);

      const res = await axios.post(GOOGLE_SHEET_URL, params, {
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
      });

      if (res.data?.status === "success") {
        setRegisteredName(formData.name); // ✅ Save name before clearing
        toast.success("🎉 Thanks for registering!");
        setSubmitSuccess(true);
        setFormData({ studentId: "", name: "", email: "" });
        setLinkedInVisited({ account1: false, account2: false });
      } else if (res.data?.status === "duplicate") {
        toast.error("⚠️ Already registered!");
      } else if (res.data?.status === "bad_request") {
        toast.error("❌ Invalid data sent.");
      } else {
        toast.error("❌ Something went wrong. Try again.");
      }
    } catch (error) {
      console.error(error);
      toast.error("❌ Network error. Please try again later.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black flex items-center justify-center p-4">
      <Toaster position="top-center" />
      <div className="w-full max-w-2xl">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-5xl md:text-6xl font-bold mb-3 bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-600 bg-clip-text text-transparent">
            Karwaan
          </h1>
          <p className="text-yellow-500/80 text-lg font-medium tracking-wide">
            by Mag.com
          </p>
          <div className="mt-4 h-1 w-32 mx-auto bg-gradient-to-r from-transparent via-yellow-500 to-transparent"></div>
        </div>

        {/* Form / Success Card */}
        <div className="bg-black/40 backdrop-blur-sm border border-yellow-500/20 rounded-2xl shadow-2xl p-8 md:p-12">
          {submitSuccess ? (
            <div className="text-center py-12">
              <CheckCircle2 className="w-20 h-20 text-yellow-500 mx-auto mb-4 animate-pulse" />
              <h2 className="text-3xl font-bold text-yellow-400 mb-2">
                Registration Successful!
              </h2>
              <p className="text-gray-400">
                See you at{" "}
                <span className="text-yellow-400 font-semibold">Karwaan</span>,{" "}
                {registeredName || "Participant"}!
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Student ID */}
              <div>
                <label
                  htmlFor="studentId"
                  className="block text-sm font-semibold text-yellow-400 mb-2"
                >
                  Student ID
                </label>
                <input
                  type="text"
                  id="studentId"
                  name="studentId"
                  value={formData.studentId}
                  onChange={handleInputChange}
                  placeholder="30XXX"
                  maxLength={5}
                  className="w-full px-4 py-3 bg-black/50 border border-yellow-500/30 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-yellow-500 focus:ring-2 focus:ring-yellow-500/20 transition-all"
                  required
                />
              </div>

              {/* Name */}
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-semibold text-yellow-400 mb-2"
                >
                  Full Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="Enter your full name"
                  className="w-full px-4 py-3 bg-black/50 border border-yellow-500/30 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-yellow-500 focus:ring-2 focus:ring-yellow-500/20 transition-all"
                  required
                />
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-semibold text-yellow-400 mb-2"
                >
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="your.email@example.com"
                  className="w-full px-4 py-3 bg-black/50 border border-yellow-500/30 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-yellow-500 focus:ring-2 focus:ring-yellow-500/20 transition-all"
                  required
                />
              </div>

              {/* LinkedIn */}
              <div className="pt-4 border-t border-yellow-500/20">
                <p className="text-sm font-semibold text-yellow-400 mb-4">
                  Follow our Performance Partners on LinkedIn to complete
                  registration:
                </p>

                <div className="space-y-3">
                  {Object.entries(linkedInAccounts).map(([key, url]) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() =>
                        handleLinkedInClick(
                          key as "account1" | "account2",
                          url
                        )
                      }
                      className={`w-full flex items-center justify-between p-4 border rounded-lg transition-all ${
                        linkedInVisited[key as "account1" | "account2"]
                          ? "bg-yellow-500/10 border-yellow-500/50 cursor-default"
                          : "bg-black/30 border-yellow-500/20 hover:border-yellow-500/40 hover:bg-black/20"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <CheckCircle2
                          className={`w-5 h-5 transition-colors ${
                            linkedInVisited[key as "account1" | "account2"]
                              ? "text-yellow-500"
                              : "text-gray-600"
                          }`}
                        />
                        <span
                          className={`transition-colors ${
                            linkedInVisited[key as "account1" | "account2"]
                              ? "text-yellow-400"
                              : "text-gray-300"
                          }`}
                        >
                          {key === "account1" ? "Tinggit" : "Techeela"}
                        </span>
                      </div>
                      {linkedInVisited[key as "account1" | "account2"] && (
                        <span className="text-xs text-yellow-400 font-semibold">
                          Done
                        </span>
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={!isFormValid() || isSubmitting}
                className={`w-full py-4 px-6 rounded-lg font-bold text-lg transition-all duration-300 ${
                  isFormValid() && !isSubmitting
                    ? "bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 text-black shadow-lg shadow-yellow-500/20 hover:shadow-yellow-500/40 transform hover:scale-[1.02]"
                    : "bg-gray-700 text-gray-500 cursor-not-allowed"
                }`}
              >
                {isSubmitting ? (
                  <span className="flex items-center justify-center gap-2">
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Registering...
                  </span>
                ) : (
                  "Complete Registration"
                )}
              </button>
            </form>
          )}
        </div>

        <p className="text-center text-gray-500 text-sm mt-6">
          Registration for Karwaan Event
        </p>
      </div>
    </div>
  );
}

export default App;
