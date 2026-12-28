export default function Pile() {
  return (
    <figure className="pile reveal">
      <svg viewBox="0 0 1100 300" role="img" aria-label="Ideas from forms, email and meetings tangle into one backlog where many wait, some repeat earlier work, and leaders see only part of the picture.">
        <g className="wires">
          <path className="draw" pathLength="1" d="M190 52C330 52 290 236 410 212S480 150 500 150" />
          <path className="draw" pathLength="1" d="M190 150C300 150 300 44 400 66S460 150 500 150" />
          <path className="draw" pathLength="1" d="M190 248C320 248 320 92 420 108S470 150 500 150" />
        </g>
        <g className="pl-outs">
          <path d="M625 150C730 150 750 52 850 52" />
          <path d="M625 150H850" />
          <path className="dash" d="M625 150C730 150 750 248 850 248" />
        </g>
        <g className="pl-tile">
          <rect className="pl-edge" x="10" y="29" width="180" height="60" rx="14" />
          <rect className="pl-face" x="10" y="22" width="180" height="60" rx="14" />
          <rect className="pl-chip" x="19" y="34.0" width="36" height="36" rx="10" />
          <path className="pl-ico" transform="translate(26 41.0) scale(0.917)" d="M5 3h14v18H5zM8 8h8M8 12h8M8 16h4" />
          <text x="64" y="58.0">
            {"Forms"}
          </text>
        </g>
        <g className="pl-tile">
          <rect className="pl-edge" x="10" y="127" width="180" height="60" rx="14" />
          <rect className="pl-face" x="10" y="120" width="180" height="60" rx="14" />
          <rect className="pl-chip" x="19" y="132.0" width="36" height="36" rx="10" />
          <path className="pl-ico" transform="translate(26 139.0) scale(0.917)" d="M3 6h18v12H3zM3 7l9 7 9-7" />
          <text x="64" y="156.0">
            {"Email"}
          </text>
        </g>
        <g className="pl-tile">
          <rect className="pl-edge" x="10" y="225" width="180" height="60" rx="14" />
          <rect className="pl-face" x="10" y="218" width="180" height="60" rx="14" />
          <rect className="pl-chip" x="19" y="230.0" width="36" height="36" rx="10" />
          <path className="pl-ico" transform="translate(26 237.0) scale(0.917)" d="M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM3 19a6 6 0 0 1 12 0M17 11a2.5 2.5 0 1 0-1-4.8M17 14a5 5 0 0 1 4 5" />
          <text x="64" y="254.0">
            {"Meetings"}
          </text>
        </g>
        <ellipse className="pl-shadow" cx="562" cy="198.96" rx="78.19999999999999" ry="23.12" />
        <g className="pl-sheet" style={{ "--i": "0" }}>
          <path className="pl-l" d="M494 184L562 218.0v8L494 192z" />
          <path className="pl-r" d="M630 184L562 218.0v8L630 192z" />
          <path className="pl-t" d="M562 150.0L630 184L562 218.0L494 184z" />
        </g>
        <g className="pl-sheet" style={{ "--i": "1" }}>
          <path className="pl-l" d="M501 171L569 205.0v8L501 179z" />
          <path className="pl-r" d="M637 171L569 205.0v8L637 179z" />
          <path className="pl-t" d="M569 137.0L637 171L569 205.0L501 171z" />
        </g>
        <g className="pl-sheet" style={{ "--i": "2" }}>
          <path className="pl-l" d="M488 158L556 192.0v8L488 166z" />
          <path className="pl-r" d="M624 158L556 192.0v8L624 166z" />
          <path className="pl-t" d="M556 124.0L624 158L556 192.0L488 158z" />
        </g>
        <g className="pl-sheet" style={{ "--i": "3" }}>
          <path className="pl-l" d="M499 145L567 179.0v8L499 153z" />
          <path className="pl-r" d="M635 145L567 179.0v8L635 153z" />
          <path className="pl-t" d="M567 111.0L635 145L567 179.0L499 145z" />
        </g>
        <g className="pl-sheet" style={{ "--i": "4" }}>
          <path className="pl-l" d="M490 132L558 166.0v8L490 140z" />
          <path className="pl-r" d="M626 132L558 166.0v8L626 140z" />
          <path className="pl-t" d="M558 98.0L626 132L558 166.0L490 132z" />
        </g>
        <g className="pl-sheet pl-top" style={{ "--i": "5" }}>
          <path className="pl-l" d="M494 119L562 153.0v8L494 127z" />
          <path className="pl-r" d="M630 119L562 153.0v8L630 127z" />
          <path className="pl-t" d="M562 85.0L630 119L562 153.0L494 119z" />
        </g>
        <path className="pl-lines" d="M533.44 116.28l28.56 14.28M548.4 108.8l28.56 14.28M563.36 101.32l20.4 10.2" />
        <text className="pl-name" x="562" y="276">
          {"Backlog"}
        </text>
        <g className="pl-fly">
          <path className="pl-face" d="M-11-8h16l6 6v10h-22z" />
          <path className="pl-ico" d="M-6 0h12M-6 4h8" />
          <animateMotion dur="4.2s" begin="-0.0s" repeatCount="indefinite" path="M190 52C330 52 290 236 410 212S480 150 500 150" />
        </g>
        <g className="pl-fly">
          <path className="pl-face" d="M-11-8h16l6 6v10h-22z" />
          <path className="pl-ico" d="M-6 0h12M-6 4h8" />
          <animateMotion dur="4.2s" begin="-1.4s" repeatCount="indefinite" path="M190 150C300 150 300 44 400 66S460 150 500 150" />
        </g>
        <g className="pl-fly">
          <path className="pl-face" d="M-11-8h16l6 6v10h-22z" />
          <path className="pl-ico" d="M-6 0h12M-6 4h8" />
          <animateMotion dur="4.2s" begin="-2.8s" repeatCount="indefinite" path="M190 248C320 248 320 92 420 108S470 150 500 150" />
        </g>
        <g className="pl-tile">
          <rect className="pl-edge" x="850" y="29" width="240" height="60" rx="14" />
          <rect className="pl-face" x="850" y="22" width="240" height="60" rx="14" />
          <rect className="pl-chip" x="859" y="34.0" width="36" height="36" rx="10" />
          <path className="pl-ico" transform="translate(866 41.0) scale(0.917)" d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v5l3 2" />
          <text x="904" y="58.0">
            {"Many wait"}
          </text>
        </g>
        <g className="pl-tile">
          <rect className="pl-edge" x="850" y="127" width="240" height="60" rx="14" />
          <rect className="pl-face" x="850" y="120" width="240" height="60" rx="14" />
          <rect className="pl-chip" x="859" y="132.0" width="36" height="36" rx="10" />
          <path className="pl-ico" transform="translate(866 139.0) scale(0.917)" d="M4 12a8 8 0 0 1 14-5M18 3v4h-4M20 12a8 8 0 0 1-14 5M6 21v-4h4" />
          <text x="904" y="156.0">
            {"Some repeat work"}
          </text>
        </g>
        <g className="pl-tile">
          <rect className="pl-edge" x="850" y="225" width="240" height="60" rx="14" />
          <rect className="pl-face" x="850" y="218" width="240" height="60" rx="14" />
          <rect className="pl-chip" x="859" y="230.0" width="36" height="36" rx="10" />
          <path className="pl-ico" transform="translate(866 237.0) scale(0.917)" d="M3 12s3-6 9-6 9 6 9 6-3 6-9 6-9-6-9-6zM12 9a3 3 0 0 1 0 6z" />
          <text x="904" y="254.0">
            {"Partial view"}
          </text>
        </g>
      </svg>
      {" "}
      <svg className="pile-tall" viewBox="0 0 360 440" role="img" aria-label="Ideas from forms, email and meetings tangle into one backlog where many wait, some repeat earlier work, and leaders see only part of the picture.">
        <g className="wires">
          <path className="draw" pathLength="1" d="M58 74C58 150 300 110 180 170" />
          <path className="draw" pathLength="1" d="M180 74C180 120 80 130 180 170" />
          <path className="draw" pathLength="1" d="M302 74C302 140 60 120 180 170" />
        </g>
        <g className="pl-outs">
          <path d="M112 222C40 240 30 270 40 300" />
          <path d="M180 262V368" />
          <path className="dash" d="M248 222C320 240 330 270 320 300" />
        </g>
        <g className="pl-tile">
          <rect className="pl-edge" x="8" y="13" width="104" height="66" rx="14" />
          <rect className="pl-face" x="8" y="8" width="104" height="66" rx="14" />
          <path className="pl-ico" transform="translate(48 16) scale(1.000)" d="M5 3h14v18H5zM8 8h8M8 12h8M8 16h4" />
          <text className="pl-mid" x="60" y="62">
            {"Forms"}
          </text>
        </g>
        <g className="pl-tile">
          <rect className="pl-edge" x="128" y="13" width="104" height="66" rx="14" />
          <rect className="pl-face" x="128" y="8" width="104" height="66" rx="14" />
          <path className="pl-ico" transform="translate(168 16) scale(1.000)" d="M3 6h18v12H3zM3 7l9 7 9-7" />
          <text className="pl-mid" x="180" y="62">
            {"Email"}
          </text>
        </g>
        <g className="pl-tile">
          <rect className="pl-edge" x="248" y="13" width="104" height="66" rx="14" />
          <rect className="pl-face" x="248" y="8" width="104" height="66" rx="14" />
          <path className="pl-ico" transform="translate(288 16) scale(1.000)" d="M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM3 19a6 6 0 0 1 12 0M17 11a2.5 2.5 0 1 0-1-4.8M17 14a5 5 0 0 1 4 5" />
          <text className="pl-mid" x="300" y="62">
            {"Meetings"}
          </text>
        </g>
        <ellipse className="pl-shadow" cx="180" cy="241.76" rx="66.69999999999999" ry="19.720000000000002" />
        <g className="pl-sheet" style={{ "--i": "0" }}>
          <path className="pl-l" d="M122 234L180 263.0v8L122 242z" />
          <path className="pl-r" d="M238 234L180 263.0v8L238 242z" />
          <path className="pl-t" d="M180 205.0L238 234L180 263.0L122 234z" />
        </g>
        <g className="pl-sheet" style={{ "--i": "1" }}>
          <path className="pl-l" d="M129 221L187 250.0v8L129 229z" />
          <path className="pl-r" d="M245 221L187 250.0v8L245 229z" />
          <path className="pl-t" d="M187 192.0L245 221L187 250.0L129 221z" />
        </g>
        <g className="pl-sheet" style={{ "--i": "2" }}>
          <path className="pl-l" d="M116 208L174 237.0v8L116 216z" />
          <path className="pl-r" d="M232 208L174 237.0v8L232 216z" />
          <path className="pl-t" d="M174 179.0L232 208L174 237.0L116 208z" />
        </g>
        <g className="pl-sheet" style={{ "--i": "3" }}>
          <path className="pl-l" d="M127 195L185 224.0v8L127 203z" />
          <path className="pl-r" d="M243 195L185 224.0v8L243 203z" />
          <path className="pl-t" d="M185 166.0L243 195L185 224.0L127 195z" />
        </g>
        <g className="pl-sheet" style={{ "--i": "4" }}>
          <path className="pl-l" d="M118 182L176 211.0v8L118 190z" />
          <path className="pl-r" d="M234 182L176 211.0v8L234 190z" />
          <path className="pl-t" d="M176 153.0L234 182L176 211.0L118 182z" />
        </g>
        <g className="pl-sheet pl-top" style={{ "--i": "5" }}>
          <path className="pl-l" d="M122 169L180 198.0v8L122 177z" />
          <path className="pl-r" d="M238 169L180 198.0v8L238 177z" />
          <path className="pl-t" d="M180 140.0L238 169L180 198.0L122 169z" />
        </g>
        <path className="pl-lines" d="M155.64 166.68l24.36 12.18M168.4 160.3l24.36 12.18M181.16 153.92l17.4 8.7" />
        <text className="pl-name" x="292" y="200">
          {"Backlog"}
        </text>
        <g className="pl-fly">
          <path className="pl-face" d="M-11-8h16l6 6v10h-22z" />
          <path className="pl-ico" d="M-6 0h12M-6 4h8" />
          <animateMotion dur="4.2s" begin="-0.0s" repeatCount="indefinite" path="M58 74C58 150 300 110 180 170" />
        </g>
        <g className="pl-fly">
          <path className="pl-face" d="M-11-8h16l6 6v10h-22z" />
          <path className="pl-ico" d="M-6 0h12M-6 4h8" />
          <animateMotion dur="4.2s" begin="-1.4s" repeatCount="indefinite" path="M180 74C180 120 80 130 180 170" />
        </g>
        <g className="pl-fly">
          <path className="pl-face" d="M-11-8h16l6 6v10h-22z" />
          <path className="pl-ico" d="M-6 0h12M-6 4h8" />
          <animateMotion dur="4.2s" begin="-2.8s" repeatCount="indefinite" path="M302 74C302 140 60 120 180 170" />
        </g>
        <g className="pl-tile">
          <rect className="pl-edge" x="8" y="305" width="112" height="62" rx="14" />
          <rect className="pl-face" x="8" y="300" width="112" height="62" rx="14" />
          <path className="pl-ico" transform="translate(52.0 307) scale(1.000)" d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v5l3 2" />
          <text className="pl-mid" x="64.0" y="350">
            {"Many wait"}
          </text>
        </g>
        <g className="pl-tile">
          <rect className="pl-edge" x="96" y="373" width="168" height="62" rx="14" />
          <rect className="pl-face" x="96" y="368" width="168" height="62" rx="14" />
          <path className="pl-ico" transform="translate(168.0 375) scale(1.000)" d="M4 12a8 8 0 0 1 14-5M18 3v4h-4M20 12a8 8 0 0 1-14 5M6 21v-4h4" />
          <text className="pl-mid" x="180.0" y="418">
            {"Some repeat work"}
          </text>
        </g>
        <g className="pl-tile">
          <rect className="pl-edge" x="240" y="305" width="112" height="62" rx="14" />
          <rect className="pl-face" x="240" y="300" width="112" height="62" rx="14" />
          <path className="pl-ico" transform="translate(284.0 307) scale(1.000)" d="M3 12s3-6 9-6 9 6 9 6-3 6-9 6-9-6-9-6zM12 9a3 3 0 0 1 0 6z" />
          <text className="pl-mid" x="296.0" y="350">
            {"Partial view"}
          </text>
        </g>
      </svg>
    </figure>
  );
}
