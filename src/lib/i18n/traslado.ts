// Idiomas disponibles en la app
export type Locale = "es" | "en";

// Todos los textos que usa el formulario de traslado
interface TransferStrings {
  pageTitle: string;
  pageDescription: string;
  labelPackageCode: string;
  labelDestinationUnit: string;
  labelResidentName: string;
  labelVerificationCode: string;
  labelNotes: string;
  placeholderPackageCode: string;
  placeholderUnit: string;
  placeholderResident: string;
  placeholderVerification: string;
  placeholderNotes: string;
  buttonSubmit: string;
  buttonCancel: string;
  successMessage: string;
  errorRequired: string;
  labelPerishable: string;
  perishableWarning: string;
}

// Aca van las traducciones: español e ingles
const translations: Record<Locale, TransferStrings> = {
  es: {
    pageTitle: "Traslado de Encomienda",
    pageDescription:
      "Registra el traslado de un paquete desde conserjería hacia el departamento del residente.",
    labelPackageCode: "Código del paquete",
    labelDestinationUnit: "Departamento destino",
    labelResidentName: "Nombre del residente",
    labelVerificationCode: "Código de verificación (QR / PIN)",
    labelNotes: "Observaciones",
    placeholderPackageCode: "Ej: PKG-2026-0412",
    placeholderUnit: "Ej: 1201",
    placeholderResident: "Ej: María González",
    placeholderVerification: "Ingresa el código que muestra el residente",
    placeholderNotes: "Opcional: estado del paquete, daños, etc.",
    buttonSubmit: "Confirmar Traslado",
    buttonCancel: "Cancelar",
    successMessage: "Traslado registrado exitosamente.",
    errorRequired: "Este campo es obligatorio.",
    labelPerishable: "¿Es perecible?",
    perishableWarning:
      "⚠ Paquete perecible: entregar con prioridad inmediata.",
  },
  en: {
    pageTitle: "Package Transfer",
    pageDescription:
      "Register the transfer of a package from the front desk to the resident's unit.",
    labelPackageCode: "Package code",
    labelDestinationUnit: "Destination unit",
    labelResidentName: "Resident name",
    labelVerificationCode: "Verification code (QR / PIN)",
    labelNotes: "Notes",
    placeholderPackageCode: "E.g.: PKG-2026-0412",
    placeholderUnit: "E.g.: 1201",
    placeholderResident: "E.g.: María González",
    placeholderVerification: "Enter the code shown by the resident",
    placeholderNotes: "Optional: package condition, damages, etc.",
    buttonSubmit: "Confirm Transfer",
    buttonCancel: "Cancel",
    successMessage: "Transfer registered successfully.",
    errorRequired: "This field is required.",
    labelPerishable: "Is it perishable?",
    perishableWarning:
      "⚠ Perishable package: deliver with immediate priority.",
  },
};

// Esta funcion te devuelve los textos segun el idioma que le pases
// Si no le pasas nada, por defecto usa español
export function getTransferStrings(locale: Locale = "es"): TransferStrings {
  return translations[locale];
}
