import * as React from "react"

type IconProps = React.ComponentProps<"svg">

export function VerifiedBadgeIcon({ className, ...props }: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      aria-label="Verified"
      className={className}
      {...props}
    >
      <path
        fill="currentColor"
        d="M24 12a4.454 4.454 0 0 0-2.564-3.91 4.437 4.437 0 0 0-.948-4.578 4.436 4.436 0 0 0-4.577-.948A4.44 4.44 0 0 0 12 0a4.423 4.423 0 0 0-3.9 2.564 4.434 4.434 0 0 0-2.43-.178 4.425 4.425 0 0 0-2.158 1.126 4.42 4.42 0 0 0-1.12 2.156 4.42 4.42 0 0 0 .183 2.421A4.456 4.456 0 0 0 0 12a4.465 4.465 0 0 0 2.576 3.91 4.433 4.433 0 0 0 .936 4.577 4.459 4.459 0 0 0 4.577.95A4.454 4.454 0 0 0 12 24a4.439 4.439 0 0 0 3.91-2.563 4.26 4.26 0 0 0 5.526-5.526A4.453 4.453 0 0 0 24 12Zm-13.709 4.917-4.38-4.378 1.652-1.663 2.646 2.646L15.83 7.4l1.72 1.591-7.258 7.926Z"
      />
    </svg>
  )
}

export function XIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path
        fill="currentColor"
        d="m22.991 23-8.533-12.612L22.42 1h-2.77l-6.422 7.575L8.105 1H1.123l8.225 12.158L1 23h2.77l6.81-8.03L16.015 23H23zM7.193 2.769l12.49 18.462h-2.76L4.43 2.769z"
      />
    </svg>
  )
}

export function LinkedInIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path
        fill="currentColor"
        d="M22.274 0H1.728C.692 0 0 .685 0 1.715v20.569C0 23.316.864 24 1.727 24h20.546C23.31 24 24 23.315 24 22.285V1.716C24.001.684 23.31 0 22.274 0M7.08 20.4H3.454V8.915h3.625zM5.352 7.371c-1.209 0-2.07-.856-2.07-2.056s.863-2.059 2.07-2.059c1.21 0 2.073.859 2.073 2.059S6.388 7.37 5.352 7.37M20.548 20.4h-3.626v-5.485c0-1.371 0-3.087-1.9-3.087-1.898 0-2.073 1.372-2.073 2.916V20.4H9.325V8.915h3.454v1.541c.69-1.2 2.073-1.885 3.453-1.885 3.627 0 4.316 2.4 4.316 5.485z"
      />
    </svg>
  )
}

export function GitHubIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path
        fill="currentColor"
        d="M12 0C5.37 0 0 5.372 0 11.997 0 17.3 3.438 21.795 8.205 23.38c.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.725-4.042-1.609-4.042-1.609C4.422 17.77 3.633 17.4 3.633 17.4c-1.087-.744.084-.73.084-.73 1.205.085 1.838 1.237 1.838 1.237 1.07 1.834 2.809 1.304 3.495.997.108-.775.417-1.304.76-1.604-2.665-.3-5.466-1.332-5.466-5.929 0-1.31.465-2.38 1.235-3.219-.135-.303-.54-1.523.105-3.175 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.4 3-.405 1.02.006 2.04.138 3 .404 2.28-1.551 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.608-2.805 5.623-5.475 5.918.42.36.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.284 0 .315.21.69.825.57C20.565 21.79 24 17.291 24 11.997 24 5.372 18.627 0 12 0"
      />
    </svg>
  )
}

export function MicrosoftIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path
        fill="currentColor"
        d="M2 2v9.507h9.507V2H2Zm10.495 0v9.507H22V2h-9.505ZM2 12.495V22h9.507v-9.505H2Zm10.495 0V22H22v-9.505h-9.505Z"
      />
    </svg>
  )
}

