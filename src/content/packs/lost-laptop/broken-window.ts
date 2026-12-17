import type { ScenarioPack } from '../../../domain/types';

const pack: ScenarioPack = {
  id: 'broken-window',
  category: 'lost-laptop',
  title: 'Broken Window',
  summary: 'A laptop is stolen from a car, and the asset record does not show it as encrypted.',
  difficulty: 'Intermediate',
  minutes: 30,
  role: 'Security officer at Fernhill Community Care (fictional).',
  briefing:
    'Fernhill supports people at home. Some older laptops were set up before the current build standard. Care staff travel between visits.',
  objectives: [
    'Act under uncertainty about device protection.',
    'Assess risk to the people whose data may be exposed.',
    'Keep care services running.',
  ],
  stages: [
    {
      id: 'theft',
      title: 'Theft report',
      inject: {
        time: 'Mon 13:30',
        channel: 'Phone call',
        from: 'Jordan Blake, care coordinator',
        message:
          'Someone smashed my car window and took my bag. The laptop was in it. I’m still in the car park.',
      },
      question: 'What comes first?',
      assesses: ['communication', 'containment'],
      options: [
        {
          id: 'chase',
          label: 'Ask Jordan to use phone location tracking and go to retrieve it',
          upside: 'A small chance of fast recovery.',
          downside: 'Puts a staff member in danger.',
          scores: { communication: 0, containment: 0 },
        },
        {
          id: 'safe',
          label: 'Check Jordan is safe, ask for a police report, then disable sessions and send a lock',
          upside: 'People first, then immediate account protection with an official record.',
          downside: 'A lock only applies if the device comes online.',
          scores: { communication: 3, containment: 3 },
        },
        {
          id: 'form',
          label: 'Ask Jordan to complete the loss form before you act',
          upside: 'Complete written details.',
          downside: 'Delays protection while the person is still shaken.',
          scores: { communication: 1, containment: 0 },
        },
      ],
      debrief: 'Personal safety always outranks a device. Never encourage pursuit.',
      discussion: [
        'What support does a staff member need after a theft?',
        'What works if the laptop never reconnects?',
      ],
    },
    {
      id: 'encryption',
      title: 'No encryption on record',
      inject: {
        time: 'Mon 14:10',
        channel: 'Asset register',
        from: 'You',
        message:
          'The register shows no recovery key or encryption status for this laptop. It was last seen by management tools three weeks ago.',
      },
      question: 'How do you treat the data?',
      assesses: ['evidence', 'communication'],
      options: [
        {
          id: 'assume',
          label: 'Treat it as unencrypted unless proven otherwise, and list what was stored or synced to it',
          upside: 'Honest risk basis, with sync and file logs showing what was likely exposed.',
          downside: 'May turn out to be more cautious than needed.',
          scores: { evidence: 3, communication: 3 },
        },
        {
          id: 'standard',
          label: 'Record it as encrypted because company policy requires it',
          upside: 'Avoids a notification process.',
          downside: 'Policy is not proof. The record would be misleading.',
          scores: { evidence: 0, communication: 0 },
        },
        {
          id: 'ask',
          label: 'Ask Jordan whether they remember a password screen at start-up',
          upside: 'Quick extra clue.',
          downside: 'A sign-in password does not mean the disk is encrypted.',
          scores: { evidence: 1, communication: 1 },
        },
      ],
      debrief: 'If you cannot show a protection was on, plan as though it was not.',
      discussion: [
        'How many of your devices have not checked in for three weeks?',
        'What does a risk assessment need to say about the affected people?',
      ],
    },
    {
      id: 'affected',
      title: 'What was on it',
      inject: {
        time: 'Mon 16:45',
        channel: 'File sync log',
        from: 'You',
        message:
          'An offline folder held visit schedules with addresses, door access codes and care notes for 34 people.',
      },
      question: 'What do you do about those people?',
      assesses: ['containment', 'communication'],
      options: [
        {
          id: 'codes',
          label: 'Arrange door code changes now and escalate to leadership for notification',
          upside: 'Addresses physical risk immediately and starts formal notification.',
          downside: 'Significant effort and worry for families.',
          scores: { containment: 3, communication: 3 },
        },
        {
          id: 'letter',
          label: 'Send all 34 a letter next week once the police respond',
          upside: 'One complete message.',
          downside: 'Door codes stay usable by a thief in the meantime.',
          scores: { containment: 0, communication: 1 },
        },
        {
          id: 'internal',
          label: 'Wait to see whether anything suspicious happens',
          upside: 'No unnecessary alarm.',
          downside: 'The first sign might be a break-in at a vulnerable person’s home.',
          scores: { containment: 0, communication: 0 },
        },
      ],
      debrief: 'Harm is not only digital. Some data creates immediate physical risk.',
      discussion: [
        'Who is authorised to contact people receiving care?',
        'Which notification duties apply to health information where you work?',
      ],
    },
    {
      id: 'continuity',
      title: 'Keeping visits going',
      inject: {
        time: 'Tue 07:30',
        channel: 'Chat message',
        from: 'Operations manager',
        message: 'Jordan has visits from 9. Can they borrow a colleague’s laptop and login?',
      },
      question: 'What do you offer?',
      assesses: ['recovery', 'evidence'],
      options: [
        {
          id: 'share',
          label: 'Allow the shared login for today only',
          upside: 'Visits start on time.',
          downside: 'Breaks accountability and muddies audit logs during an incident.',
          scores: { recovery: 1, evidence: 0 },
        },
        {
          id: 'loan',
          label: 'Issue an encrypted loan device with Jordan’s own refreshed account, and audit older laptops',
          upside: 'Restores service safely and fixes the underlying gap.',
          downside: 'Needs spare hardware and follow-up work.',
          scores: { recovery: 3, evidence: 3 },
        },
        {
          id: 'paper',
          label: 'Use printed schedules until a replacement is bought',
          upside: 'No new device risk.',
          downside: 'Creates more loose sensitive data and may last weeks.',
          scores: { recovery: 1, evidence: 1 },
        },
      ],
      debrief: 'Workarounds chosen under pressure often become the next incident.',
      discussion: [
        'Do you hold spare, ready-built devices?',
        'What would you audit first after this?',
      ],
    },
  ],
};

export default pack;
