import type { ScenarioPack } from '../../../domain/types';

const pack: ScenarioPack = {
  id: 'left-on-train',
  category: 'lost-laptop',
  title: 'Left on the 18:42',
  summary: 'A consultant realises their laptop bag is still on the train.',
  difficulty: 'Introductory',
  minutes: 20,
  role: 'IT service desk lead at Bellweather Advisory (fictional).',
  briefing:
    'Bellweather laptops are enrolled in device management with disk encryption as standard. You can lock or wipe devices remotely.',
  objectives: [
    'Verify protections instead of assuming them.',
    'Choose between locking and wiping.',
    'Close the incident with a clear record.',
  ],
  stages: [
    {
      id: 'report',
      title: 'The report',
      inject: {
        time: 'Wed 19:15',
        channel: 'Phone call',
        from: 'Sam Reyes, consultant',
        message:
          'I got off the train and left my bag behind. Laptop, charger and a notebook. It was asleep, not shut down.',
      },
      question: 'What do you do first?',
      assesses: ['containment', 'evidence'],
      options: [
        {
          id: 'morning',
          label: 'Log a ticket for the morning team',
          upside: 'Handled in working hours with full staff.',
          downside: 'The device stays unlocked-capable and signed in overnight.',
          scores: { containment: 0, evidence: 1 },
        },
        {
          id: 'lock',
          label: 'Record the facts, check encryption and last check-in, send a remote lock and revoke Sam’s sessions',
          upside: 'Protects data and accounts while keeping the option to wipe or recover.',
          downside: 'Sam cannot work from other devices until signing in again.',
          scores: { containment: 3, evidence: 3 },
        },
        {
          id: 'wipe',
          label: 'Send a remote wipe immediately',
          upside: 'Strong protection for data on the device.',
          downside:
            'You lose location and device state, and anything not synced, before knowing whether it is needed.',
          scores: { containment: 2, evidence: 0 },
        },
      ],
      debrief: 'Lock is reversible; wipe is not. A sleeping laptop is more exposed than a powered-off one.',
      discussion: [
        'Can your desk confirm encryption status in under five minutes?',
        'What information should the first report capture?',
      ],
    },
    {
      id: 'notebook',
      title: 'More than a laptop',
      inject: {
        time: 'Wed 19:40',
        channel: 'Follow-up call',
        from: 'Sam Reyes',
        message:
          'The notebook has client meeting notes, and I think I wrote my laptop PIN on the inside cover.',
      },
      question: 'How does this change your response?',
      assesses: ['containment', 'communication'],
      options: [
        {
          id: 'same',
          label: 'No change: the disk is encrypted',
          upside: 'Avoids overreacting.',
          downside: 'Encryption offers little if the unlock PIN travels with the device.',
          scores: { containment: 0, communication: 1 },
        },
        {
          id: 'escalate',
          label: 'Raise severity, queue a wipe, and tell the privacy lead and the client’s account owner',
          upside: 'Matches protection to the real exposure and informs those who owe the client an answer.',
          downside: 'Unsynced work may be lost and the conversation is awkward.',
          scores: { containment: 3, communication: 3 },
        },
        {
          id: 'scold',
          label: 'Escalate to Sam’s manager about the policy breach',
          upside: 'The policy issue is on record.',
          downside: 'Does nothing for the data and discourages honest reporting next time.',
          scores: { containment: 0, communication: 1 },
        },
      ],
      debrief: 'New facts change severity. Honest detail like this is only offered when reporting feels safe.',
      discussion: [
        'What client notes could be in that notebook?',
        'How do you encourage people to report the embarrassing parts?',
      ],
    },
    {
      id: 'lost-property',
      title: 'A possible find',
      inject: {
        time: 'Thu 09:05',
        channel: 'Email',
        from: 'Rail lost property',
        message: 'A black laptop bag matching your description was handed in at the terminus overnight.',
      },
      question: 'What do you do?',
      assesses: ['evidence', 'recovery'],
      options: [
        {
          id: 'reuse',
          label: 'Have Sam collect it and carry on using it',
          upside: 'No replacement cost or lost time.',
          downside: 'You cannot know whether anyone accessed or altered it overnight.',
          scores: { evidence: 0, recovery: 1 },
        },
        {
          id: 'inspect',
          label: 'Collect it with proof of custody, review logs for activity, then rebuild before reissue',
          upside: 'Answers whether data was accessed and returns a trusted device.',
          downside: 'Sam needs a loan machine for a day or two.',
          scores: { evidence: 3, recovery: 3 },
        },
        {
          id: 'destroy',
          label: 'Tell lost property to dispose of it and buy a new one',
          upside: 'No risk from a tampered device.',
          downside: 'Loses the device, notebook and any evidence, and hands data to a third party to destroy.',
          scores: { evidence: 0, recovery: 1 },
        },
      ],
      debrief: 'A found device is not automatically a clean device. Custody and checks settle the question.',
      discussion: [
        'What would show someone tried to sign in?',
        'Is the notebook complete, and how would you know?',
      ],
    },
    {
      id: 'close',
      title: 'Closing the record',
      inject: {
        time: 'Fri 15:00',
        channel: 'Chat message',
        from: 'Privacy lead',
        message: 'No sign of access. What goes in the incident record, and what changes?',
      },
      question: 'How do you close it?',
      assesses: ['communication', 'recovery'],
      options: [
        {
          id: 'full',
          label: 'Record timeline, evidence and risk assessment, tell the client owner the outcome, and fix PIN handling',
          upside: 'Defensible closure and a real improvement.',
          downside: 'Takes an hour or two of writing.',
          scores: { communication: 3, recovery: 3 },
        },
        {
          id: 'found',
          label: 'Mark the ticket “found, no action”',
          upside: 'Fast closure.',
          downside: 'No basis for the no-breach decision if challenged, and nothing improves.',
          scores: { communication: 0, recovery: 1 },
        },
        {
          id: 'ban',
          label: 'Ban staff from taking laptops on public transport',
          upside: 'Looks decisive.',
          downside: 'Unworkable rule that people will quietly ignore.',
          scores: { communication: 1, recovery: 0 },
        },
      ],
      debrief: 'Record why you concluded there was no breach, not only that you did.',
      discussion: [
        'Who signs off that no notification is required?',
        'Which change would most reduce impact next time?',
      ],
    },
  ],
};

export default pack;
