#!/bin/bash

# Verificación de Universal Links / App Links
echo "🔍 Verificando configuración de Universal Links..."

DOMAIN="3j3gvvdp-3000.use2.devtunnels.ms"

echo "📱 Verificando iOS (AASA)..."
curl -I "https://$DOMAIN/.well-known/apple-app-site-association" 2>/dev/null | grep -E "(HTTP|Content-Type)"

echo ""
echo "🤖 Verificando Android (App Links)..."
curl -I "https://$DOMAIN/.well-known/assetlinks.json" 2>/dev/null | grep -E "(HTTP|Content-Type)"

echo ""
echo "🌐 Verificando página de callback..."
curl -I "https://$DOMAIN/auth-callback.web" 2>/dev/null | grep -E "(HTTP|Content-Type)"

echo ""
echo "✅ Checklist de verificación:"
echo "1. Los archivos .well-known deben devolver HTTP 200"
echo "2. Content-Type debe ser application/json"
echo "3. La página /auth-callback.web debe existir (HTTP 200)"
echo ""
echo "📝 Para testear en dispositivo:"
echo "Safari (iOS): https://$DOMAIN/auth-callback.web?address=ST1TEST&network=testnet"
echo "Chrome (Android): Mismo URL - debe ofrecer 'Abrir en Eco Store'"