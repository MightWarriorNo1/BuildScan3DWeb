import { Project, Plan, Measurement, FinishOption, Report } from '../types';

export const mockProjects: Project[] = [
  {
    id: '1',
    name: 'Luxury Residential Complex - Building A',
    description: 'High-end residential development with 24 units',
    status: 'active',
    createdAt: '2024-01-15',
    lastModified: '2024-01-20',
    planCount: 12,
    measurementCount: 45,
    thumbnail: 'https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg',
    tags: ['residential', 'luxury', 'multi-unit']
  },
  {
    id: '2',
    name: 'Downtown Office Tower - Floors 1-5',
    description: 'Commercial office space renovation project',
    status: 'active',
    createdAt: '2024-01-10',
    lastModified: '2024-01-18',
    planCount: 8,
    measurementCount: 32,
    thumbnail: 'https://images.pexels.com/photos/2098428/pexels-photo-2098428.jpeg',
    tags: ['commercial', 'office', 'renovation']
  },
  {
    id: '3',
    name: 'Suburban Family Home - The Oaks',
    description: 'Custom single-family home with modern amenities',
    status: 'completed',
    createdAt: '2023-12-05',
    lastModified: '2024-01-15',
    planCount: 6,
    measurementCount: 28,
    thumbnail: 'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg',
    tags: ['residential', 'single-family', 'custom']
  },
  {
    id: '4',
    name: 'Retail Shopping Center - Phase 2',
    description: 'Mixed-use retail and dining development',
    status: 'active',
    createdAt: '2024-01-08',
    lastModified: '2024-01-19',
    planCount: 15,
    measurementCount: 67,
    thumbnail: 'https://images.pexels.com/photos/2017879/pexels-photo-2017879.jpeg',
    tags: ['retail', 'mixed-use', 'commercial']
  },
  {
    id: '5',
    name: 'Historic Warehouse Conversion',
    description: 'Converting 1920s warehouse to modern loft apartments',
    status: 'active',
    createdAt: '2024-01-12',
    lastModified: '2024-01-21',
    planCount: 10,
    measurementCount: 38,
    thumbnail: 'https://images.pexels.com/photos/1115804/pexels-photo-1115804.jpeg',
    tags: ['historic', 'conversion', 'residential']
  },
  {
    id: '6',
    name: 'Medical Center Expansion',
    description: 'New wing addition for specialized care facilities',
    status: 'draft',
    createdAt: '2024-01-14',
    lastModified: '2024-01-16',
    planCount: 18,
    measurementCount: 0,
    thumbnail: 'https://images.pexels.com/photos/263402/pexels-photo-263402.jpeg',
    tags: ['medical', 'expansion', 'healthcare']
  },
  {
    id: '7',
    name: 'Waterfront Condominiums - Tower 3',
    description: 'Luxury waterfront living with marina access',
    status: 'active',
    createdAt: '2024-01-09',
    lastModified: '2024-01-17',
    planCount: 20,
    measurementCount: 89,
    thumbnail: 'https://images.pexels.com/photos/1115804/pexels-photo-1115804.jpeg',
    tags: ['luxury', 'waterfront', 'condominiums']
  },
  {
    id: '8',
    name: 'Corporate Headquarters Lobby',
    description: 'Complete redesign of main entrance and reception area',
    status: 'completed',
    createdAt: '2023-11-20',
    lastModified: '2024-01-10',
    planCount: 4,
    measurementCount: 15,
    thumbnail: 'https://images.pexels.com/photos/2098428/pexels-photo-2098428.jpeg',
    tags: ['corporate', 'lobby', 'interior']
  },
  {
    id: '9',
    name: 'University Student Housing',
    description: 'Modern dormitory complex for 500 students',
    status: 'active',
    createdAt: '2024-01-06',
    lastModified: '2024-01-20',
    planCount: 25,
    measurementCount: 134,
    thumbnail: 'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg',
    tags: ['education', 'dormitory', 'student-housing']
  },
  {
    id: '10',
    name: 'Industrial Warehouse Complex',
    description: 'Distribution center with automated systems',
    status: 'active',
    createdAt: '2024-01-11',
    lastModified: '2024-01-19',
    planCount: 8,
    measurementCount: 42,
    thumbnail: 'https://images.pexels.com/photos/1115804/pexels-photo-1115804.jpeg',
    tags: ['industrial', 'warehouse', 'distribution']
  },
  {
    id: '11',
    name: 'Boutique Hotel - The Grand',
    description: '45-room luxury boutique hotel in city center',
    status: 'active',
    createdAt: '2024-01-13',
    lastModified: '2024-01-21',
    planCount: 16,
    measurementCount: 73,
    thumbnail: 'https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg',
    tags: ['hospitality', 'luxury', 'hotel']
  },
  {
    id: '12',
    name: 'Community Recreation Center',
    description: 'Multi-purpose facility with pool and gymnasium',
    status: 'draft',
    createdAt: '2024-01-07',
    lastModified: '2024-01-14',
    planCount: 12,
    measurementCount: 0,
    thumbnail: 'https://images.pexels.com/photos/2017879/pexels-photo-2017879.jpeg',
    tags: ['community', 'recreation', 'public']
  },
  {
    id: '13',
    name: 'Tech Startup Office Space',
    description: 'Open concept workspace for growing technology company',
    status: 'active',
    createdAt: '2024-01-05',
    lastModified: '2024-01-18',
    planCount: 6,
    measurementCount: 24,
    thumbnail: 'https://images.pexels.com/photos/2098428/pexels-photo-2098428.jpeg',
    tags: ['tech', 'office', 'startup']
  },
  {
    id: '14',
    name: 'Senior Living Community',
    description: 'Assisted living facility with healthcare integration',
    status: 'active',
    createdAt: '2024-01-04',
    lastModified: '2024-01-16',
    planCount: 22,
    measurementCount: 98,
    thumbnail: 'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg',
    tags: ['senior-living', 'healthcare', 'assisted-living']
  },
  {
    id: '15',
    name: 'Elementary School Addition',
    description: 'New classroom wing and updated cafeteria',
    status: 'completed',
    createdAt: '2023-10-15',
    lastModified: '2024-01-05',
    planCount: 14,
    measurementCount: 56,
    thumbnail: 'https://images.pexels.com/photos/2017879/pexels-photo-2017879.jpeg',
    tags: ['education', 'school', 'addition']
  },
  {
    id: '16',
    name: 'Airport Terminal Expansion',
    description: 'Gate expansion and passenger amenity improvements',
    status: 'active',
    createdAt: '2024-01-02',
    lastModified: '2024-01-20',
    planCount: 28,
    measurementCount: 156,
    thumbnail: 'https://images.pexels.com/photos/2098428/pexels-photo-2098428.jpeg',
    tags: ['aviation', 'terminal', 'expansion']
  },
  {
    id: '17',
    name: 'Fitness Center Chain - Location 12',
    description: 'Full-service gym with pool and spa facilities',
    status: 'active',
    createdAt: '2024-01-01',
    lastModified: '2024-01-17',
    planCount: 9,
    measurementCount: 41,
    thumbnail: 'https://images.pexels.com/photos/263402/pexels-photo-263402.jpeg',
    tags: ['fitness', 'recreation', 'commercial']
  },
  {
    id: '18',
    name: 'Pharmaceutical Research Lab',
    description: 'Specialized laboratory facility with clean rooms',
    status: 'draft',
    createdAt: '2023-12-28',
    lastModified: '2024-01-12',
    planCount: 11,
    measurementCount: 0,
    thumbnail: 'https://images.pexels.com/photos/1115804/pexels-photo-1115804.jpeg',
    tags: ['pharmaceutical', 'laboratory', 'research']
  },
  {
    id: '19',
    name: 'Luxury Car Dealership',
    description: 'Showroom and service facility for premium vehicles',
    status: 'active',
    createdAt: '2023-12-30',
    lastModified: '2024-01-15',
    planCount: 7,
    measurementCount: 29,
    thumbnail: 'https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg',
    tags: ['automotive', 'luxury', 'retail']
  },
  {
    id: '20',
    name: 'Mixed-Use Development - Riverside',
    description: 'Residential, retail, and office space combined',
    status: 'active',
    createdAt: '2023-12-25',
    lastModified: '2024-01-21',
    planCount: 35,
    measurementCount: 187,
    thumbnail: 'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg',
    tags: ['mixed-use', 'riverside', 'development']
  },
  {
    id: '21',
    name: 'Data Center Facility',
    description: 'Enterprise-grade data storage and processing center',
    status: 'active',
    createdAt: '2023-12-22',
    lastModified: '2024-01-18',
    planCount: 13,
    measurementCount: 61,
    thumbnail: 'https://images.pexels.com/photos/2098428/pexels-photo-2098428.jpeg',
    tags: ['data-center', 'technology', 'infrastructure']
  },
  {
    id: '22',
    name: 'Art Gallery and Museum',
    description: 'Contemporary art space with climate-controlled exhibits',
    status: 'completed',
    createdAt: '2023-11-15',
    lastModified: '2024-01-08',
    planCount: 8,
    measurementCount: 33,
    thumbnail: 'https://images.pexels.com/photos/2017879/pexels-photo-2017879.jpeg',
    tags: ['cultural', 'museum', 'art']
  },
  {
    id: '23',
    name: 'Solar Farm Control Building',
    description: 'Operations center for renewable energy facility',
    status: 'active',
    createdAt: '2023-12-18',
    lastModified: '2024-01-16',
    planCount: 5,
    measurementCount: 18,
    thumbnail: 'https://images.pexels.com/photos/1115804/pexels-photo-1115804.jpeg',
    tags: ['renewable-energy', 'solar', 'infrastructure']
  },
  {
    id: '24',
    name: 'Convention Center Hall C',
    description: 'Expansion of exhibition space and meeting rooms',
    status: 'draft',
    createdAt: '2023-12-20',
    lastModified: '2024-01-13',
    planCount: 19,
    measurementCount: 0,
    thumbnail: 'https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg',
    tags: ['convention', 'exhibition', 'public']
  },
  {
    id: '25',
    name: 'Brewery and Taproom',
    description: 'Craft brewery with restaurant and event space',
    status: 'active',
    createdAt: '2023-12-15',
    lastModified: '2024-01-19',
    planCount: 6,
    measurementCount: 27,
    thumbnail: 'https://images.pexels.com/photos/2017879/pexels-photo-2017879.jpeg',
    tags: ['brewery', 'restaurant', 'hospitality']
  }
];

