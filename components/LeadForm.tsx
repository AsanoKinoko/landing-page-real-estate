"use client";

import { FormEvent, useMemo, useState } from "react";

type LeadFormProps = {
  compact?: boolean;
};

type FormState = {
  fullName: string;
  phone: string;
  demand: string;
  contactTime: string;
};

type Errors = Partial<Record<keyof FormState, string>>;

const INITIAL_STATE: FormState = {
  fullName: "",
  phone: "",
  demand: "Mua để ở",
  contactTime: "Trong giờ hành chính",
};

export function LeadForm({ compact = false }: LeadFormProps) {
  const [form, setForm] = useState<FormState>(INITIAL_STATE);
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);

  const wrapperClass = useMemo(
    () =>
      compact
        ? "space-y-4"
        : "mx-auto w-full max-w-4xl rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8",
    [compact],
  );

  const validate = () => {
    const nextErrors: Errors = {};

    if (!form.fullName.trim()) {
      nextErrors.fullName = "Vui lòng nhập họ tên.";
    }

    if (!/^(0|\+84)(\d{9})$/.test(form.phone.replace(/\s/g, ""))) {
      nextErrors.phone = "Số điện thoại chưa đúng định dạng Việt Nam.";
    }

    if (!form.demand.trim()) {
      nextErrors.demand = "Vui lòng chọn nhu cầu.";
    }

    if (!form.contactTime.trim()) {
      nextErrors.contactTime = "Vui lòng chọn khung giờ liên hệ.";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(false);

    if (!validate()) return;

    setSubmitted(true);
    setForm(INITIAL_STATE);
    setErrors({});
  };

  return (
    <form onSubmit={handleSubmit} className={wrapperClass} noValidate>
      {!compact ? (
        <div className="mb-4">
          <h2 className="text-2xl font-bold text-slate-900">Đăng ký tư vấn 1:1</h2>
          <p className="mt-2 text-sm text-slate-700">
            Nhận bảng giá mới nhất và chính sách ưu đãi theo từng giỏ hàng mở bán.
          </p>
        </div>
      ) : null}

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Họ tên" error={errors.fullName}>
          <input
            aria-label="Họ tên"
            value={form.fullName}
            onChange={(e) => setForm((prev) => ({ ...prev, fullName: e.target.value }))}
            className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200"
            placeholder="Nguyễn Văn A"
          />
        </Field>

        <Field label="Số điện thoại" error={errors.phone}>
          <input
            aria-label="Số điện thoại"
            value={form.phone}
            onChange={(e) => setForm((prev) => ({ ...prev, phone: e.target.value }))}
            className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200"
            placeholder="0912 345 678"
          />
        </Field>

        <Field label="Nhu cầu" error={errors.demand}>
          <select
            aria-label="Nhu cầu"
            value={form.demand}
            onChange={(e) => setForm((prev) => ({ ...prev, demand: e.target.value }))}
            className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200"
          >
            <option>Mua để ở</option>
            <option>Đầu tư cho thuê</option>
            <option>Đầu tư trung - dài hạn</option>
          </select>
        </Field>

        <Field label="Khung giờ liên hệ" error={errors.contactTime}>
          <select
            aria-label="Khung giờ liên hệ"
            value={form.contactTime}
            onChange={(e) => setForm((prev) => ({ ...prev, contactTime: e.target.value }))}
            className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200"
          >
            <option>Trong giờ hành chính</option>
            <option>Buổi tối (18:00 - 21:00)</option>
            <option>Cuối tuần</option>
          </select>
        </Field>
      </div>

      <button
        type="submit"
        className="mt-5 w-full rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2"
      >
        Đăng ký tư vấn ngay
      </button>

      <p className="mt-3 text-xs text-slate-500">
        Chúng tôi cam kết bảo mật thông tin, chỉ sử dụng cho mục đích tư vấn dự án.
      </p>

      {submitted ? (
        <p className="mt-3 rounded-lg bg-emerald-50 px-3 py-2 text-sm text-emerald-700">
          Gửi thành công! Chuyên viên sẽ liên hệ với bạn trong thời gian sớm nhất.
        </p>
      ) : null}
    </form>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block space-y-1 text-sm font-medium text-slate-800">
      <span>{label}</span>
      {children}
      {error ? <span className="text-xs text-red-600">{error}</span> : null}
    </label>
  );
}