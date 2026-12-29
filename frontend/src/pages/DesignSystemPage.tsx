import { useRef, useState, type FormEvent } from "react";
import { Link } from "react-router";
import { Badge } from "../components/ui/Badge";
import { Button } from "../components/ui/Button";
import { Card } from "../components/ui/Card";
import { FormField } from "../components/ui/FormField";
import { Input } from "../components/ui/Input";
import { Textarea } from "../components/ui/Textarea";

const palette = [
  { name: "Citron", role: "Primary", color: "bg-cb-primary" },
  { name: "Deep pine", role: "Secondary", color: "bg-cb-secondary" },
  { name: "Porcelain", role: "Background", color: "bg-cb-background" },
  { name: "White", role: "Surface", color: "bg-cb-surface-lowest" },
  { name: "Soft sage", role: "Container", color: "bg-cb-surface-container" },
  { name: "Deep ink", role: "Foreground", color: "bg-cb-on-surface" },
  { name: "Mint", role: "Success", color: "bg-cb-success-container" },
  { name: "Amber", role: "Warning", color: "bg-cb-warning-container" },
  { name: "Coral", role: "Error", color: "bg-cb-error-container" },
];

const buttonExamples = [
  { label: "Primary", variant: "primary" },
  { label: "Secondary", variant: "secondary" },
  { label: "Outline", variant: "outline" },
  { label: "Danger", variant: "danger" },
] as const;

const emailErrorMessage = "Nhập email theo định dạng name@example.com.";

