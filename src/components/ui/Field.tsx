import { cloneElement, isValidElement, useId, type ComponentProps, type ReactElement } from "react";

const control =
  "w-full rounded-2xl border border-earth/20 bg-white px-4 text-lg text-ink transition-colors placeholder:text-earth/65 hover:border-earth/40 focus-visible:border-sage-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage-deep";

type ControlProps = { id?: string; "aria-describedby"?: string };

/**
 * Label, optional hint and one control. The hint sits between label and control, and the
 * control is pushed to the bottom of the cell, so paired fields keep their inputs level
 * even when only one of them has a hint.
 */
export function Field({
  label,
  hint,
  required = false,
  children,
  className = "",
}: {
  label: string;
  hint?: string;
  required?: boolean;
  children: ReactElement<ControlProps>;
  className?: string;
}) {
  const base = useId();
  const id = (isValidElement(children) && children.props.id) || `${base}-c`;
  const hintId = `${base}-h`;
  const field = isValidElement(children)
    ? cloneElement(children, {
        id,
        "aria-describedby": [children.props["aria-describedby"], hint && hintId].filter(Boolean).join(" ") || undefined,
      })
    : children;
  return (
    <div className={`flex flex-col justify-end gap-2 ${className}`}>
      <label htmlFor={id} className="label text-earth">
        {label}
        {required && (
          <span aria-hidden="true" className="ml-1 text-clay">
            *
          </span>
        )}
      </label>
      {hint && (
        <p id={hintId} className="text-base text-earth">
          {hint}
        </p>
      )}
      {field}
    </div>
  );
}

// :user-invalid only flags a field after the visitor has interacted with it.
const invalid = "[&:user-invalid]:border-[#a3332a] [&:user-invalid]:ring-2 [&:user-invalid]:ring-[#a3332a]/15 [&:user-invalid]:focus-visible:ring-[#a3332a]";

export const Input = (props: ComponentProps<"input">) => <input {...props} className={`h-13 ${control} ${invalid} ${props.className ?? ""}`} />;

export const Select = (props: ComponentProps<"select">) => (
  <select {...props} className={`select-chevron h-13 appearance-none pr-11 ${control} ${invalid} ${props.className ?? ""}`} />
);

export const Textarea = (props: ComponentProps<"textarea">) => <textarea {...props} className={`min-h-32 py-3 ${control} ${props.className ?? ""}`} />;
