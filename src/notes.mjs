// Design goal and takeaway are kept separate from verified implementation details.
export const notes = {
  cinema: [
    'Resume a film with its playback preferences intact.',
    'Treat discovery, authorization and playback as separate states. Each needs its own error message and recovery path.',
  ],
  med: [
    'Show patients how far away their turn is.',
    'A queue needs both a stable ticket and a changing position. Showing both makes a refresh easier to understand.',
  ],
  edu: [
    'Find a compatible peer and practice a topic together.',
    'An explanation of overlapping study times is more useful than a compatibility score alone.',
  ],
  home: [
    'Compare realistic rental options within a district.',
    'A shared room can look cheaper than a family flat for an entirely different reason. Keep the price unit visible during filtering.',
  ],
  pizza: [
    'Check the order total before checkout.',
    'Store size alongside the product identifier so two kinds of the same pizza can coexist in the cart.',
  ],
  market: [
    'Compare the job options behind a salary estimate.',
    'The number of postings that disclose pay matters as much as the average. Filters should update both.',
  ],
  money: [
    'See which purchases affect the remaining budget.',
    'One calculation shared by both pages keeps the totals consistent after an expense is deleted.',
  ],
  bot: [
    'Give students feedback inside the chat they already use.',
    'Separate answer checking from the AI mode so that scoring always follows the uploaded key.',
  ],
};
