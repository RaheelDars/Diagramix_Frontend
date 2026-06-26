import svgPaths from "./svg-cf9mndjtro";
import imgDiagraMixToolLogo from "./13d4591944a2711c4b73442fa1f3ab42b28ef907.png";
import imgAb6AXuA2RjhlpRy2AoFaIWs9JM1GzPriMOlI5T0O6JVfSrPz2P4IlcUq078APpy2CwOfayUqYKiiDt3WDvjZ01AdeOt3OVc7OnmDrhZwShrtta6Um3SngEpbz5HtfKzkNjWaK3Zj7Ryx7Vi1IwBbvqbzC37QPyvfrQEy4LkRm2Ti8Tnvep940Q2GdsVaSqH34ZFpbDm8SRcFJgtijXnRd4Ag0TIkLntiBkQaE05IucKGmU8DIzcUig9Uoh76PSxK2QfvakkZ6FCXlKk0A from "./76e22ce1dc505ee12d8a53feb804b8860579315c.png";
import imgAb6AXuBjMQihE9ETjxFkfhXYgiaJq6JqzcWuphRIpWha79QROseHSegzXdOZcT2CwnLnDfEz3I61JxXPqs5OPmY4YKolcuuXmQsl9NdP36IJjXslqzyHh2JaYlcrnELyORtSqJwUryy6CVeGwouvtzCvw77XG6BoDk6CvddR2ZtYw32Ay4Q7WkGHvKwh2QQZpJEaikToAaSeHlV7CgtgJhQJq6K0L0SqQvuhxLKgZnUo1AhgLYi8HemDpdmvohBs5IdyeGqA from "./f9d037aa126df30d143cb588d9dbe0d85acfd9df.png";
import imgUserProfile from "./c7b6aeba4d4784526547786f6c680598575ea94f.png";

function DiagraMixToolLogo() {
  return (
    <div className="flex-[1_0_0] h-full min-w-px relative" data-name="DiagraMix Tool Logo">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute left-[10%] max-w-none size-[80%] top-[10%]" src={imgDiagraMixToolLogo} />
      </div>
    </div>
  );
}

function Background() {
  return (
    <div className="bg-white content-stretch flex items-center justify-center overflow-clip relative rounded-[8px] shrink-0 size-[40px]" data-name="Background">
      <DiagraMixToolLogo />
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

function Container3() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#6d7a77] text-[12px] tracking-[0.24px] whitespace-nowrap">
        <p className="leading-[16px]">AI CASE Tool</p>
      </div>
    </div>
  );
}

function Container2() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[89.28px]" data-name="Container">
      <Heading />
      <Container3 />
    </div>
  );
}

function Container1() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[12px] items-center px-[8px] relative size-full">
          <Background />
          <Container2 />
        </div>
      </div>
    </div>
  );
}

function Margin() {
  return (
    <div className="relative shrink-0 w-full" data-name="Margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-[40px] relative size-full">
        <Container1 />
      </div>
    </div>
  );
}

function Container4() {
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

function Button() {
  return (
    <div className="bg-[#00685f] relative rounded-[12px] shrink-0 w-full" data-name="Button">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex gap-[7.99px] items-center justify-center px-[16px] py-[12px] relative size-full">
          <div className="absolute bg-[rgba(255,255,255,0)] inset-0 rounded-[12px] shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.1),0px_4px_6px_-4px_rgba(0,0,0,0.1)]" data-name="Button:shadow" />
          <Container4 />
          <div className="[word-break:break-word] flex flex-col font-['Hanken_Grotesk:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[16px] text-center text-white whitespace-nowrap">
            <p className="leading-[24px]">New Diagram</p>
          </div>
        </div>
      </div>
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
          <path d={svgPaths.p20793584} fill="var(--fill-0, #00685F)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container6() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['Hanken_Grotesk:Regular',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#00685f] text-[16px] whitespace-nowrap">
          <p className="leading-[24px]">Dashboard</p>
        </div>
      </div>
    </div>
  );
}

function LinkDashboardActive() {
  return (
    <div className="bg-[#f2f3ff] relative rounded-[8px] shrink-0 w-full" data-name="Link - Dashboard Active">
      <div aria-hidden className="absolute border-[#00685f] border-r-2 border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[12px] items-center pl-[12px] pr-[14px] py-[10px] relative size-full">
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

function Link3() {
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

function Link4() {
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
        <LinkDashboardActive />
        <Link />
        <Link1 />
        <Link2 />
        <Link3 />
        <Link4 />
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

function Link5() {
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

function Link6() {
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
        <Link5 />
        <Link6 />
      </div>
    </div>
  );
}

function AsideSideNavBar() {
  return (
    <div className="bg-[#faf8ff] content-stretch flex flex-col h-[1024px] items-start justify-between pl-[16px] pr-[17px] py-[24px] relative shrink-0 w-[280px] z-[2]" data-name="Aside - SideNavBar">
      <div aria-hidden className="absolute border-[#bcc9c6] border-r border-solid inset-0 pointer-events-none" />
      <Margin />
      <ButtonMargin />
      <Nav />
      <HorizontalBorder />
    </div>
  );
}

function Margin1() {
  return (
    <div className="h-[22px] relative shrink-0 w-[34px]" data-name="Margin">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 34 22">
        <g id="Margin">
          <path d={svgPaths.p11c2d500} fill="var(--fill-0, #00685F)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container22() {
  return (
    <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Hanken_Grotesk:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#6d7a77] text-[14px] w-full">
        <p className="leading-[normal]">{`Describe the diagram you want to generate (e.g., 'A microservices architecture for a fintech app')`}</p>
      </div>
    </div>
  );
}

function Input() {
  return (
    <div className="flex-[1_0_0] min-w-px relative" data-name="Input">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start px-[12px] py-[9px] relative size-full">
          <Container22 />
        </div>
      </div>
    </div>
  );
}

function BackgroundBorder() {
  return (
    <div className="bg-white flex-[1_0_0] min-w-px relative rounded-[12px]" data-name="Background+Border">
      <div aria-hidden className="absolute border border-[#bcc9c6] border-solid inset-0 pointer-events-none rounded-[12px]" />
      <div className="flex flex-row items-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center px-[17px] py-[13px] relative size-full">
          <Margin1 />
          <Input />
        </div>
      </div>
    </div>
  );
}

function Container23() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Hanken_Grotesk:Regular',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[16px] text-center text-white whitespace-nowrap">
        <p className="leading-[24px]">Generate</p>
      </div>
    </div>
  );
}

function Container24() {
  return (
    <div className="h-[20px] relative shrink-0 w-[16px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 20">
        <g id="Container">
          <path d={svgPaths.p12df5c00} fill="var(--fill-0, white)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Button1() {
  return (
    <div className="bg-[#00685f] relative rounded-[12px] shrink-0" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[7.99px] items-center px-[24px] py-[12px] relative size-full">
        <Container23 />
        <Container24 />
      </div>
    </div>
  );
}

function OverlayBorderOverlayBlur() {
  return (
    <div className="backdrop-blur-[4px] bg-[rgba(255,255,255,0.85)] max-w-[768px] relative rounded-[16px] self-stretch shrink-0 w-[768px]" data-name="Overlay+Border+OverlayBlur">
      <div aria-hidden className="absolute border border-solid border-white inset-0 pointer-events-none rounded-[16px]" />
      <div className="flex flex-row items-center max-w-[inherit] size-full">
        <div className="content-stretch flex gap-[12px] items-center max-w-[inherit] p-[9px] relative size-full">
          <div className="absolute bg-[rgba(255,255,255,0)] inset-0 rounded-[16px] shadow-[0px_25px_50px_-12px_rgba(0,0,0,0.25)]" data-name="Overlay+Shadow" />
          <BackgroundBorder />
          <Button1 />
        </div>
      </div>
    </div>
  );
}

function AiInteractionFloatingBar() {
  return (
    <div className="content-stretch flex h-[98px] items-start justify-center relative shrink-0 w-full" data-name="AI Interaction Floating Bar">
      <OverlayBorderOverlayBlur />
    </div>
  );
}

function AiInteractionFloatingBarMargin() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[32px] relative shrink-0 w-full" data-name="AI Interaction Floating Bar:margin">
      <AiInteractionFloatingBar />
    </div>
  );
}

function Heading1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 2">
      <div className="[word-break:break-word] flex flex-col font-['Hanken_Grotesk:Regular',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[#131b2e] text-[32px] tracking-[-0.32px] whitespace-nowrap">
        <p className="leading-[40px]">Recent Projects</p>
      </div>
    </div>
  );
}

function Container27() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Hanken_Grotesk:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#3d4947] text-[16px] whitespace-nowrap">
        <p className="leading-[24px]">Continue where you left off</p>
      </div>
    </div>
  );
}

