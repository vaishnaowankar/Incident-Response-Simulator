import type { ScenarioPack } from '../../../domain/types';

const pack: ScenarioPack = {
  id: 'changed-invoice',
  category: 'compromised-account',
  title: 'The Changed Invoice',
  summary: 'A supplier says they were told to use new bank details, apparently by you.',
  difficulty: 'Intermediate',
  minutes: 30,
  role: 'Security lead at Harbourline Interiors (fictional).',
  briefing:
    'Harbourline is a 60-person fit-out company. Email is cloud hosted, there is one part-time finance controller, and you coordinate security incidents.',
  objectives: [
    'Work out whose mailbox is compromised before acting on assumptions.',
    'Protect funds and preserve the message trail.',
    'Handle external notification responsibly.',
  ],
  stages: [
    {
      id: 'report',
      title: 'A supplier calls',
      inject: {
        time: 'Mon 10:05',
        channel: 'Phone call',
        from: 'Oakridge Timber (supplier)',
        message:
          'We got an email from your controller with new account details for refunds. It quoted a real order number. Can you confirm before we change anything?',
      },
      question: 'What is your first move?',
      assesses: ['communication', 'evidence'],
      options: [
        {
          id: 'deny',
          label: 'Say it is definitely spam and ask them to delete it',
          upside: 'Stops this particular change.',
          downside: 'Loses the headers you need, and assumes the cause without checking.',
          scores: { communication: 1, evidence: 0 },
        },
        {
          id: 'hold',
          label: 'Ask them to hold changes and send the message as an attachment, and note the call',
          upside: 'Freezes the risk and gets full headers for analysis.',
          downside: 'You cannot give them an answer yet.',
          scores: { communication: 3, evidence: 3 },
        },
        {
          id: 'forward',
          label: 'Ask them to forward it and say you will look this week',
          upside: 'Low effort for both sides.',
          downside: 'Inline forwarding drops headers, and they may act before you reply.',
          scores: { communication: 1, evidence: 1 },
        },
      ],
      debrief: 'Asking for the original as an attachment preserves headers that show where it really came from.',
      discussion: [
        'Would your reception or finance staff know what to ask a caller?',
        'How would you prove the caller is who they say they are?',
      ],
    },
    {
      id: 'source',
      title: 'Reading the headers',
      inject: {
        time: 'Mon 10:50',
        channel: 'Header analysis',
        from: 'You',
        message:
          'The message was sent from your controller’s real mailbox. Sign-ins show a successful session from an unfamiliar country over the last six days.',
      },
      question: 'How do you contain it?',
      assesses: ['containment', 'evidence'],
      options: [
        {
          id: 'full',
          label: 'Preserve audit and message logs, revoke sessions, reset credentials and MFA, remove rules and app consents',
          upside: 'Removes all known footholds with a record of what existed.',
          downside: 'The controller loses access for part of the day.',
          scores: { containment: 3, evidence: 3 },
        },
        {
          id: 'block',
          label: 'Block the foreign country at sign-in',
          upside: 'Fast and non-disruptive.',
          downside: 'The attacker can change location, and live sessions or app consents persist.',
          scores: { containment: 1, evidence: 1 },
        },
        {
          id: 'purge',
          label: 'Delete the account and create a new one',
          upside: 'The attacker certainly cannot use that account again.',
          downside: 'Destroys the mailbox evidence and disrupts finance badly.',
          scores: { containment: 2, evidence: 0 },
        },
      ],
      debrief: 'Contain every route the attacker has, not only the one you noticed. Deleting accounts deletes history.',
      discussion: [
        'Six days of access: what could have been read or downloaded?',
        'Can your logs show which messages were opened?',
      ],
    },
    {
      id: 'money',
      title: 'A payment has left',
      inject: {
        time: 'Mon 11:30',
        channel: 'Chat message',
        from: 'Finance controller',
        message:
          'On Friday I paid £18,400 to “Oakridge” using new details from an email. I thought it was legitimate.',
      },
      question: 'What happens now?',
      assesses: ['communication', 'recovery'],
      options: [
        {
          id: 'internal',
          label: 'Investigate internally until you are sure it was fraud',
          upside: 'Avoids reporting something that turns out to be an error.',
          downside: 'The chance of recalling funds drops with every hour.',
          scores: { communication: 0, recovery: 0 },
        },
        {
          id: 'bank',
          label: 'Call the bank’s fraud line now, brief a director, and report to the relevant fraud authority',
          upside: 'Best chance of freezing funds, and leadership owns the decisions.',
          downside: 'Uncomfortable escalation before all facts are known.',
          scores: { communication: 3, recovery: 3 },
        },
        {
          id: 'reply',
          label: 'Reply to the fraudulent thread demanding the money back',
          upside: 'Feels like direct action.',
          downside: 'Tips off the attacker and achieves no recovery.',
          scores: { communication: 0, recovery: 0 },
        },
      ],
      debrief: 'Banks can sometimes recall or freeze funds, but speed matters far more than certainty.',
      discussion: [
        'Is the bank fraud number somewhere you can find in one minute?',
        'How would you keep this a no-blame conversation?',
      ],
    },
    {
      id: 'harden',
      title: 'Closing the loop',
      inject: {
        time: 'Wed 09:00',
        channel: 'Meeting',
        from: 'Managing director',
        message: 'I need to know this will not happen again, and whether we have to tell anyone else.',
      },
      question: 'What do you propose?',
      assesses: ['recovery', 'communication', 'containment'],
      options: [
        {
          id: 'training',
          label: 'Require security awareness training for the controller',
          upside: 'Easy to arrange and improves one person’s judgement.',
          downside: 'Blames an individual and changes no technical or process control.',
          scores: { recovery: 1, communication: 1, containment: 1 },
        },
        {
          id: 'controls',
          label: 'Add call-back checks for bank changes, stronger MFA, and assess notification duties with advice',
          upside: 'Fixes process and sign-in weaknesses, and addresses data exposure properly.',
          downside: 'Adds friction to payments and may involve legal cost.',
          scores: { recovery: 3, communication: 3, containment: 3 },
        },
        {
          id: 'quiet',
          label: 'Change passwords company-wide and keep the matter confidential',
          upside: 'Limits reputational noise.',
          downside: 'Does not address payment fraud and may breach notification obligations.',
          scores: { recovery: 1, communication: 0, containment: 2 },
        },
      ],
      debrief: 'A mailbox held by an attacker is a possible data exposure, not only a payment problem.',
      discussion: [
        'Which personal data sat in that mailbox?',
        'Which payment step would have stopped this regardless of email security?',
      ],
    },
  ],
};

export default pack;
