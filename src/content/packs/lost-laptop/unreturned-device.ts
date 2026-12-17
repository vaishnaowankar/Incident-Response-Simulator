import type { ScenarioPack } from '../../../domain/types';

const pack: ScenarioPack = {
  id: 'unreturned-device',
  category: 'lost-laptop',
  title: 'The Unreturned Laptop',
  summary: 'A departed developer’s laptop is still out, and it just came online.',
  difficulty: 'Intermediate',
  minutes: 25,
  role: 'IT manager at Quillon Software (fictional).',
  briefing:
    'A developer left Quillon two weeks ago. The return courier was never booked. Offboarding is handled by HR and IT separately.',
  objectives: [
    'Separate a process failure from hostile intent.',
    'Coordinate with HR and legal.',
    'Fix the offboarding gap.',
  ],
  stages: [
    {
      id: 'ping',
      title: 'The device checks in',
      inject: {
        time: 'Tue 23:05',
        channel: 'Device management alert',
        from: 'Management console',
        message:
          'Laptop assigned to a former developer came online from a residential address. Their source code access token was never revoked.',
      },
      question: 'What do you do now?',
      assesses: ['containment', 'evidence'],
      options: [
        {
          id: 'lock',
          label: 'Save the device and token activity, revoke the token and remaining access, then lock the laptop',
          upside: 'Ends access and keeps a record of what happened after departure.',
          downside: 'The former employee may notice and react.',
          scores: { containment: 3, evidence: 3 },
        },
        {
          id: 'wipe',
          label: 'Wipe the laptop immediately',
          upside: 'Removes local copies of code.',
          downside: 'Destroys evidence, and the access token still works from elsewhere.',
          scores: { containment: 1, evidence: 0 },
        },
        {
          id: 'email',
          label: 'Email the former developer asking them to stop using it',
          upside: 'Polite and may resolve it.',
          downside: 'All access remains while you wait.',
          scores: { containment: 0, evidence: 1 },
        },
      ],
      debrief: 'The device and the credentials are separate problems. Dealing with one leaves the other.',
      discussion: [
        'Which access survives when a single sign-on account is disabled?',
        'What might an innocent explanation look like?',
      ],
    },
    {
      id: 'activity',
      title: 'Repository activity',
      inject: {
        time: 'Wed 09:20',
        channel: 'Source control log',
        from: 'You',
        message: 'The token cloned two private repositories four days after the developer’s last day.',
      },
      question: 'How do you handle it?',
      assesses: ['communication', 'evidence'],
      options: [
        {
          id: 'accuse',
          label: 'Post in the engineering channel that the developer stole code',
          upside: 'The team knows to be careful.',
          downside: 'Unproven accusation, legal exposure and a compromised investigation.',
          scores: { communication: 0, evidence: 1 },
        },
        {
          id: 'legal',
          label: 'Export the logs, then brief HR and legal with facts only',
          upside: 'Evidence is secure and the right people handle the employment side.',
          downside: 'Slower than confronting the person.',
          scores: { communication: 3, evidence: 3 },
        },
        {
          id: 'call',
          label: 'Phone the developer yourself to question them',
          upside: 'Could get an explanation quickly.',
          downside: 'May prompt deletion and undermines any later process.',
          scores: { communication: 1, evidence: 0 },
        },
      ],
      debrief: 'Keep to facts and keep the circle small. Intent is for HR and legal to establish.',
      discussion: [
        'Were any secrets stored in those repositories?',
        'Who decides whether to involve police?',
      ],
    },
    {
      id: 'secrets',
      title: 'Secrets in the code',
      inject: {
        time: 'Wed 11:45',
        channel: 'Repository scan',
        from: 'Senior engineer',
        message: 'One of those repositories has a database password and a payment provider test key committed.',
      },
      question: 'What is the right response?',
      assesses: ['containment', 'recovery'],
      options: [
        {
          id: 'history',
          label: 'Rewrite repository history to remove them',
          upside: 'Cleaner repository going forward.',
          downside: 'The copied values still work.',
          scores: { containment: 0, recovery: 1 },
        },
        {
          id: 'rotate',
          label: 'Rotate both secrets, check their use since departure, and move them into a secrets manager',
          upside: 'Makes the copied values useless and stops the practice recurring.',
          downside: 'Needs a coordinated change to the database connection.',
          scores: { containment: 3, recovery: 3 },
        },
        {
          id: 'prod',
          label: 'Rotate only the database password',
          upside: 'Protects the most sensitive system quickly.',
          downside: 'Leaves a known exposed key that someone assumes is harmless.',
          scores: { containment: 2, recovery: 1 },
        },
      ],
      debrief: 'Assume anything in a cloned repository is in someone else’s hands.',
      discussion: [
        'How would you confirm the database was not accessed?',
        'What makes a test key risky?',
      ],
    },
    {
      id: 'offboard',
      title: 'The process gap',
      inject: {
        time: 'Mon 10:00',
        channel: 'Review meeting',
        from: 'HR director',
        message: 'The laptop has been returned. How do we stop this happening with the next leaver?',
      },
      question: 'What do you propose?',
      assesses: ['recovery', 'communication'],
      options: [
        {
          id: 'joint',
          label: 'A shared HR and IT leaver checklist with named owners, same-day revocation and device return tracking',
          upside: 'Closes the gap where the two teams assumed the other had acted.',
          downside: 'Needs both teams to maintain it.',
          scores: { recovery: 3, communication: 3 },
        },
        {
          id: 'it-only',
          label: 'IT adds a reminder to disable accounts',
          upside: 'Simple and immediate.',
          downside: 'Misses tokens, devices and the handover from HR.',
          scores: { recovery: 1, communication: 1 },
        },
        {
          id: 'deposit',
          label: 'Charge a deposit for laptops',
          upside: 'Encourages returns.',
          downside: 'Does nothing about access, and may be unlawful in places.',
          scores: { recovery: 0, communication: 0 },
        },
      ],
      debrief: 'Most offboarding failures are handover failures. Name one owner for each step.',
      discussion: [
        'How long does revocation take for a leaver today?',
        'Which systems sit outside single sign-on?',
      ],
    },
  ],
};

export default pack;