function Container26() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[220.02px]" data-name="Container">
      <Heading1 />
      <Container27 />
    </div>
  );
}

function Container28() {
  return (
    <div className="relative shrink-0 size-[9.333px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.33333 9.33333">
        <g id="Container">
          <path d={svgPaths.pce77c00} fill="var(--fill-0, #00685F)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Button2() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="Button">
      <div className="[word-break:break-word] flex flex-col font-['Hanken_Grotesk:Regular',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#00685f] text-[16px] text-center whitespace-nowrap">
        <p className="leading-[24px]">View Gallery</p>
      </div>
      <Container28 />
    </div>
  );
}

function Container25() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-end size-full">
        <div className="content-stretch flex items-end justify-between relative size-full">
          <Container26 />
          <Button2 />
        </div>
      </div>
    </div>
  );
}

function Ab6AXuA2RjhlpRy2AoFaIWs9JM1GzPriMOlI5T0O6JVfSrPz2P4IlcUq078APpy2CwOfayUqYKiiDt3WDvjZ01AdeOt3OVc7OnmDrhZwShrtta6Um3SngEpbz5HtfKzkNjWaK3Zj7Ryx7Vi1IwBbvqbzC37QPyvfrQEy4LkRm2Ti8Tnvep940Q2GdsVaSqH34ZFpbDm8SRcFJgtijXnRd4Ag0TIkLntiBkQaE05IucKGmU8DIzcUig9Uoh76PSxK2QfvakkZ6FCXlKk0A() {
  return (
    <div className="flex-[1_0_0] min-h-px opacity-80 relative w-full" data-name="AB6AXuA2rjhlpRy2aoFaIWs9jM1gzPriMOlI5T0o6jVFSrPZ2P4IlcUQ078APpy2CwOFAYUqYKiiDt3wDvjZ01adeOT3oVC7OnmDrhZwSHRTTA6Um3sngEPBZ5HtfKZKNjWaK3ZJ7RYX7VI1IwBbvqbzC37qPyvfrQEy4LkRM2ti-8tnvep940q2gdsVaSqH34ZFpbDM8SRcFJgtijXNRd4Ag0t-IkLNTIBkQaE05iucKGmU8dIzcUig9Uoh76pSxK2QfvakkZ6fC-xlKK0A">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute h-[190.41%] left-0 max-w-none top-[-45.21%] w-full" src={imgAb6AXuA2RjhlpRy2AoFaIWs9JM1GzPriMOlI5T0O6JVfSrPz2P4IlcUq078APpy2CwOfayUqYKiiDt3WDvjZ01AdeOt3OVc7OnmDrhZwShrtta6Um3SngEpbz5HtfKzkNjWaK3Zj7Ryx7Vi1IwBbvqbzC37QPyvfrQEy4LkRm2Ti8Tnvep940Q2GdsVaSqH34ZFpbDm8SRcFJgtijXnRd4Ag0TIkLntiBkQaE05IucKGmU8DIzcUig9Uoh76PSxK2QfvakkZ6FCXlKk0A} />
      </div>
    </div>
  );
}

function Background2() {
  return (
    <div className="bg-[#62fae3] relative rounded-[4px] self-stretch shrink-0" data-name="Background">
      <div className="content-stretch flex flex-col items-start px-[8px] py-[4px] relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['Hanken_Grotesk:Regular',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#007165] text-[10px] tracking-[0.5px] uppercase whitespace-nowrap">
          <p className="leading-[15px]">UML</p>
        </div>
      </div>
    </div>
  );
}

function Container30() {
  return (
    <div className="absolute bottom-[12px] content-stretch flex h-[23px] items-start left-[16px]" data-name="Container">
      <Background2 />
    </div>
  );
}