export function MarkdownIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <rect
        x="2"
        y="4.5"
        width="20"
        height="15"
        rx="2.25"
        stroke="currentColor"
        strokeWidth="1.75"
      />
      <path
        d="M5.75 15.25V8.75h1.6l1.9 2.6 1.9-2.6h1.6v6.5h-1.6v-3.7l-1.9 2.5-1.9-2.5v3.7h-1.6Zm10.8 0-2.6-3h1.75V8.75h1.7v3.5h1.75l-2.6 3Z"
        fill="currentColor"
      />
    </svg>
  )
}

export function ReacherXIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" {...props}>
      <path
        className="fill-foreground"
        d="M10.6392 24.7423H13.4845V17.5258H16.5361L20.7835 24.7423H24.0825L19.0928 16.7835C20.3024 16.3162 21.2096 15.7113 21.8144 14.9691C22.4467 14.1993 22.7629 13.2646 22.7629 12.1649C22.7629 10.9828 22.5292 10.0206 22.0619 9.27835C21.5945 8.50859 20.8522 7.94502 19.8351 7.58763C18.8454 7.23024 17.5395 7.05155 15.9175 7.05155H10.6392V24.7423ZM13.4845 15.3402V9.31959H15.7526C17.0447 9.31959 18.0344 9.52577 18.7216 9.93815C19.4364 10.323 19.7938 11.0928 19.7938 12.2474C19.7938 13.2646 19.4639 14.0344 18.8041 14.5567C18.1718 15.079 17.2096 15.3402 15.9175 15.3402H13.4845ZM3.95876 32C1.31959 32 0 30.6804 0 28.0412V3.95876C0 1.31959 1.31959 0 3.95876 0H28.0412C30.6804 0 32 1.31959 32 3.95876V28.0412C32 30.6804 30.6804 32 28.0412 32H3.95876Z"
      />
      <path
        className="fill-background"
        fillRule="evenodd"
        clipRule="evenodd"
        d="M10.6392 24.7423H13.4845V17.5258H16.5361L20.7835 24.7423H24.0825L19.0928 16.7835C20.3024 16.3162 21.2096 15.7113 21.8144 14.9691C22.4467 14.1993 22.7629 13.2646 22.7629 12.1649C22.7629 10.9828 22.5292 10.0206 22.0619 9.27835C21.5945 8.50859 20.8522 7.94502 19.8351 7.58763C18.8454 7.23024 17.5395 7.05155 15.9175 7.05155H10.6392V24.7423ZM13.4845 9.31959V15.3402H15.9175C17.2096 15.3402 18.1718 15.079 18.8041 14.5567C19.4639 14.0344 19.7938 13.2646 19.7938 12.2474C19.7938 11.0928 19.4364 10.323 18.7216 9.93815C18.0344 9.52577 17.0447 9.31959 15.7526 9.31959H13.4845Z"
      />
    </svg>
  )
}

export function AstraIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" {...props}>
      <path
        fill="currentColor"
        d="M14.6667 28V19.2L8.46667 25.4333L6.56667 23.5333L12.8 17.3333H4V14.6667H12.8L6.56667 8.46667L8.46667 6.56667L14.6667 12.8V4H17.3333V12.8L23.5333 6.56667L25.4333 8.46667L19.2 14.6667H28V17.3333H19.2L25.4333 23.5333L23.5333 25.4333L17.3333 19.2V28H14.6667Z"
      />
    </svg>
  )
}

export function ConvexIcon(props: IconProps) {
  const blade =
    "M8.9 2.5A10 10 0 0 1 21.95 13A9.5 9.5 0 0 1 15.2 16.9A8.6 8.6 0 0 0 8.9 2.5Z"
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path d={blade} fill="currentColor" />
      <path d={blade} fill="currentColor" transform="rotate(120 12 12)" />
      <path d={blade} fill="currentColor" transform="rotate(240 12 12)" />
    </svg>
  )
}

