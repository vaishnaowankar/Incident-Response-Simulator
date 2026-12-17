import type { ScenarioPack } from '../../../domain/types';

const pack: ScenarioPack = {
  id: 'admin-script',
  category: 'endpoint-alert',
  title: 'Admin Script or Intruder?',
  summary: 'A remote administration tool fires an alert that might be legitimate.',
  difficulty: 'Intermediate',
  minutes: 25,
  role: 'Analyst at Kestrel Field Services (fictional).',
  briefing:
    'Kestrel’s IT team often runs scripts remotely. There is a change calendar, but entries are not always kept up to date.',
  objectives: [
    'Triage a possible false positive with proportion.',
    'Verify claims through a second source.',
    'Tune detection without creating blind spots.',
  ],
  stages: [
    {
      id: 'triage',
      title: 'Ambiguous alert',
      inject: {
        time: 'Wed 02:30',
        channel: 'Endpoint alert',
        from: 'Detection platform',
        message:
          'A remote execution tool ran a script that lists user accounts on the finance server, under an IT administrator’s account.',
      },
      question: 'How do you respond?',
      assesses: ['containment', 'evidence'],
      options: [
        {
          id: 'close',
          label: 'Close it as normal IT activity',
          upside: 'No wasted effort on a common pattern.',
          downside: 'Attackers use the same tools. You have not verified anything.',
          scores: { containment: 0, evidence: 0 },
        },
        {
          id: 'verify',
          label: 'Save the alert and script, check the calendar and source host, and call the administrator',
          upside: 'Proportionate check that can settle it in minutes.',
          downside: 'Wakes someone up, and activity continues meanwhile.',
          scores: { containment: 2, evidence: 3 },
        },
        {
          id: 'isolate',
          label: 'Isolate the finance server immediately',
          upside: 'Stops any attacker at once.',
          downside: 'Interrupts overnight payroll on a signal that is not yet confirmed.',
          scores: { containment: 2, evidence: 2 },
        },
      ],
      debrief: 'Verification is a response step. Match disruption to confidence and to what is at stake.',
      discussion: [
        'What would make you isolate without waiting?',
        'Is your change calendar reliable enough to trust?',
      ],
    },
    {
      id: 'denial',
      title: '“That was not me”',
      inject: {
        time: 'Wed 02:50',
        channel: 'Phone call',
        from: 'IT administrator',
        message: 'I did not run anything tonight. I have been asleep since eleven.',
      },
      question: 'What now?',
      assesses: ['containment', 'communication'],
      options: [
        {
          id: 'contain',
          label: 'Declare an incident, disable the admin account, isolate the source host and page the incident lead',
          upside: 'Acts decisively now the activity is confirmed unauthorised.',
          downside: 'Payroll support may be affected.',
          scores: { containment: 3, communication: 3 },
        },
        {
          id: 'password',
          label: 'Ask the administrator to change their password from their usual computer',
          upside: 'Quick and simple.',
          downside: 'That computer may be the compromised source.',
          scores: { containment: 1, communication: 1 },
        },
        {
          id: 'watch',
          label: 'Keep watching until the day team starts',
          upside: 'Gathers more behaviour.',
          downside: 'Hours of unopposed access to finance systems.',
          scores: { containment: 0, communication: 0 },
        },
      ],
      debrief: 'Once confirmed unauthorised, escalate and contain. Do not reset from a device you suspect.',
      discussion: [
        'Who do you page, and what do you say in the first 30 seconds?',
        'How would you protect payroll while containing?',
      ],
    },
    {
      id: 'timeline',
      title: 'Building the picture',
      inject: {
        time: 'Wed 08:00',
        channel: 'Shift handover',
        from: 'You to the day team',
        message: 'You have alerts, phone notes and actions taken, mostly in your head and a chat thread.',
      },
      question: 'How do you hand over?',
      assesses: ['communication', 'evidence'],
      options: [
        {
          id: 'chat',
          label: 'Point the day team to the chat thread',
          upside: 'No extra writing after a long night.',
          downside: 'Facts and guesses are mixed, and key details get missed.',
          scores: { communication: 1, evidence: 1 },
        },
        {
          id: 'written',
          label: 'Write a timestamped timeline with actions, evidence locations, open questions and owners',
          upside: 'Continuity and a record that will stand up later.',
          downside: 'Another half hour before you sleep.',
          scores: { communication: 3, evidence: 3 },
        },
        {
          id: 'verbal',
          label: 'Give a quick verbal summary and go home',
          upside: 'Fast.',
          downside: 'Nothing durable, and you are unavailable for questions.',
          scores: { communication: 1, evidence: 0 },
        },
      ],
      debrief: 'Good handovers separate what is known, what is suspected and what is next.',
      discussion: [
        'What template would make this easy at 8 a.m.?',
        'Where is evidence stored and who can access it?',
      ],
    },
    {
      id: 'tune',
      title: 'After the incident',
      inject: {
        time: 'Mon 14:00',
        channel: 'Review meeting',
        from: 'IT team lead',
        message: 'These admin-tool alerts are noisy. Can we just suppress them for IT accounts?',
      },
      question: 'What is your recommendation?',
      assesses: ['recovery', 'containment'],
      options: [
        {
          id: 'suppress',
          label: 'Suppress the alert for all IT accounts',
          upside: 'Much less noise.',
          downside: 'The exact path used in this incident becomes invisible.',
          scores: { recovery: 0, containment: 0 },
        },
        {
          id: 'scope',
          label: 'Allow only known hosts and signed scripts, separate admin accounts and require MFA',
          upside: 'Less noise and a smaller attack path.',
          downside: 'Takes effort to set up and maintain.',
          scores: { recovery: 3, containment: 3 },
        },
        {
          id: 'keep',
          label: 'Keep every alert exactly as it is',
          upside: 'No new blind spots.',
          downside: 'Alert fatigue means the next real one may be ignored.',
          scores: { recovery: 1, containment: 2 },
        },
      ],
      debrief: 'Tune narrowly, based on what is expected, never by trusting a whole class of accounts.',
      discussion: [
        'Which alerts are routinely closed without checking?',
        'How would you test that tuning did not hide an attack?',
      ],
    },
  ],
};

export default pack;
