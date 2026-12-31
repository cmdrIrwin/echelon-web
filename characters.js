// ==========================================================================================
//  OZ OS CHARACTER LIST
//  This is the only file you need to edit to add a new character.
//
//  When someone types a user name on the login screen, the site looks for it in this list.
//  - Capital letters, dots, spaces, dashes and underscores don't matter when matching.
//    "Irwin Crocky", "irwin.crocky" and "IRWIN_CROCKY" are all the same name.
//  - If the name is on the list, the start panel shows that character's picture, clearance
//    level and job title.
//  - If it is not on the list, they are a guest: guest picture, level 1, position "Guest".
//
//  TO ADD A CHARACTER
//  1. Upload their profile picture (350x350) to  background/desktop/icons/prof/
//  2. Copy one of the blocks below, paste it after the last one (keep the comma at the end),
//     and change the details.
//
//  names:    every spelling that should work at login (add as many as you like)
//  display:  how their name is shown on the start panel
//  profile:  the picture's file name, from background/desktop/icons/prof/
//  level:    clearance from 1 to 5 (uses level1.png ... level5.png in background/desktop/icons/)
//  position: the job title shown above their picture
// ==========================================================================================

const CHARACTERS = [
  {
    names: ["Irwin Crocky", "Irwin.Crocky"],
    display: "Irwin Crocky",
    profile: "irwinprofile.png",
    level: 5,
    position: "Head Of Security - Company Figurehead",
  },

  // Copy a block like the one above and paste it here for your next character.
];

// What anyone who is not on the list gets.
const GUEST = {
  profile: "guest.png",
  level: 1,
  position: "Guest",
};