function Background1() {
  return (
    <div className="bg-[#f2f3ff] h-[160px] relative shrink-0 w-full z-[2]" data-name="Background">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start justify-center overflow-clip relative rounded-[inherit] size-full">
        <Ab6AXuA2RjhlpRy2AoFaIWs9JM1GzPriMOlI5T0O6JVfSrPz2P4IlcUq078APpy2CwOfayUqYKiiDt3WDvjZ01AdeOt3OVc7OnmDrhZwShrtta6Um3SngEpbz5HtfKzkNjWaK3Zj7Ryx7Vi1IwBbvqbzC37QPyvfrQEy4LkRm2Ti8Tnvep940Q2GdsVaSqH34ZFpbDm8SRcFJgtijXnRd4Ag0TIkLntiBkQaE05IucKGmU8DIzcUig9Uoh76PSxK2QfvakkZ6FCXlKk0A />
        <div className="absolute bg-gradient-to-t from-[rgba(255,255,255,0.8)] inset-[0_0.01px_0_0] to-[rgba(255,255,255,0)]" data-name="Gradient" />
        <Container30 />
      </div>
    </div>
  );
}

function Heading2() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 3">
      <div className="[word-break:break-word] flex flex-col font-['Hanken_Grotesk:Regular',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#131b2e] text-[16px] w-full">
        <p className="leading-[24px]">Auth-Service-Flow</p>
      </div>
    </div>
  );
}

function Container32() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Hanken_Grotesk:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#6d7a77] text-[12px] w-full">
        <p className="leading-[16px]">Edited 2 hours ago</p>
      </div>
    </div>
  );
}

function BackgroundBorder1() {
  return (
    <div className="bg-[#00685f] content-stretch flex items-center justify-center p-[2px] relative rounded-[9999px] shrink-0 size-[24px]" data-name="Background+Border">
      <div aria-hidden className="absolute border-2 border-[#faf8ff] border-solid inset-0 pointer-events-none rounded-[9999px]" />
      <div className="[word-break:break-word] flex flex-col font-['Hanken_Grotesk:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[8px] text-center text-white whitespace-nowrap">
        <p className="leading-[12px]">AR</p>
      </div>
    </div>
  );
}

function BackgroundBorder2() {
  return (
    <div className="absolute bg-[#006b5f] content-stretch flex items-center justify-center left-[-8px] p-[2px] rounded-[9999px] size-[24px] top-0" data-name="Background+Border">
      <div aria-hidden className="absolute border-2 border-[#faf8ff] border-solid inset-0 pointer-events-none rounded-[9999px]" />
      <div className="[word-break:break-word] flex flex-col font-['Hanken_Grotesk:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[8px] text-center text-white whitespace-nowrap">
        <p className="leading-[12px]">JS</p>
      </div>
    </div>
  );
}

function Margin2() {
  return (
    <div className="h-[24px] relative shrink-0 w-[16px]" data-name="Margin">
      <BackgroundBorder2 />
    </div>
  );
}

function Container34() {
  return (
    <div className="content-stretch flex items-start relative shrink-0" data-name="Container">
      <BackgroundBorder1 />
      <Margin2 />
    </div>
  );
}

function Container35() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Hanken_Grotesk:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#6d7a77] text-[10px] whitespace-nowrap">
        <p className="leading-[15px]">+2 collaborators</p>
      </div>
    </div>
  );
}

function Container33() {
  return (
    <div className="content-stretch flex gap-[8px] items-center pt-[12px] relative shrink-0 w-full" data-name="Container">
      <Container34 />
      <Container35 />
    </div>
  );
}

function Container31() {
  return (
    <div className="relative shrink-0 w-full z-[1]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[4px] items-start p-[16px] relative size-full">
        <Heading2 />
        <Container32 />
        <Container33 />
      </div>
    </div>
  );
}

function ProjectCard() {
  return (
    <div className="bg-white col-1 justify-self-stretch relative rounded-[16px] row-1 self-start shrink-0" data-name="Project Card 1">
      <div className="content-stretch flex flex-col isolate items-start overflow-clip p-px relative rounded-[inherit] size-full">
        <Background1 />
        <Container31 />
      </div>
      <div aria-hidden className="absolute border border-[#bcc9c6] border-solid inset-0 pointer-events-none rounded-[16px]" />
    </div>
  );
}

function Ab6AXuBjMQihE9ETjxFkfhXYgiaJq6JqzcWuphRIpWha79QROseHSegzXdOZcT2CwnLnDfEz3I61JxXPqs5OPmY4YKolcuuXmQsl9NdP36IJjXslqzyHh2JaYlcrnELyORtSqJwUryy6CVeGwouvtzCvw77XG6BoDk6CvddR2ZtYw32Ay4Q7WkGHvKwh2QQZpJEaikToAaSeHlV7CgtgJhQJq6K0L0SqQvuhxLKgZnUo1AhgLYi8HemDpdmvohBs5IdyeGqA() {
  return (
    <div className="flex-[1_0_0] min-h-px opacity-80 relative w-full" data-name="AB6AXuBjMQihE9ETjxFKFH-xYGIAJq6JQZC-WuphRIpWha79qROseHSegzXdOZcT2cwnLnDFEz3I61JxXPqs5O_pmY4YKolcuuXMQsl9nd-p36iJJXslqzyHh2JaYlcrnELyORtSQJwURYY6-CVeGwouvtzCVW77xG6BODk6CvddR2ZtYw32Ay4q7wk_GHvKWH-_2qQZpJEaikToAASeHlV7CGTGJhQJq6_k0l0sq_qvuhxLKgZnUo1-ahgLYi8Hem_dpdmvohBs5idyeGqA">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute h-[190.42%] left-0 max-w-none top-[-45.21%] w-full" src={imgAb6AXuBjMQihE9ETjxFkfhXYgiaJq6JqzcWuphRIpWha79QROseHSegzXdOZcT2CwnLnDfEz3I61JxXPqs5OPmY4YKolcuuXmQsl9NdP36IJjXslqzyHh2JaYlcrnELyORtSqJwUryy6CVeGwouvtzCvw77XG6BoDk6CvddR2ZtYw32Ay4Q7WkGHvKwh2QQZpJEaikToAaSeHlV7CgtgJhQJq6K0L0SqQvuhxLKgZnUo1AhgLYi8HemDpdmvohBs5IdyeGqA} />
      </div>
    </div>
  );
}

function Background4() {
  return (
    <div className="bg-[#d8e5e2] relative rounded-[4px] self-stretch shrink-0" data-name="Background">
      <div className="content-stretch flex flex-col items-start px-[8px] py-[4px] relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['Hanken_Grotesk:Regular',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#121e1c] text-[10px] tracking-[0.5px] uppercase whitespace-nowrap">
          <p className="leading-[15px]">DATABASE</p>
        </div>
      </div>
    </div>
  );
}

