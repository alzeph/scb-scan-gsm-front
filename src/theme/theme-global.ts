import { createTheme, rem } from "@mantine/core";

export const theme = createTheme({
  autoContrast: true,
  fontFamily: "Work Sans, sans-serif",
  headings: {
    fontFamily: "Urbanist, sans-serif",
    fontWeight: "700",
    sizes: {
      h1: { fontSize: rem(36), lineHeight: "1.25" },
      h2: { fontSize: rem(32), lineHeight: "1.3" },
      h3: { fontSize: rem(28), lineHeight: "1.35" },
      h4: { fontSize: rem(24), lineHeight: "1.4" },
      h5: { fontSize: rem(20), lineHeight: "1.45" },
      h6: { fontSize: rem(16), lineHeight: "1.5" },
    },
  },
  fontSizes: {
    xs: rem(12),
    sm: rem(13),
    md: rem(15),
    lg: rem(16),
    xl: rem(18),
  },

  colors: {
    // Couleur primaire - Bleu marine profond mais percutant
    primary: [
      "#f8f9ff", // Très subtil
      "#e8eaff", // Léger
      "#d1d6ff", // Doux
      "#b4bcff", // Modéré
      "#8f9aff", // Visible
      "#6b7aff", // Percutant mais équilibré
      "#4c5eff", // Fort
      "#2d42ff", // Très fort
      "#1a2bcc", // Intense
      "#09114f", // Original - le plus foncé
    ],

    // Couleur secondaire - Beige doré percutant
    secondary: [
      "#fefcf7", // Très subtil
      "#fcf7e8", // Léger
      "#f9f0d1", // Doux
      "#f5e8b4", // Modéré
      "#f0de8f", // Visible
      "#ebd46b", // Percutant
      "#e6ca4c", // Fort
      "#e0bf2d", // Très fort
      "#d4b01a", // Intense
      "#c9a612", // Le plus saturé
    ],

    // Danube - Bleu gris percutant
    danube: [
      "#f6f9fc",
      "#e8f1f7",
      "#d1e4f0",
      "#b4d5e8",
      "#8fc4de",
      "#6bb0d1", // Plus percutant que l'original
      "#4d9cc4",
      "#3388b7",
      "#1f74aa",
      "#6698cb", // Original conservé pour référence
    ],

    // Background - Neutre mais avec caractère
    background: [
      "#ffffff",
      "#fcfcfc",
      "#f9f9f9",
      "#f5f5f5",
      "#f2f2f2",
      "#eeeeee",
      "#eaeaea",
      "#e6e6e6",
      "#e2e2e2",
      "#f6f6f4", // Original conservé
    ],

    // Water - Gris-bleu percutant
    water: [
      "#f8f9fa",
      "#ecf0f1",
      "#dde4e6",
      "#cdd7d9",
      "#bcc9cc",
      "#aabbbd", // Plus défini que l'original
      "#97a8aa",
      "#849597",
      "#718284",
      "#cad2d3", // Original conservé
    ],

    // Success - Vert percutant mais professionnel
    success: [
      "#f0fdf0",
      "#dcfbdc",
      "#bef5be",
      "#9ced9c",
      "#7ae37a",
      "#5dd75d", // Percutant
      "#40c940",
      "#2bb82b",
      "#1aa51a",
      "#036a03", // Original conservé
    ],

    // Error/Danger - Rouge percutant mais sérieux
    error: [
      "#fdf2f2",
      "#fce8e8",
      "#f7d4d4",
      "#f1b8b8",
      "#ea9999",
      "#e17676", // Percutant
      "#d65555",
      "#c83636",
      "#b81d1d",
      "#420505", // Original conservé
    ],

    // Warning - Orange percutant
    warning: [
      "#fef9f2",
      "#fcf0e0",
      "#f7e2c4",
      "#f1d0a0",
      "#eabc78",
      "#e2a54e", // Percutant
      "#d99028",
      "#cc7c0a",
      "#b86900",
      "#895307", // Original conservé
    ],

    // Info - Bleu cyan percutant
    info: [
      "#f2fafa",
      "#e0f2f5",
      "#c4e7ed",
      "#a0d9e2",
      "#78c8d4",
      "#4eb5c4", // Percutant
      "#28a0b1",
      "#0a8a9d",
      "#007388",
      "#09627a", // Original conservé
    ],

    // Couleurs de texte
    text: [
      "#fafafa", // Gris très très clair
      "#f0f0f0",
      "#d9d9d9",
      "#c4c4c4",
      "#a6a6a6",
      "#8c8c8c",
      "#737373",
      "#595959", // équivalent de roadLabel
      "#404040",
      "#1a1a1a", // Noir profond / percutant
    ],

    // Labels spéciaux
    roadLabel: [
      "#ffffff",
      "#f0f0f0",
      "#e0e0e0",
      "#d0d0d0",
      "#c0c0c0",
      "#b0b0b0",
      "#a0a0a0",
      "#909090",
      "#808080",
      "#6b6b6b", // Original
    ],

    poiLabel: [
      "#ffffff",
      "#f5f5f5",
      "#eaeaea",
      "#dfdfdf",
      "#d4d4d4",
      "#c9c9c9",
      "#bebebe",
      "#b3b3b3",
      "#a8a8a8",
      "#8f8f8f", // Original
    ],

    // Mode sombre
    dark: [
      "#f6f6f4",
      "#e6e6e4",
      "#d6d6d4",
      "#c6c6c4",
      "#b6b6b4",
      "#a6a6a4",
      "#969694",
      "#868684",
      "#767674",
      "#09114f",
    ],
  },

  primaryColor: "primary",

  components: {
    Paper: {
      defaultProps: {
        withBorder: true,
      },
    },
    // Card: {
    //   defaultProps: {
    //     withBorder: false,
    //     bg: "white",
    //     c: 'primary.9'
    //   },
    // },
    Button: {
      defaultProps: {
        variant: "filled",
        radius: "lg",
      },
    },
    ThemeIcon: {
      defaultProps: {
        variant: "transparent",
      },
    },
    ActionIcon: {
      defaultProps: {
        variant: "transparent",
      },
    },
    // Text: {
    //   defaultProps: {
    //     c: 'primary.9'
    //   }
    // }
  },

  defaultGradient: {
    from: "secondary.5", // Plus percutant
    to: "primary.6", // Plus percutant
    deg: 90,
  },
  defaultRadius: "md",
});