export function UpworkIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path
        fill="currentColor"
        d="M18.56 13.73c-1.19 0-2.29-.49-3.28-1.36l.24-1.15.01-.04c.22-1.23.91-3.3 3.03-3.3 1.61 0 2.92 1.31 2.92 2.92s-1.31 2.93-2.92 2.93Zm0-8.33c-2.61 0-4.63 1.7-5.46 4.49a13.78 13.78 0 0 1-1.91-4.08H9.24v5.72c0 1.48-1.2 2.68-2.68 2.68a2.68 2.68 0 0 1-2.68-2.68V5.81H1.44v5.72c0 2.83 2.29 5.13 5.12 5.13 2.83 0 5.12-2.3 5.12-5.13v-.96c.52 1.07 1.15 2.17 1.94 3.16l-1.64 7.75h2.51l1.19-5.61c1.04.67 2.22 1.06 3.49 1.06 3.06 0 5.55-2.49 5.55-5.55 0-3.06-2.49-5.98-6.16-5.98Z"
      />
    </svg>
  )
}

export function ShadcnEChartsIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M3.5 18.5C7.6 18 10.9 15.5 13.4 10.8C15.2 7.4 17.8 5.4 20.5 4.8"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      <circle cx="20.2" cy="4.9" r="1.9" fill="currentColor" />
      <path
        d="M4 11V19.5H20"
        stroke="currentColor"
        strokeOpacity="0.45"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function FigmaIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path
        fill="currentColor"
        d="M15.852 8.981h-4.588V0h4.588c2.476 0 4.49 2.014 4.49 4.49s-2.014 4.491-4.49 4.491zM12.735 7.51h3.117c1.665 0 3.019-1.355 3.019-3.019s-1.355-3.019-3.019-3.019h-3.117V7.51zm0 1.471H8.148c-2.476 0-4.49-2.014-4.49-4.49S5.672 0 8.148 0h4.588v8.981zm-4.587-7.51c-1.665 0-3.019 1.355-3.019 3.019s1.354 3.02 3.019 3.02h3.117V1.471H8.148zm4.587 15.019H8.148c-2.476 0-4.49-2.014-4.49-4.49s2.014-4.49 4.49-4.49h4.588v8.98zM8.148 8.981c-1.665 0-3.019 1.355-3.019 3.019s1.355 3.019 3.019 3.019h3.117V8.981H8.148zM8.172 24c-2.489 0-4.515-2.014-4.515-4.49s2.014-4.49 4.49-4.49h4.588v4.441c0 2.503-2.047 4.539-4.563 4.539zm-.024-7.51a3.023 3.023 0 0 0-3.019 3.019c0 1.665 1.365 3.019 3.044 3.019 1.705 0 3.093-1.376 3.093-3.068v-2.97H8.148zm7.704 0h-.098c-2.476 0-4.49-2.014-4.49-4.49s2.014-4.49 4.49-4.49h.098c2.476 0 4.49 2.014 4.49 4.49s-2.014 4.49-4.49 4.49zm-.097-7.509c-1.665 0-3.019 1.355-3.019 3.019s1.355 3.019 3.019 3.019h.098c1.665 0 3.019-1.355 3.019-3.019s-1.355-3.019-3.019-3.019h-.098z"
      />
    </svg>
  )
}

export function PaperIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path
        d="M22 14.3h-8.5V4.4H4.4v9.9h9.9V22H2V4.4h2.4V2H22Z"
        fill="currentColor"
      />
    </svg>
  )
}

export function V0Icon(props: IconProps) {
  return (
    <svg viewBox="0 -10 40 40" fill="none" aria-hidden="true" {...props}>
      <path
        d="M23.3919 0H32.9188C36.7819 0 39.9136 3.13165 39.9136 6.99475V16.0805H36.0006V6.99475C36.0006 6.90167 35.9969 6.80925 35.9898 6.71766L26.4628 16.079C26.4949 16.08 26.5272 16.0805 26.5595 16.0805H36.0006V19.7762H26.5595C22.6964 19.7762 19.4788 16.6139 19.4788 12.7508V3.68923H23.3919V12.7508C23.3919 12.9253 23.4054 13.0977 23.4316 13.2668L33.1682 3.6995C33.0861 3.6927 33.003 3.68923 32.9188 3.68923H23.3919V0Z"
        fill="currentColor"
      />
      <path
        d="M13.7688 19.0956L0 3.68759H5.53933L13.6231 12.7337V3.68759H17.7535V17.5746C17.7535 19.6705 15.1654 20.6584 13.7688 19.0956Z"
        fill="currentColor"
      />
    </svg>
  )
}

