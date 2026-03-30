"use client";

import { useState, type FormEvent, type ChangeEvent } from "react";
import { getTransferStrings, type Locale } from "@/lib/i18n/traslado";

// Los datos que captura el formulario
interface TransferFormData {
  packageCode: string;
  destinationUnit: string;
  residentName: string;
  verificationCode: string;
  isPerishable: boolean;
  notes: string;
}

// Props que recibe el componente (idioma, y callbacks opcionales)
interface TransferFormProps {
  locale?: Locale;
  onSubmit?: (data: TransferFormData) => void;
  onCancel?: () => void;
}

// Estado inicial del formulario, todo vacio
const INITIAL_FORM: TransferFormData = {
  packageCode: "",
  destinationUnit: "",
  residentName: "",
  verificationCode: "",
  isPerishable: false,
  notes: "",
};

export default function TransferForm({
  locale = "es",
  onSubmit,
  onCancel,
}: TransferFormProps) {
  // Traemos los textos segun el idioma
  const t = getTransferStrings(locale);

  const [formData, setFormData] = useState<TransferFormData>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof TransferFormData, string>>>({});
  const [submitted, setSubmitted] = useState(false);

  // Cada vez que el usuario escribe en un campo, actualiza el estado
  function handleChange(
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));

    // Si el campo tenia error, lo limpiamos apenas escribe
    if (errors[name as keyof TransferFormData]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  }

  // Revisa que los campos obligatorios no esten vacios
  function validate(): boolean {
    const next: typeof errors = {};

    if (!formData.packageCode.trim()) next.packageCode = t.errorRequired;
    if (!formData.destinationUnit.trim()) next.destinationUnit = t.errorRequired;
    if (!formData.residentName.trim()) next.residentName = t.errorRequired;
    if (!formData.verificationCode.trim()) next.verificationCode = t.errorRequired;

    setErrors(next);
    return Object.keys(next).length === 0;
  }

  // Cuando el conserje aprieta "Confirmar Traslado"
  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!validate()) return;

    // TODO: Aca despues conectamos la API real (POST /api/transfers)
    console.log("[TransferForm] datos enviados →", formData);
    onSubmit?.(formData);
    setSubmitted(true);
  }

  // Boton cancelar: limpia todo
  function handleReset() {
    setFormData(INITIAL_FORM);
    setErrors({});
    setSubmitted(false);
    onCancel?.();
  }

  // Si ya se envio el formulario, mostramos el mensaje de exito
  if (submitted) {
    return (
      <div style={styles.successCard}>
        <p style={styles.successText}>✅ {t.successMessage}</p>
        <button
          type="button"
          onClick={() => {
            setFormData(INITIAL_FORM);
            setSubmitted(false);
          }}
          style={{ ...styles.button, ...styles.buttonPrimary }}
        >
          {locale === "es" ? "Registrar otro" : "Register another"}
        </button>
      </div>
    );
  }

  // El formulario principal
  return (
    <div style={styles.formWrapper}>
      <h2 style={styles.heading}>{t.pageTitle}</h2>
      <p style={styles.description}>{t.pageDescription}</p>

      <div style={styles.grid}>
        {/* Codigo del paquete */}
        <FieldGroup
          label={t.labelPackageCode}
          name="packageCode"
          value={formData.packageCode}
          placeholder={t.placeholderPackageCode}
          error={errors.packageCode}
          onChange={handleChange}
          required
        />

        {/* Departamento destino */}
        <FieldGroup
          label={t.labelDestinationUnit}
          name="destinationUnit"
          value={formData.destinationUnit}
          placeholder={t.placeholderUnit}
          error={errors.destinationUnit}
          onChange={handleChange}
          required
        />

        {/* Nombre del residente */}
        <FieldGroup
          label={t.labelResidentName}
          name="residentName"
          value={formData.residentName}
          placeholder={t.placeholderResident}
          error={errors.residentName}
          onChange={handleChange}
          required
        />

        {/* Codigo de verificacion QR o PIN */}
        <FieldGroup
          label={t.labelVerificationCode}
          name="verificationCode"
          value={formData.verificationCode}
          placeholder={t.placeholderVerification}
          error={errors.verificationCode}
          onChange={handleChange}
          required
        />

        {/* Checkbox de perecible */}
        <div style={styles.checkboxRow}>
          <label style={styles.checkboxLabel}>
            <input
              type="checkbox"
              name="isPerishable"
              checked={formData.isPerishable}
              onChange={handleChange}
              style={styles.checkbox}
            />
            {t.labelPerishable}
          </label>
          {formData.isPerishable && (
            <p style={styles.perishableWarning}>{t.perishableWarning}</p>
          )}
        </div>

        {/* Observaciones (ocupa todo el ancho) */}
        <div style={{ ...styles.fieldGroup, gridColumn: "1 / -1" }}>
          <label style={styles.label}>{t.labelNotes}</label>
          <textarea
            name="notes"
            value={formData.notes}
            placeholder={t.placeholderNotes}
            onChange={handleChange}
            rows={3}
            style={styles.input as React.CSSProperties}
          />
        </div>
      </div>

      {/* Botones */}
      <div style={styles.actions}>
        <button
          type="button"
          onClick={handleReset}
          style={{ ...styles.button, ...styles.buttonSecondary }}
        >
          {t.buttonCancel}
        </button>
        <button
          type="button"
          onClick={handleSubmit}
          style={{ ...styles.button, ...styles.buttonPrimary }}
        >
          {t.buttonSubmit}
        </button>
      </div>
    </div>
  );
}

