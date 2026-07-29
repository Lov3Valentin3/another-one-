import { db } from '@/db';
import { elves, subscriptionPlans, certificateTemplates, achievements, games } from '@/db/schema';
import { eq } from 'drizzle-orm';
import { ELF_PROFILES, SUBSCRIPTION_PLANS, ACHIEVEMENTS } from './constants';
export async function seedDatabase() {
  try {
    // Seed Elves
    console.log('Seeding elves...');
    for (const elfData of ELF_PROFILES) {
      const existingElf = await db.query.elves.findFirst({
        where: eq(elves.name, elfData.name),
      });
      if (!existingElf) {
        await db.insert(elves).values({
          name: elfData.name,
          gender: elfData.gender,
          biography: elfData.biography,
          personality: elfData.personality,
          favoriteHobbies: elfData.favoriteHobbies,
          favoriteChristmasJob: elfData.favoriteChristmasJob,
          favoriteTreats: elfData.favoriteTreats,
          funFacts: elfData.funFacts,
          profileImage: `https://via.placeholder.com/300?text=${elfData.name}`,
          characterPrompt: `You are ${elfData.name}, a ${elfData.gender} elf at the North Pole. Your personality is: ${elfData.personality}. Your favorite hobbies are: ${elfData.favoriteHobbies.join(', ')}. You work on ${elfData.favoriteChristmasJob}. Always stay in character and be friendly and encouraging to children.`,
        });
      }
    }
    console.log('✓ Elves seeded');
    // Seed Subscription Plans
    console.log('Seeding subscription plans...');
    for (const [key, plan] of Object.entries(SUBSCRIPTION_PLANS)) {
      const existingPlan = await db.query.subscriptionPlans.findFirst({
        where: eq(subscriptionPlans.name, plan.name),
      });
      if (!existingPlan) {
        await db.insert(subscriptionPlans).values({
          name: plan.name,
          description: `${plan.name} - ${plan.type} subscription`,
          type: plan.type,
          price: plan.price.toString(),
          features: plan.features,
          maxChildren: plan.maxChildren,
        });
      }
    }
    console.log('✓ Subscription plans seeded');
    // Seed Achievements
    console.log('Seeding achievements...');
    const achievementsList = [
      {
        name: 'Pen Pal Starter',
        description: 'Write your first letter to your elf friend',
        badgeImage: '🎉',
        requirement: 'first_letter',
        pointsReward: 10,
      },
      {
        name: 'Correspondence Master',
        description: 'Exchange 10 letters with your elf',
        badgeImage: '📮',
        requirement: 'ten_letters',
        pointsReward: 50,
      },
      {
        name: 'Birthday Blessing',
        description: 'Receive a special birthday letter from your elf',
        badgeImage: '🎂',
        requirement: 'birthday_celebrated',
        pointsReward: 25,
      },
      {
        name: 'Game Champion',
        description: 'Complete all available games',
        badgeImage: '🏆',
        requirement: 'game_master',
        pointsReward: 100,
      },
      {
        name: 'Christmas Spirit',
        description: 'Earn the Santa\'s Nice List Certificate',
        badgeImage: '✨',
        requirement: 'kind_deeds',
        pointsReward: 75,
      },
    ];
    for (const achievement of achievementsList) {
      const existing = await db.query.achievements.findFirst({
        where: eq(achievements.name, achievement.name),
      });
      if (!existing) {
        await db.insert(achievements).values(achievement);
      }
    }
    console.log('✓ Achievements seeded');
    // Seed Certificate Templates
    console.log('Seeding certificate templates...');
    const certificatesList = [
      {
        name: 'Official Friend of the North Pole',
        description: 'Celebrates becoming an official elf friend',
        imageUrl: 'https://via.placeholder.com/600x400?text=North+Pole+Friend',
        isFreemium: true,
      },
      {
        name: "Santa's Nice List Certificate",
        description: 'For exemplary kindness and good behavior',
        imageUrl: 'https://via.placeholder.com/600x400?text=Nice+List',
        isFreemium: true,
      },
      {
        name: 'Elf Best Friend Award',
        description: 'For the best friendship with your elf',
        imageUrl: 'https://via.placeholder.com/600x400?text=Best+Friend',
        isFreemium: false,
        isPremium: true,
      },
      {
        name: 'Christmas Kindness Certificate',
        description: 'Celebrating acts of Christmas kindness',
        imageUrl: 'https://via.placeholder.com/600x400?text=Kindness',
        isFreemium: false,
        isPremium: true,
      },
      {
        name: "Santa's Helper Certificate",
        description: 'For helping out at the North Pole',
        imageUrl: 'https://via.placeholder.com/600x400?text=Helper',
        isFreemium: false,
        isPremium: true,
      },
    ];
    for (const cert of certificatesList) {
      const existing = await db.query.certificateTemplates.findFirst({
        where: eq(certificateTemplates.name, cert.name),
      });
      if (!existing) {
        await db.insert(certificateTemplates).values({
          name: cert.name,
          description: cert.description,
          imageUrl: cert.imageUrl,
          isFreemium: cert.isFreemium ?? false,
          isPremium: cert.isPremium ?? false,
        });
      }
    }
    console.log('✓ Certificate templates seeded');
    // Seed Games
    console.log('Seeding games...');
    const gamesList = [
      {
        name: 'Spot the Elf Difference',
        description: 'Find the differences between two North Pole scenes',
        type: 'spot_difference',
        minAge: 4,
        maxAge: 12,
        gameData: { difficulty: 'medium', differences: 5 },
      },
      {
        name: 'Christmas Word Search',
        description: 'Find holiday words hidden in the grid',
        type: 'word_search',
        minAge: 6,
        maxAge: 12,
        gameData: { gridSize: 10, words: ['SANTA', 'REINDEER', 'GIFT', 'SNOW'] },
      },
      {
        name: 'Elf Maze Adventure',
        description: 'Help the elf navigate through the workshop',
        type: 'maze',
        minAge: 5,
        maxAge: 12,
        gameData: { difficulty: 'medium' },
      },
      {
        name: 'Hidden Christmas Objects',
        description: 'Find hidden objects in festive scenes',
        type: 'hidden_objects',
        minAge: 4,
        maxAge: 10,
        gameData: { objectsToFind: 8 },
      },
      {
        name: 'Memory Game - North Pole',
        description: 'Match pairs of North Pole themed cards',
        type: 'memory_game',
        minAge: 3,
        maxAge: 10,
        gameData: { pairs: 8 },
      },
      {
        name: 'Match the Presents',
        description: 'Match presents to the correct recipients',
        type: 'match_presents',
        minAge: 4,
        maxAge: 9,
        gameData: { presents: 6 },
      },
      {
        name: 'Snowball Puzzle',
        description: 'Complete the Christmas puzzle with snowballs',
        type: 'snowball_puzzle',
        minAge: 5,
        maxAge: 12,
        gameData: { pieces: 12 },
      },
      {
        name: 'Christmas Trivia',
        description: 'Test your Christmas and North Pole knowledge',
        type: 'trivia',
        minAge: 6,
        maxAge: 12,
        gameData: { questions: 10 },
      },
    ];
    for (const game of gamesList) {
      const existing = await db.query.games.findFirst({
        where: eq(games.name, game.name),
      });
      if (!existing) {
        await db.insert(games).values({
          name: game.name,
          description: game.description,
          type: game.type,
          minAge: game.minAge,
          maxAge: game.maxAge,
          gameData: game.gameData,
        });
      }
    }
    console.log('✓ Games seeded');
    console.log('✅ Database seeding complete!');
  } catch (error) {
    console.error('❌ Seeding error:', error);
    throw error;
  }
}
