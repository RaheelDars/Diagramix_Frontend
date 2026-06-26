import svgPaths from "./svg-tm1usxz4gr";
import imgDiagraMixLogo from "./13d4591944a2711c4b73442fa1f3ab42b28ef907.png";
import imgUserProfile from "./e28c678900ec2d723602eb61ebf1cb90ceb4f414.png";

function DiagraMixLogo() {
  return (
    <div className="max-w-[193.58999633789062px] relative rounded-[6px] shrink-0 size-[40px]" data-name="DiagraMix Logo">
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
      <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#6d7a77] text-[10px] tracking-[1px] uppercase whitespace-nowrap">
        <p className="leading-[15px]">AI CASE TOOL</p>
      </div>
    </div>
  );
}

function Container1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[84px]" data-name="Container">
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
      <div className="[word-break:break-word] flex flex-col font-['Hanken_Grotesk:Regular',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[16px] text-center text-white whitespace-nowrap">
        <p className="leading-[24px]">New Diagram</p>
      </div>
    </div>
  );
}

function Button() {
  return (
    <div className="bg-[#00685f] content-stretch drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)] flex gap-[8px] items-center justify-center py-[12px] relative rounded-[8px] shrink-0 w-full" data-name="Button">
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

function LinkNavItems() {
  return (
    <div className="relative rounded-[8px] shrink-0 w-full" data-name="Link - Nav Items">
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
          <path d={svgPaths.p18964900} fill="var(--fill-0, #3D4947)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container8() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Hanken_Grotesk:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#3d4947] text-[16px] whitespace-nowrap">
        <p className="leading-[24px]">UML Generator</p>
      </div>
    </div>
  );
}

function Link() {
  return (
    <div className="relative rounded-[8px] shrink-0 w-full" data-name="Link">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[12px] items-center px-[12px] py-[10px] relative size-full">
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

function Link1() {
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

function Link2() {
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
          <path d={svgPaths.pd785e0} fill="var(--fill-0, #00685F)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container14() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['Hanken_Grotesk:Regular',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#00685f] text-[16px] whitespace-nowrap">
          <p className="leading-[24px]">Gantt Charts</p>
        </div>
      </div>
    </div>
  );
}

function LinkActiveStateGanttCharts() {
  return (
    <div className="bg-[#f2f3ff] relative rounded-[8px] shrink-0 w-full" data-name="Link - Active State: Gantt Charts">
      <div aria-hidden className="absolute border-[#00685f] border-r-2 border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[12px] items-center pl-[12px] pr-[14px] py-[10px] relative size-full">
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

function Link3() {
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
        <LinkNavItems />
        <Link />
        <Link1 />
        <Link2 />
        <LinkActiveStateGanttCharts />
        <Link3 />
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

function Link4() {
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

function Link5() {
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
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[4px] items-start pt-[25px] relative size-full">
        <Link4 />
        <Link5 />
      </div>
    </div>
  );
}

function AsideSideNavBarComponent() {
  return (
    <div className="bg-[#faf8ff] content-stretch flex flex-col h-[1024px] items-start justify-between pl-[16px] pr-[17px] py-[24px] relative shrink-0 w-[226.59px] z-[2]" data-name="Aside - SideNavBar Component">
      <div aria-hidden className="absolute border-[#bcc9c6] border-r border-solid inset-0 pointer-events-none" />
      <Margin />
      <ButtonMargin />
      <Nav />
      <HorizontalBorder />
    </div>
  );
}

function VerticalBorder() {
  return (
    <div className="h-full relative shrink-0 w-[160px]" data-name="VerticalBorder">
      <div aria-hidden className="absolute border-[rgba(188,201,198,0.3)] border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center pb-[12px] pr-px pt-[11px] relative size-full">
          <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#6d7a77] text-[16px] text-center whitespace-nowrap">
            <p className="leading-[24px]">Oct 14</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function VerticalBorder1() {
  return (
    <div className="h-full relative shrink-0 w-[160px]" data-name="VerticalBorder">
      <div aria-hidden className="absolute border-[rgba(188,201,198,0.3)] border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center pb-[12px] pr-px pt-[11px] relative size-full">
          <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#6d7a77] text-[16px] text-center whitespace-nowrap">
            <p className="leading-[24px]">Oct 21</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function OverlayBorder() {
  return (
    <div className="bg-[rgba(0,104,95,0.05)] h-full relative shrink-0 w-[160px]" data-name="Overlay+Border">
      <div aria-hidden className="absolute border-[#00685f] border-b-2 border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center pb-[13px] pr-px pt-[10px] relative size-full">
          <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#00685f] text-[16px] text-center whitespace-nowrap">
            <p className="leading-[24px]">Oct 28</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function VerticalBorder2() {
  return (
    <div className="h-full relative shrink-0 w-[160px]" data-name="VerticalBorder">
      <div aria-hidden className="absolute border-[rgba(188,201,198,0.3)] border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center pb-[12px] pr-px pt-[11px] relative size-full">
          <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#6d7a77] text-[16px] text-center whitespace-nowrap">
            <p className="leading-[24px]">Nov 4</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function VerticalBorder3() {
  return (
    <div className="h-full relative shrink-0 w-[160px]" data-name="VerticalBorder">
      <div aria-hidden className="absolute border-[rgba(188,201,198,0.3)] border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center pb-[12px] pr-px pt-[11px] relative size-full">
          <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#6d7a77] text-[16px] text-center whitespace-nowrap">
            <p className="leading-[24px]">Nov 11</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function VerticalBorder4() {
  return (
    <div className="h-full relative shrink-0 w-[160px]" data-name="VerticalBorder">
      <div aria-hidden className="absolute border-[rgba(188,201,198,0.3)] border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center pb-[12px] pr-px pt-[11px] relative size-full">
          <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#6d7a77] text-[16px] text-center whitespace-nowrap">
            <p className="leading-[24px]">Nov 18</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Container21() {
  return (
    <div className="h-full relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <VerticalBorder />
        <VerticalBorder1 />
        <OverlayBorder />
        <VerticalBorder2 />
        <VerticalBorder3 />
        <VerticalBorder4 />
      </div>
    </div>
  );
}

function TimelineHeader() {
  return (
    <div className="bg-[#f2f3ff] content-stretch flex h-[48px] items-start pb-px relative shrink-0 w-[960px]" data-name="Timeline Header">
      <div aria-hidden className="absolute border-[#bcc9c6] border-b border-solid inset-0 pointer-events-none" />
      <Container21 />
    </div>
  );
}

function VerticalGridLines() {
  return (
    <div className="absolute content-stretch flex inset-0 items-start" data-name="Vertical Grid Lines">
      <div className="h-full relative shrink-0 w-[125.36px]" data-name="VerticalBorder">
        <div aria-hidden className="absolute border-[rgba(188,201,198,0.1)] border-r border-solid inset-0 pointer-events-none" />
      </div>
      <div className="h-full relative shrink-0 w-[125.36px]" data-name="VerticalBorder">
        <div aria-hidden className="absolute border-[rgba(188,201,198,0.1)] border-r border-solid inset-0 pointer-events-none" />
      </div>
      <div className="bg-[rgba(0,104,95,0.02)] h-full relative shrink-0 w-[125.36px]" data-name="Overlay+VerticalBorder">
        <div aria-hidden className="absolute border-[rgba(188,201,198,0.3)] border-r border-solid inset-0 pointer-events-none" />
      </div>
      <div className="h-full relative shrink-0 w-[125.36px]" data-name="VerticalBorder">
        <div aria-hidden className="absolute border-[rgba(188,201,198,0.1)] border-r border-solid inset-0 pointer-events-none" />
      </div>
      <div className="h-full relative shrink-0 w-[125.36px]" data-name="VerticalBorder">
        <div aria-hidden className="absolute border-[rgba(188,201,198,0.1)] border-r border-solid inset-0 pointer-events-none" />
      </div>
      <div className="h-full relative shrink-0 w-[125.36px]" data-name="VerticalBorder">
        <div aria-hidden className="absolute border-[rgba(188,201,198,0.1)] border-r border-solid inset-0 pointer-events-none" />
      </div>
    </div>
  );
}

function BackgroundShadow() {
  return (
    <div className="bg-[#00685f] drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)] h-[28px] relative rounded-[9999px] shrink-0 w-[240px]" data-name="Background+Shadow">
      <div className="absolute bg-[rgba(255,255,255,0.2)] inset-0 opacity-0 rounded-[9999px]" data-name="Overlay" />
      <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-['JetBrains_Mono:Medium',sans-serif] font-medium justify-center leading-[0] left-0 text-[#00685f] text-[10px] top-[-16.5px] whitespace-nowrap">
        <p className="leading-[15px]">100%</p>
      </div>
    </div>
  );
}

function Phase1SpacingRows() {
  return (
    <div className="h-[44px] relative shrink-0 w-full" data-name="Phase 1 spacing + rows">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[24px] pr-[488.13px] relative size-full">
          <BackgroundShadow />
        </div>
      </div>
    </div>
  );
}

function BackgroundShadow1() {
  return (
    <div className="bg-[#008378] drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)] h-[28px] relative rounded-[9999px] shrink-0 w-[128px]" data-name="Background+Shadow">
      <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-['JetBrains_Mono:Medium',sans-serif] font-medium justify-center leading-[0] left-0 text-[#008378] text-[10px] top-[-16.5px] whitespace-nowrap">
        <p className="leading-[15px]">85%</p>
      </div>
    </div>
  );
}

function Container22() {
  return (
    <div className="h-[44px] relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[208px] pr-[416.13px] relative size-full">
          <BackgroundShadow1 />
        </div>
      </div>
    </div>
  );
}

function BackgroundShadow2() {
  return (
    <div className="bg-[#62fae3] drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)] h-[28px] relative rounded-[9999px] shrink-0 w-[200px]" data-name="Background+Shadow">
      <div className="-translate-y-1/2 absolute bg-[#006b5f] border-2 border-solid border-white right-[-8px] rounded-[9999px] size-[16px] top-1/2" data-name="Background+Border" />
      <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-['JetBrains_Mono:Medium',sans-serif] font-medium justify-center leading-[0] left-0 text-[#006b5f] text-[10px] top-[-16.5px] whitespace-nowrap">
        <p className="leading-[15px]">30%</p>
      </div>
    </div>
  );
}

function PhaseSpacer() {
  return (
    <div className="h-[84px] relative shrink-0 w-full" data-name="Phase spacer">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[336px] pr-[216.13px] pt-[40px] relative size-full">
          <BackgroundShadow2 />
        </div>
      </div>
    </div>
  );
}

function OverlayBorder1() {
  return (
    <div className="bg-[rgba(98,250,227,0.5)] h-[28px] relative rounded-[9999px] shrink-0 w-[192px]" data-name="Overlay+Border">
      <div aria-hidden className="absolute border-2 border-[#006b5f] border-dashed inset-0 pointer-events-none rounded-[9999px]" />
      <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-['JetBrains_Mono:Medium',sans-serif] font-medium justify-center leading-[0] left-[2px] text-[#006b5f] text-[10px] top-[-14.5px] whitespace-nowrap">
        <p className="leading-[15px]">Planning</p>
      </div>
    </div>
  );
}

function Container23() {
  return (
    <div className="h-[44px] relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[436px] pr-[124.13px] relative size-full">
          <OverlayBorder1 />
        </div>
      </div>
    </div>
  );
}

function Container24() {
  return (
    <div className="h-[44px] relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[516px] pr-[108.13px] relative size-full">
          <div className="bg-[rgba(98,250,227,0.3)] h-[28px] relative rounded-[9999px] shrink-0 w-[128px]" data-name="Overlay+Border">
            <div aria-hidden className="absolute border border-[#006b5f] border-solid inset-0 pointer-events-none rounded-[9999px]" />
          </div>
        </div>
      </div>
    </div>
  );
}

function TaskBars() {
  return (
    <div className="content-stretch flex flex-col items-start py-[44px] relative shrink-0 w-full" data-name="Task Bars">
      <Phase1SpacingRows />
      <Container22 />
      <PhaseSpacer />
      <Container23 />
      <Container24 />
    </div>
  );
}

function TimelineBody() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px relative w-full" data-name="Timeline Body">
      <VerticalGridLines />
      <TaskBars />
    </div>
  );
}

function RightSideTimelineView() {
  return (
    <div className="absolute content-stretch flex flex-col inset-[0_50.35px_0_250.93px] items-start overflow-x-auto overflow-y-clip" data-name="Right Side: Timeline View">
      <TimelineHeader />
      <TimelineBody />
    </div>
  );
}

function Container25() {
  return (
    <div className="relative shrink-0 size-[18px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g id="Container">
          <path d={svgPaths.p7eb0b80} fill="var(--fill-0, #00685F)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Button1() {
  return (
    <div className="-translate-x-1/2 absolute bg-[rgba(0,104,95,0.1)] content-stretch flex flex-col items-center justify-center left-1/2 p-[8px] rounded-[8px] top-[16px]" data-name="Button">
      <Container25 />
    </div>
  );
}

function Container26() {
  return (
    <div className="h-[12px] relative shrink-0 w-[24px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 12">
        <g id="Container">
          <path d={svgPaths.p5df3d80} fill="var(--fill-0, #3D4947)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Button2() {
  return (
    <div className="-translate-x-1/2 absolute content-stretch flex flex-col items-center justify-center left-1/2 p-[8px] rounded-[8px] top-[80px]" data-name="Button">
      <Container26 />
    </div>
  );
}

function Container27() {
  return (
    <div className="h-[10px] relative shrink-0 w-[20px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 10">
        <g id="Container">
          <path d={svgPaths.pc80eb80} fill="var(--fill-0, #3D4947)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Button3() {
  return (
    <div className="-translate-x-1/2 absolute content-stretch flex flex-col items-center justify-center left-1/2 p-[8px] rounded-[8px] top-[144px]" data-name="Button">
      <Container27 />
    </div>
  );
}

function Container28() {
  return (
    <div className="h-[21px] relative shrink-0 w-[20px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 21">
        <g id="Container">
          <path d={svgPaths.p15e38e00} fill="var(--fill-0, #3D4947)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Button4() {
  return (
    <div className="-translate-x-1/2 absolute content-stretch flex flex-col items-center justify-center left-1/2 p-[8px] rounded-[8px] top-[208px]" data-name="Button">
      <Container28 />
    </div>
  );
}

function Container29() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Container">
          <path d={svgPaths.p3bae3440} fill="var(--fill-0, #3D4947)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Button5() {
  return (
    <div className="-translate-x-1/2 absolute content-stretch flex flex-col items-center justify-center left-1/2 p-[8px] rounded-[8px] top-[863px]" data-name="Button">
      <Container29 />
    </div>
  );
}

function SidebarContextPanelRight() {
  return (
    <div className="absolute bg-white border-[#bcc9c6] border-l border-solid bottom-0 left-[1003.05px] top-0 w-[50.36px]" data-name="Sidebar Context Panel (Right)">
      <Button1 />
      <Button2 />
      <Button3 />
      <Button4 />
      <Button5 />
    </div>
  );
}

function Heading1() {
  return (
    <div className="relative shrink-0" data-name="Heading 2">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['Hanken_Grotesk:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#00685f] text-[16px] whitespace-nowrap">
          <p className="leading-[24px]">Project Tasks</p>
        </div>
      </div>
    </div>
  );
}

function Container30() {
  return (
    <div className="h-[10px] relative shrink-0 w-[15px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15 10">
        <g id="Container">
          <path d={svgPaths.p113f700} fill="var(--fill-0, #00685F)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Button6() {
  return (
    <div className="relative rounded-[4px] shrink-0" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center justify-center p-[4px] relative size-full">
        <Container30 />
      </div>
    </div>
  );
}

function HorizontalBorder1() {
  return (
    <div className="relative shrink-0 w-full" data-name="HorizontalBorder">
      <div aria-hidden className="absolute border-[#bcc9c6] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-between pb-[17px] pl-[16px] pr-[15.99px] pt-[16px] relative size-full">
          <Heading1 />
          <Button6 />
        </div>
      </div>
    </div>
  );
}

function Container32() {
  return (
    <div className="h-[5.55px] relative shrink-0 w-[9px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9 5.55">
        <g id="Container">
          <path d={svgPaths.p4ab6c80} fill="var(--fill-0, #00685F)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container33() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['Hanken_Grotesk:Regular',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#00685f] text-[16px] whitespace-nowrap">
          <p className="leading-[24px]">Phase 1: Planning</p>
        </div>
      </div>
    </div>
  );
}

function Phase() {
  return (
    <div className="bg-[rgba(0,104,95,0.05)] relative shrink-0 w-full" data-name="Phase 1">
      <div aria-hidden className="absolute border-[#bcc9c6] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center pb-[9px] pt-[8px] px-[16px] relative size-full">
          <Container32 />
          <Container33 />
        </div>
      </div>
    </div>
  );
}

function Container34() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['Hanken_Grotesk:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#131b2e] text-[16px] whitespace-nowrap">
          <p className="leading-[24px]">Requirement Gathering</p>
        </div>
      </div>
    </div>
  );
}

function HorizontalBorder3() {
  return (
    <div className="relative shrink-0 w-full" data-name="HorizontalBorder">
      <div aria-hidden className="absolute border-[rgba(188,201,198,0.3)] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center pb-[13px] pt-[12px] px-[32px] relative size-full">
          <Container34 />
        </div>
      </div>
    </div>
  );
}

function Container35() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['Hanken_Grotesk:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#131b2e] text-[16px] whitespace-nowrap">
          <p className="leading-[24px]">Stakeholder Review</p>
        </div>
      </div>
    </div>
  );
}

function HorizontalBorder4() {
  return (
    <div className="relative shrink-0 w-full" data-name="HorizontalBorder">
      <div aria-hidden className="absolute border-[rgba(188,201,198,0.3)] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center pb-[13px] pt-[12px] px-[32px] relative size-full">
          <Container35 />
        </div>
      </div>
    </div>
  );
}

function HorizontalBorder2() {
  return (
    <div className="content-stretch flex flex-col items-start pb-px relative shrink-0 w-full" data-name="HorizontalBorder">
      <div aria-hidden className="absolute border-[#bcc9c6] border-b border-solid inset-0 pointer-events-none" />
      <HorizontalBorder3 />
      <HorizontalBorder4 />
    </div>
  );
}

function Container36() {
  return (
    <div className="h-[5.55px] relative shrink-0 w-[9px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9 5.55">
        <g id="Container">
          <path d={svgPaths.p4ab6c80} fill="var(--fill-0, #00685F)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container37() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['Hanken_Grotesk:Regular',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#00685f] text-[16px] whitespace-nowrap">
          <p className="leading-[24px]">Phase 2: Design</p>
        </div>
      </div>
    </div>
  );
}

function Phase1() {
  return (
    <div className="bg-[rgba(0,104,95,0.05)] relative shrink-0 w-full" data-name="Phase 2">
      <div aria-hidden className="absolute border-[#bcc9c6] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center pb-[9px] pt-[8px] px-[16px] relative size-full">
          <Container36 />
          <Container37 />
        </div>
      </div>
    </div>
  );
}

function Container39() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['Hanken_Grotesk:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#131b2e] text-[16px] whitespace-nowrap">
          <p className="leading-[24px]">UI/UX Prototypes</p>
        </div>
      </div>
    </div>
  );
}

function HorizontalBorder5() {
  return (
    <div className="relative shrink-0 w-full" data-name="HorizontalBorder">
      <div aria-hidden className="absolute border-[rgba(188,201,198,0.3)] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pb-[13px] pt-[12px] px-[32px] relative size-full">
          <Container39 />
        </div>
      </div>
    </div>
  );
}

function Container40() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['Hanken_Grotesk:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#131b2e] text-[16px] whitespace-nowrap">
          <p className="leading-[24px]">System Architecture</p>
        </div>
      </div>
    </div>
  );
}

function HorizontalBorder6() {
  return (
    <div className="relative shrink-0 w-full" data-name="HorizontalBorder">
      <div aria-hidden className="absolute border-[rgba(188,201,198,0.3)] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pb-[13px] pt-[12px] px-[32px] relative size-full">
          <Container40 />
        </div>
      </div>
    </div>
  );
}

function Container41() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['Hanken_Grotesk:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#131b2e] text-[16px] whitespace-nowrap">
          <p className="leading-[24px]">Database Schema</p>
        </div>
      </div>
    </div>
  );
}

function HorizontalBorder7() {
  return (
    <div className="relative shrink-0 w-full" data-name="HorizontalBorder">
      <div aria-hidden className="absolute border-[rgba(188,201,198,0.3)] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pb-[13px] pt-[12px] px-[32px] relative size-full">
          <Container41 />
        </div>
      </div>
    </div>
  );
}

function Container38() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <HorizontalBorder5 />
      <HorizontalBorder6 />
      <HorizontalBorder7 />
    </div>
  );
}

function Container42() {
  return (
    <div className="h-[9px] relative shrink-0 w-[5.55px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5.55 9">
        <g id="Container">
          <path d={svgPaths.p4874b00} fill="var(--fill-0, #6D7A77)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container43() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['Hanken_Grotesk:Regular',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#3d4947] text-[16px] whitespace-nowrap">
          <p className="leading-[24px]">Phase 3: Development</p>
        </div>
      </div>
    </div>
  );
}

function Phase2() {
  return (
    <div className="bg-[rgba(0,104,95,0.05)] relative shrink-0 w-full" data-name="Phase 3">
      <div aria-hidden className="absolute border-[#bcc9c6] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center pb-[9px] pt-[8px] px-[16px] relative size-full">
          <Container42 />
          <Container43 />
        </div>
      </div>
    </div>
  );
}

function Container31() {
  return (
    <div className="flex-[1_0_0] min-h-px relative w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start overflow-auto relative rounded-[inherit] size-full">
        <Phase />
        <HorizontalBorder2 />
        <Phase1 />
        <Container38 />
        <Phase2 />
      </div>
    </div>
  );
}

function LeftSideTaskList() {
  return (
    <div className="absolute bg-white bottom-0 content-stretch drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)] flex flex-col items-start left-0 pr-px top-0 w-[250.92px]" data-name="Left Side: Task List">
      <div aria-hidden className="absolute border-[#bcc9c6] border-r border-solid inset-0 pointer-events-none" />
      <HorizontalBorder1 />
      <Container31 />
    </div>
  );
}

function GanttWorkspace() {
  return (
    <div className="absolute inset-[64px_0_41px_0] overflow-clip" style={{ backgroundImage: "url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 1053.4 919' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect x='0' y='0' height='100%' width='100%' fill='url(%23grad)' opacity='1'/><defs><radialGradient id='grad' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(74.487 0 0 64.983 526.71 459.5)'><stop stop-color='rgba(188,201,198,1)' offset='0.035355'/><stop stop-color='rgba(188,201,198,0)' offset='0.035355'/></radialGradient></defs></svg>\")" }} data-name="Gantt Workspace">
      <RightSideTimelineView />
      <SidebarContextPanelRight />
      <LeftSideTaskList />
    </div>
  );
}

function Container46() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px overflow-clip relative" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Hanken_Grotesk:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#6b7280] text-[14px] w-full">
        <p className="leading-[normal]">Search diagrams or projects...</p>
      </div>
    </div>
  );
}

function Input() {
  return (
    <div className="bg-[#eaedff] relative rounded-[9999px] shrink-0 w-full" data-name="Input">
      <div className="flex flex-row justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-start justify-center pl-[40px] pr-[16px] py-[9px] relative size-full">
          <Container46 />
        </div>
      </div>
    </div>
  );
}

function Container47() {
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

function Container45() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start max-w-[448px] min-w-px relative" data-name="Container">
      <Input />
      <Container47 />
    </div>
  );
}

function Container44() {
  return (
    <div className="flex-[1_0_0] min-w-px relative" data-name="Container">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center pr-[291.53px] relative size-full">
          <Container45 />
        </div>
      </div>
    </div>
  );
}

function Container50() {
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

function Button7() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center p-[8px] relative rounded-[9999px] shrink-0" data-name="Button">
      <Container50 />
    </div>
  );
}

function Container51() {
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

function Button8() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center p-[8px] relative rounded-[9999px] shrink-0" data-name="Button">
      <Container51 />
    </div>
  );
}

function Container49() {
  return (
    <div className="content-stretch flex gap-[7.99px] items-start relative shrink-0" data-name="Container">
      <Button7 />
      <Button8 />
    </div>
  );
}

function Margin1() {
  return (
    <div className="content-stretch flex flex-col h-[32px] items-start px-[8px] relative shrink-0 w-[17px]" data-name="Margin">
      <div className="bg-[#bcc9c6] h-[32px] relative shrink-0 w-px" data-name="Vertical Divider" />
    </div>
  );
}

function Container53() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Hanken_Grotesk:Regular',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#131b2e] text-[16px] whitespace-nowrap">
        <p className="leading-[24px]">Alex Rivera</p>
      </div>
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

function Container52() {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0" data-name="Container">
      <Container53 />
      <UserProfile />
    </div>
  );
}

function Container48() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[16px] items-center relative size-full">
        <Container49 />
        <Margin1 />
        <Container52 />
      </div>
    </div>
  );
}

function HeaderTopAppBarComponent() {
  return (
    <div className="absolute bg-white content-stretch flex h-[64px] items-center justify-between left-0 pb-px pl-[24px] pr-[23.99px] right-0 top-0" data-name="Header - TopAppBar Component">
      <div aria-hidden className="absolute border-[#bcc9c6] border-b border-solid inset-0 pointer-events-none" />
      <Container44 />
      <Container48 />
    </div>
  );
}

function Container55() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#006b5f] text-[16px] whitespace-nowrap">
        <p className="leading-[24px]">DiagraMix</p>
      </div>
    </div>
  );
}

function Container56() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#3d4947] text-[16px] whitespace-nowrap">
        <p className="leading-[24px]">© 2024 DiagraMix AI. Engine: v2.4.0</p>
      </div>
    </div>
  );
}

function Container54() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[16px] items-center relative size-full">
        <Container55 />
        <Container56 />
      </div>
    </div>
  );
}

function Link6() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Link">
      <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#3d4947] text-[16px] whitespace-nowrap">
        <p className="leading-[24px]">Documentation</p>
      </div>
    </div>
  );
}

function Link7() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Link">
      <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#3d4947] text-[16px] whitespace-nowrap">
        <p className="leading-[24px]">Privacy Policy</p>
      </div>
    </div>
  );
}

function Link8() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Link">
      <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#3d4947] text-[16px] whitespace-nowrap">
        <p className="leading-[24px]">System Status</p>
      </div>
    </div>
  );
}