export const mockFinishOptions: FinishOption[] = [
  {
    id: '1',
    category: 'flooring',
    name: 'Premium Hardwood - Oak',
    description: 'Solid oak hardwood with hand-scraped finish',
    price: 12.99,
    imageUrl: 'https://images.pexels.com/photos/1080721/pexels-photo-1080721.jpeg',
    brand: 'Heritage Floors'
  },
  {
    id: '2',
    category: 'flooring',
    name: 'Luxury Vinyl Plank',
    description: 'Waterproof luxury vinyl with wood grain texture',
    price: 8.49,
    imageUrl: 'https://images.pexels.com/photos/1080721/pexels-photo-1080721.jpeg',
    brand: 'FlexCore'
  },
  {
    id: '3',
    category: 'paint',
    name: 'Designer White',
    description: 'Premium white paint with subtle warm undertones',
    price: 65.99,
    imageUrl: 'https://images.pexels.com/photos/1080721/pexels-photo-1080721.jpeg',
    brand: 'Sherwin-Williams'
  },
  {
    id: '4',
    category: 'fixtures',
    name: 'Modern Chrome Faucet',
    description: 'Single-handle pull-down kitchen faucet',
    price: 249.99,
    imageUrl: 'https://images.pexels.com/photos/1080721/pexels-photo-1080721.jpeg',
    brand: 'Kohler'
  },
  {
    id: '5',
    category: 'lighting',
    name: 'LED Recessed Lights',
    description: '6-inch dimmable LED recessed lighting kit',
    price: 89.99,
    imageUrl: 'https://images.pexels.com/photos/1080721/pexels-photo-1080721.jpeg',
    brand: 'Philips Hue'
  }
];

export const mockReports: Report[] = [
  {
    id: '1',
    projectId: '1',
    name: 'Complete Measurement Report - Building A',
    type: 'measurement',
    generatedAt: '2024-01-20',
    fileUrl: '#'
  },
  {
    id: '2',
    projectId: '2',
    name: 'Cost Analysis - Office Tower',
    type: 'cost',
    generatedAt: '2024-01-18',
    fileUrl: '#'
  },
  {
    id: '3',
    projectId: '1',
    name: 'Project Summary - Building A',
    type: 'complete',
    generatedAt: '2024-01-19',
    fileUrl: '#'
  }
];