import { BlogPost } from '../types';

export const blogPosts: BlogPost[] = [
  {
    id: '1',
    title: 'The Art of Plant Styling in Modern Interiors',
    excerpt: 'Discover how to transform your living spaces with strategic plant placement and styling techniques that enhance any interior design.',
    content: `
      Plants have become an essential element in modern interior design, bringing life, texture, and color to our homes. Beyond their aesthetic appeal, they connect us with nature and improve our living environments by purifying the air and enhancing our wellbeing.

      When styling your home with plants, consider these principles:

      1. **Scale and Proportion**: Match plant size to your space. Large statement plants like Fiddle Leaf Figs create focal points in spacious rooms, while smaller plants like Pothos or Peperomias work well on shelves and side tables.

      2. **Layering**: Create depth by placing plants at varying heights. Combine tall floor plants, medium-sized table plants, and small desk plants to create visual interest.

      3. **Grouping**: Arrange plants in odd-numbered groups (3, 5, 7) for a natural, pleasing composition. Vary heights, textures, and leaf shapes within each grouping.

      4. **Container Harmony**: Choose pots that complement your interior style. For minimalist spaces, opt for simple ceramic or concrete planters in neutral tones. For bohemian interiors, mix woven baskets, terracotta, and colorful glazed pots.

      5. **Negative Space**: Allow breathing room between plants. Not every corner needs a plant—strategic placement is more effective than overcrowding.

      By thoughtfully incorporating plants into your interior design, you create spaces that feel both sophisticated and alive, bringing the tranquility of nature into your daily life.
    `,
    author: 'Sophia Martinez',
    date: '2025-04-10',
    image: 'https://images.pexels.com/photos/1002703/pexels-photo-1002703.jpeg',
    category: 'Styling',
    tags: ['interior design', 'plant styling', 'home decor']
  },
  {
    id: '2',
    title: 'Seasonal Plant Care: Adjusting Your Routine Through the Year',
    excerpt: 'Learn how to adapt your plant care regimen to the changing seasons, ensuring your green companions thrive year-round.',
    content: `
      Just as we adjust our wardrobes with the changing seasons, our houseplants benefit from seasonal care adjustments. Plants have natural growth cycles that respond to changes in light, temperature, and humidity throughout the year.

      ## Spring: The Season of Growth

      As daylight hours increase and the sun strengthens, your plants awaken from their winter dormancy. This is the perfect time to:

      - Resume regular fertilizing schedule after the winter pause
      - Increase watering frequency as growth accelerates
      - Repot plants that have outgrown their containers
      - Prune leggy growth to encourage bushier plants
      - Check for pests as activity increases

      ## Summer: The Season of Abundance

      Summer brings peak growth but also challenges like heat and vacation absences:

      - Adjust watering to accommodate higher temperatures and evaporation
      - Move sensitive plants away from hot windows or provide shade
      - Increase humidity for tropical plants through misting or humidifiers
      - Consider a watering system if you'll be traveling
      - Watch for pest infestations which multiply quickly in warm conditions

      ## Fall: The Season of Transition

      As light levels decrease and temperatures cool, prepare your plants for the coming winter:

      - Gradually reduce fertilizing, stopping completely by late fall
      - Decrease watering as growth slows
      - Clean leaves to maximize light absorption during darker months
      - Bring outdoor plants inside before first frost, quarantining to prevent pest introduction
      - Check heating systems to avoid hot, dry air blowing directly on plants

      ## Winter: The Season of Rest

      Most houseplants enter a period of dormancy during winter:

      - Water sparingly, allowing soil to dry more between waterings
      - Hold off on fertilizing until spring
      - Relocate plants to maximize available light
      - Maintain humidity with humidifiers or pebble trays
      - Keep plants away from cold drafts and heat sources
      
      By adapting your care routine to these seasonal rhythms, you'll work in harmony with your plants' natural cycles and be rewarded with healthier, more vibrant plants throughout the year.
    `,
    author: 'Marcus Chen',
    date: '2025-03-22',
    image: 'https://images.pexels.com/photos/807598/pexels-photo-807598.jpeg',
    category: 'Care Tips',
    tags: ['seasonal care', 'plant maintenance', 'plant health']
  },
  {
    id: '3',
    title: 'Understanding Light Requirements for Indoor Plants',
    excerpt: 'Master the science of plant light needs and learn how to provide optimal conditions for your indoor garden to flourish.',
    content: `
      Light is perhaps the most critical factor in houseplant success, yet it's often the most misunderstood. Understanding your home's light conditions and matching plants accordingly is the foundation of thriving indoor gardens.

      ## Decoding Plant Light Requirements

      When plant descriptions mention light needs, here's what they really mean:

      **Low Light**: These plants can survive (not necessarily thrive) in areas with no direct sunlight and minimal ambient light. North-facing windows or rooms with small or distant windows provide low light. Examples include Snake Plants, ZZ Plants, and certain Pothos varieties.

      **Medium Light**: These plants need bright, indirect light for several hours daily. East-facing windows or positions several feet from south/west windows provide medium light. Most popular houseplants fall in this category, including Philodendrons, Peace Lilies, and Calatheas.

      **Bright Indirect Light**: These plants need abundant light but minimal direct sun. Place them near south or west windows with sheer curtains or a few feet back from unfiltered windows. Monstera, Fiddle Leaf Figs, and most flowering houseplants need bright indirect light.

      **Direct Light**: These sun-lovers need several hours of direct sunlight daily. South or west-facing windows provide this intensity. Succulents, cacti, and many flowering plants like Hibiscus thrive in direct light.

      ## Assessing Your Space

      To evaluate your home's light conditions:

      1. Observe how sunlight moves through your space throughout the day
      2. Notice shadow patterns and intensity
      3. Consider seasonal changes (winter light is significantly less intense)
      4. Use the hand shadow test: if your hand casts a sharp, defined shadow, it's bright light; a soft, fuzzy shadow indicates medium light; barely visible shadow means low light

      ## Solutions for Light Challenges

      If your home lacks ideal natural light:

      - **Grow lights**: LED grow lights have become affordable and efficient, with options from small clip-ons to larger setups
      - **Light-reflecting surfaces**: Mirrors and light-colored walls can amplify available light
      - **Rotating plants**: Regularly turning plants ensures even growth
      - **Seasonal adjustments**: Move plants closer to windows during winter months when light intensity decreases

      Remember that insufficient light is the most common reason houseplants fail to thrive. When a plant struggles, consider its light conditions first before adjusting other care factors.
    `,
    author: 'Dr. Amara Johnson',
    date: '2025-02-15',
    image: 'https://images.pexels.com/photos/3076899/pexels-photo-3076899.jpeg',
    category: 'Care Tips',
    tags: ['lighting', 'indoor plants', 'plant science']
  }
];

export const getBlogPosts = (): BlogPost[] => {
  return blogPosts;
};

export const getBlogPostById = (id: string): BlogPost | undefined => {
  return blogPosts.find(post => post.id === id);
};