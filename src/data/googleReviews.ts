// Real reviews copied word-for-word from the Google Business Profile (November 2026).
// Only add reviews that exist publicly on Google — never edit their wording.
// The first entries are the ones featured on the home page, so keep the strongest first.

export type GoogleReview = {
  name: string;
  rating: number;
  text: string;
};

const googleReviews: GoogleReview[] = [
  {
    name: "Peter Russell",
    rating: 5,
    text: "Excellent gutter cleaning service from Stoyan. No mess (he uses a giant vacuum) and proof of the before and after using a camera attached to the equipment. Value for money and he turned up as agreed. Highly recommend.",
  },
  {
    name: "Eva Wright",
    rating: 5,
    text: "Stoyan cleaned our gutters, fascia and soffits today. Gutters were full of moss and all surfaces covered in green algae. Now it all looks fantastic and back to its original white. Stoyan has always done an excellent job for us, great value for money as well.",
  },
  {
    name: "Sophie Banning",
    rating: 5,
    text: "Stoyan did a very careful and thorough job of both fixing my broken gutter and cleaning all my gutters. I would highly recommend him.",
  },
  {
    name: "Chris Poulter",
    rating: 5,
    text: "Highly professional, great quality service, lots of communication at every stage. Highly recommended and will definitely use again.",
  },
  {
    name: "Greg Lyons",
    rating: 5,
    text: "Stoyan did a great job. Good communications beforehand, arrived on time and was very professional with before and after photos. All left clean and tidy. Highly recommended.",
  },
  {
    name: "Mariusz",
    rating: 5,
    text: "Great service and good price. It was raining on the day but it did not deter Stoyan from undertaking the work and completing it to high standard. Highly recommend.",
  },
  {
    name: "Caroline Garrett",
    rating: 5,
    text: "Stoyan cleaned my gutters 2 years ago & did such a brilliant job at a reasonable price, I recommended GutterMatter to my neighbour. We had our gutters, facias & windows cleaned & they did a brilliant job. My neighbour was very pleased too.",
  },
  {
    name: "James Spiers",
    rating: 5,
    text: "Stoyan did a great job cleaning our conservatory and windows. Very clear communication, arrived on time, and left the house looking great! Will be using again!",
  },
  {
    name: "Adriaan Mattheus",
    rating: 5,
    text: "Stoyan is very professional, friendly and honest and with a great manner about him. No frills, straightforward and great job at good price. He takes pride in his work and I can thoroughly recommend him. He cleaned our gutters, showing pictures of the results plus cleaned our soffits&fascias, all for a good price & in good time! Thank you Stoyan!",
  },
];

export default googleReviews;
