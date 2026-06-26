import svgPaths from "./svg-n2wyijsoo7";
import imgDiagraMixLogo from "./13d4591944a2711c4b73442fa1f3ab42b28ef907.png";
import imgUserProfile from "./5c05d666d1798619a7e0ebf9c767c11cf69e89af.png";

function DiagraMixLogo() {
  return (
    <div className="max-w-[247px] relative rounded-[6px] shrink-0 size-[40px]" data-name="DiagraMix Logo">
      <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[6px]">
        <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgDiagraMixLogo} />
      </div>
    </div>
  );
}

function Heading() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 1">
      <div className="[word-break:break-word] flex flex-col font-['Hanken_Grotesk:Regular',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#00685f] text-[18px] whitespace-nowrap">
        <p className="leading-[24px]">DiagraMix</p>
      </div>
    </div>
  );
}

function Container2() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Regular',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#6d7a77] text-[12px] tracking-[0.24px] whitespace-nowrap">
        <p className="leading-[16px]">AI CASE Tool</p>
      </div>
    </div>
  );
}

function Container1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[89.28px]" data-name="Container">
      <Heading />
      <Container2 />
    </div>
  );
}

function Container() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[12px] items-center px-[8px] relative size-full">
          <DiagraMixLogo />
          <Container1 />
        </div>
      </div>
    </div>
  );
}

function Margin() {
  return (
    <div className="relative shrink-0 w-full" data-name="Margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-[32px] relative size-full">
        <Container />
      </div>
    </div>
  );
}

function Container3() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g id="Container">
          <path d={svgPaths.p2bb32400} fill="var(--fill-0, white)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container4() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Hanken_Grotesk:Regular',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[16px] text-center text-white whitespace-nowrap">
        <p className="leading-[24px]">New Diagram</p>
      </div>
    </div>
  );
}

function Button() {
  return (
    <div className="bg-[#00685f] content-stretch flex gap-[8px] items-center justify-center py-[12px] relative rounded-[8px] shrink-0 w-full" data-name="Button">
      <Container3 />
      <Container4 />
    </div>
  );
}

function ButtonMargin() {
  return (
    <div className="relative shrink-0 w-full" data-name="Button:margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-[32px] relative size-full">
        <Button />
      </div>
    </div>
  );
}

function Container5() {
  return (
    <div className="relative shrink-0 size-[18px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g id="Container">
          <path d={svgPaths.p20793584} fill="var(--fill-0, #3D4947)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container6() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Hanken_Grotesk:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#3d4947] text-[16px] whitespace-nowrap">
        <p className="leading-[24px]">Dashboard</p>
      </div>
    </div>
  );
}

function Link() {
  return (
    <div className="relative rounded-[8px] shrink-0 w-full" data-name="Link">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[12px] items-center px-[12px] py-[10px] relative size-full">
          <Container5 />
          <Container6 />
        </div>
      </div>
    </div>
  );
}

function Container7() {
  return (
    <div className="h-[18px] relative shrink-0 w-[20px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 18">
        <g id="Container">
          <path d={svgPaths.p18964900} fill="var(--fill-0, #00685F)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container8() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['Hanken_Grotesk:Regular',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#00685f] text-[16px] whitespace-nowrap">
          <p className="leading-[24px]">UML Generator</p>
        </div>
      </div>
    </div>
  );
}

function Link1() {
  return (
    <div className="bg-[#f2f3ff] relative rounded-[8px] shrink-0 w-full" data-name="Link">
      <div aria-hidden className="absolute border-[#00685f] border-r-2 border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[12px] items-center pl-[12px] pr-[14px] py-[10px] relative size-full">
          <Container7 />
          <Container8 />
        </div>
      </div>
    </div>
  );
}

function Container9() {
  return (
    <div className="h-[18px] relative shrink-0 w-[20px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 18">
        <g id="Container">
          <path d={svgPaths.p18964900} fill="var(--fill-0, #3D4947)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container10() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Hanken_Grotesk:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#3d4947] text-[16px] whitespace-nowrap">
        <p className="leading-[24px]">Flowcharts</p>
      </div>
    </div>
  );
}

function Link2() {
  return (
    <div className="relative rounded-[8px] shrink-0 w-full" data-name="Link">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[12px] items-center px-[12px] py-[10px] relative size-full">
          <Container9 />
          <Container10 />
        </div>
      </div>
    </div>
  );
}

