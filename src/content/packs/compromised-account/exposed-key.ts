import type { ScenarioPack } from '../../../domain/types';

const pack: ScenarioPack = {
  id: 'exposed-key',
  category: 'compromised-account',
  title: 'Key in the Repository',
  summary: 'A service account key appears in a public code repository.',
  difficulty: 'Intermediate',
  minutes: 30,
  role: 'Platform engineer on duty at Meridian Health Apps (fictional).',
  briefing:
    'Meridian runs a patient booking service in the cloud. A service account is shared by the booking API and a nightly export job.',
  objectives: [
    'Treat non-human accounts as accounts that can be taken over.',
    'Balance revocation against service availability.',
    'Establish whether data was accessed.',
  ],
  stages: [
    {
      id: 'finding',
      title: 'An outside email',
      inject: {
        time: 'Thu 16:20',
        channel: 'Email to security inbox',
        from: 'Independent researcher',
        message:
          'A key for your cloud project is visible in a public repository owned by one of your former contractors. It has been there for 11 days.',
      },
      question: 'What do you do first?',
      assesses: ['containment', 'communication'],
      options: [
        {
          id: 'takedown',
          label: 'Ask the contractor to delete the repository',
          upside: 'Removes the public copy.',
          downside: 'The key still works and may already be copied.',
          scores: { containment: 0, communication: 1 },
        },
        {
          id: 'rotate',
          label: 'Verify the key identifier, alert the service owner, and issue a new key ready to swap now',
          upside: 'Moves to revocation quickly with the owner aware of the impact.',
          downside: 'A short window remains while the new key is deployed.',
          scores: { containment: 3, communication: 3 },
        },
        {
          id: 'kill',
          label: 'Disable the service account immediately without telling anyone',
          upside: 'The exposed key stops working at once.',
          downside: 'Booking goes down unexpectedly and responders do not know why.',
          scores: { containment: 3, communication: 0 },
        },
      ],
      debrief: 'Removing a leaked secret from view does not make it safe. Only revocation does.',
      discussion: [
        'Would you accept an outage to revoke at once? What would change your answer?',
        'How do you acknowledge an external reporter?',
      ],
    },
    {
      id: 'logs',
      title: 'Activity on the account',
      inject: {
        time: 'Thu 17:05',
        channel: 'Cloud audit log',
        from: 'You',
        message:
          'Calls from an unknown network listed storage buckets five days ago and read objects in the export bucket. Default log retention is about to roll over for some sources.',
      },
      question: 'What is your priority?',
      assesses: ['evidence', 'containment'],
      options: [
        {
          id: 'copy',
          label: 'Copy the logs to protected storage, then revoke the old key and review the account’s permissions',
          upside: 'Preserves proof before it expires and closes the access.',
          downside: 'Adds a few minutes before revocation completes.',
          scores: { evidence: 3, containment: 3 },
        },
        {
          id: 'revoke',
          label: 'Revoke the old key and close the ticket',
          upside: 'The known access route is gone.',
          downside: 'Logs age out, and you never learn what was taken or what else was created.',
          scores: { evidence: 0, containment: 2 },
        },
        {
          id: 'tidy',
          label: 'Delete the export bucket so nothing else can be read',
          upside: 'No further reads from that bucket.',
          downside: 'Destroys the data and access records you need to scope the exposure.',
          scores: { evidence: 0, containment: 1 },
        },
      ],
      debrief: 'Check retention early. Evidence that expires during an incident cannot be recreated.',
      discussion: [
        'What would the attacker do with list and read permissions?',
        'Did anything get created, such as new keys or users?',
      ],
    },
    {
      id: 'disclose',
      title: 'What was in the bucket',
      inject: {
        time: 'Fri 09:30',
        channel: 'Data review',
        from: 'Data owner',
        message: 'The export files contain patient names, appointment times and clinic locations.',
      },
      question: 'Who do you tell, and what?',
      assesses: ['communication', 'evidence'],
      options: [
        {
          id: 'privacy',
          label: 'Escalate to the privacy officer with a factual timeline of what is confirmed and unknown',
          upside: 'Starts regulatory assessment on time with accurate facts.',
          downside: 'Creates a formal record and workload immediately.',
          scores: { communication: 3, evidence: 3 },
        },
        {
          id: 'wait',
          label: 'Wait until you can prove the files left your environment',
          upside: 'Avoids raising a false alarm.',
          downside: 'Notification clocks may already be running, and proof may never be possible.',
          scores: { communication: 0, evidence: 1 },
        },
        {
          id: 'public',
          label: 'Publish a statement saying no data was misused',
          upside: 'Looks transparent and reassuring.',
          downside: 'Claims something you cannot know and may have to retract.',
          scores: { communication: 0, evidence: 0 },
        },
      ],
      debrief: 'Say what is confirmed, what is unknown, and when you will update. Never state what you cannot show.',
      discussion: [
        'When did your organisation become “aware” for notification purposes?',
        'Who approves external statements?',
      ],
    },
    {
      id: 'rebuild',
      title: 'Preventing a repeat',
      inject: {
        time: 'Mon 11:00',
        channel: 'Review meeting',
        from: 'Engineering manager',
        message: 'We are tempted to create one new key and move on. Is that enough?',
      },
      question: 'What do you recommend?',
      assesses: ['recovery', 'containment'],
      options: [
        {
          id: 'one',
          label: 'Yes: one new key, kept out of the repository',
          upside: 'Minimal engineering work.',
          downside: 'Same broad permissions and long-lived secret, so the next leak is just as bad.',
          scores: { recovery: 1, containment: 1 },
        },
        {
          id: 'split',
          label: 'Split accounts by job, cut permissions, use short-lived credentials and add secret scanning',
          upside: 'Shrinks the blast radius and catches leaks early.',
          downside: 'Needs planned engineering time.',
          scores: { recovery: 3, containment: 3 },
        },
        {
          id: 'scan',
          label: 'Add secret scanning to the company repositories',
          upside: 'Catches many accidental commits.',
          downside: 'Misses personal repositories and leaves permissions too broad.',
          scores: { recovery: 2, containment: 1 },
        },
      ],
      debrief: 'Least privilege and short-lived credentials limit damage even when detection fails.',
      discussion: [
        'Which of your service accounts is shared between systems today?',
        'How is contractor access ended?',
      ],
    },
  ],
};

export default pack;
