import svgPaths from "./svg-v2ld0m3sx2";
import imgDiagraMixToolLogo from "./13d4591944a2711c4b73442fa1f3ab42b28ef907.png";
import imgGoogle from "./baa2c0b0dcc0c4d765d31e8ea72a25d21580b8ad.png";

function Container() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#007165] text-[12px] tracking-[0.24px] whitespace-nowrap">
          <p className="leading-[16px]">{`Try "Generate UML from Java code" after sign-up.`}</p>
        </div>
      </div>
    </div>
  );
}

function FloatingAiChipSuggestionContextualDecoration() {
  return (
    <div className="absolute bg-[rgba(98,250,227,0.1)] bottom-[48px] content-stretch flex gap-[12px] items-center left-[48px] px-[25px] py-[13px] rounded-[9999px]" data-name="Floating AI Chip Suggestion (Contextual Decoration)">
      <div aria-hidden className="absolute border border-[rgba(98,250,227,0.3)] border-solid inset-0 pointer-events-none rounded-[9999px]" />
      <div className="bg-[#006b5f] relative rounded-[9999px] shrink-0 size-[8px]" data-name="Background" />
      <Container />
    </div>
  );
}

function DiagraMixToolLogo() {
  return (
    <div className="flex-[1_0_0] h-full min-w-px relative" data-name="DiagraMix Tool Logo">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute left-[14.29%] max-w-none size-[71.43%] top-[14.29%]" src={imgDiagraMixToolLogo} />
      </div>
    </div>
  );
}

function BackgroundShadow() {
  return (
    <div className="bg-white content-stretch flex items-center justify-center overflow-clip relative rounded-[12px] shadow-[0px_10px_15px_-3px_rgba(15,23,42,0.04),0px_4px_6px_-2px_rgba(15,23,42,0.02)] shrink-0 size-[56px]" data-name="Background+Shadow">
      <DiagraMixToolLogo />
    </div>
  );
}

function Margin() {
  return (
    <div className="content-stretch flex flex-col h-[72px] items-start pb-[16px] relative shrink-0 w-[56px]" data-name="Margin">
      <BackgroundShadow />
    </div>
  );
}

function Heading() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Heading 1">
      <div className="[word-break:break-word] flex flex-col font-['Hanken_Grotesk:Regular',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[#00685f] text-[32px] tracking-[-0.8px] whitespace-nowrap">
        <p className="leading-[40px]">DiagraMix</p>
      </div>
    </div>
  );
}

function Margin1() {
  return (
    <div className="content-stretch flex flex-col items-start pt-[4px] relative shrink-0" data-name="Margin">
      <div className="[word-break:break-word] flex flex-col font-['Hanken_Grotesk:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#3d4947] text-[16px] whitespace-nowrap">
        <p className="leading-[24px]">AI CASE Tool for High-Velocity Architecture</p>
      </div>
    </div>
  );
}

function BrandAnchor() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-name="Brand Anchor">
      <Margin />
      <Heading />
      <Margin1 />
    </div>
  );
}

function Heading1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 2">
      <div className="[word-break:break-word] flex flex-col font-['Hanken_Grotesk:Regular',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[#131b2e] text-[32px] tracking-[-0.32px] w-full">
        <p className="leading-[40px]">Create Account</p>
      </div>
    </div>
  );
}

function Container3() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Hanken_Grotesk:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#3d4947] text-[16px] w-full">
        <p className="leading-[24px]">Experience the future of diagramming.</p>
      </div>
    </div>
  );
}

function Container2() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[8px] items-start relative size-full">
        <Heading1 />
        <Container3 />
      </div>
    </div>
  );
}

function Container4() {
  return (
    <div className="h-[9.333px] relative shrink-0 w-[11.667px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11.6667 9.33333">
        <g id="Container">
          <path d={svgPaths.p1c659f80} fill="var(--fill-0, #3D4947)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Label() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full" data-name="Label">
      <Container4 />
      <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#3d4947] text-[12px] tracking-[0.24px] whitespace-nowrap">
        <p className="leading-[16px]">EMAIL ADDRESS</p>
      </div>
    </div>
  );
}

