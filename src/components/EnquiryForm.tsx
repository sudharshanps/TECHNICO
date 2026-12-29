import { useEffect, useState } from 'react';
import { AlertCircle, CheckCircle2, Loader2, MessageCircle, Phone, Send } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { submitEnquiry } from '../services/dataService';
import { isFirebaseConfigured } from '../lib/firebase';
import { SITE_CONFIG, getWhatsAppUrl } from '../config/site';

interface FormState {
  fullName: string;
  company: string;
  email: string;
  phone: string;
  city: string;
  productCategory: string;
  productName: string;
  quantity: string;
  message: string;
  botField: string;
}

function encodeFormData(data: Record<string, string>): string {
  return Object.keys(data)
    .map((key) => `${encodeURIComponent(key)}=${encodeURIComponent(data[key])}`)
    .join('&');
}

export function EnquiryForm({
  initialCategory = '',
  initialProduct = '',
}: {
  initialCategory?: string;
  initialProduct?: string;
}) {
  const { categories } = useStore();
  const [form, setForm] = useState<FormState>({
    fullName: '',
    company: '',
    email: '',
    phone: '',
    city: '',
    productCategory: initialCategory,
    productName: initialProduct,
    quantity: '',
    message: '',
    botField: '',
  });

  useEffect(() => {
    setForm((prev) => ({
      ...prev,
      productCategory: initialCategory || prev.productCategory,
      productName: initialProduct || prev.productName,
    }));
  }, [initialCategory, initialProduct]);

  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<{ id?: string; channel: 'netlify' | 'netlify+firebase' } | null>(null);
  const [submitError, setSubmitError] = useState('');

  const validate = (): boolean => {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (form.fullName.trim().length < 2) next.fullName = 'Please enter your full name.';
    if (!form.company.trim()) next.company = 'Please enter your company or institution name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    const digits = form.phone.replace(/\D/g, '');
    if (digits.length < 10 || digits.length > 15) {
      next.phone = 'Please enter a valid 10–15 digit phone number.';
    }
    if (!form.message.trim()) next.message = 'Please share your requirements or message.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError('');
    if (!validate()) return;

    setSubmitting(true);
    try {
      // 1. Primary delivery: Netlify Forms (URL-encoded POST to "/")
      const response = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: encodeFormData({
          'form-name': 'enquiry',
          'bot-field': form.botField,
          fullName: form.fullName.trim(),
          company: form.company.trim(),
          email: form.email.trim(),
          phone: form.phone.trim(),
          city: form.city.trim(),
          productCategory: form.productCategory.trim(),
          productName: form.productName.trim(),
          quantity: form.quantity.trim(),
          message: form.message.trim(),
        }),
      });

      if (!response.ok) {
        throw new Error(`Form submission failed with HTTP ${response.status}`);
      }

      // 2. Also persist in Firestore when Firebase keys are configured (never blocks Netlify delivery)
      let refId: string | undefined;
      let channel: 'netlify' | 'netlify+firebase' = 'netlify';
      if (isFirebaseConfigured) {
        try {
          const res = await submitEnquiry({
            fullName: form.fullName.trim(),
            company: form.company.trim(),
            email: form.email.trim(),
            phone: form.phone.trim(),
            city: form.city.trim(),
            productCategory: form.productCategory.trim(),
            productName: form.productName.trim(),
            quantity: form.quantity.trim(),
            message: form.message.trim(),
          });
          refId = res.id;
          channel = 'netlify+firebase';
        } catch {
          // Netlify delivery already succeeded; ignore optional Firebase mirror failure
        }
      }

      setSubmittedRef({ id: refId, channel });
      setForm({
        fullName: '',
        company: '',
        email: '',
        phone: '',
        city: '',
        productCategory: '',
        productName: '',
        quantity: '',
        message: '',
        botField: '',
      });
    } catch {
      // Keep ALL typed details intact so the user never loses their enquiry!
      setSubmitError(
        'We could not deliver your enquiry online right now. Your details are kept below — please try again or send your enquiry directly via WhatsApp or phone.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass = (field: keyof FormState) =>
    `w-full rounded-md border bg-[#F4F7FB] px-3.5 py-2.5 text-sm text-[#0F1D2E] placeholder:text-[#7A8FA6] transition-colors focus:bg-white focus:outline-none ${
      errors[field] ? 'border-red-400 focus:border-red-500' : 'border-[#B0CAE7] focus:border-[#1D63B8]'
    }`;

  if (submittedRef) {
    return (
      <div className="rounded-xl border border-[#93C5FD] bg-[#EEF4FA] p-8 text-center">
        <CheckCircle2 className="mx-auto h-12 w-12 text-[#1D63B8]" />
        <h3 className="mt-4 text-xl font-bold text-[#0B2545]">Enquiry Sent</h3>
        <p className="mt-2 text-sm text-[#0F1D2E]">
          Thank you for contacting TECHNICO Laboratory Products. Our Coimbatore team has received your enquiry.
          {submittedRef.id && (
            <>
              {' '}Reference ID:{' '}
              <span className="font-mono font-bold text-[#0B2545]">{submittedRef.id}</span>
            </>
          )}
        </p>
        <button
          type="button"
          onClick={() => setSubmittedRef(null)}
          className="btn-primary mt-6 px-6 py-2.5 text-xs"
        >
          Submit Another Enquiry
        </button>
      </div>
    );
  }

  return (
    <form
      name="enquiry"
      method="POST"
      data-netlify="true"
      netlify-honeypot="bot-field"
      onSubmit={handleSubmit}
      noValidate
      className="space-y-4"
    >
      <input type="hidden" name="form-name" value="enquiry" />
      <p className="hidden" aria-hidden="true">
        <label>
          Do not fill this out:
          <input
            name="bot-field"
            value={form.botField}
            onChange={(e) => setForm({ ...form, botField: e.target.value })}
            tabIndex={-1}
            autoComplete="off"
          />
        </label>
      </p>

      {submitError && (
        <div
          role="alert"
          className="rounded-lg border border-red-200 bg-red-50 p-4 text-xs leading-relaxed text-red-900"
        >
          <div className="flex items-start gap-2">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
            <div>
              <p className="font-bold">Enquiry delivery failed</p>
              <p className="mt-1">{submitError}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {SITE_CONFIG.contacts.map((c) => (
                  <a
                    key={c.id}
                    href={getWhatsAppUrl(c.whatsappNumber, form.productName || undefined)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-md bg-[#128C7E] px-3 py-1.5 font-semibold text-white hover:bg-[#0e7266]"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    WhatsApp {c.name} ({c.phone})
                  </a>
                ))}
                <a
                  href={SITE_CONFIG.branch.landlineHref}
                  className="inline-flex items-center gap-1.5 rounded-md border border-[#B0CAE7] bg-white px-3 py-1.5 font-semibold text-[#0B2545] hover:bg-[#EEF4FA]"
                >
                  <Phone className="h-3.5 w-3.5" />
                  Call {SITE_CONFIG.branch.landline}
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="enq-fullName" className="mb-1.5 block text-xs font-semibold text-[#0F1D2E]">
            Full Name *
          </label>
          <input
            id="enq-fullName"
            name="fullName"
            type="text"
            value={form.fullName}
            onChange={(e) => setForm({ ...form, fullName: e.target.value })}
            placeholder="Your full name"
            className={inputClass('fullName')}
          />
          {errors.fullName && <p className="mt-1 text-[11px] text-red-600">{errors.fullName}</p>}
        </div>
        <div>
          <label htmlFor="enq-company" className="mb-1.5 block text-xs font-semibold text-[#0F1D2E]">
            Company / Institution *
          </label>
          <input
            id="enq-company"
            name="company"
            type="text"
            value={form.company}
            onChange={(e) => setForm({ ...form, company: e.target.value })}
            placeholder="College, company, or lab name"
            className={inputClass('company')}
          />
          {errors.company && <p className="mt-1 text-[11px] text-red-600">{errors.company}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="enq-email" className="mb-1.5 block text-xs font-semibold text-[#0F1D2E]">
            Email Address *
          </label>
          <input
            id="enq-email"
            name="email"
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="name@organization.com"
            className={inputClass('email')}
          />
          {errors.email && <p className="mt-1 text-[11px] text-red-600">{errors.email}</p>}
        </div>
        <div>
          <label htmlFor="enq-phone" className="mb-1.5 block text-xs font-semibold text-[#0F1D2E]">
            Phone Number *
          </label>
          <input
            id="enq-phone"
            name="phone"
            type="tel"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            placeholder="+91 9XXXXXXXXX"
            className={inputClass('phone')}
          />
          {errors.phone && <p className="mt-1 text-[11px] text-red-600">{errors.phone}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="enq-city" className="mb-1.5 block text-xs font-semibold text-[#0F1D2E]">
            City
          </label>
          <input
            id="enq-city"
            name="city"
            type="text"
            value={form.city}
            onChange={(e) => setForm({ ...form, city: e.target.value })}
            placeholder="e.g. Coimbatore"
            className={inputClass('city')}
          />
        </div>
        <div>
          <label htmlFor="enq-category" className="mb-1.5 block text-xs font-semibold text-[#0F1D2E]">
            Product Category
          </label>
          <select
            id="enq-category"
            name="productCategory"
            value={form.productCategory}
            onChange={(e) => setForm({ ...form, productCategory: e.target.value })}
            className={inputClass('productCategory')}
          >
            <option value="">Select a category</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.name}>
                {cat.name}
              </option>
            ))}
            <option value="Complete Turnkey Lab">Complete Turnkey Lab</option>
            <option value="Other / General Enquiry">Other / General Enquiry</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="enq-productName" className="mb-1.5 block text-xs font-semibold text-[#0F1D2E]">
            Product Name / Model
          </label>
          <input
            id="enq-productName"
            name="productName"
            type="text"
            value={form.productName}
            onChange={(e) => setForm({ ...form, productName: e.target.value })}
            placeholder="e.g. TLP-FH / 5, TLP-VSC"
            className={inputClass('productName')}
          />
        </div>
        <div>
          <label htmlFor="enq-quantity" className="mb-1.5 block text-xs font-semibold text-[#0F1D2E]">
            Quantity / Approximate Scope
          </label>
          <input
            id="enq-quantity"
            name="quantity"
            type="text"
            value={form.quantity}
            onChange={(e) => setForm({ ...form, quantity: e.target.value })}
            placeholder="e.g. 4 benches, 1 full lab"
            className={inputClass('quantity')}
          />
        </div>
      </div>

      <div>
        <label htmlFor="enq-message" className="mb-1.5 block text-xs font-semibold text-[#0F1D2E]">
          Requirements / Message *
        </label>
        <textarea
          id="enq-message"
          name="message"
          rows={4}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          placeholder="Tell us about your laboratory dimensions, utility needs, preferred configuration, or quotation timeline..."
          className={inputClass('message')}
        />
        {errors.message && <p className="mt-1 text-[11px] text-red-600">{errors.message}</p>}
      </div>

      <button type="submit" disabled={submitting} className="btn-primary w-full py-3.5 sm:w-auto sm:px-8">
        {submitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Sending...
          </>
        ) : (
          <>
            <Send className="h-4 w-4" />
            Submit Enquiry
          </>
        )}
      </button>
    </form>
  );
}