export function DesignSystemPage() {
  const email = useRef<HTMLInputElement>(null);
  const [emailError, setEmailError] = useState(emailErrorMessage);
  const [formFeedback, setFormFeedback] = useState("");
  const [buttonFeedback, setButtonFeedback] = useState("");

  function checkExample(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!email.current?.validity.valid) {
      setEmailError(emailErrorMessage);
      setFormFeedback("Email mẫu chưa hợp lệ.");
      email.current?.focus();
      return;
    }
    setEmailError("");
    setFormFeedback("Dữ liệu mẫu hợp lệ.");
  }

  return (
    <>
      <header className="border-b border-cb-outline-variant bg-cb-surface-lowest">
        <div className="mx-auto flex max-w-cb-content flex-wrap items-center justify-between gap-cb-md px-cb-md py-cb-md sm:px-cb-xl">
          <Link
            to="/"
            className="inline-flex items-center gap-cb-sm rounded-cb-input text-cb-title-md text-cb-secondary"
          >
            <span
              aria-hidden="true"
              className="flex size-8 items-center justify-center rounded-cb-chip bg-cb-secondary"
            >
              <span className="size-3 rounded-cb-pill border-2 border-cb-primary" />
            </span>
            ContextBridge
          </Link>
          <Badge>Bản xem trước nội bộ</Badge>
        </div>
      </header>

      <main className="mx-auto grid max-w-cb-content gap-cb-lg px-cb-md py-cb-lg sm:px-cb-xl sm:py-cb-xl">
        <section
          aria-labelledby="design-system-title"
          className="rounded-cb-card bg-cb-secondary px-cb-lg py-cb-xl text-cb-on-secondary sm:px-cb-xl"
        >
          <h1
            id="design-system-title"
            className="text-cb-display text-cb-primary"
          >
            Citrus Bridge
          </h1>
          <p className="mt-cb-sm max-w-xl text-cb-body-lg">
            Xem bảng màu, kiểu chữ và các thành phần dùng chung trước khi triển
            khai giao diện ContextBridge.
          </p>
        </section>

        <div className="grid gap-cb-lg lg:grid-cols-[3fr_2fr]">
          <Card>
            <h2 className="text-cb-headline-md">Bảng màu</h2>
            <ul className="mt-cb-md grid grid-cols-2 gap-cb-md sm:grid-cols-3">
              {palette.map(({ name, role, color }) => (
                <li key={role} className="min-w-0">
                  <div
                    aria-hidden="true"
                    className={`h-10 rounded-cb-chip border border-cb-outline-variant ${color}`}
                  />
                  <p className="mt-cb-xs text-cb-label-lg">{name}</p>
                  <p className="text-cb-label-sm text-cb-on-surface-variant">
                    {role}
                  </p>
                </li>
              ))}
            </ul>
          </Card>

          <Card>
            <h2 className="text-cb-headline-md">Kiểu chữ</h2>
            <dl className="mt-cb-md divide-y divide-cb-outline-variant">
              <div className="pb-cb-md">
                <dt className="text-cb-label-sm text-cb-on-surface-variant">
                  Tiêu đề · Manrope
                </dt>
                <dd className="font-cb-heading text-cb-headline-lg text-cb-secondary">
                  Context Package
                </dd>
              </div>
              <div className="py-cb-md">
                <dt className="text-cb-label-sm text-cb-on-surface-variant">
                  Nội dung và nhãn · Inter
                </dt>
                <dd className="mt-cb-xs">
                  Kiểm tra nguồn và ngân sách token trước khi xuất.
                </dd>
              </div>
              <div className="pt-cb-md">
                <dt className="text-cb-label-sm text-cb-on-surface-variant">
                  Mã và số liệu · JetBrains Mono
                </dt>
                <dd className="mt-cb-xs font-cb-mono text-cb-mono-md wrap-anywhere tabular-nums">
                  docs/PROJECT_SCOPE.md
                  <br />
                  1.420 / 2.000 token (minh họa)
                </dd>
              </div>
            </dl>
          </Card>
        </div>

        <div className="grid items-start gap-cb-lg lg:grid-cols-[3fr_2fr]">
          <Card>
            <h2 className="text-cb-headline-md">Trường nhập</h2>
            <form
              noValidate
              onSubmit={checkExample}
              className="mt-cb-md grid gap-cb-md"
            >
              <FormField
                label="Email mẫu"
                helperText="Sử dụng địa chỉ giả lập để kiểm tra thông báo lỗi."
                error={emailError}
              >
                {(attributes) => (
                  <Input
                    {...attributes}
                    ref={email}
                    name="email"
                    type="email"
                    defaultValue="contextbridge"
                    autoComplete="off"
                    required
                  />
                )}
              </FormField>
              <FormField label="Ghi chú">
                {(attributes) => (
                  <Textarea
                    {...attributes}
                    name="notes"
                    placeholder="Nhập ghi chú mẫu…"
                  />
                )}
              </FormField>
              <FormField label="Mã tham chiếu">
                {(attributes) => (
                  <Input {...attributes} defaultValue="CB-004A" disabled />
                )}
              </FormField>
              <div className="flex flex-wrap items-center gap-cb-md">
                <Button type="submit">Kiểm tra dữ liệu</Button>
                <p role="status" className="text-cb-body-sm">
                  {formFeedback}
                </p>
              </div>
            </form>
          </Card>

          <Card className="grid gap-cb-lg">
            <section aria-labelledby="button-examples">
              <h2 id="button-examples" className="text-cb-headline-md">
                Nút
              </h2>
              <div className="mt-cb-md flex flex-wrap gap-cb-sm">
                {buttonExamples.map(({ label, variant }) => (
                  <Button
                    key={variant}
                    variant={variant}
                    onClick={() => setButtonFeedback(`Đã kích hoạt ${label}.`)}
                  >
                    {label}
                  </Button>
                ))}
                <Button disabled>Vô hiệu hóa</Button>
              </div>
              <p
                role="status"
                className="mt-cb-sm min-h-5 text-cb-body-sm text-cb-on-surface-variant"
              >
                {buttonFeedback}
              </p>
            </section>

            <section
              aria-labelledby="badge-examples"
              className="border-t border-cb-outline-variant pt-cb-lg"
            >
              <h2 id="badge-examples" className="text-cb-headline-md">
                Nhãn trạng thái
              </h2>
              <div className="mt-cb-md grid gap-cb-md">
                <div>
                  <h3 className="text-cb-title-md">Xử lý</h3>
                  <div className="mt-cb-sm flex flex-wrap gap-cb-sm">
                    <Badge>Pending</Badge>
                    <Badge variant="warning">Processing</Badge>
                    <Badge variant="success">Ready</Badge>
                    <Badge variant="error">Failed</Badge>
                  </div>
                </div>
                <div>
                  <h3 className="text-cb-title-md">Phê duyệt</h3>
                  <div className="mt-cb-sm flex flex-wrap gap-cb-sm">
                    <Badge>Draft</Badge>
                    <Badge variant="success">Approved</Badge>
                  </div>
                </div>
                <div>
                  <h3 className="text-cb-title-md">Vòng đời</h3>
                  <div className="mt-cb-sm flex flex-wrap gap-cb-sm">
                    <Badge variant="success">Active</Badge>
                    <Badge variant="warning">Superseded</Badge>
                    <Badge>Archived</Badge>
                  </div>
                </div>
              </div>
            </section>
          </Card>
        </div>
      </main>
    </>
  );
}
