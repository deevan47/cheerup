// "Who do you want to cheer up?" on the Home page. Each idea = [category name, one line, style].
//
// The category name must match a `name` in data/products.js exactly ('Mugs',
// 'Photo frames', 'Fridge magnets', ...), because the idea links to that gift's page.
// An optional third item is the style to draw ('heart', 'hoodie': the option's id).
//
// Write them the way you would say them to a friend who asked. Specific beats sweet.
// No he, she, him or her; "they" and "them" throughout.
// An empty ideas list shows the "tell me three things about them" panel instead.
export const PEOPLE = [
  { k: 'Mum', ideas: [
    ['Mugs', 'They make chai for the whole house. This one is only for them.', 'tea'],
    ['Calendars', 'Twelve family photos for the kitchen wall.'],
    ['Pillows', 'Your baby photo on a pillow. Every guest will get to see it.', 'square'],
  ] },
  { k: 'Dad', ideas: [
    ['Mugs', 'They’ll say you shouldn’t have spent the money, then use it every day.', 'heart'],
    ['Keychains', 'A family photo on the keys they can never find.'],
    ['Photo frames', 'That one photo they keep showing everybody, in a frame.'],
  ] },
  { k: 'Partner', ideas: [
    ['Magazines', 'A magazine about them, with all the photos they’d never post.'],
    ['Pillows', 'A heart pillow for when one of you is out of town.'],
    ['Magic mirror', 'A mirror that shows the two of you when you switch it on.'],
  ] },
  { k: 'Best friend', ideas: [
    ['Clothing', 'Their worst photo on a T-shirt. They’ll wear it, too.'],
    ['Mugs', 'That one joke nobody else gets, on a mug.', 'colour'],
    ['Fridge magnets', 'Your face on their fridge, so they think of you when they’re hungry.'],
  ] },
  { k: 'Sibling', ideas: [
    ['Phone cases', 'The childhood photo they’ve asked you to delete, on their phone.'],
    ['Clothing', 'Two matching hoodies, so they stop taking yours.', 'hoodie'],
    ['Polaroids', 'Every family trip, small enough for a wallet.'],
  ] },
  { k: 'Colleague', ideas: [
    ['Mugs', 'A mug with their name on, so nobody else walks off with it.'],
    ['Calendars', 'The whole team on a desk calendar, for someone who’s leaving.'],
    ['Keychains', 'A farewell gift that fits in a pocket.'],
  ] },
  { k: 'Teacher', ideas: [
    ['Photo frames', 'The class photo in a frame, with a thank you underneath.'],
    ['Glass frames', 'The class photo on glass, for their desk.'],
    ['Mugs', 'The thing they say in every single class, on a mug.'],
  ] },
  { k: 'Not sure yet', ideas: [] },
];