export function ShadcnIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2.4"
        d="m19.5 12-7.5 7.5M18 4.5 4.5 18"
      />
    </svg>
  )
}

export function BaseUIIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path
        d="M13.082 6.562a.52.52 0 0 0-.546.529V24a8.727 8.727 0 0 0 .546-17.438M11.446 9.6V24c-4.82 0-8.728-4.298-8.728-9.6V0c4.82 0 8.728 4.298 8.728 9.6Z"
        fill="currentColor"
      />
    </svg>
  )
}

export function TypeScriptIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path
        fill="currentColor"
        d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z"
      />
    </svg>
  )
}

export function PythonIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path
        fill="currentColor"
        d="M11.9 2C7.4 2 7.7 3.9 7.7 3.9v2h4.3v.6H6s-3-.3-3 4.3c0 4.6 2.6 4.4 2.6 4.4h1.6v-2.2s-.1-2.6 2.5-2.6h4.2s2.4 0 2.4-2.3V4.3S16.7 2 11.9 2Zm-2.3 1.4a.8.8 0 1 1 0 1.6.8.8 0 0 1 0-1.6Z"
      />
      <path
        fill="currentColor"
        opacity="0.65"
        d="M12.1 22c4.5 0 4.2-1.9 4.2-1.9v-2h-4.3v-.6h6s3 .3 3-4.3c0-4.6-2.6-4.4-2.6-4.4h-1.6v2.2s.1 2.6-2.5 2.6h-4.2s-2.4 0-2.4 2.3v3.8S7.3 22 12.1 22Zm2.3-1.4a.8.8 0 1 1 0-1.6.8.8 0 0 1 0 1.6Z"
      />
    </svg>
  )
}

export function ReactIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <circle cx="12" cy="12" r="2.1" fill="currentColor" />
      <g fill="none" stroke="currentColor" strokeWidth="1.3">
        <ellipse cx="12" cy="12" rx="10" ry="4.2" />
        <ellipse
          cx="12"
          cy="12"
          rx="10"
          ry="4.2"
          transform="rotate(60 12 12)"
        />
        <ellipse
          cx="12"
          cy="12"
          rx="10"
          ry="4.2"
          transform="rotate(120 12 12)"
        />
      </g>
    </svg>
  )
}

export function NextJsIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path
        fill="currentColor"
        d="M18.665 21.978C16.758 23.255 14.465 24 12 24 5.377 24 0 18.623 0 12S5.377 0 12 0s12 5.377 12 12c0 3.583-1.574 6.801-4.067 9.001L9.219 7.2H7.2v9.596h1.615V9.251l9.85 12.727Zm-3.332-8.533 1.6 2.061V7.2h-1.6v6.245Z"
      />
    </svg>
  )
}

export function TailwindIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path
        fill="currentColor"
        d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.337 6.182 14.976 4.8 12.001 4.8Zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624 1.177 1.194 2.538 2.576 5.512 2.576 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.337 13.382 8.976 12 6.001 12Z"
      />
    </svg>
  )
}

export function MotionIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path
        fill="currentColor"
        d="m9.071 7.5-4.747 9H0l3.707-7.027C4.28 8.383 5.715 7.5 6.909 7.5zm10.605 2.25c0-1.243.968-2.25 2.162-2.25S24 8.507 24 9.75 23.032 12 21.838 12s-2.162-1.007-2.162-2.25M9.882 7.5h4.324l-4.747 9H5.135zm5.107 0h4.324l-3.705 7.028c-.575 1.09-2.01 1.972-3.204 1.972h-2.162z"
      />
    </svg>
  )
}