function Container11() {
  return (
    <div className="relative shrink-0 size-[18px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g id="Container">
          <path d={svgPaths.p254c2600} fill="var(--fill-0, #3D4947)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container12() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Hanken_Grotesk:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#3d4947] text-[16px] whitespace-nowrap">
        <p className="leading-[24px]">ER Diagrams</p>
      </div>
    </div>
  );
}

function Link3() {
  return (
    <div className="relative rounded-[8px] shrink-0 w-full" data-name="Link">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[12px] items-center px-[12px] py-[10px] relative size-full">
          <Container11 />
          <Container12 />
        </div>
      </div>
    </div>
  );
}

function Container13() {
  return (
    <div className="h-[20px] relative shrink-0 w-[18px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 20">
        <g id="Container">
          <path d={svgPaths.p2a946800} fill="var(--fill-0, #3D4947)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container14() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Hanken_Grotesk:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#3d4947] text-[16px] whitespace-nowrap">
        <p className="leading-[24px]">Gantt Charts</p>
      </div>
    </div>
  );
}

function Link4() {
  return (
    <div className="relative rounded-[8px] shrink-0 w-full" data-name="Link">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[12px] items-center px-[12px] py-[10px] relative size-full">
          <Container13 />
          <Container14 />
        </div>
      </div>
    </div>
  );
}

function Container15() {
  return (
    <div className="h-[16px] relative shrink-0 w-[20px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 16">
        <g id="Container">
          <path d={svgPaths.p278ce134} fill="var(--fill-0, #3D4947)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container16() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Hanken_Grotesk:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#3d4947] text-[16px] whitespace-nowrap">
        <p className="leading-[24px]">Sequence</p>
      </div>
    </div>
  );
}

function Link5() {
  return (
    <div className="relative rounded-[8px] shrink-0 w-full" data-name="Link">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[12px] items-center px-[12px] py-[10px] relative size-full">
          <Container15 />
          <Container16 />
        </div>
      </div>
    </div>
  );
}

function Nav() {
  return (
    <div className="flex-[1_0_0] min-h-px relative w-full" data-name="Nav">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[4px] items-start relative size-full">
        <Link />
        <Link1 />
        <Link2 />
        <Link3 />
        <Link4 />
        <Link5 />
      </div>
    </div>
  );
}

function Container17() {
  return (
    <div className="h-[20px] relative shrink-0 w-[20.1px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20.1 20">
        <g id="Container">
          <path d={svgPaths.p3cdadd00} fill="var(--fill-0, #3D4947)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container18() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Hanken_Grotesk:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#3d4947] text-[16px] whitespace-nowrap">
        <p className="leading-[24px]">Settings</p>
      </div>
    </div>
  );
}

function Link6() {
  return (
    <div className="relative rounded-[8px] shrink-0 w-full" data-name="Link">
      <div className="flex flex-row items-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[12px] items-center px-[12px] py-[10px] relative size-full">
          <Container17 />
          <Container18 />
        </div>
      </div>
    </div>
  );
}

function Container19() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Container">
          <path d={svgPaths.p2816f2c0} fill="var(--fill-0, #3D4947)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container20() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Hanken_Grotesk:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#3d4947] text-[16px] whitespace-nowrap">
        <p className="leading-[24px]">Support</p>
      </div>
    </div>
  );
}

function Link7() {
  return (
    <div className="relative rounded-[8px] shrink-0 w-full" data-name="Link">
      <div className="flex flex-row items-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[12px] items-center px-[12px] py-[10px] relative size-full">
          <Container19 />
          <Container20 />
        </div>
      </div>
    </div>
  );
}

function HorizontalBorder() {
  return (
    <div className="relative shrink-0 w-full" data-name="HorizontalBorder">
      <div aria-hidden className="absolute border-[#bcc9c6] border-solid border-t inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[4px] items-start pt-[17px] relative size-full">
        <Link6 />
        <Link7 />
      </div>
    </div>
  );
}

function AsideSideNavBarComponent() {
  return (
    <div className="bg-[#faf8ff] content-stretch flex flex-col h-[1024px] items-start justify-between pl-[16px] pr-[17px] py-[24px] relative shrink-0 w-[280px] z-[2]" data-name="Aside - SideNavBar Component">
      <div aria-hidden className="absolute border-[#bcc9c6] border-r border-solid inset-0 pointer-events-none" />
      <Margin />
      <ButtonMargin />
      <Nav />
      <HorizontalBorder />
    </div>
  );
}