// Componente chico reutilizable para cada campo del formulario
interface FieldGroupProps {
  label: string;
  name: string;
  value: string;
  placeholder: string;
  error?: string;
  required?: boolean;
  onChange: (e: ChangeEvent<HTMLInputElement>) => void;
}

function FieldGroup({
  label,
  name,
  value,
  placeholder,
  error,
  required,
  onChange,
}: FieldGroupProps) {
  return (
    <div style={styles.fieldGroup}>
      <label style={styles.label}>
        {label}
        {required && <span style={styles.required}> *</span>}
      </label>
      <input
        type="text"
        name={name}
        value={value}
        placeholder={placeholder}
        onChange={onChange}
        style={{
          ...styles.input,
          ...(error ? styles.inputError : {}),
        }}
      />
      {error && <span style={styles.errorText}>{error}</span>}
    </div>
  );
}

// Estilos en linea (responsive gracias al grid con auto-fit)
// Nota: en produccion conviene migrar esto a Tailwind o CSS Modules
const styles: Record<string, React.CSSProperties> = {
  formWrapper: {
    maxWidth: 720,
    margin: "2rem auto",
    padding: "2rem",
    borderRadius: 12,
    background: "#ffffff",
    boxShadow: "0 2px 12px rgba(0,0,0,0.08)",
    fontFamily: "'Segoe UI', system-ui, sans-serif",
  },
  heading: {
    fontSize: "1.5rem",
    fontWeight: 700,
    marginBottom: "0.25rem",
    color: "#1a1a2e",
  },
  description: {
    fontSize: "0.95rem",
    color: "#6b7280",
    marginBottom: "1.5rem",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
    gap: "1.25rem",
  },
  fieldGroup: {
    display: "flex",
    flexDirection: "column",
    gap: "0.35rem",
  },
  label: {
    fontSize: "0.85rem",
    fontWeight: 600,
    color: "#374151",
  },
  required: {
    color: "#ef4444",
  },
  input: {
    padding: "0.65rem 0.85rem",
    borderRadius: 8,
    border: "1px solid #d1d5db",
    fontSize: "0.95rem",
    outline: "none",
    transition: "border-color 0.15s",
    width: "100%",
    boxSizing: "border-box" as const,
  },
  inputError: {
    borderColor: "#ef4444",
  },
  errorText: {
    fontSize: "0.78rem",
    color: "#ef4444",
  },
  checkboxRow: {
    gridColumn: "1 / -1",
    display: "flex",
    flexDirection: "column",
    gap: "0.5rem",
  },
  checkboxLabel: {
    display: "flex",
    alignItems: "center",
    gap: "0.5rem",
    fontSize: "0.95rem",
    fontWeight: 500,
    color: "#374151",
    cursor: "pointer",
  },
  checkbox: {
    width: 18,
    height: 18,
    accentColor: "#2563eb",
    cursor: "pointer",
  },
  perishableWarning: {
    padding: "0.5rem 0.75rem",
    borderRadius: 8,
    background: "#fef3c7",
    color: "#92400e",
    fontSize: "0.85rem",
    fontWeight: 500,
    border: "1px solid #fcd34d",
  },
  actions: {
    display: "flex",
    justifyContent: "flex-end",
    gap: "0.75rem",
    marginTop: "1.75rem",
  },
  button: {
    padding: "0.65rem 1.5rem",
    borderRadius: 8,
    fontSize: "0.95rem",
    fontWeight: 600,
    cursor: "pointer",
    border: "none",
    transition: "opacity 0.15s",
  },
  buttonPrimary: {
    background: "#2563eb",
    color: "#ffffff",
  },
  buttonSecondary: {
    background: "#f3f4f6",
    color: "#374151",
    border: "1px solid #d1d5db",
  },
  successCard: {
    maxWidth: 480,
    margin: "2rem auto",
    padding: "2rem",
    borderRadius: 12,
    background: "#f0fdf4",
    border: "1px solid #86efac",
    textAlign: