import TransferForm from "@/components/traslado/TransferForm";

// Esta es la pagina que se ve cuando entras a /traslado en el navegador
// Basicamente carga el formulario de traslado con idioma español
export default function TransferPage() {
  return (
    <main
      style={{
        minHeight: "100vh",
        background: "#f8fafc",
        padding: "1rem",
      }}
    >
      <TransferForm locale="es" />
    </main>
  );
}