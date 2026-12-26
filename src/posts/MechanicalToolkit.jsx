import ButtonLink from "../components/ButtonLink"

function MechanicalToolkit() {
  return (
    <>
      <p>Most of the math in mechanical design isn’t hard. It’s the same handful of checks, done over and over: will this bolt hold its preload, how far will this beam deflect, is this a clearance fit or an interference fit, and will the stack-up close. What makes these checks slow is everything around them.</p>

      <h2>The problem</h2>
      <p>In practice, these calculations live in a mix of places: a spreadsheet someone built years ago, a vendor calculator that gives an answer but not the equation behind it, and a table in Machinery’s Handbook. Each one has its own units and assumptions. When a number looks off, there’s no quick way to see why, and when a teammate asks how you got it, the honest answer is often a screenshot.</p>
      <p>I ran into this in my own work. The shrink-fit jig I built at Flux Marine came down to a fit and thermal expansion problem: a housing at 190 °C and a 30–60 second window to seat the stator. At Lila, a tolerance stack-up set the pin spacing on a fixture a robot had to pick and place reliably. Neither calculation was hard, but each one meant rebuilding the same checks from scratch.</p>

      <h2>What it does</h2>
      <p>Mechanical Toolkit is a set of calculators that run in your browser:</p>
      <ul>
        <li>Bolt preload and torque, including the preload range from nut factor scatter and joint separation</li>
        <li>Beam deflection, bending stress and safety factor</li>
        <li>Rolling bearing L10 life</li>
        <li>ISO 286 limits and fits, including the fit at temperature</li>
        <li>Helical compression springs: rate, stress, solid height and buckling</li>
        <li>Thermal expansion: free growth, constrained stress and mismatch between materials</li>
        <li>Tolerance stack-up: worst case, RSS and Monte Carlo for a 1-D stack, with CSV import and export</li>
      </ul>
      <p>You can work in metric or imperial units, copy a link that reopens a calculation with the same inputs, and export a calc sheet to print, save as a PDF, or paste into your notes as Markdown. Nothing you enter leaves your browser.</p>

      <h2>Show your work</h2>
      <p>I built it around one rule: every result shows the equations and references it came from, so you can check it by hand. A calculator you can’t check isn’t one you should sign off on.</p>
      <p>The same rule applies to the data. Every material property and table value has a source, and a value only counts as verified once someone has checked it against that source. Most of the data isn’t verified yet, so results that use it show a warning on the page and on the calc sheet. I’d rather the tool say that out loud than look more finished than it is.</p>

      <h2>Why I thought it was needed</h2>
      <p>Engineers run these checks constantly, often under time pressure, and small mistakes in units or assumptions are easy to miss and expensive to find late. The tools that exist tend to cost money, sit behind a login, or hide their math. I wanted something free, fast and transparent: open a page, enter your numbers, and see the answer and exactly how it was reached.</p>
      <p>It’s meant for preliminary design. It doesn’t replace the governing standards or an engineer’s judgment, and it says so on every page.</p>

      <h2>What’s next</h2>
      <p>Next up is verifying the data, then adding more tools. If you use it and find a mistake, or want a calculator that isn’t there, I’d love to hear from you at <a href="mailto:eshwar.pamula@gmail.com">eshwar.pamula@gmail.com</a>.</p>

      <div className="post-buttons">
        <ButtonLink href="https://ewshu.github.io/mech-toolkit/">Open the solver ↗</ButtonLink>
        <ButtonLink href="https://github.com/ewshu/mech-toolkit" outlined>View the code on GitHub ↗</ButtonLink>
      </div>
    </>
  )
}

export default MechanicalToolkit
