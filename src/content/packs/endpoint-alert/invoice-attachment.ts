import type { ScenarioPack } from '../../../domain/types';

const pack: ScenarioPack = {
  id: 'invoice-attachment',
  category: 'endpoint-alert',
  title: 'The Attachment That Ran',
  summary: 'A document spawns a command shell on a workstation in Sales.',
  difficulty: 'Introductory',
  minutes: 25,
  role: 'Security analyst at Northwold Retail (fictional).',
  briefing:
    'Northwold has endpoint detection on company devices that can isolate a machine from the network while keeping the management connection.',
  objectives: [
    'Isolate without destroying volatile evidence.',
    'Scope beyond the first machine.',
    'Return the user to a clean device.',
  ],
  stages: [
    {
      id: 'alert',
      title: 'High severity alert',
      inject: {
        time: 'Thu 11:02',
        channel: 'Endpoint alert',
        from: 'Detection platform',
        message:
          'WINWORD.EXE launched PowerShell with an encoded command on SALES-LT-07. An outbound connection to an unfamiliar host followed.',
      },
      question: 'What do you do?',
      assesses: ['containment', 'evidence'],
      options: [
        {
          id: 'off',
          label: 'Ask the user to hold the power button until it turns off',
          upside: 'Malicious processes stop at once.',
          downside: 'Memory contents and live connections are lost.',
          scores: { containment: 2, evidence: 0 },
        },
        {
          id: 'isolate',
          label: 'Network-isolate the device with the endpoint tool and leave it running',
          upside: 'Cuts attacker communication while preserving memory and process state.',
          downside: 'The user cannot work, and isolation depends on the agent functioning.',
          scores: { containment: 3, evidence: 3 },
        },
        {
          id: 'scan',
          label: 'Start a full antivirus scan and see what it finds',
          upside: 'No disruption to the user.',
          downside: 'The connection stays open, and the scan may quarantine or alter files.',
          scores: { containment: 0, evidence: 1 },
        },
      ],
      debrief: 'Isolation usually beats power-off: it stops the spread and keeps the evidence.',
      discussion: [
        'Can your tooling isolate a device? Who is allowed to press that button?',
        'What would you do for a machine without an agent?',
      ],
    },
    {
      id: 'spread',
      title: 'Who else got it?',
      inject: {
        time: 'Thu 11:35',
        channel: 'Chat message',
        from: 'User of SALES-LT-07',
        message: 'I opened an “overdue invoice” attachment. I think the whole sales team got the same email.',
      },
      question: 'What is your next step?',
      assesses: ['containment', 'communication', 'evidence'],
      options: [
        {
          id: 'hunt',
          label: 'Keep a sample, search and quarantine the email everywhere, block the host and tell Sales plainly',
          upside: 'Finds other victims, stops new ones and asks for reports.',
          downside: 'Takes coordination across mail and endpoint tools.',
          scores: { containment: 3, communication: 3, evidence: 3 },
        },
        {
          id: 'delete',
          label: 'Tell Sales to delete the email',
          upside: 'Quick message that may stop some openings.',
          downside: 'Destroys copies and does not reveal who already opened it.',
          scores: { containment: 1, communication: 1, evidence: 0 },
        },
        {
          id: 'one',
          label: 'Focus only on the one alerting machine',
          upside: 'Deep work on the confirmed case.',
          downside: 'Other infections may be running without an alert.',
          scores: { containment: 0, communication: 0, evidence: 2 },
        },
      ],
      debrief: 'One alert is rarely the whole incident. Search for the same delivery and behaviour.',
      discussion: [
        'How would you find who opened the attachment?',
        'What message helps people report without fear?',
      ],
    },
    {
      id: 'creds',
      title: 'Credential access',
      inject: {
        time: 'Thu 13:10',
        channel: 'Memory analysis',
        from: 'Senior analyst',
        message: 'The script tried to read saved browser passwords. The user keeps their CRM login in the browser.',
      },
      question: 'What do you add to the response?',
      assesses: ['containment', 'communication'],
      options: [
        {
          id: 'local',
          label: 'Nothing, because the machine is isolated',
          upside: 'No extra work.',
          downside: 'Stolen passwords work from anywhere.',
          scores: { containment: 0, communication: 0 },
        },
        {
          id: 'reset',
          label: 'Revoke sessions, reset exposed passwords from a clean device, and inform the CRM owner',
          upside: 'Closes the path the isolation does not cover.',
          downside: 'The user loses access to several services for a while.',
          scores: { containment: 3, communication: 3 },
        },
        {
          id: 'later',
          label: 'Reset passwords when the laptop is returned',
          upside: 'One visit handles everything.',
          downside: 'Leaves days for stolen credentials to be used.',
          scores: { containment: 1, communication: 1 },
        },
      ],
      debrief: 'Containing the device does not contain what already left it.',
      discussion: [
        'Which saved credentials would matter most in your environment?',
        'How would you spot use of a stolen session?',
      ],
    },
    {
      id: 'return',
      title: 'Returning the device',
      inject: {
        time: 'Fri 09:00',
        channel: 'Phone call',
        from: 'Sales manager',
        message: 'The scan is clean now. Can my team member have the laptop back?',
      },
      question: 'What is your answer?',
      assesses: ['recovery', 'evidence'],
      options: [
        {
          id: 'clean',
          label: 'Yes, release it because the scan is clean',
          upside: 'Productivity restored immediately.',
          downside: 'A clean scan can miss persistence.',
          scores: { recovery: 0, evidence: 1 },
        },
        {
          id: 'rebuild',
          label: 'Capture what you need, rebuild from a trusted image, then monitor',
          upside: 'A known-good device with evidence retained.',
          downside: 'Takes most of a day.',
          scores: { recovery: 3, evidence: 3 },
        },
        {
          id: 'reimage',
          label: 'Rebuild straight away without keeping anything',
          upside: 'Fast and clean.',
          downside: 'Loses the chance to answer later questions about what ran.',
          scores: { recovery: 2, evidence: 0 },
        },
      ],
      debrief: 'Rebuild from trusted media when code has executed, after taking what you need.',
      discussion: [
        'What would you monitor, and for how long?',
        'What control would have blocked the macro?',
      ],
    },
  ],
};

export default pack;
