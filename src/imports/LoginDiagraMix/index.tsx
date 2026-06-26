import svgPaths from "./svg-as549e1vhn";
import imgDiagraMixToolLogo from "./13d4591944a2711c4b73442fa1f3ab42b28ef907.png";

function Container() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Regular',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#bcc9c6] text-[12px] tracking-[0.24px] whitespace-nowrap">
        <p className="leading-[16px]">© 2024 DiagraMix AI.</p>
      </div>
    </div>
  );
}

function Link() {
  return (
    <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0" data-name="Link">
      <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Regular',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#bcc9c6] text-[12px] tracking-[0.24px] whitespace-nowrap">
        <p className="leading-[16px]">Documentation</p>
      </div>
    </div>
  );
}

function Link1() {
  return (
    <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0" data-name="Link">
      <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Regular',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#bcc9c6] text-[12px] tracking-[0.24px] whitespace-nowrap">
        <p className="leading-[16px]">Privacy Policy</p>
      </div>
    </div>
  );
}

function Link2() {
  return (
    <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0" data-name="Link">
      <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Regular',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#bcc9c6] text-[12px] tracking-[0.24px] whitespace-nowrap">
        <p className="leading-[16px]">Support</p>
      </div>
    </div>
  );
}

function Container1() {
  return (
    <div className="content-stretch flex gap-[24px] h-[16px] items-start relative shrink-0" data-name="Container">
      <Link />
      <Link1 />
      <Link2 />
    </div>
  );
}

function FooterInformationJsonReferenceStyle() {
  return (
    <div className="absolute bottom-[24px] content-stretch flex items-center justify-between left-0 px-[24px] right-0" data-name="Footer Information (JSON Reference Style)">
      <Container />
      <Container1 />
    </div>
  );
}

function DiagraMixToolLogo() {
  return (
    <div className="max-w-[64px] relative shrink-0 size-[40px]" data-name="DiagraMix Tool Logo">
      <div className="absolute bg-clip-padding border-0 border-[transparent] border-solid inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgDiagraMixToolLogo} />
      </div>
    </div>
  );
}

function BackgroundBorderShadow() {
  return (
    <div className="bg-white h-[64px] relative rounded-[12px] shrink-0 w-full" data-name="Background+Border+Shadow">
      <div className="content-stretch flex items-center justify-center overflow-clip p-px relative rounded-[inherit] size-full">
        <DiagraMixToolLogo />
      </div>
      <div aria-hidden className="absolute border border-[rgba(188,201,198,0.3)] border-solid inset-0 pointer-events-none rounded-[12px] shadow-[0px_10px_15px_-3px_rgba(15,23,42,0.08)]" />
    </div>
  );
}

function Margin() {
  return (
    <div className="content-stretch flex flex-col h-[80px] items-start pb-[16px] relative shrink-0 w-[64px]" data-name="Margin">
      <BackgroundBorderShadow />
    </div>
  );
}

function Heading() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Heading 1">
      <div className="[word-break:break-word] flex flex-col font-['Hanken_Grotesk:Regular',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[#131b2e] text-[32px] tracking-[-0.8px] whitespace-nowrap">
        <p className="leading-[40px]">DiagraMix</p>
      </div>
    </div>
  );
}

function Margin1() {
  return (
    <div className="content-stretch flex flex-col items-start pt-[4px] relative shrink-0" data-name="Margin">
      <div className="[word-break:break-word] flex flex-col font-['Hanken_Grotesk:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#3d4947] text-[14px] whitespace-nowrap">
        <p className="leading-[20px]">AI-Powered Software Architecture</p>
      </div>
    </div>
  );
}

function HeaderLogoArea() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-name="Header / Logo Area">
      <Margin />
      <Heading />
      <Margin1 />
    </div>
  );
}

function Heading1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 2">
      <div className="[word-break:break-word] flex flex-col font-['Hanken_Grotesk:Regular',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[#131b2e] text-[18px] w-full">
        <p className="leading-[24px]">Welcome back</p>
      </div>
    </div>
  );
}

function Container3() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Hanken_Grotesk:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#3d4947] text-[14px] w-full">
        <p className="leading-[20px]">Enter your credentials to access your workspace</p>
      </div>
    </div>
  );
}

function Container2() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Heading1 />
        <Container3 />
      </div>
    </div>
  );
}

function Label() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[354px]" data-name="Label">
      <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Regular',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#6d7a77] text-[12px] tracking-[0.24px] uppercase whitespace-nowrap">
        <p className="leading-[16px]">EMAIL ADDRESS</p>
      </div>
    </div>
  );
}

function Container5() {
  return (
    <div className="flex-[1_0_0] min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start overflow-clip relative rounded-[inherit] size-full">
        <div className="[word-break:break-word] flex flex-col font-['Hanken_Grotesk:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#6b7280] text-[14px] w-full">
          <p className="leading-[normal]">name@company.com</p>
        </div>
      </div>
    </div>
  );
}

