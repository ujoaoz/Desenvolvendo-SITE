// ============================================
// SISTEMA DE GERENCIAMENTO DE CACHORROS
// JavaScript Puro - LocalStorage
// ============================================

class DogManager {
    constructor() {
        this.storageKey = 'ddogs_database';
        this.init();
    }

    // Inicializar banco de dados
    init() {
        if (!localStorage.getItem(this.storageKey)) {
            this.seedDatabase();
        }
    }

    // Popular banco com dados iniciais
    seedDatabase() {
        const initialDogs = [
            {
                id: this.generateId(),
                name: "Thor",
                breed: "Golden Retriever",
                age: "2 anos",
                size: "grande",
                gender: "macho",
                distance: 2.5,
                image: "https://images.unsplash.com/photo-1552053831-71594a27632d?w=500&h=500&fit=crop",
                description: "Thor é um golden super carinhoso e brincalhão. Adora crianças e outros animais.",
                vaccinated: true,
                neutered: true,
                goodWithKids: true,
                goodWithPets: true,
                location: { 
                    city: "São Paulo", 
                    state: "SP", 
                    lat: -23.5505, 
                    lng: -46.6333 
                },
                createdAt: new Date().toISOString()
            },
            {
                id: this.generateId(),
                name: "Luna",
                breed: "Vira-lata",
                age: "1 ano",
                size: "medio",
                gender: "femea",
                distance: 3.8,
                image: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=500&h=500&fit=crop",
                description: "Luna é doce e tranquila. Perfeita para apartamentos.",
                vaccinated: true,
                neutered: true,
                goodWithKids: true,
                goodWithPets: true,
                location: { 
                    city: "São Paulo", 
                    state: "SP", 
                    lat: -23.5605, 
                    lng: -46.6433 
                },
                createdAt: new Date().toISOString()
            },
            {
                id: this.generateId(),
                name: "Bob",
                breed: "Beagle",
                age: "3 anos",
                size: "medio",
                gender: "macho",
                distance: 5.2,
                image: "https://images.unsplash.com/photo-1505628346881-b72b27e84530?w=500&h=500&fit=crop",
                description: "Bob é cheio de energia e adora passeios longos. Muito leal!",
                vaccinated: true,
                neutered: false,
                goodWithKids: true,
                goodWithPets: false,
                location: { 
                    city: "Guarulhos", 
                    state: "SP", 
                    lat: -23.4548, 
                    lng: -46.5333 
                },
                createdAt: new Date().toISOString()
            },
            {
                id: this.generateId(),
                name: "Mel",
                breed: "Poodle",
                age: "4 anos",
                size: "pequeno",
                gender: "femea",
                distance: 1.2,
                image: "https://images.unsplash.com/photo-1594149929911-78975a43d4f5?w=500&h=500&fit=crop",
                description: "Mel é uma poodle muito inteligente e carinhosa. Ideal para famílias.",
                vaccinated: true,
                neutered: true,
                goodWithKids: true,
                goodWithPets: true,
                location: { 
                    city: "São Paulo", 
                    state: "SP", 
                    lat: -23.5405, 
                    lng: -46.6233 
                },
                createdAt: new Date().toISOString()
            },
            {
                id: this.generateId(),
                name: "Rex",
                breed: "Pastor Alemão",
                age: "5 anos",
                size: "grande",
                gender: "macho",
                distance: 7.1,
                image: "https://images.unsplash.com/photo-1589941013453-ec89f33b5e95?w=500&h=500&fit=crop",
                description: "Rex é protetor e muito leal. Precisa de espaço para correr.",
                vaccinated: true,
                neutered: true,
                goodWithKids: true,
                goodWithPets: false,
                location: { 
                    city: "Osasco", 
                    state: "SP", 
                    lat: -23.5326, 
                    lng: -46.7917 
                },
                createdAt: new Date().toISOString()
            },
            {
                id: this.generateId(),
                name: "Pipoca",
                breed: "Shih Tzu",
                age: "6 meses",
                size: "pequeno",
                gender: "femea",
                distance: 4.3,
                image: "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?w=500&h=500&fit=crop",
                description: "Pipoca é uma filhote muito fofa e brincalhona!",
                vaccinated: true,
                neutered: false,
                goodWithKids: true,
                goodWithPets: true,
                location: { 
                    city: "Santo André", 
                    state: "SP", 
                    lat: -23.6638, 
                    lng: -46.5322 
                },
                createdAt: new Date().toISOString()
            }
        ];

        this.saveAll(initialDogs);
    }