function Container36() {
  return (
    <div className="absolute bottom-[12px] content-stretch flex h-[23px] items-start left-[16px]" data-name="Container">
      <Background4 />
    </div>
  );
}

function Background3() {
  return (
    <div className="bg-[#f2f3ff] h-[160px] relative shrink-0 w-full z-[2]" data-name="Background">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start justify-center overflow-clip relative rounded-[inherit] size-full">
        <Ab6AXuBjMQihE9ETjxFkfhXYgiaJq6JqzcWuphRIpWha79QROseHSegzXdOZcT2CwnLnDfEz3I61JxXPqs5OPmY4YKolcuuXmQsl9NdP36IJjXslqzyHh2JaYlcrnELyORtSqJwUryy6CVeGwouvtzCvw77XG6BoDk6CvddR2ZtYw32Ay4Q7WkGHvKwh2QQZpJEaikToAaSeHlV7CgtgJhQJq6K0L0SqQvuhxLKgZnUo1AhgLYi8HemDpdmvohBs5IdyeGqA />
        <div className="absolute bg-gradient-to-t from-[rgba(255,255,255,0.8)] inset-0 to-[rgba(255,255,255,0)]" data-name="Gradient" />
        <Container36 />
      </div>
    </div>
  );
}

function Heading3() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 3">
      <div className="[word-break:break-word] flex flex-col font-['Hanken_Grotesk:Regular',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#131b2e] text-[16px] w-full">
        <p className="leading-[24px]">E-Commerce Schema v2</p>
      </div>
    </div>
  );
}

function Container38() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Hanken_Grotesk:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#6d7a77] text-[12px] w-full">
        <p className="leading-[16px]">Edited Yesterday</p>
      </div>
    </div>
  );
}

function BackgroundBorder3() {
  return (
    <div className="bg-[#00685f] content-stretch flex items-center justify-center p-[2px] relative rounded-[9999px] shrink-0 size-[24px]" data-name="Background+Border">
      <div aria-hidden className="absolute border-2 border-[#faf8ff] border-solid inset-0 pointer-events-none rounded-[9999px]" />
      <div className="[word-break:break-word] flex flex-col font-['Hanken_Grotesk:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[8px] text-center text-white whitespace-nowrap">
        <p className="leading-[12px]">AR</p>
      </div>
    </div>
  );
}

function Container40() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Hanken_Grotesk:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#6d7a77] text-[10px] whitespace-nowrap">
        <p className="leading-[15px]">Private Project</p>
      </div>
    </div>
  );
}

function Container39() {
  return (
    <div className="content-stretch flex gap-[8px] items-center pt-[12px] relative shrink-0 w-full" data-name="Container">
      <BackgroundBorder3 />
      <Container40 />
    </div>
  );
}

function Container37() {
  return (
    <div className="relative shrink-0 w-full z-[1]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[4px] items-start p-[16px] relative size-full">
        <Heading3 />
        <Container38 />
        <Container39 />
      </div>
    </div>
  );
}

function ProjectCard1() {
  return (
    <div className="bg-white col-2 justify-self-stretch relative rounded-[16px] row-1 self-start shrink-0" data-name="Project Card 2">
      <div className="content-stretch flex flex-col isolate items-start overflow-clip p-px relative rounded-[inherit] size-full">
        <Background3 />
        <Container37 />
      </div>
      <div aria-hidden className="absolute border border-[#bcc9c6] border-solid inset-0 pointer-events-none rounded-[16px]" />
    </div>
  );
}

function Container41() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g id="Container">
          <path d={svgPaths.p2bb32400} fill="var(--fill-0, #6D7A77)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Background5() {
  return (
    <div className="bg-white content-stretch flex items-center justify-center relative rounded-[9999px] shrink-0 size-[48px]" data-name="Background">
      <Container41 />
    </div>
  );
}

function Margin3() {
  return (
    <div className="h-[64px] relative shrink-0 w-[48px]" data-name="Margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-[16px] relative size-full">
        <Background5 />
      </div>
    </div>
  );
}

function Container42() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['Hanken_Grotesk:Regular',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#3d4947] text-[16px] whitespace-nowrap">
          <p className="leading-[24px]">Create New Project</p>
        </div>
      </div>
    </div>
  );
}

function Container43() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['Hanken_Grotesk:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#6d7a77] text-[12px] whitespace-nowrap">
          <p className="leading-[16px]">Blank canvas or template</p>
        </div>
      </div>
    </div>
  );
}

function ProjectCard3EmptyStateNew() {
  return (
    <div className="bg-[#f2f3ff] col-3 justify-self-stretch relative rounded-[16px] row-1 self-start shrink-0" data-name="Project Card 3 (Empty State / New)">
      <div aria-hidden className="absolute border-2 border-[#bcc9c6] border-dashed inset-0 pointer-events-none rounded-[16px]" />
      <div className="flex flex-col items-center justify-center size-full">
        <div className="content-stretch flex flex-col items-center justify-center px-[34px] py-[87px] relative size-full">
          <Margin3 />
          <Container42 />
          <Container43 />
        </div>
      </div>
    </div>
  );
}

function Container29() {
  return (
    <div className="gap-x-[24px] gap-y-[24px] grid grid-cols-[repeat(3,minmax(0,1fr))] grid-rows-[_278px] relative shrink-0 w-full" data-name="Container">
      <ProjectCard />
      <ProjectCard1 />
      <ProjectCard3EmptyStateNew />
    </div>
  );
}

function SectionRecentProjects() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-full" data-name="Section - Recent Projects">
      <Container25 />
      <Container29 />
    </div>
  );
}

function Heading4() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Heading 2">
      <div className="[word-break:break-word] flex flex-col font-['Hanken_Grotesk:Regular',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[#131b2e] text-[32px] tracking-[-0.32px] whitespace-nowrap">
        <p className="leading-[40px]">Saved Diagrams</p>
      </div>
    </div>
  );
}

function Background6() {
  return (
    <div className="bg-[#e2e7ff] content-stretch flex flex-col items-start px-[8px] py-[2px] relative rounded-[9999px] shrink-0" data-name="Background">
      <div className="[word-break:break-word] flex flex-col font-['Hanken_Grotesk:Regular',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#00685f] text-[12px] whitespace-nowrap">
        <p className="leading-[16px]">12 Total</p>
      </div>
    </div>
  );
}

function Container44() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full" data-name="Container">
      <Heading4 />
      <Background6 />
    </div>
  );
}