function Container5() {
  return (
    <div className="flex-[1_0_0] min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start overflow-clip relative rounded-[inherit] size-full">
        <div className="[word-break:break-word] flex flex-col font-['Hanken_Grotesk:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#6d7a77] text-[16px] w-full">
          <p className="leading-[normal]">name@company.com</p>
        </div>
      </div>
    </div>
  );
}

function Input() {
  return (
    <div className="bg-[#faf8ff] h-[48px] relative rounded-[8px] shrink-0 w-full" data-name="Input">
      <div className="flex flex-row justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-start justify-center px-[17px] py-[13.5px] relative size-full">
          <Container5 />
        </div>
      </div>
      <div aria-hidden className="absolute border border-[#bcc9c6] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function EmailField() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="Email Field">
      <Label />
      <Input />
    </div>
  );
}

function Container6() {
  return (
    <div className="h-[12.25px] relative shrink-0 w-[9.333px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.33333 12.25">
        <g id="Container">
          <path d={svgPaths.p27c49100} fill="var(--fill-0, #3D4947)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Label1() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full" data-name="Label">
      <Container6 />
      <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#3d4947] text-[12px] tracking-[0.24px] whitespace-nowrap">
        <p className="leading-[16px]">CREATE PASSWORD</p>
      </div>
    </div>
  );
}

function Container8() {
  return (
    <div className="flex-[1_0_0] min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start overflow-clip relative rounded-[inherit] size-full">
        <div className="[word-break:break-word] flex flex-col font-['Hanken_Grotesk:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#6d7a77] text-[16px] w-full">
          <p className="leading-[normal]">Min. 8 characters</p>
        </div>
      </div>
    </div>
  );
}

function Input1() {
  return (
    <div className="bg-[#faf8ff] h-[48px] relative rounded-[8px] shrink-0 w-full" data-name="Input">
      <div className="flex flex-row justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-start justify-center px-[17px] py-[13.5px] relative size-full">
          <Container8 />
        </div>
      </div>
      <div aria-hidden className="absolute border border-[#bcc9c6] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Container9() {
  return (
    <div className="h-[8.75px] relative shrink-0 w-[12.833px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12.8333 8.75">
        <g id="Container">
          <path d={svgPaths.p1b1e2a00} fill="var(--fill-0, #3D4947)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Button() {
  return (
    <div className="absolute bottom-[40.89%] content-stretch flex flex-col items-center justify-center right-[12px] top-[40.89%]" data-name="Button">
      <Container9 />
    </div>
  );
}

function Container7() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <Input1 />
      <Button />
    </div>
  );
}

function PasswordField() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="Password Field">
      <Label1 />
      <Container7 />
    </div>
  );
}

function Container10() {
  return (
    <div className="h-[11.667px] relative shrink-0 w-[9.333px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.33333 11.6667">
        <g id="Container">
          <path d={svgPaths.pf270e00} fill="var(--fill-0, #3D4947)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Label2() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full" data-name="Label">
      <Container10 />
      <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#3d4947] text-[12px] tracking-[0.24px] whitespace-nowrap">
        <p className="leading-[16px]">CONFIRM PASSWORD</p>
      </div>
    </div>
  );
}

function Container12() {
  return (
    <div className="flex-[1_0_0] min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start overflow-clip relative rounded-[inherit] size-full">
        <div className="[word-break:break-word] flex flex-col font-['Hanken_Grotesk:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#6d7a77] text-[16px] w-full">
          <p className="leading-[normal]">Repeat password</p>
        </div>
      </div>
    </div>
  );
}

function Input2() {
  return (
    <div className="bg-[#faf8ff] h-[48px] relative rounded-[8px] shrink-0 w-full" data-name="Input">
      <div className="flex flex-row justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-start justify-center px-[17px] py-[13.5px] relative size-full">
          <Container12 />
        </div>
      </div>
      <div aria-hidden className="absolute border border-[#bcc9c6] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Container13() {
  return (
    <div className="h-[8.75px] relative shrink-0 w-[12.833px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12.8333 8.75">
        <g id="Container">
          <path d={svgPaths.p1b1e2a00} fill="var(--fill-0, #3D4947)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Button1() {
  return (
    <div className="absolute bottom-[40.89%] content-stretch flex flex-col items-center justify-center right-[12px] top-[40.89%]" data-name="Button">
      <Container13 />
    </div>
  );
}

function Container11() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <Input2 />
      <Button1 />
    </div>
  );
}

