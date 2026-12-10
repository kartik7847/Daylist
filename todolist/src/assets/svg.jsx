export function Cardboard() {
      return (
            <svg className="cardboard-svg" xmlns="http://www.w3.org/2000/svg" width="350" height="206"
                  viewBox="0 0 350 206" fill="none">
                  <defs>
                        <linearGradient id="sheet" x1="93" y1="20" x2="234" y2="171"
                              gradientUnits="userSpaceOnUse">
                              <stop stopColor="#FFFFFF" />
                              <stop offset="1" stopColor="#F2EDFF" />
                        </linearGradient>
                  </defs>

                  <circle cx="202" cy="104" r="78" fill="#D9CAFF" fillOpacity=".64" />
                  <circle cx="202" cy="104" r="93" stroke="#F7F2FF" strokeOpacity=".85" />
                  <circle cx="202" cy="104" r="106" stroke="#F7F2FF" strokeOpacity=".62" />
                  <path d="M79 147c-17 25 21 35 69 26 57-11 123-45 150-72 15-14 14-25 0-29"
                        stroke="#A78AE7" strokeWidth="1.3" strokeDasharray="4 5"
                        strokeLinecap="round" />

                  <g transform="rotate(-13 191 104)">
                        <rect x="148" y="47" width="103" height="126" rx="13"
                              fill="#AF95EE" fillOpacity=".72" />
                        <rect x="139" y="40" width="103" height="125" rx="13"
                              fill="url(#sheet)" stroke="#A68BEB" strokeWidth="1.5" />
                        <path d="M177 41a8 8 0 0 1 8-8h11a8 8 0 0 1 8 8h6v10h-39V41h6Z"
                              fill="#B79CF5" stroke="#8866D6" strokeWidth="1.4"
                              strokeLinejoin="round" />
                        <path d="M185 41h11" stroke="#F9F5FF" strokeWidth="2"
                              strokeLinecap="round" />
                        <rect x="155" y="67" width="17" height="17" rx="5" fill="#8660DC" />
                        <path d="m159 75 3 3 5-6" stroke="#FFFFFF" strokeWidth="1.75"
                              strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M181 75h42M181 99h34M181 123h39M181 147h24"
                              stroke="#CCB9F3" strokeWidth="3" strokeLinecap="round" />
                        <g stroke="#AE94E9" strokeWidth="1.4">
                              <rect x="155.7" y="91.7" width="15.6" height="15.6" rx="4.3" />
                              <rect x="155.7" y="115.7" width="15.6" height="15.6" rx="4.3" />
                              <rect x="155.7" y="139.7" width="15.6" height="15.6" rx="4.3" />
                        </g>
                  </g>

                  <path d="M105 45c1 11 6 16 17 17-11 1-16 6-17 17-1-11-6-16-17-17 11-1 16-6 17-17Z"
                        fill="#FFFAFF" stroke="#9C7DE1" strokeWidth="1.2" />
                  <path d="M277 115c1 14 8 21 22 22-14 1-21 8-22 22-1-14-8-21-22-22 14-1 21-8 22-22Z"
                        fill="#FFF0BA" stroke="#B58858" strokeWidth="1.2" />
                  <path d="M273 48v14m-7-7h14M114 147v12m-6-6h12"
                        stroke="#956DE6" strokeWidth="1.5" strokeLinecap="round" />
                  <circle cx="303" cy="92" r="3" fill="#AC8BEF" />
                  <circle cx="135" cy="27" r="2.5" fill="#AC8BEF" />
            </svg>
      )
}