function Cell() {
  return (
    <div className="relative shrink-0 w-[361.13px]" data-name="Cell">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start px-[24px] py-[16px] relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['Hanken_Grotesk:Regular',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#3d4947] text-[12px] tracking-[1.2px] uppercase whitespace-nowrap">
          <p className="leading-[16px]">NAME</p>
        </div>
      </div>
    </div>
  );
}

function Cell1() {
  return (
    <div className="relative shrink-0 w-[180.13px]" data-name="Cell">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start px-[24px] py-[16px] relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['Hanken_Grotesk:Regular',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#3d4947] text-[12px] tracking-[1.2px] uppercase whitespace-nowrap">
          <p className="leading-[16px]">TYPE</p>
        </div>
      </div>
    </div>
  );
}

function Cell2() {
  return (
    <div className="relative shrink-0 w-[147.75px]" data-name="Cell">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start px-[24px] py-[16px] relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['Hanken_Grotesk:Regular',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#3d4947] text-[12px] tracking-[1.2px] uppercase whitespace-nowrap">
          <p className="leading-[16px]">STATUS</p>
        </div>
      </div>
    </div>
  );
}

function Cell3() {
  return (
    <div className="relative shrink-0 w-[171.17px]" data-name="Cell">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start px-[24px] py-[16px] relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['Hanken_Grotesk:Regular',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#3d4947] text-[12px] tracking-[1.2px] uppercase whitespace-nowrap">
          <p className="leading-[16px]">MODIFIED</p>
        </div>
      </div>
    </div>
  );
}

function HeaderRow() {
  return (
    <div className="bg-[#eaedff] mb-[-1px] relative shrink-0 w-full" data-name="Header → Row">
      <div aria-hidden className="absolute border-[#bcc9c6] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row justify-center size-full">
        <div className="content-stretch flex items-start justify-center pb-px pr-[105.83px] relative size-full">
          <Cell />
          <Cell1 />
          <Cell2 />
          <Cell3 />
        </div>
      </div>
    </div>
  );
}

function Container45() {
  return (
    <div className="h-[20px] relative shrink-0 w-[16px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 20">
        <g id="Container">
          <path d={svgPaths.pc679c40} fill="var(--fill-0, #00685F)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container46() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Hanken_Grotesk:Regular',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#131b2e] text-[16px] whitespace-nowrap">
        <p className="leading-[normal]">Billing Sequence Map</p>
      </div>
    </div>
  );
}

function Data() {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0 w-[313.13px]" data-name="Data">
      <Container45 />
      <Container46 />
    </div>
  );
}

function Data1() {
  return (
    <div className="content-stretch flex flex-col items-start pl-[48px] pr-[24px] py-[22px] relative shrink-0 w-[204.13px]" data-name="Data">
      <div className="[word-break:break-word] flex flex-col font-['Hanken_Grotesk:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#3d4947] text-[16px] whitespace-nowrap">
        <p className="leading-[normal]">Sequence</p>
      </div>
    </div>
  );
}

function Container47() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Hanken_Grotesk:Regular',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#00685f] text-[12px] whitespace-nowrap">
        <p className="leading-[16px]">Finalized</p>
      </div>
    </div>
  );
}

function Data2() {
  return (
    <div className="content-stretch flex gap-[8px] items-center pl-[23.99px] relative shrink-0 w-[123.74px]" data-name="Data">
      <div className="bg-[#008378] relative rounded-[9999px] shrink-0 size-[8px]" data-name="Background" />
      <Container47 />
    </div>
  );
}

function Data3() {
  return (
    <div className="content-stretch flex flex-col items-start pl-[48px] pr-[24px] py-[22.5px] relative shrink-0 w-[195.17px]" data-name="Data">
      <div className="[word-break:break-word] flex flex-col font-['Hanken_Grotesk:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#3d4947] text-[14px] whitespace-nowrap">
        <p className="leading-[20px]">Oct 24, 2023</p>
      </div>
    </div>
  );
}

function Container48() {
  return (
    <div className="h-[16px] relative shrink-0 w-[4px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4 16">
        <g id="Container">
          <path d={svgPaths.p3caf0c80} fill="var(--fill-0, #6D7A77)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Button3() {
  return (
    <div className="content-stretch flex items-center justify-center relative rounded-[8px] shrink-0 size-[32px]" data-name="Button">
      <Container48 />
    </div>
  );
}

function Data4() {
  return (
    <div className="content-stretch flex flex-col items-start px-[24px] py-[16.5px] relative shrink-0 w-[105.83px]" data-name="Data">
      <Button3 />
    </div>
  );
}

function Row() {
  return (
    <div className="mb-[-1px] relative shrink-0 w-full" data-name="Row">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center pl-[24px] relative size-full">
          <Data />
          <Data1 />
          <Data2 />
          <Data3 />
          <Data4 />
        </div>
      </div>
    </div>
  );
}

function Container49() {
  return (
    <div className="h-[20px] relative shrink-0 w-[16px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 20">
        <g id="Container">
          <path d={svgPaths.pc679c40} fill="var(--fill-0, #00685F)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container50() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Hanken_Grotesk:Regular',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#131b2e] text-[16px] whitespace-nowrap">
        <p className="leading-[normal]">Cloud Infrastructure 2024</p>
      </div>
    </div>
  );
}

function Data5() {
  return (
    <div className="relative shrink-0 w-[313.13px]" data-name="Data">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[12px] items-center relative size-full">
        <Container49 />
        <Container50 />
      </div>
    </div>
  );
}

function Data6() {
  return (
    <div className="relative shrink-0 w-[204.13px]" data-name="Data">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pl-[48px] pr-[24px] py-[22px] relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['Hanken_Grotesk:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#3d4947] text-[16px] whitespace-nowrap">
          <p className="leading-[normal]">Architecture</p>
        </div>
      </div>
    </div>
  );
}

function Container51() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Hanken_Grotesk:Regular',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#3d4947] text-[12px] whitespace-nowrap">
        <p className="leading-[16px]">Draft</p>
      </div>
    </div>
  );
}

function Data7() {
  return (
    <div className="relative shrink-0 w-[123.74px]" data-name="Data">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-center pl-[23.99px] relative size-full">
        <div className="bg-[#fbbf24] relative rounded-[9999px] shrink-0 size-[8px]" data-name="Background" />
        <Container51 />
      </div>
    </div>
  );
}

function Data8() {
  return (
    <div className="relative shrink-0 w-[195.17px]" data-name="Data">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pl-[48px] pr-[24px] py-[22.5px] relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['Hanken_Grotesk:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#3d4947] text-[14px] whitespace-nowrap">
          <p className="leading-[20px]">Sep 12, 2023</p>
        </div>
      </div>
    </div>
  );
}

function Container52() {
  return (
    <div className="h-[16px] relative shrink-0 w-[4px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4 16">
        <g id="Container">
          <path d={svgPaths.p3caf0c80} fill="var(--fill-0, #6D7A77)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Button4() {
  return (
    <div className="content-stretch flex items-center justify-center relative rounded-[8px] shrink-0 size-[32px]" data-name="Button">
      <Container52 />
    </div>
  );
}

function Data9() {
  return (
    <div className="relative shrink-0 w-[105.83px]" data-name="Data">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start px-[24px] py-[16.5px] relative size-full">
        <Button4 />
      </div>
    </div>
  );
}

function Row1() {
  return (
    <div className="mb-[-1px] relative shrink-0 w-full" data-name="Row">
      <div aria-hidden className="absolute border-[#bcc9c6] border-solid border-t inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center pl-[24px] pt-px relative size-full">
          <Data5 />
          <Data6 />
          <Data7 />
          <Data8 />
          <Data9 />
        </div>
      </div>
    </div>
  );
}

function Container53() {
  return (
    <div className="h-[20px] relative shrink-0 w-[16px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 20">
        <g id="Container">
          <path d={svgPaths.pc679c40} fill="var(--fill-0, #00685F)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container54() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Hanken_Grotesk:Regular',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#131b2e] text-[16px] whitespace-nowrap">
        <p className="leading-[normal]">User Onboarding Flow</p>
      </div>
    </div>
  );
}

function Data10() {
  return (
    <div className="relative shrink-0 w-[313.13px]" data-name="Data">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[12px] items-center relative size-full">
        <Container53 />
        <Container54 />
      </div>
    </div>
  );
}

function Data11() {
  return (
    <div className="relative shrink-0 w-[204.13px]" data-name="Data">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-[21.5px] pl-[48px] pr-[24px] pt-[22px] relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['Hanken_Grotesk:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#3d4947] text-[16px] whitespace-nowrap">
          <p className="leading-[normal]">Flowchart</p>
        </div>
      </div>
    </div>
  );
}

function Container55() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Hanken_Grotesk:Regular',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#00685f] text-[12px] whitespace-nowrap">
        <p className="leading-[16px]">Finalized</p>
      </div>
    </div>
  );
}

function Data12() {
  return (
    <div className="relative shrink-0 w-[123.74px]" data-name="Data">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-center pl-[23.99px] relative size-full">
        <div className="bg-[#008378] relative rounded-[9999px] shrink-0 size-[8px]" data-name="Background" />
        <Container55 />
      </div>
    </div>
  );
}

function Data13() {
  return (
    <div className="relative shrink-0 w-[195.17px]" data-name="Data">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-[22px] pl-[48px] pr-[24px] pt-[22.5px] relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['Hanken_Grotesk:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#3d4947] text-[14px] whitespace-nowrap">
          <p className="leading-[20px]">Aug 05, 2023</p>
        </div>
      </div>
    </div>
  );
}

function Container56() {
  return (
    <div className="h-[16px] relative shrink-0 w-[4px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4 16">
        <g id="Container">
          <path d={svgPaths.p3caf0c80} fill="var(--fill-0, #6D7A77)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Button5() {
  return (
    <div className="content-stretch flex items-center justify-center relative rounded-[8px] shrink-0 size-[32px]" data-name="Button">
      <Container56 />
    </div>
  );
}

function Data14() {
  return (
    <div className="relative shrink-0 w-[105.83px]" data-name="Data">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start px-[24px] py-[16px] relative size-full">
        <Button5 />
      </div>
    </div>
  );
}

function Row2() {
  return (
    <div className="relative shrink-0 w-full" data-name="Row">
      <div aria-hidden className="absolute border-[#bcc9c6] border-solid border-t inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center pl-[24px] pt-px relative size-full">
          <Data10 />
          <Data11 />
          <Data12 />
          <Data13 />
          <Data14 />
        </div>
      </div>
    </div>
  );
}

function Body() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Body">
      <Row />
      <Row1 />
      <Row2 />
    </div>
  );
}

function Table() {
  return (
    <div className="relative shrink-0 w-full" data-name="Table">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <HeaderRow />
        <Body />
      </div>
    </div>
  );
}

function BackgroundBorderShadow() {
  return (
    <div className="bg-white relative rounded-[16px] shrink-0 w-full" data-name="Background+Border+Shadow">
      <div className="content-stretch flex flex-col items-start overflow-clip p-px relative rounded-[inherit] size-full">
        <Table />
      </div>
      <div aria-hidden className="absolute border border-[#bcc9c6] border-solid inset-0 pointer-events-none rounded-[16px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)]" />
    </div>
  );
}

function SectionSavedDiagramsTable() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-full" data-name="Section - Saved Diagrams Table">
      <Container44 />
      <BackgroundBorderShadow />
    </div>
  );
}

