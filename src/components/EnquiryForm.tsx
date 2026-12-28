import { useEffect, useState } from 'react';
import { AlertCircle, CheckCircle2, Loader2, Send } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { submitEnquiry } from '../services/dataService';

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
  const [result, setResult] = useState<{ id: string; mode: 'firebase' | 'local' } | null>(null);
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
      setResult(res);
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
      });
    } catch {
      setSubmitError('Unable to submit your enquiry right now. Please try again or reach us directly on WhatsApp.');
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass = (field: keyof FormState) =>
    `w-full rounded-md border bg-[#F4F7FB] px-3.5 py-2.5 text-sm text-[#0F1D2E] placeholder:text-[#7A8FA6] transition-colors focus:bg-white focus:outline-none ${
      errors[field] ? 'border-red-400 focus:border-red-500' : 'border-[#B0CAE7] focus:border-[#1D63B8]'
    }`;

  if (result) {
    return (
      <div className="rounded-xl border border-[#93C5FD] bg-[#EEF4FA] p-8 text-center">
        <CheckCircle2 className="mx-auto h-12 w-12 text-[#1D63B8]" />
        <h3 className="mt-4 text-xl font-bold text-[#0B2545]">Enquiry Received</h3>
        <p className="mt-2 text-sm text-[#0F1D2E]">
          Thank you for contacting TECHNICO. Reference ID:{' '}
          <span className="font-mono font-bold text-[#0B2545]">{result.id}</span>
        </p>
        {result.mode === 'local' && (
          <p className="mx-auto mt-3 max-w-md rounded-md border border-[#B0CAE7] bg-white px-3 py-2 text-xs text-[#52657A]">
            Preview mode: stored in local browser storage and visible in the Admin Portal. Connect Firebase environment variables for live cloud database notifications.
          </p>
        )}
        <button
          type="button"
          onClick={() => setResult(null)}
          className="btn-primary mt-6 px-6 py-2.5 text-xs"
        >
          Submit Another Enquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      {submitError && (
        <div className="flex items-start gap-2 rounded-md border border-red-200 bg-red-50 p-3.5 text-xs text-red-800">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{submitError}</span>
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-xs font-semibold text-[#0F1D2E]">Full Name *</label>
          <input
            type="text"
            value={form.fullName}
            onChange={(e) => setForm({ ...form, fullName: e.target.value })}
            placeholder="Your full name"
            className={inputClass('fullName')}
          />
          {errors.fullName && <p className="mt-1 text-[11px] text-red-600">{errors.fullName}</p>}
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-semibold text-[#0F1D2E]">Company / Institution *</label>
          <input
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
          <label className="mb-1.5 block text-xs font-semibold text-[#0F1D2E]">Email Address *</label>
          <input
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="name@organization.com"
            className={inputClass('email')}
          />
          {errors.email && <p className="mt-1 text-[11px] text-red-600">{errors.email}</p>}
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-semibold text-[#0F1D2E]">Phone Number *</label>
          <input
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
          <label className="mb-1.5 block text-xs font-semibold text-[#0F1D2E]">City</label>
          <input
            type="text"
            value={form.city}
            onChange={(e) => setForm({ ...form, city: e.target.value })}
            placeholder="e.g. Coimbatore"
            className={inputClass('city')}
          />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-semibold text-[#0F1D2E]">Product Category</label>
          <select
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
          <label className="mb-1.5 block text-xs font-semibold text-[#0F1D2E]">Product Name / Model</label>
          <input
            type="text"
            value={form.productName}
            onChange={(e) => setForm({ ...form, productName: e.target.value })}
            placeholder="e.g. TLP-FH / 5, TLP-VSC"
            className={inputClass('productName')}
          />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-semibold text-[#0F1D2E]">Quantity / Approximate Scope</label>
          <input
            type="text"
            value={form.quantity}
            onChange={(e) => setForm({ ...form, quantity: e.target.value })}
            placeholder="e.g. 4 benches, 1 full lab"
            className={inputClass('quantity')}
          />
        </div>
      </div>

      <div>
        <label className="mb-1.5 block text-xs font-semibold text-[#0F1D2E]">Requirements / Message *</label>
        <textarea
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
            Submitting...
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