function ConfirmPasswordField() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="Confirm Password Field">
      <Label2 />
      <Container11 />
    </div>
  );
}

function Container14() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Container">
          <path d={svgPaths.p1a406200} fill="var(--fill-0, white)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function SubmitButton() {
  return (
    <div className="bg-[#00685f] content-stretch flex gap-[8px] h-[56px] items-center justify-center relative rounded-[12px] shrink-0 w-full" data-name="Submit Button">
      <div className="absolute bg-[rgba(255,255,255,0)] h-[56px] left-0 right-0 rounded-[12px] shadow-[0px_10px_15px_-3px_rgba(15,23,42,0.04),0px_4px_6px_-2px_rgba(15,23,42,0.02)] top-0" data-name="Submit Button:shadow" />
      <div className="[word-break:break-word] flex flex-col font-['Hanken_Grotesk:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[16px] text-center text-white whitespace-nowrap">
        <p className="leading-[24px]">Sign Up</p>
      </div>
      <Container14 />
    </div>
  );
}

function Form() {
  return (
    <div className="relative shrink-0 w-full" data-name="Form">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[24px] items-start relative size-full">
        <EmailField />
        <PasswordField />
        <ConfirmPasswordField />
        <SubmitButton />
      </div>
    </div>
  );
}

function Container16() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#3d4947] text-[12px] tracking-[0.24px] whitespace-nowrap">
        <p className="leading-[16px]">OR SIGN UP WITH</p>
      </div>
    </div>
  );
}

function Container15() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[16px] items-center justify-center relative size-full">
        <div className="bg-[#bcc9c6] flex-[1_0_0] h-px min-w-px relative" data-name="Horizontal Divider" />
        <Container16 />
        <div className="bg-[#bcc9c6] flex-[1_0_0] h-px min-w-px relative" data-name="Horizontal Divider" />
      </div>
    </div>
  );
}

function Google() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Google">
      <div className="absolute bg-clip-padding border-0 border-[transparent] border-solid inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgGoogle} />
      </div>
    </div>
  );
}

function Button2() {
  return (
    <div className="col-1 content-stretch flex gap-[8px] h-[48px] items-center justify-center justify-self-start pb-[12.5px] pl-[47.86px] pr-[47.87px] pt-[11.5px] relative rounded-[8px] row-1 shrink-0" data-name="Button">
      <div aria-hidden className="absolute border border-[#bcc9c6] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <Google />
      <div className="[word-break:break-word] flex flex-col font-['Hanken_Grotesk:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#131b2e] text-[16px] text-center whitespace-nowrap">
        <p className="leading-[24px]">Google</p>
      </div>
    </div>
  );
}

function GitHub() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="GitHub">
      <div className="absolute bg-clip-padding border-0 border-[transparent] border-solid inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgDiagraMixToolLogo} />
      </div>
    </div>
  );
}

function Button3() {
  return (
    <div className="col-2 content-stretch flex gap-[8px] h-[48px] items-center justify-center justify-self-start pb-[12.5px] pt-[11.5px] px-[48.58px] relative rounded-[8px] row-1 shrink-0" data-name="Button">
      <div aria-hidden className="absolute border border-[#bcc9c6] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <GitHub />
      <div className="[word-break:break-word] flex flex-col font-['Hanken_Grotesk:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#131b2e] text-[16px] text-center whitespace-nowrap">
        <p className="leading-[24px]">GitHub</p>
      </div>
    </div>
  );
}

function Container17() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid gap-x-[16px] gap-y-[16px] grid grid-cols-[repeat(2,minmax(0,1fr))] grid-rows-[_48px] relative size-full">
        <Button2 />
        <Button3 />
      </div>
    </div>
  );
}

function AlternativeOptions() {
  return (
    <div className="relative shrink-0 w-full" data-name="Alternative Options">
      <div aria-hidden className="absolute border-[#bcc9c6] border-solid border-t inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[24px] items-start pt-[33px] relative size-full">
        <Container15 />
        <Container17 />
      </div>
    </div>
  );
}

function Container18() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['Hanken_Grotesk:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#3d4947] text-[16px] text-center whitespace-nowrap">
          <p>
            <span className="leading-[24px]">{`Already have an account? `}</span>
            <span className="[word-break:break-word] font-['Hanken_Grotesk:Regular',sans-serif] font-normal leading-[24px] text-[#00685f]">Log in</span>
          </p>
        </div>
      </div>
    </div>
  );
}