function DashboardOverviewScrollableContent() {
  return (
    <div className="flex-[1_0_0] min-h-px relative w-full" data-name="Dashboard Overview Scrollable Content">
      <div className="content-stretch flex flex-col gap-[48px] items-start pb-[80px] relative size-full">
        <SectionRecentProjects />
        <SectionSavedDiagramsTable />
      </div>
    </div>
  );
}

function Container21() {
  return (
    <div className="flex-[1_0_0] min-h-px relative w-full" data-name="Container">
      <div className="content-stretch flex flex-col items-start p-[16px] relative size-full">
        <AiInteractionFloatingBarMargin />
        <DashboardOverviewScrollableContent />
      </div>
    </div>
  );
}

function WorkspaceSection() {
  return (
    <div className="absolute content-stretch flex flex-col inset-[62.75px_0_33px_0] items-start justify-center overflow-clip" data-name="Workspace Section">
      <div className="absolute inset-0 opacity-30" style={{ backgroundImage: "url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 1000 928.25' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect x='0' y='0' height='100%' width='100%' fill='url(%23grad)' opacity='1'/><defs><radialGradient id='grad' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(70.711 0 0 65.637 500 464.13)'><stop stop-color='rgba(188,201,198,1)' offset='0.029463'/><stop stop-color='rgba(188,201,198,0)' offset='0.029463'/></radialGradient></defs></svg>\")" }} data-name="Diagram Canvas (Dot Grid)" />
      <Container21 />
    </div>
  );
}

