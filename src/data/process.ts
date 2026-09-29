// Stage names describe how a design-and-build job runs. Bracketed text is for
// Abhinav to replace with his real durations and deliverables before launch.
export const stages = [
  {
    id: 'site-visit',
    title: 'Site visit and brief',
    short: 'We measure the site and write down what it has to do.',
    body: 'We walk the site with you, measure it, and write down what the space has to do and who it is for.',
    receive: '[What you receive, e.g. measured plan and written brief]',
    detail: '[Typical duration]',
  },
  {
    id: 'design',
    title: 'Design',
    short: 'Layouts, elevations and 3D views that you sign off.',
    body: 'Layouts, elevations and 3D views. We revise them with you, and you sign the final set before anything is cut.',
    receive: '[Drawings and views you receive] · [Revision rounds included]',
    detail: '[Typical duration]',
  },
  {
    id: 'materials',
    title: 'Material sign-off',
    short: 'Every board, stone and fitting shown to you and recorded by grade.',
    body: 'Every board, laminate, stone and fitting is shown to you and recorded by grade before it is ordered.',
    receive: '[Whether you get a written material schedule, and what it lists]',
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
    receive: '[Warranty or after-care terms] · [What happens after handover]',
    detail: '[How long snagging takes]',
  },
] as const;