function Heading1() {
  return (
    <div className="relative shrink-0 w-full" data-name="Heading 3">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['Hanken_Grotesk:Regular',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#00685f] text-[16px] text-center whitespace-nowrap">
          <p className="leading-[24px]">User</p>
        </div>
      </div>
    </div>
  );
}

function OverlayHorizontalBorder() {
  return (
    <div className="bg-[rgba(0,131,120,0.1)] relative shrink-0 w-full" data-name="Overlay+HorizontalBorder">
      <div aria-hidden className="absolute border-[#00685f] border-b-2 border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-[10px] pt-[8px] px-[16px] relative size-full">
        <Heading1 />
      </div>
    </div>
  );
}

function Container22() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#3d4947] text-[16px] w-full">
          <p className="leading-[24px]">+ id: UUID</p>
        </div>
      </div>
    </div>
  );
}

function Container23() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#3d4947] text-[16px] w-full">
          <p className="leading-[24px]">+ email: String</p>
        </div>
      </div>
    </div>
  );
}

function Container24() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#3d4947] text-[16px] w-full">
          <p className="leading-[24px] mb-0">+ password_hash:</p>
          <p className="leading-[24px]">String</p>
        </div>
      </div>
    </div>
  );
}

function Container25() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#3d4947] text-[16px] w-full">
          <p className="leading-[24px]">+ last_login: DateTime</p>
        </div>
      </div>
    </div>
  );
}

function HorizontalBorder1() {
  return (
    <div className="relative shrink-0 w-full" data-name="HorizontalBorder">
      <div aria-hidden className="absolute border-[rgba(188,201,198,0.3)] border-b border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[4px] items-start pb-[9px] pt-[8px] px-[16px] relative size-full">
        <Container22 />
        <Container23 />
        <Container24 />
        <Container25 />
      </div>
    </div>
  );
}

function Container27() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Italic',sans-serif] font-normal italic justify-center leading-[0] relative shrink-0 text-[#3d4947] text-[16px] w-full">
        <p className="leading-[24px] mb-0">+ authenticate():</p>
        <p className="leading-[24px]">Boolean</p>
      </div>
    </div>
  );
}

function Container28() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Italic',sans-serif] font-normal italic justify-center leading-[0] relative shrink-0 text-[#3d4947] text-[16px] w-full">
        <p className="leading-[24px] mb-0">+ updateProfile():</p>
        <p className="leading-[24px]">void</p>
      </div>
    </div>
  );
}

function Container26() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[4px] items-start px-[16px] py-[8px] relative size-full">
        <Container27 />
        <Container28 />
      </div>
    </div>
  );
}

function UmlNodeUser() {
  return (
    <div className="absolute bg-white left-[200px] rounded-[8px] top-[150px] w-[256px]" data-name="UML Node: User">
      <div className="content-stretch flex flex-col items-start overflow-clip p-[2px] relative rounded-[inherit] size-full">
        <OverlayHorizontalBorder />
        <HorizontalBorder1 />
        <Container26 />
      </div>
      <div aria-hidden className="absolute border-2 border-[#00685f] border-solid inset-0 pointer-events-none rounded-[8px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)]" />
    </div>
  );
}