function Container59() {
  return (
    <div className="flex-[1_0_0] min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start overflow-clip relative rounded-[inherit] size-full">
        <div className="[word-break:break-word] flex flex-col font-['Hanken_Grotesk:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#6b7280] text-[14px] w-full">
          <p className="leading-[normal]">Search projects...</p>
        </div>
      </div>
    </div>
  );
}

function Input1() {
  return (
    <div className="bg-[#eaedff] relative rounded-[9999px] shrink-0 w-full" data-name="Input">
      <div className="flex flex-row justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-start justify-center pl-[41px] pr-[17px] py-[10px] relative size-full">
          <Container59 />
        </div>
      </div>
      <div aria-hidden className="absolute border border-[#bcc9c6] border-solid inset-0 pointer-events-none rounded-[9999px]" />
    </div>
  );
}

function Container60() {
  return (
    <div className="absolute bottom-[18.42%] content-stretch flex flex-col items-start left-[12px] top-[18.42%]" data-name="Container">
      <div className="relative shrink-0 size-[18px]" data-name="Icon">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
          <path d={svgPaths.p8a35e00} fill="var(--fill-0, #6D7A77)" id="Icon" />
        </svg>
      </div>
    </div>
  );
}

function Container58() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start max-w-[448px] min-w-px relative" data-name="Container">
      <Input1 />
      <Container60 />
    </div>
  );
}

function Container57() {
  return (
    <div className="flex-[1_0_0] min-w-px relative" data-name="Container">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center pr-[229px] relative size-full">
          <Container58 />
        </div>
      </div>
    </div>
  );
}

function Container62() {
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

function Button6() {
  return (
    <div className="content-stretch flex items-center justify-center relative rounded-[9999px] shrink-0 size-[40px]" data-name="Button">
      <Container62 />
    </div>
  );
}

function Container63() {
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

function Button7() {
  return (
    <div className="content-stretch flex items-center justify-center relative rounded-[9999px] shrink-0 size-[40px]" data-name="Button">
      <Container63 />
    </div>
  );
}

function Margin4() {
  return (
    <div className="content-stretch flex flex-col h-[32px] items-start px-[8px] relative shrink-0 w-[17px]" data-name="Margin">
      <div className="bg-[#bcc9c6] h-[32px] relative shrink-0 w-px" data-name="Vertical Divider" />
    </div>
  );
}

function Container66() {
  return (
    <div className="content-stretch flex flex-col items-end relative shrink-0 w-full" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Hanken_Grotesk:Regular',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#131b2e] text-[14px] text-right whitespace-nowrap">
        <p className="leading-[20px]">Alex Rivera</p>
      </div>
    </div>
  );
}

function Container67() {
  return (
    <div className="content-stretch flex flex-col items-end relative shrink-0 w-full" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#6d7a77] text-[10px] text-right whitespace-nowrap">
        <p className="leading-[15px]">Pro Architect</p>
      </div>
    </div>
  );
}

function Container65() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[78px]" data-name="Container">
      <Container66 />
      <Container67 />
    </div>
  );
}

function UserProfile() {
  return (
    <div className="pointer-events-none relative rounded-[9999px] shrink-0 size-[40px]" data-name="User Profile">
      <div className="absolute inset-0 overflow-hidden rounded-[9999px]">
        <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgUserProfile} />
      </div>
      <div aria-hidden className="absolute border-2 border-[#e2e7ff] border-solid inset-0 rounded-[9999px]" />
    </div>
  );
}

function Container64() {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0" data-name="Container">
      <Container65 />
      <UserProfile />
    </div>
  );
}

function Container61() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[16px] items-center relative size-full">
        <Button6 />
        <Button7 />
        <Margin4 />
        <Container64 />
      </div>
    </div>
  );
}

function HeaderTopAppBar() {
  return (
    <div className="absolute bg-white content-stretch flex h-[62.75px] items-center justify-between left-0 pb-px px-[24px] right-0 top-0" data-name="Header - TopAppBar">
      <div aria-hidden className="absolute border-[#bcc9c6] border-b border-solid inset-0 pointer-events-none" />
      <Container57 />
      <Container61 />
    </div>
  );
}

function Container69() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#006b5f] text-[12px] tracking-[0.24px] whitespace-nowrap">
        <p className="leading-[16px]">DiagraMix AI</p>
      </div>
    </div>
  );
}

function Container70() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#3d4947] text-[12px] tracking-[0.24px] whitespace-nowrap">
        <p className="leading-[16px]">© 2024 DiagraMix AI. Engine: v2.4.0</p>
      </div>
    </div>
  );
}

function Container68() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[16px] items-center relative size-full">
        <Container69 />
        <Container70 />
      </div>
    </div>
  );
}

function Link7() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Link">
      <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#3d4947] text-[12px] tracking-[0.24px] whitespace-nowrap">
        <p className="leading-[16px]">Documentation</p>
      </div>
    </div>
  );
}

function Link8() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Link">
      <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#3d4947] text-[12px] tracking-[0.24px] whitespace-nowrap">
        <p className="leading-[16px]">Privacy Policy</p>
      </div>
    </div>
  );
}

function Link9() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Link">
      <div className="[word-break:break-word] flex flex-col font-['JetBrains_Mono:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#3d4947] text-[12px] tracking-[0.24px] whitespace-nowrap">
        <p className="leading-[16px]">System Status</p>
      </div>
    </div>
  );
}

function Container72() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="Container">
      <div className="bg-[#22c55e] relative rounded-[9999px] shrink-0 size-[6px]" data-name="Background" />
      <Link9 />
    </div>
  );
}

function Container71() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[24px] items-center relative size-full">
        <Link7 />
        <Link8 />
        <Container72 />
      </div>
    </div>
  );
}

function Footer() {
  return (
    <div className="absolute bg-[#f2f3ff] content-stretch flex items-center justify-between left-0 pb-[8px] pt-[9px] px-[24px] right-0 top-[991px]" data-name="Footer">
      <div aria-hidden className="absolute border-[#bcc9c6] border-solid border-t inset-0 pointer-events-none" />
      <Container68 />
      <Container71 />
    </div>
  );
}