function AuthenticationCard() {
  return (
    <div className="bg-white relative rounded-[12px] shrink-0 w-full" data-name="Authentication Card">
      <div aria-hidden className="absolute border border-[#bcc9c6] border-solid inset-0 pointer-events-none rounded-[12px]" />
      <div className="content-stretch flex flex-col gap-[32px] items-start p-[41px] relative size-full">
        <div className="absolute bg-[rgba(255,255,255,0)] inset-0 rounded-[12px] shadow-[0px_10px_15px_-3px_rgba(15,23,42,0.04),0px_4px_6px_-2px_rgba(15,23,42,0.02)]" data-name="Authentication Card:shadow" />
        <Container2 />
        <Form />
        <AlternativeOptions />
        <Container18 />
      </div>
    </div>
  );
}

function Link() {
  return (
    <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0" data-name="Link">
      <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#3d4947] text-[12px] tracking-[0.24px] whitespace-nowrap">
        <p className="leading-[16px]">Documentation</p>
      </div>
    </div>
  );
}

function Link1() {
  return (
    <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0" data-name="Link">
      <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#3d4947] text-[12px] tracking-[0.24px] whitespace-nowrap">
        <p className="leading-[16px]">Privacy Policy</p>
      </div>
    </div>
  );
}

function Link2() {
  return (
    <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0" data-name="Link">
      <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#3d4947] text-[12px] tracking-[0.24px] whitespace-nowrap">
        <p className="leading-[16px]">Support</p>
      </div>
    </div>
  );
}

function Container19() {
  return (
    <div className="content-stretch flex gap-[24px] h-[16px] items-start relative shrink-0" data-name="Container">
      <Link />
      <Link1 />
      <Link2 />
    </div>
  );
}

function Container20() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#6d7a77] text-[12px] tracking-[0.24px] whitespace-nowrap">
        <p className="leading-[16px]">© 2024 DiagraMix AI. Engine: v2.4.0</p>
      </div>
    </div>
  );
}

function FooterLinks() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-center pt-[16px] relative shrink-0 w-full" data-name="Footer Links">
      <Container19 />
      <Container20 />
    </div>
  );
}

function Container1() {
  return (
    <div className="content-stretch flex flex-col gap-[32px] items-start max-w-[448px] relative shrink-0 w-[448px]" data-name="Container">
      <BrandAnchor />
      <AuthenticationCard />
      <FooterLinks />
    </div>
  );
}

function MainContainer() {
  return (
    <div className="min-h-[1067px] relative shrink-0 w-full" style={{ backgroundImage: "url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 1280 1067' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect x='0' y='0' height='100%' width='100%' fill='url(%23grad)' opacity='1'/><defs><radialGradient id='grad' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(166.64 0 0 166.64 0 0)'><stop stop-color='rgba(244,255,252,1)' offset='0'/><stop stop-color='rgba(234,237,255,1)' offset='1'/></radialGradient></defs></svg>\")" }} data-name="Main Container">
      <div className="flex flex-row items-center justify-center min-h-[inherit] overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center justify-center min-h-[inherit] p-[24px] relative size-full">
          <div className="absolute bg-[rgba(0,104,95,0.1)] blur-[32px] left-[-70.4px] rounded-[9999px] size-[384px] top-[-74.66px]" data-name="Decorative Atmospheric Elements" />
          <div className="absolute bg-[rgba(0,107,95,0.1)] blur-[32px] bottom-[-74.66px] right-[-70.4px] rounded-[9999px] size-[384px]" data-name="Overlay+Blur" />
          <FloatingAiChipSuggestionContextualDecoration />
          <Container1 />
        </div>
      </div>
    </div>
  );
}

export default function SignUpDiagraMix() {
  return (
    <div className="content-stretch flex flex-col items-start relative size-full" style={{ backgroundImage: "linear-gradient(90deg, rgb(250, 248, 255) 0%, rgb(250, 248, 255) 100%), linear-gradient(90deg, rgb(255, 255, 255) 0%, rgb(255, 255, 255) 100%)" }} data-name="Sign Up - DiagraMix">
      <MainContainer />
    </div>
  );
}