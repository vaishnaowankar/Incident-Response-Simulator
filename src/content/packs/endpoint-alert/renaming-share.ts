import type { ScenarioPack } from '../../../domain/types';

const pack: ScenarioPack = {
  id: 'renaming-share',
  category: 'endpoint-alert',
  title: 'Files Changing Names',
  summary: 'A shared drive fills with strange file extensions while one device raises alerts.',
  difficulty: 'Advanced',
  minutes: 40,
  role: 'Incident commander at Aldbrook Manufacturing (fictional).',
  briefing:
    'Aldbrook runs a factory with office IT and production systems on connected networks. Backups run nightly to a server in the same building, with a weekly offline copy.',
  objectives: [
    'Stop fast-moving encryption.',
    'Escalate early and run a structured response.',
    'Recover from backups you can trust.',
  ],
  stages: [
    {
      id: 'spread',
      title: 'It is happening now',
      inject: {
        time: 'Fri 15:48',
        channel: 'Endpoint alert and help desk call',
        from: 'Design office',
        message:
          'Files on the shared drive are being renamed to “.locked”. An alert shows mass file modification from DESIGN-WS-03.',
      },
      question: 'What is your first action?',
      assesses: ['containment', 'evidence'],
      options: [
        {
          id: 'isolate',
          label: 'Isolate the workstation, take the share offline, and keep affected machines powered',
          upside: 'Stops encryption spread while keeping memory that may matter for recovery.',
          downside: 'The design team loses the share immediately.',
          scores: { containment: 3, evidence: 3 },
        },
        {
          id: 'shutdown',
          label: 'Shut down every server and computer in the building',
          upside: 'Encryption stops everywhere.',
          downside: 'Halts production, destroys volatile evidence and complicates restart.',
          scores: { containment: 2, evidence: 0 },
        },
        {
          id: 'investigate',
          label: 'Identify the malware family before interrupting anything',
          upside: 'A better informed response.',
          downside: 'Files are being lost every second.',
          scores: { containment: 0, evidence: 2 },
        },
      ],
      debrief: 'Act on behaviour. You do not need the malware’s name to stop it.',
      discussion: [
        'Who can take a file share offline at 4 p.m. on a Friday?',
        'Which systems are on the same network as production?',
      ],
    },
    {
      id: 'escalate',
      title: 'A ransom note',
      inject: {
        time: 'Fri 16:20',
        channel: 'Text file on the share',
        from: 'Unknown actor',
        message:
          'A note claims data was copied before encryption and demands payment within 72 hours.',
      },
      question: 'How do you organise the response?',
      assesses: ['communication', 'containment'],
      options: [
        {
          id: 'it',
          label: 'Keep it inside IT until you know more',
          upside: 'No premature alarm.',
          downside: 'Leadership, legal and insurer deadlines are missed and IT decides alone.',
          scores: { communication: 0, containment: 1 },
        },
        {
          id: 'team',
          label: 'Invoke the incident plan, separate office and production networks, and engage leadership and insurer',
          upside: 'Shared decisions, outside help and protection for production.',
          downside: 'Production may slow while networks are separated.',
          scores: { communication: 3, containment: 3 },
        },
        {
          id: 'contact',
          label: 'Contact the attacker to ask for proof and more time',
          upside: 'May reveal what was taken.',
          downside: 'Uncoordinated contact can worsen the position and has legal implications.',
          scores: { communication: 0, containment: 0 },
        },
      ],
      debrief: 'Any contact or payment question belongs to leadership with legal and specialist advice.',
      discussion: [
        'Where is your incident plan if the file server is encrypted?',
        'What must the insurer be told before you take action?',
      ],
    },
    {
      id: 'backups',
      title: 'The backups',
      inject: {
        time: 'Sat 09:15',
        channel: 'Investigation update',
        from: 'Specialist responder',
        message:
          'The attacker had a domain administrator account for at least nine days. The on-site backup server was accessed. The offline copy is six days old.',
      },
      question: 'What is your recovery approach?',
      assesses: ['recovery', 'evidence'],
      options: [
        {
          id: 'restore',
          label: 'Restore from last night’s on-site backup into the existing environment',
          upside: 'Least data lost and fastest return.',
          downside: 'May restore the attacker’s tools into a network they still control.',
          scores: { recovery: 0, evidence: 0 },
        },
        {
          id: 'clean',
          label: 'Preserve images, rebuild identity and servers cleanly, restore offline data and check it first',
          upside: 'A trustworthy environment with evidence retained.',
          downside: 'Slower, and several days of work must be re-entered.',
          scores: { recovery: 3, evidence: 3 },
        },
        {
          id: 'pay',
          label: 'Recommend paying to get a decryption tool',
          upside: 'Might recover recent files.',
          downside: 'No guarantee, legal risk, and the attacker’s access remains.',
          scores: { recovery: 0, evidence: 1 },
        },
      ],
      debrief: 'With nine days of admin access, anything online may be tampered with, backups included.',
      discussion: [
        'When was your last full restore test?',
        'Which system must come back first, and why?',
      ],
    },
    {
      id: 'people',
      title: 'Monday morning',
      inject: {
        time: 'Mon 07:00',
        channel: 'Phone call',
        from: 'Managing director',
        message:
          'Staff are arriving, customers are asking about orders and a local reporter has emailed. What do we say?',
      },
      question: 'What do you advise?',
      assesses: ['communication', 'recovery'],
      options: [
        {
          id: 'nothing',
          label: 'Say nothing to anyone until systems are restored',
          upside: 'No risk of saying the wrong thing.',
          downside: 'Rumours fill the gap and people may plug infected devices back in.',
          scores: { communication: 0, recovery: 1 },
        },
        {
          id: 'brief',
          label: 'Give staff clear instructions, give customers factual delay notices, and route media to one spokesperson',
          upside: 'Consistent messages and safer behaviour during recovery.',
          downside: 'Needs preparation and regular updates.',
          scores: { communication: 3, recovery: 3 },
        },
        {
          id: 'deny',
          label: 'Tell customers it is a routine IT upgrade',
          upside: 'Avoids immediate concern.',
          downside: 'Untrue, and likely to come out.',
          scores: { communication: 0, recovery: 0 },
        },
      ],
      debrief: 'Different audiences need different detail, but every message must be true.',
      discussion: [
        'How do you reach staff if email is down?',
        'Who is the named spokesperson?',
      ],
    },
  ],
};

export default pack;
