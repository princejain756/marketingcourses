import React from 'react';
import { Mail, Calendar, MessageSquare } from 'lucide-react';
import { COURSE_CONFIG } from '../config';

interface EmailPreviewProps {
  studentName?: string;
  paymentReference?: string;
  amountPaid?: number;
}

export default function EmailPreview({ 
  studentName = "Rohit Deshmukh", 
  paymentReference = "pay_Rzp908mock123", 
  amountPaid = 999 
}: EmailPreviewProps) {
  return (
    <div className="bg-[#FBFBF9] min-h-screen p-4 sm:p-6 lg:p-8 font-sans flex flex-col items-center">
      <div className="max-w-4xl w-full">
        {/* Explanation Alert */}
        <div className="mb-6 bg-[#F5F2EB] border border-[#E6DFD3] p-4 rounded-2xl flex items-start gap-3 shadow-xs">
          <div className="p-2 bg-[#E6DFD3] text-[#1A1A1A] rounded-xl">
            <Mail className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-[#1A1A1A]">Email Automation Simulator</h3>
            <p className="text-xs text-gray-600 mt-1">
              This is an exact rendering of the transactional onboarding email triggered automatically via the <strong>Resend API</strong> or similar email service upon successful Razorpay payment.
            </p>
          </div>
        </div>

        {/* Email Client Wrapper */}
        <div className="bg-white rounded-3xl border border-[#E6DFD3] shadow-md overflow-hidden">
          {/* Email Header Panel (Like Outlook / Gmail) */}
          <div className="bg-[#F5F2EB] p-4 sm:p-6 border-b border-[#E6DFD3]">
            <div className="space-y-2 text-sm">
              <div className="flex flex-col sm:flex-row sm:items-center gap-1">
                <span className="text-gray-400 font-semibold w-16 text-xs uppercase tracking-wider">From:</span>
                <span className="text-[#1A1A1A] font-medium">
                  {COURSE_CONFIG.instructor.name} <span className="text-gray-400 font-normal">&lt;{COURSE_CONFIG.supportEmail}&gt;</span>
                </span>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-center gap-1">
                <span className="text-gray-400 font-semibold w-16 text-xs uppercase tracking-wider">To:</span>
                <span className="text-[#1A1A1A] font-medium font-mono text-xs">
                  {studentName.toLowerCase().replace(/\s+/g, '')}@gmail.com <span className="text-gray-400 font-normal">({studentName})</span>
                </span>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-center gap-1">
                <span className="text-gray-400 font-semibold w-16 text-xs uppercase tracking-wider">Subject:</span>
                <span style={{ fontFamily: 'Georgia, serif' }} className="text-[#1A1A1A] font-serif font-bold text-base">
                  🎉 Enrollment Confirmed: Welcome to {COURSE_CONFIG.name}!
                </span>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-center gap-1">
                <span className="text-gray-400 font-semibold w-16 text-xs uppercase tracking-wider">Date:</span>
                <span className="text-gray-600 text-xs font-mono">
                  {new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata', dateStyle: 'long', timeStyle: 'short' })} (IST)
                </span>
              </div>
            </div>
          </div>

          {/* Email Body Content (The actual responsive email HTML design) */}
          <div className="bg-[#F5F2EB] p-4 sm:p-8 flex justify-center border-b border-[#E6DFD3]">
            <div className="bg-white max-w-xl w-full rounded-2xl shadow-xs border border-[#E6DFD3] overflow-hidden text-slate-700">
              
              {/* Brand Banner */}
              <div className="p-6 text-center border-b border-[#E6DFD3] bg-[#1A1A1A] text-white">
                <div className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-1 font-mono">
                  ADELEV8 GROWTH COHORT
                </div>
                <div style={{ fontFamily: 'Georgia, serif' }} className="text-xl font-serif text-[#F5F2EB]">
                  {COURSE_CONFIG.name}
                </div>
              </div>

              {/* Email Inner Content */}
              <div className="p-6 sm:p-8 space-y-6 text-sm leading-relaxed">
                <p className="text-[#1A1A1A] text-base">
                  Hi <strong>{studentName}</strong>,
                </p>

                <p className="text-gray-600">
                  Congratulations! Your payment of <strong>₹{amountPaid}</strong> was processed successfully, and your registration for the upcoming cohort of the <strong>{COURSE_CONFIG.name}</strong> is officially locked in.
                </p>

                {/* Important Notice Callout */}
                <div className="bg-emerald-50 border border-emerald-100 p-4 rounded-xl space-y-3">
                  <div className="flex items-center gap-2 text-emerald-800 font-bold text-sm">
                    <MessageSquare className="w-5 h-5 text-emerald-600" />
                    <span>CRITICAL STEP: Join the WhatsApp Group</span>
                  </div>
                  <p className="text-xs text-emerald-700 leading-normal">
                    This is our primary cohort hub where we post the weekly Zoom class links, reminders, downloadable spreadsheets, and Q&A updates. Please click below to join directly.
                  </p>
                  <a
                    href={COURSE_CONFIG.whatsappGroupLink}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-2 w-full py-2.5 px-4 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-lg text-xs transition text-center shadow-xs cursor-pointer"
                  >
                    <MessageSquare className="w-4 h-4" />
                    Join Private WhatsApp Group
                  </a>
                </div>

                {/* Order Summary & Receipt Details */}
                <div className="bg-[#F5F2EB] p-4 rounded-xl space-y-2 border border-[#E6DFD3] text-xs">
                  <div className="font-bold text-[#1A1A1A] uppercase tracking-wider pb-1 border-b border-[#E6DFD3]">
                    Registration Summary
                  </div>
                  <div className="flex justify-between py-0.5">
                    <span className="text-gray-500">Student Name:</span>
                    <span className="font-medium text-[#1A1A1A]">{studentName}</span>
                  </div>
                  <div className="flex justify-between py-0.5">
                    <span className="text-gray-500">Course / Cohort:</span>
                    <span className="font-medium text-[#1A1A1A] text-right max-w-[250px] truncate">{COURSE_CONFIG.name}</span>
                  </div>
                  <div className="flex justify-between py-0.5">
                    <span className="text-gray-500">Format:</span>
                    <span className="font-medium text-[#1A1A1A]">{COURSE_CONFIG.format}</span>
                  </div>
                  <div className="flex justify-between py-0.5">
                    <span className="text-gray-500">Paid via Razorpay:</span>
                    <span className="font-bold text-[#1A1A1A]">₹{amountPaid}.00 INR</span>
                  </div>
                  <div className="flex justify-between py-0.5">
                    <span className="text-gray-500">Payment ID:</span>
                    <span className="font-mono text-gray-600">{paymentReference}</span>
                  </div>
                </div>

                {/* Next Steps / Timings */}
                <div className="space-y-3">
                  <h4 className="font-bold text-[#1A1A1A] text-sm flex items-center gap-1.5">
                    <Calendar className="w-4 h-4 text-indigo-600" />
                    Your Calendar & Live Schedule
                  </h4>
                  <ul className="space-y-2 text-xs text-gray-600 pl-1">
                    <li className="flex items-start gap-2">
                      <span className="text-indigo-600 font-bold">•</span>
                      <span><strong>First Live Lecture:</strong> {COURSE_CONFIG.date}</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-indigo-600 font-bold">•</span>
                      <span><strong>Regular Timings:</strong> {COURSE_CONFIG.timings}</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-indigo-600 font-bold">•</span>
                      <span><strong>Access Credentials:</strong> Your learning portal link & login will be emailed 24 hours prior to our first launch.</span>
                    </li>
                  </ul>

                  <div className="pt-2">
                    <a
                      href="https://calendar.google.com"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 hover:text-indigo-700 transition"
                    >
                      <Calendar className="w-3.5 h-3.5" />
                      Add Cohort to Google Calendar
                    </a>
                  </div>
                </div>

                <div className="border-t border-[#E6DFD3] pt-6 space-y-4">
                  <p className="text-xs text-gray-500">
                    If you have any questions or ran into technical issues accessing your student portal, simply reply to this email or ping me directly at <a href={`mailto:${COURSE_CONFIG.supportEmail}`} className="text-indigo-600 font-semibold">{COURSE_CONFIG.supportEmail}</a>.
                  </p>

                  <div>
                    <p className="text-xs font-bold text-[#1A1A1A]">Cheers,</p>
                    <p className="text-xs text-gray-500">{COURSE_CONFIG.instructor.name}</p>
                    <p className="text-[10px] text-indigo-600 font-semibold">Fan of Adelev8 · Dreams of being Founder</p>
                  </div>
                </div>

              </div>

              {/* Email Footer */}
              <div className="p-6 bg-[#F5F2EB] text-center border-t border-[#E6DFD3] space-y-2">
                <p className="text-[10px] text-gray-400">
                  Adelev8 Consulting Private Limited, Bengaluru, Karnataka, India
                </p>
                <div className="flex justify-center gap-3 text-[10px] text-gray-400">
                  <a href="#" className="hover:underline">Privacy Policy</a>
                  <span>•</span>
                  <a href="#" className="hover:underline">Terms of Service</a>
                  <span>•</span>
                  <a href="#" className="hover:underline">Unsubscribe</a>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
