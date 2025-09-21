import { TripItinerary, ActivityCategory } from '@/types/trip';

export const getMockItineraryData = async (id: string): Promise<TripItinerary> => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 500));

  return {
    id,
    destination: "Japan",
    startDate: "2024-10-01",
    endDate: "2024-10-06",
    createdAt: "2024-09-15T10:00:00Z",
    updatedAt: "2024-09-20T15:30:00Z",
    days: [
      {
        day: 1,
        date: "2024-10-01",
        activities: [
          {
            id: "1",
            name: "Arrival in Tokyo",
            description: "Check-in and explore Shibuya",
            location: "Tokyo",
            category: "accommodation" as ActivityCategory,
            cost: 0
          }
        ],
        timeline: [
          {
            id: "t1-1",
            type: "place",
            order: 1,
            place: {
              id: "p1-1",
              name: "Tokyo Sakura Hotel",
              description: "Modern hotel in the heart of Shibuya",
              location: "Shibuya, Tokyo",
              coordinates: [35.6598, 139.7006], // Shibuya coordinates
              startTime: "15:00",
              category: "accommodation",
              isStartingPoint: true,
              cost: 180,
              rating: 4.6
            }
          },
          {
            id: "t1-2",
            type: "transportation",
            order: 2,
            transportation: {
              id: "tr1-1",
              type: "walking",
              from: "Tokyo Sakura Hotel",
              to: "Shibuya Crossing",
              duration: 5,
              label: "Walk (5 mins)"
            }
          },
          {
            id: "t1-3",
            type: "place",
            order: 3,
            place: {
              id: "p1-2",
              name: "Shibuya Crossing",
              description: "World's busiest pedestrian crossing",
              location: "Shibuya, Tokyo",
              coordinates: [35.6595, 139.7006], // Shibuya Crossing coordinates
              startTime: "16:00",
              endTime: "17:00",
              category: "sightseeing",
              cost: 0,
              rating: 4.8
            }
          },
          {
            id: "t1-4",
            type: "transportation",
            order: 4,
            transportation: {
              id: "tr1-2",
              type: "public_transport",
              from: "Shibuya",
              to: "Harajuku",
              duration: 8,
              label: "JR Yamanote Line (8 mins)"
            }
          },
          {
            id: "t1-5",
            type: "place",
            order: 5,
            place: {
              id: "p1-3",
              name: "Takeshita Street",
              description: "Famous street for youth culture and fashion",
              location: "Harajuku, Tokyo",
              coordinates: [35.6702, 139.7026], // Harajuku coordinates
              startTime: "17:30",
              endTime: "19:00",
              category: "shopping",
              cost: 30,
              rating: 4.4
            }
          },
          {
            id: "t1-6",
            type: "transportation",
            order: 6,
            transportation: {
              id: "tr1-3",
              type: "walking",
              from: "Takeshita Street",
              to: "Ramen Yokocho",
              duration: 10,
              label: "Walk (10 mins)"
            }
          },
          {
            id: "t1-7",
            type: "place",
            order: 7,
            place: {
              id: "p1-4",
              name: "Ichiran Ramen",
              description: "Famous tonkotsu ramen chain",
              location: "Harajuku, Tokyo",
              coordinates: [35.6704, 139.7025], // Harajuku Ichiran coordinates
              startTime: "19:30",
              endTime: "20:30",
              category: "dining",
              cost: 12,
              rating: 4.5
            }
          }
        ]
      },
      {
        day: 2,
        date: "2024-10-02",
        activities: [
          {
            id: "2",
            name: "Traditional Tokyo",
            description: "Explore temples and traditional districts",
            location: "Asakusa & Ueno",
            startTime: "09:00",
            endTime: "18:00",
            category: "sightseeing",
            cost: 25
          }
        ],
        timeline: [
          {
            id: "t2-1",
            type: "place",
            order: 1,
            place: {
              id: "p2-1",
              name: "Tokyo Sakura Hotel",
              description: "Hotel breakfast and departure",
              location: "Shibuya, Tokyo",
              coordinates: [35.6598, 139.7006], // Shibuya coordinates
              startTime: "08:00",
              endTime: "09:00",
              category: "accommodation",
              isStartingPoint: true,
              cost: 0,
              rating: 4.6
            }
          },
          {
            id: "t2-2",
            type: "transportation",
            order: 2,
            transportation: {
              id: "tr2-1",
              type: "public_transport",
              from: "Shibuya",
              to: "Asakusa",
              duration: 35,
              label: "Tokyo Metro (35 mins)"
            }
          },
          {
            id: "t2-3",
            type: "place",
            order: 3,
            place: {
              id: "p2-2",
              name: "Sensoji Temple",
              description: "Tokyo's oldest Buddhist temple",
              location: "Asakusa, Tokyo",
              coordinates: [35.7148, 139.7967], // Sensoji Temple coordinates
              startTime: "09:45",
              endTime: "11:30",
              category: "cultural",
              cost: 0,
              rating: 4.7
            }
          },
          {
            id: "t2-4",
            type: "transportation",
            order: 4,
            transportation: {
              id: "tr2-2",
              type: "walking",
              from: "Sensoji Temple",
              to: "Nakamise Shopping Street",
              duration: 3,
              label: "Walk (3 mins)"
            }
          },
          {
            id: "t2-5",
            type: "place",
            order: 5,
            place: {
              id: "p2-3",
              name: "Nakamise Shopping Street",
              description: "Traditional shopping street with local snacks",
              location: "Asakusa, Tokyo",
              coordinates: [35.7147, 139.7965], // Nakamise Street coordinates
              startTime: "11:35",
              endTime: "12:30",
              category: "shopping",
              cost: 20,
              rating: 4.5
            }
          },
          {
            id: "t2-6",
            type: "transportation",
            order: 6,
            transportation: {
              id: "tr2-3",
              type: "public_transport",
              from: "Asakusa",
              to: "Ueno",
              duration: 15,
              label: "Tokyo Metro (15 mins)"
            }
          },
          {
            id: "t2-7",
            type: "place",
            order: 7,
            place: {
              id: "p2-4",
              name: "Ueno Park",
              description: "Beautiful park with museums and zoo",
              location: "Ueno, Tokyo",
              coordinates: [35.7151, 139.7737], // Ueno Park coordinates
              startTime: "13:00",
              endTime: "15:00",
              category: "outdoor",
              cost: 0,
              rating: 4.6
            }
          },
          {
            id: "t2-8",
            type: "transportation",
            order: 8,
            transportation: {
              id: "tr2-4",
              type: "walking",
              from: "Ueno Park",
              to: "Sushi Zanmai",
              duration: 8,
              label: "Walk (8 mins)"
            }
          },
          {
            id: "t2-9",
            type: "place",
            order: 9,
            place: {
              id: "p2-5",
              name: "Sushi Zanmai",
              description: "Popular sushi chain restaurant",
              location: "Ueno, Tokyo",
              coordinates: [35.7140, 139.7744], // Ueno Sushi Zanmai coordinates
              startTime: "18:00",
              endTime: "19:30",
              category: "dining",
              cost: 35,
              rating: 4.4
            }
          }
        ]
      },
      {
        day: 3,
        date: "2024-10-03",
        activities: [
          {
            id: "3",
            name: "Day trip to Kyoto",
            description: "Bullet train to Kyoto for temples and bamboo forest",
            location: "Kyoto",
            startTime: "07:00",
            endTime: "21:00",
            category: "sightseeing",
            cost: 150
          }
        ],
        timeline: [
          {
            id: "t3-1",
            type: "place",
            order: 1,
            place: {
              id: "p3-1",
              name: "Tokyo Sakura Hotel",
              description: "Early checkout for Kyoto trip",
              location: "Shibuya, Tokyo",
              coordinates: [35.6598, 139.7006], // Shibuya coordinates
              startTime: "07:00",
              endTime: "07:30",
              category: "accommodation",
              isStartingPoint: true,
              cost: 0,
              rating: 4.6
            }
          },
          {
            id: "t3-2",
            type: "transportation",
            order: 2,
            transportation: {
              id: "tr3-1",
              type: "train",
              from: "Tokyo Station",
              to: "Kyoto Station",
              duration: 135,
              label: "Shinkansen (2h 15m)"
            }
          },
          {
            id: "t3-3",
            type: "place",
            order: 3,
            place: {
              id: "p3-2",
              name: "Fushimi Inari Shrine",
              description: "Famous shrine with thousands of red torii gates",
              location: "Fushimi, Kyoto",
              coordinates: [34.9671, 135.7727], // Fushimi Inari coordinates
              startTime: "10:30",
              endTime: "12:30",
              category: "cultural",
              cost: 0,
              rating: 4.9
            }
          },
          {
            id: "t3-4",
            type: "transportation",
            order: 4,
            transportation: {
              id: "tr3-2",
              type: "public_transport",
              from: "Fushimi Inari",
              to: "Arashiyama",
              duration: 45,
              label: "JR Train + Bus (45 mins)"
            }
          },
          {
            id: "t3-5",
            type: "place",
            order: 5,
            place: {
              id: "p3-3",
              name: "Bamboo Grove",
              description: "Magical bamboo forest walkway",
              location: "Arashiyama, Kyoto",
              coordinates: [35.0170, 135.6684], // Bamboo Grove coordinates
              startTime: "13:30",
              endTime: "14:30",
              category: "outdoor",
              cost: 0,
              rating: 4.8
            }
          },
          {
            id: "t3-6",
            type: "transportation",
            order: 6,
            transportation: {
              id: "tr3-3",
              type: "walking",
              from: "Bamboo Grove",
              to: "Tenryu-ji Temple",
              duration: 10,
              label: "Walk (10 mins)"
            }
          },
          {
            id: "t3-7",
            type: "place",
            order: 7,
            place: {
              id: "p3-4",
              name: "Tenryu-ji Temple",
              description: "UNESCO World Heritage Zen temple",
              location: "Arashiyama, Kyoto",
              coordinates: [35.0156, 135.6678], // Tenryu-ji Temple coordinates
              startTime: "14:45",
              endTime: "16:00",
              category: "cultural",
              cost: 8,
              rating: 4.7
            }
          },
          {
            id: "t3-8",
            type: "transportation",
            order: 8,
            transportation: {
              id: "tr3-4",
              type: "public_transport",
              from: "Arashiyama",
              to: "Gion District",
              duration: 30,
              label: "Bus (30 mins)"
            }
          },
          {
            id: "t3-9",
            type: "place",
            order: 9,
            place: {
              id: "p3-5",
              name: "Kaiseki Kikunoi",
              description: "Traditional multi-course Japanese dinner",
              location: "Gion, Kyoto",
              coordinates: [35.0036, 135.7744], // Gion district coordinates
              startTime: "17:30",
              endTime: "19:00",
              category: "dining",
              cost: 120,
              rating: 4.9
            }
          }
        ]
      },
      {
        day: 4,
        date: "2024-10-04",
        activities: [
          {
            id: "4",
            name: "Modern Tokyo",
            description: "Explore modern districts and technology",
            location: "Ginza & Akihabara",
            startTime: "10:00",
            endTime: "20:00",
            category: "shopping",
            cost: 80
          }
        ],
        timeline: [
          {
            id: "t4-1",
            type: "place",
            order: 1,
            place: {
              id: "p4-1",
              name: "Ginza Grand Hotel",
              description: "Luxury hotel in upscale Ginza district",
              location: "Ginza, Tokyo",
              coordinates: [35.6717, 139.7647], // Ginza coordinates
              startTime: "09:00",
              endTime: "10:00",
              category: "accommodation",
              isStartingPoint: true,
              cost: 220,
              rating: 4.8
            }
          },
          {
            id: "t4-2",
            type: "transportation",
            order: 2,
            transportation: {
              id: "tr4-1",
              type: "walking",
              from: "Ginza Grand Hotel",
              to: "Ginza Shopping District",
              duration: 5,
              label: "Walk (5 mins)"
            }
          },
          {
            id: "t4-3",
            type: "place",
            order: 3,
            place: {
              id: "p4-2",
              name: "Ginza Shopping District",
              description: "Luxury shopping and department stores",
              location: "Ginza, Tokyo",
              coordinates: [35.6719, 139.7648], // Ginza shopping coordinates
              startTime: "10:00",
              endTime: "12:00",
              category: "shopping",
              cost: 100,
              rating: 4.6
            }
          },
          {
            id: "t4-4",
            type: "transportation",
            order: 4,
            transportation: {
              id: "tr4-2",
              type: "public_transport",
              from: "Ginza",
              to: "Akihabara",
              duration: 20,
              label: "Tokyo Metro (20 mins)"
            }
          },
          {
            id: "t4-5",
            type: "place",
            order: 5,
            place: {
              id: "p4-3",
              name: "Akihabara Electric Town",
              description: "Electronics and anime culture district",
              location: "Akihabara, Tokyo",
              coordinates: [35.7022, 139.7744], // Akihabara coordinates
              startTime: "12:30",
              endTime: "15:30",
              category: "shopping",
              cost: 50,
              rating: 4.5
            }
          },
          {
            id: "t4-6",
            type: "transportation",
            order: 6,
            transportation: {
              id: "tr4-3",
              type: "public_transport",
              from: "Akihabara",
              to: "Tokyo Skytree",
              duration: 25,
              label: "JR Line + Metro (25 mins)"
            }
          },
          {
            id: "t4-7",
            type: "place",
            order: 7,
            place: {
              id: "p4-4",
              name: "Tokyo Skytree",
              description: "World's second tallest structure with city views",
              location: "Sumida, Tokyo",
              coordinates: [35.7101, 139.8107], // Tokyo Skytree coordinates
              startTime: "16:00",
              endTime: "18:00",
              category: "sightseeing",
              cost: 25,
              rating: 4.7
            }
          },
          {
            id: "t4-8",
            type: "transportation",
            order: 8,
            transportation: {
              id: "tr4-4",
              type: "walking",
              from: "Tokyo Skytree",
              to: "Sumida River Cruise",
              duration: 8,
              label: "Walk (8 mins)"
            }
          },
          {
            id: "t4-9",
            type: "place",
            order: 9,
            place: {
              id: "p4-5",
              name: "Yakatabune Dinner Cruise",
              description: "Traditional boat dinner cruise on Sumida River",
              location: "Sumida River, Tokyo",
              coordinates: [35.7090, 139.8089], // Sumida River cruise coordinates
              startTime: "18:30",
              endTime: "20:30",
              category: "dining",
              cost: 85,
              rating: 4.6
            }
          }
        ]
      },
      {
        day: 5,
        date: "2024-10-05",
        activities: [
          {
            id: "5",
            name: "Mount Fuji Day Trip",
            description: "Visit iconic Mount Fuji and surrounding lakes",
            location: "Mount Fuji",
            startTime: "08:00",
            endTime: "19:00",
            category: "outdoor",
            cost: 120
          }
        ],
        timeline: [
          {
            id: "t5-1",
            type: "place",
            order: 1,
            place: {
              id: "p5-1",
              name: "Ginza Grand Hotel",
              description: "Early departure for Mount Fuji",
              location: "Ginza, Tokyo",
              coordinates: [35.6717, 139.7647], // Ginza coordinates
              startTime: "08:00",
              endTime: "08:30",
              category: "accommodation",
              isStartingPoint: true,
              cost: 0,
              rating: 4.8
            }
          },
          {
            id: "t5-2",
            type: "transportation",
            order: 2,
            transportation: {
              id: "tr5-1",
              type: "bus",
              from: "Tokyo",
              to: "Lake Kawaguchi",
              duration: 120,
              label: "Highway Bus (2 hours)"
            }
          },
          {
            id: "t5-3",
            type: "place",
            order: 3,
            place: {
              id: "p5-2",
              name: "Lake Kawaguchi",
              description: "Beautiful lake with Mount Fuji views",
              location: "Fujikawaguchiko, Yamanashi",
              coordinates: [35.5131, 138.7640], // Lake Kawaguchi coordinates
              startTime: "10:45",
              endTime: "12:30",
              category: "outdoor",
              cost: 0,
              rating: 4.8
            }
          },
          {
            id: "t5-4",
            type: "transportation",
            order: 4,
            transportation: {
              id: "tr5-2",
              type: "bus",
              from: "Lake Kawaguchi",
              to: "Chureito Pagoda",
              duration: 25,
              label: "Local Bus (25 mins)"
            }
          },
          {
            id: "t5-5",
            type: "place",
            order: 5,
            place: {
              id: "p5-3",
              name: "Chureito Pagoda",
              description: "Famous pagoda with Mount Fuji backdrop",
              location: "Fujiyoshida, Yamanashi",
              coordinates: [35.5006, 138.7947], // Chureito Pagoda coordinates
              startTime: "13:00",
              endTime: "14:30",
              category: "sightseeing",
              cost: 0,
              rating: 4.9
            }
          },
          {
            id: "t5-6",
            type: "transportation",
            order: 6,
            transportation: {
              id: "tr5-3",
              type: "walking",
              from: "Chureito Pagoda",
              to: "Fuji Soba Restaurant",
              duration: 15,
              label: "Walk (15 mins)"
            }
          },
          {
            id: "t5-7",
            type: "place",
            order: 7,
            place: {
              id: "p5-4",
              name: "Houtou Fudou",
              description: "Local restaurant famous for houtou noodles",
              location: "Fujikawaguchiko, Yamanashi",
              coordinates: [35.5130, 138.7639], // Fujikawaguchiko restaurant coordinates
              startTime: "15:00",
              endTime: "16:00",
              category: "dining",
              cost: 18,
              rating: 4.5
            }
          },
          {
            id: "t5-8",
            type: "transportation",
            order: 8,
            transportation: {
              id: "tr5-4",
              type: "bus",
              from: "Fujikawaguchiko",
              to: "Tokyo",
              duration: 120,
              label: "Highway Bus (2 hours)"
            }
          },
          {
            id: "t5-9",
            type: "place",
            order: 9,
            place: {
              id: "p5-5",
              name: "Ginza Grand Hotel",
              description: "Return to hotel for final night",
              location: "Ginza, Tokyo",
              coordinates: [35.6717, 139.7647], // Ginza coordinates
              startTime: "19:00",
              endTime: "20:00",
              category: "accommodation",
              cost: 0,
              rating: 4.8
            }
          }
        ]
      }
    ]
  };
};

