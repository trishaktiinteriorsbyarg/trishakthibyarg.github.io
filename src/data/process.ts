// Stage names describe how a design-and-build job runs. Bracketed text is for
// Abhinav to replace with his real durations and deliverables before launch.
export const stages = [
  {
    id: 'site-visit',
    title: 'Site visit and brief',
    short: 'We measure the site and write down what it has to do.',
    body: 'We walk the site with you, measure it, and write down what the space has to do and who it is for.',
    receive: 'Detailed measurements, then an itemised costing',
    detail: '[Typical duration]',
  },
  {
    id: 'design',
    title: 'Design',
    short: 'Layouts, elevations and 3D views that you sign off.',
    body: 'Layouts, elevations and 3D views. We revise them with you, and you sign the final set before anything is cut.',
    receive: 'Layouts, elevations and 3D views before work starts · [Revision rounds included]',
    detail: '[Typical duration]',
  },
  {
    id: 'materials',
    title: 'Material sign-off',
    short: 'Every board, stone and fitting shown to you and recorded by grade.',
    body: 'Every board, laminate, stone and fitting is shown to you and recorded by grade before it is ordered.',
    receive: 'The materials in writing, and an invitation to inspect and approve them before work starts',
    detail: '[When the materials are agreed]',
  },
  {
    id: 'execution',
    title: 'Execution',
    short: 'We run the build from the signed drawings.',
    body: 'We run the build from the drawings: carpentry, finishes, stone, lighting and the craft work.',
    receive: '[How often you get updates] · [Who your site contact is]',
    detail: '[Typical duration]',
  },
  {
    id: 'handover',
    title: 'Handover',
    short: 'A walkthrough against the drawings, then the keys.',
    body: 'A final walkthrough against the drawings, snags closed, then the keys. [If the family has a griha pravesam date, how we plan handover around it]',
    receive: 'One year of support, with a response within 48 hours',
    detail: '[How long snagging takes]',
  },
] as const;