function Input() {
  return (
    <div className="bg-[#faf8ff] h-[48px] relative rounded-[12px] shrink-0 w-full" data-name="Input">
      <div className="flex flex-row justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-start justify-center px-[17px] py-[15px] relative size-full">
          <Container5 />
        </div>
      </div>
      <div aria-hidden className="absolute border border-[#bcc9c6] border-solid inset-0 pointer-events-none rounded-[12px]" />
    </div>
  );
}

function Container6() {
  return (
    <div className="absolute bottom-[20.83%] content-stretch flex flex-col items-start right-[16px] top-[20.83%]" data-name="Container">
      <div className="relative shrink-0 size-[16.667px]" data-name="Icon">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.6667 16.6667">
          <path d={svgPaths.p856c000} fill="var(--fill-0, #BCC9C6)" id="Icon" />
        </svg>
      </div>
    </div>
  );
}

function Container4() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <Input />
      <Container6 />
    </div>
  );
}

function EmailField() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-end relative shrink-0 w-full" data-name="Email Field">
      <Label />
      <Container4 />
    </div>
  );
}

function Label1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Label">
      <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Regular',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#6d7a77] text-[12px] tracking-[0.24px] uppercase whitespace-nowrap">
        <p className="leading-[16px]">PASSWORD</p>
      </div>
    </div>
  );
}

function Link3() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Link">
      <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Regular',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#00685f] text-[12px] tracking-[0.24px] whitespace-nowrap">
        <p className="leading-[16px]">Forgot password?</p>
      </div>
    </div>
  );
}

function Container7() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-[354px]" data-name="Container">
      <Label1 />
      <Link3 />
    </div>
  );
}

function Container9() {
  return (
    <div className="flex-[1_0_0] min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start overflow-clip relative rounded-[inherit] size-full">
        <div className="[word-break:break-word] flex flex-col font-['Hanken_Grotesk:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#6b7280] text-[14px] w-full">
          <p className="leading-[normal]">••••••••</p>
        </div>
      </div>
    </div>
  );
}

function Input1() {
  return (
    <div className="bg-[#faf8ff] h-[48px] relative rounded-[12px] shrink-0 w-full" data-name="Input">
      <div className="flex flex-row justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-start justify-center px-[17px] py-[15px] relative size-full">
          <Container9 />
        </div>
      </div>
      <div aria-hidden className="absolute border border-[#bcc9c6] border-solid inset-0 pointer-events-none rounded-[12px]" />
    </div>
  );
}

function Button() {
  return (
    <div className="absolute bottom-[36.98%] content-stretch flex flex-col items-center justify-center right-[16px] top-[36.98%]" data-name="Button">
      <div className="h-[12.5px] relative shrink-0 w-[18.333px]" data-name="Icon">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18.3333 12.5">
          <path d={svgPaths.p2e870a60} fill="var(--fill-0, #BCC9C6)" id="Icon" />
        </svg>
      </div>
    </div>
  );
}

function Container8() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <Input1 />
      <Button />
    </div>
  );
}

function PasswordField() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-end relative shrink-0 w-full" data-name="Password Field">
      <Container7 />
      <Container8 />
    </div>
  );
}

function LabelMargin() {
  return (
    <div className="content-stretch flex flex-col items-start pl-[12px] relative shrink-0" data-name="Label:margin">
      <div className="[word-break:break-word] flex flex-col font-['Hanken_Grotesk:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#3d4947] text-[14px] whitespace-nowrap">
        <p className="leading-[20px]">Stay logged in for 30 days</p>
      </div>
    </div>
  );
}

function RememberMe() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-full" data-name="Remember Me">
      <div className="bg-white relative rounded-[4px] shrink-0 size-[16px]" data-name="Input">
        <div aria-hidden className="absolute border border-[#bcc9c6] border-solid inset-0 pointer-events-none rounded-[4px]" />
      </div>
      <LabelMargin />
    </div>
  );
}

function Container10() {
  return (
    <div className="relative shrink-0 size-[13.333px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.3333 13.3333">
        <g id="Container">
          <path d={svgPaths.p32510800} fill="var(--fill-0, white)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function LoginButton() {
  return (
    <div className="bg-[#00685f] content-stretch flex gap-[7.99px] h-[48px] items-center justify-center relative rounded-[12px] shrink-0 w-full" data-name="Login Button">
      <div className="absolute bg-[rgba(255,255,255,0)] h-[48px] left-0 right-0 rounded-[12px] shadow-[0px_4px_6px_-1px_rgba(0,104,95,0.1),0px_2px_4px_-2px_rgba(0,104,95,0.1)] top-0" data-name="Login Button:shadow" />
      <div className="[word-break:break-word] flex flex-col font-['Hanken_Grotesk:Regular',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[18px] text-center text-white whitespace-nowrap">
        <p className="leading-[24px]">Login</p>
      </div>
      <Container10 />
    </div>
  );
}

function Form() {
  return (
    <div className="relative shrink-0 w-full" data-name="Form">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[24px] items-start relative size-full">
        <EmailField />
        <PasswordField />
        <RememberMe />
        <LoginButton />
      </div>
    </div>
  );
}

function Container11() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['Hanken_Grotesk:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#3d4947] text-[14px] text-center whitespace-nowrap">
          <p>
            <span className="leading-[20px]">{`Don't have an account? `}</span>
            <span className="[word-break:break-word] font-['Hanken_Grotesk:Regular',sans-serif] font-normal leading-[20px] text-[#00685f]">Get started for free</span>
          </p>
        </div>
      </div>
    </div>
  );
}

