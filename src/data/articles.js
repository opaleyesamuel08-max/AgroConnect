export const articles = [
  {
    slug: 'start-small-scale-farming',
    title: 'Getting Started with Small-Scale Farming',
    category: 'Farm Planning',
    summary: 'Plan a manageable first season around your land, water and local buyers.',
    sections: [
      ['Start with the site', 'Walk the land after rain and note where water stands, where the soil washes away and how you would reach the plot with supplies. Check who has permission to use the land and whether water will be available during dry periods. Conditions vary across Nigeria, so compare your observations with advice from nearby growers or an extension worker.'],
      ['Plan backwards from harvest', 'Visit a nearby market and ask when buyers want the crop, how they measure it and what quality they expect. Put seed, labour, water, transport and packaging in a simple budget. Start with an area you can weed and harvest on time, and keep a notebook of what you spent and what actually sold.']
    ]
  },
  {
    slug: 'growing-tomatoes',
    title: 'Growing Tomatoes for Local Markets',
    category: 'Crop Guides',
    summary: 'Prepare seedlings, manage water and plan how to handle a delicate crop.',
    sections: [
      ['Give seedlings a good start', 'Choose healthy seedlings and a well-drained site with good light. Ask a local extension worker about varieties suited to your area and season. Harden off nursery seedlings gradually before transplanting by exposing them to outdoor conditions in stages. Support plants where needed so fruit and foliage stay off the ground.'],
      ['Prepare for harvest early', 'Water consistently as conditions allow and inspect plants regularly for wilting, damaged fruit or signs of disease. Ask buyers which stage of ripeness they prefer. Harvest into clean, shallow crates and shade the fruit while waiting for transport. Sort damaged tomatoes away from sound fruit so buyers receive a consistent lot.']
    ]
  },
  {
    slug: 'maize-cultivation',
    title: 'Planning a Maize Crop',
    category: 'Crop Guides',
    summary: 'Think through planting, field checks and safe grain storage.',
    sections: [
      ['Match planting to local conditions', 'Rainfall patterns differ between northern and southern Nigeria. Ask about the local planting window and choose a variety suited to the length of the growing season and your intended use. Check germination and missing plants early, and watch for weeds before they compete heavily with young maize.'],
      ['Treat drying as part of harvest', 'For dried grain, plan a clean drying surface and a protected storage area before harvest. Keep grain off bare ground and away from moisture. Follow local extension guidance for checking safe storage moisture. Keep suspect or mouldy grain separate and seek advice on safe disposal.'],
    ]
  },
  {
    slug: 'cassava-farming',
    title: 'Growing Cassava with a Harvest Plan',
    category: 'Crop Guides',
    summary: 'Choose suitable planting material and organise processing before lifting roots.',
    sections: [
      ['Choose stems and a suitable plot', 'Get healthy planting stems from a reliable source and ask an extension worker which varieties suit your soil and intended end use. Check drainage and plan for early weeding while plants are small. Write down which varieties go into each part of the field so you can compare performance.'],
      ['Arrange collection before harvest', 'Fresh cassava roots deteriorate quickly after lifting. Agree on harvest timing with buyers or processors and organise transport before digging. Cassava requires proper processing before it is eaten. Learn an established safe preparation method from a qualified local source.']
    ]
  },
  {
    slug: 'vegetable-farming',
    title: 'Planning a Leafy Vegetable Garden',
    category: 'Crop Guides',
    summary: 'Use small batches to match harvests to demand and available water.',
    sections: [
      ['Grow in manageable batches', 'Choose vegetables that buyers already recognise, such as amaranth or fluted pumpkin where locally appropriate. Consider growing a small trial and staggering sowing dates so the whole plot does not mature at once. Plan how you will water the beds if rainfall is uneven.'],
      ['Protect quality during handling', 'Use clean tools and containers and keep harvested leaves shaded. Check which bundle sizes buyers want and avoid crushing leaves by overpacking. Keep produce away from manure and dirty water during harvest and transport. Record how long it takes to sell each batch and adjust future planting accordingly.']
    ]
  },
  {
    slug: 'soil-management',
    title: 'Working with Your Soil',
    category: 'Farm Planning',
    summary: 'Observe drainage, protect soil cover and use soil testing to guide decisions.',
    sections: [
      ['Observe before making changes', 'After rain, check for pooling, washed-out areas and hard patches. Look at which areas grow strong plants and where growth is poor. Ask local extension staff about soil testing and how to interpret results for your crop. One recommendation may not suit every patch of land.'],
      ['Keep useful records', 'Where suitable, use ground cover and rotate crop families to protect the soil and break some crop pest and disease cycles. Use well-prepared compost following local guidance. Record what went onto each bed and compare changes in drainage, weed pressure and crop quality over more than one season.']
    ]
  },
  {
    slug: 'reducing-post-harvest-losses',
    title: 'Reducing Post-Harvest Losses',
    category: 'After Harvest',
    summary: 'Identify waste along the route from farm to buyer and address one cause at a time.',
    sections: [
      ['Track where losses happen', 'Follow a batch from harvest through sorting, packing, transport and sale. Note where items are bruised, wilted, spoiled or left unsold. A simple record of the quantity affected and the likely cause can help you decide whether timing, packaging or transport needs attention first.'],
      ['Match handling to the crop', 'Keep delicate produce shaded and use clean containers that limit crushing. Keep dried grain protected from moisture and pests. Confirm when buyers can collect, especially for perishable crops. Where cooling or processing is available, ask what it costs and whether it fits the crop and volume you handle.']
    ]
  },
  {
    slug: 'marketing-agricultural-produce',
    title: 'Marketing Agricultural Produce',
    category: 'After Harvest',
    summary: 'Describe what you sell clearly, compare sales channels and record costs.',
    sections: [
      ['Make offers easy to compare', 'Tell buyers the crop variety or grade if known, its condition, how much is available and the unit you use. A basket, bag or crate can mean different things to different buyers, so agree on weight or quantity before confirming a sale. Share current photos when possible.'],
      ['Compare what each channel costs', 'A local stall, retailer or bulk buyer can differ in transport, packaging, payment timing and waste. Compare the amount you actually receive after those costs and note which buyers collect on time. Use the records to decide where to sell the next batch and which quantities to offer.']
    ]
  }
]

export function readingMinutes(article) {
  const words = [article.summary, ...article.sections.flat()].join(' ').trim().split(/\s+/).length
  return Math.max(1, Math.ceil(words / 180))
}
