export function MotherhoodIllustration() {
  return (
    <figure className="motherhood-illustration" aria-label="Mother and baby support illustration">
      <svg viewBox="0 0 420 420" role="img" aria-labelledby="motherhood-title">
        <title id="motherhood-title">A mother holding a baby inside a soft support circle</title>
        <defs>
          <linearGradient id="hera-illustration-blush" x1="68" y1="50" x2="352" y2="370">
            <stop offset="0" stopColor="#FFF1F5" />
            <stop offset="0.58" stopColor="#F9D5DE" />
            <stop offset="1" stopColor="#DCC9FF" />
          </linearGradient>
          <linearGradient id="hera-illustration-rose" x1="96" y1="110" x2="320" y2="334">
            <stop offset="0" stopColor="#F58BA8" />
            <stop offset="1" stopColor="#C75C78" />
          </linearGradient>
        </defs>
        <circle cx="210" cy="210" r="174" fill="url(#hera-illustration-blush)" />
        <circle cx="210" cy="210" r="142" fill="#FFF9F3" opacity="0.7" />
        <path
          d="M160 260c-21-31-28-64-21-96 8-38 39-67 75-73 45-7 90 22 100 67 8 35-4 72-34 101l-70 68-50-67Z"
          fill="#fff"
          stroke="#C75C78"
          strokeWidth="8"
          strokeLinejoin="round"
        />
        <path
          d="M139 165c13-54 65-83 111-65 33 13 48 43 44 73-23-15-49-16-72-4-25 13-42 37-48 66-29-12-43-36-35-70Z"
          fill="url(#hera-illustration-rose)"
        />
        <path
          d="M176 245c4-30 29-53 60-53 34 0 61 27 61 61s-27 60-61 60c-26 0-49-17-57-40"
          fill="#FFF9F3"
          stroke="#C75C78"
          strokeWidth="8"
          strokeLinecap="round"
        />
        <path
          d="M215 242c12 11 29 11 42 0"
          fill="none"
          stroke="#8C6874"
          strokeWidth="6"
          strokeLinecap="round"
        />
        <path
          d="M208 181c8 8 19 8 27 0"
          fill="none"
          stroke="#8C6874"
          strokeWidth="6"
          strokeLinecap="round"
        />
        <path
          d="M120 280c39 51 105 75 164 43 13-7 26-18 37-30"
          fill="none"
          stroke="#A9CBB7"
          strokeWidth="9"
          strokeLinecap="round"
        />
      </svg>
    </figure>
  );
}
