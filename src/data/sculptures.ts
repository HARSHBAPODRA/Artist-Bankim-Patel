export interface Sculpture {
  id: number;
  title: string;
  material: string;
  year: string;
  dimensions: string;
  image: string;
  description: string;
  manufacturingProcess: string;
  usage: string;
  method: string;
  duration: string;
  artist?: string;
  location?: string;
}

export const sculptures: Sculpture[] = [
  {
    id: 1,
    title: 'Statue of Unity - Sardar Patel',
    material: 'Bronze & Steel',
    year: '2018',
    dimensions: '182 m (597 ft)',
    image: 'https://images.unsplash.com/photo-1581833971358-2c8b550f87b3?w=800&h=600&fit=crop',
    description: 'The Statue of Unity is the world\'s tallest statue, dedicated to Sardar Vallabhbhai Patel, the Iron Man of India. This monumental sculpture stands as a symbol of unity and strength.',
    manufacturingProcess: 'The statue was constructed using a combination of bronze cladding and reinforced concrete core. The process involved: 1) Creating a detailed 3D model and scale models, 2) Fabricating bronze panels using lost-wax casting technique, 3) Constructing the reinforced concrete core with steel framework, 4) Assembling bronze panels on the core structure, 5) Final finishing and patination. The bronze panels were cast in foundries and then transported to the site for assembly.',
    usage: 'The Statue of Unity serves as a major tourist attraction and memorial. It commemorates Sardar Patel\'s role in unifying India after independence. The statue includes a museum, viewing gallery, and exhibition hall. It also serves as an educational center about India\'s freedom struggle and unity.',
    method: 'Lost-wax casting (Cire Perdue) for bronze panels, reinforced concrete construction for core structure, and modular assembly technique. The bronze panels were cast in sections and then assembled on-site using advanced welding and joining techniques.',
    duration: 'Approximately 4 years (2014-2018). The project involved 3,400 workers and 250 engineers working in shifts. The actual construction took about 33 months, with additional time for planning, design, and site preparation.',
    artist: 'Bankim Patel',
    location: 'Gujarat, India'
  },
  {
    id: 2,
    title: 'Classical Bronze Statue',
    material: 'Bronze',
    year: '2022',
    dimensions: '120 × 60 × 45 cm',
    image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=600&fit=crop',
    description: 'A classical bronze statue showcasing traditional sculpting techniques with modern precision. This piece represents the timeless beauty of bronze artistry.',
    manufacturingProcess: 'Created using the traditional lost-wax casting method. The process began with creating a clay model, then making a plaster mold. A wax model was created from the mold, which was then coated with ceramic shell material. The wax was melted out (lost-wax), and molten bronze was poured into the cavity. After cooling, the ceramic shell was broken away, and the statue was finished with chasing, polishing, and patination.',
    usage: 'This statue serves as a decorative art piece for museums, galleries, or private collections. It can be used as a centerpiece in public spaces, gardens, or as part of an art collection. The classical style makes it suitable for educational purposes in art institutions.',
    method: 'Lost-wax casting (investment casting) with traditional hand-finishing techniques. The patination process uses chemical treatments to achieve the desired bronze color and finish.',
    duration: '6-8 months from initial concept to completion. This includes: 2 months for design and clay modeling, 1 month for mold making, 2 months for casting and assembly, 2-3 months for finishing and patination.',
    artist: 'Bankim Patel',
  },
  {
    id: 3,
    title: 'Ancient Marble Sculpture',
    material: 'Marble',
    year: '2021',
    dimensions: '90 × 40 × 35 cm',
    image: 'https://images.unsplash.com/photo-1594736797933-d0c6c0e0e3b3?w=800&h=600&fit=crop',
    description: 'An exquisite marble sculpture carved with precision, showcasing the timeless elegance of stone artistry. This piece demonstrates mastery of traditional marble carving techniques.',
    manufacturingProcess: 'Hand-carved from a single block of Carrara marble using traditional stone carving tools. The process involves: 1) Selecting and preparing the marble block, 2) Roughing out the basic shape with chisels and hammers, 3) Detailed carving with finer tools, 4) Sanding and polishing to achieve smooth surfaces, 5) Final detailing and finishing. Modern tools like pneumatic hammers and diamond-tipped tools may be used for efficiency.',
    usage: 'Primarily used as a fine art piece for display in galleries, museums, or private collections. Suitable for indoor and outdoor display (with proper protection). Can serve as a memorial piece or decorative sculpture in public spaces, gardens, or architectural settings.',
    method: 'Direct carving method - removing material from a solid block of marble. Uses traditional hand tools (chisels, hammers, rasps) combined with modern power tools for efficiency. The finishing involves multiple stages of sanding with progressively finer grits.',
    duration: '4-6 months depending on complexity. Breakdown: 1 month for design and block selection, 2-3 months for rough carving and shaping, 1-2 months for detailed carving and finishing, 2-4 weeks for final polishing and detailing.',
    artist: 'Bankim Patel',
  },
  {
    id: 4,
    title: 'Modern Abstract Statue',
    material: 'Bronze & Stone',
    year: '2023',
    dimensions: '150 × 50 × 50 cm',
    image: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=800&h=600&fit=crop',
    description: 'A contemporary abstract sculpture combining bronze and stone elements, representing modern artistic expression and innovative material combinations.',
    manufacturingProcess: 'This mixed-media sculpture combines bronze casting and stone carving. The bronze elements are created using sand casting or investment casting, while the stone base is carved separately. The process involves: 1) Creating separate models for bronze and stone components, 2) Casting bronze elements, 3) Carving stone base, 4) Assembling and joining the components using mechanical fasteners or adhesives, 5) Final finishing and patination of bronze elements.',
    usage: 'Designed for contemporary art collections, modern galleries, and public art installations. Suitable for both indoor and outdoor display. Can serve as a statement piece in corporate settings, public plazas, or private collections. The abstract nature makes it versatile for various architectural contexts.',
    method: 'Mixed media approach combining bronze casting (sand casting method) and direct stone carving. The assembly uses mechanical joining techniques and specialized adhesives for stone-to-metal bonding.',
    duration: '5-7 months total. Timeline: 1 month design and planning, 2-3 months for bronze casting and finishing, 2 months for stone carving, 1 month for assembly and final finishing.',
    artist: 'Bankim Patel',
  },
  {
    id: 5,
    title: 'Traditional Indian Sculpture',
    material: 'Bronze',
    year: '2020',
    dimensions: '75 × 30 × 25 cm',
    image: 'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=800&h=600&fit=crop',
    description: 'A traditional Indian bronze sculpture following ancient techniques and iconography. This piece represents the rich heritage of Indian metalwork and religious art.',
    manufacturingProcess: 'Created using the traditional Indian lost-wax casting method (Madhuchista Vidhana). The process: 1) Creating a wax model with intricate details, 2) Coating with fine clay and sand mixture, 3) Heating to melt out the wax, 4) Pouring molten bronze (typically Panchaloha - five-metal alloy), 5) Breaking the mold after cooling, 6) Finishing with traditional tools, 7) Ritual consecration if for religious purposes. This method has been used in India for over 5000 years.',
    usage: 'Traditionally used for religious worship in temples and home shrines. Also serves as a cultural artifact in museums and art collections. Can be used for educational purposes to study Indian art history and metallurgy. Suitable for display in cultural centers and heritage sites.',
    method: 'Traditional Indian lost-wax casting (Madhuchista Vidhana) with Panchaloha alloy (copper, zinc, tin, lead, and traces of gold or silver). Hand-finishing using traditional tools and techniques passed down through generations.',
    duration: '3-5 months for a piece of this size. The process includes: 2-3 weeks for wax modeling, 1 month for mold preparation and casting, 1-2 months for detailed finishing and chasing, 2-4 weeks for final polishing and patination. Traditional methods may take longer due to hand-work.',
    artist: 'Bankim Patel',
  },
  {
    id: 6,
    title: 'Contemporary Art Piece',
    material: 'Mixed Media',
    year: '2023',
    dimensions: '100 × 45 × 40 cm',
    image: 'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=800&h=600&fit=crop',
    description: 'A contemporary mixed-media sculpture exploring modern artistic concepts and innovative material usage. This piece pushes the boundaries of traditional sculpture.',
    manufacturingProcess: 'This contemporary piece uses multiple materials and techniques: 1) 3D modeling and digital design, 2) 3D printing or CNC machining for complex forms, 3) Traditional casting for metal components, 4) Fabrication and assembly of various materials, 5) Surface treatments and finishes. May incorporate found objects, recycled materials, or industrial components. The process is highly experimental and may involve multiple iterations.',
    usage: 'Designed for contemporary art galleries, museums of modern art, and private collections. Suitable for public art installations and corporate art programs. Can be used in educational settings to demonstrate modern sculptural techniques. The experimental nature makes it ideal for art exhibitions and biennials.',
    method: 'Contemporary mixed-media approach combining digital fabrication (3D printing, CNC machining), traditional casting, and assemblage techniques. May include welding, bonding, and mechanical fastening. Surface treatments can range from industrial finishes to artistic patinas.',
    duration: '4-8 months depending on complexity and experimentation. The timeline includes: 1-2 months for concept development and digital design, 1-2 months for fabrication of components, 1-2 months for assembly and integration, 1-2 months for finishing and refinement. Experimental pieces may require additional time for testing and iteration.',
    artist: 'Bankim Patel',
  }
];

export const getSculptureById = (id: number): Sculpture | undefined => {
  return sculptures.find(sculpture => sculpture.id === id);
};

