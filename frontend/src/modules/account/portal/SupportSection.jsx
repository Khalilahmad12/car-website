import React, { useState } from 'react';
import { HelpCircle, Headphones, Mail, Phone, Send, CheckCircle2, ChevronDown, ChevronUp, AlertCircle, Clock } from 'lucide-react';

export default function SupportSection() {
  const [ticketForm, setTicketForm] = useState({
    subject: '',
    category: 'Billing & Payments',
    message: ''
  });

  const [submittedTicket, setSubmittedTicket] = useState(null);
  const [openFaq, setOpenFaq] = useState(null);

  const faqs = [
    {
      q: 'How does the Rent-to-Buy scheme work?',
      a: 'Under our Rent-to-Buy scheme, you make fixed monthly payments over an agreed term (typically 36 months). At the end of the contract term, you have the option to purchase the vehicle outright for a £1.00 fee.'
    },
    {
      q: 'When are monthly payments collected?',
      a: 'Monthly rental payments are collected via Direct Debit on your preferred monthly date (e.g. 1st or 15th of each month).'
    },
    {
      q: 'What is included in my monthly rental payment?',
      a: 'All monthly rentals include UK Road Tax (VED), MOT coverage, and standard warranty protection. Insurance and routine servicing can also be bundled.'
    },
    {
      q: 'Can I settle my contract early?',
      a: 'Yes, early settlement options are available at any point during your rental term with zero hidden penalty charges.'
    }
  ];

  const handleTicketSubmit = (e) => {
    e.preventDefault();
    setSubmittedTicket({
      id: `TKT-${Math.floor(100000 + Math.random() * 900000)}`,
      subject: ticketForm.subject,
      category: ticketForm.category,
      date: 'Just now',
      status: 'Open'
    });
    setTicketForm({ subject: '', category: 'Billing & Payments', message: '' });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-4 border-b border-slate-100">
        <div>
          <h2 className="text-2xl font-black text-[#0b121b] tracking-tight">Customer Support</h2>
          <p className="text-slate-500 text-sm mt-0.5">
            Get help with your agreement, raise support tickets, or search dealership FAQs.
          </p>
        </div>
      </div>

      {/* Contact Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-xs flex items-center gap-3.5">
          <div className="p-3 bg-emerald-50 text-emerald-700 rounded-xl shrink-0">
            <Phone className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[11px] font-bold text-slate-400 uppercase block">Phone Support</span>
            <span className="text-sm font-black text-[#0b121b]">+44 (0)800 123 4567</span>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-xs flex items-center gap-3.5">
          <div className="p-3 bg-emerald-50 text-emerald-700 rounded-xl shrink-0">
            <Mail className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[11px] font-bold text-slate-400 uppercase block">Email Support</span>
            <span className="text-sm font-black text-[#0b121b]">support@rent2buy.co.uk</span>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-xs flex items-center gap-3.5">
          <div className="p-3 bg-emerald-50 text-emerald-700 rounded-xl shrink-0">
            <Clock className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[11px] font-bold text-slate-400 uppercase block">Working Hours</span>
            <span className="text-sm font-black text-[#0b121b]">Mon - Sat: 9am - 6pm</span>
          </div>
        </div>
      </div>

      {/* Ticket Form */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-xs p-6 sm:p-8 space-y-6">
        <div>
          <h3 className="text-lg font-black text-[#0b121b]">Raise a Support Ticket</h3>
          <p className="text-slate-500 text-xs mt-0.5">Submit your request directly to our customer relationship team.</p>
        </div>

        {submittedTicket && (
          <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-900 rounded-xl text-xs font-bold space-y-1">
            <div className="flex items-center gap-2 text-emerald-800">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Support Ticket {submittedTicket.id} successfully created!</span>
            </div>
            <p className="text-slate-600 font-medium pl-6">
              Our support team will respond to "{submittedTicket.subject}" within 2 hours.
            </p>
          </div>
        )}

        <form onSubmit={handleTicketSubmit} className="space-y-4 text-xs font-bold">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-slate-700 mb-1">Subject *</label>
              <input
                type="text"
                required
                value={ticketForm.subject}
                onChange={(e) => setTicketForm({ ...ticketForm, subject: e.target.value })}
                placeholder="e.g. Question about next monthly payment"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 outline-none focus:border-[#8cc63f]"
              />
            </div>

            <div>
              <label className="block text-slate-700 mb-1">Category *</label>
              <select
                value={ticketForm.category}
                onChange={(e) => setTicketForm({ ...ticketForm, category: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 outline-none focus:border-[#8cc63f]"
              >
                <option value="Billing & Payments">Billing & Payments</option>
                <option value="Vehicle Maintenance">Vehicle Maintenance</option>
                <option value="Application Status">Application Status</option>
                <option value="General Query">General Query</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-slate-700 mb-1">Message Details *</label>
            <textarea
              required
              rows={4}
              value={ticketForm.message}
              onChange={(e) => setTicketForm({ ...ticketForm, message: e.target.value })}
              placeholder="Please describe your question or issue in detail..."
              className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 outline-none focus:border-[#8cc63f]"
            />
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              className="bg-[#8cc63f] hover:bg-[#7bb332] text-[#0b121b] font-black px-6 py-3 rounded-xl text-xs flex items-center gap-2 cursor-pointer shadow-xs transition-all"
            >
              <Send className="w-4 h-4" />
              <span>Submit Ticket</span>
            </button>
          </div>
        </form>
      </div>

      {/* FAQ Accordion */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-xs p-6 sm:p-8 space-y-4">
        <h3 className="text-lg font-black text-[#0b121b]">Frequently Asked Questions</h3>
        <div className="divide-y divide-slate-100">
          {faqs.map((faq, idx) => (
            <div key={idx} className="py-3.5">
              <button
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                className="w-full flex items-center justify-between text-left font-bold text-sm text-[#0b121b] hover:text-[#8cc63f] transition-colors cursor-pointer"
              >
                <span>{faq.q}</span>
                {openFaq === idx ? (
                  <ChevronUp className="w-4 h-4 text-slate-400 shrink-0" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
                )}
              </button>
              {openFaq === idx && (
                <p className="mt-2 text-xs font-medium text-slate-600 leading-relaxed bg-slate-50 p-3.5 rounded-xl border border-slate-100">
                  {faq.a}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