export function SupabaseIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path
        fill="currentColor"
        opacity="0.6"
        d="M12.5 2 3.5 13.5h9V2Z"
        stroke="currentColor"
        strokeOpacity="0.6"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        fill="currentColor"
        d="M11.5 22 20.5 10.5h-9V22Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function HonoIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path
        fill="currentColor"
        d="M12.2 2C15 5.4 18.5 8.5 18.5 13.1a6.5 6.5 0 1 1-13 0c0-2.9 1.6-5.4 3.5-7.4-.2 1.4.4 2.4 1.3 3C10 6.1 10.8 4 12.2 2Z"
      />
    </svg>
  )
}

export function PgVectorIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M7 16.5 12 6.5l5 10"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="6.5" r="2" fill="currentColor" />
      <circle cx="7" cy="16.5" r="2" fill="currentColor" />
      <circle cx="17" cy="16.5" r="2" fill="currentColor" />
    </svg>
  )
}

export function VercelIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path d="m12 3.5 9.5 16.5h-19L12 3.5Z" fill="currentColor" />
    </svg>
  )
}

export function DesignSystemIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <rect
        x="3"
        y="3"
        width="7.5"
        height="7.5"
        rx="1.5"
        stroke="currentColor"
        strokeWidth="1.75"
      />
      <rect
        x="13.5"
        y="3"
        width="7.5"
        height="7.5"
        rx="3.75"
        stroke="currentColor"
        strokeWidth="1.75"
      />
      <rect
        x="3"
        y="13.5"
        width="7.5"
        height="7.5"
        rx="1.5"
        stroke="currentColor"
        strokeWidth="1.75"
      />
      <path
        d="M17.25 13.5v7.5M13.5 17.25H21"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </svg>
  )
}

export function AgentNodeIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <circle cx="12" cy="12" r="2.8" fill="currentColor" />
      <circle cx="12" cy="4" r="2" stroke="currentColor" strokeWidth="1.6" />
      <circle
        cx="19"
        cy="16.5"
        r="2"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <circle
        cx="5"
        cy="16.5"
        r="2"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <path
        d="M12 6v3M14.6 13.5l2.8 1.8M9.4 13.5l-2.8 1.8"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  )
}

export function WorkflowLoopIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M5 8h10.5a3.5 3.5 0 0 1 0 7H8.5a3.5 3.5 0 0 1 0-7"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <circle cx="5" cy="8" r="2" fill="currentColor" />
      <circle cx="19" cy="15" r="2" fill="currentColor" />
    </svg>
  )
}

export function RagIndexIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M12 3 20 7.5v9L12 21l-8-4.5v-9L12 3Z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <path
        d="M12 12v9M12 12l8-4.5M12 12 4 7.5"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <circle cx="12" cy="12" r="2" fill="currentColor" />
    </svg>
  )
}

export function UiSdkIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <rect
        x="3"
        y="4"
        width="18"
        height="16"
        rx="3"
        stroke="currentColor"
        strokeWidth="1.7"
      />
      <path
        d="m8 10 2.5 2L8 14M13 14h3.5"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

const STACK_ICON_MAP: Record<string, React.ComponentType<IconProps>> = {
  "Design Systems": DesignSystemIcon,
  Figma: FigmaIcon,
  Paper: PaperIcon,
  "v0 by Vercel": V0Icon,
  "shadcn/ui": ShadcnIcon,
  "Base UI": BaseUIIcon,
  "UI SDK": VercelIcon,
  TypeScript: TypeScriptIcon,
  Python: PythonIcon,
  React: ReactIcon,
  "Next.js": NextJsIcon,
  "Tailwind CSS": TailwindIcon,
  Motion: MotionIcon,
  Convex: ConvexIcon,
  Supabase: SupabaseIcon,
  Hono: HonoIcon,
  pgvector: PgVectorIcon,
  "Apache ECharts": ShadcnEChartsIcon,
  "Vercel Eve": VercelIcon,
  "Vercel AI SDK": VercelIcon,
  "AI Agents": AgentNodeIcon,
  "Multi-Agent Orchestration": AgentNodeIcon,
  "Durable Workflows": WorkflowLoopIcon,
  RAG: RagIndexIcon,
}

export function getStackItemIcon(
  name: string
): React.ComponentType<IconProps> | null {
  return STACK_ICON_MAP[name] ?? null
}
