const scenarios = [
  {
    id: 'S001',
    title: 'Power Distance',
    question: 'You\'re in a team meeting. Your manager shares a project idea, but you spot a major flaw. What do you do?',
    dimension: {
      name: 'Power Distance',
      explanation: 'Power Distance measures how much less powerful members of organizations accept and expect unequal power distribution.',
      high: {
        label: 'High Power Distance',
        description: 'People respect hierarchy and may avoid challenging authority. Decisions flow top-down, and questioning superiors is seen as disrespectful.',
        typicalResponse: 'Stay quiet in the meeting and perhaps mention it privately to a peer, respecting the manager\'s authority.',
        countries: ['Malaysia', 'Philippines', 'Mexico', 'India', 'China']
      },
      low: {
        label: 'Low Power Distance',
        description: 'People value open dialogue and direct feedback regardless of rank. Hierarchy is for convenience, and everyone has the right to speak up.',
        typicalResponse: 'Politely raise the concern in the meeting, offering constructive feedback and alternative solutions.',
        countries: ['Denmark', 'New Zealand', 'Austria', 'Israel', 'Norway']
      }
    }
  },
  {
    id: 'S002',
    title: 'Individualism vs Collectivism',
    question: 'Your team completes a big project successfully, but one person did 70% of the work. How do you acknowledge this during the presentation?',
    dimension: {
      name: 'Individualism vs Collectivism',
      explanation: 'This dimension describes the degree to which people prefer to act as individuals versus as members of groups.',
      high: {
        label: 'Individualism',
        description: 'Personal achievement and recognition are emphasized. Individual contributions are highlighted and celebrated.',
        typicalResponse: 'Publicly recognize the individual who did most of the work, praising their specific contributions and skills.',
        countries: ['USA', 'UK', 'Australia', 'Netherlands', 'Canada']
      },
      low: {
        label: 'Collectivism',
        description: 'Group harmony and shared success are prioritized. The team\'s collective effort is valued over individual stars.',
        typicalResponse: 'Credit the entire team equally, focusing on "we" language and group achievements to maintain harmony.',
        countries: ['China', 'Indonesia', 'Guatemala', 'Ecuador', 'South Korea']
      }
    }
  },
  {
    id: 'S003',
    title: 'Uncertainty Avoidance',
    question: 'You start a new job and your manager gives you vague instructions with a lot of freedom. How do you feel?',
    dimension: {
      name: 'Uncertainty Avoidance',
      explanation: 'Uncertainty Avoidance measures how comfortable people are with ambiguity, unpredictability, and unstructured situations.',
      high: {
        label: 'High Uncertainty Avoidance',
        description: 'People prefer clear rules, structure, and detailed plans. Ambiguity causes stress and anxiety.',
        typicalResponse: 'Feel uncomfortable and anxious. Immediately request specific guidelines, deadlines, and detailed expectations.',
        countries: ['Greece', 'Portugal', 'Belgium', 'Japan', 'France']
      },
      low: {
        label: 'Low Uncertainty Avoidance',
        description: 'People are comfortable with ambiguity, change, and flexible approaches. They see uncertainty as normal.',
        typicalResponse: 'Feel excited and empowered by the freedom. Start exploring options creatively without needing detailed instructions.',
        countries: ['Singapore', 'Denmark', 'Jamaica', 'Sweden', 'Hong Kong']
      }
    }
  },
  {
    id: 'S004',
    title: 'Masculinity vs Femininity',
    question: 'Your company is choosing who to reward at the annual ceremony. There is one top performer with impressive sales numbers, and another person who consistently supports colleagues and improves team morale. Who should get the main award?',
    dimension: {
      name: 'Masculinity vs Femininity',
      explanation: 'This dimension describes whether a culture emphasizes competition, achievement, and material success, or cooperation, care, and quality of life.',
      high: {
        label: 'Masculinity',
        description: 'People value competition, success, status, and clear performance outcomes. Standing out and winning are important.',
        typicalResponse: 'Give the main award to the top performer with the highest sales, highlighting measurable results and individual achievement.',
        countries: ['Japan', 'Hungary', 'Italy', 'Germany', 'Mexico']
      },
      low: {
        label: 'Femininity',
        description: 'People value cooperation, relationships, and quality of life. Success is about balance and caring for others.',
        typicalResponse: 'Reward the colleague who builds team morale and supports others, emphasizing collaboration and well-being.',
        countries: ['Sweden', 'Norway', 'Netherlands', 'Denmark', 'Costa Rica']
      }
    }
  },
  {
    id: 'S005',
    title: 'Long-Term Orientation',
    question: 'Your company has extra budget this year. You can invest in a long-term training program that pays off in a few years, or give everyone a one-time bonus now. What feels more natural to you?',
    dimension: {
      name: 'Long-Term vs Short-Term Orientation',
      explanation: 'This dimension shows whether people focus more on future rewards and perseverance or on tradition, the present, and quick results.',
      high: {
        label: 'Long-Term Orientation',
        description: 'People value perseverance, saving, and future rewards. They are comfortable delaying gratification for long-term benefits.',
        typicalResponse: 'Choose the long-term training program, seeing it as an investment that will strengthen the company in the future.',
        countries: ['China', 'South Korea', 'Japan', 'Germany', 'Singapore']
      },
      low: {
        label: 'Short-Term Orientation',
        description: 'People focus on the present or past, value tradition, and prefer quick, visible results.',
        typicalResponse: 'Choose the one-time bonus so everyone can enjoy the immediate benefit and see quick results.',
        countries: ['USA', 'UK', 'Nigeria', 'Philippines', 'Pakistan']
      }
    }
  },
  {
    id: 'S006',
    title: 'Indulgence vs Restraint',
    question: 'Your workload has been intense for weeks. A friend invites you to a midweek evening out, but you also have tasks you could work ahead on. What do you do?',
    dimension: {
      name: 'Indulgence vs Restraint',
      explanation: 'This dimension reflects how freely people feel they can satisfy their desires for enjoyment, fun, and leisure versus controlling them with strict norms.',
      high: {
        label: 'Indulgence',
        description: 'People feel more free to enjoy life, relax, and have fun. Leisure and personal happiness are important.',
        typicalResponse: 'Accept the invitation, take the evening off to relax, and trust you can handle the work later.',
        countries: ['Mexico', 'USA', 'Australia', 'Sweden', 'Venezuela']
      },
      low: {
        label: 'Restraint',
        description: 'People feel that enjoyment should be controlled by social norms. Having fun may be seen as less important than duties.',
        typicalResponse: 'Decline or shorten the outing to focus on clearing tasks first, prioritizing responsibility over leisure.',
        countries: ['Russia', 'China', 'Egypt', 'Pakistan', 'Bulgaria']
      }
    }
  }
];

module.exports = scenarios;