module.exports = function (api) {
  api.cache(true);
  return {
    presets: [
      // nada raro aquí; el preset de Expo añade el plugin de Worklets si detecta el paquete instalado
      ["babel-preset-expo"],
      "nativewind/babel",
    ],
    plugins: [
      ["module:react-native-dotenv", { moduleName: "@env", path: ".env" }],
      [
        "module-resolver",
        {
          root: ["./"],
          alias: {
            "@": "./",
            "@/components": "./components",
            "@/screens": "./screens",
            "@/hooks": "./hooks",
          },
        },
      ],
      // Tiene que ser el último:
      "react-native-reanimated/plugin",
    ],
  };
};
