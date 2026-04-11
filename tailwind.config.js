/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "./node_modules/@heroui/theme/dist/components/navbar.js",
  ],


  theme: {
    extend: {
      fontSize: {
        "Regular-Display-Large": [
          "3.5625rem",
          {
            lineHeight: "4rem",
            letterSpacing: "-0.01563rem",
            fontWeight: "400",
          },
        ],

        "Regular-Display-Medium": [
          "2.8125rem",
          { lineHeight: "3.25rem", letterSpacing: "0", fontWeight: "400" },
        ],

        "Regular-Display-Small": [
          "2.25rem",
          { lineHeight: "2.75rem", letterSpacing: "0", fontWeight: "400" },
        ],
        
        "Regular-Headline-Large": [
          "2rem",
          { lineHeight: "2.5rem", letterSpacing: "0", fontWeight: "400" },
        ],

        "Regular-Headline-Medium": [
          "1.75rem",
          { lineHeight: "2.25rem", letterSpacing: "0", fontWeight: "400" },
        ],

        "Regular-Headline-Small": [
          "1.5rem",
          { lineHeight: "2rem", letterSpacing: "0", fontWeight: "400" },
        ],

        "Regular-Title-Large": [
          "1.375rem",
          { lineHeight: "1.75rem", letterSpacing: "0", fontWeight: "400" },
        ],

        "Regular-Title-Medium": [
          "1rem",
          {
            lineHeight: "1.5rem",
            letterSpacing: "0.00938rem",
            fontWeight: "400",
          },
        ],

        "Regular-Title-Small": [
          "0.875rem",
          {
            lineHeight: "1.25rem",
            letterSpacing: "0.00625rem",
            fontWeight: "400",
          },
        ],

        "Regular-Label-Large": [
          "0.875rem",
          {
            lineHeight: "1.25rem",
            letterSpacing: "0.00625rem",
            fontWeight: "400",
          },
        ],

        "Regular-Label-Medium": [
          "0.75rem",
          {
            lineHeight: "1rem",
            letterSpacing: "0.03125rem",
            fontWeight: "400",
          },
        ],

        "Regular-Label-Small": [
          "0.6875rem",
          {
            lineHeight: "1rem",
            letterSpacing: "0.03125rem",
            fontWeight: "400",
          },
        ],

        "Regular-Body-Large": [
          "1rem",
          {
            lineHeight: "1.5rem",
            letterSpacing: "0.03125rem",
            fontWeight: "400",
          },
        ],

        "Regular-Body-Medium": [
          "0.875rem",
          {
            lineHeight: "1.25rem",
            letterSpacing: "0.01563rem",
            fontWeight: "400",
          },
        ],

        "Regular-Body-Small": [
          "0.75rem",
          { lineHeight: "1rem", letterSpacing: "0.025rem", fontWeight: "400" },
        ],

        // medium size
        "Medium-Display-Large": [
          "3.5625rem",
          {
            lineHeight: "4rem",
            letterSpacing: "-0.01563rem",
            fontWeight: "500",
          },
        ],

        "Medium-Display-Medium": [
          "2.8125rem",
          { lineHeight: "3.25rem", letterSpacing: "0", fontWeight: "500" },
        ],

        "Medium-Display-Small": [
          "2.25rem",
          { lineHeight: "2.75rem", letterSpacing: "0", fontWeight: "500" },
        ],

        "Medium-Headline-Large": [
          "2rem",
          { lineHeight: "2.5rem", letterSpacing: "0", fontWeight: "500" },
        ],

        "Medium-Headline-Medium": [
          "1.75rem",
          { lineHeight: "2.25rem", letterSpacing: "0", fontWeight: "500" },
        ],

        "Medium-Headline-Small": [
          "1.5rem",
          { lineHeight: "2rem", letterSpacing: "0", fontWeight: "500" },
        ],

        "Medium-Title-Large": [
          "1.375rem",
          { lineHeight: "1.75rem", letterSpacing: "0", fontWeight: "500" },
        ],

        "Medium-Title-Medium": [
          "1rem",
          {
            lineHeight: "1.5rem",
            letterSpacing: "0.00938rem",
            fontWeight: "500",
          },
        ],

        "Medium-Title-Small": [
          "0.875rem",
          {
            lineHeight: "1.25rem",
            letterSpacing: "0.00625rem",
            fontWeight: "500",
          },
        ],

        "Medium-Label-Large": [
          "0.875rem",
          {
            lineHeight: "1.25rem",
            letterSpacing: "0.00625rem",
            fontWeight: "500",
          },
        ],

        "Medium-Label-Medium": [
          "0.75rem",
          {
            lineHeight: "1rem",
            letterSpacing: "0.03125rem",
            fontWeight: "500",
          },
        ],

        "Medium-Label-Small": [
          "0.6875rem",
          {
            lineHeight: "1rem",
            letterSpacing: "0.03125rem",
            fontWeight: "500",
          },
        ],

        "Medium-Body-Large": [
          "1rem",
          {
            lineHeight: "1.5rem",
            letterSpacing: "0.03125rem",
            fontWeight: "500",
          },
        ],

        "Medium-Body-Medium": [
          "0.875rem",
          {
            lineHeight: "1.25rem",
            letterSpacing: "0.01563rem",
            fontWeight: "500",
          },
        ],

        "Medium-Body-Small": [
          "0.75rem",
          { lineHeight: "1rem", letterSpacing: "0.025rem", fontWeight: "500" },
        ],

        // Semi bold
        "Semi-bold-Display-Large": [
          "3.5625rem",
          {
            lineHeight: "4rem",
            letterSpacing: "-0.01563rem",
            fontWeight: "600",
          },
        ],

        "Semi-bold-Display-Medium": [
          "2.8125rem",
          { lineHeight: "3.25rem", letterSpacing: "0", fontWeight: "600" },
        ],

        "Semi-bold-Display-Small": [
          "2.25rem",
          { lineHeight: "2.75rem", letterSpacing: "0", fontWeight: "600" },
        ],

        "Semi-bold-Headline-Large": [
          "2rem",
          { lineHeight: "2.5rem", letterSpacing: "0", fontWeight: "600" },
        ],

        "Semi-bold-Headline-Medium": [
          "1.75rem",
          { lineHeight: "2.25rem", letterSpacing: "0", fontWeight: "600" },
        ],

        "Semi-bold-Headline-Small": [
          "1.5rem",
          { lineHeight: "2rem", letterSpacing: "0", fontWeight: "600" },
        ],

        "Semi-bold-Title-Large": [
          "1.375rem",
          { lineHeight: "1.75rem", letterSpacing: "0", fontWeight: "600" },
        ],

        "Semi-bold-Title-Medium": [
          "1rem",
          {
            lineHeight: "1.5rem",
            letterSpacing: "0.00938rem",
            fontWeight: "600",
          },
        ],

        "Semi-bold-Title-Small": [
          "0.875rem",
          {
            lineHeight: "1.25rem",
            letterSpacing: "0.00625rem",
            fontWeight: "600",
          },
        ],

        "Semi-bold-Label-Large": [
          "0.875rem",
          {
            lineHeight: "1.25rem",
            letterSpacing: "0.00625rem",
            fontWeight: "600",
          },
        ],

        "Semi-bold-Label-Medium": [
          "0.75rem",
          {
            lineHeight: "1rem",
            letterSpacing: "0.03125rem",
            fontWeight: "600",
          },
        ],

        "Semi-bold-Label-Small": [
          "0.6875rem",
          {
            lineHeight: "1rem",
            letterSpacing: "0.03125rem",
            fontWeight: "600",
          },
        ],

        "Semi-bold-Body-Large": [
          "1rem",
          {
            lineHeight: "1.5rem",
            letterSpacing: "0.03125rem",
            fontWeight: "600",
          },
        ],

        "Semi-bold-Body-Medium": [
          "0.875rem",
          {
            lineHeight: "1.25rem",
            letterSpacing: "0.01563rem",
            fontWeight: "600",
          },
        ],

        "Semi-bold-Body-Small": [
          "0.75rem",
          { lineHeight: "1rem", letterSpacing: "0.025rem", fontWeight: "600" },
        ],

        // Bold
        "Bold-Display-Large": [
          "3.5625rem",
          {
            lineHeight: "4rem",
            letterSpacing: "-0.01563rem",
            fontWeight: "700",
          },
        ],

        "Bold-Display-Medium": [
          "2.8125rem",
          { lineHeight: "3.25rem", letterSpacing: "0", fontWeight: "700" },
        ],

        "Bold-Display-Small": [
          "2.25rem",
          { lineHeight: "2.75rem", letterSpacing: "0", fontWeight: "700" },
        ],

        "Bold-Headline-Large": [
          "2rem",
          { lineHeight: "2.5rem", letterSpacing: "0", fontWeight: "700" },
        ],

        "Bold-Headline-Medium": [
          "1.75rem",
          { lineHeight: "2.25rem", letterSpacing: "0", fontWeight: "700" },
        ],

        "Bold-Headline-Small": [
          "1.5rem",
          { lineHeight: "2rem", letterSpacing: "0", fontWeight: "700" },
        ],

        "Bold-Title-Large": [
          "1.375rem",
          { lineHeight: "1.75rem", letterSpacing: "0", fontWeight: "700" },
        ],

        "Bold-Title-Medium": [
          "1rem",
          {
            lineHeight: "1.5rem",
            letterSpacing: "0.00938rem",
            fontWeight: "700",
          },
        ],

        "Bold-Title-Small": [
          "0.875rem",
          {
            lineHeight: "1.25rem",
            letterSpacing: "0.00625rem",
            fontWeight: "700",
          },
        ],

        "Bold-Label-Large": [
          "0.875rem",
          {
            lineHeight: "1.25rem",
            letterSpacing: "0.00625rem",
            fontWeight: "700",
          },
        ],

        "Bold-Label-Medium": [
          "0.75rem",
          {
            lineHeight: "1rem",
            letterSpacing: "0.03125rem",
            fontWeight: "700",
          },
        ],

        "Bold-Label-Small": [
          "0.6875rem",
          {
            lineHeight: "1rem",
            letterSpacing: "0.03125rem",
            fontWeight: "700",
          },
        ],

        "Bold-Body-Large": [
          "1rem",
          {
            lineHeight: "1.5rem",
            letterSpacing: "0.03125rem",
            fontWeight: "700",
          },
        ],

        "Bold-Body-Medium": [
          "0.875rem",
          {
            lineHeight: "1.25rem",
            letterSpacing: "0.01563rem",
            fontWeight: "700",
          },
        ],

        "Bold-Body-Small": [
          "0.75rem",
          { lineHeight: "1rem", letterSpacing: "0.025rem", fontWeight: "700" },
        ],
      },
      fontFamily: {
        // Font families from Figma
        inter: ["Inter"],
      },
      colors: {
        primary: {
          0: "#000000",
          10: "#192001",
          20: "#253800",
          30: "#334F00",
          40: "#466804",
          50: "#5E821D",
          60: "#7B9C3D",
          70: "#9BB665",
          80: "#BED097",
          90: "#DDE7C7",
          95: "#ECF1DF",
          98: "#F8FAF3",
          100: "#FFFFFF",
        },
        secondary: {
          0: "#000000",
          10: "#131F1F",
          20: "#1D3637",
          30: "#294E4F",
          40: "#3B6768",
          50: "#507F80",
          60: "#6C999A",
          70: "#8FB4B5",
          80: "#B0CCCC",
          90: "#D7E6E6",
          95: "#E8F1F1",
          98: "#F8FBFB",
          100: "#FFFFFF",
        },
        accent: {
          0: "#000000",
          10: "#351300",
          20: "#5B1C00",
          30: "#842900",
          40: "#A83A00",
          50: "#CA5200",
          60: "#E76F00",
          70: "#FD8F3F",
          80: "#FFB37A",
          90: "#FFD8B9",
          95: "#FFEBDB",
          98: "#FFF8F3",
          100: "#FFFFFF",
        },
        success: {
          0: "#000000",
          10: "#00230C",
          20: "#003B12",
          30: "#00571B",
          40: "#007128",
          50: "#008C3C",
          60: "#00A859",
          70: "#56C17C",
          80: "#8DD7A3",
          90: "#C6ECCF",
          95: "#FFEBDB",
          98: "#FFF8F3",
          100: "#FFFFFF",
        },
        error: {
          0: "#000000",
          10: "#3A0C00",
          20: "#6A0303",
          30: "#990009",
          40: "#C10012",
          50: "#E52A25",
          60: "#FF5341",
          70: "#FF7C65",
          80: "#FFA893",
          90: "#FFD5C9",
          95: "#FFEAE4",
          98: "#FFF7F4",
          100: "#FFFFFF",
        },
        neutral: {
          0: "#000000",
          10: "#1C1C1C",
          20: "#303030",
          30: "#484848",
          40: "#5F5F5F",
          50: "#777777",
          60: "#939393",
          70: "#ACACAC",
          80: "#C8C8C8",
          90: "#E3E3E3",
          95: "#F2F2F2",
          98: "#FBFBFB",
          100: "#FFFFFF",
        },
        PrimaryColor: "#466804",
        OnPrimaryColor: "#ffff",
        PrimaryContainer: "#E3E3E3",
        SecondaryColor: "#C10012",
        OnSecondary: "#ffff",
        SecondaryContainer: "#D7E6E6",
        OnSecondaryContainer: "#131F1F",
        AccentColor: "#C10012",
        AccentContainer: "#FFD8B9",
        OnAccentContainer: "#351300",
        SuccessColor: "#007128",
        OnSuccessColor: "#FFFF",
        SuccessContainer: "#C6ECCF",
        OnSuccessContainer: "#00230C",
        SurfaceColor: "#E3E3E3",
        OnSurfaceColor: "#000",
        OutlineColor: "#777777",
        OutlineVariant: "#C8C8C8",
      },
      // Tablet (768–1023px) follows mobile: `md`/`max-md` align with former `lg` cutoff.
      screens: {
        md: "1024px",
        lg: "1280px",
        xl: "1536px",
        "2xl": "1920px",
      },
    },
  },
  plugins: [
    function ({ addUtilities }) {
      addUtilities({
        ".calendar-white::-webkit-calendar-picker-indicator": {
          transform: "scale(1.5)",
          transformOrigin: "center",
        },
      });
    },
  ],
};
