const BrandIcon = () => (
  <>
    <style>{`
        #brand path {
          stroke-dasharray: 500;
          stroke-dashoffset: 500;
          animation: animate 8s ease-in-out forwards infinite;
        }

        @keyframes animate {
          0% {
            stroke-dashoffset: 0;
            stroke-dasharray: 500;
          }
          50% {
            stroke-dashoffset: 500;
            stroke-dasharray: 100;
          }
          100% {
            stroke-dashoffset: 0;
            stroke-dasharray: 500;
          }
        }

        #brand stop:nth-child(1) {
          animation: gradient 4s ease infinite alternate;
        }

        #brand stop:nth-child(2) {
          animation: gradient 4s ease infinite;
        }

        @keyframes gradient {
          0% {
            stop-color: #00c6ff;
          }
          50% {
            stop-color: #0072ff;
          }
          100% {
            stop-color: #00c6ff;
          }
        }

        #brand:hover > * {
          animation-play-state: paused;
        }
      `}</style>

    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="42"
      height="50"
      fill="none"
      viewBox="0 0 42 50"
      id="brand"
    >
      <title>HK Brand Icon</title>
      <defs>
        <linearGradient
          id="paint0_linear_90_16"
          x1="0"
          y1="0"
          x2="42"
          y2="50"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#00c6ff" />
          <stop offset="1" stopColor="#0072ff" />
        </linearGradient>
        <linearGradient
          id="paint1_linear_90_16"
          x1="42"
          y1="0"
          x2="0"
          y2="50"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#0072ff" />
          <stop offset="1" stopColor="#00c6ff" />
        </linearGradient>
      </defs>

      {/* Shield outer fill */}
      <path
        fill="url(#paint0_linear_90_16)"
        fillOpacity="0.15"
        d="M21 1 L41 9 L41 28 Q41 42 21 49 Q1 42 1 28 L1 9 Z"
      />

      {/* Shield outer stroke */}
      <path
        stroke="url(#paint0_linear_90_16)"
        strokeWidth="1.8"
        strokeLinejoin="round"
        d="M21 1 L41 9 L41 28 Q41 42 21 49 Q1 42 1 28 L1 9 Z"
      />

      {/* H — left vertical */}
      <path
        stroke="url(#paint0_linear_90_16)"
        strokeWidth="2.6"
        strokeLinecap="round"
        d="M9 14 L9 36"
      />

      {/* H — right vertical */}
      <path
        stroke="url(#paint1_linear_90_16)"
        strokeWidth="2.6"
        strokeLinecap="round"
        d="M19 14 L19 36"
      />

      {/* H — crossbar */}
      <path
        stroke="url(#paint0_linear_90_16)"
        strokeWidth="2.6"
        strokeLinecap="round"
        d="M9 25 L19 25"
      />

      {/* K — vertical */}
      <path
        stroke="url(#paint1_linear_90_16)"
        strokeWidth="2.6"
        strokeLinecap="round"
        d="M24 14 L24 36"
      />

      {/* K — upper diagonal */}
      <path
        stroke="url(#paint0_linear_90_16)"
        strokeWidth="2.6"
        strokeLinecap="round"
        d="M24 25 L34 14"
      />

      {/* K — lower diagonal */}
      <path
        stroke="url(#paint1_linear_90_16)"
        strokeWidth="2.6"
        strokeLinecap="round"
        d="M24 25 L34 36"
      />
    </svg>
  </>
);

export default BrandIcon;
