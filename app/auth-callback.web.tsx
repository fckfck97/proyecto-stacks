// app/auth-callback.web.web.tsx
import { useEffect, useState } from "react";
import { Text, View } from "react-native";

export default function AuthCallbackWeb() {
  const [redirectUrl, setRedirectUrl] = useState<string>("");
  const [showFallback, setShowFallback] = useState(false);

  useEffect(() => {
    // En web, procesar parámetros y redirigir automáticamente
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const address = params.get("address");
      const network = params.get("network");
      
      if (address) {
        // Construir URL de retorno (Universal Link)
        const returnUrl = `https://3j3gvvdp-3000.use2.devtunnels.ms/auth-callback.web?address=${encodeURIComponent(address)}&network=${network || "testnet"}`;
        setRedirectUrl(returnUrl);
        
        // Intentar redirect automático
        try {
          window.location.replace(returnUrl);
        } catch (error) {
          console.warn("Auto-redirect falló:", error);
        }
        
        // Mostrar fallback después de 3 segundos
        setTimeout(() => {
          setShowFallback(true);
        }, 3000);
      }
    }
  }, []);

  if (typeof window !== "undefined" && showFallback) {
    // Mostrar página web con botón de fallback
    document.body.innerHTML = `
      <div style="display: flex; flex-direction: column; justify-content: center; align-items: center; height: 100vh; background: #020617; color: white; font-family: system-ui; text-align: center; padding: 20px;">
        <h2>✅ Autenticación exitosa</h2>
        <p style="margin: 20px 0;">La conexión fue exitosa. Si tu app no se abrió automáticamente:</p>
        <a href="${redirectUrl}" style="background: #2563eb; color: white; padding: 12px 24px; border-radius: 8px; text-decoration: none; font-weight: bold; margin: 10px;">
          Volver a Eco Store
        </a>
        <p style="margin-top: 20px; font-size: 14px; color: #64748b;">
          O abre tu app manualmente
        </p>
      </div>
    `;
  }

  return (
    <View style={{ flex: 1, backgroundColor: "#020617", alignItems: "center", justifyContent: "center" }}>
      <Text style={{ color: "white", fontSize: 18, marginBottom: 10 }}>
        🔄 Redirigiendo a la app...
      </Text>
      <Text style={{ color: "#64748b", fontSize: 14 }}>
        Si no se abre automáticamente, verás un botón
      </Text>
    </View>
  );
}