function Text() {
  return (
    <div className="absolute h-[13.2px] left-[500px] top-[179.8px] w-[66px]" data-name="Text">
      <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-['JetBrains_Mono:Regular',sans-serif] font-normal h-[13.2px] justify-center leading-[0] left-0 text-[#00685f] text-[10px] top-[6.6px] w-[66px]">
        <p className="leading-[normal]">1..* places</p>
      </div>
    </div>
  );
}

function Text1() {
  return (
    <div className="absolute h-[13.2px] left-[738px] top-[364.8px] w-[60px]" data-name="Text">
      <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-['JetBrains_Mono:Regular',sans-serif] font-normal h-[13.2px] justify-center leading-[0] left-0 text-[#00685f] text-[10px] top-[6.6px] w-[60px]">
        <p className="leading-[normal]">1 triggers</p>
      </div>
    </div>
  );
}

function Svg() {
  return (
    <div className="flex-[1_0_0] min-h-px overflow-clip relative w-full" data-name="SVG">
      <div className="absolute inset-[10%_70%_90%_22.8%]" data-name="Vector">
        <div className="absolute inset-[-1px_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 144 2">
            <path d="M0 1H144" id="Vector" stroke="var(--stroke-0, #00685F)" strokeWidth="2" />
          </svg>
        </div>
      </div>
      <Text />
      <div className="absolute inset-[16%_63.6%_79%_36.4%]" data-name="Vector">
        <div className="absolute inset-[0_-1px]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2 100">
            <path d="M1 0V100" id="Vector" stroke="var(--stroke-0, #00685F)" strokeWidth="2" />
          </svg>
        </div>
      </div>
      <Text1 />
    </div>
  );
}

function SvgConnectionLineUserOrder() {
  return (
    <div className="absolute content-stretch drop-shadow-[0px_2px_2px_rgba(0,0,0,0.05)] flex flex-col inset-0 items-start justify-center overflow-clip" data-name="SVG - Connection Line: User -> Order">
      <Svg />
    </div>
  );
}

function Heading2() {
  return (
    <div className="relative shrink-0 w-full" data-name="Heading 3">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['Hanken_Grotesk:Regular',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#00685f] text-[16px] text-center whitespace-nowrap">
          <p className="leading-[24px]">Order</p>
        </div>
      </div>
    </div>
  );
}

function OverlayHorizontalBorder1() {
  return (
    <div className="bg-[rgba(0,131,120,0.1)] relative shrink-0 w-full" data-name="Overlay+HorizontalBorder">
      <div aria-hidden className="absolute border-[#00685f] border-b-2 border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-[10px] pt-[8px] px-[16px] relative size-full">
        <Heading2 />
      </div>
    </div>
  );
}

function Container29() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#3d4947] text-[16px] w-full">
          <p className="leading-[24px]">+ order_id: Long</p>
        </div>
      </div>
    </div>
  );
}

function Container30() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#3d4947] text-[16px] w-full">
          <p className="leading-[24px] mb-0">+ total_amount:</p>
          <p className="leading-[24px]">Decimal</p>
        </div>
      </div>
    </div>
  );
}

function Container31() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#3d4947] text-[16px] w-full">
          <p className="leading-[24px]">+ status: OrderStatus</p>
        </div>
      </div>
    </div>
  );
}

function HorizontalBorder2() {
  return (
    <div className="relative shrink-0 w-full" data-name="HorizontalBorder">
      <div aria-hidden className="absolute border-[rgba(188,201,198,0.3)] border-b border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[4px] items-start pb-[9px] pt-[8px] px-[16px] relative size-full">
        <Container29 />
        <Container30 />
        <Container31 />
      </div>
    </div>
  );
}

function Container33() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Italic',sans-serif] font-normal italic justify-center leading-[0] relative shrink-0 text-[#3d4947] text-[16px] w-full">
        <p className="leading-[24px] mb-0">+ calculateTotal():</p>
        <p className="leading-[24px]">Decimal</p>
      </div>
    </div>
  );
}

function Container34() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Italic',sans-serif] font-normal italic justify-center leading-[0] relative shrink-0 text-[#3d4947] text-[16px] w-full">
        <p className="leading-[24px] mb-0">+ processPayment():</p>
        <p className="leading-[24px]">void</p>
      </div>
    </div>
  );
}

function Container32() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[4px] items-start px-[16px] py-[8px] relative size-full">
        <Container33 />
        <Container34 />
      </div>
    </div>
  );
}

function UmlNodeOrder() {
  return (
    <div className="absolute bg-white left-[600px] rounded-[8px] top-[120px] w-[256px]" data-name="UML Node: Order">
      <div className="content-stretch flex flex-col items-start overflow-clip p-[2px] relative rounded-[inherit] size-full">
        <OverlayHorizontalBorder1 />
        <HorizontalBorder2 />
        <Container32 />
      </div>
      <div aria-hidden className="absolute border-2 border-[#00685f] border-solid inset-0 pointer-events-none rounded-[8px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)]" />
    </div>
  );
}

function Heading3() {
  return (
    <div className="relative shrink-0 w-full" data-name="Heading 3">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['Hanken_Grotesk:Regular',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#00685f] text-[16px] text-center whitespace-nowrap">
          <p className="leading-[24px]">Payment</p>
        </div>
      </div>
    </div>
  );
}

function OverlayHorizontalBorder2() {
  return (
    <div className="bg-[rgba(0,131,120,0.1)] relative shrink-0 w-full" data-name="Overlay+HorizontalBorder">
      <div aria-hidden className="absolute border-[#00685f] border-b-2 border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-[10px] pt-[8px] px-[16px] relative size-full">
        <Heading3 />
      </div>
    </div>
  );
}

function Container35() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#3d4947] text-[16px] w-full">
          <p className="leading-[24px]">+ payment_id: UUID</p>
        </div>
      </div>
    </div>
  );
}