function HorizontalBorder() {
  return (
    <div className="relative shrink-0 w-full" data-name="HorizontalBorder">
      <div aria-hidden className="absolute border-[rgba(188,201,198,0.3)] border-solid border-t inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[33px] relative size-full">
        <Container11 />
      </div>
    </div>
  );
}

function AuthenticationCard() {
  return (
    <div className="bg-white relative rounded-[16px] shrink-0 w-full" data-name="Authentication Card">
      <div aria-hidden className="absolute border border-[rgba(188,201,198,0.5)] border-solid inset-0 pointer-events-none rounded-[16px]" />
      <div className="content-stretch flex flex-col gap-[32px] items-start p-[41px] relative size-full">
        <div className="absolute bg-[rgba(255,255,255,0)] inset-0 rounded-[16px] shadow-[0px_10px_15px_-3px_rgba(15,23,42,0.08)]" data-name="Authentication Card:shadow" />
        <Container2 />
        <Form />
        <HorizontalBorder />
      </div>
    </div>
  );
}

function Container12() {
  return (
    <div className="relative shrink-0 size-[8px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <div className="absolute bg-[#006b5f] inset-0 opacity-75 rounded-[9999px]" data-name="Background" />
        <div className="bg-[#006b5f] relative rounded-[9999px] shrink-0 size-[8px]" data-name="Background" />
      </div>
    </div>
  );
}

function Container13() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Regular',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#007165] text-[12px] tracking-[0.24px] whitespace-nowrap">
          <p className="leading-[16px]">System operational: Engine v2.4.0</p>
        </div>
      </div>
    </div>
  );
}

function OverlayBorder() {
  return (
    <div className="bg-[rgba(98,250,227,0.1)] relative rounded-[9999px] self-stretch shrink-0" data-name="Overlay+Border">
      <div aria-hidden className="absolute border border-[rgba(60,221,199,0.2)] border-solid inset-0 pointer-events-none rounded-[9999px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center px-[17px] py-[9px] relative size-full">
          <Container12 />
          <Container13 />
        </div>
      </div>
    </div>
  );
}

function SystemStatusIndicatorAiChipStyle() {
  return (
    <div className="content-stretch flex h-[34px] items-start justify-center relative shrink-0 w-full" data-name="System Status Indicator (AI Chip Style)">
      <OverlayBorder />
    </div>
  );
}

function MainContentContainer() {
  return (
    <div className="content-stretch flex flex-col gap-[32px] items-start max-w-[440px] relative shrink-0 w-[440px]" data-name="Main Content Container">
      <HeaderLogoArea />
      <AuthenticationCard />
      <SystemStatusIndicatorAiChipStyle />
    </div>
  );
}

export default function LoginDiagraMix() {
  return (
    <div className="content-stretch flex items-center justify-center px-[24px] py-[127.5px] relative size-full" style={{ backgroundImage: "linear-gradient(135deg, rgb(244, 255, 252) 0%, rgb(226, 247, 244) 50%, rgb(209, 240, 234) 100%), linear-gradient(90deg, rgb(255, 255, 255) 0%, rgb(255, 255, 255) 100%)" }} data-name="Login - DiagraMix">
      <div className="absolute inset-0 opacity-30" style={{ backgroundImage: "url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 1280 1024' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect x='0' y='0' height='100%' width='100%' fill='url(%23grad)' opacity='1'/><defs><radialGradient id='grad' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(90.51 0 0 72.408 640 512)'><stop stop-color='rgba(188,201,198,1)' offset='0.035355'/><stop stop-color='rgba(188,201,198,0)' offset='0.035355'/></radialGradient></defs></svg>\")" }} data-name="Decorative Canvas Elements" />
      <div className="absolute bg-[rgba(107,216,203,0.2)] blur-[50px] left-[-80px] rounded-[9999px] size-[384px] top-[-80px]" data-name="Overlay+Blur" />
      <div className="absolute bg-[rgba(98,250,227,0.2)] blur-[50px] bottom-[-80px] right-[-80px] rounded-[9999px] size-[384px]" data-name="Overlay+Blur" />
      <FooterInformationJsonReferenceStyle />
      <MainContentContainer />
    </div>
  );
}