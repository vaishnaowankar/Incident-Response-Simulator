import type { ScenarioPack } from '../../../domain/types';

const pack: ScenarioPack = {
  id: 'push-fatigue',
  category: 'compromised-account',
  title: 'The 2 a.m. Approval',
  summary: 'A staff member approves a sign-in prompt just to make the notifications stop.',
  difficulty: 'Introductory',
  minutes: 25,
  role: 'On-call IT analyst at Larkfield Logistics (fictional).',
  briefing:
    'Larkfield uses cloud email and single sign-on with push-based multi-factor authentication. You are on call and have authority to disable accounts and revoke sessions.',
  objectives: [
    'Contain an active account takeover without losing the trail.',
    'Decide who needs to know, and when.',
    'Restore access only once the cause is addressed.',
  ],
  stages: [
    {
      id: 'call',
      title: 'The first call',
      inject: {
        time: 'Tue 07:52',
        channel: 'Phone call',
        from: 'Priya Nair, Accounts',
        message:
          'My phone kept buzzing with sign-in prompts around 2 a.m. I was half asleep and tapped approve once so it would stop. Is that a problem?',
      },
      question: 'What do you do first?',
      assesses: ['containment', 'evidence'],
      options: [
        {
          id: 'reset',
          label: 'Reset Priya’s password and tell them to carry on',
          upside: 'Quick, and the attacker can no longer use the old password for new sign-ins.',
          downside:
            'Existing sessions and tokens can stay valid, and any mailbox rules or new MFA devices remain.',
          scores: { containment: 1, evidence: 1 },
        },
        {
          id: 'revoke',
          label: 'Export the sign-in log, revoke all sessions, then reset the password and MFA',
          upside: 'Captures the attacker’s source and timing, and cuts off access including live sessions.',
          downside: 'Priya is locked out until re-enrolment, during a busy morning.',
          scores: { containment: 3, evidence: 3 },
        },
        {
          id: 'watch',
          label: 'Leave the account active and monitor what the attacker does',
          upside: 'You may learn more about the attacker’s intent.',
          downside: 'The attacker can read and send mail while you watch. Harm is very likely to grow.',
          scores: { containment: 0, evidence: 2 },
        },
      ],
      debrief:
        'A password reset alone often leaves tokens alive. A short log export costs minutes and preserves what you will need later.',
      discussion: [
        'Who at your organisation can revoke sessions outside office hours?',
        'How long are sign-in logs kept on your current licence?',
      ],
    },
    {
      id: 'rule',
      title: 'Something in the mailbox',
      inject: {
        time: 'Tue 08:40',
        channel: 'Audit log review',
        from: 'You',
        message:
          'At 02:14 an inbox rule was created that moves any message containing “invoice” or “payment” into the RSS Feeds folder. A new authenticator app was registered at 02:11.',
      },
      question: 'How do you handle the rule and the new authenticator?',
      assesses: ['containment', 'evidence', 'recovery'],
      options: [
        {
          id: 'delete',
          label: 'Delete the rule and the hidden messages straight away',
          upside: 'The mailbox looks normal again.',
          downside: 'Destroys proof of intent and possibly the messages that show who was targeted.',
          scores: { containment: 2, evidence: 0, recovery: 1 },
        },
        {
          id: 'record',
          label: 'Record the rule and device details, disable the rule, remove the device, check other accounts',
          upside: 'Removes persistence while keeping the artefacts, and looks for the same pattern elsewhere.',
          downside: 'Takes longer than a quick clean-up.',
          scores: { containment: 3, evidence: 3, recovery: 3 },
        },
        {
          id: 'device-only',
          label: 'Remove the unknown authenticator and look at the rule later',
          upside: 'Closes the attacker’s easiest way back in.',
          downside: 'Finance mail keeps being hidden, so fraud attempts may go unnoticed.',
          scores: { containment: 1, evidence: 2, recovery: 1 },
        },
      ],
      debrief:
        'Persistence usually comes in pairs: a way back in, and a way to hide. Remove both, after writing down what you saw.',
      discussion: [
        'Which other persistence methods would you check, such as app consents or forwarding?',
        'Who else received 2 a.m. prompts, and how would you find out?',
      ],
    },
    {
      id: 'notify',
      title: 'Outgoing mail',
      inject: {
        time: 'Tue 09:25',
        channel: 'Email trace',
        from: 'Mail platform',
        message:
          'Between 02:20 and 02:45, three messages were sent from Priya’s mailbox to supplier contacts, asking them to use new bank details.',
      },
      question: 'What communication do you start?',
      assesses: ['communication', 'containment'],
      options: [
        {
          id: 'all-staff',
          label: 'Email all staff that Priya’s account was hacked',
          upside: 'Everyone is alerted to be careful.',
          downside: 'Names an individual, spreads unconfirmed detail and still leaves suppliers unwarned.',
          scores: { communication: 1, containment: 0 },
        },
        {
          id: 'finance',
          label: 'Brief Finance and your incident lead, and have Finance phone the three suppliers on known numbers',
          upside: 'Stops payments at the source using a channel the attacker does not control.',
          downside: 'Requires people’s time and an early admission to suppliers.',
          scores: { communication: 3, containment: 3 },
        },
        {
          id: 'ticket',
          label: 'Note it in the ticket and raise it at the weekly security meeting',
          upside: 'No alarm, and the facts are documented.',
          downside: 'A supplier could pay the attacker before anyone acts.',
          scores: { communication: 0, containment: 0 },
        },
      ],
      debrief:
        'Payment fraud is time-critical. Verify by phone using numbers you already hold, never numbers from the suspicious thread.',
      discussion: [
        'At what point would you involve legal, privacy or insurers?',
        'What would you say to a supplier in two sentences?',
      ],
    },
    {
      id: 'restore',
      title: 'Back to work',
      inject: {
        time: 'Tue 13:10',
        channel: 'Chat message',
        from: 'Priya’s manager',
        message: 'Month-end closes tomorrow. I need Priya back in the account this afternoon.',
      },
      question: 'What is your recovery plan?',
      assesses: ['recovery', 'communication'],
      options: [
        {
          id: 'now',
          label: 'Re-enable the account now with a new password',
          upside: 'Month-end is unaffected.',
          downside: 'No checks on remaining persistence, and the same prompt attack would work again tonight.',
          scores: { recovery: 1, communication: 1 },
        },
        {
          id: 'week',
          label: 'Keep the account disabled until a full review finishes next week',
          upside: 'Very little chance of re-entry.',
          downside: 'Heavy business cost, and people may work around you using personal email.',
          scores: { recovery: 1, communication: 2 },
        },
        {
          id: 'verified',
          label: 'Restore after checks pass, enable number matching, monitor for two weeks and tell the manager the plan',
          upside: 'Fast, verified return that fixes the weakness that was exploited.',
          downside: 'Needs follow-up effort and a short delay.',
          scores: { recovery: 3, communication: 3 },
        },
      ],
      debrief:
        'Recovery is not just access. It includes proof the account is clean and a change that stops the same attack.',
      discussion: [
        'What are your exit criteria for closing this incident?',
        'How do you support a user who feels at fault?',
      ],
    },
  ],
};

export default pack;