function MainContentArea() {
  return (
    <div className="flex-[1_0_0] h-full min-w-px overflow-clip relative z-[1]" data-name="Main Content Area">
      <WorkspaceSection />
      <HeaderTopAppBar />
      <Footer />
    </div>
  );
}

function Container() {
  return (
    <div className="content-stretch flex h-[1024px] isolate items-start relative shrink-0 w-full" data-name="Container">
      <AsideSideNavBar />
      <MainContentArea />
    </div>
  );
}

function Button8() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="Button">
      <div className="h-[20px] relative shrink-0 w-[14px]" data-name="Icon">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 20">
          <path d={svgPaths.p35988580} fill="var(--fill-0, #3D4947)" id="Icon" />
        </svg>
      </div>
      <div className="[word-break:break-word] flex flex-col font-['Hanken_Grotesk:Regular',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#3d4947] text-[8px] text-center uppercase whitespace-nowrap">
        <p className="leading-[12px]">SELECT</p>
      </div>
    </div>
  );
}

function Button9() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="Button">
      <div className="relative shrink-0 size-[22px]" data-name="Icon">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 22">
          <path d={svgPaths.p11512fc0} fill="var(--fill-0, #3D4947)" id="Icon" />
        </svg>
      </div>
      <div className="[word-break:break-word] flex flex-col font-['Hanken_Grotesk:Regular',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#3d4947] text-[8px] text-center uppercase whitespace-nowrap">
        <p className="leading-[12px]">NODE</p>
      </div>
    </div>
  );
}

function Button10() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="Button">
      <div className="h-[12px] relative shrink-0 w-[22px]" data-name="Icon">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 12">
          <path d={svgPaths.p3baffdc0} fill="var(--fill-0, #3D4947)" id="Icon" />
        </svg>
      </div>
      <div className="[word-break:break-word] flex flex-col font-['Hanken_Grotesk:Regular',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#3d4947] text-[8px] text-center uppercase whitespace-nowrap">
        <p className="leading-[12px]">CONNECT</p>
      </div>
    </div>
  );
}

function Button11() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="Button">
      <div className="h-[16px] relative shrink-0 w-[20px]" data-name="Icon">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 16">
          <path d={svgPaths.p284a6300} fill="var(--fill-0, #3D4947)" id="Icon" />
        </svg>
      </div>
      <div className="[word-break:break-word] flex flex-col font-['Hanken_Grotesk:Regular',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#3d4947] text-[8px] text-center uppercase whitespace-nowrap">
        <p className="leading-[12px]">TEXT</p>
      </div>
    </div>
  );
}

function Container73() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[16px] items-center relative size-full">
        <Button8 />
        <Button9 />
        <Button10 />
        <Button11 />
      </div>
    </div>
  );
}

function Container75() {
  return (
    <div className="relative shrink-0 size-[10.5px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.5 10.5">
        <g id="Container">
          <path d={svgPaths.pfda3580} fill="var(--fill-0, #131B2E)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Button12() {
  return (
    <div className="bg-[#e2e7ff] content-stretch flex items-center justify-center relative rounded-[9999px] shrink-0 size-[32px]" data-name="Button">
      <Container75 />
    </div>
  );
}

function Container76() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Hanken_Grotesk:Regular',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#131b2e] text-[12px] whitespace-nowrap">
        <p className="leading-[16px]">100%</p>
      </div>
    </div>
  );
}

function Container77() {
  return (
    <div className="relative shrink-0 size-[10.5px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.5 10.5">
        <g id="Container">
          <path d={svgPaths.p23fd4880} fill="var(--fill-0, #131B2E)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Button13() {
  return (
    <div className="bg-[#e2e7ff] content-stretch flex items-center justify-center relative rounded-[9999px] shrink-0 size-[32px]" data-name="Button">
      <Container77 />
    </div>
  );
}

function Container74() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[12px] items-center relative size-full">
        <Button12 />
        <Container76 />
        <Button13 />
      </div>
    </div>
  );
}

function Container78() {
  return (
    <div className="h-[11.667px] relative shrink-0 w-[10.5px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.5 11.6667">
        <g id="Container">
          <path d={svgPaths.p313c6040} fill="var(--fill-0, white)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Button14() {
  return (
    <div className="bg-[#00685f] relative rounded-[9999px] shrink-0" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-center px-[16px] py-[6px] relative size-full">
        <div className="absolute bg-[rgba(255,255,255,0)] inset-[0_0.49px_0_0] rounded-[9999px] shadow-[0px_4px_6px_-1px_rgba(0,0,0,0.1),0px_2px_4px_-2px_rgba(0,0,0,0.1)]" data-name="Button:shadow" />
        <Container78 />
        <div className="[word-break:break-word] flex flex-col font-['Hanken_Grotesk:Regular',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[12px] text-center text-white whitespace-nowrap">
          <p className="leading-[16px]">Share</p>
        </div>
      </div>
    </div>
  );
}

function FloatingCanvasToolbarPillShaped() {
  return (
    <div className="absolute backdrop-blur-[4px] bg-[rgba(255,255,255,0.85)] bottom-[48px] content-stretch flex gap-[24px] items-center left-[383.83px] px-[25px] py-[13px] rounded-[9999px] w-[512.34px]" data-name="Floating Canvas Toolbar (Pill Shaped)">
      <div aria-hidden className="absolute border border-[rgba(255,255,255,0.5)] border-solid inset-0 pointer-events-none rounded-[9999px]" />
      <div className="absolute bg-[rgba(255,255,255,0)] bottom-0 left-0 rounded-[9999px] shadow-[0px_25px_50px_-12px_rgba(0,0,0,0.25)] top-0 w-[512.34px]" data-name="Floating Canvas Toolbar (Pill Shaped):shadow" />
      <Container73 />
      <div className="bg-[#bcc9c6] h-[24px] relative shrink-0 w-px" data-name="Vertical Divider" />
      <Container74 />
      <div className="bg-[#bcc9c6] h-[24px] relative shrink-0 w-px" data-name="Vertical Divider" />
      <Button14 />
    </div>
  );
}

export default function DashboardDiagraMix() {
  return (
    <div className="content-stretch flex flex-col items-start relative size-full" style={{ backgroundImage: "linear-gradient(90deg, rgb(250, 248, 255) 0%, rgb(250, 248, 255) 100%), linear-gradient(90deg, rgb(255, 255, 255) 0%, rgb(255, 255, 255) 100%)" }} data-name="Dashboard - DiagraMix">
      <Container />
      <FloatingCanvasToolbarPillShaped />
    </div>
  );
}