function Container36() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#3d4947] text-[16px] w-full">
          <p className="leading-[24px]">+ method: String</p>
        </div>
      </div>
    </div>
  );
}

function Container37() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#3d4947] text-[16px] w-full">
          <p className="leading-[24px] mb-0">+ transaction_ref:</p>
          <p className="leading-[24px]">String</p>
        </div>
      </div>
    </div>
  );
}

function HorizontalBorder3() {
  return (
    <div className="relative shrink-0 w-full" data-name="HorizontalBorder">
      <div aria-hidden className="absolute border-[rgba(188,201,198,0.3)] border-b border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[4px] items-start pb-[9px] pt-[8px] px-[16px] relative size-full">
        <Container35 />
        <Container36 />
        <Container37 />
      </div>
    </div>
  );
}

function Container39() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Italic',sans-serif] font-normal italic justify-center leading-[0] relative shrink-0 text-[#3d4947] text-[16px] w-full">
        <p className="leading-[24px]">+ authorize(): Boolean</p>
      </div>
    </div>
  );
}

function Container40() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Italic',sans-serif] font-normal italic justify-center leading-[0] relative shrink-0 text-[#3d4947] text-[16px] w-full">
        <p className="leading-[24px]">+ refund(): void</p>
      </div>
    </div>
  );
}

function Container38() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[4px] items-start px-[16px] py-[8px] relative size-full">
        <Container39 />
        <Container40 />
      </div>
    </div>
  );
}

function UmlNodePayment() {
  return (
    <div className="absolute bg-white left-[600px] rounded-[8px] top-[420px] w-[256px]" data-name="UML Node: Payment">
      <div className="content-stretch flex flex-col items-start overflow-clip p-[2px] relative rounded-[inherit] size-full">
        <OverlayHorizontalBorder2 />
        <HorizontalBorder3 />
        <Container38 />
      </div>
      <div aria-hidden className="absolute border-2 border-[#00685f] border-solid inset-0 pointer-events-none rounded-[8px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)]" />
    </div>
  );
}

function Container41() {
  return (
    <div className="h-[20px] relative shrink-0 w-[15px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15 20">
        <g id="Container">
          <path d={svgPaths.pb720300} fill="var(--fill-0, #00685F)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container43() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Hanken_Grotesk:Regular',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#007165] text-[14px] whitespace-nowrap">
        <p className="leading-[20px]">Suggested: Product Entity</p>
      </div>
    </div>
  );
}

function Container44() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Hanken_Grotesk:Regular',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#007165] text-[12px] tracking-[0.24px] whitespace-nowrap">
        <p className="leading-[16px]">{`Connect an 'Item' or 'Product' class to 'Order'`}</p>
      </div>
    </div>
  );
}

function Container42() {
  return (
    <div className="relative shrink-0 w-[252.91px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Container43 />
        <Container44 />
      </div>
    </div>
  );
}

function Container45() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g id="Container">
          <path d={svgPaths.p2bb32400} fill="var(--fill-0, white)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Button1() {
  return (
    <div className="bg-[#00685f] content-stretch flex flex-col items-center justify-center p-[4px] relative rounded-[6px] shrink-0" data-name="Button">
      <Container45 />
    </div>
  );
}

function ButtonMargin1() {
  return (
    <div className="relative shrink-0" data-name="Button:margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pl-[8px] relative size-full">
        <Button1 />
      </div>
    </div>
  );
}

function AiSuggestionChip() {
  return (
    <div className="absolute bg-[rgba(98,250,227,0.2)] content-stretch flex gap-[12px] items-center left-[900px] opacity-70 px-[17px] py-[13px] rounded-[12px] top-[200px]" data-name="AI Suggestion Chip">
      <div aria-hidden className="absolute border border-[#62fae3] border-solid inset-0 pointer-events-none rounded-[12px]" />
      <Container41 />
      <Container42 />
      <ButtonMargin1 />
    </div>
  );
}

function Container21() {
  return (
    <div className="absolute left-[80px] size-[2000px] top-[80px]" data-name="Container">
      <UmlNodeUser />
      <SvgConnectionLineUserOrder />
      <UmlNodeOrder />
      <UmlNodePayment />
      <AiSuggestionChip />
    </div>
  );
}