export const getMockExploreData = () => {
  return {
    recommendations: [
      {
        id: "1",
        title: "European Christmas Markets",
        description: "Festive markets for holiday shopping",
        imageUrl: "/api/placeholder/300/200",
        category: "seasonal"
      },
      {
        id: "2",
        title: "Bucket list recommendations",
        description: "Popular spots for first-time visitors",
        imageUrl: "/api/placeholder/300/200",
        category: "popular"
      },
      {
        id: "3",
        title: "Instagrammable places",
        description: "Perfect spots for social media photos",
        imageUrl: "/api/placeholder/300/200",
        category: "photography"
      }
    ]
  };
};

export const getMockReservationsData = () => {
  return {
    accommodations: [
      {
        id: "1",
        name: "Add accommodation",
        type: "hotel" as const,
        location: "Europe",
        checkIn: "2024-10-01",
        checkOut: "2024-10-15",
        cost: 0
      }
    ],
    transportation: []
  };
};

export const getMockPlacesToVisit = () => {
  return [
    {
      id: "1",
      name: "Landmarks",
      items: [
        {
          id: "l1",
          name: "Sagrada Familia",
          location: "Barcelona, Spain",
          imageUrl: "/api/placeholder/80/80",
          saved: true
        },
        {
          id: "l2",
          name: "Colosseum",
          location: "Rome, Italy",
          imageUrl: "/api/placeholder/80/80",
          saved: false
        },
        {
          id: "l3",
          name: "Eiffel Tower",
          location: "Paris, France",
          imageUrl: "/api/placeholder/80/80",
          saved: true
        }
      ]
    }
  ];
};

export const getMockBudgetData = () => {
  return {
    totalBudget: 0,
    expenses: [],
    categories: {
      accommodation: 0,
      food: 0,
      transportation: 0,
      activities: 0,
      shopping: 0,
      other: 0
    }
  };
};
