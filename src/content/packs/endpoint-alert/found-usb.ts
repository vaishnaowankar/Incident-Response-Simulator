import type { ScenarioPack } from '../../../domain/types';

const pack: ScenarioPack = {
  id: 'found-usb',
  category: 'endpoint-alert',
  title: 'The Car Park USB',
  summary: 'A found USB stick is plugged into a reception computer.',
  difficulty: 'Introductory',
  minutes: 20,
  role: 'Sole IT support person at Elm Park Dental (fictional).',
  briefing:
    'Elm Park is a small practice with four computers, a shared patient system and an outsourced IT provider on call.',
  objectives: [
    'Respond well with limited tools and staff.',
    'Know when to call for help.',
    'Turn a mistake into a safer habit.',
  ],
  stages: [
    {
      id: 'plug',
      title: 'The warning',
      inject: {
        time: 'Mon 08:35',
        channel: 'Antivirus pop-up',
        from: 'Reception computer',
        message:
          'A threat was blocked from a removable drive. The receptionist says they plugged it in to find its owner.',
      },
      question: 'What do you do first?',
      assesses: ['containment', 'evidence'],
      options: [
        {
          id: 'unplug',
          label: 'Disconnect the computer’s network, leave it on, set the stick aside and photograph the warning',
          upside: 'Limits spread and keeps both the computer state and the stick.',
          downside: 'Reception cannot use that computer.',
          scores: { containment: 3, evidence: 3 },
        },
        {
          id: 'format',
          label: 'Format the USB stick so nobody else can be infected',
          upside: 'The stick is no longer dangerous.',
          downside: 'Destroys the sample and does nothing for the computer.',
          scores: { containment: 1, evidence: 0 },
        },
        {
          id: 'trust',
          label: 'Dismiss the pop-up because the threat was blocked',
          upside: 'No disruption.',
          downside: 'Other files on the stick may not have been detected.',
          scores: { containment: 0, evidence: 0 },
        },
      ],
      debrief: '“Blocked” means one thing was caught. It does not prove nothing else ran.',
      discussion: [
        'Would staff know how to disconnect a computer from the network?',
        'What should happen to a found USB device?',
      ],
    },
    {
      id: 'help',
      title: 'Getting help',
      inject: {
        time: 'Mon 09:00',
        channel: 'Your own check',
        from: 'You',
        message:
          'There is an unfamiliar item in the computer’s start-up programs, created at 08:33. You are not sure what it is.',
      },
      question: 'What is your next step?',
      assesses: ['communication', 'evidence'],
      options: [
        {
          id: 'search',
          label: 'Search online and remove anything that looks odd',
          upside: 'Free and immediate.',
          downside: 'You may remove evidence or miss the real problem.',
          scores: { communication: 0, evidence: 0 },
        },
        {
          id: 'provider',
          label: 'Call the IT provider with times and screenshots, and tell the practice manager',
          upside: 'Expert help with good facts, and leadership is aware.',
          downside: 'There may be a charge and a wait.',
          scores: { communication: 3, evidence: 3 },
        },
        {
          id: 'manager',
          label: 'Tell the practice manager it is probably nothing',
          upside: 'Keeps the morning calm.',
          downside: 'Sets a false expectation and delays expert help.',
          scores: { communication: 0, evidence: 1 },
        },
      ],
      debrief: 'Knowing your limit and escalating with clear facts is a skill.',
      discussion: [
        'What details would the provider need first?',
        'What is their response time in your contract?',
      ],
    },
    {
      id: 'patients',
      title: 'Patient records',
      inject: {
        time: 'Mon 10:30',
        channel: 'Phone call',
        from: 'IT provider',
        message:
          'That start-up item is a remote access program. Reception was signed in to the patient system at the time.',
      },
      question: 'How do you contain the wider risk?',
      assesses: ['containment', 'communication'],
      options: [
        {
          id: 'account',
          label: 'Reset reception passwords, check patient system access logs and inform the data protection lead',
          upside: 'Addresses account misuse and starts a proper privacy assessment.',
          downside: 'Some disruption at the front desk.',
          scores: { containment: 3, communication: 3 },
        },
        {
          id: 'remove',
          label: 'Have the provider remove the program and consider it done',
          upside: 'Quick fix.',
          downside: 'Ignores what an attacker may already have seen.',
          scores: { containment: 1, communication: 0 },
        },
        {
          id: 'patients',
          label: 'Immediately message all patients that records were stolen',
          upside: 'Very open.',
          downside: 'Not established as true, and likely to cause distress.',
          scores: { containment: 0, communication: 0 },
        },
      ],
      debrief: 'Investigate exposure before announcing it, but involve the privacy lead from the start.',
      discussion: [
        'Does your patient system record who viewed what?',
        'Who decides whether patients are told?',
      ],
    },
    {
      id: 'habit',
      title: 'The receptionist is upset',
      inject: {
        time: 'Tue 08:15',
        channel: 'Conversation',
        from: 'Receptionist',
        message: 'I was only trying to return it. Am I in trouble?',
      },
      question: 'How do you finish the incident?',
      assesses: ['recovery', 'communication'],
      options: [
        {
          id: 'blame',
          label: 'Issue a formal warning',
          upside: 'Signals that the rule matters.',
          downside: 'People will hide the next mistake.',
          scores: { recovery: 0, communication: 0 },
        },
        {
          id: 'learn',
          label: 'Thank them for reporting, rebuild the computer, block unknown USB storage and brief the team',
          upside: 'Clean machine, a technical control and a team willing to speak up.',
          downside: 'Takes time and may need exceptions for some equipment.',
          scores: { recovery: 3, communication: 3 },
        },
        {
          id: 'rebuild',
          label: 'Rebuild the computer and say nothing more',
          upside: 'The machine is clean.',
          downside: 'The same thing can happen next week.',
          scores: { recovery: 2, communication: 1 },
        },
      ],
      debrief: 'Controls reduce reliance on perfect behaviour, and kindness keeps reports coming.',
      discussion: [
        'How do you praise a report that followed a mistake?',
        'Which control costs least here?',
      ],
    },
  ],
};

export default pack;
