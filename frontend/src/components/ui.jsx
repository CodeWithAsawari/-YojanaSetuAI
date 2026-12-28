import {
  ArrowRight,
  ArrowUpRight,
  Check,
  CircleHelp,
  FileSearch,
  ShieldCheck,
} from "lucide-react";
import { Link } from "react-router-dom";

export function Button({
  children,
  variant = "primary",
  className = "",
  ...props
}) {
  return (
    <button className={`button button-${variant} ${className}`} {...props}>
      {children}
    </button>
  );
}

export function PageHeading({ eyebrow, title, description, action }) {
  return (
    <div className="page-heading">
      <div>
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        <h1>{title}</h1>
        {description && <p>{description}</p>}
      </div>
      {action && <div className="page-heading-action">{action}</div>}
    </div>
  );
}

export function SectionTitle({ title, description, action }) {
  return (
    <div className="section-title">
      <div>
        <h2>{title}</h2>
        {description && <p>{description}</p>}
      </div>
      {action}
    </div>
  );
}

export function Panel({ children, className = "" }) {
  return <section className={`panel ${className}`}>{children}</section>;
}

export function EmptyState({
  icon: Icon = FileSearch,
  title,
  description,
  action,
  compact = false,
}) {
  return (
    <div className={`empty-state${compact ? " empty-state-compact" : ""}`}>
      <span className="empty-icon"><Icon size={22} strokeWidth={1.7} /></span>
      <h3>{title}</h3>
      <p>{description}</p>
      {action}
    </div>
  );
}

export function Notice({ children, tone = "info", icon: Icon = ShieldCheck }) {
  return (
    <div className={`notice notice-${tone}`} role="note">
      <Icon size={18} strokeWidth={1.8} />
      <div>{children}</div>
    </div>
  );
}

export function StatusPill({ children, tone = "neutral" }) {
  return <span className={`status-pill status-${tone}`}>{children}</span>;
}

export function Field({ label, hint, className = "", as, ...props }) {
  return (
    <label className={`form-field ${className}`}>
      <span>{label}{props.required && <span className="required-mark"> *</span>}</span>
      {as === "select" ? (
        <select {...props} className="input-control">
          {props.children}
        </select>
      ) : (
        <input {...props} className="input-control" />
      )}
      {hint && <small>{hint}</small>}
    </label>
  );
}

export function TextAreaField({ label, hint, className = "", ...props }) {
  return (
    <label className={`form-field ${className}`}>
      <span>{label}</span>
      <textarea {...props} className="input-control textarea-control" />
      {hint && <small>{hint}</small>}
    </label>
  );
}

export function StepIndicator({ steps, currentStep }) {
  return (
    <ol className="step-indicator">
      {steps.map((step, index) => {
        const done = index < currentStep;
        const active = index === currentStep;
        return (
          <li className={`${done ? "step-done " : ""}${active ? "step-active" : ""}`} key={step}>
            <span className="step-dot">{done ? <Check size={13} /> : index + 1}</span>
            <span>{step}</span>
          </li>
        );
      })}
    </ol>
  );
}

export function TextLink({ to, children }) {
  return <Link className="text-link" to={to}>{children} <ArrowRight size={15} /></Link>;
}

export function QuietLink({ to, children }) {
  return <Link className="quiet-link" to={to}>{children} <ArrowUpRight size={15} /></Link>;
}

export function InfoHint({ children }) {
  return <div className="info-hint"><CircleHelp size={15} />{children}</div>;
}