function InfiniteCanvas() {
  return (
    <div className="flex-[1_0_0] min-h-px relative w-full" style={{ backgroundImage: "url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 1000 918' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect x='0' y='0' height='100%' width='100%' fill='url(%23grad)' opacity='1'/><defs><radialGradient id='grad' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(70.711 0 0 64.912 500 459)'><stop stop-color='rgba(188,201,198,1)' offset='0.035355'/><stop stop-color='rgba(188,201,198,0)' offset='0.035355'/></radialGradient></defs></svg>\")" }} data-name="Infinite Canvas">
      <Container21 />
    </div>
  );
}

function Container46() {
  return (
    <div className="relative shrink-0 size-[18.333px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18.3333 18.3333">
        <g id="Container">
          <path d={svgPaths.p8ea3400} fill="var(--fill-0, #006B5F)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container47() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#007165] text-[16px] whitespace-nowrap">
        <p className="leading-[24px]">AI UML</p>
      </div>
    </div>
  );
}

function Overlay() {
  return (
    <div className="bg-[rgba(98,250,227,0.3)] relative rounded-[12px] shrink-0" data-name="Overlay">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-center px-[12px] py-[8px] relative size-full">
        <Container46 />
        <Container47 />
      </div>
    </div>
  );
}

function Container48() {
  return (
    <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Hanken_Grotesk:Regular',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[14px] text-[rgba(109,122,119,0.6)] w-full">
        <p className="leading-[normal]">{`Describe your UML class diagram (e.g. 'An e-commerce system with Users, Orders and Payments')...`}</p>
      </div>
    </div>
  );
}

function Input() {
  return (
    <div className="flex-[1_0_0] min-w-px relative" data-name="Input">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start px-[12px] py-[9px] relative size-full">
          <Container48 />
        </div>
      </div>
    </div>
  );
}

function Button2() {
  return (
    <div className="bg-[#00685f] relative rounded-[12px] shrink-0" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center justify-center px-[20px] py-[8px] relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['Hanken_Grotesk:Regular',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[16px] text-center text-white whitespace-nowrap">
          <p className="leading-[24px]">Generate</p>
        </div>
      </div>
    </div>
  );
}

function OverlayBorderOverlayBlur() {
  return (
    <div className="backdrop-blur-[6px] bg-[rgba(255,255,255,0.7)] relative rounded-[16px] shrink-0 w-full" data-name="Overlay+Border+OverlayBlur">
      <div aria-hidden className="absolute border border-[rgba(255,255,255,0.5)] border-solid inset-0 pointer-events-none rounded-[16px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[12px] items-center p-[9px] relative size-full">
          <div className="absolute bg-[rgba(255,255,255,0)] inset-0 rounded-[16px] shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.1),0px_4px_6px_-4px_rgba(0,0,0,0.1)]" data-name="Overlay+Shadow" />
          <Overlay />
          <Input />
          <Button2 />
        </div>
      </div>
    </div>
  );
}

function AiPromptBarFloatingOverlay() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-[16.4%] max-w-[672px] px-[24px] right-[16.4%] top-[24px]" data-name="AI Prompt Bar (Floating Overlay)">
      <OverlayBorderOverlayBlur />
    </div>
  );
}

