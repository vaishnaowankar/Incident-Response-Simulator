import type { ScenarioPack } from '../../../domain/types';

const pack: ScenarioPack = {
  id: 'hotel-gap',
  category: 'lost-laptop',
  title: 'Missing for Three Hours',
  summary: 'An executive’s laptop vanishes from a hotel room, then quietly reappears.',
  difficulty: 'Advanced',
  minutes: 30,
  role: 'Security manager at Vantor Materials (fictional).',
  briefing:
    'Vantor is negotiating an acquisition. Its chief commercial officer is at a trade event abroad, carrying a laptop with access to deal documents.',
  objectives: [
    'Consider tampering, not only theft.',
    'Protect a travelling user without creating new risk.',
    'Decide when a device can never be trusted again.',
  ],
  stages: [
    {
      id: 'gap',
      title: 'It came back',
      inject: {
        time: 'Sun 21:40',
        channel: 'Text message',
        from: 'Chief commercial officer',
        message:
          'Laptop was gone from my room at 6, back on the desk at 9. Hotel says housekeeping moved it. Probably fine? I have a big meeting at 8.',
      },
      question: 'What do you advise?',
      assesses: ['containment', 'communication'],
      options: [
        {
          id: 'use',
          label: 'Accept the hotel’s explanation and carry on',
          upside: 'No disruption before an important meeting.',
          downside: 'If tampered with, every password typed could be captured.',
          scores: { containment: 0, communication: 1 },
        },
        {
          id: 'stop',
          label: 'Call them: stop using it, leave it powered off, and move to a clean loan or phone',
          upside: 'Removes the risk calmly and keeps them able to work.',
          downside: 'Real inconvenience and possible embarrassment.',
          scores: { containment: 3, communication: 3 },
        },
        {
          id: 'scan',
          label: 'Ask them to run an antivirus scan and report back',
          upside: 'Easy to do tonight.',
          downside: 'Scans rarely detect physical tampering, and using it risks exposure.',
          scores: { containment: 1, communication: 1 },
        },
      ],
      debrief: 'An unexplained gap with physical access matters when the holder is a likely target.',
      discussion: [
        'Does the travel risk of this person change your answer?',
        'How do you deliver unwelcome advice to a senior leader?',
      ],
    },
    {
      id: 'handling',
      title: 'The device itself',
      inject: {
        time: 'Mon 09:10',
        channel: 'Phone call',
        from: 'Travelling colleague',
        message:
          'I can bring the laptop home. Should I wipe it first, open it to check, or leave it?',
      },
      question: 'What are your instructions?',
      assesses: ['evidence', 'containment'],
      options: [
        {
          id: 'wipe',
          label: 'Wipe it remotely now',
          upside: 'Data on it cannot be taken later.',
          downside: 'Destroys traces, and does not remove any hardware or firmware change.',
          scores: { evidence: 0, containment: 2 },
        },
        {
          id: 'bag',
          label: 'Keep it off, seal it, log who holds it and when, and hand it to a forensic specialist',
          upside: 'Preserves the best chance of learning what happened.',
          downside: 'Specialist cost and a wait for answers.',
          scores: { evidence: 3, containment: 3 },
        },
        {
          id: 'open',
          label: 'Ask the colleague to boot it and look for anything unusual',
          upside: 'Immediate first impression.',
          downside: 'Changes the device state and may trigger whatever was planted.',
          scores: { evidence: 0, containment: 0 },
        },
      ],
      debrief: 'Do not power on, open or wipe a suspect device unless a specialist advises it.',
      discussion: [
        'How would you document chain of custody across a border?',
        'What local legal limits affect carrying or inspecting devices?',
      ],
    },
    {
      id: 'accounts',
      title: 'What could be reached',
      inject: {
        time: 'Mon 14:00',
        channel: 'Sign-in log',
        from: 'You',
        message:
          'No unusual sign-ins yet. The laptop held cached credentials and synced copies of three deal documents.',
      },
      question: 'What else do you do?',
      assesses: ['containment', 'communication', 'evidence'],
      options: [
        {
          id: 'nothing',
          label: 'Nothing until forensics reports',
          upside: 'No unnecessary disruption.',
          downside: 'Credentials stay valid and the deal team is unaware.',
          scores: { containment: 0, communication: 0, evidence: 1 },
        },
        {
          id: 'rotate',
          label: 'Rotate credentials, add alerts, and brief the deal lead and counsel on a need-to-know basis',
          upside: 'Closes account exposure and lets the business adjust its negotiating risk.',
          downside: 'Raises concern before there is proof.',
          scores: { containment: 3, communication: 3, evidence: 3 },
        },
        {
          id: 'broad',
          label: 'Warn the whole company about espionage at the event',
          upside: 'Heightened awareness.',
          downside: 'Leaks the sensitive matter and may expose the deal.',
          scores: { containment: 1, communication: 0, evidence: 1 },
        },
      ],
      debrief: 'Credentials on a suspect device should be treated as exposed, whatever the logs show so far.',
      discussion: [
        'Who needs to know, and who must not yet?',
        'What alerting would reveal later use of the credentials?',
      ],
    },
    {
      id: 'return',
      title: 'Inconclusive result',
      inject: {
        time: 'Fri 11:00',
        channel: 'Forensic report',
        from: 'Specialist firm',
        message:
          'No confirmed tampering, but we cannot rule out firmware-level changes. The executive would like the laptop back.',
      },
      question: 'What do you decide?',
      assesses: ['recovery', 'communication'],
      options: [
        {
          id: 'return',
          label: 'Return it, since nothing was found',
          upside: 'Saves money and satisfies the user.',
          downside: 'Absence of findings is not proof the device is clean.',
          scores: { recovery: 1, communication: 1 },
        },
        {
          id: 'retire',
          label: 'Retire it, issue a new build, explain why, and write travel device guidance',
          upside: 'Restores trust and prepares for the next trip.',
          downside: 'Hardware cost and policy work.',
          scores: { recovery: 3, communication: 3 },
        },
        {
          id: 'reimage',
          label: 'Reinstall the operating system and return it',
          upside: 'Removes most software-level tampering.',
          downside: 'Would not remove the firmware risk that remains open.',
          scores: { recovery: 2, communication: 1 },
        },
      ],
      debrief: 'For high-value targets, replacing hardware is often cheaper than living with doubt.',
      discussion: [
        'Would your answer differ for a different role?',
        'What should a travel laptop carry, and what should it never carry?',
      ],
    },
  ],
};

export default pack;
