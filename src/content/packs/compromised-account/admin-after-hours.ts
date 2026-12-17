import type { ScenarioPack } from '../../../domain/types';

const pack: ScenarioPack = {
  id: 'admin-after-hours',
  category: 'compromised-account',
  title: 'Admin After Hours',
  summary: 'A global administrator account acts while its owner is on a flight.',
  difficulty: 'Advanced',
  minutes: 40,
  role: 'Incident commander at Castlegate Council Services (fictional).',
  briefing:
    'Castlegate provides back-office services to local government. There are two global administrators and one sealed emergency account. Your team has three people tonight.',
  objectives: [
    'Respond when the attacker holds the highest privileges.',
    'Avoid communicating over channels the attacker may read.',
    'Rebuild trust in the identity platform.',
  ],
  stages: [
    {
      id: 'alert',
      title: 'Impossible activity',
      inject: {
        time: 'Sat 22:14',
        channel: 'Identity alert',
        from: 'Sign-in monitoring',
        message:
          'Global admin “D. Okafor” added a new administrator and disabled a sign-in policy. Okafor’s calendar shows they are mid-flight.',
      },
      question: 'What is your immediate action?',
      assesses: ['containment', 'evidence'],
      options: [
        {
          id: 'message',
          label: 'Message Okafor and wait for them to land before touching an admin account',
          upside: 'Avoids locking out a legitimate administrator.',
          downside: 'Hours of unrestricted attacker control.',
          scores: { containment: 0, evidence: 1 },
        },
        {
          id: 'emergency',
          label: 'Use the emergency account to snapshot audit logs, disable both suspect accounts and revoke sessions',
          upside: 'Takes back control with a preserved record of changes so far.',
          downside: 'Using the sealed account needs authorisation and creates follow-up duties.',
          scores: { containment: 3, evidence: 3 },
        },
        {
          id: 'undo',
          label: 'Sign in with your own admin account and reverse the changes one by one',
          upside: 'Restores policy quickly.',
          downside: 'The attacker still has access, sees you, and may lock you out. Traces get muddled.',
          scores: { containment: 1, evidence: 1 },
        },
      ],
      debrief: 'Remove the attacker’s access before undoing their changes, or it becomes a race.',
      discussion: [
        'Who can open your emergency account, and has it been tested?',
        'What would you do if it did not work?',
      ],
    },
    {
      id: 'channel',
      title: 'They may be reading',
      inject: {
        time: 'Sat 22:50',
        channel: 'Audit log',
        from: 'Analyst on your team',
        message:
          'The new admin granted itself access to every mailbox. The team is currently discussing the incident in company chat.',
      },
      question: 'How do you run communications?',
      assesses: ['communication', 'containment'],
      options: [
        {
          id: 'oob',
          label: 'Move to a pre-agreed out-of-band channel, name roles, and set 30-minute updates',
          upside: 'Keeps plans private and gives the response structure.',
          downside: 'Setting it up costs a few minutes and some history is split.',
          scores: { communication: 3, containment: 3 },
        },
        {
          id: 'chat',
          label: 'Stay in company chat so nothing is lost',
          upside: 'Everyone already has it and history is retained.',
          downside: 'The attacker may be able to read your containment plan.',
          scores: { communication: 0, containment: 0 },
        },
        {
          id: 'personal',
          label: 'Ask everyone to use whatever personal apps they like',
          upside: 'Fast and likely outside attacker reach.',
          downside: 'Fragmented messages, no owner and no reliable record.',
          scores: { communication: 1, containment: 2 },
        },
      ],
      debrief: 'Assume the attacker reads whatever their access allows. Agree a fallback channel before you need it.',
      discussion: [
        'What is your out-of-band channel today?',
        'Which external party would you call first: provider, insurer or specialist firm?',
      ],
    },
    {
      id: 'scope',
      title: 'How far did it go?',
      inject: {
        time: 'Sun 03:30',
        channel: 'Investigation update',
        from: 'Analyst on your team',
        message:
          'An application with directory-wide permissions was registered at 22:20. Okafor’s session token appears to have been stolen from an unmanaged home computer.',
      },
      question: 'What do you do with this?',
      assesses: ['containment', 'evidence', 'communication'],
      options: [
        {
          id: 'remove',
          label: 'Delete the application and go to bed',
          upside: 'Removes an obvious backdoor.',
          downside: 'Loses its configuration, misses other footholds and leaves leadership uninformed.',
          scores: { containment: 1, evidence: 0, communication: 0 },
        },
        {
          id: 'inventory',
          label: 'Record and disable it, sweep all privileged changes, and brief leadership with a written timeline',
          upside: 'Finds other persistence and lets leaders make notification calls early.',
          downside: 'Long night, and specialist help may be needed.',
          scores: { containment: 3, evidence: 3, communication: 3 },
        },
        {
          id: 'collect',
          label: 'Image the home computer before doing anything about the application',
          upside: 'Secures the likely point of theft.',
          downside: 'A live backdoor stays active while you collect, and consent is needed for a personal device.',
          scores: { containment: 1, evidence: 2, communication: 1 },
        },
      ],
      debrief: 'With admin compromise, review every privileged change in the window rather than chasing one object.',
      discussion: [
        'How would you handle evidence on an employee’s personal computer?',
        'Should admin work ever be done from unmanaged devices?',
      ],
    },
    {
      id: 'trust',
      title: 'Rebuilding trust',
      inject: {
        time: 'Mon 08:00',
        channel: 'Email from a client council',
        from: 'Client security officer',
        message: 'We heard you had an incident. Is our data safe, and can we trust your platform today?',
      },
      question: 'How do you answer and recover?',
      assesses: ['recovery', 'communication'],
      options: [
        {
          id: 'safe',
          label: 'Confirm everything is safe and resume normal service',
          upside: 'Protects the relationship in the short term.',
          downside: 'Unsupported assurance that can badly damage trust later.',
          scores: { recovery: 0, communication: 0 },
        },
        {
          id: 'staged',
          label: 'Share confirmed facts and next update, then restore in stages with verification and tighter admin controls',
          upside: 'Honest, measured recovery with separate hardened admin accounts.',
          downside: 'Some services return more slowly.',
          scores: { recovery: 3, communication: 3 },
        },
        {
          id: 'silent',
          label: 'Rebuild quietly and reply only when the investigation closes',
          upside: 'Avoids saying anything that changes.',
          downside: 'Clients cannot manage their own risk, and contracts may require notice.',
          scores: { recovery: 2, communication: 0 },
        },
      ],
      debrief: 'Trust comes back through verified steps and honest updates, not blanket reassurance.',
      discussion: [
        'What do your contracts say about notification timing?',
        'How long would you keep heightened monitoring?',
      ],
    },
  ],
};

export default pack;