    // Gerar ID único
    generateId() {
        return Date.now().toString(36) + Math.random().toString(36).substr(2, 9);
    }

    // Salvar todos os cachorros
    saveAll(dogs) {
        localStorage.setItem(this.storageKey, JSON.stringify(dogs));
    }

    // Obter todos os cachorros
    getAll() {
        const data = localStorage.getItem(this.storageKey);
        return data ? JSON.parse(data) : [];
    }

    // Obter cachorro por ID
    getById(id) {
        const dogs = this.getAll();
        return dogs.find(dog => dog.id === id);
    }

    // Adicionar novo cachorro
    add(dog) {
        const dogs = this.getAll();
        const newDog = {
            id: this.generateId(),
            ...dog,
            createdAt: new Date().toISOString()
        };
        dogs.push(newDog);
        this.saveAll(dogs);
        return newDog;
    }

    // Atualizar cachorro
    update(id, updatedData) {
        const dogs = this.getAll();
        const index = dogs.findIndex(dog => dog.id === id);
        
        if (index === -1) {
            return null;
        }

        dogs[index] = {
            ...dogs[index],
            ...updatedData,
            updatedAt: new Date().toISOString()
        };
        
        this.saveAll(dogs);
        return dogs[index];
    }

    // Deletar cachorro
    delete(id) {
        const dogs = this.getAll();
        const filtered = dogs.filter(dog => dog.id !== id);
        
        if (filtered.length === dogs.length) {
            return false;
        }
        
        this.saveAll(filtered);
        return true;
    }

    // Buscar com filtros
    search(filters = {}) {
        let dogs = this.getAll();

        if (filters.city) {
            dogs = dogs.filter(dog => 
                dog.location.city.toLowerCase().includes(filters.city.toLowerCase())
            );
        }

        if (filters.state) {
            dogs = dogs.filter(dog => 
                dog.location.state.toLowerCase() === filters.state.toLowerCase()
            );
        }

        if (filters.size) {
            dogs = dogs.filter(dog => dog.size === filters.size);
        }

        if (filters.gender) {
            dogs = dogs.filter(dog => dog.gender === filters.gender);
        }

        if (filters.vaccinated !== undefined) {
            dogs = dogs.filter(dog => dog.vaccinated === filters.vaccinated);
        }

        if (filters.neutered !== undefined) {
            dogs = dogs.filter(dog => dog.neutered === filters.neutered);
        }

        if (filters.goodWithKids !== undefined) {
            dogs = dogs.filter(dog => dog.goodWithKids === filters.goodWithKids);
        }

        if (filters.goodWithPets !== undefined) {
            dogs = dogs.filter(dog => dog.goodWithPets === filters.goodWithPets);
        }

        return dogs;
    }

    // Calcular distância entre dois pontos (fórmula de Haversine)
    calculateDistance(lat1, lon1, lat2, lon2) {
        const R = 6371; // Raio da Terra em km
        const dLat = (lat2 - lat1) * Math.PI / 180;
        const dLon = (lon2 - lon1) * Math.PI / 180;
        const a = 
            Math.sin(dLat/2) * Math.sin(dLat/2) +
            Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
            Math.sin(dLon/2) * Math.sin(dLon/2);
        const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
        return R * c;
    }

    // Buscar cachorros próximos
    getNearby(lat, lng, radius = 50) {
        const dogs = this.getAll();
        
        return dogs.map(dog => {
            const distance = this.calculateDistance(
                lat, lng,
                dog.location.lat,
                dog.location.lng
            );
            
            return {
                ...dog,
                distance: parseFloat(distance.toFixed(1))
            };
        })
        .filter(dog => dog.distance <= radius)
        .sort((a, b) => a.distance - b.distance);
    }

    // Obter estatísticas
    getStats() {
        const dogs = this.getAll();
        
        return {
            total: dogs.length,
            males: dogs.filter(d => d.gender === 'macho').length,
            females: dogs.filter(d => d.gender === 'femea').length,
            vaccinated: dogs.filter(d => d.vaccinated).length,
            neutered: dogs.filter(d => d.neutered).length,
            small: dogs.filter(d => d.size === 'pequeno').length,
            medium: dogs.filter(d => d.size === 'medio').length,
            large: dogs.filter(d => d.size === 'grande').length
        };
    }

    // Limpar banco de dados
    clear() {
        localStorage.removeItem(this.storageKey);
    }

    // Resetar para dados iniciais
    reset() {
        this.clear();
        this.seedDatabase();
    }
}

// Criar instância global
const dogManager = new DogManager();

// Expor para uso global
window.DogManager = DogManager;
window.dogManager = dogManager;