function Container59() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#00685f] text-[16px] whitespace-nowrap">
        <p className="leading-[24px]">Live</p>
      </div>
    </div>
  );
}

function Container58() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="Container">
      <div className="bg-[#00685f] relative rounded-[9999px] shrink-0 size-[8px]" data-name="Background" />
      <Container59 />
    </div>
  );
}

function Container57() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[24px] items-center relative size-full">
        <Link6 />
        <Link7 />
        <Link8 />
        <Container58 />
      </div>
    </div>
  );
}

function FooterComponent() {
  return (
    <div className="absolute bg-[#f2f3ff] content-stretch flex items-center justify-between left-0 pb-[8px] pt-[9px] px-[24px] right-0 top-[983px]" data-name="Footer Component">
      <div aria-hidden className="absolute border-[#bcc9c6] border-solid border-t inset-0 pointer-events-none" />
      <Container54 />
      <Container57 />
    </div>
  );
}

function MainContentArea() {
  return (
    <div className="flex-[1_0_0] h-[1024px] min-w-px overflow-clip relative z-[1]" data-name="Main Content Area">
      <GanttWorkspace />
      <HeaderTopAppBarComponent />
      <FooterComponent />
    </div>
  );
}

export default function GanttChartsDiagraMix() {
  return (
    <div className="content-stretch flex isolate items-start relative size-full" style={{ backgroundImage: "linear-gradient(90deg, rgb(250, 248, 255) 0%, rgb(250, 248, 255) 100%), linear-gradient(90deg, rgb(255, 255, 255) 0%, rgb(255, 255, 255) 100%)" }} data-name="Gantt Charts - DiagraMix">
      <AsideSideNavBarComponent />
      <MainContentArea />
    </div>
  );
}