function Container49() {
  return (
    <div className="relative shrink-0 size-[18px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g id="Container">
          <path d={svgPaths.p3609fe80} fill="var(--fill-0, #3D4947)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Button3() {
  return (
    <div className="relative rounded-[8px] shrink-0" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center justify-center p-[8px] relative size-full">
        <Container49 />
      </div>
    </div>
  );
}

function Container50() {
  return (
    <div className="h-[16px] relative shrink-0 w-[20px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 16">
        <g id="Container">
          <path d={svgPaths.p22b5f480} fill="var(--fill-0, #3D4947)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Button4() {
  return (
    <div className="relative rounded-[8px] shrink-0" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center justify-center p-[8px] relative size-full">
        <Container50 />
      </div>
    </div>
  );
}

function Container51() {
  return (
    <div className="h-[9px] relative shrink-0 w-[19px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19 9">
        <g id="Container">
          <path d={svgPaths.p19756be0} fill="var(--fill-0, #3D4947)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Button5() {
  return (
    <div className="relative rounded-[8px] shrink-0" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center justify-center p-[8px] relative size-full">
        <Container51 />
      </div>
    </div>
  );
}

function Container52() {
  return (
    <div className="relative shrink-0 size-[18px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g id="Container">
          <path d={svgPaths.pa0d4380} fill="var(--fill-0, #3D4947)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Button6() {
  return (
    <div className="relative rounded-[8px] shrink-0" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center justify-center p-[8px] relative size-full">
        <Container52 />
      </div>
    </div>
  );
}

function Margin1() {
  return (
    <div className="h-[24px] relative shrink-0 w-[9px]" data-name="Margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start px-[4px] relative size-full">
        <div className="bg-[#bcc9c6] h-[24px] relative shrink-0 w-px" data-name="Vertical Divider" />
      </div>
    </div>
  );
}

function Container53() {
  return (
    <div className="h-[2px] relative shrink-0 w-[14px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 2">
        <g id="Container">
          <path d="M0 2V0H14V2H0V2" fill="var(--fill-0, #3D4947)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Button7() {
  return (
    <div className="relative rounded-[8px] shrink-0" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center justify-center p-[8px] relative size-full">
        <Container53 />
      </div>
    </div>
  );
}

function Container54() {
  return (
    <div className="relative shrink-0 w-[48px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['Hanken_Grotesk:Regular',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#6d7a77] text-[12px] text-center tracking-[0.24px] whitespace-nowrap">
          <p className="leading-[16px]">100%</p>
        </div>
      </div>
    </div>
  );
}

function Container55() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g id="Container">
          <path d={svgPaths.p2bb32400} fill="var(--fill-0, #3D4947)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Button8() {
  return (
    <div className="relative rounded-[8px] shrink-0" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center justify-center p-[8px] relative size-full">
        <Container55 />
      </div>
    </div>
  );
}

function FloatingToolbar() {
  return (
    <div className="absolute backdrop-blur-[6px] bg-[rgba(255,255,255,0.7)] bottom-[40px] content-stretch flex gap-[8px] items-center left-[30.65%] px-[17px] py-[9px] right-[30.65%] rounded-[9999px]" data-name="Floating Toolbar">
      <div aria-hidden className="absolute border border-[#bcc9c6] border-solid inset-0 pointer-events-none rounded-[9999px]" />
      <div className="absolute bg-[rgba(255,255,255,0)] inset-0 rounded-[9999px] shadow-[0px_20px_25px_-5px_rgba(0,0,0,0.1),0px_8px_10px_-6px_rgba(0,0,0,0.1)]" data-name="Floating Toolbar:shadow" />
      <Button3 />
      <Button4 />
      <Button5 />
      <Button6 />
      <Margin1 />
      <Button7 />
      <Container54 />
      <Button8 />
    </div>
  );
}

function CanvasWorkspace() {
  return (
    <div className="absolute content-stretch flex flex-col inset-[64px_0_42px_0] items-start justify-center overflow-clip" data-name="Canvas Workspace">
      <InfiniteCanvas />
      <AiPromptBarFloatingOverlay />
      <FloatingToolbar />
    </div>
  );
}

function Container57() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px overflow-clip relative" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Hanken_Grotesk:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#6b7280] text-[14px] w-full">
        <p className="leading-[normal]">Search diagrams, components or templates...</p>
      </div>
    </div>
  );
}

function Input1() {
  return (
    <div className="bg-[#eaedff] relative rounded-[9999px] shrink-0 w-full" data-name="Input">
      <div className="flex flex-row justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-start justify-center px-[40px] py-[9px] relative size-full">
          <Container57 />
        </div>
      </div>
    </div>
  );
}

function Container58() {
  return (
    <div className="absolute bottom-[16.67%] content-stretch flex flex-col items-start left-[12px] top-[16.67%]" data-name="Container">
      <div className="relative shrink-0 size-[18px]" data-name="Icon">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
          <path d={svgPaths.p8a35e00} fill="var(--fill-0, #6D7A77)" id="Icon" />
        </svg>
      </div>
    </div>
  );
}

function Container56() {
  return (
    <div className="flex-[1_0_0] min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Input1 />
        <Container58 />
      </div>
    </div>
  );
}

function Container60() {
  return (
    <div className="h-[20px] relative shrink-0 w-[16px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 20">
        <g id="Container">
          <path d={svgPaths.p164b49c0} fill="var(--fill-0, #3D4947)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Button9() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center p-[8px] relative rounded-[9999px] shrink-0" data-name="Button">
      <Container60 />
    </div>
  );
}

function Container61() {
  return (
    <div className="relative shrink-0 size-[18px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g id="Container">
          <path d={svgPaths.p22876fc0} fill="var(--fill-0, #3D4947)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Button10() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center p-[8px] relative rounded-[9999px] shrink-0" data-name="Button">
      <Container61 />
    </div>
  );
}

function Margin3() {
  return (
    <div className="content-stretch flex flex-col h-[32px] items-start px-[8px] relative shrink-0 w-[17px]" data-name="Margin">
      <div className="bg-[#bcc9c6] h-[32px] relative shrink-0 w-px" data-name="Vertical Divider" />
    </div>
  );
}

function UserProfile() {
  return (
    <div className="pointer-events-none relative rounded-[9999px] shrink-0 size-[36px]" data-name="User Profile">
      <div className="absolute inset-0 overflow-hidden rounded-[9999px]">
        <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgUserProfile} />
      </div>
      <div aria-hidden className="absolute border border-[#bcc9c6] border-solid inset-0 rounded-[9999px]" />
    </div>
  );
}

function Container59() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0" data-name="Container">
      <Button9 />
      <Button10 />
      <Margin3 />
      <UserProfile />
    </div>
  );
}

