# 💻 Clima CLI · Weather & Daily Briefing

Widget meteorológico para **iOS / iPadOS** (Scriptable) con estética de ventana de terminal **macOS** (`zsh` / `tmux`), tipografía monoespaciada e iconos **SF Symbols**. Sin necesidad de API Keys ni suscripciones.

## ✨ Características Principales
* **Datos Completos sin API Key:** Impulsado por **Open-Meteo**, muestra temperatura actual, sensación térmica, mínima/máxima, punto de rocío, presión barométrica con tendencia (`↗` `→` `↘`), viento, ráfagas, visibilidad e índice UV.
* **Calidad del Aire y Astronomía:** Índice **US AQI**, partículas **PM2.5**, horario de amanecer/atardecer y fase lunar en tiempo real.
* **Diagnóstico Inteligente Tipo Semáforo:** Analiza las próximas 12 horas y te da recomendaciones accionables (`[OK]`, `[AVISO]`, `[ALERTA]`).
* **3 Daily Briefings Automáticos:** Programa notificaciones inteligentes a las **07:30** (mañana), **13:00** (tarde) y **20:30** (noche), además de alertas críticas por tormenta o lluvia fuerte.
* **Integración con Calendario:** Muestra tu próximo evento del día directamente en el widget.
* **9 Temas de Terminal:** `Rainbow`, `macOS Sonoma`, `OLED Puro`, `Matrix`, `Amber Retro`, `Dracula`, `Terminal Light`, `Midnight` y `Classic`.

## 📲 Instalación y Uso
1. Descarga **[Scriptable](https://apps.apple.com/app/scriptable/id1405459188)** en tu iPhone o iPad.
2. Importa `Clima_CLI.js` en Scriptable y ejecútalo.
3. Acepta los permisos de **Ubicación** (para detección automática por GPS) y **Notificaciones**. Si prefieres no usar GPS, puedes fijar cualquier ciudad del mundo desde el menú.
4. Añade el widget a tu pantalla de inicio.

### 🎛️ Parámetros opcionales (`Parameter`)
Cambia el tema de cada widget escribiendo su nombre en el parámetro:
`rainbow` · `macos` · `midnight` · `oled` · `light` · `matrix` · `amber` · `dracula` · `classic`