function Margin2() {
  return (
    <div className="relative shrink-0" data-name="Margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pl-[24px] relative size-full">
        <Container59 />
      </div>
    </div>
  );
}

function HeaderTopAppBarComponent() {
  return (
    <div className="absolute bg-white content-stretch flex h-[64px] items-center justify-between left-0 pb-px px-[24px] right-0 top-0" data-name="Header - TopAppBar Component">
      <div aria-hidden className="absolute border-[#bcc9c6] border-b border-solid inset-0 pointer-events-none" />
      <Container56 />
      <Margin2 />
    </div>
  );
}

function Container62() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Regular',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#006b5f] text-[12px] tracking-[0.24px] whitespace-nowrap">
          <p className="leading-[16px]">© 2024 DiagraMix AI. Engine: v2.4.0</p>
        </div>
      </div>
    </div>
  );
}

function Link8() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Link">
      <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Regular',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#3d4947] text-[12px] tracking-[0.24px] whitespace-nowrap">
        <p className="leading-[16px]">Documentation</p>
      </div>
    </div>
  );
}

function Link9() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Link">
      <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Regular',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#3d4947] text-[12px] tracking-[0.24px] whitespace-nowrap">
        <p className="leading-[16px]">Privacy Policy</p>
      </div>
    </div>
  );
}

function Container64() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Regular',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#15803d] text-[10px] tracking-[0.5px] uppercase whitespace-nowrap">
          <p className="leading-[15px]">SYSTEM STATUS</p>
        </div>
      </div>
    </div>
  );
}

function BackgroundBorder() {
  return (
    <div className="bg-[#f0fdf4] content-stretch flex gap-[8px] items-center px-[13px] py-[5px] relative rounded-[9999px] shrink-0" data-name="Background+Border">
      <div aria-hidden className="absolute border border-[#bbf7d0] border-solid inset-0 pointer-events-none rounded-[9999px]" />
      <div className="bg-[#22c55e] relative rounded-[9999px] shrink-0 size-[8px]" data-name="Background" />
      <Container64 />
    </div>
  );
}

function Container63() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[24px] items-center relative size-full">
        <Link8 />
        <Link9 />
        <BackgroundBorder />
      </div>
    </div>
  );
}

function FooterComponent() {
  return (
    <div className="absolute bg-[#f2f3ff] content-stretch flex items-center justify-between left-0 pb-[8px] pt-[9px] px-[24px] right-0 top-[982px]" data-name="Footer Component">
      <div aria-hidden className="absolute border-[#bcc9c6] border-solid border-t inset-0 pointer-events-none" />
      <Container62 />
      <Container63 />
    </div>
  );
}

function MainContentArea() {
  return (
    <div className="flex-[1_0_0] h-full min-w-px relative z-[1]" data-name="Main Content Area">
      <CanvasWorkspace />
      <HeaderTopAppBarComponent />
      <FooterComponent />
    </div>
  );
}

export default function UmlGeneratorDiagraMix() {
  return (
    <div className="content-stretch flex isolate items-start relative size-full" style={{ backgroundImage: "linear-gradient(90deg, rgb(250, 248, 255) 0%, rgb(250, 248, 255) 100%), linear-gradient(90deg, rgb(255, 255, 255) 0%, rgb(255, 255, 255) 100%)" }} data-name="UML Generator - DiagraMix">
      <AsideSideNavBarComponent />
      <MainContentArea />
    </div>
  );
}